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
        if not ln.strip() or (ln.startswith('#') and not ln.startswith(('## ', '### '))):
            continue
        if ln.startswith('= '):
            lvl = ln[2:].strip(); assert lvl in LEVELS, ln
        elif ln.startswith('## '):
            title, _, tid = ln[3:].strip().partition(' @')  # "@A1-3" keeps a topic's id (= saved progress) when it moves to another level
            if not tid:
                k = 1
                while any(t['id'] == f'{lvl}-{k}' for t in topics) or f' @{lvl}-{k}' in open(os.path.join(os.path.dirname(__file__), src), encoding='utf-8').read(): k += 1
                tid = f'{lvl}-{k}'
            topics.append({'lvl': lvl, 'id': tid, 'title': title.strip(), 'text': [], 'table': [], 'ex': []}); stage = 0
        elif ln.startswith('### '):  # "### Stufe 1" … "### Stufe 3", "### Test": the exercises below belong to it
            h = ln[4:].strip(); stage = 't' if h == 'Test' else {'Leicht': 1, 'Mittel': 2, 'Schwer': 3}.get(h) or (int(h.split()[-1]) if h.startswith('Stufe ') and h.split()[-1] in '123' else None)
            if stage is None: problems.append(f'line {n}: "### Stufe 1/2/3" or "### Test"'); stage = 0
        elif re.match(r'(Kurz|Ziel|Warum|Zeit|Bsp|Fehler): ', ln):  # lesson parts: short description, goals, why, minutes, examples, typical mistakes
            k, v = ln.split(': ', 1); t = topics[-1]
            if k == 'Kurz': t['desc'] = st(v)
            elif k == 'Warum': t['why'] = st(v)
            elif k == 'Zeit': t['min'] = int(v)
            elif k == 'Ziel': t.setdefault('goals', []).append(st(v))
            elif k == 'Bsp':
                x = v.split('\t')
                if len(x) != 2: problems.append(f'line {n}: "Bsp: Russisch<TAB>Deutsch"'); continue
                t.setdefault('bsp', []).append([st(x[0]), x[1]])
            else:
                x = v.split('\t')
                if len(x) != 3: problems.append(f'line {n}: "Fehler: falsch<TAB>richtig<TAB>Erklärung"'); continue
                t.setdefault('err', []).append([st(x[0]), st(x[1]), st(x[2])])
        elif re.match(r'(Kat|W|P|Dialog): ', ln):  # Lernen (lernen.txt): category, word, phrase, dialog title
            k, v = ln.split(': ', 1); t = topics[-1]; x = v.split('\t')
            if k == 'Kat': t['cat'] = v.strip()
            elif k == 'Dialog': t.setdefault('dlg', []).append({'t': v.strip(), 'l': []})
            elif k == 'W':
                if len(x) != 5: problems.append(f'line {n}: "W: Wort<TAB>Deutsch<TAB>Wortart/Genus/Plural<TAB>Beispiel<TAB>Übersetzung"'); continue
                t.setdefault('voc', []).append([st(x[0]), x[1], st(x[2]), st(x[3]), x[4]])
            else:
                if len(x) not in (3, 4): problems.append(f'line {n}: "P: Satz<TAB>Deutsch<TAB>Erklärung[<TAB>Alternative]"'); continue
                t.setdefault('ph', []).append([st(x[0]), x[1], st(x[2]), st(x[3]) if len(x) == 4 else ''])
        elif ln.startswith('>> '):  # dialog line: ">> Name: Russisch<TAB>Deutsch"
            who, _, rest = ln[3:].partition(': '); x = rest.split('\t')
            if len(x) != 2 or not topics[-1].get('dlg'): problems.append(f'line {n}: ">> Name: Russisch<TAB>Deutsch" after "Dialog: Titel"'); continue
            topics[-1]['dlg'][-1]['l'].append([who.strip(), st(x[0]), x[1]])
        elif ln.startswith('|'):
            topics[-1]['table'].append([st(c.strip()) for c in ln.strip().strip('|').split('|')])
        elif ln.startswith('- O '):  # Dialog sortieren: "Zeile / Zeile / Zeile<TAB>Aufgabe auf Deutsch<TAB>Regel"
            parts = ln[4:].split('\t'); lines = [x.strip() for x in parts[0].split(' / ')]
            if len(parts) != 3 or len(lines) < 3: problems.append(f'line {n}: needs "O Zeile / Zeile / Zeile<TAB>Aufgabe<TAB>Regel"'); continue
            topics[-1]['ex'].append({'ord': 1, 'lines': [st(x) for x in lines], 'de': parts[1], 'rule': parts[2], 's': stage})
        elif ln.startswith('- M '):  # Wörter zuordnen: "russisch=deutsch; russisch=deutsch; …<TAB>Regel"
            parts = ln[4:].split('\t'); pr = [x.strip().split('=') for x in parts[0].split(';')]
            if len(parts) != 2 or len(pr) < 3 or any(len(x) != 2 for x in pr) or len({x[0] for x in pr}) < len(pr): problems.append(f'line {n}: needs "M ru=de; ru=de; ru=de<TAB>Regel"'); continue
            topics[-1]['ex'].append({'mt': 1, 'ru': [st(x[0].strip()) for x in pr], 'de': [x[1].strip() for x in pr], 'rule': parts[1], 's': stage})
        elif ln.startswith('- > '):
            parts = ln[4:].split('\t')
            alts = [x.strip() for x in parts[0].split(' | ')]
            bag = lambda x: sorted(re.sub(r'[?!.,]', '', x).lower().split())
            if len(parts) != 3 or any(bag(x) != bag(alts[0]) for x in alts):
                problems.append(f'line {n}: needs "> Satz | andere Wortstellung<TAB>Deutsch<TAB>Regel", same words in every variant'); continue
            topics[-1]['ex'].append({'b': 1, 'full': st(alts[0]), 'alt': [st(x) for x in alts], 'de': parts[1], 'rule': st(parts[2]), 's': stage})
        elif ln.startswith('- ! '):  # Fehlerkorrektur: "Satz mit {falsch>richtig|andere falsche}" – tap the wrong word, then pick the right form
            parts = ln[4:].split('\t')
            m = re.search(r'\{([^>|}]+)>([^|}]+)\|([^}]+)\}', parts[0]) if len(parts) == 3 else None
            if not m: problems.append(f'line {n}: needs "! Satz mit {{falsch>richtig|falsch2,falsch3}}<TAB>Deutsch<TAB>Regel"'); continue
            pre, post, bad, ok = parts[0][:m.start()], parts[0][m.end():], m.group(1).strip(), m.group(2).strip()
            wr = [bad] + [w.strip() for w in m.group(3).split(',') if w.strip() != bad]
            if ok in wr: problems.append(f'line {n}: the wrong words must differ from the right ones'); continue
            topics[-1]['ex'].append({'fx': 1, 'bad': st(pre + bad + post), 'idx': len(pre.split()), 'n': len(bad.split()), 'ru': st(pre + '_' + post), 'ok': st(ok), 'wr': [st(w) for w in wr],
                                     'full': st(pre + ok + post), 'de': parts[1], 'rule': st(parts[2]), 's': stage})
        elif ln.startswith('- = '):  # Formenbildung: "Aufgabe<TAB>Lösung|andere richtige Lösung<TAB>Regel"
            parts = ln[4:].split('\t')
            if len(parts) != 3: problems.append(f'line {n}: needs "= Aufgabe<TAB>Lösung<TAB>Regel"'); continue
            sol = [st(x.strip()) for x in parts[1].split('|')]
            topics[-1]['ex'].append({'fm': 1, 'task': st(parts[0]), 'ok': sol[0], 'alt': sol, 'full': sol[0], 'de': st(parts[0]), 'rule': st(parts[2]), 's': stage})
        elif ln.startswith('- ~ '):  # Freie Antwort: "Aufgabe auf Deutsch<TAB>Musterantwort|weitere|/regex/<TAB>Regel"
            parts = ln[4:].split('\t')
            if len(parts) != 3: problems.append(f'line {n}: needs "~ Aufgabe<TAB>Musterantwort|…<TAB>Regel"'); continue
            sol = []
            for x in parts[1].split('|'):  # a /regex/ may itself contain |
                if sol and sol[-1].startswith('/') and not (len(sol[-1]) > 1 and sol[-1].endswith('/')): sol[-1] += '|' + x
                else: sol.append(x.lstrip() if x.lstrip().startswith('/') else x.strip())
            topics[-1]['ex'].append({'fr': 1, 'full': st(sol[0]), 'alt': [x if x.startswith('/') else st(x) for x in sol], 'de': parts[0], 'rule': st(parts[2]), 's': stage})
        elif ln.startswith('- D '):  # Übersetzung Russisch → Deutsch: "Russischer Satz<TAB>Deutsch|andere richtige Übersetzung<TAB>Regel"
            parts = ln[4:].split('\t')
            if len(parts) != 3: problems.append(f'line {n}: needs "D Russisch<TAB>Deutsch|Alternative<TAB>Regel"'); continue
            de = [x.strip() for x in parts[1].split('|')]
            topics[-1]['ex'].append({'rd': 1, 'full': st(parts[0]), 'alt': de, 'de': de[0], 'rule': st(parts[2]), 's': stage})
        elif ln.startswith('- T '):  # Textverständnis: "Text<TAB>Frage auf Deutsch<TAB>richtig|falsch|falsch<TAB>Regel"
            parts = ln[4:].split('\t')
            if len(parts) != 4 or parts[2].count('|') < 1: problems.append(f'line {n}: needs "T Text<TAB>Frage<TAB>richtig|falsch|falsch<TAB>Regel"'); continue
            ans = [st(x.strip()) for x in parts[2].split('|')]
            topics[-1]['ex'].append({'tx': 1, 'text': st(parts[0]), 'q': parts[1], 'ok': ans[0], 'wr': ans[1:], 'full': st(parts[0]), 'de': parts[1], 'rule': st(parts[3]), 's': stage})
        elif ln.startswith('- ? '):  # Wer tut was?: read the Russian sentence, pick the German meaning
            parts = ln[4:].split('\t')
            if len(parts) != 4 or not parts[2].strip():
                problems.append(f'line {n}: needs "? Satz<TAB>richtige Bedeutung<TAB>falsch|falsch<TAB>Regel"'); continue
            wrong = [w.strip() for w in parts[2].split('|')]
            if parts[1] in wrong: problems.append(f'line {n}: wrong meaning equals the right one'); continue
            topics[-1]['ex'].append({'w': 1, 'full': st(parts[0]), 'ok': parts[1], 'wr': wrong, 'de': parts[1], 'rule': st(parts[3]), 's': stage})
        elif ln.startswith('- '):
            parts = ln[2:].split('\t')
            m = re.search(r'\{([^|}]+)\|([^}]+)\}', parts[0]) if len(parts) == 3 else None
            if not m or parts[0].count('{') != 1:
                problems.append(f'line {n}: needs "Satz mit {{richtig|falsch,…}}<TAB>Deutsch<TAB>Regel"'); continue
            ok, wrong = m.group(1), [w.strip() for w in m.group(2).split(',')]
            if ok in wrong or len(wrong) < 2 or len(set(wrong)) != len(wrong):
                problems.append(f'line {n}: distractors must differ from the answer and from each other'); continue
            topics[-1]['ex'].append({'ru': st(parts[0][:m.start()] + '_' + parts[0][m.end():]), 'ok': st(ok), 'wr': [st(w) for w in wrong],
                                     'full': st(parts[0][:m.start()] + ok + parts[0][m.end():]), 'de': parts[1], 'rule': st(parts[2]), 's': stage})
        else:
            topics[-1]['text'].append(st(ln.strip()))
    if src == 'grammar.txt':
        for l in LEVELS[:7]:
            if not any(t['lvl'] == l for t in topics): problems.append(f'level {l}: no topics')
    if len({t['id'] for t in topics}) != len(topics): problems.append('duplicate topic ids')
    for t in topics:
        staged = any(x['s'] for x in t['ex'])
        if staged:
            for k in (1, 2, 3) if src == 'lernen.txt' else (1, 2, 3, 't'):
                if not any(x['s'] == k for x in t['ex']): problems.append(f'{t["id"]} {t["title"]}: no exercises in {"Test" if k == "t" else "Stufe " + str(k)}')
            if any(not x['s'] for x in t['ex']): problems.append(f'{t["id"]} {t["title"]}: exercises before "### Stufe 1"')
        for x in t['ex']:
            if not x['s']: del x['s']
        if not 10 <= len(t['ex']) <= (60 if staged else 30): problems.append(f'{t["id"]} {t["title"]}: {len(t["ex"])} exercises, need 10–30')
        if src == 'lernen.txt' and not (t.get('cat') and len(t.get('voc', [])) >= 8 and len(t.get('ph', [])) >= 6 and t.get('dlg')): problems.append(f'{t["id"]} {t["title"]}: needs Kat, ≥ 8 W, ≥ 6 P and a Dialog')
        if t['table'] and len({len(r) for r in t['table']}) != 1: problems.append(f'{t["id"]} {t["title"]}: table rows differ in length')
    if problems:
        sys.exit(f'{src}:\n  ' + '\n  '.join(problems))
    json.dump(topics, open(f'{out_dir}/{dst}', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'{dst}: {len(topics)} topics, {sum(len(t["ex"]) for t in topics)} exercises', file=sys.stderr)

build('grammar.txt', 'grammar.json')
build('prefixes.txt', 'prefixes.json')
build('pronouns.txt', 'pronouns.json')
build('wortarten.txt', 'wortarten.json')
build('lernen.txt', 'lernen.json')
