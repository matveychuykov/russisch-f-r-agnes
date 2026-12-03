"""Stress marks (combining acute U+0301) for Russian text, taken from the OpenRussian tables.
A word is marked only when every form spelled that way has the same stress (дома́ / до́ма stays unmarked),
it has two or more vowels and no ё (ё is always stressed)."""
import csv, re

ACUTE = '́'
VOW = 'аеиоуыэюяё'
_map = {}

def load(src):
    seen = {}
    for name in ('others', 'nouns', 'verbs', 'adjectives'):
        with open(f'{src}/{name}.csv', encoding='utf-8') as f:
            for row in csv.DictReader(f, delimiter='\t'):
                for k, v in row.items():
                    if not v or "'" not in v or k in ('translations_en', 'translations_de'):
                        continue
                    for w in v.split(','):
                        w = w.strip()
                        if w.count("'") != 1 or not re.fullmatch(r"[А-Яа-яЁё']+(?:-[А-Яа-яЁё']+)?", w):
                            continue
                        seen.setdefault(w.replace("'", '').lower(), set()).add(w.lower().index("'"))
    _map.clear()
    _map.update({k: next(iter(v)) for k, v in seen.items() if len(v) == 1})
    return len(_map)

def word(w):
    lo = w.lower()
    if ACUTE in w or 'ё' in lo or sum(c in VOW for c in lo) < 2 or lo not in _map:
        return w
    i = _map[lo]
    return w[:i] + ACUTE + w[i:]

def text(s):
    return re.sub(r'[А-Яа-яЁё]+(?:-[А-Яа-яЁё]+)?', lambda m: word(m.group(0)), s)

if __name__ == '__main__':
    import sys
    print(load(sys.argv[1]), 'stress entries')
    for t in ['Я живу в Москве.', 'Он сказал, что он дома.', 'Спасибо, хорошо!', 'Мне нравится твоя улыбка.', 'Где мои ключи?']:
        print(text(t))
