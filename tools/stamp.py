"""After rebuilding the data, run: python3 tools/stamp.py
Writes a hash of all data files into index.html and sw.js (const DV), so browsers fetch the new files instead of cached ones\nand the service worker updates."""
import glob, hashlib, re
files = sorted(['dict.tsv', 'sentences.json', 'grammar.json', 'pronouns.json'] + glob.glob('drills-*.json') + glob.glob('forms/*.json') + glob.glob('fx/*.tsv'))
h = hashlib.md5(b''.join(open(f, 'rb').read() for f in files)).hexdigest()[:8]
s = open('index.html', encoding='utf-8').read()
s, n = re.subn(r"const DV='[^']*';", f"const DV='{h}';", s)
assert n == 1
open('index.html', 'w', encoding='utf-8').write(s)
w = open('sw.js', encoding='utf-8').read()
w, n = re.subn(r"const DV = '[^']*';", f"const DV = '{h}';", w)
assert n == 1
open('sw.js', 'w', encoding='utf-8').write(w)
print('DV =', h)
