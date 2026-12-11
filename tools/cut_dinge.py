"""kurica-dinge.jpg (4 × 3, light grey background): cut each object without its soft grey shadow and keep the holes (fairy lights),
then put them back into one transparent sheet img/hs/dinge.webp (200 px cells, same order) – one file, the artifact copy has a file limit.
Usage: python3 tools/cut_dinge.py <folder with kurica-dinge.jpg> <site folder>"""
import os, sys
import cv2
import numpy as np
from scipy import ndimage as ndi

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
WHITE = {'bliny', 'sacher', 'schnitzel', 'myach'}
ROUND = {'schnitzel', 'myach'}
NAMES = ['balalayka', 'bliny', 'lozhka', 'pryanik', 'sacher', 'schnitzel', 'glocke', 'ski', 'girlyanda', 'gitara', 'proigryvatel', 'myach']
img = cv2.imread(os.path.join(sys.argv[1], 'kurica-dinge.jpg'))
def bgfit(c):  # same as cut.py: smooth background fitted from the cell border
    H, W = c.shape[:2]; b = 12
    ys, xs = np.mgrid[0:H, 0:W]; m = np.zeros((H, W), bool); m[:b] = m[-b:] = m[:, :b] = m[:, -b:] = True
    X = np.stack([np.ones(H * W), xs.ravel(), ys.ravel(), xs.ravel() ** 2, ys.ravel() ** 2, (xs * ys).ravel()], 1).astype(float)
    out = np.zeros_like(c, dtype=float)
    for k in range(3):
        coef, *_ = np.linalg.lstsq(X[m.ravel()], c[..., k].ravel()[m.ravel()].astype(float), rcond=None); out[..., k] = (X @ coef).reshape(H, W)
    return out
H, W = img.shape[:2]
hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
lum, sat = hsv[..., 2].astype(int), hsv[..., 1].astype(int)
bg = int(np.median(lum[:20, :]))
# background = light grey, shadow = slightly darker grey; both are removed only where they connect to the outside of the object,
# plus background-coloured holes (inside the fairy-light spiral). White parts (plate, cream, ball) are lighter than the background and stay.
greyish = (sat < 38) & (lum <= bg + 7) & (lum > bg - 60)
bgish = (sat < 22) & (np.abs(lum - bg) <= 6)
SHEET = np.zeros((600, 800, 4), np.uint8)
def put(i, rgba):  # centre the picture in its 200 × 200 cell
    h, w = rgba.shape[:2]; y, x = (i // 4) * 200 + (200 - h) // 2, (i % 4) * 200 + (200 - w) // 2
    SHEET[y:y + h, x:x + w] = rgba
for i, name in enumerate(NAMES):
    r, c = divmod(i, 4)
    x0, x1, y0, y1 = c * W // 4, (c + 1) * W // 4, r * H // 3, (r + 1) * H // 3
    if name in WHITE:  # white parts as light as the background: compare with the fitted background of this cell instead
        cell = img[y0:y1, x0:x1].astype(int); fit = bgfit(img[y0:y1, x0:x1]); d = cell - fit
        cl = cell.max(2); fl = fit.max(2); cs = hsv[y0:y1, x0:x1, 1].astype(int)
        obj = ndi.binary_fill_holes(cv2.morphologyEx(((np.abs(d).max(2) > 9) | (cs > 38)).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)).astype(bool))
        sh = obj & (cl < fl - 4) & (cl > fl - 70) & (cs < 30)  # darker grey, not coloured
        lab, n = ndi.label(sh | ~obj); edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])); edge = edge[edge > 0]
        cm = obj & ~np.isin(lab, edge)
        cm = cv2.morphologyEx(cm.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)).astype(bool)
        cm = ndi.binary_fill_holes(cm)
        if name in ROUND:  # white ball / plate: the rim is as light as the background, so use the ellipse through the visible outline
            pts = ((np.abs(d).max(2) > 14) & (cl > fl - 4)) | (cs > 38) | (cl < fl - 70)  # lighter, coloured or dark – not the grey shadow
            pts = ndi.binary_opening(pts, iterations=1)
            ys2, xs2 = np.nonzero(pts); hull = cv2.convexHull(np.stack([xs2, ys2], 1).astype(np.int32))
            el = np.zeros(cm.shape, np.uint8); cv2.ellipse(el, cv2.fitEllipse(hull), 1, -1)
            cm = (el > 0) | (cm & (cs > 38))
        l2, k = ndi.label(cm); s2 = ndi.sum(cm, l2, range(k + 1)); cm = s2[l2] > 300
        ys, xs = np.nonzero(cm); a, b, e, f = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        crop = img[y0 + a:y0 + b, x0 + e:x0 + f]; alpha = cv2.GaussianBlur(cm[a:b, e:f].astype(np.uint8) * 255, (3, 3), 0)
        rgba = np.dstack([crop, alpha]); sc = 200 / max(rgba.shape[:2])
        rgba = cv2.resize(rgba, (max(1, round(rgba.shape[1] * sc)), max(1, round(rgba.shape[0] * sc))), interpolation=cv2.INTER_AREA)
        put(i, rgba); continue
    g = greyish[y0:y1, x0:x1]; lab, n = ndi.label(g)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])); edge = edge[edge > 0]
    gone = np.isin(lab, edge)
    lb, nb = ndi.label(bgish[y0:y1, x0:x1]); sb = ndi.sum(np.ones_like(lb), lb, range(nb + 1)); gone |= (sb[lb] > 150) & (lb > 0)
    cm = cv2.morphologyEx((~gone).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)).astype(bool)
    l2, k = ndi.label(cm)
    s2 = ndi.sum(cm, l2, range(k + 1)); cm = s2[l2] > 300  # drop specks
    ys, xs = np.nonzero(cm)
    a, b, e, f = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    crop = img[y0 + a:y0 + b, x0 + e:x0 + f]
    alpha = cv2.GaussianBlur(cm[a:b, e:f].astype(np.uint8) * 255, (3, 3), 0)
    rgba = np.dstack([crop, alpha])
    s = 200 / max(rgba.shape[:2])
    rgba = cv2.resize(rgba, (max(1, round(rgba.shape[1] * s)), max(1, round(rgba.shape[0] * s))), interpolation=cv2.INTER_AREA)
    put(i, rgba)
cv2.imwrite(os.path.join(sys.argv[2], 'img', 'hs', 'dinge.webp'), SHEET, [cv2.IMWRITE_WEBP_QUALITY, 88])
print('ok', len(NAMES))
