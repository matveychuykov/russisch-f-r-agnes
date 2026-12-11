"""Top 2000: the 2000 most frequent dictionary words (dict.tsv is sorted by frequency), sorted into topics.
Topic = first keyword hit in the German meaning (or a fixed Russian word); otherwise a bucket by word type.
Run: python3 tools/top2000.py .  → top2000.json [[accented word, German, topic id], …]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vulg import strip
import json, re, sys
SITE = sys.argv[1] if len(sys.argv) > 1 else '.'
CATS = [  # id, name, emoji, German keywords (word starts)
 ('fam', 'Menschen & Familie', '👪', 'Mensch Leute Person Mann Frau Kind Mutter Vater Sohn Tochter Bruder Schwester Familie Freund Freundin Junge Mädchen Eltern Großmutter Oma Großvater Opa Onkel Tante Ehe Gatte Gattin Gast Nachbar Herr Dame Baby Enkel Bräutigam Braut Witwe Waise Jugend Greis Alte Kamerad Genosse Liebling Bursche Kerl Knabe Volk Name Geburt Hochzeit'),
 ('food', 'Essen & Trinken', '🍲', 'Essen essen Brot Wasser Tee Kaffee Milch Fleisch Fisch Ei Obst Apfel Gemüse Erdapfel Kartoffel Suppe Zucker Salz Wein Bier Wodka Butter Käse Kuchen Frühstück Mittagessen Abendessen trinken Hunger Durst Speise Gericht Mahlzeit Getränk Saft kochen Küche Teller Tasse Glas Flasche Löffel Gabel Messer Restaurant Café süß sauer lecker satt Beere Pilz Schwammerl Honig Mehl Grieß Brei Wurst Kohl Zwiebel'),
 ('home', 'Zuhause & Dinge', '🏠', 'Haus Wohnung Zimmer Tür Fenster Tisch Stuhl Sessel Bett Wand Boden Decke Dach Küche Schrank Kasten Lampe Licht Schlüssel Möbel Ofen Herd Treppe Stiege Ecke Hof Garten Kissen Spiegel Teppich Vorhang Kleid Kleidung Hemd Hose Mantel Jacke Schuh Stiefel Mütze Hut Tasche Koffer Uhr Telefon Buch Brief Papier Bild Foto Geschenk Ding Sache Schachtel Kiste Sack Tüte Paket Taschentuch Bürste Seife Handtuch Brille Ring Kette Puppe Spielzeug Kerze Feuer Rauch Fernseher Radio Computer Gepäck'),
 ('city', 'Stadt & Reisen', '🚉', 'Stadt Dorf Straße Platz Weg Brücke Bahnhof Zug Bus Auto Wagen Taxi Flugzeug Schiff Boot Hafen Flughafen Fahrt Reise reisen Ticket Fahrkarte Karte Hotel Gasthaus Laden Geschäft Markt Kauf kaufen verkaufen Geld Rubel Preis kosten Bank Post Kirche Museum Theater Kino Park Schule Krankenhaus Spital Apotheke Gebäude Grenze Land Hauptstadt Ausland Moskau Russland Europa Kreml Ufer Station Haltestelle Metro Fahrrad Pass Ecke Viertel Zentrum Gasse Allee'),
 ('time', 'Zeit & Zahlen', '🕐', 'Zeit Jahr Monat Woche Tag Nacht Morgen Abend Mittag Stunde Minute Sekunde Augenblick Moment Uhr heute morgen gestern bald jetzt sofort früh spät immer nie oft selten manchmal wieder schon noch lange kurz damals Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag Januar Februar März April Mai Juni Juli August September Oktober November Dezember Frühling Sommer Herbst Winter eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf zwanzig dreißig vierzig fünfzig hundert tausend Million erste zweite dritte Hälfte Paar Zahl Nummer Anfang Ende Jahrhundert Datum Feiertag Ferien Urlaub Alter Vergangenheit Zukunft Gegenwart'),
 ('body', 'Körper & Gesundheit', '🫀', 'Körper Kopf Gesicht Auge Ohr Nase Mund Lippe Zahn Zunge Hals Haar Hand Arm Bein Fuß Finger Rücken Brust Herz Blut Haut Knochen Bauch Magen Schulter Knie Stirn Wange Bart Träne Atem atmen Stimme krank Krankheit gesund Gesundheit Arzt Ärztin Schmerz Medizin Tablette Fieber Wunde Tod sterben Leben leben schlafen Schlaf müde Kraft Stärke schwach Blick lächeln weinen Kehle Seite Lunge Nerv Puls Gesundheit'),
 ('nature', 'Natur, Tiere & Wetter', '🌲', 'Natur Wald Baum Blume Gras Blatt Feld Wiese Berg Fluss See Meer Wasser Insel Himmel Sonne Mond Stern Erde Welt Luft Wind Regen Schnee Eis Wetter Sturm Gewitter Wolke Nebel Frost Kälte kalt warm heiß Hitze Tier Hund Katze Pferd Kuh Vogel Huhn Henne Fisch Bär Wolf Fuchs Hase Maus Schlange Insekt Fliege Biene Stein Sand Gold Silber Eisen Holz Steppe Feuer Licht dunkel Schatten Natur Pflanze Rose Birke Eiche Tanne Garten Ernte Küste Ufer Welle Strand Tal Hügel'),
 ('work', 'Arbeit, Schule & Gesellschaft', '💼', 'Arbeit arbeiten Beruf Dienst Amt Firma Betrieb Fabrik Werk Büro Chef Direktor Leiter Kollege Lehrer Schüler Student Universität Schule Klasse Lektion Unterricht lernen studieren Prüfung Aufgabe Übung Wissenschaft Forscher Ingenieur Polizei Polizist Soldat Armee Krieg Kampf Sieg Frieden Waffe Gewehr Offizier General Kommandeur Regierung Staat Politik Partei Präsident Minister Gesetz Gericht Recht Macht Gesellschaft Kultur Kunst Musik Lied Film Roman Gedicht Dichter Schriftsteller Zeitung Journal Nachricht Plan Projekt Problem Lösung Ergebnis Erfolg Geschäft Wirtschaft Handel Industrie Technik Maschine System Organisation Komitee Versammlung Sitzung Bericht Dokument Akte Vertrag Brigade Revolution Bürger Mitglied Bauer Arbeiter Kommune Ministerium Bezirk Gebiet Republik Union Sowjet Volk Nation Geschichte Sprache Wort Satz Buchstabe Seite Kapitel'),
 ('feel', 'Gefühle & Denken', '💭', 'Gefühl fühlen Liebe lieben Angst fürchten Freude froh glücklich Glück traurig Trauer Sorge Hoffnung hoffen Wunsch wünschen wollen Lust Mut Scham Schande Zorn wütend böse Ärger Ruhe ruhig Stolz Neid Mitleid Sehnsucht Langeweile Spaß Witz lachen Lachen denken Gedanke Idee Meinung glauben meinen Glaube Seele Geist Verstand Gedächtnis erinnern vergessen verstehen wissen kennen Wissen Wahrheit wahr Lüge Traum träumen Interesse Zweifel Überraschung Ahnung Sinn Bedeutung Vertrauen Gewissen Charakter Gott Wunder Schicksal Ehre Pflicht Fehler Schuld'),
 ('talk', 'Sprechen & Fragen', '💬', 'sagen sprechen reden erzählen fragen Frage antworten Antwort rufen schreien flüstern bitten danken Dank grüßen Gespräch Unterhaltung Rede Stimme Ruf erklären beschreiben nennen schreiben lesen hören zuhören zeigen bitte danke ja nein hallo Entschuldigung'),
 ('move', 'Bewegung & Richtung', '🧭', 'gehen fahren laufen rennen kommen ankommen weggehen ausgehen eintreten hereinkommen fliegen schwimmen springen steigen fallen sitzen stehen liegen setzen stellen legen bringen tragen führen ziehen schieben werfen fangen drehen kehren zurück vorwärts rückwärts hinauf hinunter oben unten links rechts geradeaus Richtung nah nahe weit fern hier dort da dahin hierher draußen drinnen innen außen vorn hinten neben Mitte Seite Norden Süden Osten Westen Weg verlassen folgen eilen Schritt'),
]
SMALL = set('и в не на я что тот быть с он а весь это как она по но они к у ты из мы за вы так же от для уже который ещё бы о его её их мой твой наш ваш свой себя кто где когда тут там вот только или да нет если чтобы даже потом при до без над под перед через после между про ли ну вдруг ведь уж разве лишь хоть пусть итак либо или то нибудь этот такой сам самый какой чей сколько столько почему зачем куда откуда тоже также либо мол вон ой ах эх ага ни ничто никто нечто ничего никогда нигде куда-то кто-то что-то какой-то некоторый каждый любой другой иной всякий один'.split())
OVR = dict(слеза='body', суд='work', суди́ть='work', судить='work', дело='thing', борьба='work', круг='thing', образование='work', сесть='move', садиться='move',
 черта='thing', ход='move', автор='work', попробовать='act', маленький='desc', газета='work', добрый='desc', открытый='desc', край='thing', значить='talk',
 называться='talk', средство='thing', кстати='small', поскольку='small', ибо='small', являться='act', успеть='act', тогда='time', слава='feel', обидно='feel',
 горько='feel', конечно='small', страница='work', сторона='move', вид='thing', существовать='act', существование='thing', здравствовать='talk', чудо='feel',
 пешком='move', мама='fam', папа='fam', стекло='home', свет='nature', огонь='nature', честь='feel', пост='work', автомат='thing', пространство='thing', предел='thing')
POSN = {'vi': 'act', 'vp': 'act', 'v': 'act', 'a': 'desc', 'm': 'thing', 'f': 'thing', 'n': 'thing', 'N': 'thing', 'p': 'thing'}
EXTRA = [('small', 'Kleine Wörter', '🔤'), ('act', 'Weitere Verben', '🏃'), ('desc', 'Weitere Eigenschaften', '🎨'), ('thing', 'Weitere Dinge & Begriffe', '📦'), ('adv', 'Wie? – Adverbien', '✨')]


def topic(ru, pos, de):
    if ru in SMALL: return 'small'
    if ru in OVR: return OVR[ru]
    if re.search(r'\b(zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig|\w*hundert|\w*tausend)\b', de.split(';')[0]): return 'time'
    head = re.split(r'[;(]', de)[0]  # the main meaning decides
    words = re.findall(r'[A-Za-zÄÖÜäöüß]+', head)
    for cid, _, _, kw in CATS:
        keys = kw.split()
        for w in words:
            if any(w == k or (len(k) > 3 and w[len(k):] in ('e', 'en', 'n', 's', 'er', 'es') and w.startswith(k)) for k in keys): return cid
    if pos == 'x': return 'small' if len(ru) <= 3 else 'adv'
    return POSN.get(pos, 'thing')


rows, seen = [], set()
for line in open(f'{SITE}/dict.tsv', encoding='utf-8'):
    p = line.rstrip('\n').split('\t')
    if len(p) < 3 or not strip(p[2]): continue  # only vulgar meanings: not an exercise word
    ru = p[0].replace("'", '')
    if ru in seen or (len(ru) <= 2 and ru not in SMALL and ru not in {'ой', 'ах', 'эй', 'ох'}): continue  # skips abbreviations like мм, рф
    seen.add(ru)
    de = strip(p[2]) + {'vi': ' · unvollendet', 'vp': ' · vollendet'}.get(p[1], '')  # verbs: aspect, so German → Russian is unambiguous
    rows.append([p[0].replace("'", '́'), de, topic(ru, p[1], strip(p[2]))])
    if len(rows) == 2000: break
cats = [[c, n, e] for c, n, e, _ in CATS] + [list(x) for x in EXTRA]
assert all(r[2] in {c[0] for c in cats} for r in rows)
json.dump({'cats': cats, 'words': rows}, open(f'{SITE}/top2000.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
if __name__ == '__main__':
    from collections import Counter
    print(len(rows), Counter(r[2] for r in rows).most_common())
