"""Builds dict.tsv from the OpenRussian.org CSVs (github.com/Badestrand/russian-dictionary, CC BY-SA 4.0).
Usage: python3 tools/build_dict.py <path-to-russian-dictionary> > dict.tsv
Each CSV is sorted by frequency; the global rank is estimated by scaling each file's rank by its
part of speech's share of running text. shortcut: approximate ranking, replace if a real frequency list is added."""
import csv, sys, re
src = sys.argv[1]
N = 12000
PRIO = {'others': 0, 'verbs': 1, 'adjectives': 2, 'nouns': 3}
SHARE = {'others': .30, 'nouns': .35, 'verbs': .22, 'adjectives': .13}

def de_short(s):
    parts = [p.strip() for p in s.split(';') if p.strip()]
    out = '; '.join(parts[:2])
    return out if len(out) <= 70 else out[:67].rsplit(',', 1)[0].rstrip(' ,;') + ' …'

rows = []
for name, share in SHARE.items():
    with open(f'{src}/{name}.csv', encoding='utf-8') as f:
        r = csv.DictReader(f, delimiter='\t')
        i = 0
        for row in r:
            de = (row.get('translations_de') or '').strip()
            bare = row['bare'].strip()
            if not de or not bare or '\t' in de:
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
            rows.append((i / share, PRIO[name], row['accented'].strip() or bare, pos, de_short(de), extra, bare))

# Frequencies belong to the spelling, so homographs (тут = here / mulberry) share one rank:
# keep one entry per spelling, from the likelier part of speech, at the best rank.
best = {}
for score, prio, *rest in rows:
    k = rest[-1].lower()
    old = best.get(k)
    if old is None:
        best[k] = [score, prio, rest]
    else:
        old[0] = min(old[0], score)
        if prio < old[1]:
            old[1], old[2] = prio, rest
out = []
for score, prio, (acc, pos, de, extra, bare) in sorted(best.values(), key=lambda t: t[0])[:N]:
    out.append('\t'.join([acc, pos, re.sub(r'\s+', ' ', de), extra]))
assert len(out) == N and all(l.count('\t') == 3 for l in out)
sys.stdout.write('\n'.join(out) + '\n')
