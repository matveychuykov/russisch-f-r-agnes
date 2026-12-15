"""Builds <site-dir>/grammar.json from tools/grammar.txt <site-dir>/pronouns.json from tools/pronouns.txt and <site-dir>/prefixes.json from tools/prefixes.txt
(see the header of grammar.txt for the format).
Usage: python3 tools/build_grammar.py <site-dir> <path-to-russian-dictionary>   (the dictionary adds stress marks)"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import stress

out_dir = sys.argv[1]
stress.load(sys.argv[2])
st = stress.text
LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'P', 'V', 'W']

def build(src, dst):
    topics, problems, lvl = [], [], None
    for n, ln in enumerate(open(os.path.join(os.path.dirname(__file__), src), encoding='utf-8'), 1):
        ln = ln.rstrip('\n')
        if not ln.strip() or (ln.startswith('#') and not ln.startswith('## ')):
            continue
        if ln.startswith('= '):
            lvl = ln[2:].strip(); assert lvl in LEVELS, ln
        elif ln.startswith('## '):
            title, _, tid = ln[3:].strip().partition(' @')  # "@A1-3" keeps a topic's id (= saved progress) when it moves to another level
            if not tid:
                k = 1
                while any(t['id'] == f'{lvl}-{k}' for t in topics) or f' @{lvl}-{k}' in open(os.path.join(os.path.dirname(__file__), src), encoding='utf-8').read(): k += 1
                tid = f'{lvl}-{k}'
            topics.append({'lvl': lvl, 'id': tid, 'title': title.strip(), 'text': [], 'table': [], 'ex': []})
        elif ln.startswith('|'):
            topics[-1]['table'].append([st(c.strip()) for c in ln.strip().strip('|').split('|')])
        elif ln.startswith('- > '):
            parts = ln[4:].split('\t')
            alts = [x.strip() for x in parts[0].split(' | ')]
            bag = lambda x: sorted(re.sub(r'[?!.,]', '', x).lower().split())
            if len(parts) != 3 or any(bag(x) != bag(alts[0]) for x in alts):
                problems.append(f'line {n}: needs "> Satz | andere Wortstellung<TAB>Deutsch<TAB>Regel", same words in every variant'); continue
            topics[-1]['ex'].append({'b': 1, 'full': st(alts[0]), 'alt': [st(x) for x in alts], 'de': parts[1], 'rule': st(parts[2])})
        elif ln.startswith('- ? '):  # Wer tut was?: read the Russian sentence, pick the German meaning
            parts = ln[4:].split('\t')
            if len(parts) != 4 or not parts[2].strip():
                problems.append(f'line {n}: needs "? Satz<TAB>richtige Bedeutung<TAB>falsch|falsch<TAB>Regel"'); continue
            wrong = [w.strip() for w in parts[2].split('|')]
            if parts[1] in wrong: problems.append(f'line {n}: wrong meaning equals the right one'); continue
            topics[-1]['ex'].append({'w': 1, 'full': st(parts[0]), 'ok': parts[1], 'wr': wrong, 'de': parts[1], 'rule': st(parts[3])})
        elif ln.startswith('- '):
            parts = ln[2:].split('\t')
            m = re.search(r'\{([^|}]+)\|([^}]+)\}', parts[0]) if len(parts) == 3 else None
            if not m or parts[0].count('{') != 1:
                problems.append(f'line {n}: needs "Satz mit {{richtig|falsch,…}}<TAB>Deutsch<TAB>Regel"'); continue
            ok, wrong = m.group(1), [w.strip() for w in m.group(2).split(',')]
            if ok in wrong or len(wrong) < 2 or len(set(wrong)) != len(wrong):
                problems.append(f'line {n}: distractors must differ from the answer and from each other'); continue
            topics[-1]['ex'].append({'ru': st(parts[0][:m.start()] + '_' + parts[0][m.end():]), 'ok': st(ok), 'wr': [st(w) for w in wrong],
                                     'full': st(parts[0][:m.start()] + ok + parts[0][m.end():]), 'de': parts[1], 'rule': st(parts[2])})
        else:
            topics[-1]['text'].append(st(ln.strip()))
    if src == 'grammar.txt':
        for l in LEVELS[:7]:
            if not any(t['lvl'] == l for t in topics): problems.append(f'level {l}: no topics')
    if len({t['id'] for t in topics}) != len(topics): problems.append('duplicate topic ids')
    for t in topics:
        if not 10 <= len(t['ex']) <= 30: problems.append(f'{t["id"]} {t["title"]}: {len(t["ex"])} exercises, need 10–30')
        if t['table'] and len({len(r) for r in t['table']}) != 1: problems.append(f'{t["id"]} {t["title"]}: table rows differ in length')
    if problems:
        sys.exit(f'{src}:\n  ' + '\n  '.join(problems))
    json.dump(topics, open(f'{out_dir}/{dst}', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'{dst}: {len(topics)} topics, {sum(len(t["ex"]) for t in topics)} exercises', file=sys.stderr)

build('grammar.txt', 'grammar.json')
build('prefixes.txt', 'prefixes.json')
build('pronouns.txt', 'pronouns.json')
