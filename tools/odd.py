"""Builds the word groups for the exercise „Was passt nicht?“ and writes them into index.html (between /*ODD*/ markers).
Each group: [family, German name, [[russian, emoji, German], ...]]. The odd word always comes from another family.
Usage: python3 tools/odd.py <path-to-russian-dictionary>"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import stress

G = [
 ('food', 'Obst', [('яблоко','🍎','Apfel'),('груша','🍐','Birne'),('банан','🍌','Banane'),('апельсин','🍊','Orange'),('лимон','🍋','Zitrone'),('виноград','🍇','Weintrauben'),('клубника','🍓','Erdbeere'),('вишня','🍒','Kirsche'),('арбуз','🍉','Wassermelone')]),
 ('food', 'Gemüse', [('помидор','🍅','Tomate'),('огурец','🥒','Gurke'),('морковь','🥕','Karotte'),('картошка','🥔','Kartoffel'),('лук','🧅','Zwiebel'),('капуста','🥬','Kraut'),('перец','🫑','Paprika'),('чеснок','🧄','Knoblauch'),('кукуруза','🌽','Mais')]),
 ('food', 'Getränke', [('вода','💧','Wasser'),('чай','🍵','Tee'),('кофе','☕','Kaffee'),('сок','🧃','Saft'),('молоко','🥛','Milch'),('вино','🍷','Wein'),('пиво','🍺','Bier')]),
 ('food', 'Essen', [('хлеб','🍞','Brot'),('сыр','🧀','Käse'),('суп','🍲','Suppe'),('яйцо','🥚','Ei'),('мясо','🥩','Fleisch'),('рыба','🐟','Fisch'),('торт','🎂','Torte'),('пицца','🍕','Pizza'),('масло','🧈','Butter')]),
 ('animal', 'Haustiere', [('кошка','🐈','Katze'),('собака','🐕','Hund'),('попугай','🦜','Papagei'),('хомяк','🐹','Hamster'),('кролик','🐇','Hase')]),
 ('animal', 'Bauernhof', [('корова','🐄','Kuh'),('лошадь','🐎','Pferd'),('свинья','🐖','Schwein'),('курица','🐔','Huhn'),('коза','🐐','Ziege'),('овца','🐑','Schaf'),('утка','🦆','Ente')]),
 ('animal', 'Wildtiere', [('медведь','🐻','Bär'),('волк','🐺','Wolf'),('лиса','🦊','Fuchs'),('тигр','🐅','Tiger'),('слон','🐘','Elefant'),('обезьяна','🐒','Affe'),('жираф','🦒','Giraffe'),('лев','🦁','Löwe')]),
 ('thing', 'Kleidung', [('рубашка','👔','Hemd'),('платье','👗','Kleid'),('куртка','🧥','Jacke'),('шапка','🧢','Mütze'),('носки','🧦','Socken'),('шарф','🧣','Schal'),('джинсы','👖','Jeans'),('перчатки','🧤','Handschuhe')]),
 ('thing', 'Möbel', [('стул','🪑','Stuhl'),('кровать','🛏️','Bett'),('диван','🛋️','Sofa'),('шкаф','🗄️','Kasten'),('полка','📚','Regal')]),
 ('thing', 'Küche', [('тарелка','🍽️','Teller'),('ложка','🥄','Löffel'),('вилка','🍴','Gabel'),('нож','🔪','Messer'),('чашка','☕','Tasse'),('кастрюля','🍲','Topf'),('сковородка','🍳','Pfanne')]),
 ('thing', 'Schule', [('ручка','🖊️','Kuli'),('карандаш','✏️','Bleistift'),('тетрадь','📓','Heft'),('книга','📕','Buch'),('рюкзак','🎒','Rucksack'),('линейка','📏','Lineal'),('ножницы','✂️','Schere')]),
 ('thing', 'Technik', [('телефон','📱','Handy'),('компьютер','💻','Computer'),('телевизор','📺','Fernseher'),('фотоаппарат','📷','Fotoapparat'),('наушники','🎧','Kopfhörer'),('часы','⌚','Uhr')]),
 ('move', 'Verkehrsmittel', [('машина','🚗','Auto'),('автобус','🚌','Bus'),('поезд','🚆','Zug'),('самолёт','✈️','Flugzeug'),('велосипед','🚲','Fahrrad'),('трамвай','🚋','Straßenbahn'),('метро','🚇','U-Bahn'),('такси','🚕','Taxi'),('корабль','🚢','Schiff')]),
 ('people', 'Familie', [('мама','👩','Mama'),('папа','👨','Papa'),('брат','👦','Bruder'),('сестра','👧','Schwester'),('бабушка','👵','Oma'),('дедушка','👴','Opa'),('сын','👶','Sohn'),('дочь','👱‍♀️','Tochter')]),
 ('people', 'Berufe', [('врач','👨‍⚕️','Arzt'),('учитель','👨‍🏫','Lehrer'),('повар','👨‍🍳','Koch'),('полицейский','👮','Polizist'),('пожарный','👨‍🚒','Feuerwehrmann'),('водитель','🚗','Fahrer'),('программист','👨‍💻','Programmierer'),('певица','🎤','Sängerin')]),
 ('body', 'Körper', [('голова','🗣️','Kopf'),('рука','✋','Hand'),('нога','🦵','Bein'),('глаз','👁️','Auge'),('ухо','👂','Ohr'),('нос','👃','Nase'),('рот','👄','Mund'),('зуб','🦷','Zahn')]),
 ('nature', 'Wetter', [('солнце','☀️','Sonne'),('дождь','🌧️','Regen'),('снег','❄️','Schnee'),('ветер','💨','Wind'),('облако','☁️','Wolke'),('гроза','⛈️','Gewitter'),('туман','🌫️','Nebel'),('радуга','🌈','Regenbogen')]),
 ('nature', 'Natur', [('дерево','🌳','Baum'),('цветок','🌸','Blume'),('гора','⛰️','Berg'),('море','🌊','Meer'),('река','🏞️','Fluss'),('лес','🌲','Wald'),('озеро','⛵','See'),('трава','🌿','Gras')]),
 ('place', 'Orte in der Stadt', [('магазин','🏪','Geschäft'),('аптека','💊','Apotheke'),('больница','🏥','Krankenhaus'),('школа','🏫','Schule'),('банк','🏦','Bank'),('вокзал','🚉','Bahnhof'),('кафе','☕','Café'),('музей','🏛️','Museum'),('церковь','⛪','Kirche')]),
 ('time', 'Wochentage', [('понедельник','📅','Montag'),('вторник','📅','Dienstag'),('среда','📅','Mittwoch'),('четверг','📅','Donnerstag'),('пятница','📅','Freitag'),('суббота','📅','Samstag'),('воскресенье','📅','Sonntag')]),
 ('time', 'Jahreszeiten', [('зима','⛄','Winter'),('весна','🌷','Frühling'),('лето','🏖️','Sommer'),('осень','🍂','Herbst')]),
 ('color', 'Farben', [('красный','🟥','rot'),('синий','🟦','blau'),('зелёный','🟩','grün'),('жёлтый','🟨','gelb'),('чёрный','⬛','schwarz'),('белый','⬜','weiß'),('оранжевый','🟧','orange'),('фиолетовый','🟪','lila')]),
 ('num', 'Zahlen', [('один','1️⃣','eins'),('два','2️⃣','zwei'),('три','3️⃣','drei'),('четыре','4️⃣','vier'),('пять','5️⃣','fünf'),('шесть','6️⃣','sechs'),('семь','7️⃣','sieben'),('десять','🔟','zehn')]),
 ('feel', 'Gefühle', [('радость','😊','Freude'),('грусть','😢','Traurigkeit'),('страх','😨','Angst'),('злость','😠','Wut'),('любовь','❤️','Liebe'),('удивление','😲','Staunen')]),
 ('hobby', 'Sport', [('футбол','⚽','Fußball'),('теннис','🎾','Tennis'),('хоккей','🏒','Eishockey'),('плавание','🏊','Schwimmen'),('лыжи','⛷️','Schifahren'),('бокс','🥊','Boxen'),('баскетбол','🏀','Basketball')]),
 ('hobby', 'Musikinstrumente', [('гитара','🎸','Gitarre'),('пианино','🎹','Klavier'),('скрипка','🎻','Geige'),('барабан','🥁','Trommel'),('труба','🎺','Trompete'),('саксофон','🎷','Saxofon')]),
 ('verb', 'Bewegung (Verben)', [('идти','🚶','gehen'),('бежать','🏃','laufen'),('ехать','🚗','fahren'),('лететь','✈️','fliegen'),('плыть','🏊','schwimmen'),('прыгать','🤸','springen')]),
 ('verb2', 'Essen & Trinken (Verben)', [('есть','🍽️','essen'),('пить','🥤','trinken'),('готовить','🍳','kochen'),('завтракать','🥐','frühstücken'),('ужинать','🍝','zu Abend essen')]),
 ('verb3', 'Sprechen (Verben)', [('говорить','🗣️','sprechen'),('сказать','💬','sagen'),('спрашивать','❓','fragen'),('отвечать','💡','antworten'),('кричать','📢','schreien'),('шептать','🤫','flüstern')]),
]

stress.load(sys.argv[1])
out = []
for fam, de, ws in G:
    assert len(ws) >= 4, de
    out.append([fam, de, [[stress.text(r), e, d] for r, e, d in ws]])
js = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
p = os.path.join(os.path.dirname(__file__), '..', 'index.html')
s = open(p, encoding='utf-8').read()
s2, n = re.subn(r'/\*ODD\*/.*?/\*ODD\*/', lambda m: '/*ODD*/' + js + '/*ODD*/', s, flags=re.S)
assert n == 1, 'marker missing'
open(p, 'w', encoding='utf-8').write(s2)
print(f'odd: {len(out)} Gruppen, {sum(len(g[2]) for g in out)} Wörter', file=sys.stderr)
