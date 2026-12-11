"""Vulgar German meanings (OpenRussian lists e.g. иметь: „haben; bumsen“): marked in the dictionary, left out of exercises."""
import re
VULG = re.compile(r'(?i)(?<![a-zäöüß])(ficken|vögeln|bumsen|poppen|wichsfinger|wichsen|wichser|bumsfinger|fotze|möse|titten|möpse|arsch(?!in)\w*|hure\w*|\w+hure(?![a-zäöüß])|nutte|schlampe|\w*schei(?:ß|ss)\w*|kacke|pissen|abspritzen|schwuchtel|pimmel|nille|schwengel|pussi|muschi|flittchen|\w*miststück|dreckstück|tusse|luder|stinkefinger)(?![a-zäöüß])')
RU_RUDE = re.compile(r'(?i)бля|ху[йеёя]|пизд|[её]б[аеуы]|сук[аи]|жоп|говн|дерьм|сран')
TAG = ' (vulg. Slang)'  # no comma: strip() splits at commas
def _items(de): return re.split(r'([;,]\s*)', de)
def mark(de):
    return ''.join(p + TAG if i % 2 == 0 and VULG.search(p) and TAG not in p else p for i, p in enumerate(_items(de)))
def strip(de):
    groups = []
    for g in de.split(';'):
        keep = [x.strip() for x in g.split(',') if x.strip() and not VULG.search(x) and 'vulg.' not in x]
        if keep: groups.append(', '.join(keep))
    return '; '.join(groups)
def rude(text): return bool(VULG.search(text) or RU_RUDE.search(text))
if __name__ == '__main__':
    assert strip('haben, besitzen; bumsen, ficken, vögeln') == 'haben, besitzen'
    assert mark('Hintern, Arsch, Po') == 'Hintern, Arsch (vulg. Slang), Po'
    assert strip('Glas, Glasscheibe') == 'Glas, Glasscheibe' and strip('Schwanz, Schweif') == 'Schwanz, Schweif'
    assert not rude('Bescheid wissen') and rude('Das ist Scheiße.')
    assert strip('Mandschurei') == 'Mandschurei' and strip('Arschin (Längenmass)') == 'Arschin (Längenmass)' and strip('Hure, Nutte') == '' and strip('Straßenhure') == ''
    print('ok')
