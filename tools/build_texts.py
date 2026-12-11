"""Builds <site-dir>/texts.json from tools/texts.txt: short reading texts with stress marks and, per text,
which dictionary words occur in it (so the site can pick texts with the user's words and highlight them).
Usage: python3 tools/build_texts.py <site-dir> <path-to-russian-dictionary>"""
import glob, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import stress

site = sys.argv[1]
stress.load(sys.argv[2])
norm = lambda w: w.replace('́', '').lower().replace('ё', 'е')
# word key (as stored in the user's lists) for every dictionary rank
keys = [norm(ln.split('\t')[0].replace("'", '')) for ln in open(f'{site}/dict.tsv', encoding='utf-8')]
lemma = {k: [k] for k in keys}
forms = {}
for f in glob.glob(f'{site}/fx/*.tsv'):
    for ln in open(f, encoding='utf-8'):
        form, ranks = ln.rstrip('\n').split('\t')
        forms[norm(form)] = [keys[int(r) - 1] for r in ranks.split(',')]

texts, problems = [], []
for n, ln in enumerate(open(os.path.join(os.path.dirname(__file__), 'texts.txt'), encoding='utf-8'), 1):
    ln = ln.rstrip('\n')
    if not ln.strip() or ln.startswith('# '):
        continue
    if ln.startswith('## '):
        lvl, title, *by = [x.strip() for x in ln[3:].split('|')]  # optional third part: author (real texts for the bookshelf)
        texts.append({'id': f't{len(texts) + 1}', 'lvl': lvl, 'title': title, 's': [], 'w': {}, **({'by': by[0]} if by else {})})
        continue
    parts = ln.split('\t')
    if len(parts) != 2:
        problems.append(f'line {n}: needs "russischer Satz<TAB>deutscher Satz"'); continue
    t = texts[-1]
    t['s'].append([stress.text(parts[0]), parts[1]])
    for tok in re.findall(r'[А-Яа-яЁё]+(?:-[А-Яа-яЁё]+)?', parts[0]):
        k = norm(tok)
        ks = sorted(set(lemma.get(k, []) + forms.get(k, [])))
        if ks: t['w'][k] = ks
for t in texts:
    if not t.get('by') and not 5 <= len(t['s']) <= 30: problems.append(f'{t["title"]}: {len(t["s"])} sentences, need 5–30')
if problems:
    sys.exit('texts.txt:\n  ' + '\n  '.join(problems))
json.dump(texts, open(f'{site}/texts.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f'texts.json: {len(texts)} texts, {sum(len(t["s"]) for t in texts)} sentences', file=sys.stderr)
# self-check: inflected forms resolve to their dictionary word
assert 'книга' in next(t for t in texts if 'книги' in t['w'])['w']['книги']
