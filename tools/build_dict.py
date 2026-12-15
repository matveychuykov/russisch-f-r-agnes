"""Builds the dictionary from the OpenRussian.org CSVs (github.com/Badestrand/russian-dictionary, CC BY-SA 4.0).
Usage: python3 tools/build_dict.py <path-to-russian-dictionary> <site-dir> [tatoeba-rus-deu-pairs.tsv]
The optional pairs file is a Tatoeba "Satzpaare" export (Russisch → Deutsch, CC BY 2.0 FR); it adds example sentences.
Writes <site-dir>/dict.tsv (search index, one word per line, ordered by estimated frequency)
and <site-dir>/forms/<n>.json (word details, CHUNK lines per file, same order).
Each CSV is sorted by frequency; the global rank is estimated by scaling each file's rank by its
part of speech's share of running text. shortcut: approximate ranking, replace if a real frequency list is added."""
import csv, sys, re, json, os
sys.path.insert(0, os.path.dirname(__file__))
import stress
from at_words import at  # Austrian words in exercises
from vulg import mark, strip, rude  # vulgar meanings: marked in the dictionary, not in exercises

src, out_dir = sys.argv[1], sys.argv[2]
pairs_file = sys.argv[3] if len(sys.argv) > 3 else None
stress.load(src)
N, CHUNK = 10 ** 6, 500  # all words that have a German translation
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
    d = {'de': mark(clean(row['translations_de']))}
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
            de = mark(clean(row.get('translations_de')))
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
assert len(words) > 12000, len(words)
# youth slang (tools/slang.tsv) goes after the frequency-ranked words and is marked S ("Slang" level)
have = {w[4].lower().replace('ё', 'е') for w in words}
mark_slang = set()
for line in open(os.path.join(os.path.dirname(__file__), 'slang.tsv'), encoding='utf-8'):
    if line.startswith('#') or not line.strip(): continue
    acc, pos, de = line.rstrip('\n').split('\t')
    bare = acc.replace("'", '')
    if de == '=': mark_slang.add(bare.lower().replace('ё', 'е')); continue  # word already in OpenRussian: keep it, just label it Slang
    if bare.lower().replace('ё', 'е') not in have: words.append((acc, pos, de, '', bare, 'slang', {'translations_de': de}))
# word groups that are one word in German (день рождения = Geburtstag), tools/phrases.tsv, with their own level
for line in open(os.path.join(os.path.dirname(__file__), 'phrases.tsv'), encoding='utf-8'):
    if line.startswith('#') or not line.strip(): continue
    acc, pos, de, lvl = line.rstrip('\n').split('\t')
    bare = acc.replace("'", '')
    if bare.lower().replace('ё', 'е') not in have: words.append((acc, pos, de, '', bare, 'phrase', {'translations_de': de, 'lvl': lvl}))
N = len(words)

with open(f'{out_dir}/dict.tsv', 'w', encoding='utf-8') as f:
    for acc, pos, de, extra, bare, name, row in words:
        if "'" not in acc: acc = stress.word(acc).replace(stress.ACUTE, "'")  # homographs settled by MANUAL
        acc = stress.mono(acc)
        f.write('\t'.join([acc, pos, de, extra] + (['S'] if name == 'slang' or bare.lower().replace('ё', 'е') in mark_slang or not strip(de) else [row['lvl']] if name == 'phrase' else [])) + '\n')  # only vulgar meanings → Slang


# ---- everyday sentences (tools/sentences.txt) -> <site-dir>/sentences.json ----
# Distractors for the gap come from the other forms of the gap word, so every exercise tests an ending or form;
# the script also checks that the written answer really is a form of its lemma.
PREPS = ['в', 'на', 'о', 'с', 'к', 'у', 'из', 'до', 'по', 'за', 'без', 'для', 'через', 'после', 'от', 'под']
CLOSED = {  # pronoun / possessive forms are not in the CSV tables
    'я': 'я меня мне мной', 'ты': 'ты тебя тебе тобой', 'он': 'он его ему им нём него',
    'она': 'она её ей ней неё', 'мы': 'мы нас нам нами', 'вы': 'вы вас вам вами', 'они': 'они их им ими них',
    'мой': 'мой моя моё мои моего моей моему моим', 'твой': 'твой твоя твоё твои твоего твоей твоему твоим',
    'наш': 'наш наша наше наши нашего нашей нашему', 'быть': 'буду будешь будет будем будете будут', 'свой': 'свой своя своё свои своего своей своему',
}
plain = lambda s: s.split(',')[0].replace("'", '').strip()
norm_k = lambda s: s.lower().replace('ё', 'е')

all_rows = {}
for name in PRIO:
    with open(f'{src}/{name}.csv', encoding='utf-8') as f:
        for row in csv.DictReader(f, delimiter='\t'):
            k = norm_k(row['bare'].strip())
            if k and (k not in all_rows or PRIO[name] < PRIO[all_rows[k][0]]) and clean(row.get('translations_de')):
                all_rows[k] = (name, row)

def form_lists(lemma):
    """Groups of forms of a lemma; the group holding the answer gives the best distractors."""
    k = norm_k(lemma)
    if k in CLOSED:
        return [CLOSED[k].split()]
    if k not in all_rows:
        return None
    d = forms(*all_rows[k])
    if d['t'] == 'n':
        return [[plain(x) for x in d.get('sg', [])], [plain(x) for x in d.get('pl', [])]]
    if d['t'] == 'v':
        return [[plain(x) for x in d.get('pres', [])] + [plain(all_rows[k][1]['bare'])], [plain(x) for x in d.get('past', [])], [plain(x) for x in d.get('imp', [])]]
    if d['t'] == 'a':
        rows_ = d.get('decl', [])
        return [[plain(x) for x in r] for r in rows_] + [[plain(r[g]) for r in rows_] for g in range(4)]
    return None

# every form of the dictionary words -> lemma, to find which words a sentence uses
form2lemma = {}
for acc, pos, de, extra, bare, name, row in words:
    k = norm_k(bare)
    groups = form_lists(bare) or []
    for g in groups:
        for x in g:
            form2lemma.setdefault(norm_k(x), k)
    form2lemma.setdefault(k, k)
for k, v in CLOSED.items():
    for x in v.split():
        form2lemma.setdefault(norm_k(x), k)

sents, problems = [], []
need = ''  # "#need A2-6": the following sentences only appear after that grammar topic is done
for ln in open(os.path.join(os.path.dirname(__file__), 'sentences.txt'), encoding='utf-8'):
    if ln.startswith('#need'):
        need = ln.split()[1] if len(ln.split()) > 1 else ''; continue
    if not ln.strip() or ln.startswith('#'):
        continue
    ru, de, rule = ln.rstrip('\n').split('\t')
    m = re.search(r'\{([^|}]+)\|([^|}]+)(?:\|([^}]+))?\}', ru)
    ok, lemma, fixed = m.group(1), m.group(2), m.group(3)
    full = ru[:m.start()] + ok + ru[m.end():]
    if fixed:  # hand-picked distractors where another form would also be correct (e.g. окна, Не волнуйтесь)
        wrong = fixed.split(',')
        if ok in wrong or (norm_k(lemma) not in PREPS and form_lists(lemma) is None):
            problems.append(f'bad fixed distractors: {ru}'); continue
    elif norm_k(lemma) in PREPS:
        wrong = [p for p in PREPS if p != ok.lower()]
    else:
        groups = form_lists(lemma)
        if groups is None:
            problems.append(f'unknown lemma {lemma}: {ru}'); continue
        hit = [g for g in groups if ok.lower() in [x.lower() for x in g]]
        if not hit:
            problems.append(f'{ok} is not a form of {lemma}: {ru}'); continue
        # the same case in the other number is often also correct (сдал экзамен / экзамены): never offer it
        same_case = set()
        if norm_k(lemma) in all_rows and forms(*all_rows[norm_k(lemma)])['t'] == 'n' and len(groups) == 2:
            sg, pl = groups
            for i in range(min(len(sg), len(pl))):
                if sg[i].lower() == ok.lower(): same_case.add(pl[i].lower())
                if pl[i].lower() == ok.lower(): same_case.add(sg[i].lower())
        wrong = []
        for g in hit + groups:
            for x in g:
                if x and x.lower() != ok.lower() and norm_k(x) != norm_k(ok) and x.lower() not in same_case and x not in wrong:
                    wrong.append(x)
        if ok[0].isupper():
            wrong = [w[0].upper() + w[1:] for w in wrong]
    if len(wrong) < 2:
        problems.append(f'too few distractors for {ok}: {ru}'); continue
    toks = [norm_k(t) for t in re.findall(r'[А-Яа-яЁё-]+', full)]
    lems = sorted({form2lemma[t] for t in toks if t in form2lemma} | {norm_k(lemma)})
    st = stress.text
    sents.append({'ru': st(ru[:m.start()] + '_' + ru[m.end():]), 'ok': st(ok), 'wr': [st(x) for x in wrong[:6]], 'full': st(full), 'de': de, 'rule': st(rule), 'lems': lems, **({'need': need} if need else {})})

if problems:
    sys.exit('sentences.txt:\n  ' + '\n  '.join(problems))
with open(f'{out_dir}/sentences.json', 'w', encoding='utf-8') as f:
    json.dump(sents, f, ensure_ascii=False, separators=(',', ':'))
print(f'{len(sents)} sentences', file=sys.stderr)

# ---- example sentences from Tatoeba (optional) ----
# For every word, pick up to 3 short sentences that contain one of its forms; prefer sentences whose
# other words are frequent (easy to read) and short ones.
examples = {}
if pairs_file:
    rank = {norm_k(w[4]): i for i, w in enumerate(words)}
    cand = {}
    seen_ru = set()
    with open(pairs_file, encoding='utf-8-sig') as f:
        for line in f:
            parts = line.rstrip('\n').split('\t')
            if len(parts) != 4:
                continue
            ru, de = parts[1].strip(), parts[3].strip()
            key = ru.lower()
            if key in seen_ru or len(ru) > 90 or len(de) > 120 or re.search(r'[A-Za-z]', ru):
                continue
            seen_ru.add(key)
            toks = re.findall(r'[А-Яа-яЁё]+(?:-[А-Яа-яЁё]+)?', ru)
            if not 2 <= len(toks) <= 10:
                continue
            lem = [(t, form2lemma.get(norm_k(t))) for t in toks]
            hard = [rank.get(l, 20000) if l else 20000 for t, l in lem]
            for i, (t, l) in enumerate(lem):
                if l is None or l not in rank:
                    continue
                others = hard[:i] + hard[i + 1:] or [0]
                score = max(others) + 300 * abs(len(toks) - 5) + (2000 if re.search(r'\b(Том|Мэри|Тома|Тому|Томом|Мэри)\b', ru) else 0)
                cand.setdefault(l, []).append((score, ru, de, t, max(others), len(toks)))
    words_of = lambda s: set(re.findall(r'[а-яё]+', s.lower()))
    for l, cs in cand.items():
        cs.sort(key=lambda c: c[0])
        pick_ = []
        # first pass: different forms of the word and clearly different sentences; second pass: fill up
        for need_new_form in (True, False):
            for c in cs:
                if len(pick_) == 3: break
                if c in pick_ or (need_new_form and any(c[3].lower() == p_[3].lower() for p_ in pick_)): continue
                if any(len(words_of(c[1]) & words_of(p_[1])) / len(words_of(c[1]) | words_of(p_[1])) > .4 for p_ in pick_): continue
                pick_.append(c)
        examples[l] = [[c[1], c[2], c[3]] for c in pick_]
    print(f'examples for {len(examples)} of {N} words', file=sys.stderr)

# ---- part-of-speech drills: real Tatoeba sentences, the word blanked, other forms of it as answers ----
# drills-<n|v|a|p|x>.json: the most frequent words of each part of speech (DRILL_N), in frequency order.
DRILL_N = {'n': 1000, 'v': 500, 'a': 300, 'p': 1000, 'x': 600}  # 500 verbs, 300 adjectives; x: 500 adverbs & co. once the prepositions are taken out (the site does that)
def easy_examples(l, cap):
    # drill sentences: every other word among the `cap` most frequent ones, at most 8 words (no oceanography in Top 250)
    pick_ = []
    for c in sorted(cand.get(l, []), key=lambda c: (bool(re.search(r'\b(Том|Мэри)', c[1])), c[4], c[5])):
        if c[4] > cap or c[5] > 8 or len(pick_) == 4 or rude(c[1] + ' ' + c[2]): continue
        if any(c[3].lower() == p_[3].lower() and c[5] == p_[5] for p_ in pick_) or any(c[1] == p_[1] for p_ in pick_): continue
        pick_.append(c)
    return [[c[1], c[2], c[3]] for c in pick_]
def drill_cap(kind, pos):  # easier sentences for the first lessons
    return (1500 if pos < 250 else 3000 if pos < 500 else 5000) if kind == 'n' else (1500 if pos < 250 else 3000) if kind == 'v' else 2000
PREP_CASES = {'в': [3, 5], 'во': [3, 5], 'на': [3, 5], 'за': [3, 4], 'под': [3, 4], 'с': [1, 4], 'со': [1, 4], 'по': [2, 3, 5]}
CASE_DE = ['Nominativ', 'Genitiv', 'Dativ', 'Akkusativ', 'Instrumental', 'Präpositiv']
PERS = ['я-Form', 'ты-Form', 'он/она-Form', 'мы-Form', 'вы-Form', 'они-Form']
GEN_DE = ['männlich', 'weiblich', 'sächlich', 'Mehrzahl']
def cap_like(ok, xs): return [x[0].upper() + x[1:] for x in xs] if ok[0].isupper() else xs
def gap_in(ru, t):
    m = re.search(r'(?<![А-Яа-яЁё])' + re.escape(t) + r'(?![А-Яа-яЁё])', ru)
    return ru[:m.start()] + '_' + ru[m.end():] if m else None

def drill(w, d, ex):
    acc, pos, de, extra, bare, name, row = w
    ru, de_s, t = ex
    lo = norm_k(t)
    if re.search(r'друг\s+(?:\w+\s+)?друг', ru.lower()): return None  # друг друга = each other, not a friend
    asp = {'vi': ', unvollendet', 'vp': ', vollendet'}.get(pos, '')  # verbs: say which aspect is asked for
    lem = f"{plain(acc)} ({re.split(r'[;,]', re.sub(r'\(.*?\)', '', strip(de)))[0].strip()}{asp})"
    if d['t'] == 'n':
        sg, pl = [plain(x) for x in d.get('sg', [])], [plain(x) for x in d.get('pl', [])]
        in_sg, in_pl = lo in map(norm_k, sg), lo in map(norm_k, pl)
        if in_sg and in_pl: return None  # лица: Genitiv Singular or Plural? the sentence decides, we can't
        grp, num = (sg, 'Singular') if in_sg else (pl, 'Plural') if in_pl else (None, '')
        if not grp: return None
        cases = [CASE_DE[i] for i, x in enumerate(grp) if norm_k(x) == lo]
        # after в/на/за/под/с/по more than one case can be right (в лабораторию / в лаборатории): drop those
        prev = re.findall(r'([А-Яа-яЁё]+)\s+' + re.escape(t) + r'(?![А-Яа-яЁё])', ru)
        open_cases = PREP_CASES.get(norm_k(prev[0]), []) if prev else []
        wr = [x for i, x in enumerate(grp) if x and norm_k(x) != lo and i not in open_cases]
        rule = f"{lem} → {t.lower()}: {' / '.join(cases)} {num}"
    elif d['t'] == 'v':
        pres, past, inf = [plain(x) for x in d.get('pres', [])], [plain(x) for x in d.get('past', [])], plain(bare)
        if lo in map(norm_k, pres):
            i = [norm_k(x) for x in pres].index(lo)
            wr = [x for x in pres if x and norm_k(x) != lo]
            rule = f"{lem} → {t.lower()}: {PERS[i]}" + (' (Zukunft)' if pos == 'vp' else '')
        elif lo == norm_k(inf):
            wr = [x for x in pres if x][:3]
            rule = f"{lem} → {t.lower()}: Infinitiv"
        # past forms are skipped: other genders or tenses would often fit too (я сказал / сказала, что ты ушёл / уйдёшь)
        else:
            return None
        wr = [x for x in dict.fromkeys(wr) if norm_k(x) != lo]
    elif d['t'] == 'a':
        decl = [[plain(x) for x in r] for r in d.get('decl', [])]
        at = [(c, g) for c, r in enumerate(decl) for g, x in enumerate(r) if norm_k(x) == lo]
        if not at: return None
        cand = [decl[c2][g] for c, g in at for c2 in range(len(decl))] + [decl[c][g2] for c, g in at for g2 in range(4)]
        wr = [x for x in dict.fromkeys(cand) if x and norm_k(x) != lo]
        rule = f"{lem} → {t.lower()}: " + ' / '.join(dict.fromkeys(f'{CASE_DE[c]} {GEN_DE[g]}' for c, g in at[:2]))
    else:
        return None
    wr = list(dict.fromkeys(wr))
    gs = gap_in(ru, t)
    if not gs or len(wr) < 2: return None
    acc_of = {}
    for v in d.values():
        for x in (v if isinstance(v, list) else []):
            for y in (x if isinstance(x, list) else [x]):
                if isinstance(y, str) and "'" in y:
                    for part in y.split(','):
                        acc_of.setdefault(norm_k(plain(part)), part.strip().replace("'", stress.ACUTE))
    A = lambda x: (lambda a: a[0].upper() + a[1:] if x[0].isupper() else a)(acc_of[norm_k(x)]) if norm_k(x) in acc_of else x
    return [gs, stress.word(A(t)), [stress.word(A(x)) for x in cap_like(t, wr[:6])], de_s, rule]

if pairs_file:
    groups = {'n': [], 'v': [], 'a': [], 'p': [], 'x': []}
    for w in words:
        k = norm_k(w[4]); d = forms(w[5], w[6]); kind = {'nouns': 'n', 'verbs': 'v', 'adjectives': 'a'}.get(w[5], 'p' if k in CLOSED else 'x')
        if len(groups[kind]) >= DRILL_N[kind] or not strip(w[2]): continue
        if kind == 'x':
            groups['x'].append([stress.mono(w[0]), de_short(strip(w[2]))]); continue
        if kind == 'p':
            ds = []
            for ru, de_s, t in examples.get(k, []):
                wr = [x for x in CLOSED[k].split() if norm_k(x) != norm_k(t) and norm_k(x) != 'н' + norm_k(t)]
                gs = gap_in(ru, t)
                if gs: ds.append([gs, t, cap_like(t, wr), de_s, f'{plain(w[0])} → {t.lower()}'])
        else:
            ds = [x for x in (drill(w, d, e) for e in easy_examples(k, drill_cap(kind, len(groups[kind])))) if x]
        if ds: groups[kind].append(ds)
    def st_drill(d):  # Austrian words via tools/at_words.py; [gap sentence, answer, distractors, German, rule]
        return [stress.text(d[0]), stress.word(d[1]), [stress.word(x) for x in d[2]], at(d[3]), at(stress.text(d[4]))]
    groups = {k: (g if k == 'x' else [[st_drill(d) for d in ds] for ds in g]) for k, g in groups.items()}
    for kind, g in groups.items():
        json.dump(g, open(f'{out_dir}/drills-{kind}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('drills: ' + ', '.join(f'{k} {len(v)} words' for k, v in groups.items()), file=sys.stderr)

def acc_fix(v):
    if isinstance(v, list): return [acc_fix(x) for x in v]
    return stress.mono(', '.join(p if "'" in p or not p.strip() else stress.word(p.strip()).replace(stress.ACUTE, "'") for p in v.split(', ')))

os.makedirs(f'{out_dir}/forms', exist_ok=True)
FX = {}  # inflected form -> ranks of the words it belongs to, for the dictionary search (книги → книга)
def fx_add(v, rank, lemma):
    if isinstance(v, list):
        for x in v: fx_add(x, rank, lemma)
    elif isinstance(v, str):
        for y in v.split(','):
            y = norm_k(y.replace("'", '').replace(stress.ACUTE, '').strip())
            if y != lemma and re.fullmatch(r'[а-я][а-я-]+', y): FX.setdefault(y, set()).add(rank)
for c in range(0, N, CHUNK):
    recs = []
    for w in words[c:c + CHUNK]:
        r = forms(w[5], w[6])
        for key in ('sg', 'pl', 'pres', 'past', 'imp', 'decl', 'short', 'comp', 'sup'):
            if key in r: r[key] = acc_fix(r[key]); fx_add(r[key], c + len(recs) + 1, norm_k(w[4]))
        ex = examples.get(norm_k(w[4]))
        if ex: r['ex'] = [[stress.text(ru), de, stress.word(t)] for ru, de, t in ex]
        recs.append(r)
    with open(f'{out_dir}/forms/{c // CHUNK}.json', 'w', encoding='utf-8') as f:
        json.dump(recs, f, ensure_ascii=False, separators=(',', ':'))

# form index sharded by the first letter: fx/<code point>.tsv, loaded only for the letter being searched
import shutil
shutil.rmtree(f'{out_dir}/fx', ignore_errors=True); os.makedirs(f'{out_dir}/fx')
shards = {}
for k, rs in sorted(FX.items()): shards.setdefault(ord(k[0]), []).append(f"{k}\t{','.join(map(str, sorted(rs)))}")
for o, ls in shards.items():
    with open(f'{out_dir}/fx/{o}.tsv', 'w', encoding='utf-8') as f: f.write('\n'.join(ls) + '\n')
kn = FX.get('книги')
assert kn and words[min(kn) - 1][4] == 'книга', kn
print(f'{len(FX)} forms in {len(shards)} fx shards', file=sys.stderr)

# self-check: chunks line up with the index
first = json.load(open(f'{out_dir}/forms/0.json', encoding='utf-8'))
assert len(first) == CHUNK and first[0]['de'] and first[0]['t'] == 'n', first[0]
print(f'{N} words, {N // CHUNK} form chunks', file=sys.stderr)
