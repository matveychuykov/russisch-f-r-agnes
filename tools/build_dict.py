"""Builds the dictionary from the OpenRussian.org CSVs (github.com/Badestrand/russian-dictionary, CC BY-SA 4.0).
Usage: python3 tools/build_dict.py <path-to-russian-dictionary> <site-dir>
Writes <site-dir>/dict.tsv (search index, one word per line, ordered by estimated frequency)
and <site-dir>/forms/<n>.json (word details, CHUNK lines per file, same order).
Each CSV is sorted by frequency; the global rank is estimated by scaling each file's rank by its
part of speech's share of running text. shortcut: approximate ranking, replace if a real frequency list is added."""
import csv, sys, re, json, os

src, out_dir = sys.argv[1], sys.argv[2]
N, CHUNK = 12000, 500
PRIO = {'others': 0, 'verbs': 1, 'adjectives': 2, 'nouns': 3}
SHARE = {'others': .30, 'nouns': .35, 'verbs': .22, 'adjectives': .13}
CASES = ['nom', 'gen', 'dat', 'acc', 'inst', 'prep']


def de_short(s):
    parts = [p.strip() for p in s.split(';') if p.strip()]
    out = '; '.join(parts[:2])
    return out if len(out) <= 70 else out[:67].rsplit(',', 1)[0].rstrip(' ,;') + ' …'


def clean(s):
    return re.sub(r'\s+', ' ', (s or '').strip())


def forms(name, row):
    """Compact detail record: {"de": full translation, "t": type, ...forms}."""
    d = {'de': clean(row['translations_de'])}
    if name == 'nouns':
        d['t'] = 'n'
        d['sg'] = [clean(row['sg_' + c]) for c in CASES]
        d['pl'] = [clean(row['pl_' + c]) for c in CASES]
        if row['animate'] == '1': d['anim'] = 1
        if row['indeclinable'] == '1': d['indecl'] = 1
    elif name == 'verbs':
        d['t'] = 'v'
        d['pres'] = [clean(row['presfut_' + k]) for k in ['sg1', 'sg2', 'sg3', 'pl1', 'pl2', 'pl3']]
        d['past'] = [clean(row['past_' + k]) for k in ['m', 'f', 'n', 'pl']]
        d['imp'] = [clean(row['imperative_sg']), clean(row['imperative_pl'])]
    elif name == 'adjectives':
        d['t'] = 'a'
        d['decl'] = [[clean(row[f'decl_{g}_{c}']) for g in ['m', 'f', 'n', 'pl']] for c in CASES]
        d['short'] = [clean(row['short_' + g]) for g in ['m', 'f', 'n', 'pl']]
        d['comp'] = clean(row['comparative'])
        d['sup'] = clean(row['superlative'])
    else:
        d['t'] = 'x'
    # drop empty tables so the page can skip them
    empty = lambda v: not v or (isinstance(v, list) and not any(x if isinstance(x, str) else any(x) for x in v))
    return {k: v for k, v in d.items() if not empty(v)}


rows = []
for name, share in SHARE.items():
    with open(f'{src}/{name}.csv', encoding='utf-8') as f:
        i = 0
        for row in csv.DictReader(f, delimiter='\t'):
            de = clean(row.get('translations_de'))
            bare = row['bare'].strip()
            if not de or not bare:
                continue
            i += 1
            if name == 'nouns':
                pos = row['gender'] or ('pl' if row['pl_only'] == '1' else '')
                pos = {'m': 'm', 'f': 'f', 'n': 'n', 'pl': 'p'}.get(pos, 'N')  # N = noun, gender unknown
                extra = ''
            elif name == 'verbs':
                pos = {'imperfective': 'vi', 'perfective': 'vp'}.get(row['aspect'], 'v')
                extra = (row['partner'] or '').split(';')[0].strip()
            elif name == 'adjectives':
                pos, extra = 'a', ''
            else:
                pos, extra = 'x', ''
            rows.append((i / share, PRIO[name], (row['accented'].strip() or bare, pos, de_short(de), extra, bare, name, row)))

# Frequencies belong to the spelling, so homographs (тут = here / mulberry) share one rank:
# keep one entry per spelling, from the likelier part of speech, at the best rank.
best = {}
for score, prio, rest in rows:
    k = rest[4].lower()
    old = best.get(k)
    if old is None:
        best[k] = [score, prio, rest]
    else:
        old[0] = min(old[0], score)
        if prio < old[1]:
            old[1], old[2] = prio, rest
words = [b[2] for b in sorted(best.values(), key=lambda t: t[0])[:N]]
assert len(words) == N

with open(f'{out_dir}/dict.tsv', 'w', encoding='utf-8') as f:
    for acc, pos, de, extra, bare, name, row in words:
        f.write('\t'.join([acc, pos, de, extra]) + '\n')

os.makedirs(f'{out_dir}/forms', exist_ok=True)
for c in range(0, N, CHUNK):
    with open(f'{out_dir}/forms/{c // CHUNK}.json', 'w', encoding='utf-8') as f:
        json.dump([forms(w[5], w[6]) for w in words[c:c + CHUNK]], f, ensure_ascii=False, separators=(',', ':'))

# self-check: chunks line up with the index
first = json.load(open(f'{out_dir}/forms/0.json', encoding='utf-8'))
assert len(first) == CHUNK and first[0]['de'] and first[0]['t'] == 'n', first[0]
print(f'{N} words, {N // CHUNK} form chunks', file=sys.stderr)
