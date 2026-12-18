"""After changing index.html / app.js or rebuilding the data, run: python3 tools/stamp.py
Writes a hash of all data files into app.js and sw.js (const DV), so browsers fetch the new files instead of cached ones
and the service worker updates. PV (page version) is a hash of index.html + app.js, so any code or markup change makes
open pages (and resumed iPhone apps) notice the new version."""
import glob, hashlib, re
files = sorted(['dict.tsv', 'sentences.json', 'grammar.json', 'pronouns.json', 'prefixes.json', 'wortarten.json', 'lernen.json', 'texts.json', 'welt.json', 'top2000.json'] + glob.glob('drills-*.json') + glob.glob('forms/*.json') + glob.glob('fx/*.tsv') + glob.glob('img/**/*.webp', recursive=True))
h = hashlib.md5(b''.join(open(f, 'rb').read() for f in files)).hexdigest()[:8]
s = open('app.js', encoding='utf-8').read()
s, n = re.subn(r"const DV='[^']*';", f"const DV='{h}';", s)
assert n == 1
# page version: hash of index.html + app.js (with PV blanked), so any change to either bumps it
s = re.sub(r"const PV='[^']*';", "const PV='';", s)
pv = hashlib.md5(open('index.html', 'rb').read() + s.encode()).hexdigest()[:8]
s, n = re.subn(r"const PV='';", f"const PV='{pv}';", s)
assert n == 1
open('app.js', 'w', encoding='utf-8').write(s)
w = open('sw.js', encoding='utf-8').read()
w, n = re.subn(r"const DV = '[^']*';", f"const DV = '{h}';", w)
assert n == 1
open('sw.js', 'w', encoding='utf-8').write(w)
print('DV =', h, ' PV =', pv)
