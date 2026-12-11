"""Cuts the Gemini picture sheets into single pictures for the site (img/…webp).
The light background becomes transparent; sheets are split by finding the separate objects (row by row, left to right).
Usage: python3 tools/cut.py <folder with the sheets> <site folder>"""
import json, os, sys
import cv2
import numpy as np
from scipy import ndimage as ndi

SRC, SITE = sys.argv[1], sys.argv[2]
OUT = os.path.join(SITE, 'img')
os.makedirs(OUT, exist_ok=True)


def load(name):
    for ext in ('.jpg', '.png', '.jpeg'):
        p = os.path.join(SRC, name + ext)
        if os.path.exists(p):
            return cv2.imread(p)
    raise FileNotFoundError(name)


def background(img, islands=True, grid_lines=False):
    """Mask of the background: everything reachable from the border without crossing an edge (object outlines stop it, even white on light grey)."""
    h, w = img.shape[:2]
    work = img.copy()
    gray = cv2.cvtColor(work, cv2.COLOR_BGR2GRAY)
    # grid lines (some sheets have them): paint them like the background so they are no barrier
    dark = (gray < 200).astype(np.uint8)
    lines = cv2.morphologyEx(dark, cv2.MORPH_OPEN, np.ones((1, w // 4), np.uint8)) | cv2.morphologyEx(dark, cv2.MORPH_OPEN, np.ones((h // 4, 1), np.uint8))
    lines = cv2.dilate(lines, np.ones((5, 5), np.uint8))
    if not grid_lines: lines[:] = 0
    work[lines > 0] = 250
    blur = cv2.GaussianBlur(work, (5, 5), 0)
    edges = cv2.Canny(cv2.cvtColor(blur, cv2.COLOR_BGR2GRAY), 8, 24)
    ref = np.median(np.concatenate([blur[0], blur[-1], blur[:, 0], blur[:, -1]]), axis=0)
    colour = np.abs(blur.astype(int) - ref).max(axis=2) > 28  # clearly not background colour
    barrier = cv2.dilate(edges, np.ones((3, 3), np.uint8)) > 0
    barrier = cv2.morphologyEx((barrier | colour).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)) > 0
    n, lab = cv2.connectedComponents((~barrier).astype(np.uint8), connectivity=4)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])))
    bg = np.isin(lab, [k for k in border if k != 0]) & ~barrier
    # enclosed light islands (between legs, inside handles) of background colour
    near = np.abs(blur.astype(int) - ref).max(axis=2) < 8
    for k in range(1, n if islands else 1):
        if k not in border:
            m = lab == k
            c = m.sum()
            if c > 300 and near[m].mean() > 0.97:
                bg |= m
    # give the background back the thin band the barrier took, where it really is background colour
    band = cv2.dilate(bg.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
    bg |= band & near & ~colour
    return bg


def objects(img, expected, merge=25, islands=True):
    bg = background(img, islands)
    fg = (~bg).astype(np.uint8)
    fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    big = cv2.dilate(fg, np.ones((merge, merge), np.uint8))
    n, lab, st, cen = cv2.connectedComponentsWithStats(big, 8)
    boxes = [tuple(st[i, :4]) for i in range(1, n) if st[i, 4] > 0.15 * np.median(st[1:, 4]) and st[i, 4] > 1500]
    boxes = [(x + merge // 2, y + merge // 2, w - merge, h - merge) for x, y, w, h in boxes]
    # rows: sort by vertical centre, start a new row when the centre jumps by more than half a box height
    boxes.sort(key=lambda b: b[1] + b[3] / 2)
    rows, cur = [], []
    for b in boxes:
        if cur and (b[1] + b[3] / 2) - (cur[-1][1] + cur[-1][3] / 2) > 0.5 * max(c[3] for c in cur):
            rows.append(cur); cur = []
        cur.append(b)
    if cur: rows.append(cur)
    out = [b for r in rows for b in sorted(r, key=lambda b: b[0])]
    assert len(out) == expected, f'{len(out)} statt {expected} Bilder gefunden'
    return out, bg


def save(img, bg, box, name, size, alpha=True, inset=0):
    x, y, w, h = box
    pad = 6
    x0, y0 = max(0, x - pad + inset), max(0, y - pad + inset)
    x1, y1 = min(img.shape[1], x + w + pad - inset), min(img.shape[0], y + h + pad - inset)
    crop = img[y0:y1, x0:x1]
    if alpha:
        a = np.where(bg[y0:y1, x0:x1], 0, 255).astype(np.uint8)
        a = cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3), np.uint8)), (3, 3), 0)  # 1 px in: no white fringe on dark backgrounds  # soft edge instead of a jagged cut-out
        crop = np.dstack([crop, a])
    s = size / max(crop.shape[:2])
    if s < 1:
        crop = cv2.resize(crop, (round(crop.shape[1] * s), round(crop.shape[0] * s)), interpolation=cv2.INTER_AREA)
    p = os.path.join(OUT, name + '.webp')
    os.makedirs(os.path.dirname(p), exist_ok=True)
    cv2.imwrite(p, crop, [cv2.IMWRITE_WEBP_QUALITY, 86])


def cells(img, cols, rows, n, grid_lines=False):
    """Sheets whose objects fall apart into pieces (snow, confetti): fixed grid, one box around everything in each cell."""
    bg = background(img, grid_lines=grid_lines)
    fg = cv2.morphologyEx((~bg).astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    h, w = fg.shape; out = []
    for i in range(n):
        r, c = divmod(i, cols)
        x0, x1, y0, y1 = c * w // cols, (c + 1) * w // cols, r * h // rows, (r + 1) * h // rows
        k, lab, st, _ = cv2.connectedComponentsWithStats(fg[y0:y1, x0:x1], 8)
        keep = [j for j in range(1, k) if st[j, 4] > 200]
        assert keep, f'Feld {i + 1} leer'
        xs = [st[j, 0] for j in keep]; ys = [st[j, 1] for j in keep]
        xe = [st[j, 0] + st[j, 2] for j in keep]; ye = [st[j, 1] + st[j, 3] for j in keep]
        out.append((x0 + min(xs), y0 + min(ys), max(xe) - min(xs), max(ye) - min(ys)))
    return out, bg


def sheet(src, names, size, alpha=True, inset=0, merge=25, skip=(), grid=None, lines=False):
    img = load(src)
    if grid:
        boxes, bg = cells(img, grid[0], grid[1], len(names) + len(skip), lines or src == 'lernen-2')  # lines: sheet drawn with black grid lines
        boxes = [b for i, b in enumerate(boxes) if i not in skip]
        for b, n in zip(boxes, names):
            if n: save(img, bg, b, n, size, alpha, inset)
        return
    try:
        boxes, bg = objects(img, len(names) + len(skip), merge)
    except AssertionError as e:
        print(src, e, file=sys.stderr); return
    boxes = [b for i, b in enumerate(boxes) if i not in skip]
    for b, n in zip(boxes, names):
        if n:
            save(img, bg, b, n, size, alpha, inset)


PL = ['cafe', 'markt', 'bahnhof', 'datscha', 'apotheke', 'taxi', 'pc', 'arzt', 'spb', 'party', 'uni']
HS = ['sharf', 'ochki', 'shlyapa', 'ushanka', 'valenki', 'kokoshnik', 'korona', 'alpenhut', 'dirndl', 'matryoshka', 'snegovik', 'yolka', 'chaynik', 'edelweiss', 'flagge', 'kasnudeln', 'lindwurm']
YA = ['shapka', 'sharf', 'kurtka', 'krossovki', 'valenki', 'kruzhka', 'pled', 'naushniki', 'zaryadka', 'krem', 'shampun', 'medved']
ACH = ['l1', 'l10', 'l30', 's3', 's7', 's30', 'x100', 'x1k', 'k10', 'k100', 'k500', 'rv10', 'g1', 'g10', 'ef', 'w1', 'w5', 'o4', 'oA', 'm10', 'm20', 'ch', 'rl', 'c200', 'd7', 'sh1', 'q1']
ICW = [f'pin/{p}' for p in PL] + ['ui/scene', 'ui/game', 'ui/chat', 'ui/roulette', 'ui/hshop', 'ui/quest', 'ui/gift', 'ui/coins', None, 'ui/coin']

def grabcut(img):
    """Single object on a light gradient (the hen): GrabCut, started from the rough outline."""
    rough = ~background(img, islands=False)
    ys, xs = np.where(cv2.morphologyEx(rough.astype(np.uint8), cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)) > 0)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    m = np.full(img.shape[:2], cv2.GC_BGD, np.uint8)
    m[max(0, y0 - 30):y1 + 30, max(0, x0 - 30):x1 + 30] = cv2.GC_PR_BGD
    m[rough] = cv2.GC_PR_FGD
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    m[cy - (y1 - y0) // 4:cy + (y1 - y0) // 4, cx - (x1 - x0) // 5:cx + (x1 - x0) // 5] = cv2.GC_FGD
    cv2.grabCut(img, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK)
    fg = np.isin(m, (cv2.GC_FGD, cv2.GC_PR_FGD)).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(fg, 8)
    big = st[1:, 4].max(); fg = np.isin(lab, [k for k in range(1, n) if st[k, 4] > 0.02 * big]).astype(np.uint8)  # keep a crown or a feather that GrabCut split off
    fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
    ys, xs = np.where(fg > 0)
    return (xs.min(), ys.min(), xs.max() - xs.min(), ys.max() - ys.min()), fg == 0


def bgfit(c):
    H,W=c.shape[:2];b=12
    ys,xs=np.mgrid[0:H,0:W];m=np.zeros((H,W),bool);m[:b]=m[-b:]=m[:,:b]=m[:,-b:]=True
    X=np.stack([np.ones(H*W),xs.ravel(),ys.ravel(),xs.ravel()**2,ys.ravel()**2,(xs*ys).ravel()],1).astype(float)
    out=np.zeros_like(c,dtype=float)
    for k in range(3):
        coef,*_=np.linalg.lstsq(X[m.ravel()],c[...,k].ravel()[m.ravel()].astype(float),rcond=None);out[...,k]=(X@coef).reshape(H,W)
    return out
def cell_mask(c):
    """Hen in one grid cell (white hen on light grey): against a fitted background the hen is darker and warmer; floor shadow below the feet is dropped."""
    bg=bgfit(c);lum=cv2.medianBlur(np.clip(c.astype(float)-bg,-127,127).mean(2).astype(np.float32),5)
    warm=cv2.medianBlur((c[...,2].astype(np.int16)-c[...,0].astype(np.int16)).clip(-50,100).astype(np.uint8)+0,5).astype(int)
    sat=c.max(2).astype(int)-c.min(2).astype(int)
    m=(warm>3)|(lum<-12)|(sat>40)
    m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(m,8);big=st[1:,4].max()
    m=np.isin(lab,[k for k in range(1,n) if st[k,4]>0.01*big])
    ys=np.where(m.any(1))[0];y0=ys[0]+int(.84*(ys[-1]-ys[0]))
    keep=(warm>12)|(lum<-60)|(sat>45);shadow=~keep;shadow[:y0]=False
    m&=~shadow
    m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
    m=ndi.binary_fill_holes(m)&~shadow  # filling would bring back the floor between the feet
    m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(m,8);big=st[1:,4].max()
    return np.isin(lab,[k for k in range(1,n) if st[k,4]>0.01*big])

ZOOM = {'kepka': 1.035}  # measured in img/hen.webp: the kepka hens are a bit smaller than on the other sheets (~143 vs 148 px wide)


def is_green(cell):  # mint background asked from Gemini (#CDEFD8): easy to key, the hen is white
    b, g, r = cell[:6, :6].reshape(-1, 3).mean(0); return g - r > 15 and g - b > 8


def green_mask(cell):
    """Hen on a light mint background: background = light and greenish (the dirndl is green too, but dark)."""
    b, g, r = [cell[..., k].astype(int) for k in range(3)]
    bg = (g - r > 12) & (g - b > 6) & (cell.max(2) > 175)
    fg = cv2.morphologyEx((~bg).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(fg, 8)
    return ndi.binary_fill_holes(lab == 1 + np.argmax(st[1:, 4]))


def hens():
    """henne-<hat>.jpg: 12 hens per sheet (4×3) = the same hen in every outfit; cut with one common frame so the hen does not jump when clothes change."""
    hats = ['0', 'ushanka', 'shlyapa', 'kokoshnik', 'korona', 'alpenhut', 'kepka']
    combos = [(e, n, f) for e in ('0', 'ochki') for n in ('0', 'sharf', 'dirndl') for f in ('0', 'valenki')]
    cells = []
    for h in hats:
        img = cv2.resize(load(f'henne-{h}'), (1152, 864), interpolation=cv2.INTER_AREA)  # newer Gemini sheets are 1200 × 896
        H, W = img.shape[:2]
        for i, (e, n, f) in enumerate(combos):
            r, c = divmod(i, 4)
            cell = img[r * H // 3:(r + 1) * H // 3, c * W // 4:(c + 1) * W // 4]
            if h in ZOOM:  # Gemini drew this hen smaller: enlarge around the cell centre (there is room on the plain background)
                z = cv2.resize(cell, None, fx=ZOOM[h], fy=ZOOM[h], interpolation=cv2.INTER_CUBIC)
                y, x = (z.shape[0] - cell.shape[0]) // 2, (z.shape[1] - cell.shape[1]) // 2; cell = z[y:y + cell.shape[0], x:x + cell.shape[1]]
            cells.append((f'hen/{h}-{e}-{n}-{f}', cell, green_mask(cell) if is_green(cell) else cell_mask(cell)))
    ys = [np.where(m)[0] for _, _, m in cells]; xs = [np.where(m)[1] for _, _, m in cells]
    y0, y1 = min(y.min() for y in ys), max(y.max() for y in ys)
    # each cell centred on its own hen horizontally, common height window
    out = []
    for (name, cell, m), x in zip(cells, xs):
        cx = (x.min() + x.max()) // 2; half = max(int(x.max() - x.min()) for x in xs) // 2 + 4
        x0, x1 = max(0, cx - half), min(cell.shape[1], cx + half)
        crop = np.dstack([cell, np.where(m, 255, 0).astype(np.uint8)])[max(0, y0 - 4):y1 + 4, x0:x1]
        crop[..., 3] = cv2.GaussianBlur(cv2.erode(crop[..., 3], np.ones((3, 3), np.uint8)), (3, 3), 0)
        out.append(crop)
    # one sprite sheet (12 outfits per row, one row per hat) instead of 72 files: img/hen.webp
    ch, cw = 260, round(260 * max(c.shape[1] for c in out) / max(c.shape[0] for c in out))
    sheet_img = np.zeros((ch * len(hats), cw * 12, 4), np.uint8)
    for i, c in enumerate(out):
        c = cv2.resize(c, (cw, ch), interpolation=cv2.INTER_AREA)
        r, k = divmod(i, 12); sheet_img[r * ch:(r + 1) * ch, k * cw:(k + 1) * cw] = c
    cv2.imwrite(os.path.join(OUT, 'hen.webp'), sheet_img, [cv2.IMWRITE_WEBP_QUALITY, 82])
    print('hen.webp', cw, ch, '– raise ?v= of img/hen.webp in index.html (phones keep the old picture otherwise) and set .hen height to ch/cw em', file=sys.stderr)


def scenes(src, prefix, cols, rows, n):
    """Picture scenes (prepositions): just the grid cells, background kept."""
    img = load(src); H, W = img.shape[:2]
    for i in range(n):
        r, c = divmod(i, cols)
        cell = img[r * H // rows + 6:(r + 1) * H // rows - 6, c * W // cols + 6:(c + 1) * W // cols - 6]
        cell = cv2.resize(cell, (360, round(360 * cell.shape[0] / cell.shape[1])), interpolation=cv2.INTER_AREA)
        p = os.path.join(OUT, f'{prefix}-{i}.webp'); os.makedirs(os.path.dirname(p), exist_ok=True)
        cv2.imwrite(p, cell, [cv2.IMWRITE_WEBP_QUALITY, 84])


if __name__ == '__main__':
    if len(sys.argv) > 3:  # only some parts: python3 tools/cut.py <src> <site> hens praep
        if 'hens' in sys.argv: hens()
        if 'buecher' in sys.argv: sheet('buecher', ['ui/shelf', 'books/kids', 'books/galka', 'books/murav', 'books/kost', 'books/ded', 'books/lev', 'books/open', 'books/stack'], 240, grid=(3, 3))
        if 'praep' in sys.argv:
            scenes('praep-wo', 'praep/wo', 4, 2, 8)
            if os.path.exists(os.path.join(SRC, 'praep-wohin.jpg')): scenes('praep-wohin', 'praep/wohin', 3, 3, 9)
        sys.exit()
    img = load('henne'); b, bg = grabcut(img); save(img, bg, b, 'henne', 400)
    img = load('karte'); h = img.shape[0]; img = img[round(h * 20 / 140):round(h * 124 / 140)]  # only the city, without the empty space above and below
    cv2.imwrite(os.path.join(OUT, 'karte.webp'), cv2.resize(img, (720, round(720 * img.shape[0] / img.shape[1])), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 82])
    sheet('buecher', ['ui/shelf', 'books/kids', 'books/galka', 'books/murav', 'books/kost', 'books/ded', 'books/lev', 'books/open', 'books/stack'], 240, grid=(3, 3))
    sheet('orte-1', [f'bg/{p}' for p in PL[0:4]], 760, alpha=False, grid=(2, 2))
    sheet('orte-2', [f'bg/{p}' for p in PL[4:8]], 760, alpha=False, inset=10, grid=(2, 2))
    sheet('orte-3', [f'bg/{p}' for p in PL[8:11]], 760, alpha=False, inset=10, grid=(2, 2))
    sheet('personen-1', [f'ch/{p}' for p in PL[0:6]], 360, grid=(3, 2))
    sheet('personen-2', [f'ch/{p}' for p in PL[6:11]], 360, grid=(3, 2))
    sheet('shop-henne', [f'hs/{h}' for h in HS], 200, skip=(16,))
    sheet('shop-yagodka', [f'ya/{y}' for y in YA], 200)
    sheet('icons-welt', ICW, 160)
    sheet('erfolge-1', [f'ach/{a}' for a in ACH[:14]], 140)
    sheet('erfolge-2', [f'ach/{a}' for a in ACH[14:]], 140)
    sheet('app', [None, 'tab/learn', 'tab/welt', 'tab/gram', 'tab/saved', 'tab/dict', 'ui/win', 'ui/lose'], 360, grid=(4, 2))
    # „Was passt nicht?“: sheet order = tools/lernen-sheets.json (groups from index.html, without Wochentage and Zahlen)
    keys = json.load(open(os.path.join(os.path.dirname(__file__), 'lernen-keys.json')))
    for i, ks in enumerate(keys):
        sheet(f'lernen-{i + 1}', [f'odd/{k}' for k in ks], 160, grid=(5, 4) if i == 1 else None)
    print('fertig', file=sys.stderr)
