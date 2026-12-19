"""Farbvarianten für den Lern-Shop (Welt → Ягодка): färbt das Hauptmaterial jedes Produktbilds
img/ya/<id>.webp in die Farben aus welt.json um und trägt die Dateien als "imgs" beim Artikel ein.

Nur das Material in der vorherrschenden Farbe wird umgefärbt (Sohle, Blume, Kragen, Augen bleiben),
Helligkeitsverlauf, Schatten und Struktur bleiben erhalten, Hintergrund (Transparenz) bleibt.
Passt die Originalfarbe schon (ORIG), wird das Original verwendet.

  python3 tools/recolor.py            # alle Varianten neu erzeugen
"""
import json, os, cv2, numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Zielfarbe (sRGB) und gewünschte Helligkeitsstreuung (L*), damit Schwarz nicht grau und Weiß nicht fleckig wird
TARGET = {'чёрный': ('#2b2b30', 7), 'се́рый': ('#9b9ea4', None), 'кра́сный': ('#c9342f', None), 'си́ний': ('#2f5ec4', None),
          'зелёный': ('#2e8b4f', None), 'бе́лый': ('#f3f2ee', 5), 'бе́жевый': ('#d9c39c', None), 'кори́чневый': ('#8a5a36', None)}
SLUG = {'чёрный': 'black', 'се́рый': 'grey', 'кра́сный': 'red', 'си́ний': 'blue', 'зелёный': 'green', 'бе́лый': 'white', 'бе́жевый': 'beige', 'кори́чневый': 'brown'}
MAIN_HUE = {'pled': 285}  # the lilac checks are the coloured material; the cream ones are more saturated but stay
EXTRA = {'kruzhka': (0, 40, .30)}  # hue from–to and top part of the picture: the glazed inside of the mug belongs to the colour (the dots and flower lower down do not)
ORIG = {('valenki', 'се́рый'), ('zaryadka', 'бе́лый'), ('medved', 'кори́чневый')}  # the render already shows this colour


def lab_of(hexc):
    c = np.array([[[int(hexc[i:i + 2], 16) for i in (5, 3, 1)]]], np.uint8)  # BGR
    return cv2.cvtColor(c.astype(np.float32) / 255, cv2.COLOR_BGR2LAB)[0, 0]


def mask_of(bgr, alpha, h0=None, extra=None):
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)  # float: H 0..360, S,V 0..1
    H, S, V = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    ok = (alpha > .5) & (S > .18) & (V > .15)
    hist = np.bincount((H[ok] // 10).astype(int) % 36, weights=S[ok], minlength=36)
    h0 = h0 if h0 is not None else (np.argmax(np.convolve(np.r_[hist[-1], hist, hist[0]], [1, 2, 1], 'valid')) + .5) * 10  # main hue of the product
    d = np.abs((H - h0 + 180) % 360 - 180)
    s0 = .08 if h0 is None else .04  # a given hue may be a pale one (lilac)
    m = alpha * np.clip((S - s0) / .08, 0, 1) * np.clip(1 - (d - 16) / 10, 0, 1)  # narrow: a pink flower on a yellow mug keeps its colour
    if extra:
        lo, hi, ytop = extra
        ys = np.where(alpha.max(1) > .5)[0]
        top = (np.arange(len(alpha)) < ys[0] + (ys[-1] - ys[0]) * ytop)[:, None]
        m = np.maximum(m, alpha * ((H >= lo) & (H <= hi) | (S < .12)) * top)
    return cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.2)


def recolor(path, color, h0=None, extra=None):
    im = cv2.imread(path, cv2.IMREAD_UNCHANGED)
    bgr, alpha = im[..., :3].astype(np.float32) / 255, im[..., 3].astype(np.float32) / 255
    lab = cv2.cvtColor(bgr, cv2.COLOR_BGR2LAB)
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    m = mask_of(bgr, alpha, h0, extra) * np.clip((L - 15) / 15, 0, 1)  # dark details (eyes, seams) stay
    w = m / m.sum()
    mL, ma, mb = (L * w).sum(), (a * w).sum(), (b * w).sum()
    sL = np.sqrt(((L - mL) ** 2 * w).sum())
    hexc, spread = TARGET[color]
    tL, ta, tb = lab_of(hexc)
    k = (spread / sL) if spread else 1.0
    nL = np.clip(tL + (L - mL) * k, 0, 100)
    na, nb = ta + (a - ma) * .15, tb + (b - mb) * .15  # keep a hint of the original tint changes (texture)
    new = cv2.cvtColor(np.dstack([nL, na, nb]).astype(np.float32), cv2.COLOR_LAB2BGR)
    out = bgr * (1 - m[..., None]) + new * m[..., None]
    res = np.dstack([np.clip(out * 255 + .5, 0, 255).astype(np.uint8), im[..., 3]])
    return res, float(m[alpha > .5].mean())


def main():
    wp = os.path.join(ROOT, 'welt.json')
    j = json.load(open(wp, encoding='utf-8'))
    for p in (j['places'] if isinstance(j, dict) else j):
        for it in (p.get('shop') or {}).get('items', []):
            if not it.get('colors'):
                continue
            imgs = {}
            for c in it['colors']:
                if (it['id'], c) in ORIG:
                    imgs[c] = f"img/ya/{it['id']}.webp"; continue
                res, cover = recolor(os.path.join(ROOT, 'img/ya', it['id'] + '.webp'), c, MAIN_HUE.get(it['id']), EXTRA.get(it['id']))
                assert cover > .15, (it['id'], c, cover)  # the mask must really cover the product
                f = f"img/ya/{it['id']}-{SLUG[c]}.webp"
                cv2.imwrite(os.path.join(ROOT, f), res, [cv2.IMWRITE_WEBP_QUALITY, 85])
                imgs[c] = f
                print(f, f'{cover:.0%} des Produkts umgefärbt')
            it['imgs'] = imgs
    txt = json.dumps(j, ensure_ascii=False, separators=(',', ':'))
    json.loads(txt)
    open(wp, 'w', encoding='utf-8').write(txt)


if __name__ == '__main__':
    main()
