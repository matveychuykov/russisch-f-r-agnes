"""Stages of the „Welt“ places (welt.json → places[].st, drawn by wOrt() in index.html) and the six newer places.
q(sentence with [right ending], German, 'wrong,wrong:why' …) – '–' = no ending. Every word with two vowels carries its stress mark (checked in build()).
Step: l = what the person says, hid = only heard until solved, t = task, its = things 'img|word|key', ok = right key (missing = free choice), no = hint after a wrong tap,
it = thing to drag onto one of its, put = thing to add n times, to = plate/bed/pot/goal, q = sentence or {key: sentence}, on = only if these flags are set (oFlags() in index.html).
A list instead of a step = variants that change from visit to visit (same position in every list belongs together)."""
import re
A = '\u0301'
def q(s, de, *wrong):
    m = re.fullmatch(r'(.*?)([^\s«\[]*)\[(.+?)\](.*)', s)
    a, st, end, z = m.groups()
    whole = lambda e: (st.replace(A, '') if A in e else st) + ('' if e == '–' else e)
    o = [[end, whole(end), '']]
    for w in wrong:
        es, why = w.split(':', 1)
        o += [[e, whole(e), why.strip()] for e in es.split(',')]
    assert len(o) == 3 and len({x[0] for x in o}) == 3, s
    return [a, st, z, de, o]
def th(*x):  # 'g1-2|word|third'
    r = []
    for s in x:
        i, *b = s.split('|')
        r.append([i if '/' in i or i[:1] == '#' or i == 'karte' else 'odd/' + i, *b])
    return r
def S(l, t=None, **k):
    for n in ('its',):
        if n in k: k[n] = th(*k[n])
    for n in ('it', 'put'):
        if n in k: k[n] = th(k[n])[0]
    return dict(l=l, **({'t': t} if t else {}), **k)

PAY = S(['Ка́ртой и́ли нали́чными?', 'Mit Karte oder bar?'], ['Как ты пла́тишь?', 'Wie zahlst du?'], its=['karte|ка́рта|k', 'ui/coins|де́ньги|b'], q=dict(
    k=q('Плачу́ ка́рт[ой].', 'Ich zahle mit Karte.', 'а,у:Womit? Das Mittel steht im Instrumental: ка́ртой.'),
    b=q('Плачу́ нали́чн[ыми].', 'Ich zahle bar.', 'ые,ых:Womit? Das Mittel steht im Instrumental: нали́чными.')))

def zahl(l, ru, de, put, n, sent, sde, *w, **k):
    return S(l, [ru, de], put=put, n=n, q=q(sent, sde, *w), **k)
G1 = 'Nach 2, 3, 4 steht der Genitiv Singular: '; G5 = 'Ab 5 steht der Genitiv Plural: '

ST = {}
ST['markt'] = dict(err='Am Markt', w=['#a9d7ee', '#e6f4fa'], g='wood', aw=1, L='odd/g17-0', R=['Це́ны', ['Я́блоко', '40'], ['Огуре́ц', '25'], ['Гру́ша', '50']],
  look=['Ры́нок', 'Der Markt'], task=['Нажима́й на ве́щи, пото́м иди́ за поку́пками.', 'Tipp auf die Sachen, dann geh einkaufen.'], line=['Подходи́те! Всё све́жее!', 'Kommen Sie! Alles frisch!'],
  items=th('g1-1|огуре́ц|die Gurke', 'g1-0|помидо́р|die Tomate', 'g0-1|гру́ша|die Birne', 'g1-2|морко́вь|die Karotte', 'g0-0|я́блоко|der Apfel', 'g1-4|лук|die Zwiebel', 'g1-5|капу́ста|das Kraut'),
  steps=[
   [zahl(['Ско́лько я́блок?', 'Wie viele Äpfel?'], 'В спи́ске: я́блоки – 3', 'Auf dem Zettel: Äpfel – 3', 'g0-0|я́блоко', 3, 'Да́йте, пожа́луйста, три я́блок[а].', 'Geben Sie mir bitte drei Äpfel.', 'о,–:' + G1 + 'три я́блока.', f=2),
    zahl(['Ско́лько я́блок?', 'Wie viele Äpfel?'], 'В спи́ске: я́блоки – 5', 'Auf dem Zettel: Äpfel – 5', 'g0-0|я́блоко', 5, 'Да́йте, пожа́луйста, пять я́блок[–].', 'Geben Sie mir bitte fünf Äpfel.', 'а,и:' + G5 + 'пять я́блок.', f=2),
    zahl(['Ско́лько груш?', 'Wie viele Birnen?'], 'В спи́ске: гру́ши – 2', 'Auf dem Zettel: Birnen – 2', 'g0-1|гру́ша', 2, 'Да́йте, пожа́луйста, две гру́ш[и].', 'Geben Sie mir bitte zwei Birnen.', 'а,–:' + G1 + 'две гру́ши.', f=1)],
   [zahl(['Что ещё?', 'Was noch?'], 'В спи́ске: огурцы́ – 5', 'Auf dem Zettel: Gurken – 5', 'g1-1|огуре́ц', 5, 'И ещё пять огурц[о́в].', 'Und noch fünf Gurken.', 'а́,ы́:' + G5 + 'пять огурцо́в.'),
    zahl(['Что ещё?', 'Was noch?'], 'В спи́ске: помидо́ры – 4', 'Auf dem Zettel: Tomaten – 4', 'g1-0|помидо́р', 4, 'И ещё четы́ре помидо́р[а].', 'Und noch vier Tomaten.', 'ы,ов:' + G1 + 'четы́ре помидо́ра.'),
    zahl(['Что ещё?', 'Was noch?'], 'В спи́ске: огурцы́ – 2', 'Auf dem Zettel: Gurken – 2', 'g1-1|огуре́ц', 2, 'И ещё два огурц[а́].', 'Und noch zwei Gurken.', 'ы́,о́в:' + G1 + 'два огурца́.')],
   S(['С вас пятьсо́т рубле́й!', 'Das macht 500 Rubel!'], R=['Це́ны', ['Ито́го', '500']], q=q('Э́то до́рог[о]! А деше́вле мо́жно?', 'Das ist teuer! Geht es auch billiger?', 'ая,ой:Nach э́то ohne Hauptwort steht die Form auf -о: э́то до́рого.')),
   dict(PAY, l=['Ла́дно, для вас – четы́реста!', 'Na gut, für Sie 400!'], R=['Це́ны', ['Бы́ло', '500'], ['Ито́го', '400']])],
  end=['Заходи́те ещё!', 'Kommen Sie wieder!'], tip=['Лук и карто́шка в корзи́не. Мо́жно вари́ть борщ на ку́хне!', 'Zwiebeln und Erdäpfel sind im Korb. Damit kannst du in der Küche Borschtsch kochen!'], set='korb')

def zug(stadt, zeit, k, qz, gleis, ge, qg, de):
    return [S(['Куда́ вы е́дете?', 'Wohin fahren Sie?'], [f'Твой по́езд в {zeit}. Найди́ его́ на табло́.', f'Dein Zug fährt um {zeit}. Such ihn auf der Tafel.'], its=['#Ту́ла||t', '#Каза́нь||k', '#Москва́||m'], ok=k, no='Schau auf die Tafel: Welche Stadt steht neben deiner Uhrzeit?', q=qz),
            S([f'По́езд отправля́ется с {gleis} пути́.', f'Der Zug fährt von Gleis {ge}.'], ['Послу́шай. Како́й путь?', 'Hör zu. Welches Gleis?'], hid=1, its=['#Путь 1||1', '#Путь 2||2', '#Путь 3||3'], ok=ge, no='Hör noch einmal: пе́рвого = 1, второ́го = 2, тре́тьего = 3.', q=qg)]
W = 'Wohin? в + Akkusativ: '
PR = 'Wo? на + Präpositiv: '
Z = [zug('Ту́ла', '14:20', 't', q('Биле́т в Ту́л[у], пожа́луйста.', 'Eine Fahrkarte nach Tula, bitte.', 'а,е:' + W + 'в Ту́лу.'), 'тре́тьего', '3', q('По́езд стои́т на тре́ть[ем] пути́.', 'Der Zug steht auf Gleis drei.', 'его,ий:' + PR + 'на тре́тьем пути́.'), ''),
     zug('Каза́нь', '14:45', 'k', q('Биле́т в Каза́н[ь], пожа́луйста.', 'Eine Fahrkarte nach Kasan, bitte.', 'и,ю:' + W + 'Wörter auf -ь bleiben gleich: в Каза́нь.'), 'второ́го', '2', q('По́езд стои́т на втор[о́м] пути́.', 'Der Zug steht auf Gleis zwei.', 'о́го,о́й:' + PR + 'на второ́м пути́.'), ''),
     zug('Москва́', '15:10', 'm', q('Биле́т в Москв[у́], пожа́луйста.', 'Eine Fahrkarte nach Moskau, bitte.', 'а́,е́:' + W + 'в Москву́.'), 'пе́рвого', '1', q('По́езд стои́т на пе́рв[ом] пути́.', 'Der Zug steht auf Gleis eins.', 'ого,ый:' + PR + 'на пе́рвом пути́.'), '')]
ST['bahnhof'] = dict(err='Am Bahnhof', w=['#c98d6a', '#e2b592'], g='stone', L='clock', R=['По́езд', ['Ту́ла', '14:20'], ['Каза́нь', '14:45'], ['Москва́', '15:10']],
  look=['Вокза́л', 'Der Bahnhof'], task=['Осмотри́сь, пото́м купи́ биле́т.', 'Schau dich um, dann kauf eine Fahrkarte.'], line=['Здра́вствуйте! Ка́сса рабо́тает.', 'Guten Tag! Die Kassa ist offen.'],
  items=th('g12-2|по́езд|der Zug', 'g10-4|рюкза́к|der Rucksack', 'g11-5|часы́|die Uhr', 'ui/coins|де́ньги|das Geld', 'g12-5|трамва́й|die Straßenbahn', 'g12-1|авто́бус|der Bus', 'g12-6|метро́|die U-Bahn'),
  steps=[[z[0] for z in Z],
   S(['На како́й день?', 'Für welchen Tag?'], ['Вы́бери день.', 'Such dir einen Tag aus.'], its=['#Ср||a', '#Пт||b', '#Сб||c'], q=dict(
     a=q('На сре́д[у], пожа́луйста.', 'Für Mittwoch, bitte.', 'а,е:Für welchen Tag? на + Akkusativ: на сре́ду.'), b=q('На пя́тниц[у], пожа́луйста.', 'Für Freitag, bitte.', 'а,е:Für welchen Tag? на + Akkusativ: на пя́тницу.'), c=q('На суббо́т[у], пожа́луйста.', 'Für Samstag, bitte.', 'а,е:Für welchen Tag? на + Akkusativ: на суббо́ту.'))),
   [z[1] for z in Z],
   S(['Поспеши́те, по́езд уже́ здесь!', 'Beeilen Sie sich, der Zug ist schon da!'], ['Поста́вь рюкза́к в по́езд.', 'Stell den Rucksack in den Zug.'], it='g10-4|рюкза́к', its=['g12-5|трамва́й|a', 'g12-2|по́езд|p', 'g12-1|авто́бус|b'], ok='p', no='По́езд ist der Zug.', q=q('Я сажу́сь в по́езд[–].', 'Ich steige in den Zug ein.', 'е,а:Wohin? в + Akkusativ, unbelebt wie die Grundform: в по́езд.'))],
  end=['Счастли́вого пути́!', 'Gute Reise!'])

ST['datscha'] = dict(err='Auf der Datscha', w=['#9fd3ee', '#e9f6e4'], g='grass', L='odd/g17-0', R='pin/datscha',
  look=['Да́ча', 'Die Datscha'], task=['Осмотри́сь, пото́м помоги́ ба́бушке.', 'Schau dich um, dann hilf Oma.'], line=['Ой, вну́ченька прие́хала!', 'Oh, mein Enkerl ist da!'],
  items=th('g1-3|карто́шка|die Erdäpfel', 'g1-4|лук|die Zwiebel', 'g1-5|капу́ста|das Kraut', 'g17-1|цвето́к|die Blume', 'g1-2|морко́вь|die Karotte', 'g0-6|клубни́ка|die Erdbeere', 'g5-5|овца́|das Schaf'),
  steps=[
   zahl(['Смотри́, морко́вь вы́росла!', 'Schau, die Karotten sind gewachsen!'], 'Собери́ 4 морко́вки.', 'Ernte 4 Karotten.', 'g1-2|морко́вь', 4, 'Гото́во! Я [собрала́] морко́вь.', 'Fertig! Ich habe die Karotten geerntet.', 'собира́ла:Die Arbeit ist fertig, das Ergebnis zählt: vollendet, собрала́.', 'собра́л:Als Frau sagst du: собрала́.', f=1, on='grown'),
   [zahl(['Посади́ морко́вь, пожа́луйста!', 'Setz bitte Karotten!'], 'Посади́ 4 морко́вки.', 'Setz 4 Karotten.', 'g1-2|морко́вь', 4, 'Гото́во! Я [посади́ла] морко́вь.', 'Fertig! Ich habe die Karotten gesetzt.', 'сажа́ла:Die Arbeit ist fertig, das Ergebnis zählt: vollendet, посади́ла.', 'посади́л:Als Frau sagst du: посади́ла.', f=1, to='bed'),
    zahl(['Посади́ лук, пожа́луйста!', 'Setz bitte Zwiebeln!'], 'Посади́ 5 лу́ковиц.', 'Setz 5 Zwiebeln.', 'g1-4|лук', 5, 'Гото́во! Я [посади́ла] лук.', 'Fertig! Ich habe die Zwiebeln gesetzt.', 'сажа́ла:Die Arbeit ist fertig, das Ergebnis zählt: vollendet, посади́ла.', 'посади́л:Als Frau sagst du: посади́ла.', f=1, to='bed')],
   S(['Тепе́рь поле́й, пожа́луйста!', 'Jetzt gieß bitte!'], ['Чем полива́ют?', 'Womit gießt man?'], its=['g2-4|молоко́|m', 'g2-0|вода́|w', 'g2-3|сок|s'], ok='w', no='Pflanzen brauchen Wasser: вода́.', q=q('Я до́лго [полива́ла] гря́дку.', 'Ich habe das Beet lange gegossen.', 'полила́:до́лго (lange) zeigt den Vorgang: unvollendet, полива́ла.', 'полива́л:Als Frau sagst du: полива́ла.')),
   S(['А цвето́к поста́вь на стол.', 'Und die Blume stell auf den Tisch.'], ['Куда́ поста́вить цвето́к?', 'Wohin mit der Blume?'], it='g17-1|цвето́к', its=['g8-1|крова́ть|k', 'g27-4|стол|t', 'g8-0|стул|s'], ok='t', no='Стол ist der Tisch, стул der Sessel.', q=q('Я поста́вила цвето́к на стол[–].', 'Ich habe die Blume auf den Tisch gestellt.', 'е,а:Wohin? на + Akkusativ: на стол. (Wo? на столе́)'))],
  end=['Спаси́бо, моя́ хоро́шая!', 'Danke, meine Liebe!'], tip=['Приходи́ за́втра: в ого́роде всё вы́растет!', 'Komm morgen wieder: Dann ist alles gewachsen!'], set='beet')

TUT = 'Ein Körperteil tut weh: боли́т. Mehrere: боля́т.'
weh1 = lambda w, de: q(f'У меня́ бол[и́т] {w}.', de, 'я́т,е́ть:' + TUT)
weh2 = lambda w, de: q(f'У меня́ бол[я́т] {w}.', de, 'и́т,е́ть:' + TUT)
def mittel(l, t, ok, qq): return S(l, t, its=['#сиро́п||s', '#ка́пли||k', 'pin/apotheke|табле́тки|t'], ok=ok, no='Schau auf die Tafel: Dort steht, was wogegen hilft.', q=qq, R=['Апте́ка', ['Сиро́п', '🗣️'], ['Ка́пли', '👃'], ['Табле́тки', '🤕']])
ST['apotheke'] = dict(err='In der Apotheke', w=['#7fb9c9', '#b9dbe2'], g='white', L='win', R=['Апте́ка', ['Сиро́п', '210'], ['Ка́пли', '180'], ['Табле́тки', '340']],
  look=['Апте́ка', 'Die Apotheke'], task=['Нажима́й и слу́шай, пото́м расскажи́, что боли́т.', 'Tipp und hör zu, dann sag, was wehtut.'], line=['До́брый день! Чем помо́чь?', 'Guten Tag! Wie kann ich helfen?'],
  items=th('g15-0|голова́|der Kopf', 'g15-4|у́хо|das Ohr', 'g15-1|рука́|die Hand, der Arm', 'g15-2|нога́|der Fuß, das Bein', 'g15-7|зуб|der Zahn', 'g15-5|нос|die Nase', 'g15-3|глаз|das Auge'),
  steps=[
   S(['Что у вас боли́т?', 'Was tut Ihnen weh?'], ['Покажи́, что боли́т.', 'Zeig, was wehtut.'], its=['g15-0|голова́|a', 'g15-7|зуб|b', 'g15-1|рука́|c', 'g15-4|у́хо|d'], q=dict(a=weh1('голова́', 'Mir tut der Kopf weh.'), b=weh1('зуб', 'Mir tut ein Zahn weh.'), c=weh1('рука́', 'Mir tut die Hand weh.'), d=weh1('у́хо', 'Mir tut ein Ohr weh.'))),
   S(['А что ещё боли́т?', 'Und was tut noch weh?'], ['Тепе́рь боля́т две ве́щи.', 'Jetzt tun gleich zwei Dinge weh.'], its=['g15-2|но́ги|a', 'g15-3|глаза́|b', 'g15-4|у́ши|c'], q=dict(a=weh2('но́ги', 'Mir tun die Füße weh.'), b=weh2('глаза́', 'Mir tun die Augen weh.'), c=weh2('у́ши', 'Mir tun die Ohren weh.'))),
   [mittel(['У вас ка́шель?', 'Haben Sie Husten?'], ['У тебя́ ка́шель. Вы́бери лека́рство.', 'Du hast Husten. Such das Mittel aus.'], 's', q('Да́йте что́-нибудь от ка́шл[я].', 'Geben Sie mir etwas gegen Husten.', 'ь,ю:Gegen etwas = от + Genitiv: от ка́шля.')),
    mittel(['У вас на́сморк?', 'Haben Sie Schnupfen?'], ['У тебя́ на́сморк. Вы́бери лека́рство.', 'Du hast Schnupfen. Such das Mittel aus.'], 'k', q('Да́йте что́-нибудь от на́сморк[а].', 'Geben Sie mir etwas gegen Schnupfen.', '–,у:Gegen etwas = от + Genitiv: от на́сморка.')),
    mittel(['Голова́ всё ещё боли́т?', 'Tut der Kopf noch weh?'], ['Вы́бери лека́рство от бо́ли.', 'Such das Mittel gegen Schmerzen aus.'], 't', q('Да́йте что́-нибудь от бо́л[и].', 'Geben Sie mir etwas gegen Schmerzen.', 'ь,ю:Gegen etwas = от + Genitiv: от бо́ли.'))],
   zahl(['Принима́йте три ра́за в день.', 'Nehmen Sie es dreimal am Tag.'], 'Положи́ табле́тки на день.', 'Leg die Tabletten für einen Tag hin.', 'pin/apotheke|табле́тка', 3, 'Три ра́з[а] в день, я поняла́.', 'Dreimal am Tag, verstanden.', '–,ов:' + G1 + 'три ра́за.', f=1)],
  end=['Выздора́вливайте!', 'Gute Besserung!'])

def hoer(l, de, its, ok, no, qq): return S([l, de], ['Послу́шай врача́ и покажи́.', 'Hör dem Arzt zu und zeig es.'], hid=1, its=its, ok=ok, no=no, q=qq)
K = ['g15-6|рот|r', 'g15-1|рука́|h', 'g15-3|глаза́|g', 'g15-2|нога́|n']
ST['arzt'] = dict(err='Beim Arzt', w=['#8fb4dd', '#cfe0f2'], g='white', L='win', R='pin/arzt',
  look=['Врач', 'Der Arzt'], task=['Нажима́й и слу́шай, пото́м иди́ на осмо́тр.', 'Tipp und hör zu, dann lass dich untersuchen.'], line=['Здра́вствуйте! Сади́тесь.', 'Guten Tag! Nehmen Sie Platz.'],
  items=th('g15-3|глаз|das Auge', 'g15-4|у́хо|das Ohr', 'g15-5|нос|die Nase', 'g15-1|рука́|die Hand, der Arm', 'g15-6|рот|der Mund', 'g15-7|зуб|der Zahn', 'g15-2|нога́|der Fuß, das Bein'),
  steps=[
   hoer('Откро́йте рот!', 'Machen Sie den Mund auf!', K, 'r', 'Рот ist der Mund.', q('Врач говори́т: «Откро́й[те] рот!»', 'Der Arzt sagt: „Machen Sie den Mund auf!“', '–:So spricht man mit du. Zu „Sie“ (вы) gehört -те: откро́йте.', 'шь:Eine Aufforderung an „Sie“ (вы) endet auf -те: откро́йте.')),
   hoer('Подними́те ру́ку!', 'Heben Sie die Hand!', K, 'h', 'Рука́ ist die Hand.', q('Я поднима́ю ру́к[у].', 'Ich hebe die Hand.', 'а,и:Wen oder was hebe ich? Akkusativ: ру́ку.')),
   [hoer('Закро́йте глаза́!', 'Schließen Sie die Augen!', K, 'g', 'Глаза́ sind die Augen.', q('Я закрыва́ю глаз[а́].', 'Ich schließe die Augen.', '–,у:Mehrzahl von глаз: глаза́.')),
    hoer('Покажи́те но́гу!', 'Zeigen Sie mir den Fuß!', K, 'n', 'Нога́ ist der Fuß oder das Bein.', q('Я пока́зываю но́г[у].', 'Ich zeige den Fuß.', 'а,и:Wen oder was zeige ich? Akkusativ: но́гу.'))],
   S(['Вот ваш реце́пт.', 'Hier ist Ihr Rezept.'], ['Прочита́й реце́пт: что нельзя́?', 'Lies das Rezept: Was ist verboten?'], R=['Реце́пт', ['Чай', 'мно́го'], ['Сон', 'до́лго'], ['Спорт', 'нельзя́']], its=['g2-1|чай|c', 'g24-0|спорт|s', 'g8-1|сон|b'], ok='s', no='Нельзя́ heißt „darf man nicht“.', q=q('Мне нельзя́ занима́ться спо́рт[ом].', 'Ich darf keinen Sport machen.', 'а,у:занима́ться (sich beschäftigen) braucht den Instrumental: спо́ртом.'))],
  end=['Бу́дьте здоро́вы!', 'Bleiben Sie gesund!'])

ST['taxi'] = dict(err='Im Taxi', w=['#2b2f55', '#5b4f86'], g='road', L='win', R=['Такси́', ['Вре́мя', '8 мин'], ['Цена́', '400']],
  look=['Такси́', 'Das Taxi'], task=['Слу́шай слова́, пото́м говори́ Ге́не доро́гу.', 'Hör dir die Wörter an, dann sag Gena den Weg an.'], line=['До́брый ве́чер! Сади́тесь!', 'Guten Abend! Steigen Sie ein!'],
  items=th('g12-7|такси́|das Taxi', 'g12-0|маши́на|das Auto', 'g18-5|вокза́л|der Bahnhof', 'g18-7|музе́й|das Museum', 'g18-2|больни́ца|das Krankenhaus', 'g10-4|рюкза́к|der Rucksack', 'ui/coins|де́ньги|das Geld'),
  steps=[S(['Куда́ е́дем?', 'Wohin geht’s?'], map=1), dict(PAY, l=['С вас четы́реста рубле́й.', 'Das macht 400 Rubel.'])],
  end=['Хоро́шего ве́чера!', 'Schönen Abend noch!'])

ORTE = ['g18-7|музе́й|m', 'g18-8|собо́р|s', 'g12-8|кора́бль|k', 'g18-6|кафе́|c']
ST['spb'] = dict(err='In Petersburg', w=['#f0a9b8', '#fbdcc6'], g='stone', L='pin/spb', R=['Прогу́лка', ['1', 'Музе́й'], ['2', 'Мост'], ['3', 'Кора́бль']],
  look=['Петербу́рг', 'Petersburg'], task=['Осмотри́сь, пото́м расскажи́ о прогу́лке.', 'Schau dich um, dann erzähl vom Spaziergang.'], line=['Добро́ пожа́ловать в Петербу́рг!', 'Willkommen in Petersburg!'],
  items=th('g18-7|музе́й|das Museum', 'g18-8|собо́р|die Kathedrale', 'g17-4|река́|der Fluss', 'g12-8|кора́бль|das Schiff', 'g18-6|кафе́|das Café', 'g12-6|метро́|die U-Bahn', 'g11-3|ка́мера|die Kamera'),
  steps=[
   S(['Куда́ мы пошли́ снача́ла?', 'Wohin sind wir zuerst gegangen?'], ['Посмотри́ на план прогу́лки.', 'Schau auf den Plan.'], its=ORTE, ok='m', no='Auf dem Plan steht an erster Stelle: Музе́й.', q=q('Снача́ла мы [во]шли́ в музе́й.', 'Zuerst sind wir ins Museum hineingegangen.', 'вы:вы- heißt hinaus. Hinein = во-: вошли́ в музе́й.', 'пере:пере- heißt hinüber. Hinein = во-: вошли́ в музе́й.')),
   S(['А пото́м?', 'Und dann?'], q=q('Пото́м мы [вы́]шли из музе́я.', 'Dann sind wir aus dem Museum herausgegangen.', 'во:во- heißt hinein. Hinaus = вы-: вы́шли из музе́я.', 'пере:пере- heißt hinüber. Hinaus = вы-: вы́шли из музе́я.')),
   S(['А река́? Как мы шли?', 'Und der Fluss? Wie sind wir gegangen?'], ['Нажми́ на мост.', 'Tipp auf die Brücke.'], sc='bridge', its=[], ok='b', q=q('Мы [пере]шли́ че́рез мост.', 'Wir sind über die Brücke gegangen.', 'во:во- heißt hinein. Hinüber = пере-: перешли́ че́рез мост.', 'вы:вы- heißt hinaus. Hinüber = пере-: перешли́ че́рез мост.'), on='!night'),
   S(['Уже́ по́здно, мост развели́!', 'Es ist spät, die Brücke ist offen!'], ['Моста́ нет. На чём пое́дем?', 'Keine Brücke. Womit fahren wir?'], sc='open', its=['g12-7|такси́|t', 'g12-4|велосипе́д|v', 'g12-0|маши́на|m'], q=q('Мы [объ]е́хали центр.', 'Wir sind um das Zentrum herumgefahren.', 'пере:Hinüber geht es nicht, die Brücke ist offen. Außen herum = объ-: объе́хали.', 'вы:вы- heißt hinaus. Außen herum = объ-: объе́хали.'), on='night'),
   S(['Где мы бы́ли в конце́?', 'Wo waren wir am Schluss?'], ['Посмотри́ на план прогу́лки.', 'Schau auf den Plan.'], its=ORTE, ok='k', no='Auf dem Plan steht an letzter Stelle: Кора́бль.', q=q('В конце́ мы бы́ли на корабл[е́].', 'Am Schluss waren wir auf dem Schiff.', 'ь,я́:Wo? на + Präpositiv: на корабле́.'))],
  end=['Приезжа́йте ещё!', 'Kommen Sie wieder!'])

GA = ['g13-4|ба́бушка|b', 'g13-5|де́душка|d', 'g13-0|ма́ма|m', 'g13-2|брат|r']
DAT = 'Für wen? Wem? Dativ: '
ST['party'] = dict(err='Am Geburtstag', w=['#8d6fc0', '#c9a7dd'], g='wood', fl=1, L='pin/party', R='odd/g23-0',
  look=['День рожде́ния', 'Die Geburtstagsfeier'], task=['Познако́мься с гостя́ми, пото́м разда́й пода́рки.', 'Lern die Gäste kennen, dann verteil die Geschenke.'], line=['Приве́т! Проходи́!', 'Hallo! Komm rein!'],
  items=th('g13-4|ба́бушка|die Oma', 'g13-5|де́душка|der Opa', 'g13-0|ма́ма|die Mama', 'g13-2|брат|der Bruder', 'ui/gift|пода́рок|das Geschenk', 'g3-6|торт|die Torte', 'g25-0|гита́ра|die Gitarre'),
  steps=[
   S(['Де́душка лю́бит му́зыку.', 'Opa liebt Musik.'], ['Кому́ гита́ра?', 'Für wen ist die Gitarre?'], it='g25-0|гита́ра', its=GA, ok='d', no='Hör auf den Hinweis: Wer liebt Musik?', q=q('Гита́ра – де́душк[е].', 'Die Gitarre ist für Opa.', 'а,у:' + DAT + 'де́душке.')),
   [S(['Ба́бушка лю́бит сад.', 'Oma liebt den Garten.'], ['Кому́ цветы́?', 'Für wen sind die Blumen?'], it='g17-1|цветы́', its=GA, ok='b', no='Hör auf den Hinweis: Wer liebt den Garten?', q=q('Цветы́ – ба́бушк[е].', 'Die Blumen sind für Oma.', 'а,у:' + DAT + 'ба́бушке.')),
    S(['Ма́ма мно́го чита́ет.', 'Mama liest viel.'], ['Кому́ кни́га?', 'Für wen ist das Buch?'], it='g10-3|кни́га', its=GA, ok='m', no='Hör auf den Hinweis: Wer liest viel?', q=q('Кни́га – ма́м[е].', 'Das Buch ist für Mama.', 'а,у:' + DAT + 'ма́ме.'))],
   S(['Брат весь день на стадио́не.', 'Der Bruder ist den ganzen Tag im Stadion.'], ['Кому́ мяч?', 'Für wen ist der Ball?'], it='g24-0|мяч', its=GA, ok='r', no='Hör auf den Hinweis: Wer ist immer im Stadion?', q=q('Мяч – бра́т[у].', 'Der Ball ist für den Bruder.', 'а,е:' + DAT + 'бра́ту.')),
   S(['А тепе́рь тост!', 'Und jetzt ein Trinkspruch!'], q=q('Поздравля́ю с днём рожде́ни[я]!', 'Alles Gute zum Geburtstag!', 'е,ем:Tag der Geburt: день + Genitiv: рожде́ния.'))],
  end=['Спаси́бо! Бы́ло ве́село!', 'Danke! Das war lustig!'])

TAGE = ['#Пн||1', '#Вт||2', '#Ср||3', '#Чт||4', '#Пт||5', '#Сб||6']
ST['uni'] = dict(err='An der Uni', w=['#c9a063', '#ead0a0'], g='wood', L='win', R=['Часы́', ['Пе́рвая', '9:00'], ['Втора́я', '10:45'], ['Тре́тья', '12:30']],
  look=['Университе́т', 'Die Universität'], task=['Осмотри́сь, пото́м соста́вь расписа́ние.', 'Schau dich um, dann leg den Stundenplan.'], line=['Приве́т! Ты гото́ва?', 'Hallo! Bist du bereit?'],
  items=th('g10-3|кни́га|das Buch', 'g10-2|тетра́дь|das Heft', 'g10-0|ру́чка|der Kugelschreiber', 'g10-1|каранда́ш|der Bleistift', 'g11-1|компью́тер|der Computer', 'g10-5|лине́йка|das Lineal', 'g10-4|рюкза́к|der Rucksack'),
  steps=[
   S(['Исто́рия у нас в сре́ду.', 'Geschichte haben wir am Mittwoch.'], ['Перетащи́ исто́рию на день.', 'Zieh Geschichte auf den Tag.'], it='g10-3|исто́рия', its=TAGE, ok='3', no='Среда́ ist der Mittwoch (Ср).', q=q('Исто́рия в сре́д[у].', 'Geschichte ist am Mittwoch.', 'а,е:An welchem Tag? в + Akkusativ: в сре́ду.')),
   S(['Матема́тика в пя́тницу, в де́вять.', 'Mathematik ist am Freitag um neun.'], ['Перетащи́ матема́тику на день.', 'Zieh Mathematik auf den Tag.'], it='g10-5|матема́тика', its=TAGE, ok='5', no='Пя́тница ist der Freitag (Пт).', q=q('Ле́кция в де́вять час[о́в].', 'Die Vorlesung ist um neun Uhr.', 'а́,–:Ab 5 steht der Genitiv Plural: де́вять часо́в.')),
   S(['Ой! Исто́рия тепе́рь в понеде́льник.', 'Oh! Geschichte ist jetzt am Montag.'], ['Перенеси́ исто́рию.', 'Verschieb Geschichte.'], it='g10-3|исто́рия', its=TAGE, ok='1', no='Понеде́льник ist der Montag (Пн).', q=q('Тепе́рь исто́рия в понеде́льник[–].', 'Jetzt ist Geschichte am Montag.', 'е,у:An welchem Tag? в + Akkusativ: в понеде́льник.')),
   S(['Когда́ встре́тимся?', 'Wann treffen wir uns?'], q=q('Дава́й по́сле ле́кци[и]!', 'Treffen wir uns nach der Vorlesung!', 'я,ю:по́сле (nach) braucht den Genitiv: по́сле ле́кции.'))],
  end=['До встре́чи!', 'Bis dann!'])

AKA = 'Wen oder was? Weiblich im Akkusativ: '
TA = ['ya/kruzhka-blue|си́няя|b', 'ya/kruzhka-white|бе́лая|w', 'ya/kruzhka-red|кра́сная|r', 'ya/kruzhka|жёлтая|g']
def tasse(farbe, de, ok, qq): return S(['Каку́ю кру́жку вы хоти́те?', 'Welches Häferl möchten Sie?'], [f'Тебе́ нужна́ {farbe} кру́жка.', f'Du brauchst das {de} Häferl.'], its=TA, ok=ok, no='Achte auf die Farbe.', q=qq)
ST['pc'] = dict(err='Online bestellen', w=['#6d8fe0', '#b7c8f5'], g='wood', L='pin/pc', R=['Корзи́на', ['Кру́жка', '590'], ['Ша́пка', '890'], ['Доста́вка', '0']],
  look=['Интерне́т-магази́н', 'Der Online-Shop'], task=['Закажи́ с по́мощью и́ли сра́зу иди́ в магази́н.', 'Bestell mit Hilfe oder geh direkt in den Shop.'], line=['Здра́вствуйте! Что и́щете?', 'Guten Tag! Was suchen Sie?'],
  items=th('ya/kruzhka-blue|кру́жка|das Häferl', 'ya/shapka-red|ша́пка|die Haube', 'ya/sharf|шарф|der Schal', 'ya/kurtka|ку́ртка|die Jacke', 'ya/medved|ми́шка|der Teddybär', 'ya/naushniki-black|нау́шники|die Kopfhörer', 'ya/pled|плед|die Decke'),
  steps=[
   [tasse('кра́сная', 'rote', 'r', q('Я хочу́ кра́сн[ую] кру́жку.', 'Ich möchte das rote Häferl.', 'ая,ой:' + AKA + 'кра́сную кру́жку.')),
    tasse('бе́лая', 'weiße', 'w', q('Я хочу́ бе́л[ую] кру́жку.', 'Ich möchte das weiße Häferl.', 'ая,ой:' + AKA + 'бе́лую кру́жку.')),
    tasse('си́няя', 'blaue', 'b', q('Я хочу́ си́н[юю] кру́жку.', 'Ich möchte das blaue Häferl.', 'яя,ей:' + AKA + 'си́нюю кру́жку.'))],
   S(['Что ещё?', 'Was noch?'], ['Вы́бери ещё одну́ вещь.', 'Such noch etwas aus.'], its=['ya/shapka-red|ша́пка|a', 'ya/medved|ми́шка|b', 'ya/sharf|шарф|c'], q=dict(
     a=q('И ещё ша́пк[у], пожа́луйста.', 'Und noch eine Haube, bitte.', 'а,е:' + AKA + 'ша́пку.'), b=q('И ещё ми́шк[у], пожа́луйста.', 'Und noch einen Teddybären, bitte.', 'а,е:ми́шка endet auf -а, im Akkusativ: ми́шку.'),
     c=q('И ещё шарф[–], пожа́луйста.', 'Und noch einen Schal, bitte.', 'а,у:Männlich und unbelebt: Akkusativ = Grundform, шарф.'))),
   S(['Куда́ доста́вить?', 'Wohin liefern?'], ['Вы́бери а́дрес.', 'Such eine Adresse aus.'], its=['g18-6|кафе́|k', 'pin/datscha|да́ча|d', 'g18-3|шко́ла|s'], q=dict(
     k=q('Доста́вьте [в] кафе́, пожа́луйста.', 'Liefern Sie bitte ins Café.', 'на,к:Ins Café hinein = в кафе́. Кафе́ ändert sich nie.'), d=q('Доста́вьте на да́ч[у], пожа́луйста.', 'Liefern Sie bitte auf die Datscha.', 'а,е:Wohin? на + Akkusativ: на да́чу.'), s=q('Доста́вьте в шко́л[у], пожа́луйста.', 'Liefern Sie bitte in die Schule.', 'а,е:Wohin? в + Akkusativ: в шко́лу.')))],
  end=['Спаси́бо за зака́з!', 'Danke für die Bestellung!'])

BEL = 'Tiere sind belebt: männlich im Akkusativ wie der Genitiv, '
def futter(l, de, t, tde, it, ok, no, qq): return S([l, de], [t, tde], it=it, its=['g6-4|слон|s', 'g6-5|обезья́на|o', 'g6-1|волк|w', 'g6-0|медве́дь|m'], ok=ok, no=no, q=qq)
ST['zoo'] = dict(err='Im Zoo', f=1, w=['#9ad4ef', '#e4f5e6'], g='grass', L='odd/g17-0', R='odd/g17-5',
  look=['Зоопа́рк', 'Der Zoo'], task=['Познако́мься с живо́тными.', 'Lern die Tiere kennen.'], line=['Приве́т! Смотри́, кто здесь!', 'Hallo! Schau, wer da ist!'],
  items=th('g6-4|слон|der Elefant', 'g6-3|тигр|der Tiger', 'g6-6|жира́ф|die Giraffe', 'g6-7|лев|der Löwe', 'g6-0|медве́дь|der Bär', 'g6-1|волк|der Wolf', 'g6-5|обезья́на|der Affe'),
  steps=[
   S(['Кого́ ты ви́дишь?', 'Wen siehst du?'], ['Сфотографи́руй живо́тное.', 'Fotografier ein Tier.'], its=['g6-4|слон|a', 'g6-3|тигр|b', 'g6-6|жира́ф|c', 'g6-7|лев|d', 'g6-0|медве́дь|e', 'g6-1|волк|f', 'g6-5|обезья́на|g'], foto=1, q=dict(
     a=q('Я ви́жу слон[а́].', 'Ich sehe einen Elefanten.', '–,у́:' + BEL + 'слона́.'), b=q('Я ви́жу ти́гр[а].', 'Ich sehe einen Tiger.', '–,у:' + BEL + 'ти́гра.'), c=q('Я ви́жу жира́ф[а].', 'Ich sehe eine Giraffe.', '–,у:' + BEL + 'жира́фа.'),
     d=q('Я ви́жу [льва́].', 'Ich sehe einen Löwen.', 'лев,льву:' + BEL + 'льва́.'), e=q('Я ви́жу медве́д[я].', 'Ich sehe einen Bären.', 'ь,ю:' + BEL + 'медве́дя.'), f=q('Я ви́жу во́лк[а].', 'Ich sehe einen Wolf.', '–,у:' + BEL + 'во́лка.'),
     g=q('Я ви́жу обезья́н[у].', 'Ich sehe einen Affen.', 'а,ы:Weiblich auf -а: im Akkusativ обезья́ну.'))),
   [S(['Он большо́й и се́рый. У него́ дли́нный нос.', 'Er ist groß und grau. Er hat eine lange Nase.'], ['Послу́шай и найди́ живо́тное.', 'Hör zu und such das Tier.'], hid=1, its=['g6-3|тигр|t', 'g6-4|слон|s', 'g6-5|обезья́на|o'], ok='s', no='Groß, grau, lange Nase …', q=q('Э́то больш[о́й] слон.', 'Das ist ein großer Elefant.', 'а́я,о́е:слон ist männlich: большо́й слон.')),
    S(['Он о́чень высо́кий. Он ест ли́стья.', 'Er ist sehr groß. Er frisst Blätter.'], ['Послу́шай и найди́ живо́тное.', 'Hör zu und such das Tier.'], hid=1, its=['g6-6|жира́ф|t', 'g6-1|волк|s', 'g6-0|медве́дь|o'], ok='t', no='Sehr hoch, frisst Blätter …', q=q('Э́то высо́к[ий] жира́ф.', 'Das ist eine große Giraffe.', 'ая,ое:жира́ф ist im Russischen männlich: высо́кий жира́ф.')),
    S(['Она́ ма́ленькая и лю́бит бана́ны.', 'Sie ist klein und mag Bananen.'], ['Послу́шай и найди́ живо́тное.', 'Hör zu und such das Tier.'], hid=1, its=['g6-7|лев|t', 'g6-5|обезья́на|s', 'g6-4|слон|o'], ok='s', no='Klein und mag Bananen …', q=q('Э́то ма́леньк[ая] обезья́на.', 'Das ist ein kleiner Affe.', 'ий,ое:обезья́на ist weiblich: ма́ленькая обезья́на.'))],
   [futter('Обезья́на хо́чет бана́н.', 'Der Affe möchte eine Banane.', 'Покорми́ живо́тное.', 'Füttere das Tier.', 'g0-2|бана́н', 'o', 'Обезья́на ist der Affe.', q('Я даю́ бана́н обезья́н[е].', 'Ich gebe dem Affen eine Banane.', 'а,у:Wem? Dativ: обезья́не.')),
    futter('Слон хо́чет я́блоко.', 'Der Elefant möchte einen Apfel.', 'Покорми́ живо́тное.', 'Füttere das Tier.', 'g0-0|я́блоко', 's', 'Слон ist der Elefant.', q('Я даю́ я́блоко слон[у́].', 'Ich gebe dem Elefanten einen Apfel.', 'а́,–:Wem? Dativ: слону́.')),
    futter('Волк хо́чет мя́со.', 'Der Wolf möchte Fleisch.', 'Покорми́ живо́тное.', 'Füttere das Tier.', 'g3-4|мя́со', 'w', 'Волк ist der Wolf.', q('Я даю́ мя́со во́лк[у].', 'Ich gebe dem Wolf Fleisch.', 'а,–:Wem? Dativ: во́лку.'))]],
  end=['Пока́! Приходи́ ещё!', 'Tschüss! Komm wieder!'])

ST['kueche'] = dict(err='In der Küche', f=1, need='korb', w=['#e58e63', '#f6c79a'], g='wood', L='win', R=['Борщ', ['Карто́шка', '3'], ['Лук', '2'], ['Соль', '1']],
  look=['Ку́хня', 'Die Küche'], task=['Осмотри́сь, пото́м свари́ борщ.', 'Schau dich um, dann koch Borschtsch.'], line=['Сего́дня ва́рим борщ!', 'Heute kochen wir Borschtsch!'],
  items=th('g1-5|капу́ста|das Kraut', 'g1-3|карто́шка|die Erdäpfel', 'g1-4|лук|die Zwiebel', 'g3-4|мя́со|das Fleisch', 'g9-5|кастрю́ля|der Topf', 'g9-1|ло́жка|der Löffel', 'g9-3|нож|das Messer'),
  steps=[
   zahl(['Снача́ла карто́шка!', 'Zuerst die Erdäpfel!'], 'Прочита́й реце́пт: ско́лько карто́шек?', 'Lies das Rezept: Wie viele Erdäpfel?', 'g1-3|карто́шка', 3, 'Кладу́ три карто́шк[и].', 'Ich gebe drei Erdäpfel hinein.', 'а,у:' + G1 + 'три карто́шки.', f=1, to='pot', no='Im Rezept auf der Tafel steht: Карто́шка 3.'),
   zahl(['Тепе́рь лук!', 'Jetzt die Zwiebeln!'], 'Прочита́й реце́пт: ско́лько лу́ковиц?', 'Lies das Rezept: Wie viele Zwiebeln?', 'g1-4|лук', 2, 'В борще́ мно́го лу́к[а].', 'Im Borschtsch ist viel Zwiebel.', '–,у:мно́го (viel) braucht den Genitiv: мно́го лу́ка.', f=1, to='pot', no='Im Rezept auf der Tafel steht: Лук 2.'),
   zahl(['Одна́ ло́жка со́ли, не бо́льше!', 'Ein Löffel Salz, nicht mehr!'], 'Доба́вь соль.', 'Gib Salz dazu.', 'g9-1|соль', 1, 'Добавля́ю ло́жку со́л[и].', 'Ich gebe einen Löffel Salz dazu.', 'ь,ю:Ein Löffel von etwas = Genitiv: ло́жка со́ли.', f=1, to='pot', max=1, no='Zu viel Salz, der Borschtsch ist ungenießbar! Noch einmal: nur ein Löffel.', bad=['Фу, сли́шком солёно!', 'Pfui, viel zu salzig!']),
   S(['Про́буй! Ну как?', 'Koste! Und?'], sc='soup', q=q('О́чень вку́сн[ый] борщ!', 'Sehr guter Borschtsch!', 'ая,ое:борщ ist männlich: вку́сный борщ.'))],
  end=['Прия́тного аппети́та!', 'Guten Appetit!'], set='!korb')

def farbe(l, de, t, tde, ok, no, qq): return S([l, de], [t, tde], its=['g7-1|пла́тье|p', 'g7-2|ку́ртка|k', 'g7-5|шарф|s', 'g7-3|ша́пка|m'], ok=ok, no=no, q=qq)
BR = 'Das Wort richtet sich nach dem Ding: ну́жен (er), нужна́ (sie), ну́жно (es), нужны́ (Mehrzahl). '
NR = 'Ein Ding gefällt: нра́вится. Mehrere: нра́вятся.'
ST['kleidung'] = dict(err='Im Kleidergeschäft', f=1, hsh=1, w=['#d77f95', '#f3c3c6'], g='wood', L='win', R=['Ски́дки', ['Носки́', '150'], ['Ша́пка', '490'], ['Пла́тье', '990']],
  look=['Магази́н оде́жды', 'Das Kleidergeschäft'], task=['Посмотри́ оде́жду, пото́м оде́нь ку́рицу.', 'Schau dir die Kleidung an, dann zieh die Henne an.'], line=['Добро́ пожа́ловать!', 'Willkommen!'],
  items=th('g7-0|руба́шка|das Hemd', 'g7-1|пла́тье|das Kleid', 'g7-2|ку́ртка|die Jacke', 'g7-6|джи́нсы|die Jeans', 'g7-4|носки́|die Socken', 'g7-3|ша́пка|die Haube', 'g7-5|шарф|der Schal'),
  steps=[
   S(['Сего́дня хо́лодно. Что ну́жно ку́рице?', 'Heute ist es kalt. Was braucht die Henne?'], ['Оде́нь ку́рицу по пого́де.', 'Zieh die Henne passend zum Wetter an.'], its=['hs/ushanka|ша́пка|ushanka', 'hs/sharf|шарф|sharf', 'hs/valenki|ва́ленки|valenki', 'hs/ochki|очки́|x'], ok='ushanka sharf valenki', no='Es ist kalt, da hilft die Sonnenbrille nicht.', on='cold', q=dict(
     ushanka=q('Ку́рице [нужна́] ша́пка.', 'Die Henne braucht eine Haube.', 'ну́жен,нужны́:' + BR + 'Ша́пка ist weiblich.'), sharf=q('Ку́рице [ну́жен] шарф.', 'Die Henne braucht einen Schal.', 'нужна́,нужны́:' + BR + 'Шарф ist männlich.'), valenki=q('Ку́рице [нужны́] ва́ленки.', 'Die Henne braucht Filzstiefel.', 'нужна́,ну́жен:' + BR + 'Ва́ленки ist Mehrzahl.'))),
   S(['Сего́дня тепло́. Что ну́жно ку́рице?', 'Heute ist es warm. Was braucht die Henne?'], ['Оде́нь ку́рицу по пого́де.', 'Zieh die Henne passend zum Wetter an.'], its=['hs/ushanka|уша́нка|x', 'hs/shlyapa|шля́па|shlyapa', 'hs/valenki|ва́ленки|y', 'hs/ochki|очки́|ochki'], ok='shlyapa ochki', no='Es ist warm, das wäre zu heiß.', on='!cold', q=dict(
     shlyapa=q('Ку́рице [нужна́] шля́па.', 'Die Henne braucht einen Hut.', 'ну́жен,нужны́:' + BR + 'Шля́па ist weiblich.'), ochki=q('Ку́рице [нужны́] очки́.', 'Die Henne braucht eine Brille.', 'нужна́,ну́жен:' + BR + 'Очки́ ist Mehrzahl.'))),
   S(['Что вам нра́вится?', 'Was gefällt Ihnen?'], ['Вы́бери, что тебе́ нра́вится.', 'Such aus, was dir gefällt.'], its=['g7-4|носки́|a', 'g7-1|пла́тье|b', 'g7-6|джи́нсы|c', 'g7-0|руба́шка|d'], q=dict(
     a=q('Мне нра́в[ятся] э́ти носки́.', 'Mir gefallen diese Socken.', 'ится,ишься:' + NR), b=q('Мне нра́в[ится] э́то пла́тье.', 'Mir gefällt dieses Kleid.', 'ятся,ишься:' + NR), c=q('Мне нра́в[ятся] э́ти джи́нсы.', 'Mir gefällt diese Jeans.', 'ится,ишься:' + NR + ' Джи́нсы ist Mehrzahl.'), d=q('Мне нра́в[ится] э́та руба́шка.', 'Mir gefällt dieses Hemd.', 'ятся,ишься:' + NR))),
   [farbe('Каку́ю вещь показа́ть?', 'Was soll ich Ihnen zeigen?', 'Найди́ что́-нибудь жёлтое.', 'Such etwas Gelbes.', 'k', 'Жёлтый heißt gelb.', q('Покажи́те жёлт[ую] ку́ртку.', 'Zeigen Sie mir die gelbe Jacke.', 'ая,ый:' + AKA + 'жёлтую ку́ртку.')),
    farbe('Каку́ю вещь показа́ть?', 'Was soll ich Ihnen zeigen?', 'Найди́ что́-нибудь ро́зовое.', 'Such etwas Rosafarbenes.', 'p', 'Ро́зовый heißt rosa.', q('Покажи́те ро́зов[ое] пла́тье.', 'Zeigen Sie mir das rosa Kleid.', 'ая,ый:пла́тье ist sächlich: ро́зовое пла́тье.')),
    farbe('Каку́ю вещь показа́ть?', 'Was soll ich Ihnen zeigen?', 'Найди́ что́-нибудь зелёное.', 'Such etwas Grünes.', 'm', 'Зелёный heißt grün.', q('Покажи́те зелён[ую] ша́пку.', 'Zeigen Sie mir die grüne Haube.', 'ая,ый:' + AKA + 'зелёную ша́пку.'))]],
  end=['Вам о́чень идёт!', 'Das steht Ihnen sehr gut!'])

INS = 'Instrumente spielt man mit на + Präpositiv: '
SPI = lambda w, de: q(f'Я игра́ю [в] {w}.', de, 'на,с:Sport spielt man mit в + Akkusativ: ' + f'в {w}.')
ST['stadion'] = dict(err='Im Stadion', f=1, w=['#8ccbe8', '#dff1e6'], g='grass', L='odd/g16-0', R=['Сего́дня', ['Футбо́л', '12:00'], ['Те́ннис', '15:00'], ['Конце́рт', '19:00']],
  look=['Стадио́н', 'Das Stadion'], task=['Осмотри́сь, пото́м игра́й!', 'Schau dich um, dann spiel mit!'], line=['Приве́т! Игра́ем?', 'Hallo! Spielen wir?'],
  items=th('g24-0|футбо́л|der Fußball', 'g24-1|те́ннис|das Tennis', 'g24-2|хокке́й|das Hockey', 'g24-6|баскетбо́л|der Basketball', 'g25-0|гита́ра|die Gitarre', 'g25-1|пиани́но|das Klavier', 'g25-2|скри́пка|die Geige'),
  steps=[
   S(['Во что ты игра́ешь?', 'Was spielst du?'], ['Вы́бери спорт.', 'Such dir einen Sport aus.'], its=['g24-0|футбо́л|a', 'g24-1|те́ннис|b', 'g24-2|хокке́й|c', 'g24-6|баскетбо́л|d'], q=dict(a=SPI('футбо́л', 'Ich spiele Fußball.'), b=SPI('те́ннис', 'Ich spiele Tennis.'), c=SPI('хокке́й', 'Ich spiele Hockey.'), d=SPI('баскетбо́л', 'Ich spiele Basketball.'))),
   [zahl(['Дава́й, забе́й три го́ла!', 'Los, schieß drei Tore!'], 'Перетащи́ мяч в воро́та.', 'Zieh den Ball ins Tor.', 'g24-0|мяч', 3, 'Ура́! Три го́л[а]!', 'Hurra! Drei Tore!', '–,ов:' + G1 + 'три го́ла.', to='goal'),
    zahl(['Дава́й, забе́й пять го́лов!', 'Los, schieß fünf Tore!'], 'Перетащи́ мяч в воро́та.', 'Zieh den Ball ins Tor.', 'g24-0|мяч', 5, 'Ура́! Пять го́л[ов]!', 'Hurra! Fünf Tore!', 'а,ы:' + G5 + 'пять го́лов.', to='goal')],
   S(['А ве́чером конце́рт! На чём ты игра́ешь?', 'Und am Abend ist Konzert! Was spielst du?'], ['Вы́бери инструме́нт.', 'Such dir ein Instrument aus.'], its=['g25-0|гита́ра|a', 'g25-2|скри́пка|b', 'g25-1|пиани́но|c'], q=dict(
     a=q('Я игра́ю на гита́р[е].', 'Ich spiele Gitarre.', 'а,у:' + INS + 'на гита́ре.'), b=q('Я игра́ю на скри́пк[е].', 'Ich spiele Geige.', 'а,у:' + INS + 'на скри́пке.'), c=q('Я игра́ю [на] пиани́но.', 'Ich spiele Klavier.', 'в,с:' + INS + 'на пиани́но (ändert sich nie).'))),
   S(['За кого́ ты боле́ешь?', 'Für wen bist du?'], q=q('Я боле́ю за на́ш[у] кома́нду.', 'Ich halte zu unserer Mannschaft.', 'а,ей:боле́ть за + Akkusativ: за на́шу кома́нду.'))],
  end=['Отли́чная игра́!', 'Tolles Spiel!'])

CH = 'Wessen? чей (er), чья (sie), чьё (es), чьи (Mehrzahl). '
FU = ['g11-3|ка́мера|c', 'g10-4|рюкза́к|r', 'g11-4|нау́шники|n', 'ui/coins|де́ньги|d']
def fund(l, de, ok, no, qq): return S([l, de], ['Найди́ э́ту вещь.', 'Such diese Sache.'], its=FU, ok=ok, no=no, q=qq)
ME = 'мой (er), моя́ (sie), моё (es), мои́ (Mehrzahl). '
ST['fund'] = dict(err='Im Fundbüro', f=1, w=['#5f8d86', '#a6c6ba'], g='wood', L='win', R=['Нашли́', ['Метро́', '3'], ['Такси́', '2'], ['Парк', '2']],
  look=['Бюро́ нахо́док', 'Das Fundbüro'], task=['Посмотри́ на ве́щи, пото́м помоги́ их верну́ть.', 'Schau dir die Sachen an, dann hilf beim Zurückgeben.'], line=['Здра́вствуйте! Что вы потеря́ли?', 'Guten Tag! Was haben Sie verloren?'],
  items=th('g10-4|рюкза́к|der Rucksack', 'g11-3|ка́мера|die Kamera', 'g11-4|нау́шники|die Kopfhörer', 'g11-0|телефо́н|das Handy', 'g10-3|кни́га|das Buch', 'g7-5|шарф|der Schal', 'g7-3|ша́пка|die Haube'),
  steps=[
   fund('Же́нщина была́ в Петербу́рге и де́лала фо́то.', 'Eine Frau war in Petersburg und hat Fotos gemacht.', 'c', 'Womit macht man Fotos?', q('[Чья] э́то ка́мера?', 'Wem gehört die Kamera?', 'Чей,Чьё:' + CH + 'Ка́мера ist weiblich: чья.')),
   fund('Мужчи́на спеши́л на вокза́л. Там его́ ве́щи.', 'Ein Mann ist zum Bahnhof geeilt. Darin sind seine Sachen.', 'r', 'Worin trägt man Sachen?', q('[Чей] э́то рюкза́к?', 'Wem gehört der Rucksack?', 'Чья,Чьи:' + CH + 'Рюкза́к ist männlich: чей.')),
   [fund('Ма́ша слу́шала му́зыку в университе́те.', 'Mascha hat an der Uni Musik gehört.', 'n', 'Womit hört man Musik?', q('[Чьи] э́то нау́шники?', 'Wem gehören die Kopfhörer?', 'Чья,Чей:' + CH + 'Нау́шники ist Mehrzahl: чьи.')),
    fund('Пассажи́р хоте́л заплати́ть в такси́.', 'Ein Fahrgast wollte im Taxi zahlen.', 'd', 'Womit zahlt man?', q('[Чьи] э́то де́ньги?', 'Wem gehört das Geld?', 'Чья,Чьё:' + CH + 'Де́ньги ist Mehrzahl: чьи.'))],
   S(['А что потеря́ли вы?', 'Und was haben Sie verloren?'], ['Найди́ свою́ вещь.', 'Such deine Sache.'], its=['g11-0|телефо́н|a', 'g10-3|кни́га|b', 'g11-5|часы́|c'], q=dict(
     a=q('Вот [мой] телефо́н!', 'Da ist mein Handy!', 'моя́,моё:' + ME + 'Телефо́н ist männlich: мой.'), b=q('Вот [моя́] кни́га!', 'Da ist mein Buch!', 'мой,моё:' + ME + 'Кни́га ist weiblich: моя́.'), c=q('Вот [мои́] часы́!', 'Da ist meine Uhr!', 'мой,моя́:' + ME + 'Часы́ ist Mehrzahl: мои́.')))],
  end=['Спаси́бо за по́мощь!', 'Danke für die Hilfe!'])

WE = ['g16-0|со́лнце|clear', 'g16-1|дождь|rain', 'g16-2|снег|snow', 'g16-6|тума́н|fog']
def wetter(k, qq): return S(['Кака́я сего́дня пого́да?', 'Wie ist das Wetter heute?'], ['Посмотри́ на не́бо.', 'Schau in den Himmel.'], its=WE, ok=k, no='Schau oben in den Himmel.', q=qq, on=k)
ZEIT = ['g20-0|зима́|w', 'g20-1|весна́|sp', 'g20-2|ле́то|su', 'g20-3|о́сень|au']
def jahr(k, qq): return S(['Како́е сейча́с вре́мя го́да?', 'Welche Jahreszeit ist gerade?'], ['Вы́бери вре́мя го́да.', 'Such die Jahreszeit aus.'], its=ZEIT, ok=k, no='Schau auf den Kalender: Welche Jahreszeit haben wir?', q=qq, on=k)
JA = 'Wann? Jahreszeiten stehen im Instrumental: '
SUB = 'Wettergefühl ohne Hauptwort endet auf -о: '
ST['park'] = dict(err='Im Park', f=1, w=['#a7cfe6', '#eef6fa'], g='grass', L='sky', R='odd/g17-0',
  look=['Парк', 'Der Park'], task=['Слу́шай слова́, пото́м посмотри́ на пого́ду.', 'Hör dir die Wörter an, dann schau aufs Wetter.'], line=['Приве́т! Идём гуля́ть?', 'Hallo! Gehen wir spazieren?'],
  items=th('g16-0|со́лнце|die Sonne', 'g16-1|дождь|der Regen', 'g16-2|снег|der Schnee', 'g16-3|ве́тер|der Wind', 'g16-4|о́блако|die Wolke', 'g16-5|гроза́|das Gewitter', 'g16-7|ра́дуга|der Regenbogen'),
  steps=[
   wetter('snow', q('Сего́дня ид[ёт] снег.', 'Heute schneit es.', 'у́т,у́:Снег ist er: снег идёт.')), wetter('rain', q('Сего́дня ид[ёт] дождь.', 'Heute regnet es.', 'у́т,у́:Дождь ist er: дождь идёт.')),
   wetter('fog', q('Сего́дня тума́нн[о].', 'Heute ist es neblig.', 'ый,ая:' + SUB + 'тума́нно.')), wetter('clear', q('Сего́дня я́сн[о].', 'Heute ist es klar.', 'ый,ая:' + SUB + 'я́сно.')),
   jahr('w', q('Зим[о́й] быва́ет снег.', 'Im Winter gibt es Schnee.', 'а́,у́:' + JA + 'зимо́й.')), jahr('sp', q('Весн[о́й] расту́т цветы́.', 'Im Frühling wachsen Blumen.', 'а́,у́:' + JA + 'весно́й.')),
   jahr('su', q('Ле́т[ом] о́чень тепло́.', 'Im Sommer ist es sehr warm.', 'о,а:' + JA + 'ле́том.')), jahr('au', q('О́сен[ью] жёлтые ли́стья.', 'Im Herbst sind die Blätter gelb.', 'ь,и:' + JA + 'о́сенью.')),
   S(['Тебе́ не хо́лодно?', 'Ist dir nicht kalt?'], q=q('[Мне] немно́го хо́лодно.', 'Mir ist ein bisschen kalt.', 'Я,Меня́:Wem ist kalt? Dativ: мне хо́лодно.'), on='cold'),
   S(['Тебе́ не жа́рко?', 'Ist dir nicht heiß?'], q=q('[Мне] немно́го жа́рко.', 'Mir ist ein bisschen heiß.', 'Я,Меня́:Wem ist heiß? Dativ: мне жа́рко.'), on='!cold'),
   S(['Что возьмём с собо́й?', 'Was nehmen wir mit?'], ['Сего́дня хо́лодно. Что взять?', 'Heute ist es kalt. Was nehmen wir mit?'], its=['g7-3|ша́пка|a', 'g7-1|пла́тье|x', 'g7-7|ва́режки|b', 'g7-2|ку́ртка|c'], ok='a b c', no='Im Kleid wird dir kalt.', on='cold', q=dict(a=q('Я беру́ ша́пк[у].', 'Ich nehme die Haube mit.', 'а,е:' + AKA + 'ша́пку.'), b=q('Я беру́ ва́режк[и].', 'Ich nehme die Fäustlinge mit.', 'а,ам:Mehrzahl, unbelebt: Akkusativ = Grundform, ва́режки.'), c=q('Я беру́ ку́ртк[у].', 'Ich nehme die Jacke mit.', 'а,е:' + AKA + 'ку́ртку.'))),
   S(['Что возьмём с собо́й?', 'Was nehmen wir mit?'], ['Сего́дня тепло́. Что взять?', 'Heute ist es warm. Was nehmen wir mit?'], its=['g7-7|ва́режки|x', 'g2-0|вода́|a', 'g10-3|кни́га|b', 'g11-3|ка́мера|c'], ok='a b c', no='Fäustlinge brauchst du heute nicht.', on='!cold', q=dict(a=q('Я беру́ во́д[у].', 'Ich nehme Wasser mit.', 'а,ы:' + AKA + 'во́ду.'), b=q('Я беру́ кни́г[у].', 'Ich nehme das Buch mit.', 'а,и:' + AKA + 'кни́гу.'), c=q('Я беру́ ка́мер[у].', 'Ich nehme die Kamera mit.', 'а,ы:' + AKA + 'ка́меру.')))],
  end=['Хоро́шей прогу́лки!', 'Schönen Spaziergang!'])

def words(s): return [x.split('=') for x in s.split('|')]
NEU = [
 dict(id='zoo', ru='Зоопа́рк', name='Zoo', cost=30, lvl='A1', x=30, y=30, who='Со́ня', role='Mädchen im Zoo', persona='Sonja, 9, aufgewecktes Mädchen, das fast jeden Tag im Zoo ist. Sie kennt jedes Tier beim Namen, stellt viele Fragen und erzählt lustige Geschichten über die Affen. Sie sagt du.',
  words=words('слон=Elefant|тигр=Tiger|лев=Löwe|волк=Wolf|медведь=Bär|жираф=Giraffe|обезьяна=Affe|лиса=Fuchs|заяц=Hase|птица=Vogel|рыба=Fisch|змея=Schlange|животное=Tier|клетка=Käfig|кормить=füttern|хвост=Schwanz|лапа=Pfote|большой=groß|маленький=klein|высокий=hoch|смешной=lustig|билет=Eintrittskarte|фото=Foto|банан=Banane')),
 dict(id='stadion', ru='Стадио́н', name='Stadion', cost=40, lvl='A2', x=62, y=9.5, who='Ди́ня', role='Bub im Stadion', persona='Dinja, 10, spielt Fußball in der Schulmannschaft und lernt Gitarre. Er ist begeistert von jedem Spiel, feuert alle an und fragt gern nach Lieblingssport und Lieblingsmusik. Er sagt du.',
  words=words('футбол=Fußball|теннис=Tennis|хоккей=Hockey|баскетбол=Basketball|мяч=Ball|гол=Tor (Treffer)|ворота=Tor (Gestell)|команда=Mannschaft|игра=Spiel|играть=spielen|победа=Sieg|победить=gewinnen|проиграть=verlieren|бегать=laufen|плавать=schwimmen|лыжи=Ski|тренер=Trainer|музыка=Musik|гитара=Gitarre|скрипка=Geige|концерт=Konzert|быстро=schnell|сильный=stark|болельщик=Fan')),
 dict(id='kueche', ru='Ку́хня', name='Küche', cost=50, lvl='A2', x=66, y=25, who='Па́вел', role='Koch', persona='Pawel, 45, gutmütiger Koch in einem kleinen Restaurant. Er erklärt gern russische Gerichte wie Borschtsch und Pelmeni, verrät Tricks und fragt, was man zu Hause kocht. Er ist streng, wenn es um Salz geht.',
  words=words('кухня=Küche|борщ=Borschtsch|суп=Suppe|соль=Salz|перец=Pfeffer|лук=Zwiebel|картошка=Erdäpfel|капуста=Kraut|мясо=Fleisch|масло=Butter|мука=Mehl|яйцо=Ei|рецепт=Rezept|варить=kochen|жарить=braten|резать=schneiden|нож=Messer|ложка=Löffel|вилка=Gabel|тарелка=Teller|кастрюля=Topf|сковорода=Pfanne|вкусно=es schmeckt gut|солёный=salzig')),
 dict(id='kleidung', ru='Магази́н оде́жды', name='Kleidergeschäft', cost=60, lvl='A2', x=81, y=25.5, who='Ни́на', role='Verkäuferin im Kleidergeschäft', persona='Nina, 35, stilsichere Verkäuferin. Sie berät ehrlich und freundlich, fragt nach Größe, Farbe und Anlass und lobt gelungene Kombinationen. Sie sagt Sie.',
  words=words('рубашка=Hemd|платье=Kleid|куртка=Jacke|джинсы=Jeans|носки=Socken|шапка=Haube|шарф=Schal|юбка=Rock|брюки=Hose|пальто=Mantel|обувь=Schuhe|размер=Größe|цвет=Farbe|красный=rot|синий=blau|зелёный=grün|жёлтый=gelb|белый=weiß|чёрный=schwarz|примерить=anprobieren|примерочная=Umkleidekabine|скидка=Rabatt|дорого=teuer|модный=modisch')),
 dict(id='park', ru='Парк', name='Park', cost=70, lvl='A2', x=38, y=60, who='А́ня', role='Mädchen im Park', persona='Anja, 8, spielt bei jedem Wetter im Park. Sie redet gern über Schnee, Regen und Jahreszeiten und darüber, was man draußen machen kann. Sie sagt du.',
  words=words('погода=Wetter|солнце=Sonne|дождь=Regen|снег=Schnee|ветер=Wind|облако=Wolke|гроза=Gewitter|радуга=Regenbogen|туман=Nebel|небо=Himmel|зима=Winter|весна=Frühling|лето=Sommer|осень=Herbst|холодно=kalt|тепло=warm|жарко=heiß|дерево=Baum|трава=Gras|цветок=Blume|гулять=spazieren gehen|скамейка=Parkbank|зонт=Regenschirm|лист=Blatt')),
 dict(id='fund', ru='Бюро́ нахо́док', name='Fundbüro', cost=90, lvl='B1', x=91, y=42, who='Серге́й', role='Beamter im Fundbüro', persona='Sergej, 50, genauer und geduldiger Beamter im Fundbüro. Er stellt viele Fragen: Was haben Sie verloren, wo, wann, wie sieht es aus? Er freut sich, wenn etwas zurückfindet. Er sagt Sie.',
  words=words('потерять=verlieren|найти=finden|вещь=Sache|забыть=vergessen|вернуть=zurückgeben|искать=suchen|рюкзак=Rucksack|камера=Kamera|наушники=Kopfhörer|телефон=Handy|книга=Buch|часы=Uhr|ключ=Schlüssel|кошелёк=Geldtasche|зонт=Regenschirm|паспорт=Reisepass|документы=Dokumente|хозяин=Besitzer|описание=Beschreibung|заявление=Antrag|чей=wessen|мой=mein|вчера=gestern|где=wo')),
]
for p in NEU: p.update(icon='', scene=[])
ST['zoo']['pic'], ST['stadion']['pic'], ST['kueche']['pic'], ST['kleidung']['pic'], ST['park']['pic'], ST['fund']['pic'] = ('odd/' + x for x in ('g13-3', 'g13-6', 'g14-2', 'g14-1', 'g13-7', 'g14-3'))
PIN = dict(zoo='g6-7', stadion='g24-0', kueche='g9-5', kleidung='g7-1', park='g20-2', fund='g10-4')  # picture on the map
for p in NEU: p['pin'] = 'odd/' + PIN[p['id']]

CL = set('в во на по за до из от у о об обо с со к ко под над при про не ни же ли бы и а но да то или нибудь'.split())
def check(o, img='img'):  # stress marks, pictures, right answers
    import os
    def t(s):
        for w in re.findall(r'[А-Яа-яЁё\u0301]+', s):
            lo = w.lower()
            assert sum(c in 'аеиоуыэюяё' for c in lo) < 2 or A in w or 'ё' in lo or lo in CL, f'Betonung fehlt: {w} in {s}'
    def sent(x):
        t(x[0].replace('[', '') + x[4][0][1] + x[2])
    def step(s):
        for k in ('l', 't', 'bad'):
            if k in s: t(s[k][0])
        for i in s.get('its', []) + [s[k] for k in ('it', 'put') if k in s]:
            t(i[1]); assert i[0][0] == '#' or i[0] == 'karte' or os.path.exists(f'{img}/{i[0]}.webp'), i
        keys = [i[2] for i in s.get('its', [])]
        assert len(set(keys)) == len(keys)
        ok = s['ok'].split() if 'ok' in s else keys
        assert s.get('sc') == 'bridge' or all(k in keys for k in ok), s
        if isinstance(s.get('q'), dict):
            assert set(s['q']) == set(ok), s
            for x in s['q'].values(): sent(x)
        elif 'q' in s: sent(s['q'])
        else: assert s.get('map'), s
    for id, d in DECO.items():
        for i in sum(d.get('sh', []), []) + [x[0] for x in d.get('std', []) + d.get('wing', [])] + d.get('prop', []):
            assert '/' not in i or os.path.exists(f'{img}/{i}.webp'), (id, i)
    for id, x in o.items():
        for k in ('look', 'task', 'line', 'end', 'tip'):
            if k in x: t(x[k][0])
        for i in x['items']: t(i[1]); assert os.path.exists(f'{img}/{i[0]}.webp'), i
        for d in (x['L'], x['R'], x.get('pic', 'odd/g0-0')):
            if isinstance(d, str) and '/' in d: assert os.path.exists(f'{img}/{d}.webp'), d
        for s in x['steps']:
            for v in (s if isinstance(s, list) else [s]): step(v)

# ---- scenery behind and beside the person, drawn by oDeco() in index.html (the café has one too) ----
# sh = shelves [left top, left low, right top, right low], 'rail' first = clothes rail; std = standing things 'img|x|height|bottom' (bottom < 50 = far away); wing = the same outside the stage on wide screens;
# prop = two small things on the table; words without '/' or 'g…' are drawn (TK in index.html); wall = stripe/dots/tile/brick, out = outdoors, city = [houses, lit windows]
def _i(x): return 'odd/' + x if re.match(r'g\d', x) else x
def _sh(*rows): return [[_i(x) for x in r.split()] for r in rows]
def _std(*x):
    r = []
    for s in x:
        i, *n = s.split('|'); r.append([_i(i), *map(float, n)])
    return r
def D(sh=(), std=(), wing=(), prop='', **k):
    return dict(k, **({'sh': _sh(*sh)} if sh else {}), **({'std': _std(*std)} if std else {}), **({'wing': _std(*wing)} if wing else {}), **({'prop': [_i(x) for x in prop.split()]} if prop else {}))
IN = ('room/plant|-43|30', 'room/shelf|-60|36', 'room/plant|141|30', 'room/lamp|155|36')
OUT = ('g17-0|-14|26', 'g17-5|-34|20', 'g17-0|-54|24', 'g17-5|116|20', 'g17-0|136|27', 'g17-5|156|18')
DECO = {
 'cafe': D(('jars g9-4 plates', 'g3-0 g3-6 g2-4', 'books g17-1 g9-4', 'g3-1 jars g0-6'), wing=IN, wall='stripe', lamp=1),
 'markt': D(('g0-5 g0-3 g0-7', 'g1-5 g1-6 g1-2', 'g0-6 jars g0-4', 'g1-8 g1-4 g1-0'), (), OUT, 'g1-7 g0-5', out=1, hill=1, stall=1),
 'bahnhof': D(('books g10-4 g2-1', '', 'g11-5 books g17-1', ''), ('g12-2|14|13', 'g12-6|86|12'), ('room/plant|-43|30', 'bench|-62|13', 'room/plant|141|30', 'bench|160|13'), 'g10-4 g2-1', wall='brick', lamp=1),
 'datscha': D((), ('pin/datscha|83|26', 'g17-5|12|16|46', 'g17-0|24|25', 'g17-0|67|17|47', 'g17-1|4|10', 'g17-1|68|8', 'g17-1|96|8', 'g5-4|7|8|50.6'), OUT, 'g17-1 g9-4', out=1, hill=1, fence=1),
 'apotheke': D(('boxes bottles', 'bottles jars', 'bottles boxes', 'boxes jars'), wing=IN, prop='g17-1 g2-0', wall='tile', lamp=1),
 'arzt': D(('books g17-1 g10-2', 'bottles boxes', 'boxes g15-7 books', 'jars bottles'), wing=IN, prop='g10-0 g10-2', wall='tile', lamp=1),
 'taxi': D((), ('g18-4|13|19', 'g18-6|25|17', 'g18-3|73|17', 'g18-0|87|18', 'g12-5|16|10', 'g12-1|86|10'), ('g18-7|-14|20', 'g18-5|-36|19', 'lantern|-25|22', 'g12-0|-44|10', 'g18-3|114|20', 'g18-4|136|20', 'lantern|125|22', 'g12-4|148|10'), 'g11-0 g2-1', out=1, moon=1, city=['#3b3766', '#ffd97a']),
 'spb': D((), ('g18-7|14|19', 'pin/spb|28|21', 'g18-8|73|22', 'g18-4|88|18', 'g17-1|4|7', 'g17-1|96|7'), ('g18-4|-16|20', 'g17-0|-34|24', 'g12-8|-54|14', 'g18-7|116|20', 'g17-0|135|24', 'bench|153|12'), 'g11-3 g10-4', out=1, city=['#d98fa8', '#ffe9c2']),
 'party': D(('ui/gift g3-6 ui/gift', 'g2-3 g0-6 g3-7', 'g25-3 ui/gift g25-0', 'g0-5 g2-3 g3-6'), (), ('balloons|-52|34', 'room/plant|-75|28', 'balloons|152|34', 'room/lamp|176|34'), 'ui/gift g2-3', wall='dots'),
 'uni': D(('books books', 'g10-2 books g10-3', 'books g11-5', 'books g17-1 books'), wing=IN, prop='g10-0 g9-4', wall='stripe', lamp=1),
 'pc': D(('books g11-4 g17-1', 'parcels g9-4 parcels', 'g11-3 books', 'parcels g11-5 parcels'), wing=IN, prop='g9-4 g11-0', wall='dots', lamp=1),
 'zoo': D((), ('g17-5|11|18|46', 'g17-0|26|25', 'g17-0|76|22', 'g17-5|87|19|47', 'g4-2|40|7|45', 'g17-1|4|8', 'g17-7|16|7', 'g17-7|84|7', 'g17-1|96|8', 'lantern|66|18'), OUT, 'g10-5 g17-1', out=1, hill=1, fence=1),
 'stadion': D((), ('hs/flagge|10|17', 'g24-6|22|9', 'g25-3|32|9', 'g25-4|68|9', 'g24-1|79|10', 'hs/flagge|92|17'), ('hs/flagge|-12|18', 'bench|-32|12', 'g17-0|-54|22', 'hs/flagge|112|18', 'bench|134|12', 'g17-0|155|22'), 'g2-0 g24-1', out=1, trib=1),
 'kueche': D(('plates jars', 'g3-0 g3-8 g1-0', 'jars g9-4 g9-0', 'g1-7 g9-6 g1-2'), ('g9-5|35|9', 'g17-1|65|10'), IN, 'g9-3 g1-7', wall='tile', lamp=1),
 'kleidung': D(('rail g7-0 g7-1 g7-2 g7-6', 'hs/valenki g7-4 hs/valenki', 'rail g7-2 g7-5 g7-1 g7-0', 'g7-3 hs/shlyapa g7-7'), ('room/plant|34|17', 'room/lamp|66|24'), IN, 'g7-7 g7-4', wall='stripe', lamp=1),
 'park': D((), ('tree|15|24', 'tree|28|15|46', 'tree|85|24', 'tree|71|14|46', 'bench|33|8', 'lantern|67|18', 'g5-6|76|6', 'g4-4|22|7'), ('tree|-14|26', 'bench|-34|11', 'tree|-54|24', 'tree|114|24', 'lantern|130|22', 'tree|150|26'), 'g12-4 g4-1', out=1, hill=1),
 'fund': D(('g11-5 g7-5 g10-3', 'g11-3 g7-3 g24-0', 'books g10-4 g9-4', 'g11-4 g7-7 g10-4'), ('g12-4|34|13', 'g25-0|66|17'), IN, 'g10-0 g11-0', wall='stripe', lamp=1),
}
