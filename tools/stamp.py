"""After rebuilding the data, run: python3 tools/stamp.py
Writes a hash of all data files into index.html (const DV), so browsers fetch the new files instead of cached ones."""
import glob, hashlib, re
files = sorted(['dict.tsv', 'sentences.json', 'grammar.json', 'pronouns.json'] + glob.glob('drills-*.json') + glob.glob('forms/*.json'))
h = hashlib.md5(b''.join(open(f, 'rb').read() for f in files)).hexdigest()[:8]
s = open('index.html', encoding='utf-8').read()
s, n = re.subn(r"const DV='[^']*';", f"const DV='{h}';", s)
assert n == 1
open('index.html', 'w', encoding='utf-8').write(s)
print('DV =', h)
