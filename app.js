{
// [Russisch, Umschrift, Deutsch, Tipp?]
const U=[
 {name:'Begrüßung',ru:'Приве́тствие',sub:'Hallo, Danke, Wie geht’s?',c:'#f0625a',p:[
  ['Приве́т','priwjét','Servus / Hallo','Locker, unter Freunden – wie „Servus“.'],
  ['Здра́вствуйте','sdrástwujtje','Grüß Gott / Guten Tag','Formell. Das erste „в“ wird verschluckt.'],
  ['Пока́','paká','Tschüss / Baba'],
  ['Спаси́бо','spassíba','Danke'],
  ['Пожа́луйста','paschálusta','Bitte','Heißt auch „Gern geschehen“.'],
  ['Да','da','Ja'],
  ['Нет','njet','Nein'],
  ['Как дела́?','kak djelá?','Wie geht’s?'],
  ['Норма́льно','narmálna','Passt / Geht so','Die Standardantwort – „super“ sagt man selten.'],
  ['Меня́ зову́т А́нна','minjá sawút ánna','Ich heiße Anna'],
  ['О́чень прия́тно','ótschen prijátna','Freut mich'],
  ['До свида́ния','da swidánja','Auf Wiedersehen'],
  ["До́брое у́тро", "dóbraje útra", "Guten Morgen"],
  ["До́брый ве́чер", "dóbryj wjétschjer", "Guten Abend"],
  ["Споко́йной но́чи", "spakójnaj nótschi", "Gute Nacht"],
  ["Как тебя́ зову́т?", "kak tibjá sawút?", "Wie heißt du?"],
  ["Изви́ните", "iswínitje", "Entschuldigung", "Formell; unter Freunden: изви́ни."],
  ["Я не понима́ю", "ja nje panimáju", "Ich verstehe nicht"],
  ["Повтори́те, пожа́луйста", "paftarítje, paschálusta", "Wiederholen Sie bitte"],
  ["До за́втра!", "da sáftra!", "Bis morgen!"]]},
 {name:'Café & Essen',ru:'Кафе́ и еда́',sub:'Bestellen, zahlen, genießen',c:'#34a36f',p:[
  ['Мо́жно ко́фе?','móschna kófe?','Kann ich einen Kaffee haben?','„Мо́жно …?“ = „Kann ich …?“ – funktioniert fast überall.'],
  ['Счёт, пожа́луйста','schtschot, paschálusta','Die Rechnung, bitte'],
  ['Вку́сно!','fkússna!','Lecker! / Guat!'],
  ['Я хочу́ есть','ja hatschú jest','Ich hab Hunger'],
  ['Без са́хара','bjes sáhara','Ohne Zucker'],
  ['Что посове́туете?','schto passawjétujetje?','Was empfehlen Sie?'],
  ['Во́ду без га́за','wódu bjes gása','Stilles Wasser','Wörtlich: Wasser ohne Gas.'],
  ['Я не ем мя́со','ja nje jem mjássa','Ich esse kein Fleisch'],
  ["Меню́, пожа́луйста", "minjú, paschálusta", "Die Karte, bitte"],
  ["Я бу́ду чай", "ja búdu tschaj", "Ich nehme einen Tee", "Beim Bestellen: я бу́ду … = ich nehme …"],
  ["Ко́фе с молоко́м", "kófe s malakóm", "Kaffee mit Milch"],
  ["Мо́жно с собо́й?", "móschna s sabój?", "Zum Mitnehmen, bitte?"],
  ["Здесь свобо́дно?", "sdjes swabódna?", "Ist hier frei?"],
  ["Прия́тного аппети́та!", "prijátnawa appetíta!", "Guten Appetit!"],
  ["Ещё оди́н, пожа́луйста", "jischtschó adín, paschálusta", "Noch einen, bitte"],
  ["Сда́чи не на́до", "sdátschi nje náda", "Passt so (Trinkgeld)", "Wörtlich „Wechselgeld ist nicht nötig“."]]},
 {name:'Unterwegs',ru:'В пути́',sub:'Metro, Wege, Preise',c:'#3a86f0',p:[
  ['Где метро́?','gdje mitró?','Wo ist die U-Bahn?'],
  ['Ско́лько сто́ит?','skólka stóit?','Wie viel kostet das?'],
  ['Напра́во','napráwa','Rechts'],
  ['Нале́во','naljéwa','Links'],
  ['Пря́мо','prjáma','Geradeaus'],
  ['Я заблуди́лся','ja sabludílsja','Ich hab mich verlaufen','Als Frau: „Я заблуди́лась“.'],
  ['Одну́ пое́здку, пожа́луйста','adnú pajéstku, paschálusta','Eine Fahrt, bitte'],
  ['Сле́дующая ста́нция','sljédujuschtschaja stánzija','Nächste Station','Hörst du in jeder Moskauer Metro-Durchsage.'],
  ["Где остано́вка?", "gdje astanófka?", "Wo ist die Haltestelle?"],
  ["Как пройти́ к вокза́лу?", "kak prajtí k wagsálu?", "Wie komme ich zum Bahnhof?", "к + Dativ: вокза́л → вокза́лу."],
  ["Э́то далеко́?", "éta daljekó?", "Ist das weit?"],
  ["Э́то бли́зко", "éta blíska", "Das ist nah"],
  ["Мне ну́жно такси́", "mnje núschna taksí", "Ich brauche ein Taxi"],
  ["Останови́те здесь, пожа́луйста", "astanawítje sdjes, paschálusta", "Halten Sie bitte hier"],
  ["Где туале́т?", "gdje tualjét?", "Wo ist die Toilette?"],
  ["Я иду́ пешко́м", "ja idú pjeschkóm", "Ich gehe zu Fuß"]]},
 {name:'Smalltalk',ru:'Разгово́р',sub:'Kennenlernen, plaudern',c:'#b97a45',p:[
  ['Отку́да ты?','atkúda ty?','Woher kommst du?'],
  ['Я из А́встрии','ja is áwstrii','Ich komme aus Österreich','Rechne mit der Rückfrage: „Австра́лия?“'],
  ['Чем занима́ешься?','tschem sanimáeschsja?','Was machst du so?'],
  ['Я студе́нт','ja studjént','Ich bin Student','Als Frau: „Я студе́нтка“.'],
  ['Дава́й на ты','dawáj na ty','Sagen wir du','Russen siezen länger als Österreicher.'],
  ['Уви́димся!','uwídimsja!','Wir sehen uns!'],
  ['Мне нра́вится Москва́','mnje nráwitsa maskwá','Mir gefällt Moskau'],
  ['Ско́лько тебе́ лет?','skólka tibjé ljet?','Wie alt bist du?'],
  ["Где ты живёшь?", "gdje ty schiwjósch?", "Wo wohnst du?"],
  ["Я живу́ в Ве́не", "ja schiwú w wjénje", "Ich wohne in Wien"],
  ["Ты говори́шь по-неме́цки?", "ty gawarísch pa-njemjézki?", "Sprichst du Deutsch?"],
  ["Я немно́го говорю́ по-ру́сски", "ja njemnóga gawarjú pa-rússki", "Ich spreche ein bisschen Russisch"],
  ["Кем ты рабо́таешь?", "kjem ty rabótajesch?", "Was arbeitest du?", "кем = Instrumental von кто: „als wer arbeitest du?“"],
  ["Како́е у тебя́ хо́бби?", "kakóje u tibjá chóbbi?", "Was ist dein Hobby?"],
  ["Как прошёл день?", "kak praschól djen?", "Wie war dein Tag?"],
  ["Бы́ло о́чень прия́тно", "býla ótschen prijátna", "Es war sehr nett"]]},
 {name:'Umgangssprache',ru:'Сленг',sub:'Slang wie im echten Leben',c:'#e47b1d',p:[
  ['Норм','norm','Passt schon','Kurzform von „норма́льно“.'],
  ['Кру́то!','krúta!','Cool! / Leiwand!'],
  ['Блин!','blin!','Mist!','Heißt eigentlich „Palatschinke“ – ein harmloser Fluch.'],
  ['Чего́?','tschiwó?','Hä? / Wos?','Umgangssprachlich für „что?“ – wenn man etwas nicht verstanden hat.'],
  ['Ла́дно','ládna','Na gut / Okay'],
  ['Дава́й!','dawáj!','Los! / Ciao!','Je nach Situation „Komm schon!“ oder zum Abschied.'],
  ['Ну тако́е','nu takóje','Naja, geht so'],
  ['Прики́нь!','prikín!','Stell dir vor!'],
  ['Да ла́дно!','da ládna!','Echt jetzt?!'],
  ['Спс','es-pe-es','Danke (im Chat)','Abkürzung von „спаси́бо“ – nur schriftlich.'],
  ['Капе́ц','kapéz','Krass / Oarg','Für etwas Schlimmes oder Unglaubliches.'],
  ['Без пробле́м','bjes prabljém','Kein Stress'],
  ["Забе́й", "sabjéj", "Vergiss es / Wurscht", "Heißt eigentlich „schlag ein“ – gemeint: denk nicht mehr dran."],
  ["Я в шо́ке", "ja f schóke", "Ich bin geschockt"],
  ["Тя́жко", "tjáschka", "Mühsam / Hart"],
  ["Без ба́зара", "bjes basára", "Sicher, kein Ding", "Derb-lässig, nur unter Kumpels."],
  ["Ребя́та!", "rjebjáta!", "Leute!", "Anrede an eine Gruppe."],
  ["Ну и ну", "nu i nu", "Na sowas"],
  ["Отва́л башки́", "atwál baschkí", "Der Wahnsinn!", "Wörtlich „der Kopf fällt ab“ – für etwas Großartiges."],
  ["Я пас", "ja pas", "Ich bin raus", "Aus dem Kartenspiel: „ich passe“."]]},
 {name:'Gefühle',ru:'Чу́вства',sub:'Reagieren wie ein Local',c:'#8a6fe8',p:[
  ['Мне ску́чно','mnje skúschna','Mir ist fad'],
  ['Я уста́л','ja ustál','Ich bin müde','Als Frau: „Я уста́ла“.'],
  ['Ура́!','urá!','Juhu!'],
  ['Жаль','schal','Schade'],
  ['Не вопро́с','nje waprós','Eh klar'],
  ['Ничего́ стра́шного','nitschewó stráschnawa','Macht nix'],
  ['Коне́чно','kanjéschna','Freilich / Natürlich','„чн“ spricht man hier „schn“.'],
  ['Мне всё равно́','mnje fsjo rawnó','Ist mir wurscht'],
  ["Я сча́стлив", "ja schtschásliw", "Ich bin glücklich", "Als Frau: сча́стлива. Das т spricht man nicht."],
  ["Мне гру́стно", "mnje grúsna", "Ich bin traurig", "Das т spricht man nicht."],
  ["Я зол", "ja sol", "Ich bin wütend", "Als Frau: зла."],
  ["Я волну́юсь", "ja walnújus", "Ich bin nervös"],
  ["Мне стра́шно", "mnje stráschna", "Ich hab Angst"],
  ["Я так рад!", "ja tak rat!", "Ich freu mich so!", "Als Frau: ра́да."],
  ["Я в восто́рге", "ja w wastórgje", "Ich bin begeistert"],
  ["Не пережива́й", "nje pjerjeschiwáj", "Mach dir keine Sorgen"]]},
 {name:"Familie",ru:"Семья́",sub:"Eltern, Geschwister, Alter",c:'#6d8b2f',p:[
  ["Э́то моя́ семья́", "éta majá sjemjá", "Das ist meine Familie"],
  ["У меня́ есть брат", "u minjá jest brat", "Ich habe einen Bruder"],
  ["У меня́ нет сестры́", "u minjá njet sjestrý", "Ich habe keine Schwester", "нет + Genitiv: сестра́ → сестры́."],
  ["Мои́ роди́тели живу́т в Москве́", "maí radítjeli schiwút w maskwé", "Meine Eltern wohnen in Moskau"],
  ["Ба́бушка", "bábuschka", "Oma", "Auch liebevoll für ältere Frauen allgemein."],
  ["Де́душка", "djéduschka", "Opa"],
  ["Ско́лько лет твоему́ бра́ту?", "skólka ljet twajemú brátu?", "Wie alt ist dein Bruder?", "Alter: Dativ – твоему́ бра́ту."],
  ["Мне два́дцать пять лет", "mnje dwázat pjat ljet", "Ich bin 25 Jahre alt", "Wörtlich „mir sind 25 Jahre“ – Dativ."],
  ["Он жена́т", "on schenát", "Er ist verheiratet", "Für Frauen sagt man: Она́ за́мужем."],
  ["Э́то мой па́рень", "éta moj párjen", "Das ist mein Freund (Partner)", "Ein Kumpel ist друг."],
  ["Мы о́чень похо́жи", "my ótschen pachóschy", "Wir sehen uns sehr ähnlich"],
  ["Переда́й приве́т ма́ме!", "pjeredáj priwjét mámje!", "Schöne Grüße an deine Mama!", "Wörtlich „Gib Mama einen Gruß weiter“ – sehr üblich."],
  ["Как зову́т твою́ ма́му?", "kak sawút twajú mámu?", "Wie heißt deine Mama?"],
  ["У тебя́ есть де́ти?", "u tibjá jest djéti?", "Hast du Kinder?"],
  ["У меня́ дво́е дете́й", "u minjá dwóje djetjéj", "Ich habe zwei Kinder", "дво́е = „zwei“ für Kinder und Paare."],
  ["Она́ за́мужем", "aná sámuschem", "Sie ist verheiratet", "Für Männer: он жена́т."],
  ["Э́то мой мла́дший брат", "éta moj mládschij brat", "Das ist mein jüngerer Bruder"],
  ["Моя́ ста́ршая сестра́", "majá stárschaja sjestrá", "Meine ältere Schwester"],
  ["Мы живём вме́сте", "my schiwjóm wmjéstje", "Wir wohnen zusammen"],
  ["Я ча́сто звоню́ ба́бушке", "ja tschásta swanjú bábuschke", "Ich rufe oft die Oma an", "звони́ть + Dativ."]]},
 {name:"Einkaufen",ru:"Поку́пки",sub:"Anprobieren, zahlen, handeln",c:'#d1a10f',p:[
  ["Мо́жно посмотре́ть?", "móschna pasmatrjét?", "Darf ich mal schauen?"],
  ["Я про́сто смотрю́", "ja prósta smatrjú", "Ich schau nur", "Die Rettung, wenn die Verkäuferin fragt."],
  ["Ско́лько э́то сто́ит?", "skólka éta stóit?", "Wie viel kostet das?"],
  ["Э́то до́рого", "éta dóraga", "Das ist teuer"],
  ["А подеше́вле есть?", "a padjeschéwlje jest?", "Gibt’s das auch billiger?"],
  ["Мо́жно приме́рить?", "móschna primjérit?", "Kann ich das anprobieren?"],
  ["Како́й у вас разме́р?", "kakój u was rasmjér?", "Welche Größe haben Sie?"],
  ["Я возьму́ э́то", "ja wasmú éta", "Ich nehme das"],
  ["Мо́жно ка́ртой?", "móschna kártaj?", "Kann ich mit Karte zahlen?", "Bar zahlen heißt нали́чными."],
  ["Паке́т ну́жен?", "pakjét núschen?", "Brauchen Sie ein Sackerl?", "Hört man an jeder Kassa."],
  ["Где здесь магази́н?", "gdje sdjes magasín?", "Wo ist hier ein Geschäft?"],
  ["Чек не ну́жен", "tschek nje núschen", "Ich brauche keine Rechnung"],
  ["Где ка́сса?", "gdje kássa?", "Wo ist die Kassa?"],
  ["Мо́жно нали́чными?", "móschna nalítschnymi?", "Kann ich bar zahlen?"],
  ["Есть разме́р побо́льше?", "jest rasmjér pabólsche?", "Gibt’s das eine Nummer größer?"],
  ["Мне мало́", "mnje maló", "Das ist mir zu klein", "мало́ (Betonung hinten) = zu klein; ма́ло = wenig."],
  ["Мне велико́", "mnje welikó", "Das ist mir zu groß"],
  ["Ско́лько с меня́?", "skólka s minjá?", "Was bin ich schuldig?", "Wörtlich „Wie viel von mir?“"],
  ["Есть ски́дка?", "jest skítka?", "Gibt’s einen Rabatt?"],
  ["Я поду́маю", "ja padúmaju", "Ich überleg’s mir"]]},
 {name:"Beim Arzt",ru:"У врача́",sub:"Schmerzen, Apotheke, Notfall",c:'#0f9fb8',p:[
  ["Мне пло́хо", "mnje plócha", "Mir geht’s schlecht"],
  ["У меня́ боли́т голова́", "u minjá balít galawá", "Ich habe Kopfweh", "Schmerzen: у меня́ боли́т + das, was wehtut."],
  ["У меня́ температу́ра", "u minjá timpiratúra", "Ich habe Fieber", "Wörtlich „Temperatur“ – gemeint ist Fieber."],
  ["Я простуди́лся", "ja prastudílsja", "Ich hab mich verkühlt", "Als Frau: простуди́лась."],
  ["Мне ну́жен врач", "mnje núschen wratsch", "Ich brauche einen Arzt"],
  ["Где апте́ка?", "gdje aptjéka?", "Wo ist die Apotheke?"],
  ["Вы́зовите ско́рую!", "wýsawitje skóruju!", "Rufen Sie die Rettung!", "Notruf in Russland: 112 oder 103."],
  ["У меня́ аллерги́я", "u minjá allergíja", "Ich habe eine Allergie"],
  ["Что у вас боли́т?", "schto u was balít?", "Was tut Ihnen weh?", "Die erste Frage beim Arzt."],
  ["Принима́йте три ра́за в день", "prinimájtje tri rása w djen", "Dreimal täglich einnehmen"],
  ["Выздора́вливай!", "wysdarávliwaj!", "Gute Besserung!"],
  ["Мне уже́ лу́чше", "mnje usché lútsche", "Mir geht’s schon besser"],
  ["Я пло́хо сплю", "ja plócha spljú", "Ich schlafe schlecht"],
  ["У меня́ боли́т живо́т", "u minjá balít schiwót", "Ich habe Bauchweh"],
  ["У меня́ ка́шель", "u minjá káschel", "Ich habe Husten"],
  ["У меня́ на́сморк", "u minjá násmark", "Ich habe Schnupfen"],
  ["Мне ну́жен реце́пт?", "mnje núschen rjezépt?", "Brauche ich ein Rezept?"],
  ["Где больни́ца?", "gdje balníza?", "Wo ist das Krankenhaus?"],
  ["Мне ну́жно к врачу́", "mnje núschna k wratschú", "Ich muss zum Arzt", "к + Dativ: врач → врачу́."],
  ["Будь здоро́в!", "bud sdaróf!", "Gesundheit! (beim Niesen)", "Zu einer Frau: Будь здоро́ва!"]]},
 {name:"Handy & Chat",ru:"Телефо́н и чат",sub:"Anrufen, schreiben, Sprachnachricht",c:'#5b6cf0',p:[
  ["Алло́!", "alló!", "Hallo? (am Telefon)", "Nur am Telefon, nie als Begrüßung auf der Straße."],
  ["Я тебе́ перезвоню́", "ja tibjé pjerjeswanjú", "Ich ruf dich zurück"],
  ["Тебя́ пло́хо слы́шно", "tibjá plócha slýschna", "Ich hör dich schlecht"],
  ["Напиши́ мне", "napischý mnje", "Schreib mir"],
  ["Кинь мне фо́тку", "kin mnje fótku", "Schick mir das Foto", "Umgangssprachlich: ки́нуть = schicken, фо́тка = Foto."],
  ["У меня́ се́ла батаре́йка", "u minjá sjéla bataréjka", "Mein Akku ist leer", "Wörtlich „hat sich hingesetzt“."],
  ["Ты где?", "ty gdje?", "Wo bist du?", "Die wohl häufigste Nachricht überhaupt."],
  ["Скинь а́дрес", "skin ádrjes", "Schick mir die Adresse"],
  ["Позвоню́ по́зже", "paswanjú pósche", "Ich ruf später an"],
  ["Голосово́е", "galassawóje", "Sprachnachricht", "Kurz für голосово́е сообще́ние."],
  ["Не могу́ говори́ть", "nje magú gawarít", "Ich kann gerade nicht reden"],
  ["Набери́ меня́", "nabjerí minjá", "Ruf mich an", "набра́ть = wählen; sehr üblich für „anrufen“."],
  ["Како́й у тебя́ но́мер?", "kakój u tibjá nómjer?", "Welche Nummer hast du?"],
  ["Запиши́ мой но́мер", "sapischý moj nómjer", "Speicher meine Nummer ein"],
  ["Не могу́ дозвони́ться", "nje magú daswanítsa", "Ich komm nicht durch", "Wenn beim Anrufen niemand abhebt."],
  ["Ты меня́ слы́шишь?", "ty minjá slýschisch?", "Hörst du mich?"],
  ["Я пропусти́л твой звоно́к", "ja prapustíl twoj swanók", "Ich hab deinen Anruf verpasst", "Als Frau: пропусти́ла."],
  ["Како́й паро́ль от вайфа́я?", "kakój parólj at wajfája?", "Wie ist das WLAN-Passwort?"],
  ["Отве́ть мне!", "atwjét mnje!", "Antworte mir!"],
  ["Я на рабо́те", "ja na rabótje", "Ich bin in der Arbeit", "Die zweithäufigste Antwort auf „Ты где?“."]]},
 {name:"Date & Komplimente",ru:"Свида́ние",sub:"Verabreden, flirten, Kosenamen",c:'#e0457b',p:[
  ["Ты сего́дня о́чень краси́вая", "ty sjewódnja ótschen krassíwaja", "Du bist heute sehr schön"],
  ["Пойдём куда́-нибудь?", "pajdjóm kudá-nibud?", "Gehen wir irgendwohin?"],
  ["Ты свобо́дна в суббо́ту?", "ty swabódna w subbótu?", "Hast du am Samstag Zeit?", "An einen Mann: свобо́ден."],
  ["Я соску́чился по тебе́", "ja saskútschilsja pa tibjé", "Ich hab dich vermisst", "Als Frau: соску́чилась."],
  ["Ты мне нра́вишься", "ty mnje nráwischsja", "Ich mag dich", "Wörtlich „Du gefällst mir“."],
  ["У тебя́ краси́вые глаза́", "u tibjá krassíwyje glasá", "Du hast schöne Augen"],
  ["Мне с тобо́й хорошо́", "mnje s tabój charaschó", "Mit dir fühl ich mich wohl"],
  ["Обнима́ю", "abnimáju", "Drück dich", "Wörtlich „ich umarme dich“ – so enden liebe Nachrichten."],
  ["Целу́ю", "zelúju", "Bussi", "Wörtlich „ich küsse“ – unter Paaren und Freundinnen üblich."],
  ["Ты моё со́лнышко", "ty majó sólnyschka", "Du bist mein Sonnenschein", "Einer der häufigsten Kosenamen."],
  ["Ты лу́чше всех", "ty lútsche wsjech", "Du bist die Beste"],
  ["Сла́дких снов", "sládkich snow", "Träum süß"],
  ["Мо́жно твой но́мер?", "móschna twoj nómjer?", "Krieg ich deine Nummer?"],
  ["Пойдём погуля́ем?", "pajdjóm pagulájem?", "Gehen wir spazieren?"],
  ["Я тебя́ люблю́", "ja tibjá ljubljú", "Ich liebe dich"],
  ["Ты мне сни́лась", "ty mnje snílas", "Ich hab von dir geträumt", "An einen Mann: сни́лся."],
  ["Я ду́маю о тебе́", "ja dúmaju a tibjé", "Ich denke an dich"],
  ["Мой зай", "moj saj", "Mein Hase", "Kurz für за́йчик – sehr häufiger Kosename."],
  ["Ты така́я ми́лая", "ty takája mílaja", "Du bist so süß", "An einen Mann: тако́й ми́лый."],
  ["Я жду тебя́", "ja schdu tibjá", "Ich warte auf dich"]]},
 {name:"Feiern & Anstoßen",ru:"Пра́здники и то́сты",sub:"Glückwünsche und Trinksprüche",c:'#c0392b',p:[
  ["С днём рожде́ния!", "s dnjom raschdjénja!", "Alles Gute zum Geburtstag!"],
  ["С Но́вым го́дом!", "s nówym gódam!", "Ein gutes neues Jahr!", "Silvester ist in Russland das größte Fest des Jahres."],
  ["С Рождество́м!", "s raschdjestwóm!", "Frohe Weihnachten!", "Orthodoxe Weihnachten: am 7. Jänner."],
  ["За нас!", "sa nas!", "Auf uns!"],
  ["За любо́вь!", "sa ljubów!", "Auf die Liebe!"],
  ["За здоро́вье!", "sa sdarówje!", "Auf die Gesundheit!", "„На здоро́вье“ heißt dagegen „Wohl bekomm’s“ oder „Gern geschehen“."],
  ["Пей до дна!", "pjej da dna!", "Ex!", "Wörtlich „Trink bis zum Boden“."],
  ["Жела́ю сча́стья и здоро́вья", "scheláju schástja i sdarówja", "Ich wünsch dir Glück und Gesundheit", "жела́ть + Genitiv."],
  ["Э́то тебе́ пода́рок", "éta tibjé padárak", "Das ist ein Geschenk für dich"],
  ["Дава́й вы́пьем!", "dawáj wýpjem!", "Stoßen wir an!"],
  ["Го́рько!", "górka!", "„Bitter!“ (Ruf auf Hochzeiten)", "Dann muss sich das Brautpaar küssen."],
  ["Пра́здник", "prásnik", "Fest / Feiertag", "Das д wird nicht gesprochen."],
  ["Поздравля́ю!", "pasdrawljáju!", "Gratuliere!", "Das erste д spricht man nicht."],
  ["С днём сва́дьбы!", "s dnjom swádby!", "Alles Gute zum Hochzeitstag!"],
  ["Твоё здоро́вье!", "twajó sdarówje!", "Auf dein Wohl!"],
  ["За дру́жбу!", "sa drúschbu!", "Auf die Freundschaft!"],
  ["С пра́здником!", "s prásnikam!", "Schöne Feiertage!", "Passt zu fast jedem Fest."],
  ["Приходи́ ко мне в го́сти", "prichadí ka mnje w gósti", "Komm mich besuchen", "в го́сти = zu Besuch."],
  ["Спаси́бо за пода́рок!", "spassíba sa padárak!", "Danke für das Geschenk!"],
  ["Всего́ хоро́шего!", "fsjewó charóschewa!", "Alles Gute!", "Auch zum Abschied."]]},
 {name:"Memes & Kult",ru:"Ме́мы и культ",sub:"Netz, Filme, Zeichentrick",c:'#12b886',p:[
  ["Э́то фиа́ско, брата́н", "éta fiásko, bratán", "Das ist ein Fiasko, Bruder", "Video-Meme: wenn etwas grandios danebengeht."],
  ["Ну, погоди́!", "nu, pagadí!", "Na warte!", "Ruft der Wolf dem Hasen im sowjetischen Zeichentrick-Klassiker nach – kennt jedes Kind."],
  ["Дава́й, до свида́ния!", "dawáj, da swidánja!", "Und tschüss!", "Meme von 2016: So wimmelt man jemanden ab."],
  ["Я ору́", "ja arú", "Ich lach mich tot", "Jugendsprache: wörtlich „ich schreie“."],
  ["Жи́за", "schísa", "So wahr, kenn ich!", "Von жи́зненно – „aus dem Leben gegriffen“."],
  ["Кринж", "krinsch", "Fremdscham", "Vom englischen cringe."],
  ["Э́то ба́за", "éta bása", "Genau so ist es", "Zustimmung im Netz: „Das ist die Grundwahrheit.“"],
  ["Э́то рофл", "éta rofl", "Das ist nur ein Witz", "Von engl. ROFL – „Ich lach mich am Boden kaputt“."],
  ["Како́й вайб!", "kakój wajb!", "Was für ein Vibe!", "вайб = Stimmung, Atmosphäre."],
  ["Го в кино́!", "go w kinó!", "Gehen wir ins Kino!", "го (vom engl. go) = „los, lass uns …“."],
  ["Он мой краш", "on moj krasch", "Er ist mein Schwarm", "Vom engl. crush."],
  ["Не душни́!", "nje duschní!", "Sei keine Spaßbremse!", "душни́ла = jemand, der alles besser weiß und die Stimmung killt."],
  ["Э́то и́мба", "éta ímba", "Das ist mega", "Aus der Gamersprache: von „Imbalance“ – so stark, dass es unfair ist."],
  ["Пру́фы бу́дут?", "prúfy búdut?", "Hast du Beweise?", "Vom engl. proof – gern als Antwort auf wilde Behauptungen."],
  ["Не агри́сь", "nje agrís", "Reg dich nicht auf", "Von „aggro“."],
  ["Мы про́сто чи́лим", "my prósta tschílim", "Wir chillen einfach"],
  ["Рил?", "ril?", "Echt jetzt?", "Vom engl. real."],
  ["Спаси́бо, кэп", "spassíba, kep", "Danke, Captain Obvious", "Wenn jemand das Offensichtliche sagt."],
  ["Хва́тит фле́ксить", "chwátit fléksit", "Hör auf anzugeben", "Vom engl. flex."],
  ["Всё, на связи́!", "fsjo, na swjasí!", "Also, wir hören uns!", "Typischer Abschied am Telefon oder im Chat – wörtlich „in Verbindung“."],
  ["Ми́нус а́ура", "mínus áura", "Das kostet Aura", "Wer sich blamiert, verliert „Aura“; wer cool ist, bekommt плюс а́ура."],
  ["Хва́тит ла́рпить", "chwátit lárpit", "Hör auf, so zu tun, als wärst du wer", "Vom engl. LARP (Live-Rollenspiel)."],
  ["Вот э́то свэг!", "wot éta swäg!", "Was für ein Swag!", "свэг = cooler Stil, vom engl. swag."],
  ["Я в де́ле", "ja w djélje", "Ich bin dabei", "Wörtlich „ich bin im Geschäft“."],
  ["И́зи", "ísi", "Easy, kein Ding", "Vom engl. easy."],
  ["Ору́ с тебя́", "arú s tibjá", "Du bist zum Totlachen"],
  ["Тре́шак", "tréschak", "Voll der Wahnsinn", "Vom engl. trash – für etwas Chaotisches."],
  ["Хайп", "chajp", "Hype", "хайпану́ть = Aufmerksamkeit abgreifen."],
  ["Пу́шка!", "púschka!", "Der Hammer!", "Wörtlich „Kanone“ – für etwas richtig Gutes."],
  ["Зашква́р", "saschkwár", "Peinlich / uncool"],
  ["Респе́кт!", "rjespékt!", "Respekt!"],
  ["Со́рян", "sórjan", "Sorry", "Lässig für „Entschuldigung“, vom engl. sorry."]]}
];

// data version, set by tools/stamp.py: a new build changes it, so browsers never mix old cached files with new ones
const PV='c0963750';
const DV='78d51dca';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const norm=s=>s.replace(/[?!.,]/g,'').replace(/\s+/g,' ').trim();
const ymd=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
// ---- statistics per day: S.st[ymd] = [active seconds, words to „Kann ich schon“, lessons passed, XP] ----
const stAdd=(i,n)=>{if(!S.st)S.st={};const d=ymd(new Date()),r=S.st[d]||=[0,0,0,0];r[i]+=n};
let stLast=Date.now();['pointerdown','keydown','touchstart','scroll'].forEach(ev=>addEventListener(ev,()=>{stLast=Date.now()},{passive:true,capture:true}));
setInterval(()=>{if(document.visibilityState==='visible'&&Date.now()-stLast<120000){stAdd(0,10);if(!(++stAdd.n%6))save()}},10000);stAdd.n=0; // counts only while someone is tapping or typing
// свой ↔ мой/твой/наш/ваш (same form) and свой ↔ его/её/их: German „sein, mein …“ can be either in Russian
const POSG=['свой мой твой наш ваш','своя моя твоя наша ваша','свое мое твое наше ваше','свои мои твои наши ваши','своего моего твоего нашего вашего','своей моей твоей нашей вашей','своему моему твоему нашему вашему','свою мою твою нашу вашу','своим моим твоим нашим вашим','своих моих твоих наших ваших','своими моими твоими нашими вашими','своем моем твоем нашем вашем'].map(g=>g.split(' '));
const PREPV=[['с','со'],['в','во'],['к','ко'],['о','об','обо'],['из','изо'],['от','ото']]; // со своими / с его: the vowel follows the next word
// Russian words that can both be right for one German word: whole words, and stems with the same endings (девушку = девочку)
const SYNW=[['сейчас','теперь'],['здесь','тут'],['тоже','также'],['только','лишь'],['кто-то','кто-нибудь'],['что-то','что-нибудь'],['где-то','где-нибудь'],['когда-то','когда-нибудь'],['какой-то','какой-нибудь'],['папа','отец'],['мама','мать'],['привет','здравствуйте'],['пока','до свидания'],['спасибо','благодарю'],['да','ага'],['хорошо','ладно'],['но','однако'],['поэтому','потому'],['почти','чуть'],['сразу','тотчас']];
const SYNS=[['девушк','девочк'],['красив','прекрасн'],['огромн','громадн'],['маленьк','небольш'],['мобильн','сотов'],['врач','доктор']]; // shortcut: only stems that decline alike; other synonyms → „Meine Antwort stimmt auch“
// aspect pairs (same endings after the prefix): only past and infinitive count – present ≠ future (читаю ≠ прочитаю)
const ASP=[['дела','сдела'],['чита','прочита'],['писа','написа'],['смотре','посмотре'],['звони','позвони'],['гото','пригото'],['виде','увиде'],['слыша','услыша'],['учи','выучи'],['жда','подожда'],['дума','подума'],['обеда','пообеда'],['ужина','поужина'],['завтрака','позавтрака'],['рисова','нарисова'],['игра','сыгра'],['пи','выпи'],['мы','помы'],['плати','заплати'],['строи','построи'],['пе','спе'],['ела','съела'],['ел','съел'],['ели','съели'],['есть','съесть']];
const stemEq=(a,b,gs,past)=>gs.some(g=>g.some(x=>a.startsWith(x)&&g.some(y=>y!==x&&b.startsWith(y)&&a.slice(x.length)===b.slice(y.length)&&(!past||/^(л|ла|ло|ли|ть|ться|лся|лась|лись)?$/.test(a.slice(x.length))))));
const eqTok=(a,b)=>a===b||SYNW.some(g=>g.includes(a)&&g.includes(b))||stemEq(a,b,SYNS)||stemEq(a,b,ASP,1)||PREPV.some(g=>g.includes(a)&&g.includes(b))||POSG.some(g=>g.includes(a)&&g.includes(b)&&(g[0]===a||g[0]===b))||(['его','ее','их'].includes(a)&&POSG.some(g=>g[0]===b))||(['его','ее','их'].includes(b)&&POSG.some(g=>g[0]===a));
function sameSent(a,b,free){ // free: any word order
 const x=a.split(' '),y=b.split(' ');if(x.length!==y.length)return false;
 if(!free)return x.every((t,i)=>eqTok(t,y[i]));
 const used=y.map(()=>false);return x.every(t=>{const j=y.findIndex((u,k)=>!used[k]&&eqTok(t,u));if(j<0)return false;used[j]=true;return true});
}
const n3=s=>n2(s.replace(/[–—«»"„“:;]/g,' ')); // whole sentences: dashes and quotes don't count
const n2=s=>norm(s).toLowerCase().replace(/ё/g,'е').replace(/\u0301/g,'');
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
// ЙЦУКЕН by physical key position: [e.code, Cyrillic, QWERTZ label]
const KB=[
 [['KeyQ','й','Q'],['KeyW','ц','W'],['KeyE','у','E'],['KeyR','к','R'],['KeyT','е','T'],['KeyY','н','Z'],['KeyU','г','U'],['KeyI','ш','I'],['KeyO','щ','O'],['KeyP','з','P'],['BracketLeft','х','Ü'],['BracketRight','ъ','+']],
 [['KeyA','ф','A'],['KeyS','ы','S'],['KeyD','в','D'],['KeyF','а','F'],['KeyG','п','G'],['KeyH','р','H'],['KeyJ','о','J'],['KeyK','л','K'],['KeyL','д','L'],['Semicolon','ж','Ö'],['Quote','э','Ä']],
 [['Backquote','ё','^'],['KeyZ','я','Y'],['KeyX','ч','X'],['KeyC','с','C'],['KeyV','м','V'],['KeyB','и','B'],['KeyN','т','N'],['KeyM','ь','M'],['Comma','б',','],['Period','ю','.']]];
const CODE=Object.fromEntries(KB.flat().map(k=>[k[0],k[1]]));
// keyboard: 'site' = on-screen Russian keyboard, 'own' = the device's own keyboard (per device, not synced)
let KBM='site';try{KBM=localStorage.getItem('poyekhali-kb')||'site'}catch(e){}
const setKBM=m=>{KBM=m;try{localStorage.setItem('poyekhali-kb',m)}catch(e){};document.body.classList.toggle('ownkb',m==='own');if(m==='own'&&typeof setKb==='function')setKb(false)};
const typeBox=()=>KBM==='own'?'<input class="typed" id="tin" lang="ru" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Auf Russisch tippen …" aria-label="Antwort">':'<div class="typed" id="typed"></div>'+kbd(true);
const kbd=hint=>`<div class="kb">${KB.map(r=>`<div class="kr">${r.map(k=>`<button class="key" data-k="${k[1]}" data-c="${k[0]}"><small>${k[2]}</small>${k[1]}</button>`).join('')}</div>`).join('')}<div class="kr"><button class="key" data-k="-" data-c="Minus" aria-label="Bindestrich">-</button><button class="key sp" data-k=" " data-c="Space">Leerzeichen</button><button class="key bs" data-k="⌫" data-c="Backspace" aria-label="Löschen">⌫</button></div></div>${hint?'<p class="kbh">Deine Tastatur geht auch: Die kleinen Buchstaben zeigen, welche Taste du drückst.</p>':''}`;
let rate=.85; // .65 in lessons up to B1, see slowFor()
// only the Russian is read aloud: German notes like „(Mehrzahl)“ or „Akk.“ are dropped
const sayTxt=t=>t.replace(/<[^>]+>|\u0301/g,'').replace(/\([^)]*[A-Za-zÄÖÜäöüß][^)]*\)/g,'').replace(/[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß.-]*/g,'').replace(/\s+([,.!?;:])/g,'$1').replace(/^[\s,;:–-]+|[\s,;:–-]+$/g,'').replace(/\s{2,}/g,' ');
const say=(t,r=rate)=>{try{t=sayTxt(t);if(!/[А-Яа-яЁё]/.test(t))return;const u=new SpeechSynthesisUtterance(t);u.lang='ru-RU';u.rate=r;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
const I={
 dice:'<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M7 2.5h10A4.5 4.5 0 0 1 21.5 7v10a4.5 4.5 0 0 1-4.5 4.5H7A4.5 4.5 0 0 1 2.5 17V7A4.5 4.5 0 0 1 7 2.5Zm1.5 4.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Zm3.5 3.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Zm3.5 3.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z"/></svg>',
 diceo:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><g fill="currentColor" stroke="none"><circle cx="8.5" cy="8.5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="15.5" cy="15.5" r="1.6"/></g></svg>',
 chk:'<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Zm4.3 6.3a1 1 0 0 0-1.4 0L10.6 13l-1.5-1.5a1 1 0 1 0-1.4 1.4l2.2 2.2a1 1 0 0 0 1.4 0l5-5a1 1 0 0 0 0-1.3Z"/></svg>',
 chko:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.3 2.3 4.7-4.8"/></svg>',
 lrn:'<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Zm0 5a1 1 0 0 0-1 1V11H8.5a1 1 0 1 0 0 2H11v2.5a1 1 0 1 0 2 0V13h2.5a1 1 0 1 0 0-2H13V8.5a1 1 0 0 0-1-1Z"/></svg>',
 lrno:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 8.5v7M8.5 12h7"/></svg>',
 star:'<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>',
 staro:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>',
 staros:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>',
 stars:'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>',
 spk:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
 ok:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 lock:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'};

let S={done:{},xp:0,streak:0,last:'',saved:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem('poyekhali')||'{}'))}catch(e){}
const fixS=()=>{if(!Array.isArray(S.fold))S.fold=[];for(const f of S.fold)if(!Array.isArray(S[f.id]))S[f.id]=[];if(!Array.isArray(S.saved))S.saved=[];if(!Array.isArray(S.rnd))S.rnd=[];if(!S.known){S.known=[...(S.fck||[])];S.learn=[...(S.fcn||[])];S.saved=S.saved.filter(k=>!S.known.includes(k)); // cards used to file into Wichtig / Fehler
 for(const k in S.errw||{})if(S.errw[k].neu&&S.errw[k].n<=1){delete S.errw[k];if(!S.learn.includes(k))S.learn.push(k)}delete S.fck;delete S.fcn}if(!S.err)S.err={};if(!S.errw)S.errw={};if(!S.runs)S.runs={};if(!S.ach)S.ach=[];if(!S.st)S.st={};if(!S.cnt)S.cnt={};if(!S.world)S.world={c:0,at:'cafe',open:['cafe','markt'],sc:{},best:{}}; // „Welt“: coins, where the chicken stands, unlocked places, scenes done, mini game records
 if(!S.srs)S.srs={}; // spaced repetition: word key → [due day, step]
 if(!S.seen)S.seen={}; // seen: rule explanations already shown // saved = „Wichtig“, rnd = „Random“
 if(!Array.isArray(S.known))S.known=[];if(!S.tw||typeof S.tw!=='object')S.tw={};if(!Array.isArray(S.learn))S.learn=[];normLists();
};
// word lists: every saved word is in „Alle“ (S.saved); a word is in „Kann ich schon“ or in „Möchte ich lernen“, not both
function putWord(k,c,on){
 const add=x=>{if(!S[x].includes(k))S[x].unshift(k)},del=x=>{S[x]=S[x].filter(y=>y!==k)};
 if(!on){del(c);if(c==='saved')for(const [m] of WLs())del(m);return} // out of „Alle“ = out of every list
 if(c==='known'&&!S.known.includes(k))stAdd(1,1);
 add(c);add('saved');
 if(c==='learn')del('known');if(c==='known')del('learn');
}
function normLists(){
 for(const k of [...S.rnd,...S.known,...S.learn,...S.fold.flatMap(f=>S[f.id]||[])])if(!S.saved.includes(k))S.saved.push(k);
 S.learn=S.learn.filter(k=>!S.known.includes(k));
}
fixS();
const T0=S._t||0; // last local change before this visit: decides local vs. cloud on login
const save=()=>{S._t=Date.now();try{localStorage.setItem('poyekhali',JSON.stringify(S))}catch(e){};pushSoon();clearTimeout(save.a);save.a=setTimeout(()=>window.achCheck?.(),50)};

// ---- accounts (Supabase): login link by e-mail, progress = one JSON row per person in table „progress“ ----
// The publishable key is meant to be public; the row-level policy lets everyone read and write only their own row.
const SB='https://kpwncoazmhrzrsuqnodo.supabase.co',SBK='sb_publishable_w2egZiwDuWc-GY_reKtEoQ_I2Ij-q1P';
let AU=null,syncReady=false,dirty=false,pushT=0,lastSync=0,accMsg='';
try{AU=JSON.parse(localStorage.getItem('poyekhali-auth'))}catch(e){}
const keepAuth=()=>{try{AU?localStorage.setItem('poyekhali-auth',JSON.stringify(AU)):localStorage.removeItem('poyekhali-auth')}catch(e){}};
const jwt=t=>{try{return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))))}catch(e){return {}}}; // token payload is UTF-8
// sessions saved before the UTF-8 fix hold a garbled name (Ã, Ð, Ñ, ð…): re-read it from the token
if(AU?.at){const m=jwt(AU.at).user_metadata||{},bad=x=>/[ÃÐÑðâ]/.test(x||'');if(bad(AU.name))AU.name=m.name||'';if(bad(AU.av))AU.av=m.av||''}
const setSession=(at,rt,exp)=>{const p=jwt(at),m=p.user_metadata||{};AU={at,rt,exp:+exp||p.exp,uid:p.sub,email:p.email,name:AU?.uid===p.sub&&AU.name||m.name||'',av:AU?.uid===p.sub&&AU.av||m.av||''};keepAuth()};
async function token(){
 if(!AU)return null;
 if(AU.exp*1000>Date.now()+60e3)return AU.at;
 const r=await fetch(SB+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:SBK,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:AU.rt})});
 if(r.status>=400&&r.status<500){AU=null;keepAuth();renderAcc();return null} // session ended: log out, keep local data
 if(!r.ok)throw r.status;
 const j=await r.json();setSession(j.access_token,j.refresh_token,j.expires_at);return AU.at;
}
const api=async(path,o={})=>{const t=await token();if(!t)throw 'auth';const r=await fetch(SB+'/rest/v1/'+path,{...o,headers:{apikey:SBK,Authorization:'Bearer '+t,'Content-Type':'application/json',...(o.headers||{})}});if(!r.ok)throw r.status;return r.status===204||o.method==='POST'?null:r.json()};
function pushSoon(){if(!AU)return;dirty=true;if(syncReady){clearTimeout(pushT);pushT=setTimeout(push,1500)}}
async function push(){if(!AU||!syncReady)return;try{await api('progress',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:AU.uid,data:S,updated_at:new Date().toISOString()})});dirty=false;lastSync=Date.now();accMsg=''}catch(e){accMsg='Synchronisieren gerade nicht möglich'+syncErr(e)+' – die Daten bleiben hier gespeichert.'}renderAcc()}
function adopt(d){for(const k of Object.keys(S))delete S[k];Object.assign(S,{done:{},xp:0,streak:0,last:'',saved:[]},d);fixS();try{localStorage.setItem('poyekhali',JSON.stringify(S))}catch(e){}
 renderHome();renderGram();renderSaved();renderDict()}
// on login both sides are combined, so progress made on this device before logging in is not lost
function mergeS(a,b){ // b = newer side
 const n=JSON.parse(JSON.stringify(b)),o=a,gone=new Set([...(o.foldDel||[]),...(b.foldDel||[])]);n.foldDel=[...gone];
 n.fold=[...(b.fold||[]),...(o.fold||[]).filter(f=>!(b.fold||[]).some(g=>g.id===f.id))].filter(f=>!gone.has(f.id)); // own folders: newer names win, deleted stay deleted
 n.wln={...(o.wln||{}),...(b.wln||{})};
 const L4=['saved','rnd','known','learn',...n.fold.map(f=>f.id)];
 n.done={...(o.done||{})};for(const k in b.done||{})n.done[k]=Math.max(n.done[k]||0,b.done[k]);
 n.xp=Math.max(o.xp||0,b.xp||0);
 if((o.last||'')>(b.last||'')){n.last=o.last;n.streak=o.streak}
 const inN=new Set(L4.slice(0,4).flatMap(k=>b[k]||[]));
 for(const k of L4){n[k]=[...(b[k]||[])];for(const w of o[k]||[])if(!inN.has(w)&&!n[k].includes(w))n[k].push(w)} // words only the older side has keep its lists
 for(const f of n.fold)n[f.id]=[...new Set([...(b[f.id]||[]),...(o[f.id]||[])])]; // a word can sit in several own folders
 for(const id of gone)delete n[id];
 n.err={...(o.err||{}),...(b.err||{})};n.seen={...(o.seen||{}),...(b.seen||{})};n.runs={...(o.runs||{}),...(b.runs||{})};
 n.errw={...(o.errw||{})};for(const k in b.errw||{}){const x=n.errw[k],y=b.errw[k];n.errw[k]=x?{...y,n:Math.max(x.n||0,y.n||0),r:[...new Set([...(x.r||[]),...(y.r||[])])]}:y}
 if(!n.pic&&o.pic)n.pic=o.pic;
 {const st={...(o.st||{})};for(const d in b.st||{})st[d]=(st[d]||[0,0,0,0]).map((x,i)=>Math.max(x,b.st[d][i]||0));n.st=st}
 n.ach=[...new Set([...(o.ach||[]),...(b.ach||[])])];n.srs={...(o.srs||{}),...(b.srs||{})};
 n._t=Date.now();return n;
}
const syncErr=e=>e===404||e===406?' (Tabelle „progress“ fehlt in Supabase)':e===401||e===403?' (Zugriff verweigert – Policy „own row“ prüfen)':typeof e==='number'?` (Fehler ${e})`:'';
// newer side wins: on the first sync of a visit the local state counts as of T0, later as of S._t; right after logging in both sides are merged
async function pull(first,merge){
 if(!AU)return;
 if(!first&&dirty)return push();
 try{const rows=await api('progress?select=data');const c=rows[0]?.data;
  if(c&&merge&&S._t){adopt(mergeS(...((c._t||0)>S._t?[S,c]:[c,S])));dirty=true}
  else if(c&&(c._t||0)>(first?T0:(S._t||0)))adopt(c);
  syncReady=true;lastSync=Date.now();accMsg='';
  if(!c||(c._t||0)<(S._t||0)||dirty)await push()}
 catch(e){if(e!=='auth')accMsg='Keine Verbindung zum Konto'+syncErr(e)+' – die Daten bleiben hier gespeichert.'}
 renderAcc();
}
let accView='in',accBusy=false;
const RED=()=>encodeURIComponent(location.origin+location.pathname);
// GoTrue error → German message
const authErr=(j,st)=>{const c=j.error_code||j.code||j.error||'';
 return st===429||c==='over_email_send_rate_limit'||c==='over_request_rate_limit'?'Zu viele Versuche – bitte in ein paar Minuten nochmal.'
 :c==='invalid_credentials'||c==='invalid_grant'?'E-Mail oder Passwort falsch.'
 :c==='email_not_confirmed'?'Bitte zuerst die E-Mail bestätigen – der Link ist in deinem Postfach.'
 :c==='user_already_exists'||c==='email_exists'?'Diese E-Mail ist schon registriert – melde dich an.'
 :c==='weak_password'?'Das Passwort ist zu schwach – mindestens 6 Zeichen.'
 :c==='same_password'?'Das ist schon dein Passwort.'
 :'Das hat nicht geklappt'+(j.msg||j.error_description?': '+(j.msg||j.error_description):'.')};
async function authCall(path,body,method='POST',tok){
 accBusy=true;renderAcc();
 try{const r=await fetch(SB+'/auth/v1/'+path,{method,headers:{apikey:SBK,'Content-Type':'application/json',...(tok?{Authorization:'Bearer '+tok}:{})},body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({}));return r.ok?j:(accMsg=authErr(j,r.status),null)}
 catch(e){accMsg='Keine Verbindung.';return null}
 finally{accBusy=false}
}
async function signUp(name,email,pw){
 const j=await authCall('signup?redirect_to='+RED(),{email,password:pw,data:{name}});
 if(j?.access_token){setSession(j.access_token,j.refresh_token,j.expires_at);accMsg='';syncReady=false;pull(true,true);e2Has=false}
 else if(j){accMsg=j.identities&&!j.identities.length?'Diese E-Mail ist schon registriert – melde dich an.':`Fast geschafft! Wir haben dir eine E-Mail an ${email} geschickt. Tipp auf den Link darin, dann bist du angemeldet.`;if(j.identities&&!j.identities.length)accView='in'}
 renderAcc();
}
async function signIn(email,pw){
 const j=await authCall('token?grant_type=password',{email,password:pw});
 if(j?.access_token){setSession(j.access_token,j.refresh_token,j.expires_at);accMsg='';syncReady=false;pull(true,true);await e2Set(null);e2Has=false;e2Reset=false}
 renderAcc();
}
async function forgot(email){
 const j=await authCall('recover?redirect_to='+RED(),{email});
 if(j)accMsg=`Wenn ${email} registriert ist, kommt gleich eine E-Mail mit einem Link zum Zurücksetzen.`;
 renderAcc();
}
async function updUser(body,ok){
 const t=await token().catch(()=>null);if(!t){accMsg='Keine Verbindung.';return renderAcc()}
 const j=await authCall('user',body,'PUT',t);
 if(j){const m=j.user_metadata||{};if(m.name!==undefined)AU.name=m.name;if(m.av!==undefined)AU.av=m.av;keepAuth();accMsg=ok;if(accView==='reset')accView='in'}
 renderAcc();if(j&&body.password)$('#accp')&&($('#accp').value='');
 return j;
}

// lessons: 4 phrases per station
// Grammatik pro Thema: [Satz mit _, richtig, [falsch…], Deutsch, Erklärung]
const G=[
 [['Как _ зову́т?','тебя́',['ты','тебе́','твой'],'Wie heißt du?','Wörtlich „Wie nennt man dich?“ – Akkusativ von ты ist тебя́.'],
  ['_ зову́т А́нна.','Меня́',['Я','Мне','Мой'],'Ich heiße Anna.','Akkusativ von я ist меня́.'],
  ['Как у _ дела́?','вас',['вы','вам','ваш'],'Wie geht es Ihnen?','у + Genitiv: у вас = bei Ihnen.'],
  ['Э́то _ брат.','мой',['моя́','моё','мои́'],'Das ist mein Bruder.','брат ist männlich → мой.'],
  ['Э́то _ ма́ма.','моя́',['мой','моё','мои́'],'Das ist meine Mama.','ма́ма ist weiblich → моя́.'],
  ['Спаси́бо _ по́мощь!','за',['на','для','о'],'Danke für die Hilfe!','спаси́бо за + Akkusativ.'],
  ['Ты говори́шь _?','по-ру́сски',['ру́сский','ру́сского','ру́сскому'],'Sprichst du Russisch?','Sprache sprechen: по- + -ски (по-ру́сски, по-неме́цки).'],
  ['Рад тебя́ _!','ви́деть',['ви́жу','ви́дит','ви́дел'],'Freut mich, dich zu sehen!','Nach рад steht der Infinitiv.'],
  ['Э́то _ окно́.','моё',['мой','моя́','мои́'],'Das ist mein Fenster.','окно́ endet auf -о → sächlich → моё.']],
 [['Мо́жно _, пожа́луйста?','во́ду',['вода́','воды́','водо́й'],'Kann ich Wasser haben, bitte?','Akkusativ: -а wird zu -у.'],
  ['Чай без _.','са́хара',['са́хар','са́харом','са́хару'],'Tee ohne Zucker.','без + Genitiv.'],
  ['Ко́фе с _.','молоко́м',['молоко́','молока́','молоку́'],'Kaffee mit Milch.','с (mit) + Instrumental: -о → -ом.'],
  ['Я _ пи́ццу.','хочу́',['хо́чет','хо́чешь','хоти́м'],'Ich will Pizza.','я хочу́, ты хо́чешь, он хо́чет.'],
  ['Ты _ ко́фе?','бу́дешь',['бу́ду','бу́дет','бу́дем'],'Nimmst du einen Kaffee?','Beim Bestellen: Ты бу́дешь …? = Nimmst du …?'],
  ['Я люблю́ _.','ры́бу',['ры́ба','ры́бы','ры́бой'],'Ich mag Fisch.','люби́ть + Akkusativ: -а → -у.'],
  ['Две _ воды́, пожа́луйста.','буты́лки',['буты́лка','буты́лок','буты́лку'],'Zwei Flaschen Wasser, bitte.','Nach 2, 3, 4 steht der Genitiv Singular.'],
  ['Э́то о́чень _ суп.','вку́сный',['вку́сная','вку́сное','вку́сные'],'Das ist eine sehr gute Suppe.','суп ist männlich → -ый.']],
 [['Я живу́ _ Ве́не.','в',['на','из','к'],'Ich wohne in Wien.','в + Präpositiv = wo?'],
  ['Мы живём в _.','Москве́',['Москва́','Москву́','Москвы́'],'Wir wohnen in Moskau.','Präpositiv: -а → -е.'],
  ['Я е́ду _ метро́.','на',['в','с','по'],'Ich fahre mit der U-Bahn.','Verkehrsmittel: на + Präpositiv (на метро́, на авто́бусе).'],
  ['Мы е́дем на _.','авто́бусе',['авто́бус','авто́буса','авто́бусом'],'Wir fahren mit dem Bus.','на + Präpositiv: Endung -е.'],
  ['Я иду́ _ рабо́ту.','на',['в','из','к'],'Ich gehe zur Arbeit.','рабо́та geht mit на: на рабо́ту (wohin), на рабо́те (wo).'],
  ['Апте́ка _ угло́м.','за',['на','в','под'],'Die Apotheke ist um die Ecke.','за угло́м = um die Ecke (за + Instrumental).'],
  ['Как дое́хать _ це́нтра?','до',['в','на','к'],'Wie komme ich ins Zentrum?','до + Genitiv = bis zu.'],
  ['За́втра я _ в Ве́ну.','е́ду',['иду́','хожу́','е́зжу'],'Morgen fahre ich nach Wien.','е́хать = mit einem Fahrzeug, идти́ = zu Fuß.']],
 [['Я из _.','А́встрии',['А́встрия','А́встрию','А́встрией'],'Ich komme aus Österreich.','из + Genitiv: -ия → -ии.'],
  ['Мне _ Москва́.','нра́вится',['нра́вятся','нра́влюсь','нра́вишься'],'Mir gefällt Moskau.','Москва́ ist Einzahl → нра́вится.'],
  ['Мне нра́вятся _ фи́льмы.','ру́сские',['ру́сский','ру́сская','ру́сское'],'Mir gefallen russische Filme.','Mehrzahl → -ие.'],
  ['_ два́дцать лет.','Мне',['Я','Меня́','Мой'],'Ich bin zwanzig.','Alter mit Dativ: мне … лет.'],
  ['Ей два́дцать два _.','го́да',['год','лет','году́'],'Sie ist 22.','Nach 1: год, nach 2–4: го́да, ab 5: лет.'],
  ['Ты _ по-неме́цки?','говори́шь',['говорю́','говори́т','говори́м'],'Sprichst du Deutsch?','ты → Endung -ешь / -ишь.'],
  ['Мы _ в Кла́генфурте.','живём',['живу́','живёт','живу́т'],'Wir wohnen in Klagenfurt.','мы → Endung -ем / -ём.'],
  ['Я ду́маю _ тебе́.','о',['в','на','к'],'Ich denke an dich.','ду́мать о + Präpositiv.']],
 [['Дава́й _ в кино́!','пойдём',['пойду́','пойдёшь','пойдёт'],'Gehen wir ins Kino!','дава́й + wir-Form: дава́й пойдём.'],
  ['Не _!','пережива́й',['пережива́ю','пережива́ет','пережива́ть'],'Mach dir keine Sorgen!','Verneinter Imperativ: не + unvollendeter Imperativ.'],
  ['Вчера́ мы _ до утра́.','гуля́ли',['гуля́л','гуля́ла','гуля́ло'],'Gestern waren wir bis in die Früh unterwegs.','Vergangenheit Mehrzahl: -ли.'],
  ['Э́то так _!','кру́то',['круто́й','крута́я','круты́е'],'Das ist so cool!','Nach э́то так steht die Form auf -о.'],
  ['Пиши́ _ в WhatsApp!','мне',['меня́','мной','я'],'Schreib mir auf WhatsApp!','писа́ть кому́? → Dativ: мне.'],
  ['Дава́й встре́тимся _ суббо́ту.','в',['на','по','к'],'Treffen wir uns am Samstag.','Wochentage: в + Akkusativ (в суббо́ту).'],
  ['Я опа́здываю _ де́сять мину́т.','на',['в','за','че́рез'],'Ich bin zehn Minuten zu spät.','опа́здывать на + Zeitspanne.'],
  ['Уви́димся _ неде́лю!','че́рез',['на','за','в'],'Wir sehen uns in einer Woche!','че́рез = in (Zeit ab jetzt).'],
  ['Ну ты _!','даёшь',['даю́','даёт','дать'],'Na du bist mir eine!','Feste Wendung: Ну ты даёшь! = Krass / Na hör mal!']],
 [['_ хо́лодно.','Мне',['Я','Меня́','Мой'],'Mir ist kalt.','Zustände: Dativ + Form auf -о (мне хо́лодно).'],
  ['Ей _.','ску́чно',['ску́чный','ску́чная','скуча́ть'],'Ihr ist fad.','Zustand: Form auf -о.'],
  ['Он о́чень _.','уста́л',['уста́ла','уста́ло','уста́ли'],'Er ist sehr müde.','Vergangenheit, männlich: -л.'],
  ['Она́ о́чень _.','уста́ла',['уста́л','уста́ло','уста́ли'],'Sie ist sehr müde.','Vergangenheit, weiblich: -ла.'],
  ['Мы _ тебя́ ви́деть!','ра́ды',['рад','ра́да','ра́до'],'Wir freuen uns, dich zu sehen!','Mehrzahl: ра́ды.'],
  ['Я скуча́ю _ тебе́.','по',['о','к','на'],'Ich vermisse dich.','скуча́ть по + Dativ.'],
  ['Я бою́сь _.','соба́к',['соба́ки','соба́кам','соба́ками'],'Ich habe Angst vor Hunden.','боя́ться + Genitiv (Mehrzahl: соба́к).'],
  ['Я _ тебя́.','люблю́',['лю́бишь','лю́бит','лю́бим'],'Ich liebe dich.','я → Endung -ю: я люблю́.']],
 [["У меня́ нет _.", "бра́та", ["брат", "бра́ту", "бра́том"], "Ich habe keinen Bruder.", "нет + Genitiv: брат → бра́та."],
  ["_ два́дцать лет.", "Мне", ["Я", "Меня́", "Мой"], "Ich bin zwanzig.", "Alter: Dativ – мне, тебе́, ему́."],
  ["Ско́лько _ лет?", "тебе́", ["ты", "тебя́", "твой"], "Wie alt bist du?", "Dativ von ты: тебе́."],
  ["Мой брат _.", "жена́т", ["за́мужем", "жена́", "жени́лась"], "Mein Bruder ist verheiratet.", "Mann: жена́т, Frau: за́мужем."],
  ["Я живу́ с _.", "роди́телями", ["роди́тели", "роди́телей", "роди́телям"], "Ich wohne bei meinen Eltern.", "с + Instrumental, Mehrzahl auf -ями."],
  ["Э́то _ сестра́.", "моя́", ["мой", "моё", "мои́"], "Das ist meine Schwester.", "сестра́ ist weiblich → моя́."],
  ["У _ есть де́ти?", "тебя́", ["ты", "тебе́", "твой"], "Hast du Kinder?", "у + Genitiv: у тебя́."],
  ["Переда́й приве́т _!", "ма́ме", ["ма́ма", "ма́му", "ма́мы"], "Grüß deine Mama!", "переда́ть приве́т + Dativ: ма́ма → ма́ме."],
  ["Мы ча́сто звони́м _.", "ба́бушке", ["ба́бушка", "ба́бушку", "ба́бушки"], "Wir rufen oft die Oma an.", "звони́ть + Dativ."]],
 [["Мо́жно _ ка́ртой?", "заплати́ть", ["плачу́", "заплати́л", "пла́тит"], "Kann ich mit Karte zahlen?", "мо́жно + Infinitiv."],
  ["Я возьму́ _ ку́ртку.", "э́ту", ["э́та", "э́той", "э́ти"], "Ich nehme diese Jacke.", "Akkusativ weiblich: э́та → э́ту."],
  ["Мне ну́жен _.", "паке́т", ["паке́та", "паке́ту", "паке́том"], "Ich brauche ein Sackerl.", "ну́жен + Nominativ (паке́т ist männlich)."],
  ["Мне _ э́та ку́ртка.", "нужна́", ["ну́жен", "ну́жно", "нужны́"], "Ich brauche diese Jacke.", "ку́ртка ist weiblich → нужна́."],
  ["Ско́лько сто́ят э́ти _?", "джи́нсы", ["джинса́", "джинсов", "джинсам"], "Wie viel kostet diese Jeans?", "джи́нсы gibt es nur in der Mehrzahl."],
  ["У вас есть э́то в _ цве́те?", "дру́гом", ["друго́й", "друго́го", "другу́ю"], "Haben Sie das in einer anderen Farbe?", "в + Präpositiv: в дру́гом цве́те."],
  ["Я плачу́ _.", "нали́чными", ["нали́чные", "нали́чных", "нали́чным"], "Ich zahle bar.", "Instrumental: womit zahle ich?"],
  ["Где здесь _?", "ка́сса", ["ка́ссу", "ка́ссы", "ка́ссой"], "Wo ist hier die Kassa?", "Nach где steht der Nominativ."],
  ["Э́то сли́шком _ для меня́.", "до́рого", ["дорого́й", "дорога́я", "дороги́е"], "Das ist zu teuer für mich.", "Nach э́то steht das Adverb auf -о."]],
 [["У меня́ боли́т _.", "голова́", ["го́лову", "головы", "голово́й"], "Ich habe Kopfweh.", "Was wehtut, steht im Nominativ."],
  ["У меня́ боля́т _.", "зу́бы", ["зуб", "зубо́в", "зуба́м"], "Ich habe Zahnweh.", "Mehrzahl → боля́т."],
  ["_ пло́хо.", "Мне", ["Я", "Меня́", "Мой"], "Mir ist schlecht.", "Zustand: Dativ + Adverb."],
  ["Мне ну́жно к _.", "врачу́", ["врач", "врача́", "врачо́м"], "Ich muss zum Arzt.", "к + Dativ: врач → врачу́."],
  ["Принима́йте э́то три _ в день.", "ра́за", ["раз", "ра́зу", "ра́зом"], "Nehmen Sie das dreimal täglich.", "Nach два, три, четы́ре: Genitiv Einzahl."],
  ["У ребёнка _ температу́ра.", "высо́кая", ["высо́кий", "высо́кое", "высо́кие"], "Das Kind hat hohes Fieber.", "температу́ра ist weiblich → -ая."],
  ["Я иду́ в _.", "апте́ку", ["апте́ка", "апте́ке", "апте́ки"], "Ich gehe in die Apotheke.", "Wohin? в + Akkusativ: -а → -у."],
  ["Он _ в больни́це.", "лежи́т", ["лежа́ть", "лёг", "лежу́"], "Er liegt im Krankenhaus.", "он → Endung -ит."],
  ["Она́ _ вчера́.", "простуди́лась", ["простуди́лся", "простуди́лись", "простуди́ться"], "Sie hat sich gestern verkühlt.", "Vergangenheit weiblich: -лась."]],
 [["Я тебе́ _ ве́чером.", "позвоню́", ["позвони́шь", "позвони́т", "звоня́т"], "Ich ruf dich am Abend an.", "я → -ю: я позвоню́."],
  ["Позвони́ _!", "мне", ["я", "меня́", "мой"], "Ruf mich an!", "звони́ть + Dativ: мне."],
  ["Напиши́ _ сообще́ние.", "ему́", ["он", "его́", "им"], "Schreib ihm eine Nachricht.", "Wem? Dativ: ему́."],
  ["Скинь мне _.", "фо́тку", ["фо́тка", "фо́тки", "фо́ткой"], "Schick mir das Foto.", "Akkusativ: -а → -у."],
  ["Я не могу́ _ сейча́с.", "говори́ть", ["говорю́", "говори́т", "говори́ла"], "Ich kann jetzt nicht reden.", "мочь + Infinitiv."],
  ["У меня́ сел _.", "телефо́н", ["телефо́на", "телефо́ну", "телефо́ном"], "Mein Handy ist leer.", "телефо́н ist männlich → сел."],
  ["Тебя́ пло́хо _.", "слы́шно", ["слы́шу", "слы́шит", "слы́шный"], "Ich hör dich schlecht.", "Unpersönlich: слы́шно."],
  ["Я отпра́вил тебе́ _.", "голосово́е", ["голосова́я", "голосово́й", "голосовы́е"], "Ich hab dir eine Sprachnachricht geschickt.", "голосово́е (сообще́ние) ist sächlich."],
  ["Ты получи́л моё _?", "сообще́ние", ["сообще́ния", "сообще́нию", "сообще́нием"], "Hast du meine Nachricht bekommen?", "Akkusativ sächlich = Nominativ."]],
 [["Ты мне _.", "нра́вишься", ["нра́вится", "нра́влюсь", "нра́вятся"], "Ich mag dich.", "ты → -ишься: du gefällst mir."],
  ["Я соску́чился по _.", "тебе́", ["ты", "тебя́", "твой"], "Ich hab dich vermisst.", "по + Dativ: по тебе́."],
  ["Мне хорошо́ с _.", "тобо́й", ["ты", "тебя́", "тебе́"], "Mir geht’s gut mit dir.", "с + Instrumental: тобо́й."],
  ["У тебя́ _ глаза́.", "краси́вые", ["краси́вый", "краси́вая", "краси́вое"], "Du hast schöne Augen.", "глаза́ = Mehrzahl → -ые."],
  ["Ты сего́дня о́чень _.", "краси́вая", ["краси́вый", "краси́вое", "краси́вые"], "Du bist heute sehr schön.", "An eine Frau: -ая."],
  ["Пойдём в _ ве́чером?", "кино́", ["ки́на", "ки́ну", "кином"], "Gehen wir am Abend ins Kino?", "кино́ ändert sich nie."],
  ["Ты свобо́дна в _?", "суббо́ту", ["суббо́та", "суббо́те", "суббо́ты"], "Hast du am Samstag Zeit?", "Wochentag: в + Akkusativ."],
  ["Я ду́маю о _.", "тебе́", ["ты", "тебя́", "тобо́й"], "Ich denke an dich.", "о + Präpositiv: о тебе́."],
  ["Ты моё _.", "со́лнышко", ["со́лнышка", "со́лнышку", "со́лнышком"], "Du bist mein Sonnenschein.", "со́лнышко ist sächlich → моё."]],
 [["С _ рожде́ния!", "днём", ["день", "дня", "дню"], "Alles Gute zum Geburtstag!", "с + Instrumental: день → днём."],
  ["С Но́вым _!", "го́дом", ["год", "го́да", "году́"], "Ein gutes neues Jahr!", "с + Instrumental: -ом."],
  ["Жела́ю тебе́ _!", "сча́стья", ["сча́стье", "сча́стью", "сча́стьем"], "Ich wünsch dir Glück!", "жела́ть + Genitiv."],
  ["Жела́ю _ здоро́вья!", "тебе́", ["ты", "тебя́", "тобо́й"], "Ich wünsch dir Gesundheit!", "Wem? Dativ."],
  ["Дава́й вы́пьем за _!", "дру́жбу", ["дру́жба", "дру́жбы", "дру́жбой"], "Trinken wir auf die Freundschaft!", "за (auf) + Akkusativ."],
  ["Э́то пода́рок для _.", "тебя́", ["ты", "тебе́", "тобо́й"], "Das ist ein Geschenk für dich.", "для + Genitiv."],
  ["Мы пра́зднуем Но́вый год у _.", "друзе́й", ["друзья́", "друзья́м", "друзья́ми"], "Wir feiern Silvester bei Freunden.", "у + Genitiv Mehrzahl: друзе́й."],
  ["Спаси́бо за _!", "пода́рок", ["пода́рка", "пода́рку", "пода́рком"], "Danke für das Geschenk!", "за + Akkusativ (Sache = wie Nominativ)."],
  ["За _!", "нас", ["мы", "нам", "на́ми"], "Auf uns!", "за + Akkusativ: нас."]],
 [["Э́то _, брата́н.", "фиа́ско", ["фиа́ска", "фиа́ском", "фиа́ску"], "Das ist ein Fiasko, Bruder.", "фиа́ско ist ein Fremdwort auf -о: es ändert sich nie."],
  ["Ну, _!", "погоди́", ["погоди́ть", "погожу́", "погоди́л"], "Na warte!", "Imperativ: погоди́ = warte (du)."],
  ["Э́то по́лный _.", "кринж", ["кри́нжа", "кри́нжу", "кри́нжем"], "Das ist voll cringe.", "Nach э́то: Nominativ."],
  ["Я _ с э́того ви́део.", "ору́", ["орёт", "ору́т", "орёшь"], "Ich lach mich tot über dieses Video.", "я → -у: я ору́."],
  ["Дава́й, до _!", "свида́ния", ["свида́ние", "свида́нию", "свида́нием"], "Und tschüss!", "до + Genitiv."],
  ["Он мой _.", "краш", ["кра́ша", "кра́шу", "кра́шем"], "Er ist mein Schwarm.", "Nach мой: Nominativ."],
  ["Мы про́сто _.", "чи́лим", ["чи́лю", "чи́лишь", "чи́лит"], "Wir chillen einfach.", "мы → -им."],
  ["Не _!", "душни́", ["душни́ть", "душни́т", "душню́"], "Sei keine Spaßbremse!", "Verbot: не + Imperativ."],
  ["Всё, на _!", "связи́", ["связь", "свя́зью", "свя́зям"], "Also, wir hören uns!", "на + Präpositiv: связь → связи́ (Betonung auf dem Ende)."]]
];
U.forEach((u,i)=>u.g=G[i]);
const L=[];
U.forEach((u,ui)=>{const n=Math.ceil(u.p.length/4);for(let i=0;i<u.p.length;i+=4)L.push({id:ui+'-'+i/4,u,ui,items:u.p.slice(i,i+4),g:u.g.filter((x,j)=>j%n===i/4)})});
const open=()=>true; // all topics unlocked
const title=l=>l.title||l.items.slice(0,2).map(p=>p[0]).join(', '),titleDe=l=>l.title?'':l.items.slice(0,2).map(p=>p[2].split(' / ')[0]).join(', '); // lesson names in Russian, German as help
const streakNow=()=>{const y=new Date();y.setDate(y.getDate()-1);return S.last===ymd(new Date())||S.last===ymd(y)?S.streak:0};

// Matveys Notizen – Entwürfe, gern in eigenen Worten umschreiben
const M={
 'Приве́т':'So begrüße ich dich ab jetzt. Und du mich hoffentlich auch.',
 'Здра́вствуйте':'Bei älteren Leuten und Fremden immer das – „Приве́т“ wäre da zu locker.',
 'Норма́льно':'Wenn ein Russe „норма́льно“ sagt, geht’s ihm eigentlich gut. Wirklich.',
 'Вку́сно!':'Alles, was du für mich kochst.',
 'Дава́й на ты':'Mit Gleichaltrigen geht das schnell, bei Älteren wart, bis sie es anbieten.',
 'Блин!':'Das hörst du von mir sicher, wenn ich mir wo den Kopf anhau, und ебать noch häufiger.',
 'Да ла́дно!':'Mit großen Augen sagen – dann klingst du sofort wie eine Russin.',
 'Капе́ц':'Unter Freunden okay, vor Großeltern lieber nicht.',
 'Мне ску́чно':'Endlich ein russisches Wort für „fad“.'
};
const mnote=ru=>M[ru]?`<div class="mn"><span class="av">M</span><p><b>Matvey</b>${M[ru]}</p></div>`:'';
const chev='<svg class="chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
const stars=d=>`<span class="stars">${'★'.repeat(d)}${'☆'.repeat(3-d)}</span>`;

// ---- word cards on the home screen: 5 a day, tap to flip, then „kenne ich“ / „noch nicht“ ----
// S.known = „Kann ich schon“, S.learn = „Möchte ich lernen“ (they come back first), S.fc = today's deck (word keys)
let fcFlip=false;
function pickCards(n,skip=[]){
 const out=S.learn.filter(k=>!skip.includes(k)&&DK.has(k)).slice(0,3);
 for(const w of D){if(out.length>=n||w.r>3000)break;if(w.p==='x'||w.k.length<3||S.known.includes(w.k)||S.learn.includes(w.k)||skip.includes(w.k)||out.includes(w.k))continue;out.push(w.k)}
 return out;
}
function renderPod(){
 const pod=$('#pod'),h='<div class="podh"><span>Wörter des Tages</span>';
 if(!D||!D.length){if(D!==false)loadDict();pod.innerHTML=h+`</div><p class="empty">${D===false?'Wörterbuch nicht erreichbar.':'Lade …'}</p>`;return}
 const t=ymd(new Date());if(S.fc?.day!==t){S.fc={day:t,ids:pickCards(5),i:0,ok:0};save()}
 const c=S.fc,n=c.ids.length;
 if(c.i>=n){pod.innerHTML=h+`<small>${n} Karten</small></div><p class="pde">Geschafft! ${c.ok} von ${n} gewusst.</p><p class="note">Was du noch nicht kanntest, kommt in den nächsten Tagen wieder.</p><div class="fcb"><button class="yes" data-fcmore>Noch 5 Karten</button></div>`;return}
 const w=D[DK.get(c.ids[c.i])-1];if(!w){c.i++;save();return renderPod()}
 pod.innerHTML=h+`<small>${c.i+1} von ${n}</small></div>
  <button class="fc${fcFlip?' flip':''}" data-fcflip aria-label="Karte umdrehen"><div class="fci">
   <div class="fcf"><div class="pru">${esc(w.acc)}</div><small>${fcFlip?'':'Tippen zum Umdrehen'}</small></div>
   <div class="fcf back"><div class="pde">${esc(w.de)}</div><small>${esc(w.acc)}${w.p==='x'?'':' · '+POSL[w.p]}</small></div></div></button>
  ${fcFlip?`<div class="fcb"><button class="no" data-fck="0">Noch nicht</button><button class="spk" data-s="${esc(w.bare)}" aria-label="Anhören">${I.spk}</button><button class="yes" data-fck="1">Kenne ich</button></div>`
   :`<div class="fcd">${c.ids.map((x,i)=>`<i class="${i<c.i?'on':''}"></i>`).join('')}</div>`}`;
}
// ---- spaced repetition: words from all lists come back after 1, 3, 7, 16, 35, 80 days; at most 20 a day (10 new) ----
const SRI=[1,3,7,16,35,80],dayN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
let rvFlip=false,rvOpen=false;
function rvPool(){ // all words from the lists and the mistakes
 const ks=new Set([...S.saved,...S.known,...S.learn,...S.rnd]);
 for(const f in S.errw)for(const r of S.errw[f].r||[]){const w=D[r-1];if(w)ks.add(w.k)}
 return [...ks].filter(k=>DK.has(k));
}
function rvQueue(){
 const t=dayN(),pool=rvPool(),due=pool.filter(k=>S.srs[k]&&S.srs[k][0]<=t).sort((a,b)=>S.srs[a][0]-S.srs[b][0]),neu=pool.filter(k=>!S.srs[k]);
 return due.concat(neu.slice(0,10)).slice(0,20);
}
function renderRev(){
 const el=$('#rev');if(!el)return;
 if(!D||!D.length){el.hidden=true;return}
 const t=dayN();if(S.rv?.day!==t){S.rv={day:t,ids:rvQueue(),i:0,ok:0};save()}
 const c=S.rv,n=c.ids.length,left=n-c.i;
 const b=document.querySelector('.tabbar [data-tab=learn]');if(b){let x=b.querySelector('.tbadge');if(!x){x=document.createElement('i');x.className='tbadge';b.append(x)}x.textContent=left>0?left:'';}
 if(!n){el.hidden=true;return}
 el.hidden=false;const h=`<div class="podh"><span>🔁 Wiederholen</span>`;
 if(c.i>=n){const tom=rvPool().filter(k=>S.srs[k]&&S.srs[k][0]<=t+1).length;
  el.innerHTML=h+`<small>${n} Wörter</small></div><p class="pde">Für heute fertig ✓ ${c.ok} von ${n} gewusst.</p><p class="note">Morgen fällig: ${tom}. Gewusste Wörter kommen immer seltener, vergessene schon morgen wieder.</p>`;return}
 if(!rvOpen){el.innerHTML=h+`<small>Heute fällig</small></div><p class="pde" style="margin:6px 0 2px">${left} ${left===1?'Wort':'Wörter'} zu wiederholen</p><p class="note">Aus deinen Listen und Fehlern – im richtigen Abstand, damit sie hängen bleiben.</p><div class="fcb"><button class="yes" data-rvgo style="font-size:16px">Wiederholen</button></div>`;return}
 const w=D[DK.get(c.ids[c.i])-1];if(!w){c.i++;save();return renderRev()}
 const rev=c.i%3===2,front=rev?`<div class="pde">${esc(w.de)}</div><small>${rvFlip?'':'Wie heißt das auf Russisch? Tippen zum Umdrehen'}</small>`:`<div class="pru">${esc(w.acc)}</div><small>${rvFlip?'':'Tippen zum Umdrehen'}</small>`,
  back=rev?`<div class="pru">${esc(w.acc)}</div><small>${esc(w.de)}</small>`:`<div class="pde">${esc(w.de)}</div><small>${esc(w.acc)}${w.p==='x'?'':' · '+POSL[w.p]}</small>`;
 el.innerHTML=h+`<small>${c.i+1} von ${n}</small></div>
  <button class="fc${rvFlip?' flip':''}" data-rvflip aria-label="Karte umdrehen"><div class="fci"><div class="fcf">${front}</div><div class="fcf back">${back}</div></div></button>
  ${rvFlip?`<div class="fcb"><button class="no" data-rvk="0" style="font-size:16px">Weiß nicht</button><button class="spk" data-s="${esc(w.bare)}" aria-label="Anhören">${I.spk}</button><button class="yes" data-rvk="1" style="font-size:16px">Wusste ich</button></div>`
   :`<div class="fcd">${c.ids.map((x,i)=>`<i class="${i<c.i?'on':''}"></i>`).join('')}</div>`}`;
}
function rvClick(e){
 if(e.target.closest('[data-rvgo]')){rvOpen=true;renderRev();return true}
 if(e.target.closest('[data-rvflip]')){rvFlip=!rvFlip;const c=S.rv,w=D[DK.get(c.ids[c.i])-1];if(rvFlip&&w)say(w.bare,.65);renderRev();return true}
 const k=e.target.closest('[data-rvk]');
 if(k){const c=S.rv,key=c.ids[c.i],yes=k.dataset.rvk==="1",st=S.srs[key]?.[1]??0,ns=yes?Math.min(st+1,SRI.length-1):0;
  S.srs[key]=[dayN()+(yes?SRI[ns]:1),yes?ns:0];if(yes)c.ok++;c.i++;rvFlip=false;save();renderRev();return true}
}
function cardClick(e){
 if(rvClick(e))return true;
 if(e.target.closest('[data-fcflip]')){fcFlip=!fcFlip;if(fcFlip){const w=D[DK.get(S.fc.ids[S.fc.i])-1];if(w)say(w.bare,.65)}renderPod();return true}
 const k=e.target.closest('[data-fck]');
 if(k){const key=S.fc.ids[S.fc.i],yes=k.dataset.fck==='1';
  putWord(key,yes?'known':'learn',true);if(yes)S.fc.ok++; // → „Kann ich schon“ (+ Allgemein) / „Möchte ich lernen“
  S.fc.i++;fcFlip=false;save();renderPod();return true}
 if(e.target.closest('[data-fcmore]')){S.fc.ids.push(...pickCards(5,S.fc.ids));save();renderPod();return true}
}
let selAv='',pendPic=''; // avatar picked in the dialog, not saved yet ('pic' = own photo)
let accLast='';
const SUP=`<p class="src sup">🐞 Fehler gefunden oder eine Idee? Schreib an <a href="mailto:chuma.gang2005@gmail.com?subject=Russisch%20ok">chuma.gang2005@gmail.com</a></p><p class="src"><button class="lnk" data-acc="dsgvo">Datenschutz</button></p>`;
// ---- Datenschutzerklärung (im Konto-Fenster über „Datenschutz“ erreichbar). Platzhalter .pl bitte ausfüllen. ----
const DSGVO=`<h2>Datenschutzerklärung</h2><p class="note">Stand: Dezember 2026</p>
<h3>1. Verantwortlicher</h3><p>Verantwortlich für die Datenverarbeitung auf „Russisch ok“ (russisch-ok.pages.dev):<br><span class="pl">[DEIN NAME]</span>, <span class="pl">[DEINE ADRESSE]</span>, E-Mail <span class="pl">[DEINE E-MAIL]</span>.</p>
<h3>2. Welche Daten wir verarbeiten</h3><p><b>Ohne Konto:</b> Dein Lernfortschritt und deine Einstellungen werden nur lokal in deinem Browser gespeichert (localStorage), nicht an uns übertragen.</p>
<p><b>Mit Konto:</b> E-Mail-Adresse, dein Name/Spitzname, optional ein Profilbild, dein Lernfortschritt sowie – wenn du die Chat-Funktion nutzt – deine Nachrichten und dein 6-stelliger Freundescode. Chat-Nachrichten sind <b>Ende-zu-Ende-verschlüsselt</b>: Sie werden in deinem Browser mit deinem Chat-Passwort verschlüsselt, das unseren Server nie erreicht. Wir können den Inhalt deiner Nachrichten nicht lesen.</p>
<h3>3. Zwecke und Rechtsgrundlagen</h3><p>Bereitstellung des Kontos, Speichern des Fortschritts und der Chat-Funktion: Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO). Sicherer Betrieb und Schutz vor Missbrauch (z. B. Begrenzung von Freundschaftsanfragen): berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO).</p>
<h3>4. Empfänger / Auftragsverarbeiter</h3><p>Zum Betrieb nutzen wir Dienstleister, die Daten in unserem Auftrag verarbeiten:</p>
<p>• <b>Supabase</b> (Konten, Datenbank) – Serverstandort <span class="pl">[REGION PRÜFEN, z. B. EU/Frankfurt]</span>.<br>• <b>Cloudflare</b> (Auslieferung der Website und KI-Funktion).</p>
<h3>5. KI-Funktionen und Übertragung in die USA</h3><p>Wenn du eine KI-Funktion nutzt (Übersetzung einer Nachricht, Worterklärung, Texte, Foto-Scan, Rollenspiel-Chat), wird der dafür nötige Text bzw. das Foto an <b>Google</b> (Gemini API, Google LLC, USA) übertragen und dort verarbeitet. Das betrifft auch den entschlüsselten Text einer Nachricht, wenn du dafür „Übersetzen lassen“ antippst. Dies ist eine Übermittlung in ein Drittland (USA). Nutze diese Funktionen nicht für vertrauliche Inhalte.</p>
<h3>6. Speicherdauer und Löschung</h3><p>Chat-Nachrichten werden automatisch nach 3 Tagen gelöscht. Dein Konto und dein Fortschritt bleiben gespeichert, bis du sie löschst. Im Konto-Fenster kannst du jederzeit alle deine Daten als JSON herunterladen (Datenübertragbarkeit) oder dein Konto endgültig löschen – dabei werden Profil, Freundschaften und Nachrichten entfernt.</p>
<h3>7. Deine Rechte</h3><p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Wende dich dafür an den Verantwortlichen (siehe 1.). Du hast außerdem das Recht auf Beschwerde bei einer Aufsichtsbehörde, in Österreich der <a href="https://www.dsb.gv.at" target="_blank" rel="noopener">Datenschutzbehörde</a>.</p>
<h3>8. Keine Tracking- oder Analysedienste</h3><p>Diese Website verwendet keine Werbe-Cookies und keine Analyse- oder Tracking-Dienste. Lokale Speicherung (localStorage) dient nur der Anmeldung, dem Fortschritt und deinen Einstellungen.</p>
<h3>9. Minderjährige</h3><p>Wenn du unter 16 Jahre alt bist, nutze die Anmeldung und die Chat-Funktion bitte nur mit Zustimmung eines Erziehungsberechtigten.</p>
<h3>10. Sicherheit</h3><p>Die Übertragung erfolgt verschlüsselt (HTTPS). Passwörter werden bei unserem Dienstleister nur als Hash gespeichert, nie im Klartext. Chat-Nachrichten sind zusätzlich Ende-zu-Ende-verschlüsselt (siehe 2.).</p>`;
const openDsgvo=()=>{const d=$('#dsd');$('#dsg').innerHTML=DSGVO;d.showModal()};
$('#dsd').addEventListener('click',e=>{if(e.target===$('#dsd')||e.target.closest('[data-dsx]'))$('#dsd').close()}); // support address, also under the topics on „Lernen“
function renderAcc(){ // keeps what was typed across re-renders (the password only within the same view)
 const typed=['#accn','#acce','#accp'].map(id=>$(id)?.value),view=AU?accView==='reset'?'reset':'acc':accView,same=view===accLast;accLast=view;
 renderAcc0();renderMsg();
 ['#accn','#acce','#accp'].forEach((id,i)=>{const el=$(id);if(el&&typed[i]!=null&&(same||i===1))el.value=typed[i]});
}
const kbSet=()=>`<hr><label>Tastatur beim Schreiben</label><div class="seg"><button data-kb="site" class="${KBM==='site'?'on':''}">Russisch hier im Bild</button><button data-kb="own" class="${KBM==='own'?'on':''}">Meine eigene</button></div><p class="note">${KBM==='own'?'Du schreibst mit der Tastatur deines Geräts – dafür muss dort Russisch als Sprache hinzugefügt sein.':'Eine russische Tastatur erscheint direkt in der Übung.'} Gilt nur für dieses Gerät.</p>`;
function renderAcc0(){
 const pb=$('#acc');pb?.classList.toggle('on',!!AU);pb?.classList.toggle('hasav',!!(AU&&(S.pic||AU.av)));pb?.classList.toggle('haspic',!!(AU&&S.pic));if(pb)pb.querySelector('.uav').innerHTML=AU?S.pic?`<img src="${S.pic}" alt="">`:esc(AU.av||''):'';
 const b=$('#accb');if(!b)return;
 const t=lastSync?new Date(lastSync).toLocaleTimeString('de-AT',{hour:'2-digit',minute:'2-digit'}):'';
 const msg=accMsg?`<p class="note">${esc(accMsg)}</p>`:'',dis=accBusy?' disabled':'';
 const pw=(id,ph,ac)=>`<input id="${id}" type="password" autocomplete="${ac}" placeholder="${ph}" minlength="6" aria-label="${ph}">`;
 const em=`<input id="acce" type="email" inputmode="email" autocomplete="email" placeholder="deine@email.at" aria-label="E-Mail-Adresse">`;
 if(AU&&accView==='reset'){b.innerHTML=`<h2>Neues Passwort</h2><p class="note">Du bist angemeldet. Leg jetzt ein neues Passwort fest.</p>${pw('accp','Neues Passwort (mind. 6 Zeichen)','new-password')}${msg}
  <div class="btns"><button data-acc="close">Später</button><button class="main" data-acc="setpw"${dis}>Speichern</button></div>`;return}
 if(AU){const pic=pendPic||S.pic;b.innerHTML=`<h2>${S.pic?`<span class="upic"><img src="${S.pic}" alt=""></span>`:AU.av?AU.av+' ':''}${esc(AU.name||'Konto')}</h2><p class="note">${esc(AU.email||'')}</p>
  <p class="note">${accMsg?esc(accMsg):t?`Fortschritt synchronisiert um ${t}.`:'Wird synchronisiert …'}</p>
  <hr><label for="accn">Name</label><input id="accn" type="text" autocomplete="nickname" maxlength="30" value="${esc(AU.name||'')}" placeholder="Wie sollen wir dich nennen?">
  <label>Bild – eigenes Foto oder ein Emoji</label><div class="avs"><label class="up" title="Eigenes Foto" aria-label="Eigenes Foto wählen">📷<input type="file" id="accf" accept="image/*" hidden></label>${pic?`<button data-av="pic" class="upic${selAv==='pic'?' on':''}" aria-label="Eigenes Foto"><img src="${pic}" alt=""></button>`:''}<input id="accemo" type="text" maxlength="16" autocomplete="off" placeholder="🙂" value="${selAv&&selAv!=='pic'?selAv:''}" aria-label="Beliebiges Emoji" class="${selAv&&selAv!=='pic'?'on':''}"></div>
  <p class="note">📷 für ein Foto, oder tipp ins Feld ein beliebiges Emoji von deiner Tastatur.</p>
  <div class="btns"><button class="main" data-acc="prof"${dis}>Profil speichern</button></div>
  ${kbSet()}
  <hr><label for="accp">Passwort ändern</label>${pw('accp','Neues Passwort (mind. 6 Zeichen)','new-password')}
  <div class="btns"><button data-acc="setpw"${dis}>Passwort ändern</button></div>
  <hr><div class="btns"><button data-acc="sync">Jetzt abgleichen</button><button data-acc="out">Abmelden</button></div>
  <hr><label>Meine Daten</label><div class="btns"><button data-acc="export"${dis}>Daten als JSON herunterladen</button></div><div class="btns"><button class="danger" data-acc="del"${dis}>Konto endgültig löschen</button></div>
  <div class="btns"><button data-acc="close">Schließen</button></div>${SUP}`;return}
 const tabs=`<div class="tabs"><button data-acc="v-in" class="${accView==='in'?'on':''}">Anmelden</button><button data-acc="v-up" class="${accView==='up'?'on':''}">Registrieren</button></div>`;
 const intro=`<p class="note">Mit Konto ist dein Fortschritt auf allen Geräten gleich. Ohne Konto bleibt alles nur auf diesem Gerät.</p>`;
 b.innerHTML=accView==='up'?`${tabs}${intro}<label for="accn">Name</label><input id="accn" type="text" autocomplete="nickname" maxlength="30" placeholder="z. B. Agnes">
  <label for="acce">E-Mail</label>${em}<label for="accp">Passwort</label>${pw('accp','Mindestens 6 Zeichen','new-password')}${msg}
  <div class="btns"><button data-acc="close">Schließen</button><button class="main" data-acc="up"${dis}>Registrieren</button></div>${kbSet()}${SUP}`
 :accView==='forgot'?`<h2>Passwort vergessen</h2><p class="note">Gib deine E-Mail ein – du bekommst einen Link, mit dem du ein neues Passwort festlegst.</p>${em}${msg}
  <div class="btns"><button data-acc="v-in">Zurück</button><button class="main" data-acc="forgot"${dis}>Link schicken</button></div>`
 :`${tabs}${intro}<label for="acce">E-Mail</label>${em}<label for="accp">Passwort</label>${pw('accp','Passwort','current-password')}
  <button class="lnk" data-acc="v-forgot">Passwort vergessen?</button>${msg}
  <div class="btns"><button data-acc="close">Schließen</button><button class="main" data-acc="in"${dis}>Anmelden</button></div>${kbSet()}${SUP}`;
}
// showModal focuses the first field, which pops up the phone keyboard: only open it when a field is tapped
let accOv='';
const openAcc=()=>{selAv=S.pic?'pic':AU?.av||'';pendPic='';renderAcc();$('#accd').showModal();document.activeElement?.blur();
 accOv=document.body.style.overflow;document.body.style.overflow='hidden';document.documentElement.style.overflow='hidden'}; // only the dialog scrolls
$('#accd').addEventListener('close',()=>{document.body.style.overflow=accOv;document.documentElement.style.overflow=''});
$('#acc').onclick=openAcc;
const firstEmoji=v=>{const g=[...(Intl.Segmenter?new Intl.Segmenter().segment(v):[...v].map(x=>({segment:x})))].map(x=>x.segment).find(x=>/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(x));return g||''};
$('#accd').addEventListener('input',e=>{if(e.target.id!=='accemo')return;const ei=e.target,g=firstEmoji(ei.value);ei.value=g;ei.classList.toggle('on',!!g);
 if(g){selAv=g;document.querySelectorAll('#accd .avs button').forEach(x=>x.classList.remove('on'))}else if(selAv!=='pic')selAv=''});
$('#accd').onchange=async e=>{if(e.target.id!=='accf')return;const f=e.target.files[0];if(!f)return;
 try{const im=await createImageBitmap(f),n=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=128;
  c.getContext('2d').drawImage(im,(im.width-n)/2,(im.height-n)/2,n,n,0,0,128,128);pendPic=c.toDataURL('image/jpeg',.82);selAv='pic';accMsg=''}
 catch(err){accMsg='Dieses Bild kann ich nicht öffnen – probier ein JPG oder PNG.'}
 renderAcc()};
$('#accd').onclick=e=>{
 if(e.target===$('#accd'))return $('#accd').close(); // tap outside
 const kb=e.target.closest('[data-kb]');if(kb){setKBM(kb.dataset.kb);return renderAcc()}
 const av=e.target.closest('[data-av]');if(av){selAv=av.dataset.av;document.querySelectorAll('#accd .avs button').forEach(x=>x.classList.toggle('on',x===av));const ei=$('#accemo');if(ei){ei.value='';ei.classList.remove('on')}return}
 const a=e.target.closest('[data-acc]')?.dataset.acc;if(!a||accBusy)return;
 const v=id=>$(id)?.value.trim()||'',bad=m=>{accMsg=m;renderAcc()};
 if(a==='close'){accMsg='';$('#accd').close()}
 if(a==='dsgvo')return openDsgvo();
 if(a.startsWith('v-')){accView=a.slice(2);accMsg='';renderAcc()}
 if(a==='in'||a==='up'||a==='forgot'){const m=v('#acce'),p=$('#accp')?.value||'';
  if(!/^\S+@\S+\.\S+$/.test(m))return bad('Bitte eine gültige E-Mail-Adresse eingeben.');
  if(a==='forgot')return forgot(m);
  if(p.length<6)return bad('Das Passwort braucht mindestens 6 Zeichen.');
  a==='in'?signIn(m,p):signUp(v('#accn'),m,p)}
 if(a==='prof'){const pic=selAv==='pic'?pendPic||S.pic:'';if(pic!==(S.pic||'')){S.pic=pic;save()} // photo travels with the progress row, not in the login token
  updUser({data:{name:v('#accn'),av:selAv==='pic'?AU.av||'':selAv}},'').then(j=>j&&$('#accd').close())}
 if(a==='setpw'){const p=$('#accp')?.value||'';if(p.length<6)return bad('Das Passwort braucht mindestens 6 Zeichen.');updUser({password:p},'Passwort geändert.')}
 if(a==='out'){e2Set(null);e2Has=false;e2Reset=false;RTW?.close();FR=[];MS=[];DEC={};AU=null;syncReady=false;dirty=false;keepAuth();accView='in';accMsg='Abgemeldet. Deine Daten bleiben auf diesem Gerät.';renderAcc()}
 if(a==='sync'){accMsg='';dirty?push():pull(false)}
 if(a==='export')accExport();
 if(a==='del')accDelete();
};
// ---- my data (DSGVO): everything the account holds as one JSON file; deleting removes it on the server (tools/chat2.sql: delete_me) ----
async function accExport(){
 accBusy=true;renderAcc();
 try{const p=(await api('profiles?select=code,name,pub'))[0]||{};msAt=0;await msLoad(true);
  const nm=id=>id===AU.uid?'ich':msNameOf(id),data={exportiert:new Date().toISOString(),
   konto:{email:AU.email,name:AU.name||'',freundescode:frCode(p.code),oeffentlicher_schluessel:p.pub||null},
   freunde:FR.map(f=>({name:f.name,status:{pending:f.mine?'Anfrage gesendet':'Anfrage erhalten',accepted:'befreundet',blocked:'blockiert'}[f.status]})),
   nachrichten:MS.map(m=>({von:nm(m.from_id),an:nm(m.to_id),zeit:m.created_at,text:m.body,uebersetzung:m.de||null,gelesen:m.read_at})),
   fortschritt:S};
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='russisch-ok-daten.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);accMsg='Daten heruntergeladen.'}
 catch(e){accMsg='Export hat nicht geklappt'+syncErr(e)+'.'}
 accBusy=false;renderAcc();
}
async function accDelete(){
 if(prompt(`Konto ${AU.email} endgültig löschen? Fortschritt (auch auf diesem Gerät), Freunde und Nachrichten sind dann weg – das lässt sich nicht rückgängig machen.\n\nZum Bestätigen LÖSCHEN eintippen:`)?.trim().toUpperCase()!=='LÖSCHEN')return;
 accBusy=true;renderAcc();
 try{await api('rpc/delete_me',{method:'POST',body:'{}'});await e2Set(null);RTW?.close();
  for(const k of ['poyekhali','poyekhali-auth','poyekhali-msdraft','poyekhali-keys'])localStorage.removeItem(k);location.reload()}
 catch(e){accBusy=false;accMsg='Löschen hat nicht geklappt'+syncErr(e)+' – bitte nochmal.';renderAcc()}
}
// ---- achievements („Erfolge“): checked after every save, each pays coins once ----
const gDone=()=>Object.keys(S.done).filter(k=>k.startsWith('g-')).length,lDone=()=>L.filter(l=>S.done[l.id]).length,wc=()=>S.world,cnt=k=>S.cnt[k]||0;
const ACH=[
 ['l1','🐣','Erster Schritt','Schließe deine erste Lektion ab',()=>lDone()>=1,10],
 ['l10','📗','Fleißig','Schließe 10 Lektionen ab',()=>lDone()>=10,25],
 ['l30','📚','Bücherwurm','Schließe 30 Lektionen ab',()=>lDone()>=30,50],
 ['s3','🔥','Dranbleiben','Lerne 3 Tage hintereinander',()=>streakNow()>=3,15],
 ['s7','🔥','Eine Woche','Lerne 7 Tage hintereinander',()=>streakNow()>=7,30],
 ['s30','🌋','Unaufhaltsam','Lerne 30 Tage hintereinander',()=>streakNow()>=30,100],
 ['x100','⭐','100 XP','Sammle 100 XP',()=>S.xp>=100,10],
 ['x1k','🌟','1000 XP','Sammle 1000 XP',()=>S.xp>=1000,40],
 ['k10','🧠','Kenne ich!','10 Wörter in „Kann ich schon“',()=>S.known.length>=10,10],
 ['k100','🎓','Wortschatz','100 Wörter in „Kann ich schon“',()=>S.known.length>=100,40],
 ['k500','🏛️','Lexikon','500 Wörter in „Kann ich schon“',()=>S.known.length>=500,100],
 ['rv10','🔁','Sitzt fest','10 Wörter mindestens dreimal richtig wiederholt',()=>Object.values(S.srs||{}).filter(x=>x[1]>=3).length>=10,30],
 ['g1','📐','Grammatik-Start','Schließe ein Grammatik-Thema ab',()=>gDone()>=1,10],
 ['g10','🧩','Regelkenner','Schließe 10 Grammatik-Themen ab',()=>gDone()>=10,40],
 ['ef','🩹','Aus Fehlern lernen','Übe deine Fehler einmal durch',()=>cnt('ef')>=1,15],
 ['w1','🎭','Bühne frei','Spiel deine erste Szene in der Welt',()=>Object.keys(wc().sc).length>=1,10],
 ['w5','🎬','Schauspielerin','Spiel Szenen an 5 Orten',()=>Object.keys(wc().sc).length>=5,30],
 ['o4','🗺️','Entdeckerin','Schalte 4 Orte frei',()=>wc().open.length>=4,20],
 ['oA','🏙️','Ganz Russland','Schalte alle Orte frei',()=>WP&&wc().open.length>=WP.length,100],
 ['m10','🌧️','Wortregen','Fang 10 Wörter in einem Minispiel',()=>Object.values(wc().best).some(b=>b>=10),15],
 ['m20','⛈️','Wolkenbruch','Fang 20 Wörter in einem Minispiel',()=>Object.values(wc().best).some(b=>b>=20),30],
 ['ch','💬','Plaudertasche','Schreib 20 Nachrichten in Gesprächen',()=>cnt('msg')>=20,20],
 ['rl','🎰','Glückspilz','Gewinne beim Roulette',()=>cnt('rl')>=1,10],
 ['c200','🐷','Sparschwein','Hab 200 Münzen auf einmal',()=>wc().c>=200,20],
 ['d7','🎁','Treue Henne','Hol dir den Tagesbonus 7 Tage hintereinander',()=>(wc().bn||0)>=7,30],
 ['sh1','🧢','Schick!','Kauf deiner Henne das erste Kleidungsstück',()=>(wc().own||[]).length>=1,10],
 ['q1','📜','Auftrag erledigt','Erledige deinen ersten Auftrag',()=>(wc().qd||[]).length>=1,20],
];
let achOpen=false;
window.achCheck=()=>{
 const neu=ACH.filter(a=>!S.ach.includes(a[0])&&a[4]());if(!neu.length)return;
 for(const a of neu){S.ach.push(a[0]);S.world.c+=a[5]}
 save();toast(neu.length===1?`🏆 Erfolg: ${neu[0][1]} ${neu[0][2]} · +${neu[0][5]} Münzen`:`🏆 ${neu.length} Erfolge freigeschaltet · +${neu.reduce((s,a)=>s+a[5],0)} Münzen`);
 renderAch();if($('#wcoins'))$('#wcoins').innerHTML=COIN+' '+S.world.c;
};
function toast(t){const e=$('#toast'),dl=[$('#msgd'),$('#accd')].find(d=>d.open);(dl||document.body).appendChild(e);e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),3500)}
let wkOpen=false;
function renderWeek(){
 const now=new Date(),mon=new Date(now);mon.setDate(now.getDate()-((now.getDay()+6)%7));
 const day=(o)=>{const d=new Date(mon);d.setDate(mon.getDate()+o);return d},row=d=>S.st?.[ymd(d)]||[0,0,0,0];
 const wk=[0,1,2,3,4,5,6].map(i=>({d:day(i),r:row(day(i))})),prev=[-7,-6,-5,-4,-3,-2,-1].map(i=>row(day(i)));
 const sum=(a,i)=>a.reduce((s,r)=>s+(r.r||r)[i],0),min=Math.round(sum(wk,0)/60),xp=sum(wk,3),pxp=prev.slice(0,(now.getDay()+6)%7+1).reduce((s,r)=>s+r[3],0);
 const max=Math.max(10,...wk.map(x=>x.r[3])),today=ymd(now);
 const cmp=pxp?Math.round((xp-pxp)/pxp*100):null;
 $('#wk').innerHTML=`<button class="achh" data-wk><b>📊 Diese Woche</b><span>${min} Min. · ${xp} XP</span></button>`+(wkOpen?`<div class="wkb">
  <div class="wkbars">${wk.map(({d,r})=>`<div class="wkc${ymd(d)===today?' on':''}${d>now?' fut':''}"><i style="height:${Math.round(r[3]/max*100)}%"></i><small>${['Mo','Di','Mi','Do','Fr','Sa','So'][(d.getDay()+6)%7]}</small></div>`).join('')}</div>
  <div class="wknums"><div><b>${min}</b><small>Minuten</small></div><div><b>${sum(wk,1)}</b><small>neue Wörter</small></div><div><b>${sum(wk,2)}</b><small>Lektionen</small></div></div>
  <p class="hint" style="text-align:center;margin:6px 0 0">${cmp===null?'Balken = XP pro Tag. Nächste Woche siehst du hier den Vergleich.':cmp>=0?`📈 +${cmp} % XP gegenüber denselben Tagen der Vorwoche`:`📉 ${cmp} % XP gegenüber denselben Tagen der Vorwoche`}</p></div>`:'');
}
$('#wk').onclick=e=>{if(e.target.closest('[data-wk]')){wkOpen=!wkOpen;renderWeek()}};
// ---- messages between friends (Supabase, see tools/messages.sql and tools/friends.sql): friends are added by a 6-character code, never by e-mail ----
// FR = my friends and requests from rpc my_friends: [{id, name, status: pending|accepted|blocked, mine: I asked / I blocked}]
let FR=[],MYCODE='',msNoted=false,DEC={}; // DEC: decrypted messages by id
const msC=()=>FR.filter(f=>f.status==='accepted').map(f=>({e:f.id,n:f.name||'?'})); // e = the friend's account id
const frCode=c=>c?c.slice(0,3)+'-'+c.slice(3):'';
async function frLoad(){try{FR=await api('rpc/my_friends')||[];const p=(await api('profiles?select=code,wkey'))[0]||{};MYCODE=p.code||MYCODE;try{const w=p.wkey&&JSON.parse(p.wkey);e2Has=!!(w&&w.v===2)}catch(e){}}catch(e){if(e===404)msErr='In Supabase fehlt noch tools/friends.sql.'}}
async function frDo(fn,body,ok){try{await api('rpc/'+fn,{method:'POST',body:JSON.stringify(body)});if(ok)toast(ok)}catch(e){toast(e===400?'Zu viele Versuche – bitte eine Minute warten.':'Das hat nicht geklappt.')}await frLoad();el0();renderMsg()}
const el0=()=>{const el=$('#msg');if(el)el.dataset.chat=''}; // forces a full re-render
// ---- end-to-end encryption (tools/chat2.sql): an ECDH P-256 key per account; every friend pair shares one AES-GCM key ----
// The private key never leaves the browser in plain form: the account keeps it encrypted with the login password (PBKDF2), so the
// same key opens the chats on every device after typing the password once. The database only ever sees ciphertext.
const CS=crypto.subtle,te=t=>new TextEncoder().encode(t),b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const EC={name:'ECDH',namedCurve:'P-256'};
let EK=null,EPUB='',EKEYS={}; // my private key, my public key (base64), pair keys by friend's public key
const idb=(mode,f)=>new Promise((ok,no)=>{const r=indexedDB.open('poyekhali-e2e',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onerror=()=>no(r.error);
 r.onsuccess=()=>{const t=r.result.transaction('k',mode),q=f(t.objectStore('k'));t.oncomplete=()=>{r.result.close();ok(q?.result)};t.onerror=()=>no(t.error)}});
const e2Set=(priv,pub)=>{EK=priv;EPUB=pub;EKEYS={};return idb('readwrite',s=>priv?s.put({uid:AU.uid,priv,pub},'me'):s.delete('me')).catch(()=>{})};
const e2Ready=(async()=>{try{const k=await idb('readonly',s=>s.get('me'));if(k&&AU&&k.uid===AU.uid){EK=k.priv;EPUB=k.pub}}catch(e){}})();
const kek=async(pw,salt)=>CS.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},await CS.importKey('raw',te(pw),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
// the private key is wrapped with the CHAT password (PBKDF2), which never reaches the server; wkey {v:2} marks this format
async function e2Wrap(pw){const s=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 return JSON.stringify({v:2,s:b64(s),iv:b64(iv),k:b64(await CS.encrypt({name:'AES-GCM',iv},await kek(pw,s),await CS.exportKey('pkcs8',EK)))})}
// fresh key, wrapped with the chat password (first setup or explicit reset); older messages become unreadable
async function e2NewKey(pw){const had=(await api('profiles?select=pub'))[0]?.pub;
 const kp=await CS.generateKey(EC,true,['deriveKey']);await e2Set(kp.privateKey,b64(await CS.exportKey('raw',kp.publicKey)));
 await api('profiles?id=eq.'+AU.uid,{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({pub:EPUB,wkey:await e2Wrap(pw)})});
 e2Has=true;if(had)toast('🔑 Neuer Chat-Schlüssel gesetzt – ältere Nachrichten sind nicht mehr lesbar.');
}
// open the existing key with the chat password; a wrong password throws and NEVER silently makes a new key
async function e2Open(pw){const p=(await api('profiles?select=pub,wkey'))[0]||{};let w=null;try{w=p.wkey&&JSON.parse(p.wkey)}catch(e){}
 if(!(w&&w.v===2&&p.pub))throw 'nokey';
 let priv;try{priv=await CS.importKey('pkcs8',await CS.decrypt({name:'AES-GCM',iv:unb64(w.iv)},await kek(pw,unb64(w.s)),unb64(w.k)),EC,true,['deriveKey'])}catch(e){throw 'Falsches Chat-Passwort.'}
 return e2Set(priv,p.pub);
}
const e2Pair=pub=>EKEYS[pub]||(EKEYS[pub]=CS.importKey('raw',unb64(pub),EC,false,[]).then(k=>CS.deriveKey({name:'ECDH',public:k},EK,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])));
async function e2Enc(pub,o){const iv=crypto.getRandomValues(new Uint8Array(12)); // the sender's id is bound in, so a message cannot be passed off as coming from the other side
 return {c:b64(await CS.encrypt({name:'AES-GCM',iv,additionalData:te(AU.uid)},await e2Pair(pub),te(JSON.stringify(o)))),iv:b64(iv)}}
const e2Dec=async(pub,m)=>JSON.parse(new TextDecoder().decode(await CS.decrypt({name:'AES-GCM',iv:unb64(m.iv),additionalData:te(m.from_id)},await e2Pair(pub),unb64(m.c))));
// safety code: the same 12 digits on both phones = nobody sits in between (compare in person or on the phone)
// 60 digits from SHA-512 of both public keys (sorted, domain-separated); identical on both phones ⇒ nobody in the middle
const e2Code=async pub=>{const h=new Uint8Array(await CS.digest('SHA-512',te('russisch-ok-e2e|'+[EPUB,pub].sort().join('|'))));
 const g=[];for(let i=0;i<12;i++){let n=0;for(let j=0;j<5;j++)n=n*256+h[i*5+j];g.push(String(n%100000).padStart(5,'0'))}return g.join(' ')};
let SEEN={};try{SEEN=JSON.parse(localStorage.getItem('poyekhali-keys')||'{}')}catch(e){} // friend id → public key I saw last; a change gets a warning
const seenSave=()=>{try{localStorage.setItem('poyekhali-keys',JSON.stringify(SEEN))}catch(e){}};
const keyNew=f=>f?.pub&&SEEN[f.id]&&SEEN[f.id]!==f.pub;

// ---- realtime (Supabase Realtime, private channel per friend pair, see can_chat in tools/chat2.sql): online, „schreibt …“, new message ----
let RTW=null,RTref=0,RTtok='',RTon={},RTtyp={},RTjoin={};
const rtTopic=id=>'realtime:c:'+[AU.uid,id].sort().join(':'),rtWho=t=>t.slice(11).split(':').find(x=>x!==AU?.uid);
const rtSend=(topic,event,payload)=>{if(RTW?.readyState===1)RTW.send(JSON.stringify({topic,event,payload,ref:String(++RTref)}))};
async function rtStart(){
 if(RTW||!AU||document.visibilityState!=='visible')return;const t=await token().catch(()=>null);if(!t||RTW)return;RTtok=t;
 const w=RTW=new WebSocket(SB.replace('https:','wss:')+'/realtime/v1/websocket?apikey='+SBK+'&vsn=1.0.0');
 w.onopen=()=>{rtSync();w.hb=setInterval(async()=>{rtSend('phoenix','heartbeat',{});const t=await token().catch(()=>null);if(t&&t!==RTtok){RTtok=t;for(const tp in RTjoin)rtSend(tp,'access_token',{access_token:t})}},25000)};
 w.onmessage=e=>{const m=JSON.parse(e.data),who=m.topic?.startsWith('realtime:c:')&&rtWho(m.topic),p=m.payload||{};if(!who)return;
  if(m.event==='phx_reply'&&p.status==='ok'&&RTjoin[m.topic]===m.ref){RTjoin[m.topic]=true;rtSend(m.topic,'presence',{type:'presence',event:'track',payload:{}})}
  else if(m.event==='presence_state'){RTon[who]=!!p[who];rtShow()}
  else if(m.event==='presence_diff'){if(p.joins?.[who])RTon[who]=true;if(p.leaves?.[who])RTon[who]=false;rtShow()}
  else if(m.event==='broadcast'&&p.event==='typing'){RTtyp[who]=Date.now();rtShow();setTimeout(rtShow,3100)}
  else if(m.event==='broadcast'&&p.event==='msg')msLoad('poll')};
 w.onclose=()=>{clearInterval(w.hb);if(RTW===w)RTW=null;RTjoin={};RTon={};rtShow();setTimeout(rtStart,5000)};
}
function rtSync(){ // a channel for every friend; joining is refused by the server for anyone else
 for(const c of msC()){const tp=rtTopic(c.e);if(RTjoin[tp])continue;const ref=String(++RTref);RTjoin[tp]=ref;
  if(RTW?.readyState===1)RTW.send(JSON.stringify({topic:tp,event:'phx_join',payload:{config:{broadcast:{self:false},presence:{key:AU.uid},private:true},access_token:RTtok},ref}))}
}
const rtCast=(id,event)=>RTjoin[rtTopic(id)]===true&&rtSend(rtTopic(id),'broadcast',{type:'broadcast',event,payload:{}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){rtStart();msSeen()}else RTW?.close()}); // hidden page = offline
const rtState=id=>RTtyp[id]>Date.now()-3000?'schreibt …':RTon[id]?'online':'';
function rtShow(){ // only the small online/typing marks, no re-render
 document.querySelectorAll('[data-on]').forEach(x=>{x.classList.toggle('on',!!RTon[x.dataset.on])});
 const sub=$('#mssub');if(sub&&msChat){const st=rtState(msChat);sub.textContent=st;sub.hidden=!st}
}
// chats: every message from or to me of the last MSDAYS days, grouped by the other person's e-mail
const MSDAYS=3;
let MS=[],msAt=0,msChat='',msErr='',msBusy=false,msTr={},msTap='',msDr={},msSig='',msTmp=[];
try{msDr=JSON.parse(localStorage.getItem('poyekhali-msdraft')||'{}')}catch(x){}
const msDrSave=()=>{try{localStorage.setItem('poyekhali-msdraft',JSON.stringify(msDr))}catch(x){}}; // drafts survive re-renders and reloads
const msMine=m=>AU&&m.from_id===AU.uid,msWho=m=>msMine(m)?m.to_id:m.from_id;
const msOf=e=>[...MS,...msTmp].filter(m=>msWho(m)===e),msUn=()=>MS.filter(m=>!msMine(m)&&!m.read_at);
async function msLoad(force){
 if(!AU||msBusy)return;if(!force&&Date.now()-msAt<60000)return;msAt=Date.now();const user=force===true;
 if(S.msgTo){delete S.msgTo;save()} // contacts used to be stored as e-mail addresses in the synced progress
 const since=new Date(Date.now()-MSDAYS*864e5).toISOString();
 try{msErr='';await frLoad();MS=(await api(`messages?select=*&or=(to_id.eq.${AU.uid},from_id.eq.${AU.uid})&created_at=gte.${since}&order=created_at.asc&limit=300`)).filter(m=>msC().some(c=>c.e===msWho(m))); // only chats with friends (not blocked)
  await e2Ready;for(const m of MS)if(m.c){if(DEC[m.id]){Object.assign(m,DEC[m.id]);continue}const f=FR.find(x=>x.id===msWho(m));
   try{if(!EK||!f?.pub)throw 0;const o=await e2Dec(f.pub,m);DEC[m.id]={body:String(o.b||''),de:o.d||null}}catch(e){DEC[m.id]=EK?{body:'🔒 Nicht lesbar – mit einem älteren Schlüssel verschlüsselt.',bad:1}:{body:'🔒 Verschlüsselt',bad:1}}Object.assign(m,DEC[m.id]);if(!EK)delete DEC[m.id]}
  rtStart();rtSync();
  const un=msUn();if(un.length&&!msNoted){msNoted=true;try{if(!sessionStorage.getItem('poyekhali-msnote')){sessionStorage.setItem('poyekhali-msnote','1');toast(`✉️ ${un.length===1?'Neue Nachricht von '+msNameOf(un[0].from_id):un.length+' neue Nachrichten'} – tipp oben auf ✉️`)}}catch(x){}}}
 catch(e){msErr=msErr||(e===404||e===400?'In Supabase fehlt noch die Tabelle „messages“ (SQL aus tools/messages.sql ausführen).':'')}
 msSeen();
 const sig=MS.map(m=>m.id+(m.read_at?'r':'')).join()+msErr+JSON.stringify(FR);if(sig===msSig&&!user)return;msSig=sig;
 renderMsg(true);
}
// read receipts: a message counts as read once it was on the screen of the open chat (not just because the chat opened)
let msRd=new Set(),msRdT=0;
const msObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting&&document.visibilityState==='visible'){msRd.add(e.target.dataset.un);msObs.unobserve(e.target)}clearTimeout(msRdT);msRdT=setTimeout(msReadNow,400)},{threshold:.6});
function msSeen(){msObs.disconnect();document.querySelectorAll('#msbox [data-un]').forEach(x=>msObs.observe(x))}
async function msReadNow(){
 const ids=[...msRd].filter(id=>MS.some(m=>m.id===id&&!m.read_at));msRd.clear();if(!ids.length)return;const at=new Date().toISOString();
 MS.forEach(m=>{if(ids.includes(m.id))m.read_at=at});const s=msUn().length,bd=$('#abadge');if(bd){bd.hidden=!s;bd.textContent=s}
 try{await api(`messages?id=in.(${ids.join(',')})`,{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({read_at:at})});const m=MS.find(x=>x.id===ids[0]);if(m)rtCast(m.from_id,'msg')}catch(x){} // the sender's ✓✓ updates at once
}
setInterval(()=>{if(AU&&msChat&&$('#msgd').open&&document.visibilityState==='visible')msPoll()},10000); // an open chat refreshes itself
const msPoll=()=>msLoad('poll'); // re-renders only when something changed
const msTime=d=>{d=new Date(d);const t=d.toLocaleTimeString('de-AT',{hour:'2-digit',minute:'2-digit'});return ymd(d)===ymd(new Date())?t:d.toLocaleDateString('de-AT',{weekday:'short'})+' '+t};
const msNameOf=e=>FR.find(f=>f.id===e)?.name||'?';
function msBubbles(e){
 const ms=msOf(e);if(!ms.length)return `<p class="hint msempty">Noch keine Nachrichten. Nachrichten bleiben ${MSDAYS} Tage gespeichert.</p>`;
 return ms.map(m=>{const me=msMine(m),tr=m.de||msTr[m.id],open=msTap===m.id;
  return `<div class="mb ${me?'me':'they'}"${!me&&!m.read_at?` data-un="${m.id}"`:''}><button class="mbt" data-mstap="${m.id}" lang="ru">${esc(m.body)}</button>${open?`<div class="mbx">${tr?`<p>${esc(tr)}</p>`:KI&&!me&&!m.bad?`<button class="aiwhy" data-msai="${m.id}">🤖 Übersetzen lassen <small>(Text geht an Google)</small></button>`:''}<div class="msgb"><button class="spk" data-s="${esc(m.body)}" aria-label="Anhören">${I.spk}</button><button data-mswords="${m.id}">Wörter merken</button></div></div>`:''}<small>${m.fail?'⚠️ nicht gesendet':m.tmp?'⏳ wird gesendet …':msTime(m.created_at)+(me?(m.read_at?' · ✓✓ gelesen':' · ✓ gesendet'):'')}</small></div>`}).join('');
}
const msBox=(down)=>{const box=$('#msbox');if(!box)return false;const end=down||box.scrollHeight-box.scrollTop-box.clientHeight<60,y=box.scrollTop;box.innerHTML=msBubbles(msChat);box.scrollTop=end?box.scrollHeight:y;msSeen();return true}; // only the bubbles, scroll stays where it was
function renderMsg(){
 const un=msUn(),bd=$('#abadge');$('#msgb').hidden=!AU;if(bd){bd.hidden=!AU||!un.length;bd.textContent=un.length}
 const el=$('#msg');if(!el||!AU)return;
 $('#msgd').classList.toggle('chat',!!msChat);
 if(msChat&&el.dataset.chat===msChat&&$('#msbody')&&msBox())return; // same chat open: never rebuild the form (keyboard stays, no flicker)
 el.dataset.chat=msChat;
 if(!msChat){
  const cs=msC().map(c=>({...c,last:msOf(c.e).at(-1)}));
  cs.sort((a,b)=>(b.last?.created_at||'').localeCompare(a.last?.created_at||''));
  el.dataset.chat='';el.innerHTML=`<div class="msh"><b>✉️ Nachrichten</b><small>🔒 ${MSDAYS} Tage</small><button class="msbk" data-msclose aria-label="Schließen">✕</button></div>`
   +(EK?'':(set=>`<form class="e2f" data-e2form data-e2set="${set?1:''}"><p class="hint">${set?'🔒 Lege ein <b>Chat-Passwort</b> fest, mit dem deine Nachrichten verschlüsselt werden. Es ist <b>getrennt vom Login-Passwort</b>, verlässt nie den Server und kann nicht wiederhergestellt werden – merk es dir gut.':'🔒 Gib dein <b>Chat-Passwort</b> ein, um deine Nachrichten auf diesem Gerät zu öffnen.'}</p>`
     +(set?`<div class="msin"><input id="e2pw" type="password" autocomplete="new-password" placeholder="Chat-Passwort (mind. 6 Zeichen)" aria-label="Chat-Passwort"></div><div class="msin"><input id="e2pw2" type="password" autocomplete="new-password" placeholder="Nochmal eingeben" aria-label="Chat-Passwort wiederholen"></div><div class="btns"><button class="main" aria-label="Festlegen"${e2Busy?' disabled':''}>Chat-Passwort festlegen</button></div>`
       :`<div class="msin"><input id="e2pw" type="password" autocomplete="current-password" placeholder="Chat-Passwort" aria-label="Chat-Passwort"><button class="mssend" aria-label="Öffnen"${e2Busy?' disabled':''}>🔓</button></div><button type="button" class="lnk" data-e2reset>Passwort vergessen? Neuen Schlüssel anlegen</button>`)
     +`</form>`)(!e2Has||e2Reset))+cs.map(c=>{const n=msOf(c.e).filter(m=>!msMine(m)&&!m.read_at).length,d=msDr[c.e]?.b;
   return `<button class="msrow" data-mschat="${esc(c.e)}"><span class="msav" data-on="${esc(c.e)}">${esc((c.n||'?')[0].toUpperCase())}</span><span class="msrt"><b>${esc(c.n)}</b><small>${d?'✏️ Entwurf: '+esc(d):c.last?(msMine(c.last)?'Du: ':'')+esc(c.last.body):'Noch keine Nachricht'}</small></span>${n?`<em class="msun">${n}</em>`:''}</button>`}).join('')
   +FR.filter(f=>f.status!=='accepted').map(f=>{const [t,sub,btn]=f.status==='blocked'?[f.name,'blockiert','Freigeben']:f.mine?['Anfrage gesendet','wartet auf Antwort','Zurückziehen']:[f.name,'fragt an','Ablehnen'];
    return `<div class="msrow"><span class="msav">${f.status==='blocked'?'🚫':'?'}</span><span class="msrt"><b>${esc(t||'?')}</b><small>${sub}</small></span>${f.status==='pending'&&!f.mine?`<button class="frb on" data-fra="${f.id}">Annehmen</button>`:''}<button class="frb" data-frd="${f.id}">${btn}</button></div>`}).join('')
   +`<button class="msrow msnew" data-frnew aria-expanded="${frOpen}"><span class="msav">＋</span><span class="msrt"><b>Freund hinzufügen</b><small>Dein Code: <b>${frCode(MYCODE)||'…'}</b></small></span></button>`
   +(frOpen?`<form class="frstrip" data-frform><label class="frbx"><input id="frcode" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="9" aria-label="Code des Freundes, 6 Zeichen">${[0,1,2,3,4,5].map(k=>(k===3?'<i>–</i>':'')+'<span class="frc"></span>').join('')}</label><button class="mssend" aria-label="Anfrage senden">➤</button></form><p class="hint frhint">Ihr könnt erst schreiben, wenn beide einverstanden sind – deine E-Mail sieht niemand.</p>`:'')+(msErr?`<p class="hint" style="padding:0 18px 12px">${esc(msErr)}</p>`:'');
  return rtShow()}
 const dr=msDr[msChat]||{},a=document.activeElement?.id,fr=FR.find(x=>x.id===msChat);if(fr?.pub&&!SEEN[fr.id]){SEEN[fr.id]=fr.pub;seenSave()}
 el.innerHTML=`<div class="mschv"><div class="mschd"><button class="msbk" data-msback aria-label="Zurück">←</button><span class="msav sm" data-on="${esc(msChat)}">${esc((msNameOf(msChat)||'?')[0].toUpperCase())}</span><span class="msnm"><b>${esc(msNameOf(msChat))}</b><small id="mssub" hidden></small></span><button class="msbk" data-e2code aria-label="Sicherheitscode" title="Sicherheitscode">🔒</button><button class="msbk" data-frb aria-label="Blockieren" title="Blockieren">🚫</button></div>`
  +(msSafe?`<p class="hint e2c">Sicherheitscode mit ${esc(msNameOf(msChat))}: <b>${msSafe}</b><br>Vergleicht ihn, wenn ihr euch seht oder telefoniert. Gleich = niemand liest mit.</p>`:'')
  +(keyNew(fr)?`<p class="wfb e2c">⚠️ ${esc(msNameOf(msChat))} hat einen neuen Schlüssel. Zum Schutz ist das Senden gesperrt, bis ihr den Sicherheitscode (🔒 oben) vergleicht. <button class="frb" data-e2ok>Code stimmt – freigeben</button></p>`:'')
  +`<div class="msbox" id="msbox">${msBubbles(msChat)}</div><form class="msgf" data-msform>${msErr?`<p class="wfb">${esc(msErr)}</p>`:''}
   <div class="msderow"${dr.d||msDeOpen?'':' hidden'}><input id="msde" placeholder="Übersetzung (freiwillig), z. B. Du bist super!" value="${esc(dr.d||'')}"></div>
   <div class="msin"><button type="button" class="msdet${dr.d||msDeOpen?' on':''}" data-msdet aria-label="Übersetzung dazuschreiben" title="Übersetzung dazuschreiben">🇦🇹</button><textarea id="msbody" rows="1" lang="ru" placeholder="Напиши́ по-ру́сски…" enterkeyhint="send">${esc(dr.b||'')}</textarea><button class="mssend" aria-label="Senden" ${msBusy?'disabled':''}>➤</button></div></form>`+'</div>';
 msGrow();const b=$('#msbox');if(b)b.scrollTop=b.scrollHeight;if(a&&$('#'+a))$('#'+a).focus();msFit();msSeen();rtShow();
}
let msDeOpen=false,frOpen=false,msSafe='',e2Busy=false,e2Has=false,e2Reset=false;
const frBoxes=()=>{const i=$('#frcode');if(!i)return;const v=i.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);i.value=v;document.querySelectorAll('.frc').forEach((b,k)=>{b.textContent=v[k]||'';b.classList.toggle('cur',k===Math.min(v.length,5))})};
const msGrow=()=>{const t=$('#msbody');if(!t)return;t.style.height='auto';t.style.height=Math.min(t.scrollHeight,120)+'px'}; // grows up to ~5 lines
const msFit=()=>{const d=$('#msgd'),vv=window.visualViewport;if(!d?.open||!vv)return;d.style.setProperty('--vvh',vv.height+'px');d.style.setProperty('--vvt',vv.offsetTop+'px');const b=$('#msbox');if(b&&document.activeElement?.id==='msbody')b.scrollTop=b.scrollHeight}; // the chat sits above the phone keyboard
if(window.visualViewport){visualViewport.addEventListener('resize',msFit);visualViewport.addEventListener('scroll',msFit)}
async function e2Ask(pw,create){ // chat password, entered on this device; never sent to the server
 if(!pw||e2Busy)return;e2Busy=true;msErr='';el0();renderMsg();
 try{create?await e2NewKey(pw):await e2Open(pw);e2Reset=false;DEC={};msSig='';e2Busy=false;return msLoad(true)}
 catch(e){msErr=e==='nokey'?'Für dieses Konto gibt es noch keinen Schlüssel – lege ein Chat-Passwort fest.':typeof e==='string'?e:'Das hat nicht geklappt.'}
 e2Busy=false;el0();renderMsg();
}
async function msSend(){ // only from an open chat with a friend, always end-to-end encrypted
 const to=msChat,body=$('#msbody').value.trim(),de=$('#msde').value.trim(),f=FR.find(x=>x.id===to);
 if(!body)return;
 if(!EK){msErr='Erst oben das Passwort eingeben – dann sind deine Chats auf diesem Gerät entschlüsselt.';el0();return renderMsg()}
 if(!f?.pub){msErr=msNameOf(to)+' muss „Russisch ok“ einmal mit den Nachrichten öffnen, dann könnt ihr verschlüsselt schreiben.';el0();return renderMsg()}
 if(keyNew(f)){msErr=msNameOf(to)+' hat einen neuen Sicherheitscode. Tipp oben auf 🔒, vergleicht ihn und bestätigt, bevor ihr weiterschreibt.';el0();return renderMsg()}
 const tmp={id:'tmp'+Date.now(),tmp:1,from_id:AU.uid,to_id:to,body,de:de||null,created_at:new Date().toISOString()};
 msTmp.push(tmp);delete msDr[to];msDrSave();$('#msbody').value='';$('#msde').value='';msDeOpen=false;$('.msderow').hidden=true;$('.msdet')?.classList.remove('on');msGrow();msBox(true); // shows at once, keyboard stays open
 msErr='';
 try{await api('messages',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({to_id:to,...await e2Enc(f.pub,{b:body.slice(0,1000),d:de.slice(0,1000)||null})})}); // sender comes from the account (tools/friends.sql)
  rtCast(to,'msg');await msLoad(true);msTmp=msTmp.filter(m=>m!==tmp);msBox(true);return}
 catch(e){msErr=e===404||e===400?'In Supabase fehlt noch tools/chat2.sql.':e===401||e===403?'Senden nicht erlaubt – seid ihr noch befreundet?':'Senden hat nicht geklappt – Text steht wieder im Feld.'}
 msTmp=msTmp.filter(m=>m!==tmp);
 if($('#msbody')&&!$('#msbody').value){$('#msbody').value=body;$('#msde').value=de;msDr[to]={b:body,d:de};msDrSave();msGrow()} // nothing typed is lost
 el0();renderMsg();
}
$('#msgd').addEventListener('submit',e=>{e.preventDefault();if(e.target.closest('[data-e2form]')){const pw=$('#e2pw').value;if(e.target.closest('[data-e2form]').dataset.e2set){const p2=$('#e2pw2')?.value||'';if(pw.length<6){msErr='Das Chat-Passwort braucht mindestens 6 Zeichen.';el0();return renderMsg()}if(pw!==p2){msErr='Die beiden Eingaben sind nicht gleich.';el0();return renderMsg()}return e2Ask(pw,true)}return e2Ask(pw,false)}if(e.target.closest('[data-msform]'))msSend();else if(e.target.closest('[data-frform]')){const c=$('#frcode').value.replace(/[^A-Za-z0-9]/g,'');if(c.length!==6)return toast('Der Code hat 6 Zeichen.');frOpen=false;frDo('friend_request',{c},'Wenn es den Code gibt, ist die Anfrage jetzt unterwegs.');$('#frcode').value=''}});
$('#msgd').addEventListener('keydown',e=>{if(e.target.id==='msbody'&&e.key==='Enter'&&!e.shiftKey&&!matchMedia('(pointer:coarse)').matches){e.preventDefault();msSend()}}); // computer: Enter sends, Shift+Enter = new line
$('#msgd').addEventListener('input',e=>{const id=e.target.id;if(id==='frcode')return frBoxes();if(id==='msbody'){msGrow();if(Date.now()-msTyp>2000){msTyp=Date.now();rtCast(msChat,'typing')}}if(!['msbody','msde'].includes(id))return;
 {const k=msChat;msDr[k]={b:$('#msbody').value,d:$('#msde').value};if(!msDr[k].b&&!msDr[k].d)delete msDr[k]}msDrSave()});
let msOv='',msTyp=0;
$('#msgb').onclick=()=>{msChat='';msErr='';$('#msg').dataset.chat='';renderMsg();$('#msgd').showModal();document.activeElement?.blur();msOv=document.body.style.overflow;document.body.style.overflow=document.documentElement.style.overflow='hidden';msFit();msLoad(true)};
$('#msgd').addEventListener('close',()=>{frOpen=false;$('#msgd').classList.remove('phone');document.body.style.overflow=msOv;document.documentElement.style.overflow='';msChat='';renderMsg()});
$('#msgd').addEventListener('click',async e=>{
 if(e.target===$('#msgd'))return $('#msgd').close(); // tap on the backdrop
 const t=e.target,d=t.closest('button')?.dataset||{};
 if('msclose' in d)return $('#msgd').close();
 if(d.mschat){msChat=d.mschat;msErr='';msTap='';msDeOpen=false;msSafe='';renderMsg();msLoad('poll');return}
 if('msback' in d){msChat='';msErr='';return renderMsg()}
 if('e2code' in d){const f=FR.find(x=>x.id===msChat);msSafe=msSafe?'':!EK?'erst Passwort eingeben':!f?.pub?'noch kein Schlüssel':await e2Code(f.pub);el0();return renderMsg()}
 if('e2ok' in d){const f=FR.find(x=>x.id===msChat);SEEN[f.id]=f.pub;seenSave();el0();return renderMsg()}
 if('e2reset' in d){e2Reset=true;msErr='';el0();return renderMsg()}
 if('frnew' in d){frOpen=!frOpen;msErr='';renderMsg();if(frOpen)$('#frcode').focus();return}
 if(d.fra)return frDo('friend_accept',{o:d.fra},'Ihr könnt jetzt schreiben.');
 if(d.frd)return frDo('friend_remove',{o:d.frd});
 if('frb' in d){if(!confirm(msNameOf(msChat)+' blockieren? Ihr könnt euch dann nicht mehr schreiben.'))return;const o=msChat;msChat='';return frDo('friend_block',{o},'Blockiert.')}
 if('msdet' in d){msDeOpen=!msDeOpen;$('.msderow').hidden=!msDeOpen;t.closest('button').classList.toggle('on',msDeOpen);if(msDeOpen)$('#msde').focus();return}
 if(d.mstap){msTap=msTap===d.mstap?'':d.mstap;return msBox()}
 if(d.s!==undefined)return say(d.s,.75);
 if(d.mswords){const m=MS.find(x=>x.id===d.mswords);if(!D||!D.length){loadDict();return toast('Wörterbuch lädt – gleich nochmal tippen')}let n=0;
  for(const {r} of await scMatch(m.body.match(/[А-Яа-яЁё-]+/g)||[]))if(r&&!S.saved.includes(D[r-1].k)&&!S.learn.includes(D[r-1].k)){putWord(D[r-1].k,'saved',true);n++}
  save();toast(n?`⭐ ${n} ${n===1?'Wort':'Wörter'} in „Allgemein“`:'Keine neuen Wörter in der Nachricht');return}
 if(d.msai){t.closest('button').disabled=true;const m=MS.find(x=>x.id===d.msai);
  try{const tk=await token();const r=await fetch(KI,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+tk},body:JSON.stringify({mode:'translate',text:m.body})});const j=await r.json();if(!r.ok||!j.de)throw 0;msTr[m.id]=j.de}
  catch(e){msTr[m.id]='Übersetzung hat nicht geklappt.'}
  return msBox()}
});
function renderAch(){
 const n=S.ach.length;
 $('#ach').innerHTML=`<button class="achh" data-ach><b>🏆 Erfolge</b><span>${n} von ${ACH.length}</span></button>`+(achOpen?`<div class="achg">${ACH.map(a=>{const on=S.ach.includes(a[0]);return `<div class="achi${on?' on':''}"><i><img src="img/ach/${a[0]}.webp" alt=""></i><b>${a[2]}</b><small>${a[3]}</small><em>${COIN} ${a[5]}</em></div>`}).join('')}</div>`:'');
}
$('#ach').onclick=e=>{if(e.target.closest('[data-ach]')){achOpen=!achOpen;renderAch()}};
function renderHome(){
 $('#sx').textContent=S.xp;$('#ss').textContent=streakNow();
 renderRev();renderWeek();renderMsg();msLoad();renderPod();renderAch();
 const ni=L.findIndex(l=>!S.done[l.id]),nx=$('#next');
 if(ni<0){nx.style.setProperty('--c','var(--acc)');nx.innerHTML='<div><small>Alles geschafft</small><h3>Молодец! Alle Lektionen fertig.</h3></div>'}
 else{const l=L[ni],ls=L.filter(x=>x.ui===l.ui),n=ls.filter(x=>S.done[x.id]).length;nx.style.setProperty('--c',l.u.c);
  nx.innerHTML=`<div><small><span lang="ru">${ni?'Продолжа́й':'Начнём'} · ${l.u.ru||l.u.name}</span></small><h3 lang="ru">${title(l)}</h3><div class="bar"><i style="width:${n/ls.length*100}%"></i></div></div><button data-l="${ni}">${ni?'Weiter':'Starten'}</button>`}
 $('#units').innerHTML=lnCards();
 renderDict();
}
// ---- Lernen: categories = the phrase units U plus LX; situations per level from lernen.json (LN, tools/lernen.txt): words, phrases, dialogs, exercises in 3 difficulties ----
let LN=null,lnOpen='',lnTab='w';
const LX=[{name:'Studium & Arbeit',ru:'Учёба и рабо́та',sub:'Uni, Büro, Kollegen',c:'#495057'},{name:'Wohnen',ru:'Дом и быт',sub:'Wohnung, Haushalt, Nachbarn',c:'#7c6f64'}];
const LNLV=['A1','A2','B1','B2'],LNK=['s1','s2','s3'],LNN={s1:'Leicht',s2:'Mittel',s3:'Schwer'};
const lnBest=(t,k)=>S.gres?.[`l-${t.id}-${k}`]?.best,lnDone=t=>LNK.every(k=>(lnBest(t,k)||0)>=80),lnPct=t=>Math.round(LNK.reduce((a,k)=>a+Math.min(lnBest(t,k)||0,100),0)/3);
const lnById=id=>(LN||[]).find(t=>t.id===id),lnCat=t=>U.find(u=>u.name===t.cat)||LX.find(u=>u.name===t.cat)||{c:'#3a86f0',name:t.cat};
function lnLoad(){if(LN)return;LN=[];fetch('lernen.json?v='+DV).then(r=>r.json()).then(x=>{LN=x;renderHome();const h=location.hash.slice(1);if(h.startsWith('l-'))openLn(h.slice(2))}).catch(()=>{})}
function lnCards(){
 lnLoad();const lv=S.lnLv||'',has=l=>LN.some(t=>t.lvl===l);
 $('#lnlv').innerHTML=LN.length?['',...LNLV].map(l=>{const ts=LN.filter(t=>!l||t.lvl===l);return `<button class="chip ${l===lv?'on':''}" data-lnlv="${l}" ${l&&!has(l)?'disabled':''}>${l||'Alle'}${l&&!has(l)?' · bald':` · ${ts.filter(lnDone).length}/${ts.length}`}</button>`}).join(''):'';
 return [...U.map((u,ui)=>[u,ui]),...LX.map(u=>[u,-1])].map(([u,ui],ci)=>{
  const ls=L.filter(l=>l.ui===ui),ts=LN.filter(t=>t.cat===u.name&&(!lv||t.lvl===lv)),op=lnOpen===u.name;
  if((ui<0||lv)&&!ts.length)return ''; // a level filter shows only categories with situations on that level
  const n=(lv?0:ls.filter(l=>S.done[l.id]).length)+ts.filter(lnDone).length,tot=(lv?0:ls.length)+ts.length;
  return `<section class="card unit${op?' open':''}" style="--c:${u.c}"><button class="uh wah" data-lno="${esc(u.name)}" aria-expanded="${op}"><span class="ic">${ci+1}</span><div><h2 lang="ru">${u.ru||u.name}</h2><p>${u.ru?u.name+' · ':''}${u.sub}${ts.length?` · ${[...new Set(ts.map(t=>t.lvl))].join(', ')}`:''}</p></div><span class="cnt">${n}/${tot}</span>${chev}</button>${!op?'':`<div class="rows">`
   +(ts.length?`<p class="rsub">Situationen</p>`+ts.map(t=>{const d=lnDone(t);return `<button class="row ${d?'done':'cur'}" data-ln="${t.id}"><span class="st">${d?I.ok.replace('22','16').replace('22','16'):''}</span><div style="flex:1"><b>${esc(t.title)}</b><small>${esc(t.desc||'')}</small><br><small>${t.voc.length} Wörter · ${t.ph.length} Sätze · ${t.dlg.length} Dialoge · ${LNK.map(k=>`${LNN[k]} ${lnBest(t,k)!=null?lnBest(t,k)+' %':'–'}`).join(' · ')}${errTag('l-'+t.id)}</small>${pbar(lnPct(t))}</div>${chev}</button>`}).join(''):lv&&LN.some(t=>t.cat===u.name)?`<p class="gmeta wapr">Auf Niveau ${lv} gibt es hier noch keine Situation.</p>`:'')
   +(ls.length?`<p class="rsub">Phrasen-Lektionen</p>`+ls.map(l=>{const gi=L.indexOf(l),dn=S.done[l.id];
    return `<button class="row ${dn?'done':'cur'}" data-l="${gi}"><span class="st">${dn?I.ok.replace('22','16').replace('22','16'):''}</span><div><b lang="ru">${title(l)}</b><small>${titleDe(l)} · ${S.runs[l.id]?`Angefangen · ${S.runs[l.id].qi} von ${S.runs[l.id].Q.length}`:dn?stars(dn):l.items.length+' Phrasen'}${errTag(l.id)}</small></div>${chev}</button>`}).join(''):'')+'</div>'}</section>`}).join('');
}
const lnSec=(ic,h)=>`<h3 class="wsec">${ic} ${h}</h3>`,spk=r=>`<button class="spk" data-s="${esc(r)}" aria-label="Anhören">${I.spk}</button>`;
function openLn(id){
 const t=lnById(id);if(!t){lnLoad();return}
 history.replaceState(null,'','#l-'+id);$('#gvb').textContent='‹ Lernen';gvc.dataset.ln=id;
 gv.style.setProperty('--c',lnCat(t).c);if(gv.hidden){gv.hidden=false;document.body.style.overflow='hidden';gv.scrollTop=0}
 const tabs=[['w','Wörter',t.voc.length],['p','Sätze',t.ph.length],['d','Dialoge',t.dlg.length],['u','Übungen',3]];
 const body=lnTab==='w'?t.voc.map(([r,d,info,br,bd])=>`<div class="gex lnw">${spk(r)}<strong lang="ru">${esc(r)}</strong><span>${esc(d)}</span><small class="lni">${esc(info)}</small><div class="lnb"><button class="spk sm" data-s="${esc(br)}" aria-label="Beispiel anhören">${I.spk}</button><span lang="ru">${esc(br)}</span><small>${esc(bd)}</small></div></div>`).join('')
  :lnTab==='p'?t.ph.map(([r,d,e,alt])=>`<div class="gex lnp">${spk(r)}<strong lang="ru">${esc(r)}</strong><span>${esc(d)}</span><small class="lni">${esc(e)}</small>${alt?`<small class="lni">Auch: <span lang="ru">${esc(alt)}</span></small>`:''}</div>`).join('')
  :lnTab==='d'?`<p class="gmeta">Spiel selbst mit: Du sprichst die Rolle von ${esc(uName()||'Агнес')} – die anderen Sätze hörst du vorher.</p>`+t.dlg.map((g,di)=>{const me=g.l.some(l=>l[0]==='Агнес'),b=k=>S.gres?.[`l-${t.id}-d${di}${k}`]?.best;return `<div class="lnd"><p class="lndt">🎭 ${esc(g.t)}</p>${g.l.map(([w,r,d])=>`<div class="lndl ${w==='Агнес'?'b':'a'}">${spk(nm(r))}<div><b>${esc(w==='Агнес'?uName()||w:w)}</b><span lang="ru">${esc(nm(r))}</span><small>${esc(nm(d))}</small></div></div>`).join('')}${me?`<div class="lnplay"><button class="gstart gstage${(b('b')||0)>=80?' done':''}" data-ldg="${di}b"><span>🧩 Mitspielen</span><small>${b('b')!=null?b('b')+' %':'aus Wörtern legen'}</small></button><button class="gstart gstage${(b('t')||0)>=80?' done':''}" data-ldg="${di}t"><span>✍️ Mitspielen</span><small>${b('t')!=null?b('t')+' %':'selbst übersetzen'}</small></button></div>`:''}</div>`}).join('')
  :`<p class="gmeta">Jede Stufe nutzt die Wörter, Sätze und Dialoge dieses Themas. Ab 80 % ist eine Stufe geschafft.</p>${LNK.map(k=>{const b=lnBest(t,k),run=S.runs[`l-${t.id}-${k}`],n=t.ex.filter(x=>x.s===+k[1]).length;
    return `<button class="gstart gstage${(b||0)>=80?' done':''}" data-lst="${k}"><span>${(b||0)>=80?'✓ ':''}${LNN[k]}</span><small>${run?`weiter · ${run.qi} von ${run.Q.length}`:b!=null?b+' %'+(b<80?' – 80 % nötig':''):{s1:'erkennen und zuordnen',s2:'einsetzen und antworten',s3:'selbst formulieren'}[k]}</small></button>`}).join('')}${errN('l-'+t.id)?`<button class="gstart gtr" data-lerr="${t.id}">🔁 ${errN('l-'+t.id)} Fehler wiederholen</button>`:''}`;
 gvc.innerHTML=`<div class="wmeta" style="margin-top:4px"><span class="lv lv-${t.lvl}">${t.lvl}</span><span>${esc(lnCat(t).name)}</span></div><h2 class="wbig gt">${esc(t.title)}</h2><p class="gdesc">${esc(t.desc||'')}</p>${t.goals?`<ul class="glist">${t.goals.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>`:''}<p class="gmeta">${lnDone(t)?'✓ abgeschlossen':'Fortschritt'} · ${lnPct(t)} %</p>${pbar(lnPct(t))}
 <div class="seg lnseg" role="tablist">${tabs.map(([k,l,n])=>`<button role="tab" aria-selected="${lnTab===k}" data-lnt="${k}">${l}${k==='u'?'':`<small> ${n}</small>`}</button>`).join('')}</div>${body}`;
}
// dialogs and exercises are written with Agnes as the learner: show the user's own name instead
const LAT={sch:'ш',ch:'х',sh:'ш',ph:'ф',ei:'ай',eu:'ой',ey:'ей',ay:'ай',oy:'ой',ya:'я',yu:'ю',ja:'я',ju:'ю',jo:'ё',ä:'э',ö:'ё',ü:'ю',ß:'с',a:'а',b:'б',c:'к',d:'д',e:'е',f:'ф',g:'г',h:'х',i:'и',j:'й',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',q:'к',r:'р',s:'с',t:'т',u:'у',v:'в',w:'в',x:'кс',y:'и',z:'ц'};
const uName=()=>(AU?.name||'').trim().split(/\s+/)[0].replace(/[^\p{L}-]/gu,'');
const uNameRu=()=>{const n=uName();if(!n)return 'Агнес';if(/[а-яё]/i.test(n))return n;const r=n.toLowerCase().replace(/sch|ch|sh|ph|ei|eu|ey|ay|oy|ya|yu|ja|ju|jo|./g,c=>LAT[c]??c);return r[0].toUpperCase()+r.slice(1)};
const nm=x=>{const n=uName();return n?x.replace(/А́?гнес/g,uNameRu()).replace(/Agnes/g,n):x};
function lnDialog(t,di,mode){ // play the learner's part: build each own line from words (b) or translate it in full (t)
 const g=t.dlg[di],qs=[];let ctx=[];
 for(const [w,r,d] of g.l){if(w==='Агнес'){const p=[nm(r),tl(nm(r).replace(/\u0301/g,'')),nm(d),''];qs.push(mode==='b'?{t:'build',p,ctx}:{t:'type',tr:1,p,ctx});ctx=[]}else ctx=[...ctx,[nm(w),nm(r),nm(d)]]}
 gv.hidden=true;
 start(-1,{id:`l-${t.id}-d${di}${mode}`,src:'l-'+t.id,ltop:t.id,dlgEnd:ctx,noFill:1,title:`${t.title} · ${g.t}`,u:{name:t.title,c:lnCat(t).c,p:t.ph.map(([r,d])=>[r,'',d,''])},items:[],lead:qs,extra:[]});
}
const ctxHTML=q=>`<div class="lnd lnctx">${q.ctx.map(([w,r,d])=>`<div class="lndl a">${spk(r)}<div><b>${esc(w)}</b><span lang="ru">${esc(r)}</span><small>${esc(d)}</small></div></div>`).join('')}</div><p class="k">🎭 Du bist dran: ${esc(uName()||'Агнес')}</p>`;
function lnStage(t,k){
 const it=(k==='s1'?t.voc:t.ph).map(([r,d])=>[r,tl(r.replace(/\u0301/g,'')),d,'']),ph=t.ph.map(([r,d,e])=>[r,tl(r.replace(/\u0301/g,'')),d,e]),n=+k[1];
 const auto=n===1?shuf(t.voc.map(([r,d,info])=>[r,tl(r.replace(/\u0301/g,'')),d,info])).slice(0,4).map(p=>mkQ('ru2de',p)) // easy: recognise words
  :n===2?shuf(ph).slice(0,3).map(p=>mkQ('de2ru',p)).concat(shuf(ph).slice(0,1).map(p=>mkQ('hear',p))) // medium: pick the right sentence, listen
  :shuf(ph.filter(p=>p[0].includes(' '))).slice(0,2).map(p=>mkQ('build',p)).concat(shuf(ph.filter(p=>p[0].split(' ').length<=4)).slice(0,1).map(p=>mkQ('type',p))); // hard: build and write sentences
 gv.hidden=true;
 start(-1,{id:`l-${t.id}-${k}`,src:'l-'+t.id,ltop:t.id,distr:t.ex.flatMap(x=>x.wr||[]).filter(x=>!x.includes(' ')),noFill:1,title:`${t.title} · ${LNN[k]}`,u:{name:t.title,c:lnCat(t).c,p:it},items:[],extra:shuf([...t.ex.filter(x=>x.s===n).map(gramEx),...auto]).map(q=>uName()?JSON.parse(nm(JSON.stringify(q))):q)});
}
// ---- dictionary (OpenRussian.org data, built by tools/build_dict.py) ----
let D=null,DK=new Map(),lvl='',more=0;
const LV=[[750,'A1'],[1500,'A2'],[3000,'B1'],[6000,'B2'],[10000,'C1'],[Infinity,'C2']]; // shortcut: level estimated from frequency rank, swap for real TORFL lists if available
const TR={а:'a',б:'b',в:'w',г:'g',д:'d',е:'e',ё:'jo',ж:'sch',з:'s',и:'i',й:'j',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'ch',ц:'z',ч:'tsch',ш:'sch',щ:'schtsch',ъ:'',ы:'y',ь:'',э:'e',ю:'ju',я:'ja'};
const tl=s=>[...s.toLowerCase()].map((c,i,a)=>c==='е'&&(i===0||/[аеёиоуыэюяъь]/.test(a[i-1]))?'je':TR[c]??c).join('');
const fz=s=>s.toLowerCase().replace(/[^a-zäöüß]/g,'').replace(/(.)\1+/g,'$1').replace(/[oa]/g,'a').replace(/[eiy]/g,'i').replace(/j/g,'').replace(/w/g,'v'); // loose match for hand-typed transliteration
function loadDict(){
 if(D!==null)return;D=[];
 fetch('dict.tsv?v='+DV).then(r=>{if(!r.ok)throw r.status;return r.text()}).then(t=>{
  D=t.trim().split('\n').map((l,i)=>{const [a,p,de,pt,fl]=l.split('\t'),bare=a.replace(/'/g,''),dl=de.toLowerCase(),tr=tl(bare);
   return{acc:a.replace(/'/g,'́'),bare,k:bare.toLowerCase().replace(/ё/g,'е'),tr,f:fz(tr),p,de,dl,dw:dl.split(/[^a-zäöüß]+/).filter(Boolean),pt:pt==='-'?'':pt,r:i+1,lv:fl==='S'?'Slang':/^[ABC][12]$/.test(fl)?fl:LV.find(x=>i+1<=x[0])[1]}}); // S = youth slang from tools/slang.tsv; A1 … C2 = word groups from tools/phrases.tsv
  DK=new Map(D.map(w=>[w.k,w.r]));renderDict();renderSaved();renderRev();renderPod();route()}).catch(()=>{D=false;renderDict()});
}
// inflected forms (книги → книга) from fx/<code point>.tsv, one file per first letter, loaded on demand
const FXC={};
const FXP={},fxLoad=id=>FXP[id]||=fetch(`fx/${id}.tsv?v=${DV}`).then(r=>r.ok?r.text():'').then(t=>
 FXC[id]=new Map(t.split('\n').filter(Boolean).map(l=>{const [f,rs]=l.split('\t');return [f,rs.split(',').map(Number)]}))).catch(()=>{delete FXP[id]});
function fxGet(n){
 const id=n.codePointAt(0);
 if(!FXC[id])fxLoad(id).then(()=>renderDict());
 return FXC[id]?.get(n)||[];
}
let FH=new Set(); // ranks found through a form, for the "Form: …" note
function search(q){
 const cyr=/[а-яё]/i.test(q),n=q.toLowerCase().replace(/ё/g,'е').replace(/\u0301/g,''),nf=fz(n),res=[];
 FH=new Set(cyr&&/^[а-я][а-я-]+$/.test(n)?[...fxGet(n),...ppForms(n).map(k=>DK.get(k))].filter(Boolean):[]);
 for(const w of D){
  if(lvl&&w.lv!==lvl)continue;let s=-1;
  if(cyr){if(w.k===n)s=0;else if(FH.has(w.r))s=.5;else if(w.k.startsWith(n))s=1;else if(n.length>2&&w.k.includes(n))s=3}
  else{if(w.dw.includes(n))s=w.dw[0]===n?0:.1;else if(w.f===nf)s=.2;else if(w.dw.some(x=>x.startsWith(n))||(nf.length>2&&w.f.startsWith(nf)))s=1;else if(n.length>3&&w.dl.includes(n))s=3}
  if(s>=0)res.push([s,w]);
 }
 return res.sort((a,b)=>a[0]-b[0]||a[1].r-b[1].r).map(x=>x[1]);
}
const bars=r=>{const n=r<=500?4:r<=2000?3:r<=6000?2:1;return `<span class="fq" title="Häufigkeit: Platz ${r}" aria-label="Häufigkeit ${n} von 4">${[1,2,3,4].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`};
const prow=p=>`<li><button class="spk" data-s="${esc(p[0])}" aria-label="Anhören">${I.spk}</button><div class="wt"><span class="r">${esc(p[0])}</span><small>${esc(p[2])}</small></div></li>`;
const wrow=(w,form,rm)=>`<li class="wl" data-w="${w.r}"><button class="spk" data-s="${esc(w.bare)}" aria-label="Anhören">${I.spk}</button><button class="wt" data-w="${w.r}"><span class="r">${esc(w.acc)}</span> <span class="lv lv-${w.lv}">${w.lv}</span><small>${[w.p!=='x'&&POSL[w.p],w.pt&&'Aspektpaar: '+esc(w.pt.split(',')[0]),form&&`<b class="fh">Form: ${esc(form)}</b>`,errOf(w)&&`<span class="eb">${S.errw[w.k]?.neu&&errOf(w)===1?'Neu':`✗ ${errOf(w)} Fehler`}</span>`].filter(Boolean).join(' · ')}</small><span class="wd">${esc(w.de)}</span></button><div class="wr">${w.lv==='Slang'?'':bars(w.r)}<div class="svs">${svb(w.k,'saved','sv')}${pkb(w.k,'sv')}${rm==='err'?`<button class="sv erm" data-erm="${w.r}" aria-label="Aus den Fehlern entfernen">✕</button>`:''}</div></div></li>`;
// star = Wichtig (S.saved), dice = Random (S.rnd); cls 'sv' in lists, 'star' on the word page
const SVB={saved:['Merken (Alle)','star','staro',''],rnd:['Zufallsfunde','dice','diceo',' rn'],known:['Kann ich schon','chk','chko',' kn'],learn:['Möchte ich lernen','lrn','lrno',' ln']};
const svb=(k,c,cls)=>{const on=S[c].includes(k),[l,a,b,x]=SVB[c];return `<button class="${cls}${x}" data-save="${esc(k)}" data-cat="${c}" aria-pressed="${on}" aria-label="${l}" title="${l}">${on?I[a]:I[b]}</button>`};
function renderDict(){
 const q=$('#q').value.trim(),ql=q.toLowerCase();
 const learned=L.filter(l=>S.done[l.id]).flatMap(l=>l.items);
 $('#dcount').textContent=`${D&&D.length?D.length.toLocaleString('de-AT'):'56.000'} Wörter · ${learned.length} Phrasen gelernt`;
 $('#chips').innerHTML=['','A1','A2','B1','B2','C1','C2','Slang'].map(l=>`<button class="chip ${l===lvl?'on':''}" data-lv="${l}">${l||'Alle'}</button>`).join('');
 if(D===null&&!$('#t-dict').hidden)loadDict();
 const ph=learned.filter(p=>!ql||p.slice(0,3).join(' ').toLowerCase().replace(/\u0301/g,'').includes(ql));
 let h=ph.length&&!lvl?`<h2 class="sec">Meine Phrasen</h2><ul class="list">${ph.map(prow).join('')}</ul>`:'';
 if(D===false)h+='<p class="empty">Wörterbuch konnte nicht geladen werden.</p>';
 else if(!D||!D.length)h+='<p class="empty">Wörterbuch wird geladen …</p>';
 else{
  // several words at once: split at commas, otherwise at spaces; only the best hit per word (the word itself)
  const toks=q?(/[,;]/.test(q)?q.split(/[,;]+/):DK.has(ql.replace(/ё/g,'е').replace(/\u0301/g,''))?[q]:q.split(/\s+/)).map(t=>t.trim()).filter(Boolean):[]; // день рождения: a known word group stays one search
  if(toks.length>1){
   const seen=new Set(),fh=new Set();let n=0;
   const parts=toks.map(t=>{const r=search(t).filter(w=>!seen.has(w.r)).slice(0,1);FH.forEach(x=>fh.add(x));r.forEach(w=>seen.add(w.r));n+=r.length;const tk=t.toLowerCase().replace(/ё/g,'е');
    return `<p class="tok">${esc(t)}</p>`+(r.length?`<ul class="list">${r.map(w=>wrow(w,fh.has(w.r)&&w.k!==tk?t:'')).join('')}</ul>`:'<p class="empty" style="padding:6px 0">Nicht im Wörterbuch.</p>')});
   FH=fh;$('#dict').innerHTML=h+`<h2 class="sec">Wörter (${n}) · ${toks.length} Suchbegriffe</h2>`+parts.join('');return;
  }
  if(lvl==='Slang'&&!q){ // normal slang first, vulgar words only after it, under their own heading
   const sl=D.filter(w=>w.lv==='Slang'),ok=sl.filter(w=>!w.de.includes('vulg.')),vu=sl.filter(w=>w.de.includes('vulg.'));
   $('#dict').innerHTML=h+`<h2 class="sec">Slang (${ok.length})</h2><ul class="list">${ok.map(w=>wrow(w)).join('')}</ul>`+(vu.length?`<h2 class="sec">Vulgär (${vu.length})</h2><p class="hint">Grobe Wörter und Schimpfwörter – nur zum Verstehen, nicht zum Benutzen.</p><ul class="list">${vu.map(w=>wrow(w)).join('')}</ul>`:'');return;
  }
  const q1=toks[0]||'',list=q?search(q1):lvl?D.filter(w=>w.lv===lvl):D,shown=list.slice(0,50+more); // q1: the one word without a stray comma
  h+=`<h2 class="sec">${q?`Wörter (${list.length})`:lvl?`Wortschatz ${lvl}`:'Häufigste Wörter'}</h2>`;
  h+=shown.length?`<ul class="list">${shown.map(w=>wrow(w,q&&FH.has(w.r)&&w.k!==q1.toLowerCase().replace(/ё/g,'е')?q1:'')).join('')}</ul>${list.length>shown.length?`<button class="more" id="more">Mehr anzeigen (${(list.length-shown.length).toLocaleString('de-AT')})</button>`:''}`:'<p class="empty">Nicht im Wörterbuch.</p>';
 }
 $('#dict').innerHTML=h;
}
// ---- word page (#w<rank>) ----
const FC={},wv=$('#wv'),wvc=$('#wvc');
const chunk=n=>FC[n]||(FC[n]=fetch(`forms/${n}.json?v=${DV}`).then(r=>{if(!r.ok)throw r.status;return r.json()}).catch(e=>{delete FC[n];throw e}));
const POSL={m:'Substantiv, männlich',f:'Substantiv, weiblich',n:'Substantiv, sächlich',p:'Substantiv, nur Plural',N:'Substantiv',vi:'Verb, unvollendet',vp:'Verb, vollendet',v:'Verb',a:'Adjektiv',x:'Wort'};
const CASE=[['Nominativ','кто? что?'],['Genitiv','кого? чего?'],['Dativ','кому? чему?'],['Akkusativ','кого? что?'],['Instrumental','кем? чем?'],['Präpositiv','о ком? о чём?']];
const stress=w=>(w.match(/[аеёиоуыэюя]/gi)||[]).length>1?w.replace(/'/,'\u0301').replace(/'/g,''):w.replace(/'/g,''); // no mark on one-syllable forms, one mark at most
const fm=s=>s?`<span data-s="${esc(s.split(',')[0].replace(/'/g,''))}">${esc(s.split(/(,\s*)/).map(stress).join(''))}</span>`:'–';
const tbl=(head,rows)=>`<div class="scroll"><table class="ft"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// personal pronouns have no forms in OpenRussian: all cases by hand, plus the н-forms after prepositions
const PRF={'я':["я","меня'","мне","меня'","мной, мно'ю","мне"],'ты':["ты","тебя'","тебе'","тебя'","тобо'й, тобо'ю","тебе'"],'он':["он","его'","ему'","его'","им","нём"],'оно':["оно'","его'","ему'","его'","им","нём"],
 'она':["она'","её","ей","её","ей, е'ю","ней"],'мы':["мы","нас","нам","нас","на'ми","нас"],'вы':["вы","вас","вам","вас","ва'ми","вас"],'они':["они'","их","им","их","и'ми","них"],'себя':["","себя'","себе'","себя'","собо'й","себе'"]};
const PRP={'я':["у меня'","ко мне","про меня'","со мной","обо мне"],'ты':["у тебя'","к тебе'","про тебя'","с тобо'й","о тебе'"],'он':["у него'","к нему'","про него'","с ним","о нём"],'оно':["у него'","к нему'","про него'","с ним","о нём"],
 'она':["у неё","к ней","про неё","с ней","о ней"],'мы':["у нас","к нам","про нас","с на'ми","о нас"],'вы':["у вас","к вам","про вас","с ва'ми","о вас"],'они':["у них","к ним","про них","с ни'ми","о них"],'себя':["у себя'","к себе'","про себя'","с собо'й","о себе'"]};
let PPF=null; // pronoun form → pronouns, for the search (меня → я)
const ppForms=n=>{if(!PPF){PPF=new Map();const skip=new Set(['у','к','ко','про','с','со','о','обо']);
 for(const k in PRF)for(const x of [...PRF[k],...PRP[k]].join(',').split(/[,\s]+/)){const f=nk(x.replace(/'/g,''));if(f&&f!==k&&!skip.has(f)){if(!PPF.has(f))PPF.set(f,[]);if(!PPF.get(f).includes(k))PPF.get(f).push(k)}}}
 return PPF.get(n)||[]};
const caseRow=i=>`${CASE[i][0]}<small>${CASE[i][1]}</small>`;
let fromList=false;
function openWord(r){fromList=true;location.hash='w'+r}
function closeWord(){if(fromList){fromList=false;history.back()}else location.hash=TABS[curTab]}
$('#wvb').onclick=closeWord;
function toggleSave(v){
 const k=v.dataset.save,c=v.dataset.cat;
 putWord(k,c,!S[c].includes(k));
 save();renderDict();renderSaved();wvSync(k);
}
const wvSync=k=>{wvc.querySelectorAll('[data-save],[data-pick]').forEach(b=>{if(b.dataset.save===k)b.outerHTML=svb(k,'saved','star');else if(b.dataset.pick===k)b.outerHTML=pkb(k,'star')})};
// second button: choose the lists for a word (all lists in one place instead of one icon each)
const inLists=k=>WLs().filter(([m])=>m!=='saved'&&S[m].includes(k)).length;
const pkb=(k,cls)=>{const n=inLists(k);return `<button class="${cls} pk${n?' on':''}" data-pick="${esc(k)}" aria-label="In Ordner legen" title="In Ordner legen">📁${n?`<i>${n}</i>`:''}</button>`};
// paste a whole list (Russian or German, one per line or comma-separated) into a folder
function openBulk(msg=''){const c=WLs().some(x=>x[0]===S.scat)?S.scat:'saved';
 $('#bkd').innerHTML=`<form data-bk><div class="hlph"><b>Liste einfügen</b><button type="button" class="wbx" data-hx aria-label="Schließen">✕</button></div><textarea id="bkt" placeholder="Wörter auf Russisch oder Deutsch, je Zeile eins oder mit Komma getrennt:&#10;кошка, дом, Hund, schön" autocomplete="off"></textarea><select id="bkf" aria-label="Ordner">${WLs().map(([m,l])=>`<option value="${m}"${m===c?' selected':''}>${esc(l)}</option>`).join('')}</select><button class="gstart">Wörter speichern</button>${msg}</form>`;
 if(!$('#bkd').open)$('#bkd').showModal();if(D===null)loadDict()}
async function bulkAdd(text,c){
 const toks=[...new Set(text.split(/[\n,;]+/).map(t=>t.trim()).filter(Boolean))].slice(0,300),ok=[],miss=[];
 for(const t of toks){const n=nk(t);let r=0;
  if(/[а-яё]/i.test(t)){r=DK.get(n);if(/^[а-я-]+$/.test(n)){await fxLoad(n.codePointAt(0));const f=FXC[n.codePointAt(0)]?.get(n)?.[0];if(f&&(!r||f<r))r=f}} // inflected form of a more frequent word wins: кошки → кошка
  else{const l0=lvl;lvl='';const res=search(t).slice(0,10),tl_=t.toLowerCase();r=(res.find(w=>w.dl.split(/[;,]/)[0].trim()===tl_)||res[0])?.r;lvl=l0} // German: the word whose first meaning it is (schön → красивый)
  const w=r&&D[r-1];if(w){putWord(w.k,c,true);ok.push(w.acc)}else miss.push(t)}
 save();renderSaved();renderDict();return {ok,miss};
}
$('#bkd').onclick=e=>{if(e.target===$('#bkd')||e.target.closest('[data-hx]'))$('#bkd').close()};
$('#bkd').onsubmit=async e=>{e.preventDefault();const t=$('#bkt').value,c=$('#bkf').value;if(!t.trim())return;
 if(!D||!D.length)return openBulk('<p class="hint">Wörterbuch wird noch geladen – gleich nochmal.</p>');
 const {ok,miss}=await bulkAdd(t,c);openBulk(`<p class="hint">✓ ${ok.length} gespeichert${ok.length?': '+esc(ok.slice(0,30).join(', '))+(ok.length>30?' …':''):''}.${miss.length?`<br>Nicht gefunden: ${esc(miss.join(', '))}`:''}</p>`)};
let pkK='';
function pickHTML(){const k=pkK,w=D[DK.get(k)-1];
 return `<div class="hlph"><b>${esc(w?.acc||k)} – in welche Ordner?</b><button class="wbx" data-hx aria-label="Schließen">✕</button></div><div class="pkl">${WLs().map(([m,l])=>{const on=S[m].includes(k);return `<button class="pkr${on?' on':''}" data-pk="${m}" aria-pressed="${on}"><span>${on?'✓':''}</span>${esc(l)}<small>${S[m].length}</small></button>`}).join('')}</div>${S.fold.length<FMAX?'<form class="pkn" data-pkn><input id="pkn" maxlength="24" placeholder="Neuer Ordner, z. B. Urlaub"><button>＋</button></form>':''}<p class="hint">„Alle“ enthält jedes gemerkte Wort. Ohne „Alle“ ist das Wort nirgends mehr gemerkt.</p>`}
function openPick(k){pkK=k;$('#pkd').innerHTML=pickHTML();$('#pkd').showModal()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(!b)return;e.stopPropagation();e.preventDefault();openPick(b.dataset.pick)},true); // before the row opens the word
$('#pkd').onclick=e=>{const d=$('#pkd');if(e.target===d||e.target.closest('[data-hx]'))return d.close();
 const r=e.target.closest('[data-pk]');if(!r)return;putWord(pkK,r.dataset.pk,!S[r.dataset.pk].includes(pkK));save();d.innerHTML=pickHTML()};
$('#pkd').onsubmit=e=>{e.preventDefault();const n=$('#pkn').value.trim().slice(0,24);if(!n)return;const id='f'+Date.now().toString(36);S.fold.push({id,n,e:''});S[id]=[];putWord(pkK,id,true);save();$('#pkd').innerHTML=pickHTML()};
$('#pkd').onclose=()=>{renderDict();renderSaved();wvSync(pkK)};
wvc.onclick=e=>{if(e.target.closest('[data-aiwgo]'))return aiwAsk(+$('#aiwd').dataset.r);const v=e.target.closest('[data-save]');if(v)return toggleSave(v);const s=e.target.closest('[data-s]');if(s)return say(s.dataset.s);const w=e.target.closest('[data-w]');if(w)openWord(+w.dataset.w)};
function route(){
 const m=location.hash.match(/^#w(\d+)$/);
 if(!m){if(!wv.hidden){wv.hidden=true;document.body.style.overflow=''}return}
 if(!D||!D.length){loadDict();return} // route() runs again once loaded
 showWord(+m[1]);
}
addEventListener('hashchange',route);
wvc.addEventListener('submit',e=>{if(!e.target.closest('[data-aiwq]'))return;e.preventDefault();const q=$('#aiwq').value.trim();if(q)aiwAsk(+$('#aiwd').dataset.r,q)});
// ---- AI explains a dictionary word (worker mode „word“); answers are kept on this device ----
let AIW={};try{AIW=JSON.parse(localStorage.getItem('poyekhali-aiw'))||{}}catch(e){}
const aiwKeep=()=>{const ks=Object.keys(AIW);if(ks.length>60)delete AIW[ks[0]];try{localStorage.setItem('poyekhali-aiw',JSON.stringify(AIW))}catch(e){}};
const mdl=t=>esc(t).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
let aiwBusy=false,aiwErr='';
function aiwHtml(w){
 const a=AIW[w.k];
 if(!a)return `<button class="aiwhy" data-aiwgo ${aiwBusy?'disabled':''}>${aiwBusy?'🤖 Denkt nach …':'🤖 Erklär mir das Wort'}</button>${aiwErr?`<p class="wfb">${esc(aiwErr)}</p>`:''}`;
 return `<h3 class="wsec">🤖 Erklärt von der KI</h3><div class="aiwt">${mdl(a.t)}</div>${(a.qa||[]).map(([q,x])=>`<p class="aiq">❓ ${esc(q)}</p><div class="aiwt">${mdl(x)}</div>`).join('')}
  ${aiwErr?`<p class="wfb">${esc(aiwErr)}</p>`:''}<form class="wsend" data-aiwq style="position:static;padding:8px 0 0"><input id="aiwq" placeholder="Noch eine Frage zum Wort …" autocomplete="off"><button ${aiwBusy?'disabled':''}>${aiwBusy?'…':'Fragen'}</button></form><p class="hint">Von einer KI erklärt – kann Fehler enthalten.</p>`;
}
async function aiwAsk(r,question){
 const w=D[r-1],box=$('#aiwd');if(!w||!box||aiwBusy)return;
 if(!AU){aiwErr='Für KI-Erklärungen bitte zuerst anmelden – Konto-Knopf oben auf der Seite „Lernen“.';box.innerHTML=aiwHtml(w);return}
 aiwBusy=true;aiwErr='';box.innerHTML=aiwHtml(w);
 try{const t=await token(),a=AIW[w.k];const res=await fetch(KI,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},
   body:JSON.stringify({mode:'word',word:w.bare,de:w.de,pos:POSL[w.p]||'',question:question||'',prev:question&&a?a.t:''})});
  const raw=await res.text(),j=(()=>{try{return JSON.parse(raw)}catch(e){return {}}})();if(!res.ok||!j.text)throw j.error||('Fehler '+res.status);
  if(question)(AIW[w.k].qa||=[]).push([question,j.text]);else AIW[w.k]={t:j.text,qa:[]};aiwKeep()}
 catch(e){aiwErr=typeof e==='string'?e:'Keine Verbindung zur KI.'}
 aiwBusy=false;const b=$('#aiwd');if(b&&+b.dataset.r===r)b.innerHTML=aiwHtml(w);
}
async function showWord(r){
 const w=D[r-1];if(!w)return;
 wv.hidden=false;document.body.style.overflow='hidden';wv.scrollTop=0;
 const head=`<div class="wh"><div><h2 class="wbig">${esc(w.acc)}</h2></div><div class="wha">${svb(w.k,'saved','star')}${pkb(w.k,'star')}<button class="spk lg" data-s="${esc(w.bare)}" aria-label="Anhören">${I.spk}</button></div></div><div class="wmeta"><span class="lv lv-${w.lv}">${w.lv}</span><span>${POSL[w.p]}</span>${w.lv==='Slang'?'':`<span class="wf">${bars(w.r)} Platz ${w.r.toLocaleString('de-AT')} von ${D.length.toLocaleString('de-AT')}</span>`}</div>`;
 wvc.innerHTML=head+'<p class="empty">Lade …</p>';
 let f=null;try{f=(await chunk(Math.floor((r-1)/500)))[(r-1)%500]}catch(e){}
 if(location.hash!=='#w'+r)return;
 let h=head+`<h3 class="wsec">Bedeutung</h3><ul class="mean">${(f?.de||w.de).split(';').map(x=>`<li>${esc(x.trim())}</li>`).join('')}</ul>`+(KI?`<div class="aiwd" id="aiwd" data-r="${r}">${aiwHtml(w)}</div>`:'');
 if(f?.ex?.length){const mark=(ru,t)=>esc(ru).replace(new RegExp(`(^|[^А-Яа-яЁё])(${esc(t).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})(?![А-Яа-яЁё])`),'$1<b>$2</b>');
  h+=`<h3 class="wsec">Beispiele</h3><ul class="list exs">${f.ex.map(e=>`<li><button class="spk" data-s="${esc(e[0])}" aria-label="Anhören">${I.spk}</button><div><span class="er">${mark(e[0],e[2])}</span><small>${esc(e[1])}</small></div></li>`).join('')}</ul>`}
 if(w.pt){h+=`<h3 class="wsec">Aspektpaar</h3><div class="pairs">${w.pt.split(',').map(x=>{const pr=DK.get(x.trim().toLowerCase().replace(/ё/g,'е'));return pr?`<button class="pair" data-w="${pr}">${esc(D[pr-1].acc)} <small>${w.p==='vi'?'vollendet':'unvollendet'}</small></button>`:`<span class="pair">${esc(x.trim())}</span>`}).join('')}</div>`}
 if(f?.t==='n'&&(f.sg||f.pl)){
  h+=`<h3 class="wsec">Deklination${f.indecl?' <small>unveränderlich</small>':f.anim?' <small>belebt</small>':''}</h3>`+tbl(['Fall','Singular','Plural'],CASE.map((c,i)=>[caseRow(i),fm(f.sg?.[i]),fm(f.pl?.[i])]));
 }else if(f?.t==='v'){
  if(f.pres)h+=`<h3 class="wsec">${w.p==='vp'?'Futur':'Präsens'}</h3>`+tbl(['Person','Form'],['я','ты','он / она','мы','вы','они'].map((p,i)=>[p,fm(f.pres[i])]));
  if(f.past)h+=`<h3 class="wsec">Vergangenheit</h3>`+tbl(['Wer','Form'],[['он (m.)',fm(f.past[0])],['она (f.)',fm(f.past[1])],['оно (n.)',fm(f.past[2])],['они (Pl.)',fm(f.past[3])]]);
  if(f.imp)h+=`<h3 class="wsec">Imperativ</h3>`+tbl(['','Form'],[['du',fm(f.imp[0])],['ihr / Sie',fm(f.imp[1])]]);
 }else if(PRF[w.k]){
  h+=`<h3 class="wsec">Alle Fälle</h3>`+tbl(['Fall','Form','mit Präposition'],CASE.map((c,i)=>[caseRow(i),fm(PRF[w.k][i]),i?fm(PRP[w.k][i-1]):'–']));
 }else if(f?.t==='a'){
  if(f.decl)h+=`<h3 class="wsec">Deklination</h3>`+tbl(['Fall','m.','f.','n.','Pl.'],CASE.map((c,i)=>[caseRow(i),...f.decl[i].map(fm)]));
  if(f.short)h+=`<h3 class="wsec">Kurzform</h3>`+tbl(['','m.','f.','n.','Pl.'],[['kurz',...f.short.map(fm)]]);
  if(f.comp||f.sup)h+=`<h3 class="wsec">Steigerung</h3>`+tbl(['','Form'],[['Komparativ',fm(f.comp)],['Superlativ',fm(f.sup)]].filter(r=>r[1]!=='–'));
 }
 if(!f)h+='<p class="empty">Formen konnten nicht geladen werden.</p>';
 h+=`<p class="src">Antippen einer Form spielt sie vor. Daten: OpenRussian.org, CC BY-SA 4.0${f?.ex?'. Beispielsätze: <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba.org</a>, CC BY 2.0 FR':''}.</p>`;
 wvc.innerHTML=h;
}
// ---- grammar tab (grammar.json, built from tools/grammar.txt) ----
let GR=null;
const LVN={A0:'Lesen lernen',A1:'Anfänger',A2:'Grundlagen',B1:'Mittelstufe',B2:'Gute Mittelstufe',C1:'Feinschliff: Lesen',C2:'Feinschliff: Stil'};
const LVC={A0:'#74b816',A1:'#2f9e68',A2:'#1f8f86',B1:'#3a7ee0',B2:'#5b63e0',C1:'#8a5fd8',C2:'#a8509f'};
// end of a level: final test over all its lessons, and all its mistakes in one round
const lvErr=lv=>Object.keys(S.err).filter(k=>k.startsWith('g-')&&GR.find(t=>t.id===k.slice(2))?.lvl===lv); // grammar lessons only, not Wortarten
function lvExtra(lv,ts){
 if(!ts.some(staged))return '';const ne=lvErr(lv).reduce((a,k)=>a+errN(k),0),d=S.done['lt-'+lv];
 return `<p class="rsub">Wiederholen und testen</p>${ne?`<button class="row cur" data-lerr="${lv}"><span class="st">🔁</span><div><b>Fehler wiederholen</b><small>${ne} Aufgaben aus ${lv}, die noch nicht sitzen</small></div>${chev}</button>`:''}${lvOpen(lv)?`<button class="row ${d?'done':'cur'}" data-lt="${lv}"><span class="st">${d?I.ok.replace('22','16').replace('22','16'):'🏁'}</span><div><b>Abschlusstest ${lv}</b><small>20 Aufgaben aus allen Lektionen · ab 80 % bestanden${gRes('lt-'+lv)}</small></div>${chev}</button>`:`<button class="row" disabled><span class="st">🔒</span><div><b>Abschlusstest ${lv}</b><small>Öffnet sich, wenn 80 % der Lektionen abgeschlossen sind: ${lvDone(lv)[0]} von ${lvDone(lv)[1]} (nötig: ${Math.ceil(lvDone(lv)[1]*.8)})</small></div></button>`}`;
}
function renderGram(){
 if($('#t-gram').hidden)return;
 if(!GR){$('#gram').innerHTML='<p class="empty">Wird geladen …</p>';fetch('grammar.json?v='+DV).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(g=>{GR=g;renderGram();if(wantTopic){openTopic(wantTopic);wantTopic=null}}).catch(()=>{$('#gram').innerHTML='<p class="empty">Grammatik konnte nicht geladen werden.</p>'});return}
 const done=GR.filter(t=>S.done['g-'+t.id]).length;
 $('#gcount').textContent=S.gmode==='ref'?'Deine gelernten Regeln, dazu Tabellen zum Nachschauen':S.gmode==='top'?'Die 2000 häufigsten Wörter, Wörter mit zwei Bedeutungen und Wurzelfamilien':S.gmode==='wa'?'Zehn Wortarten und zwei besondere Verbformen, nach Niveau A1–C2':`${GR.length} Themen von A0 bis B2, dazu Feinschliff · ${done} geschafft`;
 const seg=`<div class="seg" role="tablist">${[['lv','Niveau'],['wa','Wortarten'],['top','Wortschatz'],['ref','Regeln']].map(([m,l])=>`<button role="tab" aria-selected="${S.gmode===m||(!S.gmode&&m==='lv')}" data-gm="${m}">${l}</button>`).join('')}</div>`;
 if(S.gmode==='top'&&!TOP){TOP={cats:[],words:[]};fetch('top2000.json?v='+DV).then(r=>r.json()).then(x=>{TOP=x;renderGram()}).catch(()=>{})}
 if(S.gmode==='wa'&&!PRON){fetch('pronouns.json?v='+DV).then(r=>r.json()).then(x=>{PRON=x;renderGram()}).catch(()=>{PRON=[]})}
 if(S.gmode==='wa'&&!VF){VF=[];fetch('prefixes.json?v='+DV).then(r=>r.json()).then(x=>{VF=x;renderGram()}).catch(()=>{})}
 if(S.gmode==='wa'&&!WAL)loadWAL().then(renderGram);
 if(S.gmode==='top'&&!VF){VF=[];fetch('prefixes.json?v='+DV).then(r=>r.json()).then(x=>{VF=x;renderGram()}).catch(()=>{})}
 const wa=S.gmode==='wa'?waHTML():'';
 $('#gram').innerHTML=seg+(S.gmode==='ref'?refHTML():S.gmode==='top'?topHTML():S.gmode==='wa'?wa:`<div class="units">`+Object.keys(LVN).map(lv=>{const ts=GR.filter(t=>t.lvl===lv),n=ts.filter(t=>S.done['g-'+t.id]).length;
  return `${lv==='C1'?`<p class="hint cnote">💬 Mit B2 kommst du im Alltag gut zurecht. C1 und C2 schafft man nicht mit einer App allein – dafür braucht es viel Reden und Zuhören: Gespräche, Filme, Bücher. Die Themen hier helfen beim Lesen und Verstehen.</p>`:''}<section class="card unit${waOpen===lv?' open':''}" style="--c:${LVC[lv]}"><button class="uh wah" data-wao="${lv}" aria-expanded="${waOpen===lv}"><span class="ic">${lv}</span><div><h2>${LVN[lv]}</h2><p>${ts.length} Themen</p></div><span class="cnt">${n}/${ts.length}</span>${chev}</button>${waOpen!==lv?'':`<div class="rows">${ts.map(t=>{const d=S.done['g-'+t.id];
   if(staged(t))return `<button class="row ${d?'done':'cur'}" data-g="${t.id}"><span class="st">${d?I.ok.replace('22','16').replace('22','16'):''}</span><div style="flex:1"><b>${esc(t.title)}</b>${t.desc?`<small>${esc(t.desc)}</small><br>`:''}<small>⏱ ${tMin(t)} Min · ${STATN[tStat(t)]}${errTag('g-'+t.id)}</small>${pbar(tPct(t))}</div>${chev}</button>`;
   return `<button class="row ${d?'done':'cur'}" data-g="${t.id}"><span class="st">${d?I.ok.replace('22','16').replace('22','16'):''}</span><div><b>${esc(t.title)}</b><small>${d?stars(d):t.ex.length+' Übungen'}${errTag('g-'+t.id)}</small></div>${chev}</button>`}).join('')}${lvExtra(lv,ts)}</div>`}</section>`}).join('')+'</div>');
}
// mix: half multiple choice, the rest typed – the ending only when all forms share a stem (Вен|е, Вен|у …)
const stemLen=x=>{if(/[\s-]/.test(x.ok))return 0;let n=x.ok.length;for(const w of x.wr){let i=0;while(i<n&&i<w.length&&x.ok[i].toLowerCase()===w[i].toLowerCase())i++;n=i}return n>=2&&x.ok.length-n<=4&&x.ok.length>n?n:0};
function gramEx(x){
 if(x.w)return {t:'gap',who:1,g:[x.full,x.ok,x.wr,'',x.rule],p:[x.full,'',x.de,x.rule]}; // Wer tut was?: read the sentence, pick the meaning
 if(x.b)return {t:'build',p:[x.full,'',x.de,x.rule],alt:x.alt}; // sentence building: any listed word order counts
 if(x.rd)return {t:'type',rd:1,p:[x.full,'',x.de,x.rule],alt:x.alt}; // translate Russian → German, typed
 if(x.tx)return {t:'gap',tx:1,g:[x.text,x.ok,x.wr,x.q,x.rule],p:[x.text,'',x.q+' → '+x.ok,x.rule]}; // read a short text, answer a question
 if(x.fx)return {t:'fix',bad:x.bad,idx:x.idx,nw:x.n||1,g:[x.ru,x.ok,x.wr,x.de,x.rule],p:[x.full,'',x.de,x.rule]}; // find the wrong word, then pick the right form
 if(x.fm)return {t:'gapt',form:1,g:[x.task+' = _',x.ok,[],'',x.rule],p:[x.ok,'',x.task,x.rule],alt:x.alt,end:0}; // build the form yourself
 if(x.fr)return {t:'type',fr:1,p:[x.full,'',x.de,x.rule],alt:x.alt}; // own answer: several right ones
 // typing the whole word needs to know which word: only with a hint (the dictionary form); otherwise just the ending
 const n=stemLen(x),k=pick(['gap',x.hint?'word':'end','end',x.hint?'word':'end']); // writing first: 3 of 4 typed
 const g=[x.ru,x.ok,shuf(x.wr).slice(0,3),x.de,x.rule,x.hint],p=[x.full,'',x.de,x.rule];
 return k==='word'||(k==='end'&&n)?{t:'gapt',g,p,end:k==='end'?n:0}:{t:'gap',g,p};
}
// translate the whole sentence from German, no options: q.tr = free word order and small typos count, alt = other correct versions
const trEx=x=>({t:'type',tr:1,p:[x.full,'',x.de,x.rule],alt:x.alt});
// a rule text like „с + Instrumental“ needs that grammar topic: such exercises only come once the topic is done
const NEED=[[/Genitiv (Mehrzahl|Plural)/,'B1-10'],[/Zukunft|vollendet/,'A2-5'],[/Instrumental/,'A2-4'],[/Dativ/,'A2-3'],[/(у|нет) \+ Genitiv|у (меня|тебя|вас) (\(?есть)/,'A1-9'],[/Genitiv/,'A2-2'],[/Vergangenheit/,'A2-1'],[/Imperativ|Verbot/,'B1-3'],[/Zeitspanne|через|назад/,'B1-8'],
 [/wohin|woher/,'A2-7'],[/ехать|идти|zu Fuß|Verkehrsmittel/,'A2-6'],[/нрав/,'A2-11'],[/Präpositiv/,'A1-4'],[/Akkusativ/,'A1-5'],[/Wochentag/,'A1-20'],[/го́?да|лет\b|2–4|ab 5/i,'A1-15'],[/(я|ты|он) буд|бу́?дешь|будет/,'A1-9'],
 [/→ (мой|моя|моё|мои|твой|твоя|твоё|наш|ваш)(?![а-я])/,'A1-13'],[/Nominativ (männlich|weiblich|sächlich|Mehrzahl)|^ *(weiblich|sächlich) *$|-(ый|ий|ой|ая|яя|ое|ее|ые|ие)(?![а-я])/,'A1-8'],[/Adverb|Form auf -о/,'A1-17'],[/Infinitiv|хочу|мочь/,'A1-10'],
 [/-Form|Endung|(я|ты|мы|вы|он|они) → |^(я|ты|мы|вы|он|она|они) [а-я]+\.?$/,'A1-3'],[/Mehrzahl/,'A1-2']];
// every case named in „Dativ / Präpositiv Singular“ must be done; Nominativ alone never needs a topic
const known=r=>(r||'').replace(/\u0301/g,'').split('/').every(x=>{const t=NEED.find(([k])=>k.test(x));return !t||!!S.done['g-'+t[1]]});
const sentOK=x=>x.need?!!S.done['g-'+x.need]:known(x.rule);
const BEG=l=>/^A/.test(l||''); // A1/A2: no whole sentences to write or copy
const gramMix=(ex,lvl)=>ex.map((x,i)=>i%5<2&&!x.w&&!x.b&&!x.fx&&!x.fm&&!x.fr&&!x.tx&&!x.rd&&!BEG(lvl)?trEx(x):gramEx(x)); // only plain gap sentences become translations // from B1: 4 of 10 written in full
const gv=$('#gv'),gvc=$('#gvc');
// staged lessons (A1 first): Stufe 1–3 + Abschlusstest; done = test passed (≥ 80 %)
const STG=['s1','s2','s3','t'],STN={s1:'Stufe 1 · Grundlagen',s2:'Stufe 2 · Anwendung',s3:'Stufe 3 · Vertiefung',t:'Abschlusstest'},STATN=['Nicht begonnen','In Bearbeitung','Abgeschlossen'];
const staged=t=>t.ex.some(x=>x.s),tMin=t=>t.min||Math.round(5+t.ex.length*.6),tParts=t=>STG.filter(k=>S.done[`g-${t.id}-${k}`]).length;
const tStat=t=>S.done['g-'+t.id]?2:tParts(t)||STG.some(k=>S.runs[`g-${t.id}-${k}`])||S.runs['g-'+t.id]?1:0,tPct=t=>S.done['g-'+t.id]?100:Math.round(tParts(t)/4*100);
const pbar=p=>`<span class="pbar"><i style="width:${p}%"></i></span>`,gRes=id=>S.gres?.[id]?` · bestes Ergebnis ${S.gres[id].best} %`:'';
// the final tests open only once earned: lesson test after all three stages with ≥ 80 %, level test after 80 % of its lessons
const stOK=(t,k)=>(S.gres?.[`g-${t.id}-${k}`]?.best||0)>=80,testOpen=t=>!!S.done['g-'+t.id]||['s1','s2','s3'].every(k=>stOK(t,k));
const lvDone=lv=>{const ts=GR.filter(t=>t.lvl===lv&&staged(t));return [ts.filter(t=>S.done['g-'+t.id]).length,ts.length]},lvOpen=lv=>{const [d,n]=lvDone(lv);return n>0&&d>=Math.ceil(n*.8)};
function stageStart(t,k){
 if(k==='t'&&!testOpen(t))return;
 const xs=t.ex.filter(x=>String(x.s)===(k==='t'?'t':k.slice(1)));gv.hidden=true;
 start(-1,{id:`g-${t.id}-${k}`,src:'g-'+t.id,topic:t.id,distr:t.ex.flatMap(x=>x.wr||[]).filter(x=>!x.includes(' ')),test:k==='t',noFill:1,title:`${t.title} · ${STN[k]}`,u:{name:t.title,c:tLvC(t),p:t.ex.filter(x=>x.b).map(x=>[x.full])},items:[],extra:gramMix(xs,t.lvl)});
}
function levelTest(lv){
 if(!lvOpen(lv))return;
 const xs=shuf(GR.filter(t=>t.lvl===lv&&staged(t)).flatMap(t=>t.ex.filter(x=>x.s==='t'))).slice(0,20);if(!xs.length)return;
 start(-1,{id:'lt-'+lv,lvTest:lv,distr:xs.flatMap(x=>x.wr||[]).filter(x=>!x.includes(' ')),test:1,noFill:1,title:`Abschlusstest ${lv}`,u:{name:'Abschlusstest '+lv,c:LVC[lv],p:[]},items:[],extra:xs.map(gramEx)});
}
function lessonHTML(t){
 const st=tStat(t),tb=t.table.length?tbl(t.table[0].map(esc),t.table.slice(1).map(r=>r.map(esc))).replace('class="ft"','class="ft wrap"'):'';
 const bsp=(t.bsp||t.ex.filter(x=>x.s===1).slice(0,3).map(x=>[x.full,x.de]));
 const stage=k=>{const id=`g-${t.id}-${k}`,d=S.done[id],run=S.runs[id],n=t.ex.filter(x=>String(x.s)===(k==='t'?'t':k.slice(1))).length;
  if(k==='t'&&!testOpen(t))return `<button class="gstart gstage" disabled><span>🔒 ${STN[k]}</span><small>gesperrt</small></button><p class="gmeta">Der Test öffnet sich, sobald du jede Stufe mit mindestens 80 % geschafft hast: ${['s1','s2','s3'].map((s,i)=>`Stufe ${i+1} ${S.gres?.[`g-${t.id}-${s}`]?.best??0} %${stOK(t,s)?' ✓':''}`).join(' · ')}.</p>`;
  return `<button class="gstart gstage${d&&(k==='t'||stOK(t,k))?' done':''}" data-gst="${k}"><span>${d&&(k==='t'||stOK(t,k))?'✓ ':''}${STN[k]}</span><small>${run?`weiter · ${run.qi} von ${run.Q.length}`:S.gres?.[id]?S.gres[id].best+' %'+(k!=='t'&&!stOK(t,k)?' – 80 % nötig':''):n+' Aufgaben'}</small></button>`};
 return `<p class="gdesc">${esc(t.desc||'')}</p>${t.goals?`<h3 class="wsec">Lernziele</h3><ul class="glist">${t.goals.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>`:''}${t.why?`<p class="gp"><b>Warum ist das wichtig?</b> ${esc(t.why)}</p>`:''}
 <p class="gmeta">⏱ ca. ${tMin(t)} Minuten · ${STATN[st]} · ${tPct(t)} %</p>${pbar(tPct(t))}
 <h3 class="wsec">Theorie</h3>${t.text.map(p=>`<p class="gp">${esc(p)}</p>`).join('')}${tb}
 <h3 class="wsec">Beispiele</h3>${bsp.map(([r,d])=>`<div class="gex"><button class="spk" data-s="${esc(r)}" aria-label="Anhören">${I.spk}</button><strong lang="ru">${esc(r)}</strong><span>${esc(d)}</span></div>`).join('')}
 ${t.err?`<h3 class="wsec">Typische Fehler</h3>${t.err.map(([f,r,e])=>`<div class="gerr"><span class="gb" lang="ru">✗ ${esc(f)}</span><span class="gg" lang="ru">✓ ${esc(r)}</span><small>${esc(e)}</small></div>`).join('')}`:''}
 <h3 class="wsec">Übungen</h3>${['s1','s2','s3'].map(stage).join('')}
 <h3 class="wsec">Abschlusstest</h3><p class="gmeta">Ab 80 % richtig ist die Lektion abgeschlossen.</p>${stage('t')}${errN('g-'+t.id)?`<button class="gstart gtr" data-gerr="${t.id}">🔁 ${errN('g-'+t.id)} Fehler wiederholen</button>`:''}`;
}
function openTopic(id){
 delete gvc.dataset.ln;$('#gvb').textContent='‹ Grammatik';
 const t=topicById(id);if(!t){if(!WAL&&/^(n|v|a|p|z|x|r|k|t|i|pc|dp)-[ABC][12]$/.test(id))loadWAL().then(()=>WAL.length&&openTopic(id));return}
 history.replaceState(null,'','#g-'+id);
 gv.style.setProperty('--c',tLvC(t));gv.hidden=false;document.body.style.overflow='hidden';gv.scrollTop=0;
 const tb=t.table.length?tbl(t.table[0].map(esc),t.table.slice(1).map(r=>r.map(esc))).replace('class="ft"','class="ft wrap"'):''; // grammar tables wrap, no sideways scrolling on phones
 gvc.innerHTML=`<div class="wmeta" style="margin-top:4px"><span class="lv lv-${t.lvl}">${t.lvl==='V'?'Verb':t.lvl==='W'?'Wurzel':t.lvl}</span><span>${tLvN(t)}</span></div><h2 class="wbig gt">${esc(t.title)}</h2>${staged(t)?lessonHTML(t):`${t.text.map(p=>`<p class="gp">${esc(p)}</p>`).join('')}${tb}<h3 class="wsec">Beispiel</h3><div class="gex"><strong>${esc(t.ex[0].full)}</strong><span>${esc(t.ex[0].de)}</span></div><button class="gstart" data-gp="${t.id}">${S.runs['g-'+t.id]?`Weitermachen · ${S.runs['g-'+t.id].qi} von ${S.runs['g-'+t.id].Q.length}`:t.ex.length+' Übungen starten'}</button><button class="gstart gtr" data-gtr="${t.id}">✍️ Alle Sätze selbst übersetzen</button>`}`;gvc.dataset.t=t.id;
}
function closeTopic(){gv.hidden=true;document.body.style.overflow='';if(gvc.dataset.ln){delete gvc.dataset.ln;history.replaceState(null,'','#lernen');return renderHome()}history.replaceState(null,'','#grammatik');renderGram()}
$('#gvb').onclick=closeTopic;
$('#gram').addEventListener('input',e=>{if(e.target.id!=='refq')return;refQ=e.target.value;$('#refl').innerHTML=refAll()}); // only the list changes: the keyboard stays open
$('#gram').onclick=e=>{const gm=e.target.closest('[data-gm]');if(gm){S.gmode=gm.dataset.gm;save();return renderGram()}const rh=e.target.closest('[data-ref]');if(rh){const i=+rh.dataset.ref;refOpen=refOpen===i?-1:i;if(refQ){refQ='';}return renderGram()}const ro=e.target.closest('[data-rxo]');if(ro){rxOpen=rxOpen===ro.dataset.rxo?'':ro.dataset.rxo;refQ='';return renderGram()}
 const rsc=e.target.closest('.rtc');if(rsc)return say(rsc.dataset.s,.8);
 const tp=e.target.closest('[data-top]');if(tp)return topPreview(tp.dataset.top);if(e.target.closest('[data-asp]'))return openAsp();const wl=e.target.closest('[data-walv]');if(wl){S.waLv=wl.dataset.walv;save();return renderGram()}const wo=e.target.closest('[data-wao]');if(wo){waOpen=waOpen===wo.dataset.wao?'':wo.dataset.wao;renderGram();return $(`[data-wao="${wo.dataset.wao}"]`)?.scrollIntoView({block:'nearest'})}const w=e.target.closest('[data-wa]');if(w){const [k,i]=w.dataset.wa.split(':');return k==='f'?openTopic('V-'+(+i+1)):k==='w'?openTopic('W-'+(+i+1)):practiceWA(k,+i,w)}const lt=e.target.closest('[data-lt]');if(lt)return levelTest(lt.dataset.lt);const le=e.target.closest('[data-lerr]');if(le)return practiceErr('lv:'+le.dataset.lerr);const b=e.target.closest('[data-g]');if(b)openTopic(b.dataset.g)};
// ---- „Nachschlagen“: grammar tables and lists for quick lookup (search ignores stress marks and ё) ----
const RT=(rows,cap)=>`<div class="rtw"><table class="rt">${cap?`<caption>${cap}</caption>`:''}${rows.map((r,i)=>`<tr>${r.map((c,j)=>{const tg=i===0||j===0?'th':'td',cy=/[а-яё]/i.test(c);return `<${tg}${cy&&i>0?` class="rtc" data-s="${esc(c.replace(/\(.*?\)|\/.*$/g,'').trim())}"`:''}>${c}</${tg}>`}).join('')}</tr>`).join('')}</table></div>`;
const REF=[
 {t:'Die 6 Fälle',k:'kasus fall падеж nominativ genitiv dativ akkusativ instrumental präpositiv frage',h:RT([['Fall','Frage','Wofür?'],['Именительный<br><small>Nominativ</small>','кто? что?','Subjekt: <i>Ма́ма до́ма.</i>'],['Родительный<br><small>Genitiv</small>','кого́? чего́?','„von“, у меня́ нет …, nach Mengen und Zahlen ab 5; у, из, от, без, для, до, по́сле, о́коло'],['Да́тельный<br><small>Dativ</small>','кому́? чему́?','„wem“: <i>Мне нра́вится</i>, <i>мне хо́лодно</i>; к, по'],['Вини́тельный<br><small>Akkusativ</small>','кого́? что?','direktes Objekt; в/на + wohin?; че́рез, про'],['Твори́тельный<br><small>Instrumental</small>','кем? чем?','„mit“: с, за, под, над, пе́ред, ме́жду; <i>рабо́тать врачо́м</i>'],['Предло́жный<br><small>Präpositiv</small>','о ком? о чём?','в/на + wo?; о (über)']])},
 {t:'Personalpronomen in allen Fällen',k:'personalpronomen pronomen ich du er sie wir ihr местоимения меня мне тебя его ему её ей нас вам их им nominativ genitiv dativ akkusativ instrumental präpositiv fälle',h:RT([['','Nom.','Gen./Akk.','Dat.','Instr.','Präp.'],['ich','я','меня́','мне','мной','мне'],['du','ты','тебя́','тебе́','тобо́й','тебе́'],['er / es','он / оно́','его́','ему́','им','нём'],['sie','она́','её','ей','ей','ней'],['wir','мы','нас','нам','на́ми','нас'],['ihr / Sie','вы','вас','вам','ва́ми','вас'],['sie (Pl.)','они́','их','им','и́ми','них']])+'<p>Nach einer Präposition bekommen он, она́, оно́, они́ ein <b>н-</b>: у него́, к ней, с ни́ми, о нём.</p>'},
 {t:'Possessivpronomen (mein, dein …)',k:'possessiv besitz mein dein unser euer sein ihr мой твой наш ваш его её их свой',h:RT([['','m','f','n','Pl.'],['mein','мой','моя́','моё','мои́'],['dein','твой','твоя́','твоё','твои́'],['unser','наш','на́ша','на́ше','на́ши'],['euer / Ihr','ваш','ва́ша','ва́ше','ва́ши'],['sein / ihr / ihr (Pl.)','его́ / её / их','его́ / её / их','его́ / её / их','его́ / её / их']])+'<p>его́, её, их ändern sich nie. <b>свой</b> = „sein eigenes“, wenn es zum Subjekt gehört: <i>Он лю́бит свою́ соба́ку.</i></p>'},
 {t:'Substantive: Endungen Singular',k:'substantiv nomen endung singular deklination стол окно мама дверь nominativ genitiv dativ akkusativ instrumental präpositiv fälle',h:RT([['','m (стол)','n (окно́)','f -а (ма́ма)','f -ь (дверь)'],['Nom.','стол','окно́','ма́ма','дверь'],['Gen.','стола́','окна́','ма́мы','две́ри'],['Dat.','столу́','окну́','ма́ме','две́ри'],['Akk.','стол<br><small>belebt: бра́та</small>','окно́','ма́му','дверь'],['Instr.','столо́м','окно́м','ма́мой','две́рью'],['Präp.','столе́','окне́','ма́ме','две́ри']])+'<p>Nach г, к, х, ж, ш, щ, ч schreibt man <b>и</b> statt ы (кни́ги). Nach ж, ш, щ, ч, ц wird unbetontes о zu <b>е</b> (с му́жем).</p>'},
 {t:'Substantive: Endungen Plural',k:'substantiv nomen plural mehrzahl endung столы окна nominativ genitiv dativ akkusativ instrumental präpositiv fälle',h:RT([['','m (стол)','n (окно́)','f -а (ма́ма)','f -ь (дверь)'],['Nom.','столы́','о́кна','ма́мы','две́ри'],['Gen.','столо́в','о́кон','мам','двере́й'],['Dat.','стола́м','о́кнам','ма́мам','дверя́м'],['Akk.','столы́','о́кна','мам <small>(belebt)</small>','две́ри'],['Instr.','стола́ми','о́кнами','ма́мами','дверя́ми'],['Präp.','стола́х','о́кнах','ма́мах','дверя́х']])+'<p>Dativ, Instrumental und Präpositiv sind im Plural für alle gleich: -ам, -ами, -ах (-ям, -ями, -ях).</p>'},
 {t:'Adjektive: Endungen',k:'adjektiv eigenschaft endung новый новая новое новые nominativ genitiv dativ akkusativ instrumental präpositiv fälle',h:RT([['','m','n','f','Pl.'],['Nom.','но́вый','но́вое','но́вая','но́вые'],['Gen.','но́вого','но́вого','но́вой','но́вых'],['Dat.','но́вому','но́вому','но́вой','но́вым'],['Akk.','= Nom./Gen.','но́вое','но́вую','= Nom./Gen.'],['Instr.','но́вым','но́вым','но́вой','но́выми'],['Präp.','но́вом','но́вом','но́вой','но́вых']])+'<p>Betonte Endung im Nominativ m: -о́й (большо́й, молодо́й). „-ого“ spricht man „-owa“.</p>'},
 {t:'Verben: Gegenwart',k:'verb präsens gegenwart konjugation делать говорить e i 1 2',h:RT([['','1. Konj. (де́лать)','2. Konj. (говори́ть)'],['я','де́лаю','говорю́'],['ты','де́лаешь','говори́шь'],['он / она́','де́лает','говори́т'],['мы','де́лаем','говори́м'],['вы','де́лаете','говори́те'],['они́','де́лают','говоря́т']])+'<p>Die meisten Verben auf -ить gehören zur 2. Konjugation (-ишь, -ит, -ят), fast alle anderen zur 1. (-ешь, -ет, -ют).</p>'},
 {t:'Wichtige unregelmäßige Verben',k:'unregelmäßig verb хотеть есть идти ехать мочь жить дать быть wollen essen gehen fahren können',h:RT([['','хоте́ть<br><small>wollen</small>','мочь<br><small>können</small>','есть<br><small>essen</small>','идти́<br><small>gehen</small>','е́хать<br><small>fahren</small>'],['я','хочу́','могу́','ем','иду́','е́ду'],['ты','хо́чешь','мо́жешь','ешь','идёшь','е́дешь'],['он','хо́чет','мо́жет','ест','идёт','е́дет'],['мы','хоти́м','мо́жем','еди́м','идём','е́дем'],['вы','хоти́те','мо́жете','еди́те','идёте','е́дете'],['они́','хотя́т','мо́гут','едя́т','иду́т','е́дут']])},
 {t:'Vergangenheit',k:'vergangenheit präteritum past был была было были делал',h:RT([['','m','f','n','Pl.'],['де́лать','де́лал','де́лала','де́лало','де́лали'],['быть','был','была́','бы́ло','бы́ли'],['идти́','шёл','шла','шло','шли'],['мочь','мог','могла́','могло́','могли́'],['есть','ел','е́ла','е́ло','е́ли']])+'<p>Infinitiv ohne -ть + <b>-л, -ла, -ло, -ли</b>. Die Form richtet sich nach dem Geschlecht, nicht nach der Person: <i>я была́</i> (eine Frau), <i>я был</i> (ein Mann).</p>'},
 {t:'Zukunft',k:'zukunft futur буду будешь werden',h:RT([['','быть','imperfektiv'],['я','бу́ду','бу́ду чита́ть'],['ты','бу́дешь','бу́дешь чита́ть'],['он','бу́дет','бу́дет чита́ть'],['мы','бу́дем','бу́дем чита́ть'],['вы','бу́дете','бу́дете чита́ть'],['они́','бу́дут','бу́дут чита́ть']])+'<p>Perfektive Verben bilden die Zukunft einfach mit den Präsens-Endungen: <i>я прочита́ю</i> = ich werde (fertig) lesen.</p>'},
 {t:'Aspekt: imperfektiv / perfektiv',k:'aspekt imperfektiv perfektiv paar vollendet делать сделать',h:'<p><b>Imperfektiv</b>: Vorgang, Wiederholung, Gewohnheit – <i>Я чита́ю.</i> <b>Perfektiv</b>: einmal, abgeschlossen, Ergebnis – <i>Я прочита́л кни́гу.</i></p>'+RT([['Deutsch','imperfektiv','perfektiv'],['machen','де́лать','сде́лать'],['lesen','чита́ть','прочита́ть'],['schreiben','писа́ть','написа́ть'],['sagen','говори́ть','сказа́ть'],['kaufen','покупа́ть','купи́ть'],['nehmen','брать','взять'],['sehen','ви́деть','уви́деть'],['anrufen','звони́ть','позвони́ть'],['geben','дава́ть','дать'],['verstehen','понима́ть','поня́ть']])},
 {t:'Bewegungsverben',k:'bewegung gehen fahren fliegen идти ходить ехать ездить лететь летать',h:'<p>Die erste Form ist <b>gerichtet</b> (jetzt, in eine Richtung), die zweite <b>ungerichtet</b> (hin und zurück, regelmäßig, allgemein).</p>'+RT([['Deutsch','gerichtet','ungerichtet'],['gehen (zu Fuß)','идти́','ходи́ть'],['fahren','е́хать','е́здить'],['fliegen','лете́ть','лета́ть'],['laufen, rennen','бежа́ть','бе́гать'],['schwimmen','плыть','пла́вать'],['tragen','нести́','носи́ть']])+'<p><i>Я иду́ в магази́н.</i> (jetzt) – <i>Я ча́сто хожу́ в магази́н.</i> (oft)</p>'},
 {t:'Präpositionen und ihre Fälle',k:'präposition fall в на с у из к о по без для от до через за под над',h:RT([['Präposition','Fall','Bedeutung'],['в / на','Präp.','in, auf – wo? <i>в Москве́</i>'],['в / на','Akk.','in, nach – wohin? <i>в Москву́</i>'],['у','Gen.','bei; у меня́ (есть) = ich habe'],['из / с','Gen.','aus, von – woher?'],['от','Gen.','von (Person)'],['без','Gen.','ohne'],['для','Gen.','für'],['до','Gen.','bis'],['по́сле','Gen.','nach (zeitlich)'],['к','Dat.','zu (Person, Richtung)'],['по','Dat.','entlang, per, im (Fernsehen)'],['с','Instr.','mit'],['за / пе́ред','Instr.','hinter / vor'],['под / над','Instr.','unter / über'],['ме́жду','Instr.','zwischen'],['о / об','Präp.','über (sprechen über)'],['че́рез','Akk.','durch, in (zeitlich: in 5 Minuten)']])},
 {t:'Fragewörter',k:'frage fragewort wer was wo wohin woher wann warum wie wieviel welcher кто что где куда откуда когда почему как сколько какой чей',h:RT([['Russisch','Deutsch'],['кто?','wer?'],['что?','was?'],['где?','wo?'],['куда́?','wohin?'],['отку́да?','woher?'],['когда́?','wann?'],['почему́?','warum?'],['заче́м?','wozu?'],['как?','wie?'],['ско́лько?','wie viel?'],['како́й? (кака́я, како́е)','welcher? was für ein?'],['чей? (чья, чьё, чьи)','wessen?']])},
 {t:'Zahlen',k:'zahl zahlen nummer eins zwei drei один два три десять сто тысяча',h:RT([['','','',''],['1 оди́н','6 шесть','11 оди́ннадцать','20 два́дцать'],['2 два','7 семь','12 двена́дцать','30 три́дцать'],['3 три','8 во́семь','13 трина́дцать','40 со́рок'],['4 четы́ре','9 де́вять','15 пятна́дцать','50 пятьдеся́т'],['5 пять','10 де́сять','19 девятна́дцать','100 сто'],['0 ноль','1000 ты́сяча','200 две́сти','500 пятьсо́т']])+'<p>Nach Zahlen: <b>1</b> + Nom. Sg. (оди́н рубль), <b>2–4</b> + Gen. Sg. (два рубля́), <b>5–20</b> + Gen. Pl. (пять рубле́й). Ab 21 entscheidet die letzte Ziffer.</p>'},
 {t:'Zahl + Wort (Jahr, Rubel, Stunde)',k:'jahre alter rubel uhr stunde год года лет рубль час часа часов',h:RT([['','1','2–4','5–20'],['Jahr','год','го́да','лет'],['Rubel','рубль','рубля́','рубле́й'],['Stunde','час','часа́','часо́в'],['Minute','мину́та','мину́ты','мину́т'],['Euro','е́вро','е́вро','е́вро']])+'<p>Alter: <i>Мне два́дцать лет.</i> Uhrzeit: <i>Ско́лько вре́мени? – Три часа́.</i> Um 3: <i>в три часа́</i>.</p>'},
 {t:'Wochentage',k:'wochentag tag montag dienstag понедельник вторник среда четверг пятница суббота воскресенье',h:RT([['Deutsch','Russisch','am …'],['Montag','понеде́льник','в понеде́льник'],['Dienstag','вто́рник','во вто́рник'],['Mittwoch','среда́','в сре́ду'],['Donnerstag','четве́рг','в четве́рг'],['Freitag','пя́тница','в пя́тницу'],['Samstag','суббо́та','в суббо́ту'],['Sonntag','воскресе́нье','в воскресе́нье']])},
 {t:'Monate',k:'monat jänner januar februar месяц январь февраль март апрель май июнь июль август сентябрь октябрь ноябрь декабрь',h:RT([['Deutsch','Russisch','im …'],['Jänner','янва́рь','в январе́'],['Februar','февра́ль','в феврале́'],['März','март','в ма́рте'],['April','апре́ль','в апре́ле'],['Mai','май','в ма́е'],['Juni','ию́нь','в ию́не'],['Juli','ию́ль','в ию́ле'],['August','а́вгуст','в а́вгусте'],['September','сентя́брь','в сентябре́'],['Oktober','октя́брь','в октябре́'],['November','ноя́брь','в ноябре́'],['Dezember','дека́брь','в декабре́']])},
 {t:'Haben, mögen, Alter, Gefühle',k:'haben mögen gefallen у меня есть нравится люблю мне холодно alter',h:RT([['Deutsch','Russisch'],['Ich habe einen Bruder.','У меня́ есть брат.'],['Ich habe keine Zeit.','У меня́ нет вре́мени. <small>(нет + Gen.)</small>'],['Mir gefällt Moskau.','Мне нра́вится Москва́. <small>(Nom.)</small>'],['Ich liebe dich.','Я тебя́ люблю́. <small>(Akk.)</small>'],['Mir ist kalt.','Мне хо́лодно.'],['Mir ist langweilig.','Мне ску́чно.'],['Ich bin 25.','Мне два́дцать пять лет.'],['Ich muss …','Мне на́до … / Я до́лжен (должна́) …'],['Man darf (nicht) …','Мо́жно … / Нельзя́ …']])},
 {t:'Imperativ (Befehlsform)',k:'imperativ befehl bitte mach читай говори давай',h:RT([['Infinitiv','du','Sie / ihr'],['чита́ть','чита́й','чита́йте'],['говори́ть','говори́','говори́те'],['сиде́ть','сиди́','сиди́те'],['дать','дай','да́йте'],['идти́','иди́','иди́те'],['дава́ть','дава́й …!','дава́йте …!']])+'<p><i>Дава́й пойдём!</i> = Gehen wir! Höflich mit пожа́луйста: <i>Скажи́те, пожа́луйста …</i></p>'},
 {t:'Reflexive Verben (-ся)',k:'reflexiv sich ся сь учиться нравиться',h:RT([['','учи́ться (lernen, studieren)'],['я','учу́сь'],['ты','у́чишься'],['он / она́','у́чится'],['мы','у́чимся'],['вы','у́читесь'],['они́','у́чатся']])+'<p>Nach Konsonant <b>-ся</b>, nach Vokal <b>-сь</b>. Wie deutsches „sich“: <i>одева́ться</i> = sich anziehen.</p>'}
];
const refN=t=>t.toLowerCase().replace(/́/g,'').replace(/ё/g,'е').replace(/<[^>]+>/g,' ');
let refQ='',refOpen=0;
const refHTML=()=>`<div class="refs"><input id="refq" type="search" placeholder="Suchen: Instrumental, мне, Zahlen …" value="${esc(refQ)}" autocomplete="off"></div><div id="refl">${refAll()}</div>`;
// „Meine Regeln“: every rule already shown in a lesson (S.seen) and every finished grammar topic, to look up again
let rxOpen='';
function myRules(inLesson){
 const q=refN(refQ.trim()),rx=Object.keys(S.seen).filter(k=>RX[k]&&(!q||refN(RX[k][0]+' '+RX[k][1]).includes(q)));
 const gt=inLesson?[]:(GR||[]).filter(t=>S.done['g-'+t.id]&&(!q||refN(t.title+' '+t.text.join(' ')).includes(q)));
 if(!rx.length&&!gt.length)return q?'':'<h2 class="sec">Meine Regeln</h2><p class="hint">Hier sammeln sich alle Regeln, die du schon gelernt hast – aus den Lektionen und den Grammatik-Themen.</p><h2 class="sec">Tabellen</h2>';
 return `<h2 class="sec">Meine Regeln</h2>${rx.map(k=>{const o=q||rxOpen===k;return `<section class="refc${o?' open':''}"><button class="refh" data-rxo="${k}"><b>${RX[k][0]}</b>${chev}</button>${o?`<div class="refb">${RX[k][1]}</div>`:''}</section>`}).join('')}${gt.length?`<div class="card rows myg">${gt.map(t=>`<button class="row done" data-g="${t.id}"><span class="st">${I.ok.replace('22','16').replace('22','16')}</span><div><b>${esc(t.title)}</b><small>Grammatik-Thema · ${t.lvl}</small></div>${chev}</button>`).join('')}</div>`:''}<h2 class="sec">Tabellen</h2>`;
}
const refAll=inLesson=>myRules(inLesson)+refList();
function refList(){
 const q=refN(refQ.trim()),hits=REF.map((r,i)=>({r,i})).filter(({r})=>!q||refN(r.t+' '+r.k+' '+r.h).includes(q));
 return (hits.length?hits.map(({r,i})=>{const o=q||refOpen===i;return `<section class="refc${o?' open':''}"><button class="refh" data-ref="${i}"><b>${r.t}</b>${chev}</button>${o?`<div class="refb">${r.h}</div>`:''}</section>`}).join(''):'<p class="hint">Nichts gefunden – versuch ein anderes Wort.</p>')
  +'<p class="hint">Tipp auf ein russisches Wort in einer Tabelle, um es zu hören.</p>';
}
// ---- Wortarten: 12 parts of speech (WAP), lessons from wortarten.json (WAL, ids "<key>-<level>"), level filter S.waLv ----
let WAL=null,walP=null;
const loadWAL=()=>walP||(walP=fetch('wortarten.json?v='+DV).then(r=>r.json()).then(x=>{WAL=x}).catch(()=>{WAL=[];walP=null}));
const WAP=[['n','Substantiv','Существи́тельное','Benennt Menschen, Dinge und Begriffe: мама, дом, ра́дость.','Genus · Zahl · Fall · belebt oder unbelebt','#e8743b','S',['A1-1','A1-2','A2-12','A2-31','B1-10']],
 ['v','Verb','Глаго́л','Sagt, was jemand tut oder was geschieht: чита́ть, идти́, нра́виться.','Person · Zahl · Zeit · Aspekt · Imperativ · reflexiv auf -ся','#3a86f0','V',['A1-3','A2-1','A2-5','B1-1','B1-3','B1-5']],
 ['a','Adjektiv','Прилага́тельное','Beschreibt eine Eigenschaft: но́вый, ру́сский, лу́чший.','passt sich an Genus, Zahl und Fall an · Lang- und Kurzform · Steigerung','#8a6fe8','A',['A1-8','B1-2','B2-4','B1-6','B2-10']],
 ['p','Pronomen','Местоиме́ние','Steht für ein Nomen oder zeigt darauf: я, мой, э́тот, кто, себя́.','Personal · Possessiv · Demonstrativ · Frage · Relativ · unbestimmt · verneinend','#2f9e68','P',['A1-14','A1-13','A1-27','A2-21','B1-14','B2-2','B2-15']],
 ['z','Numerale','Числи́тельное','Nennt eine Anzahl oder Reihenfolge: два, пя́тый, дво́е.','Grundzahl · Ordnungszahl · Sammelzahl · bestimmt den Fall des Nomens','#d6336c','#',['A1-15','A2-8','B1-4','C1-5','C1-8']],
 ['x','Adverb','Наре́чие','Sagt wie, wo, wann oder wie sehr: бы́стро, здесь, вчера́, о́чень.','unveränderlich · Ort, Zeit, Art, Grad · Steigerung · Zustandswörter','#b97a45','W',['A1-17','A1-41','A2-28','A2-29']],
 ['r','Präposition','Предло́г','Verbindet ein Nomen mit dem Satz und verlangt einen Fall: в, на, без, к.','unveränderlich · steht vor dem Nomen · bestimmt den Fall','#e0a100','П',['A1-47','A2-33','A2-34','A2-35','B1-17','C1-7']],
 ['k','Konjunktion','Сою́з','Verbindet Wörter und Sätze: и, но, потому́ что, е́сли.','unveränderlich · beiordnend oder unterordnend · Grund, Zweck, Zeit …','#7048e8','&',['A1-18','B1-9','A2-22','B2-6']],
 ['t','Partikel','Части́ца','Gibt einem Wort oder Satz eine Färbung: не, ли, же, ведь, да́же.','unveränderlich · kein Satzglied · Verneinung, Frage, Nachdruck','#1098ad','!',['A1-7','A1-49','A2-19','A2-20','C1-10']],
 ['i','Interjektion','Междоме́тие','Drückt ein Gefühl oder eine Reaktion aus: ой, ура́, увы́.','unveränderlich · außerhalb des Satzes · mit Komma abgetrennt','#f08c00','☺',[]],
 ['pc','Partizip','Прича́стие','Eine Verbform, die wie ein Adjektiv aussieht: чита́ющий, прочи́танный.','vom Verb: Aspekt, Zeit, Aktiv / Passiv · vom Adjektiv: Genus, Zahl, Fall','#5c7cfa','⤳',['C1-1','C1-2','C2-1','C2-6','C1-11']],
 ['dp','Adverbialpartizip','Дееприча́стие','Eine Verbform, die wie ein Adverb eine Nebenhandlung beschreibt: чита́я, прочита́в.','vom Verb: Aspekt · vom Adverb: unveränderlich · gleiches Subjekt wie das Verb','#4263eb','↪',['C1-3']]];
const waLs=(k,lv)=>(WAL||[]).filter(t=>t.id.slice(0,t.id.lastIndexOf('-'))===k&&(!lv||t.lvl===lv));
function waDrills(k){
 const rs=k==='p'?(PRON||[]).map(t=>[t.title]):k==='r'?PREP_ROWS.map(r=>[r]):RG(k),key=i=>wKey(k,i),vf=k==='v'?(VF||[]).filter(t=>t.lvl==='V'):[];
 return rs.map(([a,b],i)=>{const d=S.done[key(i)];
  return `<button class="row ${d?'done':'cur'}" data-wa="${k}:${i}"><span class="st">${d?I.ok.replace('22','16').replace('22','16'):''}</span><div><b>${k==='p'||k==='r'?esc(a):`Top ${a+1}–${b}`}</b><small>${errN(key(i))?`<span class="eb">${errN(key(i))} Fehler</span> · `:''}${d?stars(d):k==='r'?(i<3?'Präposition selbst schreiben':'Die deutsche Bedeutung wählen'):'Üben, solange du willst'}</small></div>${chev}</button>`}).join('')
  +(k==='v'?`<button class="row cur" data-asp><span class="st">⇄</span><div><b>Aspektpaare – Verb selbst wählen</b><small>убежда́ть – убеди́ть: beide Formen nebeneinander, mit Sätzen und Übungen</small></div>${chev}</button>`:'')
  +(vf.length?`<p class="rsub">Vorsilben – ein Stamm, viele Bedeutungen</p>`+vf.map((t,i)=>{const d=S.done['g-'+t.id];
   return `<button class="row ${d?'done':'cur'}" data-wa="f:${i}"><span class="st">${d?I.ok.replace('22','16').replace('22','16'):''}</span><div><b>${esc(t.title)}</b><small>${d?stars(d):'Erklärung + 10 Übungen'}${errTag('g-'+t.id)}</small></div>${chev}</button>`}).join(''):'');
}
const WAD={n:'1000 Substantive in echten Sätzen',v:'500 Verben in echten Sätzen',a:'300 Adjektive in echten Sätzen',p:'Pronomen nach Art',x:'500 Adverbien: Was heißt …?',r:'Präpositionen mit Bildern',k:'100 Bindewörter'};
function waHTML(){
 if(!WAL)return '<p class="empty">Wird geladen …</p>';
 const lv=S.waLv||'',lvs=Object.keys(LVN).filter(l=>WAL.some(t=>t.lvl===l)),dn=ts=>ts.filter(t=>S.done['g-'+t.id]).length;
 const chips=`<div class="chips">${['',...lvs].map(l=>{const ts=WAL.filter(t=>!l||t.lvl===l);return `<button class="chip ${l===lv?'on':''}" data-walv="${l}">${l||'Alle'} · ${dn(ts)}/${ts.length}</button>`}).join('')}</div>`;
 const all=WAL.filter(t=>!lv||t.lvl===lv),sum=`<p class="gmeta">${lv?`Niveau ${lv}: `:'Alle Niveaus: '}${dn(all)} von ${all.length} Lektionen abgeschlossen</p>${pbar(all.length?Math.round(dn(all)/all.length*100):0)}`;
 const card=([k,de,ru,sub,props,c,ic,gl])=>{const ls=waLs(k,lv),n=dn(ls),op=waOpen==='wa-'+k,dr=WAD[k];
  return `<section class="card unit${op?' open':''}${ls.length?'':' dim'}" style="--c:${c}"><button class="uh wah" data-wao="wa-${k}" aria-expanded="${op}"><span class="ic">${ic}</span><div><h2>${de} <small lang="ru" class="waru">${ru}</small></h2><p>${sub}</p></div><span class="cnt">${ls.length?n+'/'+ls.length:'–'}</span>${chev}</button>${!op?'':`<div class="rows"><div class="wapr"><p class="gmeta"><b>Merkmale:</b> ${props}</p>${pbar(ls.length?Math.round(n/ls.length*100):0)}</div>`
   +(ls.length?ls.map(t=>{const d=S.done['g-'+t.id];return `<button class="row ${d?'done':'cur'}" data-g="${t.id}"><span class="st">${d?I.ok.replace('22','16').replace('22','16'):''}</span><div style="flex:1"><b>${esc(t.title)}</b>${t.desc?`<small>${esc(t.desc)}</small><br>`:''}<small>⏱ ${tMin(t)} Min · ${STATN[tStat(t)]}${errTag('g-'+t.id)}</small>${pbar(tPct(t))}</div>${chev}</button>`}).join(''):`<p class="gmeta wapr">Auf Niveau ${lv} gibt es hier keine Lektion – wähle „Alle“ oder ein anderes Niveau (${waLs(k).map(t=>t.lvl).join(', ')}).</p>`)
   +(gl.length?`<p class="rsub">Passt dazu in der Grammatik</p>`+gl.map(id=>{const t=GR.find(x=>x.id===id);return t?`<button class="row ${S.done['g-'+id]?'done':'cur'}" data-g="${id}"><span class="st"></span><div><b>${t.lvl} · ${esc(t.title)}</b></div>${chev}</button>`:''}).join(''):'')
   +(dr?`<p class="rsub">Mehr üben · ${dr}</p>`+waDrills(k):'')+'</div>'}</section>`};
 return `<p class="hint">Zehn Wortarten, dazu zwei besondere Verbformen. Jede Lektion trägt ihr Niveau im Titel – von A1 (erkennen) bis C2 (Stil und Nuancen).</p>${chips}${sum}<div class="units">${WAP.slice(0,10).map(card).join('')}</div><p class="rsub wavf">Besondere Verbformen – vom Verb abgeleitet, mit Eigenschaften von Adjektiv bzw. Adverb</p><div class="units">${WAP.slice(10).map(card).join('')}</div>`;
}
// Wurzelfamilien (VF lvl 'W'): word families, now under Wortschatz
function wfHTML(){const ts=(VF||[]).filter(t=>t.lvl==='W'),n=ts.filter(t=>S.done['g-'+t.id]).length;if(!ts.length)return '';
 return `<section class="card unit${waOpen==='wf'?' open':''}" style="--c:#0b7285"><button class="uh wah" data-wao="wf" aria-expanded="${waOpen==='wf'}"><span class="ic">√</span><div><h2>Wurzelfamilien</h2><p>Eine Wurzel, viele Wörter: ходить, выход, пешеход …</p></div><span class="cnt">${n}/${ts.length}</span>${chev}</button>${waOpen!=='wf'?'':`<div class="rows">${ts.map((t,i)=>{const d=S.done['g-'+t.id];
  return `<button class="row ${d?'done':'cur'}" data-wa="w:${i}"><span class="st">${d?I.ok.replace('22','16').replace('22','16'):''}</span><div><b>${esc(t.title)}</b><small>${d?stars(d):'Wurzel erklärt · 10 Übungen'}${errTag('g-'+t.id)}</small></div>${chev}</button>`}).join('')}</div>`}</section>`;
}
// ---- Top 2000 (top2000.json from tools/top2000.py): all word types together, by frequency (rows of 100) and by topic ----
let TOP=null;
const topRows=()=>TOP&&TOP.words.length?[...Array(Math.ceil(TOP.words.length/100)).keys()].map(i=>({k:'f'+i,b:`Top ${i*100+1}–${Math.min(TOP.words.length,i*100+100)}`,ws:TOP.words.slice(i*100,i*100+100)})):[];
const topCats=()=>TOP?TOP.cats.map(([c,n,e])=>({k:'c'+c,b:`${e} ${n}`,ws:TOP.words.filter(w=>w[2]===c)})).filter(r=>r.ws.length):[];
function topHTML(){
 if(!TOP||!TOP.words.length)return '<p class="empty">Wird geladen …</p>';
 const kn=new Set(S.known),unit=(name,sub,c,ic,rs)=>{const n=rs.filter(r=>S.done['t-'+r.k]).length;
  return `<section class="card unit${waOpen===name?' open':''}" style="--c:${c}"><button class="uh wah" data-wao="${name}" aria-expanded="${waOpen===name}"><span class="ic">${ic}</span><div><h2>${name}</h2><p>${sub}</p></div><span class="cnt">${n}/${rs.length}</span>${chev}</button>${waOpen!==name?'':`<div class="rows">${rs.map(r=>{const d=S.done['t-'+r.k],k=r.ws.filter(w=>kn.has(nk(w[0]))).length;
   return `<button class="row ${d?'done':'cur'}" data-top="${r.k}"><span class="st">${d?I.ok.replace('22','16').replace('22','16'):''}</span><div><b>${esc(r.b)}</b><small>${errN('t-'+r.k)?`<span class="eb">${errN('t-'+r.k)} Fehler</span> · `:''}${d?'✓ fertig · ':''}${r.ws.filter(twL).length}/${r.ws.length} Wörter gelernt</small></div>${chev}</button>`}).join('')}</div>`}</section>`};
 return `<p class="hint">Die 2000 häufigsten Wörter – Substantive, Verben, Adjektive und kleine Wörter gemischt. Jede Runde: 10 neue Wörter – mit ihren Formen (делать → делаю, делал). Eine Lektion ist fertig, wenn alle Wörter gelernt sind.</p><div class="units">`
  +unit('Nach Themen','Essen, Familie, Stadt, Zeit …','#d6336c','🗂',topCats())+unit('Nach Häufigkeit','die häufigsten zuerst','#1c7ed6','#',topRows())+homHTML()+wfHTML()+'</div>';
}
// homonyms (HOM): same spelling, other meaning – vocabulary, so they sit here and not under Wortarten
function homHTML(){const n=HOM.filter((r,i)=>S.done['w-h-'+i]).length;
 return `<section class="card unit${waOpen==='hom'?' open':''}" style="--c:#0ca678"><button class="uh wah" data-wao="hom" aria-expanded="${waOpen==='hom'}"><span class="ic">≈</span><div><h2>Gleiche Wörter</h2><p>Gleich geschrieben, anders gemeint: ключ, за́мок, мука́ …</p></div><span class="cnt">${n}/${HOM.length}</span>${chev}</button>${waOpen!=='hom'?'':`<div class="rows">${HOM.map((r,i)=>{const d=S.done['w-h-'+i];
  return `<button class="row ${d?'done':'cur'}" data-wa="h:${i}"><span class="st">${d?I.ok.replace('22','16').replace('22','16'):''}</span><div><b>${esc(r.t)}</b><small>${d?stars(d):r.d}${errTag('w-h-'+i)}</small></div>${chev}</button>`}).join('')}</div>`}</section>`;
}
// word progress (S.tw: word key → correct answers): learned after 2 correct answers, or marked „Kann ich schon“
const twL=w=>(S.tw?.[nk(w[0])]||0)>=2||S.known.includes(nk(w[0]));
const topById=k=>[...topRows(),...topCats()].find(x=>x.k===k);
function topPreview(k){ // all words of the lesson first, with meanings – then the rounds
 const r=topById(k);if(!r)return;
 const n=r.ws.filter(twL).length,left=r.ws.length-n,btn=`<button class="gstart" data-tstart="${k}">${left?'Runde starten · 10 neue Wörter':'Alles gelernt – wiederholen'}</button><button class="gstart gtr" data-tdik="${k}">🎧 Diktat: hören und schreiben</button>`;
 gv.style.setProperty('--c','#d6336c');gv.hidden=false;document.body.style.overflow='hidden';gv.scrollTop=0;
 gvc.innerHTML=`<h2 class="wbig gt">${esc(r.b)}</h2><p class="gp">${n} von ${r.ws.length} Wörtern gelernt${left?` – noch etwa ${Math.ceil(left/10)} Runden`:''}. Schau dir die Wörter zuerst an: jede Runde übt 10, die du noch nicht kannst. Ein Wort gilt als gelernt, wenn du es zweimal richtig hattest.</p>${btn}<ul class="list twl">${r.ws.map(w=>{const l=twL(w);return `<li class="${l?'twd':''}"><button class="spk" data-s="${esc(w[0].replace(/\u0301/g,''))}" aria-label="Anhören">${I.spk}</button><div class="wt"><span class="r">${esc(w[0])}</span><small>${esc(w[1])}</small><small class="fml" data-fml="${esc(w[0])}"></small></div>${l?'<span class="twok" aria-label="gelernt">✓</span>':''}</li>`}).join('')}</ul>${btn}`;
 if(D===null)loadDict();if(D&&D.length)for(const el of gvc.querySelectorAll('[data-fml]'))wFormsOf(el.dataset.fml).then(f=>{el.textContent=formLine(f)}); // forms arrive file by file
}
// ---- aspect pairs: pick a verb, see imperfective and perfective side by side, practise one or both ----
let aspQ='',ASPP=null;
function aspPairs(){ // [ipf rank, pf rank] for every verb with a partner, most frequent first
 if(ASPP)return ASPP;const seen=new Set();ASPP=[];
 for(const w of D){if((w.p!=='vi'&&w.p!=='vp')||!w.pt)continue;const r2=DK.get(nk(w.pt.split(',')[0].trim()));const w2=r2&&D[r2-1];if(!w2||w2.p===w.p||(w2.p!=='vi'&&w2.p!=='vp'))continue;
  const [a,b]=w.p==='vi'?[w,w2]:[w2,w];const key=a.r+'-'+b.r;if(seen.has(key))continue;seen.add(key);ASPP.push([a.r,b.r])}
 return ASPP;
}
function aspList(){
 const q=nk(aspQ.trim()),ps=aspPairs().filter(([a,b])=>!q||[D[a-1],D[b-1]].some(w=>w.k.startsWith(q)||w.dl.includes(q))).slice(0,q?60:100);
 return ps.length?`<div class="card rows">${ps.map(([a,b])=>{const i=D[a-1],p=D[b-1],d=S.done['asp-'+i.k];return `<button class="row ${d?'done':'cur'}" data-aspw="${a}-${b}"><span class="st">${d?I.ok.replace('22','16').replace('22','16'):''}</span><div><b lang="ru">${esc(i.acc)} – ${esc(p.acc)}</b><small>${esc(i.de.split(/[;,]/)[0])}</small></div>${chev}</button>`}).join('')}</div>`:'<p class="hint">Kein Verbpaar gefunden – versuch es auf Russisch oder Deutsch.</p>';
}
function openAsp(){
 gv.style.setProperty('--c','#3a86f0');gv.hidden=false;document.body.style.overflow='hidden';gv.scrollTop=0;
 if(!D||!D.length){loadDict();gvc.innerHTML='<p class="empty">Wörterbuch wird geladen …</p>';setTimeout(()=>!gv.hidden&&openAsp(),500);return}
 gvc.innerHTML=`<h2 class="wbig gt">Aspektpaare</h2><p class="gp">Fast jedes russische Verb gibt es zweimal: <b>unvollendet</b> für den Vorgang, die Dauer oder Wiederholung – <b>vollendet</b> für das Ergebnis, einmal und fertig. Wähl ein Verb:</p><div class="refs"><input id="aspq" type="search" placeholder="Suchen: убедить, überzeugen …" value="${esc(aspQ)}" autocomplete="off"></div><div id="aspl">${aspList()}</div>`;
}
const accF=x=>String(x||'').replace(/'/g,'\u0301'),gapOf=(ru,t)=>{const i=ru.toLowerCase().indexOf(t.toLowerCase());return i<0?null:ru.slice(0,i)+'_'+ru.slice(i+t.length)};
let aspCur=null; // {i:{w,f},p:{w,f}}
async function openPair(a,b){
 gvc.innerHTML='<p class="empty">Lade …</p>';
 const load=async r=>({w:D[r-1],f:(await chunk(Math.floor((r-1)/500)))[(r-1)%500]||{}});
 try{aspCur={i:await load(a),p:await load(b)}}catch(e){gvc.innerHTML='<p class="empty">Konnte nicht laden.</p>';return}
 const col=(x,pf)=>{const {w,f}=x,pr=(f.pres||[]).map(accF),pa=(f.past||[]).map(accF);
  return `<div class="aspc"><span class="lv" style="background:${pf?'#1c7ed6':'#2f9e68'}">${pf?'vollendet':'unvollendet'}</span><h3 lang="ru">${esc(w.acc)} <button class="spk" data-s="${esc(w.bare)}" aria-label="Anhören">${I.spk}</button></h3><p class="aspd">${esc(w.de.split(';')[0])}</p><p class="asph">${pf?'Ergebnis · einmal · fertig':'Vorgang · Dauer · wiederholt'}</p>
   ${pr.length?`<p class="asps">${pf?'Zukunft':'Gegenwart'}</p><p lang="ru">я ${esc(pr[0])}, ты ${esc(pr[1])}, они ${esc(pr[5]||'')}</p>`:''}${pa.length?`<p class="asps">Vergangenheit</p><p lang="ru">${esc(pa.slice(0,2).join(' / '))}</p>`:''}
   ${(f.ex||[]).length?`<p class="asps">Beispiele</p>${f.ex.map(([ru,de])=>`<p class="aspx"><button class="spk" data-s="${esc(ru)}" aria-label="Anhören">${I.spk}</button><span lang="ru">${esc(ru)}</span><small>${esc(de)}</small></p>`).join('')}`:'<p class="hint">Keine Beispielsätze.</p>'}
   <button class="gstart" data-asppr="${pf?'p':'i'}">Nur ${pf?'vollendet':'unvollendet'} üben</button></div>`};
 gvc.innerHTML=`<button class="aspb" data-aspl>‹ Alle Verbpaare</button><h2 class="wbig gt" lang="ru">${esc(aspCur.i.w.acc)} – ${esc(aspCur.p.w.acc)}</h2><div class="aspg">${col(aspCur.i,0)}${col(aspCur.p,1)}</div><button class="gstart" data-asppr="b">Beide Formen üben</button>`;
}
function aspEx(x,pf){ // gaps in the example sentences, every form of the verb typed, plus whole sentences to translate
 const {w,f}=x,asp=pf?'vollendet':'unvollendet',out=[],P=['я','ты','он / она','мы','вы','они'];
 for(const [ru,de,t] of f.ex||[]){const g=gapOf(ru,t);if(!g)continue;const rule=`${w.acc} (${asp}) → ${t}`;
  out.push({t:'gapt',g:[g,t,[],de,rule,`${w.acc} · ${asp}`],p:[ru,'',de,rule],end:0});out.push(trEx({full:ru,de,rule}))}
 (f.pres||[]).forEach((v,k)=>{v=accF(v);if(v)out.push({t:'gapt',g:[`${P[k]} _`,v,[],`${w.de.split(/[;,]/)[0]} – ${P[k]}-Form ${pf?'(Zukunft)':'(Gegenwart)'}`,`${w.acc} (${asp}): ${P[k]} ${v}`,`${w.acc} · ${asp}`],p:[`${P[k]} ${v}`,'',`${P[k]}-Form von ${w.acc}`,`${w.acc} (${asp})`],end:0})});
 (f.past||[]).slice(0,2).forEach((v,k)=>{v=accF(v);if(v)out.push({t:'gapt',g:[`${k?'она':'он'} _ (gestern)`,v,[],`${w.de.split(/[;,]/)[0]} – Vergangenheit`,`${w.acc} (${asp}): ${v}`,`${w.acc} · ${asp}`],p:[`${k?'она':'он'} ${v}`,'',`Vergangenheit von ${w.acc}`,`${w.acc} (${asp})`],end:0})});
 return out;
}
function aspClick(e){
 if(e.target.closest('[data-aspl]')){openAsp();return true}
 const w=e.target.closest('[data-aspw]');if(w){const [a,b]=w.dataset.aspw.split('-').map(Number);openPair(a,b);return true}
 const m=e.target.closest('[data-asppr]');if(!m||!aspCur)return false;const k=m.dataset.asppr,i=aspCur.i.w;
 const ex=k==='i'?aspEx(aspCur.i,0):k==='p'?aspEx(aspCur.p,1):[...aspEx(aspCur.i,0),...aspEx(aspCur.p,1)];
 gv.hidden=true;start(-1,{id:k==='b'?'asp-'+i.k:`asp${k}-${i.k}`,title:`Aspekt · ${i.acc} – ${aspCur.p.w.acc}`,u:{name:'Aspektpaare',c:'#3a86f0',p:[]},items:[],extra:shuf(ex)});return true;
}
// word forms (forms/<n>.json): a word is learned in its forms too – делать: делаю, делал …
const f1=x=>accF(String(x||'').split(',')[0].trim());
async function wFormsOf(acc){const r=DK.get(nk(acc));if(!r)return null;try{return (await chunk(Math.floor((r-1)/500)))[(r-1)%500]||null}catch(e){return null}}
function formLine(f){ // the most useful forms, for the word list
 if(!f)return '';
 if(f.t==='v'&&f.pres&&new Set(f.pres).size>1)return `я ${f1(f.pres[0])}, ты ${f1(f.pres[1])} · ${f1(f.past?.[0])}, ${f1(f.past?.[1])}`;
 if(f.t==='n'&&f.sg)return `${f1(f.sg[1])} (Gen.)${f.pl?.[0]?` · Mz. ${f1(f.pl[0])}`:''}`;
 if(f.t==='a'&&f.decl)return f.decl[0].map(f1).join(' · ');
 return '';
}
function formQs(acc,f){ // typed exercises on other forms of one word
 if(!f)return [];const lem=acc,de=(f.de||'').split(/[;,]/)[0],Q_=[],add=(gap,ok,label)=>{ok=f1(ok);if(ok&&known(label))Q_.push({t:'gapt',g:[gap,ok,[],`${de} – ${label}`,`${lem} → ${ok}: ${label}`,lem],p:[gap.replace('_',ok),'',`${de} – ${label}`,`${lem} → ${ok}: ${label}`],end:0})};
 if(f.t==='v'){const P=['я','ты','он','мы','вы','они'],k=Math.floor(Math.random()*6);
  if(f.pres&&new Set(f.pres).size>1)add(`${P[k]} _`,f.pres[k],`${P[k]}-Form`);
  if(f.past)add(`Вчера́ она́ _ …`,f.past[1],'Vergangenheit, weiblich')}
 if(f.t==='n'&&f.sg){add(`Здесь нет _.`,f.sg[1],'Genitiv (нет + Genitiv)');if(f.pl?.[1])add(`Тут мно́го _.`,f.pl[1],'Genitiv Mehrzahl (много + Genitiv)');add(`Я с _.`,f.sg[4],'Instrumental (с + Instrumental)');if(f.pl?.[0])add(`Э́то _ (Mehrzahl).`,f.pl[0],'Mehrzahl')}
 if(f.t==='a'&&f.decl){add(`Э́то _ маши́на.`,f.decl[0][1],'weiblich');add(`Э́то _ окно́.`,f.decl[0][2],'sächlich');add(`Я живу́ в _ до́ме.`,f.decl[5][0],'Präpositiv männlich (в + Präpositiv)')}
 const ex=(f.ex||[])[0];if(ex){const g=gapOf(ex[0],ex[2]);if(g)Q_.push({t:'gapt',g:[g,ex[2],[],ex[1],`${lem} → ${ex[2]}`,lem],p:[ex[0],'',ex[1],`${lem} → ${ex[2]}`],end:0})}
 return Q_;
}
async function practiceTop(k){
 const r=topById(k);if(!r)return;
 const pool=r.ws.map(([acc,de])=>[acc,tl(acc.replace(/\u0301/g,'')),de]),fresh=pool.filter(w=>!twL(w)),items=shuf(fresh.length?fresh:pool).slice(0,10);
 if(D===null)loadDict();
 const fs=D&&D.length?await Promise.all(items.map(p=>wFormsOf(p[0]))):[]; // without the dictionary: meanings only
 const extra=fs.flatMap((f,i)=>shuf(formQs(items[i][0],f)).slice(0,2)); // two forms or sentences per word
 start(-1,{id:'t-'+k,title:`Wortschatz · ${r.b}`,u:{name:r.b,c:'#d6336c',p:pool},items,extra});
}
// ---- part-of-speech drills (drills-<k>.json, built by tools/build_dict.py from Tatoeba sentences) ----
const WA=[['n','Substantive','Fälle in echten Sätzen','#e8743b','S'],['v','Verben','Konjugation in echten Sätzen – und Vorsilben: прийти, уйти, перейти …','#3a86f0','V'],['a','Adjektive','Endungen in echten Sätzen','#8a6fe8','A'],['p','Pronomen','Personal-, Possessiv-, Frage-, Relativpronomen …','#2f9e68','P'],['r','Präpositionen','Bilder: wo, wohin, woher – und was sie heißen','#e0a100','П'],['x','Adverbien','Was heißt …? очень, уже, сейча́с, всегда́ …','#b97a45','W'],['k','Konjunktionen','100 Bindewörter: и, но, потому́ что, хотя́, е́сли …','#7048e8','&']];
// homonyms and homographs: items [sentence with <b>word</b>, '', meaning, tip, word]; gaps choose the stress
const HOM=[{"t": "Gleiche Betonung I", "d": "Bedeutung erkennen", "items": [["Я потеря́л <b>ключ</b> от кварти́ры.", "", "Schlüssel", "ключ: Schlüssel – und auch eine Quelle im Wald.", "ключ"], ["В лесу́ из-под земли́ бьёт <b>ключ</b>.", "", "Quelle", "ключ: Schlüssel – und auch eine Quelle im Wald.", "ключ"], ["Я ре́жу <b>лук</b> для сала́та.", "", "Zwiebel", "лук: Zwiebel – und der Bogen zum Schießen.", "лук"], ["Ро́бин Гуд стреля́л из <b>лу́ка</b>.", "", "Bogen (Waffe)", "лук: Zwiebel – und der Bogen zum Schießen.", "лук"], ["Все лю́ди хотя́т <b>ми́ра</b>, а не войны́.", "", "Frieden", "мир: Frieden – und die Welt.", "мир"], ["Он объе́хал весь <b>мир</b>.", "", "Welt", "мир: Frieden – und die Welt.", "мир"], ["Я учу́ ру́сский <b>язы́к</b>.", "", "Sprache", "язы́к: Sprache – und die Zunge.", "язык"], ["Не пока́зывай <b>язы́к</b>!", "", "Zunge", "язы́к: Sprache – und die Zunge.", "язык"], ["Дай мне <b>ру́чку</b>, я хочу́ записа́ть.", "", "Kugelschreiber", "ру́чка: Kugelschreiber – und Griff, Klinke.", "ручка"], ["У двери́ слома́лась <b>ру́чка</b>.", "", "Türgriff", "ру́чка: Kugelschreiber – und Griff, Klinke.", "ручка"]], "gaps": []}, {"t": "Gleiche Betonung II", "d": "Bedeutung erkennen", "items": [["Уви́димся в <b>сре́ду</b>.", "", "Mittwoch", "среда́: Mittwoch – und Umwelt, Umgebung.", "среда"], ["На́до защища́ть окружа́ющую <b>среду́</b>.", "", "Umwelt", "среда́: Mittwoch – und Umwelt, Umgebung.", "среда"], ["Они́ в <b>бра́ке</b> уже́ де́сять лет.", "", "Ehe", "брак: Ehe – und fehlerhafte Ware.", "брак"], ["На заво́де нашли́ <b>брак</b>.", "", "Ausschuss (Fehlerware)", "брак: Ehe – und fehlerhafte Ware.", "брак"], ["У неё дли́нная <b>коса́</b>.", "", "Zopf", "коса́: Zopf – und die Sense.", "коса"], ["Дед коси́л траву́ <b>косо́й</b>.", "", "Sense", "коса́: Zopf – und die Sense.", "коса"], ["Закро́й <b>кран</b>, вода́ течёт.", "", "Wasserhahn", "кран: Wasserhahn – und Baukran.", "кран"], ["На стро́йке рабо́тает высо́кий <b>кран</b>.", "", "Baukran", "кран: Wasserhahn – und Baukran.", "кран"], ["Мы ходи́ли в ночно́й <b>клуб</b>.", "", "Club", "клуб: Club – und eine Rauchwolke.", "клуб"], ["Из трубы́ шёл <b>клуб</b> ды́ма.", "", "Rauchwolke", "клуб: Club – und eine Rauchwolke.", "клуб"]], "gaps": []}, {"t": "Gleiche Betonung III", "d": "Bedeutung erkennen", "items": [["У неё шу́ба из <b>но́рки</b>.", "", "Nerz", "но́рка: Nerz – und ein kleiner Bau (Mauseloch).", "норка"], ["Мышь спря́талась в <b>но́рку</b>.", "", "Mauseloch", "но́рка: Nerz – und ein kleiner Bau (Mauseloch).", "норка"], ["В лесу́ живёт <b>рысь</b>.", "", "Luchs", "рысь: Luchs – und Trab (beim Pferd).", "рысь"], ["Ло́шадь бежи́т <b>ры́сью</b>.", "", "Trab", "рысь: Luchs – und Trab (beim Pferd).", "рысь"], ["Луна́ – <b>спу́тник</b> Земли́.", "", "Satellit", "спу́тник: Satellit, Mond – und Begleiter.", "спутник"], ["Мой <b>спу́тник</b> в пое́здке был о́чень весёлый.", "", "Reisebegleiter", "спу́тник: Satellit, Mond – und Begleiter.", "спутник"], ["Напиши́ <b>предложе́ние</b> с э́тим сло́вом.", "", "Satz", "предложе́ние: Satz – und Heiratsantrag, Angebot.", "предложение"], ["Он сде́лал ей <b>предложе́ние</b>.", "", "Heiratsantrag", "предложе́ние: Satz – und Heiratsantrag, Angebot.", "предложение"]], "gaps": []}, {"t": "Andere Betonung I", "d": "Betonung und Bedeutung", "items": [["Коро́ль жил в ста́ром <b>за́мке</b>.", "", "Burg", "за́мок = Burg, Schloss · замо́к = Türschloss.", "замок"], ["На двери́ висе́л большо́й <b>замо́к</b>.", "", "Vorhängeschloss", "за́мок = Burg, Schloss · замо́к = Türschloss.", "замок"], ["Э́то была́ настоя́щая <b>му́ка</b>.", "", "Qual", "му́ка = Qual · мука́ = Mehl.", "мука"], ["Для пирога́ нужна́ <b>мука́</b>.", "", "Mehl", "му́ка = Qual · мука́ = Mehl.", "мука"], ["Я сего́дня <b>до́ма</b>.", "", "zu Hause", "до́ма = zu Hause · дома́ = Häuser.", "дома"], ["В э́том райо́не высо́кие <b>дома́</b>.", "", "Häuser", "до́ма = zu Hause · дома́ = Häuser.", "дома"], ["Ско́лько <b>сто́ит</b> биле́т?", "", "kostet", "сто́ит = kostet · стои́т = steht.", "стоит"], ["Маши́на <b>стои́т</b> у до́ма.", "", "steht", "сто́ит = kostet · стои́т = steht.", "стоит"], ["Я <b>пла́чу</b>, когда́ смотрю́ э́тот фильм.", "", "ich weine", "пла́чу = ich weine · плачу́ = ich zahle.", "плачу"], ["Сего́дня я <b>плачу́</b> за у́жин.", "", "ich zahle", "пла́чу = ich weine · плачу́ = ich zahle.", "плачу"]], "gaps": [["Коро́ль жил в ста́ром _.", "за́мке", ["замке́"], "Der König lebte in einer alten Burg.", "за́мок = Burg, Schloss · замо́к = Türschloss."], ["На двери́ висе́л большо́й _.", "замо́к", ["за́мок"], "An der Tür hing ein großes Schloss.", "за́мок = Burg, Schloss · замо́к = Türschloss."], ["Э́то была́ настоя́щая _.", "му́ка", ["мука́"], "Das war eine echte Qual.", "му́ка = Qual · мука́ = Mehl."], ["Для пирога́ нужна́ _.", "мука́", ["му́ка"], "Für den Kuchen braucht man Mehl.", "му́ка = Qual · мука́ = Mehl."], ["Я сего́дня _.", "до́ма", ["дома́"], "Ich bin heute zu Hause.", "до́ма = zu Hause · дома́ = Häuser."], ["В э́том райо́не высо́кие _.", "дома́", ["до́ма"], "In dieser Gegend sind die Häuser hoch.", "до́ма = zu Hause · дома́ = Häuser."], ["Ско́лько _ биле́т?", "сто́ит", ["стои́т"], "Wie viel kostet der Fahrschein?", "сто́ит = kostet · стои́т = steht."], ["Маши́на _ у до́ма.", "стои́т", ["сто́ит"], "Das Auto steht vor dem Haus.", "сто́ит = kostet · стои́т = steht."], ["Я _, когда́ смотрю́ э́тот фильм.", "пла́чу", ["плачу́"], "Ich weine, wenn ich diesen Film schaue.", "пла́чу = ich weine · плачу́ = ich zahle."], ["Сего́дня я _ за у́жин.", "плачу́", ["пла́чу"], "Heute zahle ich das Abendessen.", "пла́чу = ich weine · плачу́ = ich zahle."]]}, {"t": "Andere Betonung II", "d": "Betonung und Bedeutung", "items": [["Се́рдце – ва́жный <b>о́рган</b>.", "", "Organ", "о́рган = Organ · орга́н = Orgel.", "орган"], ["В це́ркви игра́л <b>орга́н</b>.", "", "Orgel", "о́рган = Organ · орга́н = Orgel.", "орган"], ["Возьми́ <b>а́тлас</b> и найди́ А́встрию.", "", "Atlas", "а́тлас = Atlas · атла́с = Satin.", "атлас"], ["Пла́тье сши́то из <b>атла́са</b>.", "", "Satin", "а́тлас = Atlas · атла́с = Satin.", "атлас"], ["В ста́ром до́ме живу́т <b>ду́хи</b>.", "", "Geister", "ду́хи = Geister · духи́ = Parfum.", "духи"], ["Э́то мои́ люби́мые <b>духи́</b>.", "", "Parfum", "ду́хи = Geister · духи́ = Parfum.", "духи"], ["Нале́й чай в <b>кру́жки</b>.", "", "Tassen", "кру́жки = Tassen · кружки́ = Kurse, AGs.", "кружки"], ["Де́ти хо́дят в <b>кружки́</b> по рисова́нию.", "", "Kurse", "кру́жки = Tassen · кружки́ = Kurse, AGs.", "кружки"], ["В па́рке живу́т <b>бе́лки</b>.", "", "Eichhörnchen", "бе́лки = Eichhörnchen · белки́ = Eiweiße.", "белки"], ["Мя́со соде́ржит <b>белки́</b>.", "", "Eiweiße", "бе́лки = Eichhörnchen · белки́ = Eiweiße.", "белки"]], "gaps": [["Се́рдце – ва́жный _.", "о́рган", ["орга́н"], "Das Herz ist ein wichtiges Organ.", "о́рган = Organ · орга́н = Orgel."], ["В це́ркви игра́л _.", "орга́н", ["о́рган"], "In der Kirche spielte die Orgel.", "о́рган = Organ · орга́н = Orgel."], ["Возьми́ _ и найди́ А́встрию.", "а́тлас", ["атла́с"], "Nimm den Atlas und finde Österreich.", "а́тлас = Atlas · атла́с = Satin."], ["Пла́тье сши́то из _.", "атла́са", ["а́тласа"], "Das Kleid ist aus Satin genäht.", "а́тлас = Atlas · атла́с = Satin."], ["В ста́ром до́ме живу́т _.", "ду́хи", ["духи́"], "Im alten Haus wohnen Geister.", "ду́хи = Geister · духи́ = Parfum."], ["Э́то мои́ люби́мые _.", "духи́", ["ду́хи"], "Das ist mein Lieblingsparfum.", "ду́хи = Geister · духи́ = Parfum."], ["Нале́й чай в _.", "кру́жки", ["кружки́"], "Gieß Tee in die Tassen.", "кру́жки = Tassen · кружки́ = Kurse, AGs."], ["Де́ти хо́дят в _ по рисова́нию.", "кружки́", ["кру́жки"], "Die Kinder gehen in Malkurse.", "кру́жки = Tassen · кружки́ = Kurse, AGs."], ["В па́рке живу́т _.", "бе́лки", ["белки́"], "Im Park leben Eichhörnchen.", "бе́лки = Eichhörnchen · белки́ = Eiweiße."], ["Мя́со соде́ржит _.", "белки́", ["бе́лки"], "Fleisch enthält Eiweiß.", "бе́лки = Eichhörnchen · белки́ = Eiweiße."]]}, {"t": "Andere Betonung III", "d": "Betonung und Bedeutung", "items": [["Э́та у́лица <b>у́же</b>, чем на́ша.", "", "schmaler", "у́же = schmaler · уже́ = schon.", "уже"], ["Я <b>уже́</b> до́ма.", "", "schon", "у́же = schmaler · уже́ = schon.", "уже"], ["Э́то не моя́ <b>вина́</b>.", "", "Schuld", "вина́ = Schuld · ви́на = Weine.", "вина"], ["Мы попро́бовали францу́зские <b>ви́на</b>.", "", "Weine", "вина́ = Schuld · ви́на = Weine.", "вина"], ["Футбо́лка из <b>хло́пка</b>.", "", "Baumwolle", "хло́пок = Baumwolle · хлопо́к = Knall.", "хлопок"], ["Мы услы́шали гро́мкий <b>хлопо́к</b>.", "", "Knall", "хло́пок = Baumwolle · хлопо́к = Knall.", "хлопок"], ["О́вощи мо́жно <b>па́рить</b>.", "", "dämpfen", "па́рить = dämpfen · пари́ть = schweben.", "парить"], ["Орёл <b>пари́т</b> в не́бе.", "", "schwebt", "па́рить = dämpfen · пари́ть = schweben.", "парить"], ["На стене́ ви́сят две <b>по́лки</b>.", "", "Regale", "по́лки = Regale · полки́ = Regimenter.", "полки"], ["<b>Полки́</b> шли на войну́.", "", "Regimenter", "по́лки = Regale · полки́ = Regimenter.", "полки"]], "gaps": [["Э́та у́лица _, чем на́ша.", "у́же", ["уже́"], "Diese Straße ist schmaler als unsere.", "у́же = schmaler · уже́ = schon."], ["Я _ до́ма.", "уже́", ["у́же"], "Ich bin schon zu Hause.", "у́же = schmaler · уже́ = schon."], ["Э́то не моя́ _.", "вина́", ["ви́на"], "Das ist nicht meine Schuld.", "вина́ = Schuld · ви́на = Weine."], ["Мы попро́бовали францу́зские _.", "ви́на", ["вина́"], "Wir haben französische Weine probiert.", "вина́ = Schuld · ви́на = Weine."], ["Футбо́лка из _.", "хло́пка", ["хлопка́"], "Das T-Shirt ist aus Baumwolle.", "хло́пок = Baumwolle · хлопо́к = Knall."], ["Мы услы́шали гро́мкий _.", "хлопо́к", ["хло́пок"], "Wir hörten einen lauten Knall.", "хло́пок = Baumwolle · хлопо́к = Knall."], ["О́вощи мо́жно _.", "па́рить", ["пари́ть"], "Gemüse kann man dämpfen.", "па́рить = dämpfen · пари́ть = schweben."], ["Орёл _ в не́бе.", "пари́т", ["па́рит"], "Der Adler schwebt am Himmel.", "па́рить = dämpfen · пари́ть = schweben."], ["На стене́ ви́сят две _.", "по́лки", ["полки́"], "An der Wand hängen zwei Regale.", "по́лки = Regale · полки́ = Regimenter."], ["_ шли на войну́.", "Полки́", ["По́лки"], "Die Regimenter zogen in den Krieg.", "по́лки = Regale · полки́ = Regimenter."]]}];
let waOpen=''; // Wortarten: only the opened part of speech shows its exercises
const RANGES=[[0,250],[250,500],[500,750],[750,1000]],DR={};
const R50=n=>[...Array(n/50).keys()].map(i=>[i*50,i*50+50]);
const RG=k=>k==='v'?R50(500):k==='a'?R50(300):k==='k'?R50(100):k==='x'?RANGES.slice(0,2):RANGES; // adverbs & co.: only the 500 most important // verbs and adjectives in small lessons of 50
const wKey=(k,i)=>`w-${k}${k==='v'||k==='a'?'s':''}-${i}`; // new key: old progress counted lessons of 250
// ---- prepositions with pictures: a ball and a table / box, arrows for movement ----
const PREP_ROWS=['Wo? – Bilder','Wohin? Woher? – Bilder','Alle Bilder gemischt','Was heißt …? без, для, после …'];
// 100 conjunctions (own unit „Konjunktionen“; German by hand)
const KONJ=[["и", "und"], ["а", "und (Gegensatz), aber"], ["но", "aber"], ["и́ли", "oder"], ["что", "dass"], ["что́бы", "damit, um … zu"], ["е́сли", "wenn, falls"], ["когда́", "wenn, als"], ["потому́ что", "weil"], ["так как", "da"], ["поэ́тому", "deshalb"], ["хотя́", "obwohl"], ["как", "wie"], ["как бу́дто", "als ob"], ["бу́дто", "als ob, angeblich"], ["сло́вно", "wie, als ob (gehoben)"], ["то́чно", "genau wie, als ob"], ["ли", "ob"], ["ли́бо", "oder (auch)"], ["и́ли … и́ли", "entweder … oder"], ["ли́бо … ли́бо", "entweder … oder (gehoben)"], ["ни … ни", "weder … noch"], ["то … то", "mal … mal"], ["не то … не то", "halb … halb, ob … oder"], ["не то́лько … но и", "nicht nur … sondern auch"], ["как … так и", "sowohl … als auch"], ["да", "und (umgangssprachlich)"], ["да и", "und außerdem"], ["одна́ко", "jedoch"], ["зато́", "dafür"], ["же", "aber, doch"], ["причём", "wobei"], ["прито́м", "außerdem, dabei"], ["та́кже", "ebenso, auch"], ["то́же", "auch"], ["пока́", "während, solange"], ["пока́ не", "bis"], ["как то́лько", "sobald"], ["лишь то́лько", "kaum dass"], ["едва́", "kaum"], ["с тех пор как", "seit"], ["до того́ как", "bevor"], ["пе́ред тем как", "bevor (kurz davor)"], ["по́сле того́ как", "nachdem"], ["в то вре́мя как", "während (Gegensatz)"], ["тогда́ как", "wohingegen"], ["по ме́ре того́ как", "in dem Maße wie"], ["ра́ньше чем", "eher als"], ["прежде чем", "bevor"], ["как вдруг", "als plötzlich"], ["ибо", "denn"], ["оттого́ что", "daher, dass"], ["из-за того́ что", "deswegen, weil"], ["благодаря́ тому́ что", "dank der Tatsache, dass"], ["всле́дствие того́ что", "infolge dessen, dass"], ["ввиду́ того́ что", "angesichts dessen, dass"], ["поско́льку", "insofern, da"], ["раз", "wenn schon"], ["ведь", "denn, ja doch"], ["так что", "so dass"], ["сле́довательно", "folglich"], ["зна́чит", "also"], ["ита́к", "also, nun"], ["то есть", "das heißt"], ["и́менно", "nämlich"], ["а и́менно", "und zwar"], ["несмотря́ на то что", "obwohl, trotzdem dass"], ["пусть", "mag auch"], ["хоть", "wenn auch nur"], ["да́же е́сли", "selbst wenn"], ["е́сли бы", "wenn (irreal)"], ["ко́ли", "wenn (umgangssprachlich)"], ["в слу́чае е́сли", "im Fall, dass"], ["при усло́вии что", "unter der Bedingung, dass"], ["лишь бы", "wenn nur"], ["для того́ что́бы", "um … zu"], ["с тем что́бы", "zu dem Zweck, dass"], ["вме́сто того́ что́бы", "anstatt zu"], ["кро́ме того́ что", "außer dass"], ["поми́мо того́ что", "abgesehen davon, dass"], ["не говоря́ уже́ о том что", "ganz zu schweigen davon, dass"], ["чем … тем", "je … desto"], ["так что́бы", "so dass, damit"], ["так же как", "genauso wie"], ["подо́бно тому́ как", "ähnlich wie"], ["не́жели", "als (beim Vergleich, gehoben)"], ["чем", "als (beim Vergleich)"], ["не то что", "nicht dass"], ["а то", "sonst"], ["ина́че", "sonst, andernfalls"], ["а не то", "sonst (umgangssprachlich)"], ["и всё же", "und trotzdem"], ["всё же", "trotzdem"], ["тем не ме́нее", "nichtsdestotrotz"], ["впро́чем", "übrigens, allerdings"], ["ме́жду тем", "inzwischen, indessen"], ["тем бо́лее", "umso mehr"], ["тем бо́лее что", "zumal"], ["а та́кже", "und auch"], ["и́ли же", "oder aber"]];
// prepositions (single and multi-word): kept out of the adverb lessons
const PREP100=[["в", "in, nach"], ["на", "auf, an"], ["с", "mit; von … herunter"], ["по", "entlang, nach, per"], ["к", "zu"], ["у", "bei"], ["из", "aus"], ["за", "hinter; für"], ["от", "von"], ["о", "über (reden über)"], ["для", "für"], ["до", "bis"], ["под", "unter"], ["при", "bei, in Anwesenheit von"], ["без", "ohne"], ["по́сле", "nach (zeitlich)"], ["че́рез", "durch; in (Zeit: in einer Stunde)"], ["пе́ред", "vor"], ["над", "über (oberhalb)"], ["ме́жду", "zwischen"], ["про", "über, von (umgangssprachlich)"], ["кро́ме", "außer"], ["среди́", "unter, inmitten"], ["вокру́г", "um … herum"], ["про́тив", "gegen"], ["во́зле", "neben, bei"], ["о́коло", "bei; etwa"], ["сквозь", "durch … hindurch"], ["ми́мо", "vorbei an"], ["вме́сто", "statt"], ["ра́ди", "um … willen"], ["вдоль", "entlang"], ["внутри́", "innerhalb, drinnen in"], ["внутрь", "in … hinein"], ["напро́тив", "gegenüber"], ["благодаря́", "dank"], ["вне", "außerhalb"], ["из-за", "wegen; hinter … hervor"], ["из-под", "unter … hervor"], ["ря́дом с", "neben"], ["вблизи́", "in der Nähe von"], ["вглубь", "tief in … hinein"], ["взаме́н", "als Ersatz für"], ["включа́я", "einschließlich"], ["вопреки́", "trotz, entgegen"], ["вро́де", "wie, so etwas wie"], ["всле́дствие", "infolge"], ["ввиду́", "angesichts"], ["вслед за", "hinter … her"], ["согла́сно", "gemäß"], ["соотве́тственно", "entsprechend"], ["сверх", "über … hinaus"], ["спустя́", "nach (… Zeit später)"], ["насчёт", "bezüglich, wegen"], ["наподо́бие", "ähnlich wie"], ["накану́не", "am Vorabend von"], ["позади́", "hinter"], ["впереди́", "vor (vorne)"], ["посреди́", "mitten in"], ["по́верх", "über (darüber)"], ["поперёк", "quer über"], ["сза́ди", "hinter (von hinten)"], ["снару́жи", "außerhalb von"], ["ни́же", "unterhalb"], ["вы́ше", "oberhalb"], ["поми́мо", "abgesehen von, außer"], ["бли́зко от", "nahe bei"], ["вдали́ от", "weit weg von"], ["несмотря́ на", "trotz"], ["в тече́ние", "während, im Laufe von"], ["в хо́де", "im Verlauf von"], ["по по́воду", "wegen, bezüglich"], ["в связи́ с", "im Zusammenhang mit"], ["в результа́те", "infolge"], ["в отли́чие от", "im Unterschied zu"], ["по сравне́нию с", "im Vergleich zu"], ["по отноше́нию к", "gegenüber, in Bezug auf"], ["в це́нтре", "mitten in"], ["в ра́мках", "im Rahmen von"], ["в честь", "zu Ehren von"], ["в слу́чае", "im Fall von"], ["в сто́рону", "in Richtung"], ["вме́сте с", "zusammen mit"], ["незави́симо от", "unabhängig von"], ["по ме́ре", "je nach, im Maße"], ["по направле́нию к", "in Richtung auf"], ["в по́льзу", "zugunsten"], ["за счёт", "auf Kosten von"], ["в преде́лах", "innerhalb (der Grenzen) von"], ["по причи́не", "aus dem Grund"], ["в ви́де", "in Form von"], ["с по́мощью", "mit Hilfe von"], ["при по́мощи", "mittels"], ["во вре́мя", "während"], ["в нача́ле", "am Anfang von"], ["в конце́", "am Ende von"], ["на протяже́нии", "im Verlauf von"], ["в а́дрес", "an die Adresse von"], ["по слу́чаю", "anlässlich"], ["в ответ на", "als Antwort auf"]];
const KONJS=new Set(KONJ.map(p=>p[0].replace(/\u0301/g,'')));
const PREPS=new Set('в во на с со к ко по из у от за о об обо до для без под над через при про после перед между около вокруг среди против кроме вместо ради вдоль сквозь мимо возле напротив внутри вне из-за из-под благодаря'.split(' ').concat(PREP100.map(p=>p[0].replace(/\u0301/g,'')).filter(p=>!p.includes(' ')))); // kept out of the adverb lessons
const svg=b=>`<svg viewBox="0 0 320 200" role="img" aria-label="Bild"><defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><path d="M8 186H312" stroke="var(--sep)" stroke-width="4" stroke-linecap="round"/>${b}</svg>`;
const TBL='<rect x="90" y="100" width="140" height="12" rx="3" fill="#8a5a33"/><rect x="102" y="112" width="10" height="73" fill="#8a5a33"/><rect x="208" y="112" width="10" height="73" fill="#8a5a33"/>';
const BOX=(x,w=100)=>`<rect x="${x}" y="105" width="${w}" height="80" rx="6" fill="#d49a5b"/><rect x="${x-4}" y="99" width="${w+8}" height="14" rx="4" fill="#b97a3f"/><rect x="${x+w/2-6}" y="99" width="12" height="86" fill="#e8c48f"/>`;
const OB=(x,inner='')=>`<rect x="${x}" y="105" width="100" height="80" rx="6" fill="#a96d34"/><path d="M${x} 105L${x-18} 86H${x+22}L${x+40} 105ZM${x+100} 105L${x+118} 86H${x+78}L${x+60} 105Z" fill="#b97a3f"/>${inner}<rect x="${x}" y="128" width="100" height="57" rx="6" fill="#d49a5b"/>`;
const BALL=(x,y,r=18)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f0625a"/><path d="M${x-r*.7} ${y-r*.3}q${r*.7} ${r*.6} ${r*1.4} 0" stroke="#fff" stroke-width="3" fill="none" opacity=".75"/>`;
const AR=d=>`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="7 6" marker-end="url(#ah)"/>`;
// [Satz, Präposition, Deutsch, Regel, Bild]
const SCENES=[
 ['Мяч лежи́т _ столе́.','на','Der Ball liegt auf dem Tisch.','на + Präpositiv = auf (wo?)',TBL+BALL(160,82)],
 ['Мяч лежи́т _ коро́бке.','в','Der Ball liegt in der Kiste.','в + Präpositiv = in (wo?)',OB(110,BALL(160,118))],
 ['Мяч лежи́т _ столо́м.','под','Der Ball liegt unter dem Tisch.','под + Instrumental = unter',TBL+BALL(160,168)],
 ['Мяч виси́т _ столо́м.','над','Der Ball schwebt über dem Tisch.','над + Instrumental = über',TBL+BALL(160,40)+'<path d="M160 62V96" stroke="var(--mut)" stroke-width="2" stroke-dasharray="4 5"/>'],
 ['Мяч лежи́т _ коро́бкой.','за','Der Ball liegt hinter der Kiste.','за + Instrumental = hinter',BALL(185,92)+BOX(110)],
 ['Мяч лежи́т _ коро́бкой.','пе́ред','Der Ball liegt vor der Kiste.','пе́ред + Instrumental = vor',BOX(110)+BALL(160,164,22)],
 ['Мяч лежи́т _ коро́бкой.','ря́дом с','Der Ball liegt neben der Kiste.','ря́дом с + Instrumental = neben',BOX(80)+BALL(232,168)],
 ['Мяч лежи́т _ коро́бками.','ме́жду','Der Ball liegt zwischen den Kisten.','ме́жду + Instrumental = zwischen',BOX(30,80)+BOX(210,80)+BALL(160,168)],
 ['Мяч лети́т _ коро́бку.','в','Der Ball fliegt in die Kiste.','в + Akkusativ = wohin? (hinein)',OB(190)+BALL(48,70)+AR('M68 60Q170 0 236 112')],
 ['Мяч вылета́ет _ коро́бки.','из','Der Ball fliegt aus der Kiste.','из + Genitiv = woher? (heraus)',OB(50)+BALL(262,70)+AR('M100 112Q150 10 240 66')],
 ['Мяч па́дает _ стол.','на','Der Ball fällt auf den Tisch.','на + Akkusativ = wohin? (auf)',TBL+BALL(36,40)+AR('M54 44Q130 10 156 76')],
 ['Мяч па́дает _ коро́бки.','с','Der Ball fällt von der Kiste herunter.','с + Genitiv = von … herunter',BOX(50)+BALL(100,81)+AR('M120 80Q220 70 250 168')],
 ['Мяч ка́тится _ коро́бке.','к','Der Ball rollt zur Kiste.','к + Dativ = zu … hin',BOX(200)+BALL(40,168)+AR('M64 168H184')],
 ['Мяч ка́тится _ коро́бки.','от','Der Ball rollt von der Kiste weg.','от + Genitiv = von … weg',BOX(200)+BALL(178,168)+AR('M154 168H34')],
 ['Мяч лети́т _ коро́бку.','че́рез','Der Ball fliegt über die Kiste.','че́рез + Akkusativ = über … hinweg',BOX(110)+BALL(40,168)+AR('M56 152Q160 -20 272 168')],
 ['Мяч ка́тится _ коро́бки.','вокру́г','Der Ball rollt um die Kiste herum.','вокру́г + Genitiv = um … herum',BOX(110)+BALL(52,150)+AR('M60 128A100 60 0 1 1 72 170')],
 ['Мяч ка́тится _ стол.','под','Der Ball rollt unter den Tisch.','под + Akkusativ = wohin? (darunter)',TBL+BALL(32,168)+AR('M56 168H150')],
];
SCENES.slice(0,8).forEach((r,i)=>r[5]=`img/praep/wo-${i}.webp`); // Gemini pictures for „wo?“ (same order as tools/cut.py: на в под над за перед рядом с между)
SCENES.slice(8,17).forEach((r,i)=>r[5]=`img/praep/wohin-${i}.webp`); // „wohin?“: в из на с к от через вокруг под
// before the picture lessons: what „wo? wohin? woher?“ means and which case follows
const PREP_INTRO=()=>`<details class="rx" open><summary>Wo? – где? (Ort, keine Bewegung)</summary><p>Der Ball <b>liegt</b> irgendwo. в und на nehmen hier den <b>Präpositiv</b>, die anderen meist den <b>Instrumental</b>.</p>${RT([['Präposition','Deutsch','Beispiel'],['в + Präp.','in','в коро́бке'],['на + Präp.','auf','на столе́'],['под + Instr.','unter','под столо́м'],['над + Instr.','über','над столо́м'],['за + Instr.','hinter','за коро́бкой'],['пе́ред + Instr.','vor','пе́ред коро́бкой'],['ря́дом с + Instr.','neben','ря́дом с коро́бкой'],['ме́жду + Instr.','zwischen','ме́жду коро́бками']])}</details>
<details class="rx" open><summary>Wohin? – куда́? (Bewegung zum Ziel)</summary><p>Der Ball <b>fliegt, fällt, rollt</b> irgendwohin. в, на, под, за nehmen jetzt den <b>Akkusativ</b>.</p>${RT([['Präposition','Deutsch','Beispiel'],['в + Akk.','in … hinein','в коро́бку'],['на + Akk.','auf … drauf','на стол'],['под + Akk.','unter … drunter','под стол'],['к + Dat.','zu … hin','к коро́бке'],['че́рез + Akk.','über … hinweg','че́рез коро́бку']])}</details>
<details class="rx" open><summary>Woher? – отку́да? (Bewegung weg)</summary><p>Der Ball kommt von irgendwo. Danach steht immer der <b>Genitiv</b>.</p>${RT([['Präposition','Deutsch','Beispiel'],['из + Gen.','aus … heraus','из коро́бки'],['с + Gen.','von … herunter','с коро́бки'],['от + Gen.','von … weg','от коро́бки'],['вокру́г + Gen.','um … herum','вокру́г коро́бки']])}</details>
<p class="hint">Merktrick: в ↔ из (hinein ↔ heraus), на ↔ с (drauf ↔ herunter), к ↔ от (hin ↔ weg).</p>`;
const picEx=([ru,ok,de,rule,pic,img])=>({t:'gapt',g:[ru,ok,[],'',rule],p:[ru.replace('_',ok),'',de,rule],end:0,pic:img?`<img class="ppic" src="${img}" alt="Bild">`:svg(pic)});
let PRON=null,VF=null; // VF: verbs with prefixes (prefixes.json), shown like grammar topics
const topicById=id=>(GR||[]).concat(VF||[],WAL||[]).find(x=>x.id===id);
const tLvC=t=>LVC[t.lvl]||(t.lvl==='W'?'#0b7285':'#3a86f0'),tLvN=t=>LVN[t.lvl]||(t.lvl==='W'?'Wurzelfamilie – gleiche Wurzel':'Verben mit Vorsilben');
async function practiceWA(k,i,btn){
 if(k==='h'){const r=HOM[i];return start(-1,{id:`w-h-${i}`,title:`Gleiche Wörter · ${r.t}`,u:{name:'Gleiche Wörter',c:'#0ca678',p:r.items},items:shuf(r.items),noType:1,
  extra:r.gaps.map(g=>({t:'gap',g,p:[g[0].replace('_',g[1]),'',g[3],g[4]]})),more:()=>shuf([...r.items.map(p=>mkQ(pick(['ru2de','de2ru','hear']),p)),...r.gaps.map(g=>({t:'gap',g,p:[g[0].replace('_',g[1]),'',g[3],g[4]]}))])})}
 if(k==='r'&&i<3){const sc=i===0?SCENES.slice(0,8):i===1?SCENES.slice(8):shuf(SCENES).slice(0,10);
  return start(-1,{id:`w-r-${i}`,title:`Präpositionen · ${PREP_ROWS[i]}`,u:{name:'Präpositionen',c:'#e0a100',p:[]},items:[],lead:[{t:'intro',html:PREP_INTRO()}],extra:shuf(sc).map(picEx),more:()=>shuf(sc).map(picEx)})}
 if(k==='p'){const t=PRON[i];return start(-1,{id:`w-p-${i}`,title:`Pronomen · ${t.title}`,u:{name:t.title,c:'#2f9e68',p:[]},items:[],extra:shuf(t.ex).map(gramEx),more:()=>shuf(t.ex).map(gramEx)})}
 if(k==='k'){const [a,b]=RG(k)[i],pool=KONJ.slice(a,b).map(([acc,de])=>[acc,tl(acc.replace(/\u0301/g,'')),de]),title=`Konjunktionen · ${a+1}–${b}`;
  return start(-1,{id:wKey(k,i),title,u:{name:title,c:'#7048e8',p:pool},items:shuf(pool).slice(0,QN),extra:[],noType:1,more:()=>shuf(pool).slice(0,QN).map(p=>mkQ(pick(['ru2de','de2ru','hear']),p))})}
 btn.disabled=true;
 const f=k==='r'?'x':k;
 try{DR[f]=DR[f]||await fetch(`drills-${f}.json?v=${DV}`).then(r=>{if(!r.ok)throw r.status;return r.json()})}catch(e){btn.disabled=false;return}
 btn.disabled=false;
 const [a,b]=k==='r'?[0,500]:RG(k)[i],part=DR[f].slice(a,b),m=WA.find(x=>x[0]===k);
 const title=`${m[1]} · ${k==='r'?PREP_ROWS[i]:`Top ${a+1}–${b}`}`,id=wKey(k,i);
 if(k==='x'||k==='r'){const isP=([acc])=>PREPS.has(acc.replace(/'/g,'')),src=k==='r'?DR.x.slice(0,500).filter(isP):DR.x.filter(x=>!isP(x)&&!KONJS.has(x[0].replace(/'/g,''))).slice(a,b); // prepositions from the 500 most frequent words; adverbs: 500 without prepositions and conjunctions
  const tup=([acc,de])=>[acc.replace(/'/g,'\u0301'),tl(acc.replace(/'/g,'')),de],pool=src.map(tup);
  return start(-1,{id,title,u:{name:title,c:m[3],p:pool},items:shuf(pool).slice(0,QN),extra:[],noType:1,lead:k==='r'?[{t:'intro',ref:['Präpositionen und ihre Fälle']}]:[],more:()=>shuf(pool).slice(0,QN).map(p=>mkQ(pick(['ru2de','de2ru','hear']),p))})}
 const kn=part.map(ds=>ds.filter(d=>known(d[4]))).filter(ds=>ds.length),src=kn.length?kn:part; // only cases already done – if none, all
 const batch=()=>shuf(src.map(ds=>pick(ds))).slice(0,QN).map(d=>gramEx({ru:d[0],ok:d[1],wr:d[2],full:d[0].replace('_',d[1]),de:d[3],rule:d[4],hint:d[4].split(' →')[0]})),ex=batch();
 const words=part.map(ds=>{const m_=ds[0][4].match(/^(.+?) \((.+?)\) →/);return m_?[m_[1],m_[2]]:null}).filter(Boolean); // lemma (meaning) from the rule text
 const ref={n:['Substantive: Endungen Singular','Substantive: Endungen Plural'],v:['Verben: Gegenwart','Aspekt: imperfektiv / perfektiv'],a:['Adjektive: Endungen'],p:['Personalpronomen in allen Fällen']}[k];
 start(-1,{id,title,u:{name:title,c:m[3],p:[]},items:[],lead:ref?[{t:'intro',ref,words:k==='n'?null:words}]:[],extra:ex,more:batch});
}
gvc.addEventListener('input',e=>{if(e.target.id==='aspq'){aspQ=e.target.value;$('#aspl').innerHTML=aspList()}});
gvc.onclick=e=>{if(aspClick(e))return;if(gvc.dataset.ln){const t=lnById(gvc.dataset.ln),tb=e.target.closest('[data-lnt]');if(tb){lnTab=tb.dataset.lnt;return openLn(t.id)}const st=e.target.closest('[data-lst]');if(st)return lnStage(t,st.dataset.lst);const dg=e.target.closest('[data-ldg]');if(dg)return lnDialog(t,+dg.dataset.ldg.slice(0,-1),dg.dataset.ldg.slice(-1));const le=e.target.closest('[data-lerr]');if(le){gv.hidden=true;return practiceErr('l-'+t.id)}}const td=e.target.closest('[data-tdik]');if(td){gv.hidden=true;const r=topById(td.dataset.tdik),pool=r.ws.map(([a,d])=>[a,tl(a.replace(/\u0301/g,'')),d]),ln=pool.filter(twL);
 return start(-1,{id:'td-'+td.dataset.tdik,title:`Diktat · ${r.b}`,u:{name:r.b,c:'#d6336c',p:pool},items:[],extra:shuf(ln.length>=10?ln:pool).slice(0,QN).map(p=>mkQ('dik',p))})} // learned words first: you write what you already know
 const gs=e.target.closest('[data-gst]');if(gs)return stageStart(topicById(gvc.dataset.t),gs.dataset.gst);const ge=e.target.closest('[data-gerr]');if(ge){gv.hidden=true;return practiceErr('g-'+ge.dataset.gerr)}
 const ts=e.target.closest('[data-tstart]');if(ts){gv.hidden=true;return practiceTop(ts.dataset.tstart)}const sp=e.target.closest('[data-s]');if(sp)return say(sp.dataset.s,.8);const tr=e.target.closest('[data-gtr]'),b=tr||e.target.closest('[data-gp]');if(!b)return;const t=topicById(b.dataset.gp||b.dataset.gtr);
 gv.hidden=true;
 if(tr)return start(-1,{id:'gt-'+t.id,src:'g-'+t.id,title:'Übersetzen · '+t.title,u:{name:t.title,c:tLvC(t),p:[]},items:[],extra:shuf(t.ex.map(trEx))});
 start(-1,{id:'g-'+t.id,title:t.title,u:{name:t.title,c:tLvC(t),p:t.ex.filter(x=>x.b).map(x=>[x.full])},items:[],extra:gramMix(t.ex,t.lvl),ero:BEG(t.lvl)?null:(x=>[x.full,'',x.de])(pick(t.ex))})}; // p: spare tiles for sentence building

// ---- saved words ----
// Everyday sentences (sentences.json, built from tools/sentences.txt): gap = pick the right form, build = order the words.
let SENT=null;
const sentEx=(x,kind)=>x.b?gramEx(x):kind==='gap'?{t:'gap',g:[x.ru,x.ok,shuf(x.wr).slice(0,3),x.de,x.rule],p:[x.full,'',x.de,x.rule]}:{t:'build',p:[x.full,'',x.de,x.rule]};
const nk=s=>s.toLowerCase().replace(/ё/g,'е').replace(/\u0301/g,'');
const toks=s=>nk(s).match(/[а-я-]+/g)||[];
// every form of a word (дом → дома, доме, домом …) from its forms/*.json record, to find it inside sentences
const formsOf=(w,f)=>{const set=new Set([w.k]);if(f)for(const v of Object.values(f))if(Array.isArray(v))for(const x of v.flat())if(typeof x==='string')for(const y of x.split(','))if(y.trim())set.add(nk(y.replace(/'/g,'').trim()));return set};
// word training: each saved word is practised on its own – meaning both ways, writing it, two of its forms – plus one sentence
function formEx(w,f){
 if(!f)return [];
 const one=x=>x&&x!=='-'?stress(x.split(',')[0].trim()):'',out=[];
 const add=(cells,ru,de,rule)=>{const ok=one(cells.pick),wr=[...new Set(cells.all.map(one))].filter(x=>x&&n2(x)!==n2(ok));
  if(ok&&wr.length)out.push({...gramEx({ru,ok,wr,full:ru.replace('_',ok),de,rule:rule+': '+ok,hint:w.acc}),form:1})};
 if(f.t==='n'&&f.sg){const all=[...f.sg,...(f.pl||[])];
  for(const[num,arr]of[['Singular',f.sg],['Plural',f.pl]])(arr||[]).forEach((x,i)=>{if(i||num==='Plural')add({pick:x,all},`${CASE[i][1]} _`,`${w.acc} – ${CASE[i][0]} ${num}`,`${CASE[i][0]} ${num}`)})}
 else if(f.t==='v'){const all=[...(f.pres||[]),...(f.past||[])],P=['я','ты','он / она','мы','вы','они'],H=['он','она','оно','они'];
  (f.pres||[]).forEach((x,i)=>add({pick:x,all},`${P[i].split(' ')[0]} _`,`${w.acc} – ${P[i]}-Form`,`${P[i]}-Form ${w.p==='vp'?'(Zukunft)':'(Präsens)'}`));
  (f.past||[]).forEach((x,i)=>add({pick:x,all},`вчера́ ${H[i]} _`,`${w.acc} – Vergangenheit, ${H[i]}`,'Vergangenheit'))}
 else if(f.t==='a'&&f.decl){const all=f.decl.flat(),G=['männlich','weiblich','sächlich','Mehrzahl'];
  f.decl.forEach((row,i)=>row.forEach((x,g)=>{if(i||g)add({pick:x,all},`${CASE[i][1]} _`,`${w.acc} – ${CASE[i][0]} ${G[g]}`,`${CASE[i][0]} ${G[g]}`)}))}
 return out;
}
async function practiceSaved(btn){
 btn.disabled=true;
 const ws=shuf(S[S.scat||'saved'].map(k=>D[DK.get(k)-1]).filter(Boolean)).slice(0,5); // only words of the open list
 const [fs]=await Promise.all([
  Promise.all(ws.map(w=>chunk(Math.floor((w.r-1)/500)).then(c=>c[(w.r-1)%500]).catch(()=>null))),
  SENT?0:fetch('sentences.json?v='+DV).then(r=>r.json()).then(x=>SENT=x).catch(()=>SENT=[])]);
 btn.disabled=false;
 const P=w=>[w.acc,w.tr,w.de],items=ws.map(P),used=new Set(),rest=[];
 const pad=Array.from({length:30},()=>D[Math.floor(Math.random()*3000)]).filter(x=>!ws.includes(x)).map(P); // other words as wrong options
 ws.forEach((w,i)=>{const p=items[i];
  rest.push({t:pick(['de2ru','hear']),p});if(!w.bare.includes(' '))rest.push({t:'type',p});
  rest.push(...shuf(formEx(w,fs[i])).slice(0,2));
  const F=formsOf(w,fs[i]),x=shuf(SENT.filter(x=>!used.has(x)&&sentOK(x)&&toks(x.full).some(t=>F.has(t))))[0];if(x){used.add(x);rest.push(sentEx(x,'gap'))}});
 const cat=S.scat||'saved',lab=(WLs().find(x=>x[0]===cat)||['','Gemerkt'])[1];
 start(-1,{id:'saved-'+cat,title:lab+' · üben',u:{name:'Gemerkt',c:'#f0625a',p:[...items,...pad]},items:[],lead:shuf(items.map(p=>({t:'ru2de',p}))),extra:rest,ero:(x=>x&&[x.full,'',x.de])([...used][0]||pick(SENT.filter(sentOK)))}); // meaning first, then the rest mixed
}
// „Möchte ich lernen“ trains with cards instead of the normal training: look at the word, flip, then ✓ (knew it → Kann ich schon) or ✕ (stays, goes to the back)
let lFlip=false,lSess=null; // lSess: {n: cards in this round, i: answered, ok: knew}
function learnCard(w){
 const r=lSess;
 if(r.i>=r.n||!w)return `<div class="card pod"><div class="podh"><span>Karten</span></div><p class="pde">Fertig! ${r.ok} von ${r.n} gewusst.</p><p class="note">Gewusste Wörter sind jetzt in „Kann ich schon“.</p><div class="fcb"><button class="no" data-lend>Schließen</button>${S.learn.length?'<button class="yes" data-lstart>Nochmal</button>':''}</div></div>`;
 return `<div class="card pod"><div class="podh"><span>Karten</span><small>${r.i+1} von ${r.n}</small></div>
 <button class="fc${lFlip?' flip':''}" data-lflip aria-label="Karte umdrehen"><div class="fci">
  <div class="fcf"><div class="pru">${esc(w.acc)}</div><small>${lFlip?'':'Sag die Übersetzung laut und tipp zum Umdrehen'}</small></div>
  <div class="fcf back"><div class="pde">${esc(w.de)}</div><small>${esc(w.acc)}${w.p==='x'?'':' · '+POSL[w.p]}</small></div></div></button>
 ${lFlip?`<div class="fcb"><button class="no" data-lans="0" aria-label="Falsch – bleibt hier">✕</button><button class="spk" data-s="${esc(w.bare)}" aria-label="Anhören">${I.spk}</button><button class="yes" data-lans="1" aria-label="Richtig – nach Kann ich schon">✓</button></div><p class="note" style="text-align:center">✓ wandert nach Kann ich schon, ✕ bleibt hier</p>`
  :`<div class="fcb"><button class="no" data-lend style="font-size:16px">Beenden</button></div>`}</div>`;
}
// ---- people, places and map of the „Welt“: pictures drawn with Gemini (cut by tools/cut.py into img/) ----
const stage=(id,ex,small)=>`<div class="wst${small?' sm':''}" style="background-image:url(img/bg/${id}.webp)" aria-hidden="true"><img class="who" src="img/ch/${id}.webp" alt=""></div>`;
const COIN='<img class="coin" src="img/ui/coin.webp" alt="10 Rubel">';
const ava=id=>`<span class="wava"><img src="img/ch/${id}.webp" alt=""></span>`; // small face next to chat messages
// mouth moves while the line is spoken
let talkT=0;function talk(el,text){if(!el)return;el.classList.add('talk');clearTimeout(talkT);talkT=setTimeout(()=>el.classList.remove('talk'),Math.min(7000,400+text.length*75))}
// ---- „Welt“: a small map of places (welt.json). Each place: a scripted scene, a falling-words mini game, a chat with a local (AI) ----
let WP=null,WQ=[],wView=null,wTimer=0;const MH=104.4,my=y=>y/MH*100; // map picture is 100 × 104.4 units
const wEl=$('#welt');
const wP=id=>WP.find(p=>p.id===id),WS=()=>S.world;
const wStop=()=>{clearTimeout(wTimer);wGame&&(wGame.over=true);document.body.style.overflow='';document.body.classList.remove('inchat')};
const wCoins=n=>{WS().c+=n;save();$('#wcoins').innerHTML=COIN+' '+WS().c};
async function renderWelt(){
 if(!henT)henT=setInterval(henLife,7000);
 $('#wcoins').innerHTML=COIN+' '+WS().c;
 if(!WP){wEl.innerHTML='<p class="empty" lang="ru">Загру́жается …</p>';try{const j=await (await fetch('welt.json?v='+DV)).json();WP=j.places||j;WQ=j.quests||[];for(const p of WP){p.icon=`<img class="ico" src="img/pin/${p.id}.webp" alt="">`;for(const i of p.shop?.items||[])i.icon=`<img src="img/ya/${i.id}.webp" alt="">`}}catch(e){wEl.innerHTML='<p class="empty" lang="ru">Не получи́лось загрузи́ть.</p>';return}}
 if(WS().open.includes('pc')&&!WS().pcRef){WS().pcRef=1;WS().open=WS().open.filter(x=>x!=='pc');if(WS().at==='pc')WS().at='cafe';wCoins(wP('pc').cost);toast(`💻 Компью́тер тепе́рь в ко́мнате – ${wP('pc').cost} моне́т обра́тно`)} // the computer moved from the map into the room
 if(!wView)return wRoom();
 ({map:()=>wMap(),tv:wTv,place:wPlace,scene:wScene,game:wGameView,chat:wChat,shop:wShop,roulette:wRoulette,hshop:wHshop,shelf:wShelf})[wView.k]();
}
// daily bonus: 5 coins, 25 on every 7th day in a row
let wBonusMsg='';
function wBonus(){
 const w=WS(),t=dayN();
 if(w.bday===t)return wBonusMsg?`<div class="card prac wbon got"><span class="wchest"><img src="img/ui/coins.webp" alt=""></span><div><b>${R(...wBonusMsg)}</b><small>${R('Сле́дующий бо́нус – за́втра.','Morgen gibt’s den nächsten Bonus.')}</small></div></div>`:'';
 const n=w.bday===t-1?(w.bn||0)+1:1;
 return `<div class="card prac wbon"><span class="wchest"><img src="img/ui/gift.webp" alt=""></span><div><b>${R('Ежедне́вный бо́нус','Tagesbonus')}</b><small>${R(`${n}-й день подря́д${n%7===0?' – сего́дня 25 моне́т!':' · на 7-й день – 25 моне́т'}`,`Tag ${n} in Folge${n%7===0?' – heute 25 Münzen!':' · am 7. Tag gibt’s 25 Münzen'}`)}</small></div><button data-wbonus lang="ru">Откры́ть</button></div>`;
}
function wBonusTake(){
 const w=WS(),t=dayN();if(w.bday===t)return;
 w.bn=w.bday===t-1?(w.bn||0)+1:1;w.bday=t;const g=w.bn%7===0?25:5;wBonusMsg=[`+${g} моне́т – ${w.bn}-й день подря́д!`,`+${g} Münzen – Tag ${w.bn} in Folge!`];wCoins(g);
 const c=wEl.querySelector('.wbon');if(c){c.querySelector('.wchest').classList.add('open');setTimeout(()=>renderWelt(),700)}
}
// ---- Hühner-Shop: clothes for the chicken (worn on the map and in the mini game) and decorations for the map ----
// the world speaks Russian: German only after tapping 🇦🇹
const dh=()=>'tipp';let wDe=false;
const deOn=()=>dh()==='immer'||(dh()==='tipp'&&wDe),pRu=p=>p.ru||p.name,DE=t=>`<small class="de"${deOn()?'':' hidden'}>${esc(t)}</small>`;
const R=(ru,de)=>`<span lang="ru">${ru}</span>${DE(de)}`,ruPl=(n,a,b,c)=>{const m=n%100,k=n%10;return m>10&&m<20?c:k===1?a:k>1&&k<5?b:c};
$('#wdeb').onclick=()=>{wDe=!wDe;$('#wdeb').classList.toggle('on',wDe);$('#wdeb').setAttribute('aria-pressed',wDe);wEl.querySelectorAll('small.de').forEach(x=>x.hidden=!wDe)}; // German help for the whole world, one tap
const HS=[ // id, picture, Russian, German, price, slot
 ['sharf','🧣','шарф','Schal',25,'neck'],
 ['ochki','🕶️','очки́','Sonnenbrille',30,'eyes'],
 ['shlyapa','🎩','шля́па','Zylinder',40,'head'],
 ['ushanka','','уша́нка','Fellmütze',60,'head'],
 ['valenki','','ва́ленки','Filzstiefel',50,'feet'],
 ['kokoshnik','','кокошник','Kokoschnik',90,'head'],
 ['korona','👑','коро́на','Krone',150,'head'],
 ['matryoshka','🪆','матрёшка','Matrjoschka',50,'decor',[[42,68],[68,94],[8,86]]],
 ['snegovik','☃️','снегови́к','Schneemann',35,'decor',[[92,28],[90,92]]],
 ['yolka','🎄','ёлка','Tannenbaum',45,'decor',[[5,8],[28,6],[4,76],[56,100]]],
 ['chaynik','🫖','ча́йник','Teekanne',30,'decor',[[70,64]]],
 // aus Kärnten und Österreich
 ['alpenhut','','альпи́йская шля́па','Tirolerhut',70,'head'],
 ['kepka','🧢','ке́пка','Kappe',35,'head'], // icon: the cap cut out of henne-kepka.jpg
 ['dirndl','','дирндль','Dirndl',80,'neck'],
 ['edelweiss','','эдельве́йс','Edelweiß',30,'decor',[[96,60],[93,10],[3,40]]],
 ['flagge','','флаг Кари́нтии','Kärntner Fahne',25,'decor',[[40,6],[96,44]]],
 ['kasnudeln','🥟','каринти́йские варе́ники','Kärntner Kasnudeln',40,'decor',[[6,97],[46,97]]],
 ['lindwurm','🐉','линдву́рм','Lindwurm (Klagenfurt)',100,'decor',[[96,78]]],
 // Russisch, Österreichisch und einfach gemütlich (img/hs from kurica-dinge.jpg, tools/cut_dinge.py); only in the room (RDEC), the map has no free spots
 ['balalayka','','балала́йка','Balalaika',45,'decor',[]],
 ['bliny','','блины́','Blini (Palatschinken)',30,'decor',[]],
 ['lozhka','','хохломска́я ло́жка','Chochloma-Löffel',25,'decor',[]],
 ['pryanik','','пря́ник','Lebkuchen',25,'decor',[]],
 ['sacher','','торт «За́хер»','Sachertorte',40,'decor',[]],
 ['schnitzel','','шни́цель по-ве́нски','Wiener Schnitzel',40,'decor',[]],
 ['glocke','','альпи́йский колоко́льчик','Kuhglocke',35,'decor',[]],
 ['ski','','лы́жи','Ski',60,'decor',[]],
 ['girlyanda','','гирля́нда','Lichterkette',35,'decor',[]],
 ['gitara','','гита́ра','Gitarre',70,'decor',[]],
 ['proigryvatel','','прои́грыватель','Plattenspieler',80,'decor',[]],
 ['myach','','футбо́льный мяч','Fußball',30,'decor',[]],
];
const HSD=['balalayka','bliny','lozhka','pryanik','sacher','schnitzel','glocke','ski','girlyanda','gitara','proigryvatel','myach']; // one sheet img/hs/dinge.webp, 4 × 3 (tools/cut_dinge.py)
for(const h of HS){const k=HSD.indexOf(h[0]);h[1]=k<0?`<img src="img/hs/${h[0]}.webp" alt="">`:`<span class="hsp" style="background-position:${k%4/3*100}% ${(k/4|0)/2*100}%"></span>`}
const hsI=id=>HS.find(h=>h[0]===id),hsW=()=>WS().wear||={};
const HROWS=['','ushanka','shlyapa','kokoshnik','korona','alpenhut','kepka']; // rows of img/hen.webp, same order as hats in tools/cut.py
function hen(){ // one picture per outfit, all in img/hen.webp (rows: hats, columns: glasses × neck × boots – tools/cut.py)
 const w=hsW();
 const row=HROWS.indexOf(w.head||''),col=(w.eyes?6:0)+({sharf:2,dirndl:4}[w.neck]||0)+(w.feet?1:0);
 return `<span class="hen" role="img" aria-label="Henne"><i class="hsvg" style="background-position:${col/11*100}% ${Math.max(0,row)/(HROWS.length-1)*100}%"></i></span>`;
}
function wDecor(){return (WS().own||[]).map(hsI).filter(h=>h&&h[5]==='decor'&&!(WS().hide||[]).includes(h[0])).map(h=>h[6].map(([x,y])=>`<span class="wdec" style="left:${x}%;top:${my(y)}%">${h[1]}</span>`).join('')).join('')}
let hsMsg='';
// bookshelf: real Russian texts (texts.json entries with an author, built from tools/texts.txt); opens them in the normal reader
const BOOKI={'Ма́ленькие расска́зы':'kids','У́мная га́лка':'galka','Мураве́й и голу́бка':'murav','Ко́сточка':'kost','Ста́рый дед и вну́чек':'ded','Лев и соба́чка':'lev'}; // covers img/books/<name>.webp (Gemini sheet buecher, tools/cut.py)
async function wShelf(){
 if(!TX){wEl.innerHTML='<p class="empty" lang="ru">Загру́жается …</p>';try{TX=await (await fetch('texts.json?v='+DV)).json()}catch(e){wEl.innerHTML='<p class="empty" lang="ru">Не получи́лось загрузи́ть.</p>';return}}
 const read=WS().books||[];
 wEl.innerHTML=`<div class="wtop"><button data-wback="room" lang="ru">‹ Ко́мната</button></div><section class="card shelf"><h3><img class="ico" src="img/ui/shelf.webp" alt=""> ${R('Кни́жная по́лка','Bücherregal')}</h3><p class="hint">${R('Настоя́щие расска́зы ру́сских писа́телей: Лев Толсто́й писа́л их для крестья́нских дете́й, Дании́л Хармс – для взро́слых. Чита́й, слу́шай и пиши́ дикта́нт. За ка́ждую но́вую кни́гу +10 моне́т.','Echte Geschichten russischer Autoren: Lew Tolstoi schrieb sie für Bauernkinder, Daniil Charms für Erwachsene. Lesen, anhören, Diktat schreiben. Für jedes neue Buch +10 Münzen.')}</p>
  <div class="books">${TX.filter(t=>t.by).map(t=>`<button class="book" data-wbook="${t.id}"><i><img src="img/books/${BOOKI[t.title]||'open'}.webp" alt=""></i><b lang="ru">${esc(t.title)}</b><small lang="ru">${esc(t.by)}</small><small><span class="lv lv-${t.lvl}">${t.lvl}</span> ${t.s.length} ${ruPl(t.s.length,'предложе́ние','предложе́ния','предложе́ний')}${read.includes(t.id)?' · ✓':''}</small></button>`).join('')}</div></section>`;
}
async function wBook(id){
 if(!(WS().books||=[]).includes(id)){WS().books.push(id);wCoins(10);toast('📚 +10 моне́т за но́вую кни́гу!')}
 await openTexts();rvText=TX.find(t=>t.id===id);rvShelf=true;renderTexts();
}
// ---- the room: start screen of the „Welt“ (img/room: Gemini sheets zimmer + zimmer-dinge). Every object is tappable; the hen walks there first ----
// x/y = bottom centre of the object in % of the room picture, w = width in %; go = what it opens, ru/de = its name (tap on a plain object says it)
const ROOM=[
 {id:'lamp',x:50,y:53,w:8,ru:'торше́р',de:'Stehlampe'},
 {id:'shelf',x:60,y:57.5,w:15,go:'shelf',ru:'кни́жная по́лка',de:'Bücherregal'},
 {id:'map',x:81,y:43,w:13,go:'map',ru:'ка́рта',de:'Karte'},
 {id:'desk',x:26,y:66,w:25,go:'pc',ru:'компью́тер',de:'Computer'},
 {id:'tv',x:83,y:69,w:15,go:'tv',ru:'телеви́зор',de:'Fernseher'},
 {id:'phone',x:35,y:67,w:4,go:'phone',html:'<span class="rph">📱</span>',ru:'телефо́н',de:'Handy'},
 {id:'samovar',x:73,y:81,w:14,ru:'самова́р',de:'Samowar'},
 {id:'basket',x:38,y:86,w:16,go:'hshop',ru:'корзи́нка для ку́рицы',de:'Körbchen für die Henne'},
 {id:'chair',x:20,y:88,w:22,ru:'кре́сло',de:'Fauteuil'},
 {id:'plant',x:84,y:91,w:11,ru:'цвето́к',de:'Blume'},
];
const RDEC={yolka:[10,74,11],snegovik:[93,83,9],matryoshka:[58,88,6],chaynik:[44,62,5],edelweiss:[34,60,5],flagge:[38,32,7],kasnudeln:[57,63,6],lindwurm:[90,96,12],
 balalayka:[12,46,7],bliny:[22,47,5],lozhka:[67,31,4],pryanik:[60,36,4],sacher:[33,48,5],schnitzel:[62,64,6],glocke:[73,36,5],ski:[88,52,7],girlyanda:[34,19,14],gitara:[48,84,8],proigryvatel:[65,70,7],myach:[66,84,5]}; // shop decorations in the room
const RWIN='polygon(35.7% 18.0%,35.9% 24.9%,35.8% 32.1%,35.2% 34.1%,34.5% 35.4%,33.3% 36.6%,30.7% 38.3%,15.3% 46.1%,14.5% 46.1%,14.5% 34.0%,14.7% 29.6%,15.3% 28.0%,16.6% 26.9%,18.9% 26.2%,34.8% 18.1%)'; // the window glass (weather and night show there)
let rHen=[52,72];
function wRoom(){
 const x=wWx(),dec=(WS().own||[]).filter(id=>RDEC[id]&&!(WS().hide||[]).includes(id));
 const items=[...ROOM.map(o=>({...o,img:`img/room/${o.id}.webp`})),...dec.map(id=>({id,x:RDEC[id][0],y:RDEC[id][1],w:RDEC[id][2],html:hsI(id)[1],ru:hsI(id)[2],de:hsI(id)[3],dec:1}))].sort((a,b)=>a.y-b.y);
 const sky={snow:'❄',rain:'💧'}[x.k]||'';
 wEl.innerHTML=`<div class="room" id="wmap"><img class="rbg" src="img/room/zimmer.webp" alt="">
  <div class="rwin ${x.tod} ${x.k}" style="clip-path:${RWIN}">${sky?Array.from({length:14},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:-${(i*.7)%6}s">${sky}</i>`).join(''):''}</div>
  ${items.map(o=>`<button class="ri${o.go?' go':''}" data-ro="${o.id}" style="left:${o.x}%;top:${o.y}%;width:${o.w}%;z-index:${Math.round(o.y)}" aria-label="${esc(o.ru)} – ${esc(o.de)}">${o.html||`<img src="${o.img}" alt="">`}</button>`).join('')}
  <span class="when" id="when" style="left:${rHen[0]}%;top:${rHen[1]}%;z-index:${Math.round(rHen[1])+1}">${hen()}</span></div>
  ${wSky().line}<p class="hint">${R('Нажми́ на ве́щи в ко́мнате: по́лка с кни́гами, компью́тер, телеви́зор, ка́рта на стене́, корзи́нка ку́рицы.','Tipp auf die Sachen im Zimmer: Bücherregal, Computer, Fernseher, Karte an der Wand, Körbchen der Henne.')}</p>`
  +wBonus()+`<div class="wact" style="margin-top:14px"><button data-wrl><span class="em"><img src="img/ui/roulette.webp" alt=""></span><div><b>${R('Руле́тка','Roulette')}</b><small>${R('Ставь моне́ты на кра́сное и́ли чёрное.','Setz Münzen auf Rot oder Schwarz.')}</small></div></button></div>`;
}
function roomTap(id){
 const o=ROOM.find(r=>r.id===id)||(RDEC[id]&&{id,x:RDEC[id][0],y:RDEC[id][1],ru:hsI(id)[2],de:hsI(id)[3]});if(!o)return;
 const h=$('#when');rHen=[o.x+(o.x<50?6:-6),Math.min(95,Math.max(58,o.y+3))];
 if(h){h.classList.add('walk');h.style.left=rHen[0]+'%';h.style.top=rHen[1]+'%';h.style.zIndex=Math.round(rHen[1])+1}
 if(!o.go){say(o.ru,.8);roomSay(o);return} // plain things: hear and see the Russian word
 wTimer=setTimeout(()=>{h?.classList.remove('walk');
  if(o.go==='shelf'){wView={k:'shelf'};return wShelf()}
  if(o.go==='hshop'){wView={k:'hshop'};hsMsg='';return wHshop()}
  if(o.go==='map'){wView={k:'map'};return wMap()}
  if(o.go==='pc'){wView={k:'shop',id:'pc',i:0,log:[]};return wShop()}
  if(o.go==='tv'){wView={k:'tv'};return wTv()}
  if(o.go==='phone'){if(!AU)return toast('📱 Melde dich oben an, dann kannst du mit Freunden schreiben.');$('#msgd').classList.add('phone');$('#msgb').onclick()}},700);
}
function roomSay(o){
 const r=$('#wmap');r.querySelector('.hsay')?.remove();const b=document.createElement('button');b.className='hsay open rsay';
 b.style.left=o.x+'%';b.style.top=(o.y-12)+'%';b.innerHTML=`${esc(o.ru)}${DE(o.de)}`;b.onclick=()=>say(o.ru,.8);r.appendChild(b);
 setTimeout(()=>{b.isConnected&&b.remove();$('#when')?.classList.remove('walk')},2600);
}
// TV: news for learners on NewsLingo (newslingo.online/russian, articles by level) – opens in the browser, the site has no feed to show here
const NEWSU='https://newslingo.online/russian';let newsAsk=false;
function wTv(){
 wEl.innerHTML=`<div class="wtop"><button data-wback="room" lang="ru">‹ Ко́мната</button></div><div class="tvv"><img src="img/room/tv.webp" alt=""><button class="tvs" data-tvask aria-label="Nachrichten öffnen"><b lang="ru">Но́вости</b><span>NewsLingo</span></button></div>
  <div class="card tvc"><p class="tvh" lang="ru">Но́вости для тех, кто у́чит ру́сский</p>${DE('Nachrichten für Russischlernende')}
   <p class="hint">${R('Ка́ждый день – но́вые статьи́ по у́ровням: A1–A2, B1–B2 и C1.','Jeden Tag neue Artikel nach Niveau: A1–A2, B1–B2 und C1.')}</p>
   ${newsAsk?`<div class="tvq"><p>${R('Хоти́те прочита́ть но́вости в интерне́те?','Möchtest du die Nachrichten im Internet lesen?')}</p><div class="tvbtn"><button data-tvno>${R('Нет','Nein')}</button><button class="main" data-tvgo>${R('Да','Ja')}</button></div><p class="hint">${R('Откро́ется сайт','Es öffnet sich die Seite')} newslingo.online.</p></div>`
   :`<div class="tvbtn"><button class="main" data-tvask>${R('Смотре́ть но́вости','Nachrichten ansehen')}</button></div>`}</div>`;
}
function tvClick(e){
 if(e.target.closest('[data-tvask]')){newsAsk=true;wTv();return true}
 if(e.target.closest('[data-tvno]')){newsAsk=false;wTv();return true}
 if(e.target.closest('[data-tvgo]')){newsAsk=false;wTv();window.open(NEWSU,'_blank','noopener');return true}
 return false;
}
function wHshop(){
 const w=WS(),own=w.own||[],wear=hsW();
 wEl.innerHTML=`<div class="wtop"><button data-wback="room" lang="ru">‹ Ко́мната</button></div>
 <section class="card hsh"><div class="hsprev">${hen()}</div><h3>🧺 ${R('Магази́н для ку́рицы','Hühner-Shop')}</h3><p class="hint">${R('Купи́ ку́рице что́-нибудь из оде́жды. Нажми́ на ку́пленное, что́бы наде́ть и́ли снять. Украше́ния появля́ются на ка́рте.','Kauf deiner Henne etwas zum Anziehen – tipp auf Gekauftes, um es an- oder auszuziehen. Deko steht dann auf der Karte.')}</p>
 ${hsMsg?`<p class="wfb">${hsMsg}</p>`:''}${hsAsk?(h=>`<div class="wbuyo" data-hsn><div class="wbuyc"><i class="hsask">${h[1]}</i><p><b>${R(`${h[2][0].toUpperCase()+h[2].slice(1)} за ${h[4]} моне́т – купи́ть?`,`${h[3]} für ${h[4]} Münzen kaufen?`)}</b></p><p class="hint">${R(`Твои́ моне́ты: ${w.c}`,`Du hast ${w.c} Münzen.`)}</p><div class="tvbtn"><button data-hsn>${R('Нет','Nein')}</button><button class="main" data-hsy="${h[0]}">${R('Купи́ть','Kaufen')}</button></div></div></div>`)(hsI(hsAsk)):''}${[['Для ку́рицы','Für die Henne',h=>h[5]!=='decor'],['Для ко́мнаты','Fürs Zimmer',h=>h[5]==='decor']].map(([ru,de,f])=>`<h3 class="wsec">${ru} ${DE(de)}</h3><div class="hsg">${HS.filter(f).map(h=>{const has=own.includes(h[0]),on=h[5]==='decor'?has&&!(w.hide||[]).includes(h[0]):wear[h[5]]===h[0];
  return `<button class="hsi${has?' has':''}${on?' on':''}" data-hs="${h[0]}"><i>${h[1]}</i><b>${h[2]}</b>${DE(h[3])}<em>${has?(h[5]==='decor'?(on?R('✓ стои́т','✓ steht'):R('поста́вить','aufstellen')):(on?R('✓ наде́то','✓ an'):R('наде́ть','anziehen'))):`${COIN} ${h[4]}`}</em></button>`}).join('')}</div>`).join('')}</section>`;
}
let hsAsk='';
function hsTap(id,sure){
 const w=WS(),h=hsI(id);w.own||=[];hsMsg='';
 if(!w.own.includes(id)){if(w.c<h[4]){hsMsg=R(`Для э́того ну́жно ${h[4]} моне́т – у тебя́ ${w.c}.`,`Dafür brauchst du ${h[4]} Münzen – du hast ${w.c}.`);return wHshop()}
  if(!sure){hsAsk=id;return wHshop()} // ask first: coins are gone once spent
  hsAsk='';w.own.push(id);if(h[5]==='decor')w.hide=(w.hide||[]).filter(x=>x!==id);else hsW()[h[5]]=id;hsMsg=h[5]==='decor'?(h[6].length?R(`Ку́плено! ${h[2]} тепе́рь в ко́мнате и на ка́рте.`,`Gekauft! ${h[3]} steht jetzt im Zimmer und auf der Karte.`):R(`Ку́плено! ${h[2]} тепе́рь в ко́мнате.`,`Gekauft! ${h[3]} steht jetzt im Zimmer.`)):R(`Ку́плено! ${h[2]} – тепе́рь твоё.`,`Gekauft! ${h[3]} gehört jetzt dir.`);wCoins(-h[4]);return wHshop()}
 if(h[5]==='decor'){w.hide||=[];w.hide=w.hide.includes(id)?w.hide.filter(x=>x!==id):[...w.hide,id]}
 else{const wr=hsW();wr[h[5]]=wr[h[5]]===id?'':id}
 save();wHshop();
}
// ---- time of day (real clock) and weather (same all day, by season) on the map ----
function wWx(){
 const d=new Date(),m=d.getMonth(),h=d.getHours(),seed=dayN(),r=((seed*9301+49297)%233280)/233280;
 const season=[0,1,11].includes(m)?'w':m<5?'sp':m<8?'su':'au';
 const k=season==='w'?(r<.7?'snow':r<.85?'fog':'clear'):r<.2?'rain':r<.3?'fog':'clear';
 return {k,tod:h>=5&&h<10?'morning':h<17&&h>=10?'day':h>=17&&h<21?'evening':'night',season};
}
function wSky(){
 const x=wWx(),night=x.tod==='night';
 const col={morning:'rgba(255,190,110,.13)',day:'',evening:'rgba(255,120,60,.11)',night:'rgba(16,24,72,.3)'}[x.tod];
 const tint=(col?`<rect width="100" height="105" fill="${col}"/>`:'')+(x.k==='snow'?'<rect width="100" height="105" fill="rgba(255,255,255,.22)"/>':'')
  +(night?`<g fill="#ffd96a">${[[86,14],[86,24],[72,24],[76,30],[66,34],[24,18],[30,22],[62,58],[63,70],[78,62],[30,52],[44,73]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r=".7"><animate attributeName="opacity" values="1;.4;1" dur="${2+a%3}s" repeatCount="indefinite"/></circle>`).join('')}</g><text x="8" y="7" font-size="6" text-anchor="middle">🌙</text>`:'');
 const fl=x.k==='snow'?Array.from({length:36},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:-${(i*.73)%9}s;animation-duration:${7+(i%5)}s;font-size:${8+(i%3)*3}px">❄</i>`).join('')
  :x.k==='rain'?Array.from({length:40},(_,i)=>`<b style="left:${(i*29)%100}%;animation-delay:-${(i*.37)%2}s;animation-duration:${.8+(i%4)*.15}s"></b>`).join(''):'';
 const fx=`<div class="wfx ${x.k}" aria-hidden="true">${fl}</div>`;
 const ru={snow:['❄️','Сего́дня снег','Heute schneit es'],rain:['🌧️','Сего́дня дождь','Heute regnet es'],fog:['🌫️','Сего́дня тума́н','Heute ist es neblig'],clear:[night?'🌙':'☀️',night?'Я́сная ночь':'Сего́дня со́лнечно',night?'Klare Nacht':'Heute ist es sonnig']}[x.k];
 const tod={morning:['До́брое у́тро','Guten Morgen'],day:['До́брый день','Guten Tag'],evening:['До́брый ве́чер','Guten Abend'],night:['До́брой но́чи','Gute Nacht']}[x.tod];
 const line=`<button class="wwx" data-wwx>${ru[0]} <b>${tod[0]}! ${ru[1]}.</b><span class="tr">${tod[1]}! ${ru[2]}.</span></button>`;
 return {tint,fx,line};
}
// the hen on the map comes alive: hops now and then and sometimes says something (tap the bubble for German)
const HSAY=[['Пойдём гуля́ть!','Gehen wir spazieren!'],['Я хочу́ есть!','Ich habe Hunger!'],['Куда́ пойдём?','Wohin gehen wir?'],['Мне ску́чно…','Mir ist langweilig …'],['Ко-ко-ко!','Gack-gack!'],['Как дела́?','Wie geht’s?'],['Ты молоде́ц!','Du bist super!'],['Пойдём в кафе́?','Gehen wir ins Café?'],['Я люблю́ Москву́!','Ich liebe Moskau!'],['Дава́й учи́ть слова́!','Lernen wir Wörter!'],['Кру́то!','Cool!'],['Хочу́ но́вую ша́пку!','Ich will eine neue Mütze!']];
const HSAYW={snow:[['Брр, хо́лодно!','Brr, ist das kalt!'],['Сего́дня снег!','Heute schneit es!']],rain:[['Где мой зо́нтик?','Wo ist mein Regenschirm?']],night:[['Я хочу́ спать…','Ich will schlafen …'],['Споко́йной но́чи!','Gute Nacht!']]};
let henT=0;
function henLife(){
 const h=$('#when');if(!h||(wView&&wView.k!=='map')||curTab!=='welt'||document.hidden||h.classList.contains('walk'))return;
 if(Math.random()<.55){h.classList.remove('hop2');void h.offsetWidth;h.classList.add('hop2');return}
 const x=wWx(),pool=[...HSAY,...(HSAYW[x.k]||[]),...(x.tod==='night'?HSAYW.night:[])],[ru,de]=pool[Math.floor(Math.random()*pool.length)];
 $('#wmap').querySelector('.hsay')?.remove();
 const b=document.createElement('button');b.className='hsay';b.style.left=h.style.left;b.classList.add(parseFloat(h.style.left)<55?'sr':'sl');b.style.top=h.style.top;b.innerHTML=`${esc(ru)}${DE(de)}`;
 b.onclick=()=>{b.classList.toggle('open');say(ru,.8)};$('#wmap').appendChild(b);setTimeout(()=>b.isConnected&&!b.classList.contains('open')&&b.remove(),5000);
}
function wMap(sel){
 const here=wP(WS().at)||WP[0];
 const pw=$('#wmapw'),keep=pw&&[pw.scrollLeft,pw.scrollTop];
 wEl.innerHTML=`<div class="wtop"><button data-wback="room" lang="ru">‹ Ко́мната</button></div><div class="wmapw" id="wmapw"><div class="wmap" id="wmap"><img class="wmapi" src="img/karte.webp" alt=""><svg viewBox="0 0 100 104.4" preserveAspectRatio="none" aria-hidden="true">${wSky().tint}</svg>
  ${WP.filter(p=>p.id!=='pc').map(p=>{const open=WS().open.includes(p.id);return `<button class="wpin${open?'':' lock'}${p.id===here.id?' here':''}" style="left:${p.x}%;top:${my(p.y)}%" data-wp="${p.id}" aria-label="${esc(pRu(p))} – ${esc(p.name)}${open?'':' (gesperrt)'}">${wQnow()?.[0]===p.id&&open?'<b class="qb"><img src="img/ui/quest.webp" alt=""></b>':''}<i>${p.icon}</i><span lang="ru">${esc(pRu(p))}</span>${DE(p.name)}${open?'':`<small>🔒 ${p.cost}</small>`}</button>`}).join('')}
  <span class="when" id="when" style="left:${here.x}%;top:${my(here.y)}%">${hen()}</span>${wDecor()}${wSky().fx}</div></div>${wSky().line}
  <p class="hint">${R(`Нажми́ на ме́сто – ку́рица пойдёт туда́. За сце́ны, ми́ни-и́гры и разгово́ры ты получа́ешь моне́ты ${COIN} и открыва́ешь на них но́вые места́. Ка́рту мо́жно дви́гать па́льцем.`,'Tipp auf einen Ort – die Henne läuft hin. Für Szenen, Minispiele und Gespräche gibt es Münzen, damit schaltest du neue Orte frei. Die Karte kannst du mit dem Finger verschieben.')}</p>${sel?(()=>{const p=wP(sel);return `<div class="wbuyo" data-wclose><div class="card wbuyc" role="dialog" aria-label="${esc(p.name)} freischalten"><button class="wbx" data-wclose aria-label="Schließen">✕</button><div class="wbuyi">${p.icon}</div><b lang="ru">${esc(pRu(p))}</b>${DE(p.name)}<small>${WS().c>=p.cost?R(`Откры́ть ме́сто сто́ит ${p.cost} ${COIN} – у тебя́ ${WS().c}.`,`Freischalten kostet ${p.cost} Münzen – du hast ${WS().c}.`):R(`Ну́жно ${p.cost} ${COIN}, а у тебя́ то́лько ${WS().c}. Игра́й в сце́ны и ми́ни-и́гры!`,`Du brauchst ${p.cost} Münzen, hast aber erst ${WS().c}. Spiel Szenen und Minispiele!`)}</small><button class="dkgo" data-wbuy="${p.id}" ${WS().c>=p.cost?'':'disabled'} lang="ru">Купи́ть · ${p.cost} ${COIN}</button></div></div>`})():''}`+wQuests()+`<div class="wact" style="margin-top:14px"><button data-whs><span class="em"><img src="img/ui/hshop.webp" alt=""></span><div><b>${R('Магази́н для ку́рицы','Hühner-Shop')}</b><small>${R('Оде́жда для ку́рицы и украше́ния для ка́рты.','Kleidung für deine Henne und Deko für die Karte.')}</small></div></button><button data-wrl><span class="em"><img src="img/ui/roulette.webp" alt=""></span><div><b>${R('Руле́тка','Roulette')}</b><small>${R('Ставь моне́ты на кра́сное и́ли чёрное. Угада́л – ста́вка удва́ивается.','Setz deine Münzen auf Rot oder Schwarz – richtig geraten verdoppelt den Einsatz.')}</small></div></button></div>`;
 const w=$('#wmapw');if(keep){[w.scrollLeft,w.scrollTop]=keep}else{w.scrollLeft=here.x/100*w.scrollWidth-w.clientWidth/2;w.scrollTop=my(here.y)/100*w.scrollHeight-w.clientHeight/2} // start with the hen in view
 wDrag(w);
}
function wDrag(w){ // mouse: drag the map like on a phone; a drag is not a tap on a place
 let x0=0,y0=0,l0=0,t0=0,down=false,moved=false;
 w.onpointerdown=e=>{if(e.pointerType!=='mouse')return;down=true;moved=false;x0=e.clientX;y0=e.clientY;l0=w.scrollLeft;t0=w.scrollTop};
 w.onpointermove=e=>{if(!down)return;const dx=e.clientX-x0,dy=e.clientY-y0;if(Math.abs(dx)+Math.abs(dy)>5){moved=true;w.classList.add('drag')}w.scrollLeft=l0-dx;w.scrollTop=t0-dy};
 w.onpointerup=w.onpointerleave=()=>{down=false;w.classList.remove('drag')};
 w.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
}
// roulette for coins: red or black, a hit doubles the bet, 0 (green) loses
const RLO=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],RLR=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const rlCol=n=>n===0?'green':RLR.has(n)?'red':'black',RL={bet:10,col:'red',spin:false,rot:0,last:null,msg:''};
const rlWheel=`conic-gradient(${RLO.map((n,i)=>`${{green:'#1e9e5a',red:'#d63031',black:'#222'}[rlCol(n)]} ${i*360/37}deg ${(i+1)*360/37}deg`).join(',')})`;
function wRoulette(){wEl.innerHTML=`<div class="wtop"><button data-wback="room" lang="ru">‹ Ко́мната</button></div>`+rlHtml()}
function rlHtml(){
 const c=WS().c,bets=[5,10,25,50].filter(b=>b<=Math.max(c,5));if(RL.bet>c&&c>0)RL.bet=Math.min(...[5,10,25,50].filter(b=>b<=c).concat([c]));
 return `<section class="card rl"><h3>🎰 ${R('Руле́тка','Roulette')}</h3>
  <div class="rlw"><div class="rlp">▼</div><div class="rlwh" id="rlwh" style="background:${rlWheel};transform:rotate(${RL.rot}deg)"></div><div class="rlc">${RL.last===null?'?':RL.last}</div></div>
  <p class="ylab">${R('Ста́вка','Einsatz')}</p><div class="yopts">${[...new Set(bets.concat(c>0?[c]:[]))].map(b=>`<button class="${RL.bet===b?'on':''}" data-rlb="${b}">${b===c&&![5,10,25,50].includes(b)?'Всё ':''}${b}</button>`).join('')}</div>
  <p class="ylab">${R('Цвет','Farbe')}</p><div class="yopts rlc2"><button class="red ${RL.col==='red'?'on':''}" data-rlc="red">${R('Кра́сное','rot')}</button><button class="black ${RL.col==='black'?'on':''}" data-rlc="black">${R('Чёрное','schwarz')}</button></div>
  ${RL.msg?`<p class="rlm">${RL.msg}</p>`:''}
  <button class="ybtn" data-rlspin ${RL.spin||c<RL.bet||c<=0?'disabled':''}>${RL.spin?R('Кру́тится …','dreht sich'):c<=0?R('Нет моне́т','keine Münzen'):R('Крути́ть!','Drehen')}</button></section>`;
}
function rlSpin(){
 if(RL.spin||WS().c<RL.bet)return;RL.spin=true;RL.msg='';wCoins(-RL.bet);
 const n=RLO[(Math.random()*37)|0],i=RLO.indexOf(n),slice=360/37,target=360-(i+.5)*slice;
 RL.rot+=360*5+((target-RL.rot%360)+360)%360;
 const wh=$('#rlwh');wMapKeep();if(wh){}
 const el=$('#rlwh');el.style.transition='transform 3.2s cubic-bezier(.15,.85,.2,1)';el.style.transform=`rotate(${RL.rot}deg)`;
 setTimeout(()=>{RL.spin=false;RL.last=n; // own timer: the result counts even if you leave the roulette meanwhile
 const col=rlCol(n),win=col===RL.col;
  if(win){S.cnt.rl=cnt('rl')+1;wCoins(RL.bet*2)}
  RL.msg=win?`🎉 ${R('Вы вы́играли!','Gewonnen!')} +${RL.bet*2} ${COIN}`:R(`${n===0?'Зеро́! ':''}Вы проигра́ли.`,`Verloren${n===0?' – die Null ist grün':''}.`);
  if(wView?.k==='roulette'&&curTab==='welt')wRoulette()},3300);
}
const wMapKeep=()=>{const sec=document.querySelector('.rl');if(sec){const b=sec.querySelector('[data-rlspin]');b.disabled=true;b.innerHTML=R('Кру́тится …','dreht sich');sec.querySelector('.rlm')?.remove()}};
function wGo(id){
 const p=wP(id),ch=$('#when');if(WS().at===id||!ch){WS().at=id;save();wView={k:'place',id};return renderWelt()}
 WS().at=id;save();ch.classList.add('walk');ch.style.left=p.x+'%';ch.style.top=my(p.y)+'%';
 wTimer=setTimeout(()=>{wView={k:'place',id};renderWelt()},950);
}
// ---- „Aufträge“: errands over several places (welt.json → quests); WS().qa = active {id,i}, WS().qd = done ids ----
const wQ=id=>WQ.find(q=>q.id===id),wQnow=()=>{const a=WS().qa,q=a&&wQ(a.id);return q?q.steps[a.i]:null};
const wSc=v=>v.q?[wQ(v.q).steps[v.qi].slice(1)]:wP(v.id).scene;
function wQend(v,p,top){
 const q=wQ(v.q),w=WS();
 if(!v.paid){v.paid=1;w.qa.i++;if(w.qa.i>=q.steps.length){w.qa=null;(w.qd||=[]).push(q.id);v.done=1;wCoins(q.reward)}else save()}
 const nx=!v.done&&wP(q.steps[w.qa.i][0]);
 wEl.innerHTML=`${top}${stage(p.id,'h')}<div class="vn"><span class="tag">${p.who}</span><div class="t">Спаси́бо! 🎉</div></div><div class="card wrew"><h2>${v.done?R('Поруче́ние вы́полнено!','Auftrag erledigt!'):R('Продолжа́ем!','Weiter geht’s')}</h2><p>${v.done?`${R(esc(q.title),q.de)} +${q.reward} ${COIN}`:R(`Да́льше: ${nx.icon} ${esc(pRu(nx))}.`,`Nächster Schritt: ${nx.name}.`)}</p><div class="btns"><button class="main" data-wback="map" lang="ru">На ка́рту</button></div></div>`;
}
function wQuests(){
 if(!WQ.length)return '';const w=WS(),qd=w.qd||[],a=w.qa;
 return `<h3 class="wsec"><img class="ico" src="img/ui/quest.webp" alt=""> Поруче́ния ${DE('Aufträge')}</h3><div class="card unit wqs" style="--c:#c9a46a"><div class="rows">${WQ.map(q=>{
  const miss=[...new Set(q.steps.map(s=>s[0]))].filter(id=>!w.open.includes(id)).map(id=>pRu(wP(id))),act=a?.id===q.id,dn=qd.includes(q.id);
  const nx=act&&wP(q.steps[a.i][0]),sub=dn?R('✓ вы́полнено','✓ erledigt'):act?R(`Шаг ${a.i+1}/${q.steps.length} · да́льше: ${nx.icon} ${esc(pRu(nx))}`,`Schritt ${a.i+1}/${q.steps.length} · geh zu ${nx.name}`):miss.length?R(`🔒 Снача́ла откро́й: ${esc(miss.join(', '))}`,'Zuerst diese Orte freischalten'):R(`Шаго́в: ${q.steps.length} · +${q.reward} ${COIN}`,`${q.steps.length} Schritte · +${q.reward} Münzen`);
  const btn=!dn&&!act&&!miss.length&&!a?`<button class="wqa" data-wqa="${q.id}" lang="ru">Приня́ть</button>`:act?'<span class="wqa on" lang="ru">акти́вно</span>':'';
  return `<div class="row ${dn?'done':''}"><div><b lang="ru">${esc(q.title)}</b>${DE(q.de)}<small>${sub}</small></div>${btn}</div>`}).join('')}</div></div>`;
}
function wPlace(){
 const p=wP(wView.id),done=WS().sc[p.id],best=WS().best[p.id]||0;
 wEl.innerHTML=`<div class="wtop"><button data-wback="map" lang="ru">‹ Ка́рта</button></div>
  <div class="wbig2"><span class="em">${p.icon}</span><div><h2 lang="ru">${esc(pRu(p))}</h2>${DE(p.name)}<p><span class="lv lv-${p.lvl}">${p.lvl}</span> ${p.who}</p>${DE(p.role)}</div></div>
  <div class="wact">
   ${wQnow()?.[0]===p.id?`<button data-wq class="wqbtn"><span class="em"><img src="img/ui/quest.webp" alt=""></span><div><b>${R('Поруче́ние: '+esc(wQ(WS().qa.id).title),'Auftrag: '+wQ(WS().qa.id).de)}</b><small>${R(`Шаг ${WS().qa.i+1} из ${wQ(WS().qa.id).steps.length}`,`Schritt ${WS().qa.i+1} von ${wQ(WS().qa.id).steps.length}`)}</small></div></button>`:''}
   ${p.kind==='shop'?`<button data-wdo="shop"><span class="em">${p.icon}</span><div><b>${R('Зада́ние: заказа́ть онла́йн','Aufgabe: online bestellen')} ${done?'✓':''}</b><small>${R(`Интерне́т-магази́н то́лько на ру́сском. Закажи́ то́чно то, что ска́зано в зада́нии. +25 ${COIN}`,'Ein Online-Shop ganz auf Russisch – bestell genau, was in der Aufgabe steht. +25 Münzen')}</small></div></button>`
   :`<button data-wdo="scene"><span class="em"><img src="img/ui/scene.webp" alt=""></span><div><b>${R('Сце́на','Szene')} ${done?'✓':''}</b><small>${R(`Коро́ткий разгово́р – вы́бери подходя́щий отве́т. ${done?'+5':'+20'} ${COIN}`,`Ein kurzes Gespräch – such die passende Antwort. ${done?'+5':'+20'} Münzen`)}</small></div></button>`}
   <button data-wdo="game"><span class="em"><img src="img/ui/game.webp" alt=""></span><div><b>${R('Ми́ни-игра́: дождь из слов','Minispiel: Wortregen')}</b><small>${R(`Пойма́й пра́вильное сло́во, пока́ оно́ не упа́ло. 1 ${COIN} за попада́ние, от 10 попада́ний +5.${best?` Реко́рд: ${best}`:''}`,`Fang das richtige Wort, bevor es landet. 1 Münze pro Treffer, ab 10 Treffern +5 Bonus.${best?` Rekord: ${best}`:''}`)}</small></div></button>
   <button data-wdo="chat" ${KI?'':'disabled'}><span class="em"><img src="img/ui/chat.webp" alt=""></span><div><b>${R(`Чат: ${p.who}`,`Plaudern mit ${p.who.replace(/\u0301/g,'')}`)}</b><small>${R(`Пиши́ свобо́дно по-ру́сски – ИИ отвеча́ет и исправля́ет оши́бки. 2 ${COIN} за сообще́ние`,'Frei schreiben auf Russisch – die KI antwortet und verbessert dich. 2 Münzen pro Nachricht')}</small></div></button>
  </div>`;
}
// scripted scene, visual-novel style: stage with the person, dialogue box, answer choices
function wScene(){
 const p=wP(wView.id),v=wView,sc=wSc(v),st=sc[v.i],top=`<div class="wtop"><button data-wback="${v.q?'map':'place'}">‹ ${v.q?'Ка́рта':esc(pRu(p))}</button>${st?`<span class="hint" style="margin:0 0 0 auto">${v.q?'📜 Поруче́ние':`${v.i+1} / ${sc.length}`}</span>`:''}</div>`;
 if(v.first===undefined)v.first=!WS().sc[p.id];
 if(!st&&v.q)return wQend(v,p,top);
 if(!st){if(!v.paid){v.paid=1;WS().sc[p.id]=1;wCoins(v.first?20:5)}
  wEl.innerHTML=`${top}${stage(p.id,'h')}<div class="vn"><span class="tag">${p.who}</span><div class="t">Молоде́ц! 🎉</div></div><div class="card wrew"><h2>${R('Гото́во!','Geschafft!')}</h2><p>+${v.first?20:5} ${COIN}</p><div class="btns"><button class="main" data-wback="place" lang="ru">Да́льше</button></div></div>`;return}
 if(v.ordFor!==v.i){v.ordFor=v.i;v.ord=shuf(st[2].map((c,i)=>i))} // answers in random order, fixed while this line is shown
 const box=v.me?`<div class="vn me"><span class="tag" lang="ru">Ты</span><div class="t">${esc(v.me)}</div></div>`
  :`<div class="vn" data-wsay="${esc(st[0])}"><span class="tag">${p.who}</span><div class="t">${esc(st[0])}</div><div class="tr">${esc(st[1])}</div></div>`;
 wEl.innerHTML=`${top}${stage(p.id,v.ex||'n')}${box}
  ${v.me?'':`<div class="wch">${v.ord.map(i=>`<button data-wc="${i}" class="${v.bad?.includes(i)?'bad':''}">${esc(st[2][i][0])}</button>`).join('')}</div>${v.fb?`<p class="wfb">${R('Не совсе́м. Попро́буй ещё раз!',v.fb)}</p>`:''}<p class="hint">${R('Нажми́ на текст – уви́дишь перево́д.','Tipp auf den Text für die Übersetzung.')}</p>`}`;
 const sv=wEl.querySelector('.wst');
 if(v.anim){sv.classList.add(v.anim);v.anim=''}
 if(!v.me&&!v.shown){v.shown=1;say(st[0],.85);talk(sv,st[0])}
}
function wPick(i){
 const v=wView,ch=wSc(v)[v.i][2][i];
 if(ch[1]){v.me=ch[0];v.ex='h';v.anim='bump';v.fb='';wScene();say(ch[0],.85);
  wTimer=setTimeout(()=>{if(wView!==v)return;v.i++;v.me='';v.ex='n';v.shown=0;v.bad=[];wScene()},1300);return}
 v.bad=[...(v.bad||[]),i];v.fb=ch[2];v.ex='w';v.anim='shk';wScene();
}
// online shop „Ягодка“ (made-up marketplace): the whole interface in Russian, a task in German, the order is checked at the end
const nz=t=>t.replace(/́/g,'').toLowerCase().replace(/ё/g,'е');
function wShop(){
 const p=wP(wView.id),sh=p.shop,v=wView;
 if(v.m===undefined){v.m=(Math.random()*sh.missions.length)|0;v.page='home';v.cart=[];v.help=false}
 const m=sh.missions[v.m],L=(ru,de)=>`${ru}${v.help?`<small class="hde">${esc(de)}</small>`:''}`,it=id=>sh.items.find(i=>i.id===id),n=v.cart.reduce((a,c)=>a+c.qty,0);
 const card=i=>`<button class="ycard" data-yi="${i.id}"><span class="yimg">${i.icon}</span><b>${i.price.toLocaleString('ru-RU')} ₽</b><span>${i.n}</span><small>★ ${i.r}</small></button>`;
 let body='';
 if(v.page==='home')body=`<h3>${L('Категории','Kategorien')}</h3><div class="ycats">${sh.cats.map(([c,de])=>`<button data-ycat="${esc(nz(c))}">${L(c,de)}</button>`).join('')}</div><h3>${L('Популярное','Beliebt')}</h3><div class="ygrid">${sh.items.slice(0,6).map(card).join('')}</div>`;
 if(v.page==='list'){const q=nz(v.q||''),st=q.slice(0,Math.max(3,q.length-2));const r=sh.items.filter(i=>nz(i.cat)===q||nz(i.n).split(/[\s«»]+/).some(w=>w.startsWith(st)));
  body=`<h3>${L(`Результаты: «${esc(v.q)}»`,'Suchergebnisse')}</h3>${r.length?`<div class="ygrid">${r.map(card).join('')}</div>`:`<p>${L('Ничего не найдено. Попробуйте другое слово.','Nichts gefunden. Versuch ein anderes Wort.')}</p>`}`}
 if(v.page==='item'){const i=it(v.item),sel=v.sel;
  body=`<button class="ylink" data-ypage="home">‹ ${L('Назад','Zurück')}</button><div class="yitem"><span class="yimg big">${i.icon}</span><div><h3 style="margin:0">${i.n}</h3><small>★ ${i.r} · ${L('много отзывов','viele Bewertungen')}</small><p class="yprice">${i.price.toLocaleString('ru-RU')} ₽</p></div></div>
   ${i.colors.length?`<p class="ylab">${L('Цвет','Farbe')}</p><div class="yopts">${i.colors.map(c=>`<button class="${sel.color===c?'on':''}" data-ycol="${c}">${c}</button>`).join('')}</div>`:''}
   ${i.sizes.length?`<p class="ylab">${L('Размер','Größe')}</p><div class="yopts">${i.sizes.map(z=>`<button class="${sel.size===z?'on':''}" data-ysz="${z}">${z}</button>`).join('')}</div>`:''}
   <p class="ylab">${L('Количество','Menge')}</p><div class="yqty"><button data-yq="-1">−</button><b>${sel.qty}</b><button data-yq="1">+</button></div>
   ${v.warn?`<p class="wfb">${esc(v.warn)}</p>`:''}<button class="ybtn" data-yadd>${L('Добавить в корзину','In den Warenkorb')}</button>`}
 if(v.page==='cart')body=`<h3>${L('Корзина','Warenkorb')}</h3>${v.cart.length?v.cart.map((c,k)=>{const i=it(c.id);return `<div class="yrow"><span class="yimg">${i.icon}</span><div><b>${i.n}</b><small>${[c.color,c.size&&L('размер','Größe')+' '+c.size].filter(Boolean).join(', ')} · ${c.qty} ${L('шт.','Stk.')}</small></div><button class="ydel" data-ydel="${k}" aria-label="Entfernen">✕</button></div>`}).join('')+
   `<p class="yprice">${L('Итого','Summe')}: ${v.cart.reduce((a,c)=>a+it(c.id).price*c.qty,0).toLocaleString('ru-RU')} ₽</p><button class="ybtn" data-ypage="checkout">${L('Оформить заказ','Zur Kassa')}</button>`:`<p>${L('В корзине пока пусто.','Der Warenkorb ist leer.')}</p>`}`;
 if(v.page==='checkout')body=`<button class="ylink" data-ypage="cart">‹ ${L('Корзина','Warenkorb')}</button><h3>${L('Способ доставки','Lieferart')}</h3>
   <div class="yopts"><button class="${v.deliv==='pvz'?'on':''}" data-ydl="pvz">${L('Пункт выдачи','Abholpunkt')}</button><button class="${v.deliv==='kur'?'on':''}" data-ydl="kur">${L('Курьер до двери','Kurier bis zur Tür')}</button></div>
   ${v.deliv==='pvz'?`<p class="ylab">${L('Адрес пункта выдачи','Adresse des Abholpunkts')}</p><div class="yopts col">${sh.pvz.map((a,k)=>`<button class="${v.pvz===k?'on':''}" data-ypvz="${k}">📍 ${a}</button>`).join('')}</div>`:''}
   <h3>${L('Оплата','Bezahlung')}</h3><div class="yopts"><button class="${v.pay==='card'?'on':''}" data-ypay="card">${L('Картой онлайн','Online mit Karte')}</button><button class="${v.pay==='cash'?'on':''}" data-ypay="cash">${L('При получении','Bei Erhalt')}</button></div>
   ${v.warn?`<p class="wfb">${esc(v.warn)}</p>`:''}<button class="ybtn" data-yorder>${L('Заказать','Bestellen')}</button>`;
 if(v.page==='done'){const ok=!v.errs.length;
  if(!v.paid){v.paid=1;if(ok)WS().sc[p.id]=1;wCoins(ok?25:5)}
  body=`<div class="wrew"><div class="em">${ok?'📦':'🤔'}</div><h3>${L(ok?'Заказ оформлен!':'Заказ оформлен, но…','Bestellung aufgegeben'+(ok?'!':', aber …'))}</h3>
   ${ok?`<p>${R('Всё то́чно как в зада́нии.','Alles genau wie in der Aufgabe.')} +25 ${COIN}</p>`:`<ul class="yerr">${v.errs.map(e=>`<li>${Array.isArray(e)?R(esc(e[0]),e[1]):esc(e)}</li>`).join('')}</ul><p>+5 ${COIN}</p>`}
   <div class="btns"><button data-wback="${p.id==='pc'?'room':'place'}" lang="ru">Гото́во</button><button class="main" data-yagain lang="ru">Но́вое зада́ние</button></div></div>`}
 wEl.innerHTML=`<div class="wtop"><button data-wback="${p.id==='pc'?'room':'place'}" lang="ru">‹ ${p.id==='pc'?'Ко́мната':esc(pRu(p))}</button><button class="yhelp${v.help?' on':''}" data-yhelp style="margin-left:auto">🇦🇹 ${v.help?'Перево́д: да':'Перево́д: нет'}</button></div>
  <div class="card ytask"><b>${R('Зада́ние','Aufgabe')}</b><p>${m.ru?R(m.ru,m.de):esc(m.de)}</p></div>
  <div class="ywin"><div class="ybar"><span></span><span></span><span></span><i>yagodka.ru</i></div>
   <div class="yhd"><button class="ylogo" data-ypage="home">🍓 Я́годка</button><form class="ysrch" data-ysearch><input id="yq" placeholder="Иска́ть на Я́годке" value="${esc(v.q||'')}" autocomplete="off" lang="ru"><button aria-label="Suchen">🔍</button></form><button class="ycart" data-ypage="cart">🛒<b>${n||''}</b></button></div>
   <div class="ybody">${body}</div></div>`;
 const f=wEl.querySelector('[data-ysearch]');if(f)f.onsubmit=e=>{e.preventDefault();v.q=$('#yq').value.trim();if(v.q){v.page='list';wShop()}};
}
function wShopCheck(v,sh){
 const m=sh.missions[v.m],errs=[],want=[{id:m.item,color:m.color,size:m.size,qty:m.qty}].concat(m.extra?[{id:m.extra,color:'',size:'',qty:1}]:[]),name=id=>sh.items.find(i=>i.id===id).de,nru=id=>sh.items.find(i=>i.id===id).n.replace(/\u0301/g,''),E=(ru,de)=>errs.push([ru,de]); // errors in Russian, German under 🇦🇹
 for(const w of want){const c=v.cart.find(c=>c.id===w.id);
  if(!c){E(`В корзи́не нет: ${nru(w.id)}.`,`Im Warenkorb fehlt: ${name(w.id)}.`);continue}
  const cc=c.color.replace(/́/g,''),wc=w.color.replace(/́/g,'');
  if(w.color&&c.color!==w.color)E(`${nru(w.id)}: не тот цвет (${cc}, а ну́жен ${wc}).`,`${name(w.id)}: falsche Farbe (${cc} statt ${wc}).`);
  if(w.size&&c.size!==w.size)E(`${nru(w.id)}: не тот разме́р (${c.size}, а ну́жен ${w.size}).`,`${name(w.id)}: falsche Größe (${c.size} statt ${w.size}).`);
  if(c.qty!==w.qty)E(`${nru(w.id)}: ${c.qty} шт., а ну́жно ${w.qty}.`,`${name(w.id)}: ${c.qty} Stück statt ${w.qty}.`)}
 const extra=v.cart.filter(c=>!want.some(w=>w.id===c.id));if(extra.length)E('В корзи́не есть ли́шнее: '+extra.map(c=>nru(c.id)).join(', ')+'.','Im Warenkorb ist noch etwas, das nicht in der Aufgabe steht: '+extra.map(c=>name(c.id)).join(', ')+'.');
 if(v.deliv!==m.deliv)m.deliv==='pvz'?E('Ну́жен был пункт вы́дачи, а не курье́р.','Gewünscht war Abholung am Abholpunkt, nicht Kurier.'):E('Нужна́ была́ доста́вка курье́ром, а не пункт вы́дачи.','Gewünscht war Lieferung mit dem Kurier, nicht Abholpunkt.');
 else if(m.deliv==='pvz'&&v.pvz!==m.pvz)E(`Не тот пункт вы́дачи – ну́жен: ${sh.pvz[m.pvz].replace(/́/g,'')}.`,`Falscher Abholpunkt – gewünscht: ${sh.pvz[m.pvz].replace(/́/g,'')}.`);
 if(v.pay!==m.pay)m.pay==='card'?E('Ну́жно бы́ло плати́ть ка́ртой онла́йн.','Gewünscht war online mit Karte bezahlen.'):E('Ну́жно бы́ло плати́ть при получе́нии.','Gewünscht war Bezahlung bei Erhalt.');
 return errs;
}
// mini game: German word on top, three Russian words fall – tap the right one before it lands
let wGame=null;
function wGameView(){
 const p=wP(wView.id);
 if(!wGame||wGame.over&&!wGame.end){wGame={p,round:0,score:0,lives:3,over:false}}
 const g=wGame;
 if(g.end){const best=Math.max(WS().best[p.id]||0,g.score),rec=g.score>(WS().best[p.id]||0);if(!g.paid){g.paid=1;WS().best[p.id]=best;wCoins(g.score+(g.score>=10?5:0))}
  wEl.innerHTML=`<div class="wtop"><button data-wback="place">‹ ${esc(pRu(p))}</button></div><div class="card wrew"><div class="em">${g.score>=8?'🏆':'🎯'}</div><h2>${R(`${g.score} ${ruPl(g.score,'попада́ние','попада́ния','попада́ний')}`,`${g.score} Treffer`)}</h2><p>+${g.score+(g.score>=10?5:0)} ${COIN}${g.score>=10?' (с бо́нусом)':''}${rec&&g.score?' · но́вый реко́рд!':''}</p><div class="btns"><button data-wback="place" lang="ru">Гото́во</button><button class="main" data-wdo="game" lang="ru">Ещё раз</button></div></div>`;return}
 const words=p.words,right=words[(Math.random()*words.length)|0],opts=shuf([right,...shuf(words.filter(w=>w!==right)).slice(0,2)]),dur=Math.max(2.6,6-g.round*.3);
 g.right=right;g.round++;
 wEl.innerHTML=`<div class="wtop"><button data-wback="place">‹ ${esc(pRu(p))}</button></div><div class="wgame" id="wgame">
   <div class="wghd"><span>${'❤️'.repeat(g.lives)}${'🤍'.repeat(3-g.lives)}</span><span>${g.round} / 12 · 🎯 ${g.score}</span></div>
   <div class="wgq"><button class="wgs" data-s="${esc(right[0])}" aria-label="Nochmal anhören">🔊</button>${DE(right[1])}</div>
   ${opts.map((o,i)=>`<div class="wlane" style="left:${i*33.33}%"><button class="wdrop" data-wg="${opts.indexOf(o)}" style="animation-duration:${dur}s;animation-delay:${i*.15}s">${o[0].split(' ').map(w=>`<span>${esc(w)}</span>`).join(' ')}</button></div>`).join('')}
   <div class="wground">${hen()}</div></div>`;
 // shrink the font until every word fits into its box (long words on narrow phones)
 document.querySelectorAll('.wdrop').forEach(d=>{let f=17;const sp=[...d.querySelectorAll('span')],fits=()=>sp.every(x=>x.offsetWidth<=d.clientWidth-8);while(!fits()&&f>10){f-=.5;d.style.fontSize=f+'px'}});
 g.opts=opts;g.lock=false;setTimeout(()=>say(right[0],.85),200); // the word to catch is heard; German only under 🇦🇹
 $('#wgame').addEventListener('animationend',e=>{if(e.target.classList.contains('wdrop')&&e.target.dataset.wg==opts.indexOf(right)&&!g.lock)wHit(false,e.target)},{once:false});
}
function wHit(ok,el){
 const g=wGame;if(g.lock||g.over)return;g.lock=true;
 document.querySelectorAll('.wdrop').forEach(b=>{b.style.animationPlayState='paused';if(b.dataset.wg==g.opts.indexOf(g.right))b.classList.add('ok')});
 if(ok){g.score++;say(g.right[0],.85)}else{g.lives--;if(el&&!el.classList.contains('ok'))el.classList.add('no')}
 wTimer=setTimeout(()=>{if(g.over)return;if(g.lives<=0||g.round>=12)g.end=true;wGameView()},ok?500:1100);
}
// chat with the local (AI, worker mode „chat“)
function wChat(){
 const p=wP(wView.id),v=wView;
 if(!v.msgs)v.msgs=[{w:'npc',t:p.scene[0][0],de:p.scene[0][1]}];
 wEl.innerHTML=`<div class="wchv"><div class="wtop"><button data-wback="place">‹ ${esc(pRu(p))}</button><span class="hint" style="margin:0 0 0 auto">💬 ${p.who}</span></div>
  <div class="wmsgs" id="wmsgs"><p class="hint" style="text-align:center">${R('Нажми́ на сообще́ние – уви́дишь перево́д.','Tipp auf eine Nachricht für die Übersetzung.')}</p>${v.msgs.map((m,k)=>m.w==='npc'?`<div class="mrow">${ava(p.id,k===v.msgs.length-1?v.ex||'n':'n')}<div class="bub npc" data-wsay="${esc(m.t)}">${esc(m.t)}${m.de?`<div class="tr">${esc(m.de)}</div>`:''}</div></div>`:`<div class="bub me">${esc(m.t)}${m.fix?`<span class="fix">✏️ Лу́чше: ${esc(m.fix)}</span>`:''}</div>`).join('')}
  ${v.busy?`<div class="mrow">${ava(p.id,'n')}<div class="bub npc">…</div></div>`:''}${v.err?`<p class="wfb">${esc(v.err)}</p>`:''}</div>
  ${AU?`<div class="wsend"><input id="wmsg" placeholder="Пиши́ по-ру́сски …" autocomplete="off" lang="ru" enterkeyhint="send"><button data-wsend ${v.busy?'disabled':''} lang="ru">Отпра́вить</button></div>`:`<p class="hint">${R('Что́бы поболта́ть, снача́ла войди́ в аккау́нт – кно́пка вверху́ на страни́це «Lernen».','Zum Plaudern bitte zuerst anmelden – Konto-Knopf oben auf der Seite „Lernen“.')}</p>`}</div>`;
 document.body.style.overflow='hidden';document.body.classList.add('inchat'); // the page stands still, only the messages scroll; no tab bar while chatting
 const avs=wEl.querySelectorAll('.wava'),sv=avs[avs.length-1];if(v.talk){talk(sv,v.talk);v.talk=''}
 wFit();
 const i=$('#wmsg');if(i){i.value=v.draft||'';i.onfocus=()=>{setTimeout(wFit,60);setTimeout(wFit,350)};i.oninput=()=>v.draft=i.value;i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();wSend()}}}
 const ms=$('#wmsgs');ms.scrollTop=ms.scrollHeight;
}
// keep the chat inside the part of the screen above the phone keyboard (iOS moves the page instead of resizing it)
function wFit(){
 const el=document.querySelector('.wchv'),vv=window.visualViewport;if(!el||!vv)return;
 const kb=vv.height<innerHeight*.8;el.classList.toggle('kb',kb);
 el.style.top=vv.offsetTop+'px';el.style.height=vv.height+'px';el.style.bottom='auto';
 if(kb&&scrollY)scrollTo(0,0);
 const ms=$('#wmsgs');if(ms)ms.scrollTop=ms.scrollHeight;
}
if(window.visualViewport){visualViewport.addEventListener('resize',wFit);visualViewport.addEventListener('scroll',wFit)}
async function wSend(){
 const p=wP(wView.id),v=wView,t=(v.draft||'').trim();if(!t||v.busy)return;
 v.msgs.push({w:'me',t});v.draft='';v.busy=true;v.err='';v.ex='n';wChat();
 try{const tk=await token();const r=await fetch(KI,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+tk},
   body:JSON.stringify({mode:'chat',who:p.who.replace(/\u0301/g,''),role:p.role,persona:p.persona,level:p.lvl,history:v.msgs.slice(-14).map(m=>({role:m.w==='me'?'user':'npc',text:m.t}))})});
  const raw=await r.text(),j=(()=>{try{return JSON.parse(raw)}catch(e){return {}}})();if(!r.ok||!j.reply)throw j.error||('Fehler '+r.status);
  if(j.fix)v.msgs[v.msgs.length-1].fix=j.fix;v.msgs.push({w:'npc',t:j.reply,de:j.de});say(j.reply,.85);v.talk=j.reply;v.ex=j.fix?'n':'h';
  v.n=(v.n||0)+1;S.cnt.msg=cnt('msg')+1;if(v.n<=10)wCoins(2);else save()}
 catch(e){v.err=typeof e==='string'?e:'Нет свя́зи с ИИ.'}
 v.busy=false;if(wView===v)wChat();
}
wEl.onclick=e=>{if(wView?.k==='tv'&&tvClick(e))return;
 const t=e.target;
 const sp=t.closest('[data-s]');if(sp)return say(sp.dataset.s,.85);
 const wx=t.closest('[data-wwx]');if(wx){wx.classList.toggle('open');return}
 if(t.matches('[data-wclose]'))return wMap(); // tap outside the buy card or on ✕
 if(t.closest('[data-wbonus]'))return wBonusTake();
 const qa=t.closest('[data-wqa]');if(qa&&!WS().qa){WS().qa={id:qa.dataset.wqa,i:0};save();const s=wQnow();toast(`📜 Поруче́ние при́нято! Да́льше: ${pRu(wP(s[0])).replace(/\u0301/g,'')}`);return wMap()}
 if(t.closest('[data-wq]')){wStop();wView={k:'scene',id:wView.id,q:WS().qa.id,qi:WS().qa.i,i:0,log:[]};scrollTo(0,0);return renderWelt()}
 if(t.closest('[data-wshelf]')){wView={k:'shelf'};scrollTo(0,0);return wShelf()}
 const bk2=t.closest('[data-wbook]');if(bk2)return wBook(bk2.dataset.wbook);
 if(t.closest('[data-whs]')){wView={k:'hshop'};hsMsg='';scrollTo(0,0);return wHshop()}
 const hy=t.closest('[data-hsy]');if(hy)return hsTap(hy.dataset.hsy,1);
 if(t.matches('[data-hsn]')||t.closest('button[data-hsn]')){hsAsk='';return wHshop()}
 const hs=t.closest('[data-hs]');if(hs)return hsTap(hs.dataset.hs);
 if(t.closest('[data-wrl]')){wView={k:'roulette'};scrollTo(0,0);return wRoulette()}
 const rb=t.closest('[data-rlb]');if(rb&&!RL.spin){RL.bet=+rb.dataset.rlb;RL.msg='';return wRoulette()}
 const rc=t.closest('[data-rlc]');if(rc&&!RL.spin){RL.col=rc.dataset.rlc;RL.msg='';return wRoulette()}
 if(t.closest('[data-rlspin]'))return rlSpin();
 const pin=t.closest('[data-wp]');if(pin){const id=pin.dataset.wp;return WS().open.includes(id)?wGo(id):wMap(id)}
 const buy=t.closest('[data-wbuy]');if(buy){const p=wP(buy.dataset.wbuy);if(WS().c>=p.cost){WS().open.push(p.id);wCoins(-p.cost);wGo(p.id)}return}
 const bk=t.closest('[data-wback]');if(bk){const to=bk.dataset.wback;wStop();wGame=null;wView=to==='room'?null:to==='map'?{k:'map'}:{k:'place',id:wView.id};scrollTo(0,0);return renderWelt()}
 const ro=t.closest('[data-ro]');if(ro)return roomTap(ro.dataset.ro);
 const wg2=t.closest('[data-wgo]');if(wg2){wView={k:'map'};scrollTo(0,0);return wMap()}
 const d=t.closest('[data-wdo]');if(d){const k=d.dataset.wdo;wStop();wGame=null;wView={k,id:wView.id,i:0,log:[]};scrollTo(0,0);return renderWelt()}
 const sb=t.closest('[data-wsay]');if(sb){sb.classList.toggle('open');if(sb.classList.contains('open')){say(sb.dataset.wsay,.85);const st_=wEl.querySelector('.wst');if(st_)talk(st_,sb.dataset.wsay)}return}
 const c=t.closest('[data-wc]');if(c&&!wView.me)return wPick(+c.dataset.wc);
 const g=t.closest('[data-wg]');if(g&&wGame&&!wGame.lock)return wHit(+g.dataset.wg===wGame.opts.indexOf(wGame.right),g);
 if(wView?.k==='shop'){const v=wView,sh=wP(v.id).shop,d=t.closest('button')?.dataset||{};
  if('yhelp' in d){v.help=!v.help;return wShop()}
  if(d.ypage){v.page=d.ypage;v.warn='';scrollTo(0,0);return wShop()}
  if(d.ycat){v.q=sh.cats.find(c=>nz(c[0])===d.ycat)[0].replace(/́/g,'');v.page='list';return wShop()}
  if(d.yi){const i=sh.items.find(x=>x.id===d.yi);v.item=i.id;v.sel={color:'',size:'',qty:1};v.page='item';v.warn='';scrollTo(0,0);return wShop()}
  if(d.ycol){v.sel.color=d.ycol;v.warn='';return wShop()}
  if(d.ysz){v.sel.size=d.ysz;v.warn='';return wShop()}
  if(d.yq){v.sel.qty=Math.max(1,Math.min(9,v.sel.qty+ +d.yq));return wShop()}
  if('yadd' in d){const i=sh.items.find(x=>x.id===v.item);
   if(i.colors.length&&!v.sel.color||i.sizes.length&&!v.sel.size){v.warn=v.help?'Выберите цвет и размер. (Wähle Farbe und Größe.)':'Выберите цвет и размер.';return wShop()}
   const same=v.cart.find(c=>c.id===i.id&&c.color===v.sel.color&&c.size===v.sel.size);same?same.qty+=v.sel.qty:v.cart.push({id:i.id,...v.sel});v.page='cart';v.warn='';return wShop()}
  if(d.ydel!==undefined){v.cart.splice(+d.ydel,1);return wShop()}
  if(d.ydl){v.deliv=d.ydl;return wShop()}
  if(d.ypvz!==undefined){v.pvz=+d.ypvz;return wShop()}
  if(d.ypay){v.pay=d.ypay;return wShop()}
  if('yorder' in d){if(!v.deliv||v.deliv==='pvz'&&v.pvz===undefined||!v.pay){v.warn='Выберите доставку и оплату.';return wShop()}v.errs=wShopCheck(v,sh);v.page='done';return wShop()}
  if('yagain' in d){wView={k:'shop',id:v.id};return wShop()}
 }
 if(t.closest('[data-wsend]'))return wSend();
};
// ---- reading texts (texts.json, built from tools/texts.txt): texts with the most words from „Allgemein“ first ----
let rvShelf=false,TX=null,rvText=null,aiLvl='A2',aiBusy=false,aiErr='';const rv=$('#rv'),rvc=$('#rvc');
const KI='https://russisch-ki.matveychuykov27102005.workers.dev/'; // Cloudflare Worker (ki/worker.js) that asks Gemini for a text; empty = feature hidden
$('#scb').hidden=!KI;
// ---- scan a sheet: Gemini reads the Russian words from a photo, the user confirms, words go to „Kann ich schon“ ----
let scWords=[];const scd=$('#scd'),scbx=$('#scbx'),nrm=w=>w.replace(/́/g,'').toLowerCase().replace(/ё/g,'е');
const scRender=html=>{scbx.innerHTML=html;if(!scd.open){scd.showModal();document.activeElement?.blur();document.body.style.overflow=document.documentElement.style.overflow='hidden'}}; // only the dialog scrolls
scd.addEventListener('close',()=>{document.body.style.overflow=document.documentElement.style.overflow=''});
async function scMatch(lemmas){ // word from the photo → dictionary rank (directly, or through an inflected form)
 const out=[],seen=new Set();
 for(const raw of lemmas){const k=nrm(raw);let r=DK.get(k);
  if(!r){const id=k.codePointAt(0);await fxLoad(id);r=FXC[id]?.get(k)?.[0]}
  if(r&&!seen.has(r)){seen.add(r);out.push({r})}else if(!r)out.push({miss:raw})}
 return out;
}
// grey + stretch contrast (darkest 1 % → black, brightest 1 % → white): faint pencil and photos in bad light get easier to read
function scBoost(g,w,h){
 const d=g.getImageData(0,0,w,h),p=d.data,hist=new Uint32Array(256);
 for(let i=0;i<p.length;i+=4){const y=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)|0;p[i]=y;hist[y]++}
 let lo=0,hi=255,n=0;const cut=w*h*.01;while(lo<254&&(n+=hist[lo])<cut)lo++;n=0;while(hi>lo+1&&(n+=hist[hi])<cut)hi--;
 const k=255/Math.max(1,hi-lo);for(let i=0;i<p.length;i+=4){const v=Math.max(0,Math.min(255,(p[i]-lo)*k));p[i]=p[i+1]=p[i+2]=v}
 g.putImageData(d,0,0);
}
let scLines=[];
async function scan(file){
 if(!AU)return scRender(`<h2>Blatt scannen</h2><p class="note">Zum Scannen bitte zuerst anmelden – Konto-Knopf oben auf der Seite „Lernen“.</p><div class="btns"><button data-sc="close">OK</button></div>`);
 scRender(`<h2>Blatt scannen</h2><p class="note">Die KI liest die Wörter … das dauert ein paar Sekunden.</p>`);
 try{
  const im=await createImageBitmap(file),f=Math.min(1,2400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*f;c.height=im.height*f;
  const g=c.getContext('2d');g.drawImage(im,0,0,c.width,c.height);scBoost(g,c.width,c.height);const image=c.toDataURL('image/jpeg',.9).split(',')[1];
  const t=await token();const r=await fetch(KI,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({mode:'scan',image})});
  const raw=await r.text(),j=(()=>{try{return JSON.parse(raw)}catch(e){return {}}})();if(!r.ok||!Array.isArray(j.words))throw j.error||('Fehler '+r.status);
  if(!D||!D.length)loadDict();while(!D||!D.length)await new Promise(ok=>setTimeout(ok,200));
  scLines=Array.isArray(j.lines)?j.lines:[];scWords=await scMatch(j.words);scShow();
 }catch(e){scRender(`<h2>Blatt scannen</h2><p class="note">${esc(typeof e==='string'?e:'Das Bild konnte nicht gelesen werden.')}</p><div class="btns"><button data-sc="close">Schließen</button></div>`)}
}
function scShow(){
 const hit=scWords.filter(x=>x.r),miss=scWords.filter(x=>x.miss);
 if(!hit.length&&!miss.length)return scRender(`<h2>Blatt scannen</h2><p class="note">Auf dem Foto wurden keine russischen Wörter gefunden.</p><div class="btns"><button data-sc="close">Schließen</button></div>`);
 scRender(`<h2>${hit.length} Wörter gefunden</h2><p class="note">Häkchen weg bei Wörtern, die du noch nicht kannst. Die anderen kommen in „Kann ich schon“.</p>
  <div class="scl">${hit.map(({r})=>{const w=D[r-1],has=S.known.includes(w.k);return `<label class="${has?'dis':''}"><input type="checkbox" data-scr="${r}" ${has?'disabled':'checked'}><span>${w.acc}</span><small>${has?'schon drin':esc(w.de.split(/[;,]/)[0])}</small></label>`}).join('')}</div>
  ${miss.length?`<p class="note">Nicht im Wörterbuch: ${miss.map(x=>esc(x.miss)).join(', ')}</p>`:''}
  ${scLines.length?`<details class="note"><summary>So hat die KI das Blatt gelesen</summary><p style="white-space:pre-line;margin:6px 0 0">${esc(scLines.join('\n'))}</p></details>`:''}
  <div class="btns"><button data-sc="close">Abbrechen</button><button class="main" data-sc="add">In „Kann ich schon“</button></div>`);
}
$('#scb').onclick=()=>$('#scf').click();
$('#scf').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)scan(f)};
scd.onclick=e=>{
 if(e.target===scd)return scd.close();
 const a=e.target.closest('[data-sc]')?.dataset.sc;if(!a)return;
 if(a==='add'){const rs=[...scbx.querySelectorAll('[data-scr]:checked:not(:disabled)')].map(x=>+x.dataset.scr);for(const r of rs)putWord(D[r-1].k,'known',true);save();renderDict();renderSaved();
  return scRender(`<h2>Fertig</h2><p class="note">${rs.length} ${rs.length===1?'Wort ist':'Wörter sind'} jetzt in „Kann ich schon“ (und in „Allgemein“).</p><div class="btns"><button data-sc="close">OK</button></div>`)}
 if(a==='close')scd.close();
};
async function aiWhy(btn){
 const box=$('#aiw');if(!box||!lastWrong)return;
 if(!AU){box.textContent='Für die KI-Erklärung bitte zuerst anmelden – Konto-Knopf oben auf der Seite „Lernen“.';return}
 btn.disabled=true;btn.textContent='🤖 Denkt nach …';
 try{const t=await token();const r=await fetch(KI,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({mode:'explain',...lastWrong})});
  const raw=await r.text(),j=(()=>{try{return JSON.parse(raw)}catch(e){return {}}})();if(!r.ok||!j.text)throw j.error||('Fehler '+r.status);
  box.innerHTML=esc(j.text).replace(/\n+/g,'<br>');btn.remove()}
 catch(e){box.textContent=typeof e==='string'?e:'Keine Verbindung zur KI.';btn.disabled=false;btn.textContent='🤖 Nochmal versuchen'}
}
async function aiText(){
 if(!AU){aiErr='Für KI-Texte bitte zuerst anmelden – Konto-Knopf oben auf der Seite „Lernen“.';return renderTexts()}
 const ks=shuf([...S.saved]).slice(0,8),words=ks.map(k=>{const w=DK&&D[DK.get(k)-1];return w?w.bare:k});
 aiBusy=true;aiErr='';renderTexts();
 try{const t=await token();const r=await fetch(KI,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({words,level:aiLvl})});
  const raw=await r.text(),j=(()=>{try{return JSON.parse(raw)}catch(e){return {}}})();if(!r.ok)throw j.error||('Fehler '+r.status+(raw?' – '+raw.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,120):''));if(!Array.isArray(j.s))throw 'Unerwartete Antwort vom Worker – ist der neue Code eingefügt?';
  rvText={id:'ai',ai:1,lvl:j.lvl,title:j.title,s:j.s,w:{}}}
 catch(e){aiErr=typeof e==='string'?e:'Keine Verbindung zur KI.'}
 aiBusy=false;renderTexts();
}
// ---- dictation inside a text: hear a sentence, write it, compare word by word ----
let rvDk=null;
const dkS=()=>rvText.s.map(([ru,de])=>[ru.replace(/\*/g,''),de]);
const dkW=t=>t.replace(/́/g,'').toLowerCase().replace(/ё/g,'е').split(/[^а-яa-z0-9-]+/).filter(w=>w&&w!=='-');
function dkCmp(typed,ref){ // marks every word of the reference: 2 right, 1 small typo, 0 missing/wrong (LCS over words, typos allowed)
 const a=dkW(typed),b=dkW(ref),near=(x,y)=>x===y?2:y.length>3&&lev(x,y)<=1?1:0;
 const L=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
 for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)L[i][j]=near(a[i],b[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const m=Array(b.length).fill(0);let i=0,j=0;
 while(i<a.length&&j<b.length){const n=near(a[i],b[j]);if(n&&L[i][j]===L[i+1][j+1]+1){m[j]=n;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
 return {m,extra:Math.max(0,a.length-m.filter(Boolean).length)};
}
const dkPlay=slow=>{const st=dkS()[rvDk.i];if(st)say(slow?st[0].replace(/[,.!?;:]/g,'').split(/\s+/).join(', '):st[0],slow?.3:.6)};
function renderDk(){
 const d=rvDk,ss=dkS(),st=ss[d.i];
 if(!st){const ok=d.res.filter(r=>r===1).length,pct=Math.round(d.res.reduce((a,b)=>a+b,0)/ss.length*100);
  rvc.innerHTML=`<div class="wmeta" style="margin-top:4px"><span class="lv lv-${rvText.lvl}">${rvText.lvl}</span><span>✍️ Diktat</span></div><h2 class="wbig gt">${esc(rvText.title)}</h2>
   <div class="card wrew"><h2>Fertig!</h2><p>${ok} von ${ss.length} Sätzen fehlerfrei · ${pct} % der Wörter richtig</p><div class="dkb"><button class="dkgo sec" data-dkagain>Nochmal</button><button class="dkgo" data-dkend>Zum Text</button></div></div>`;return}
 const c=d.chk;let wi=0;
 const marked=c?esc(st[0]).replace(/[А-Яа-яЁёA-Za-z0-9\u0301]+(?:-[А-Яа-яЁёA-Za-z0-9\u0301]+)*/g,w=>dkW(w).length?`<span class="dk${c.m[wi++]??0}">${w}</span>`:w):'';
 rvc.innerHTML=`<div class="wmeta" style="margin-top:4px"><span class="lv lv-${rvText.lvl}">${rvText.lvl}</span><span>✍️ Diktat · Satz ${d.i+1} von ${ss.length}</span></div><h2 class="wbig gt">${esc(rvText.title)}</h2>
  <div class="rtools"><button data-dkplay>▶ Anhören</button><button data-dkslow>🐢 Langsam</button></div>
  <p class="hint">Hör zu und schreib den Satz auf Russisch. Groß- und Kleinschreibung, Satzzeichen und Betonungszeichen zählen nicht.</p>
  ${c?`<div class="dkres"><p class="dkyou">Du: ${esc(d.v)||'<i>(leer)</i>'}</p><p class="dkref">${marked}</p><p class="rde" style="display:block">${esc(st[1])}</p>
     <p class="hint">${c.m.every(x=>x)?(c.m.every(x=>x===2)?'Perfekt! 🎉':'Fast – kleine Tippfehler sind gelb.'):'Rot = fehlt oder falsch geschrieben.'}${c.extra?` · ${c.extra} Wort${c.extra>1?'e':''} zu viel`:''}</p></div>
     <div class="dkb"><button class="dkgo" data-dknext>${d.i+1<ss.length?'Weiter':'Ergebnis'}</button></div>`
   :`${KBM==='own'?`<textarea class="typed dkin" id="dkin" lang="ru" rows="3" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Auf Russisch schreiben …">${esc(d.v)}</textarea>`:`<div class="typed dkt" id="dkt">${esc(d.v)}</div>${kbd(true)}`}
     <div class="dkb"><button class="dkgo" data-dkchk>Prüfen</button></div>`}`;
 if(!c&&!d.played){d.played=1;setTimeout(()=>rvDk===d&&dkPlay(),250)}
}
function dkClick(e){
 const d=rvDk,t=e.target;
 if(t.closest('[data-dkplay]')){dkPlay();return true}
 if(t.closest('[data-dkslow]')){dkPlay(true);return true}
 const k=t.closest('.key[data-k]');if(k){dkKey(k.dataset.k);return true}
 if(t.closest('[data-dkchk]')){if($('#dkin'))d.v=$('#dkin').value.trim();const st=dkS()[d.i];d.chk=dkCmp(d.v,st[0]);d.res[d.i]=d.chk.m.every(x=>x===2)&&!d.chk.extra?1:d.chk.m.reduce((a,b)=>a+(b?1:0),0)/Math.max(1,d.chk.m.length);renderDk();return true}
 if(t.closest('[data-dknext]')){d.i++;d.v='';d.chk=null;d.played=0;renderDk();rv.scrollTop=0;return true}
 if(t.closest('[data-dkagain]')){rvDk={i:0,v:'',res:[],chk:null};renderDk();return true}
 if(t.closest('[data-dkend]')){rvDk=null;renderTexts();return true}
 return false;
}
function dkKey(k){const d=rvDk;d.v=k==='⌫'?d.v.slice(0,-1):d.v+k;const b=$('#dkt');if(b)b.innerHTML=esc(d.v)+''}
document.addEventListener('keydown',e=>{ // physical keyboard with the on-screen one (any layout → Russian letters)
 if(rv.hidden||!rvDk||rvDk.chk||KBM!=='site'||e.ctrlKey||e.metaKey||e.altKey)return;
 let k=null;if(e.key==='Backspace')k='⌫';else if(e.key===' ')k=' ';else if(e.key==='-')k='-';else if(/^[а-яё]$/i.test(e.key))k=e.key.toLowerCase();else if(CODE[e.code])k=CODE[e.code];
 if(e.key==='Enter'){e.preventDefault();rvc.querySelector('[data-dkchk]')?.click();return}
 if(k!==null){e.preventDefault();dkKey(k)}
});
const txMine=t=>{const m=new Set();for(const ks of Object.values(t.w))for(const k of ks)if(S.saved.includes(k))m.add(k);return [...m]};
const LVO=['A0','A1','A2','B1','B2','C1','C2'];
// share of words in a text that are not in „Kann ich schon“ (names and words missing from the dictionary count as known)
const txUnk=t=>{const kn=new Set(S.known);let n=0,u=0;for(const ru of t.s.map(x=>x[0]))for(const w of ru.match(/[А-Яа-яЁё́]+(?:-[А-Яа-яЁё́]+)?/g)||[]){const ks=t.w[w.replace(/́/g,'').toLowerCase().replace(/ё/g,'е')];n++;if(ks&&!ks.some(k=>kn.has(k)))u++}return n?Math.round(u/n*100):0};
const txKnownW=(t,w)=>{const ks=t.w[w.replace(/́/g,'').toLowerCase().replace(/ё/g,'е')];return !ks||ks.some(k=>S.known.includes(k))};
async function openTexts(){
 rvShelf=false;rv.hidden=false;document.body.style.overflow='hidden';rvText=null;
 if(!TX){rvc.innerHTML='<p class="empty">Wird geladen …</p>';try{TX=await (await fetch('texts.json?v='+DV)).json()}catch(e){rvc.innerHTML='<p class="empty">Texte konnten nicht geladen werden.</p>';return}}
 renderTexts();
}
function renderTexts(){
 rv.scrollTop=0;
 if(rvText&&rvDk)return renderDk();
 if(rvText){const t=rvText,mine=t.ai?[...new Set(t.s.flatMap(([ru])=>[...ru.matchAll(/\*\*([^*]+)\*\*/g)].map(m=>m[1])))]:txMine(t),slow=/^A/.test(t.lvl)||t.lvl==='B1';
  const hl=ru=>t.ai?esc(ru).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>'):esc(ru).replace(/[А-Яа-яЁё́]+(?:-[А-Яа-яЁё́]+)?/g,w=>{const ks=t.w[w.replace(/́/g,'').toLowerCase().replace(/ё/g,'е')];return ks&&ks.some(k=>S.saved.includes(k))?`<b>${w}</b>`:S.known.length&&!txKnownW(t,w)?`<u class="unk">${w}</u>`:w});
  rvc.innerHTML=`<div class="wmeta" style="margin-top:4px"><span class="lv lv-${t.lvl}">${t.lvl}</span><span>${t.ai?'KI-Text':'Lesetext'}</span></div><h2 class="wbig gt">${esc(t.title)}</h2>
   ${mine.length?`<p class="rmine">Deine Wörter: <b>${mine.map(esc).join(', ')}</b></p>`:''}
   <div class="rtools"><button data-rall>▶ Alles vorlesen</button><button data-rtr>Übersetzung ${rvc.querySelector('.alltr')?'aus':'an'}</button><button data-dk>✍️ Diktat</button>${t.ai?'<button data-ainew>✨ Noch ein Text</button>':''}</div>${t.ai?`<p class="hint">Von einer KI geschrieben – kann kleine Fehler enthalten.</p>`:''}
   <p class="hint">Tipp auf einen Satz für die Übersetzung und zum Anhören.</p>
   <div class="rtx">${t.s.map(([ru,de],i)=>`<button class="rs" data-rs="${i}">${hl(ru)}<span class="rde">${esc(de)}</span></button>`).join('')}</div>`;
  rvc.dataset.slow=slow?1:'';return}
 const lv=S.txLvl||'A0',mx=S.txMax??100,lvs=LVO.filter(l=>TX.some(t=>t.lvl===l));
 const rows=TX.filter(t=>lv==='alle'||t.lvl===lv).map(t=>({t,m:txMine(t),u:txUnk(t)})).filter(r=>r.u<=mx).sort((a,b)=>b.m.length-a.m.length||LVO.indexOf(a.t.lvl)-LVO.indexOf(b.t.lvl)||a.u-b.u);
 const row=({t,m,u})=>`<button class="row" data-rt="${t.id}"><span class="lv lv-${t.lvl}" style="margin-right:4px">${t.lvl}</span><div><b>${esc(t.title)}</b><small>${t.by?esc(t.by)+' · ':''}${S.known.length?`${100-u} % bekannt · `:''}${m.length?`${m.length} ${m.length===1?'Wort aus deiner Liste':'Wörter aus deiner Liste'}: ${esc(m.slice(0,4).join(', '))}${m.length>4?' …':''}`:`${t.s.length} Sätze`}</small></div>${chev}</button>`;
 const withW=rows.filter(r=>r.m.length),rest=rows.filter(r=>!r.m.length);
 const filt=`<div class="chips txlv">${[...lvs,'alle'].map(l=>`<button class="chip ${l===lv?'on':''}" data-txlv="${l}">${l==='alle'?'Alle':l}</button>`).join('')}</div>
  <div class="card txmx"><label for="txmx"><b>Unbekannte Wörter: ${mx>=100?'egal':'höchstens '+mx+' %'}</b><small>${S.known.length?`Zählt alles, was nicht in „Kann ich schon“ steht (${S.known.length} Wörter).`:'Markier zuerst Wörter als „Kann ich schon“ – dann zeigt der Regler nur Texte, die du fast verstehst.'}</small></label><input type="range" id="txmx" min="0" max="100" step="5" value="${mx}" ${S.known.length?'':'disabled'}></div>`;
 const aiCard=KI?`<div class="card prac aic"><div><b>✨ Neuer Text mit deinen Wörtern</b><small>Eine KI schreibt eine kurze Geschichte mit bis zu 8 Wörtern aus „Allgemein“</small><div class="chips" style="margin:10px 0 0">${['A1','A2','B1','B2'].map(l=>`<button class="chip ${l===aiLvl?'on':''}" data-ailvl="${l}">${l}</button>`).join('')}</div>${aiErr?`<small style="color:var(--bad);margin-top:8px">${esc(aiErr)}</small>`:''}</div><button data-ainew ${aiBusy||!S.saved.length?'disabled':''}>${aiBusy?'Schreibt …':'Schreiben'}</button></div>`:'';
 rvc.innerHTML=`<h2 class="wbig gt">Texte & Diktate</h2><p class="gp">Kurze Texte von A0 bis B2. Wörter aus „Allgemein“ sind im Text fett, unbekannte unterstrichen. In jedem Text kannst du auf ✍️ Diktat tippen: Du hörst Satz für Satz und schreibst mit.</p>${filt}
  ${withW.length?`<h3 class="wsec">Mit deinen Wörtern</h3><section class="card unit"><div class="rows">${withW.map(row).join('')}</div></section>`:''}
  ${rest.length?`${withW.length?'<h3 class="wsec">Weitere Texte</h3>':''}<section class="card unit"><div class="rows">${rest.map(row).join('')}</div></section>`:''}
  ${rows.length?'':`<p class="hint">Kein Text passt – stell den Regler weiter nach rechts${lv!=='alle'?' oder wähl „Alle“':''}.</p>`}${aiCard}`;
}
rvc.addEventListener('input',e=>{if(e.target.id!=='txmx')return;S.txMax=+e.target.value;e.target.previousElementSibling.querySelector('b').textContent='Unbekannte Wörter: '+(S.txMax>=100?'egal':'höchstens '+S.txMax+' %')});
rvc.addEventListener('change',e=>{if(e.target.id!=='txmx')return;save();const y=rv.scrollTop;renderTexts();rv.scrollTop=y});
$('#rvb').onclick=()=>{if(rvDk){rvDk=null;speechSynthesis?.cancel?.();renderTexts()}else if(rvText&&!rvShelf){rvText=null;renderTexts()}else{rvShelf=false;rvText=null;if(wView?.k==='shelf')wShelf();rv.hidden=true;document.body.style.overflow='';speechSynthesis?.cancel?.()}};
rvc.onclick=e=>{
 const al=e.target.closest('[data-ailvl]');if(al){aiLvl=al.dataset.ailvl;return renderTexts()}
 const tl2=e.target.closest('[data-txlv]');if(tl2){S.txLvl=tl2.dataset.txlv;save();return renderTexts()}
 if(e.target.closest('[data-ainew]')){if(!aiBusy){if(rvText?.ai)aiLvl=rvText.lvl;aiText()}return}
 const r=e.target.closest('[data-rt]');if(r){rvText=TX.find(t=>t.id===r.dataset.rt);rvDk=null;return renderTexts()}
 if(rvDk&&dkClick(e))return;
 if(e.target.closest('[data-dk]')){rvDk={i:0,v:'',res:[],chk:null};return renderTexts()}
 const sb=e.target.closest('[data-rs]');if(sb){sb.classList.toggle('open');if(sb.classList.contains('open'))say(rvText.s[+sb.dataset.rs][0].replace(/\*/g,''),rvc.dataset.slow?.65:.85);return}
 if(e.target.closest('[data-rtr]')){const x=rvc.querySelector('.rtx');x.classList.toggle('alltr');e.target.closest('[data-rtr]').textContent='Übersetzung '+(x.classList.contains('alltr')?'aus':'an');return}
 if(e.target.closest('[data-rall]'))say(rvText.s.map(x=>x[0]).join(' ').replace(/\*/g,''),rvc.dataset.slow?.65:.85);
};
function learnClick(e){
 if(e.target.closest('[data-lstart]')){lSess={n:S.learn.length,i:0,ok:0};lFlip=false;renderSaved();return true}
 if(e.target.closest('[data-lend]')){lSess=null;lFlip=false;renderSaved();return true}
 if(e.target.closest('[data-lflip]')){lFlip=!lFlip;if(lFlip){const w=D[DK.get(S.learn[0])-1];if(w)say(w.bare,.65)}renderSaved();return true}
 const a=e.target.closest('[data-lans]');if(!a)return false;
 const k=S.learn.shift();
 if(a.dataset.lans==='1'){putWord(k,'known',true);lSess.ok++}else S.learn.push(k);
 lSess.i++;lFlip=false;save();renderSaved();return true;
}
const WL=[['saved','Alle'],['known','Kann ich schon'],['learn','Möchte ich lernen'],['rnd','Zufallsfunde']]; // word lists in „Gemerkt“
// …plus up to FMAX own folders S.fold=[{id,n,e}] with their words in S[id]; every list can be renamed (S.wln for the four built-in ones)
const FMAX=10,WLs=()=>[...WL.map(([m,l])=>[m,S.wln?.[m]||l]),...S.fold.map(f=>[f.id,`${f.e?f.e+' ':''}${f.n}`])]; // names, no default icon: with many folders icons only confuse
let fEdit=null; // null | 'new' | list id being renamed
function foldForm(){
 const own=S.fold.find(f=>f.id===fEdit),nw=fEdit==='new',name=nw?'':own?own.n:(S.wln?.[fEdit]||WL.find(x=>x[0]===fEdit)[1]);
 return `<form class="card foldf" data-foldf><b>${nw?'Neuer Ordner':'Ordner umbenennen'}</b><div class="foldr">${nw||own?`<input id="fe" maxlength="2" value="${esc(own?.e||'📁')}" aria-label="Emoji">`:''}<input id="fn" maxlength="24" value="${esc(name)}" placeholder="Name, z. B. Urlaub" required></div>
  <div class="btns">${own?'<button type="button" class="del" data-fdel>Löschen</button>':''}<button type="button" data-fcancel>Abbrechen</button><button class="main">Speichern</button></div></form>`;
}
function renderSaved(){
 if($('#t-saved').hidden)return;
 const L=WLs(),c=S.scat==='err'||L.some(x=>x[0]===S.scat)?S.scat:'saved',ne=Object.values(S.err).reduce((a,e)=>a+e.qs.length,0),all=new Set(L.flatMap(([m])=>S[m])).size;
 $('#scount').textContent=all?`${all} ${all===1?'Wort':'Wörter'}`:'Noch keine Wörter';
 const seg=`<div class="seg" role="tablist"><button role="tab" aria-selected="${c!=='err'}" data-sc="${S.wcat||'saved'}">Wörter · ${all}</button><button role="tab" aria-selected="${c==='err'}" data-sc="err">Fehler · ${ne+Object.keys(S.errw).length}</button></div>`
  +(c==='err'?'':`<div class="chips" role="group" aria-label="Wortlisten" style="margin:-8px 0 14px;flex-wrap:wrap">${L.map(([m,l])=>`<button class="chip ${c===m?'on':''}" data-sc="${m}">${esc(l)} · ${S[m].length}</button>`).join('')}${S.fold.length<FMAX?'<button class="chip fadd" data-fnew>＋ Ordner</button>':''}<button class="chip fadd" data-bulk>📋 Liste einfügen</button></div>`
   +(fEdit?foldForm():`<p class="foldtools"><button data-fren="${c}">✏️ Umbenennen</button>${S.fold.some(f=>f.id===c)?`<button data-fren="${c}">🗑 Löschen</button>`:''}</p>`));
 if(c==='err'){
  if(!ne&&!Object.keys(S.errw).length){$('#saved').innerHTML=seg+'<p class="empty">Noch keine Fehler. Übungen, in denen du dich vertust, landen hier – zum gezielten Wiederholen.</p>';return}
  const ts=Object.entries(S.err).sort((a,b)=>b[1].at-a[1].at);
  const ws=D&&D.length?[...new Set(Object.keys(S.errw).flatMap(k=>[DK.get(k),...S.errw[k].r]).filter(Boolean))].map(r=>D[r-1]).filter(Boolean):[];
  if(!D)loadDict();
  $('#saved').innerHTML=seg+(ne&&KI?`<div class="card prac"><div><b>🤖 Neue Übungen zu meinen Fehlern</b><small>${aiPrBusy?'Die KI denkt sich Aufgaben aus …':aiPrErr?esc(aiPrErr):'Eine KI erfindet 10 neue Aufgaben genau zu den Regeln, bei denen du dich vertan hast.'}</small></div><button data-aipr ${aiPrBusy?'disabled':''}>${aiPrBusy?'…':'Los'}</button></div>`:'')+(ne?`<div class="card prac"><div><b>Alle Fehler üben</b><small>${ne} Aufgaben aus ${ts.length} ${ts.length===1?'Thema':'Themen'}</small></div><button data-err="*">Üben</button></div>`
   +`<h3 class="wsec">Nach Thema</h3><section class="card unit" style="--c:#e03131"><div class="rows">${ts.map(([id,e])=>`<button class="row" data-err="${esc(id)}"><div><b>${esc(e.title)}</b><small><span class="eb">${e.qs.length} Fehler</span>${e.name!==e.title?' · '+esc(e.name):''}</small></div>${chev}</button>`).join('')}</div></section>`:'')
   +(ws.length?`<h3 class="wsec">Wörter mit Fehlern</h3><p class="hint">Bleiben hier, bis du sie mit ✕ entfernst.</p><ul class="list">${ws.map(w=>wrow(w,'','err')).join('')}</ul>`:'');
  return}
 const n=S[c].length,lab=L.find(x=>x[0]===c)[1];
 if(!n){$('#saved').innerHTML=seg+`<p class="empty">${{saved:'Tipp im Wörterbuch auf ☆ bei einem Wort – oder füg mit „📋 Liste einfügen“ viele Wörter auf einmal ein.',rnd:'Wörter, die du nebenbei entdeckt hast: im Wörterbuch auf 📁 tippen und „Zufallsfunde“ wählen.',known:'Wortkarten auf der Startseite, bei denen du „Kenne ich“ tippst, landen hier.',learn:'Wortkarten auf der Startseite, bei denen du „Noch nicht“ tippst, landen hier.'}[c]||'Tipp im Wörterbuch bei einem Wort auf 📁 und wähl diesen Ordner – oder füg mit „📋 Liste einfügen“ viele Wörter auf einmal ein.'}</p>`;return}
 if(!D||!D.length){loadDict();$('#saved').innerHTML='<p class="empty">Wird geladen …</p>';return}
 const list=S[c].map(k=>D[DK.get(k)-1]).filter(Boolean);
 if(c==='learn'&&lSess){$('#saved').innerHTML=seg+learnCard(list[0]);return}
  if(c==='learn'){$('#saved').innerHTML=seg+`<div class="card prac"><div><b>Möchte ich lernen · üben</b><small>Karten: Wort ansehen, umdrehen, ✓ gewusst oder ✕ noch nicht</small></div><button data-lstart>Üben</button></div><ul class="list">${list.map(w=>wrow(w)).join('')}</ul>`;return}
 $('#saved').innerHTML=seg+(c==='saved'&&list.length?`<div class="card prac"><div><b>Texte lesen & Diktate schreiben</b><small>Kurze Texte mit deinen Wörtern – lesen, anhören oder als Diktat schreiben</small></div><button data-texts>Öffnen</button></div>`:'')+(list.length>=3?`<div class="card prac"><div><b>${lab} · üben</b><small>${Math.min(5,list.length)} Wörter: Bedeutung, schreiben, Formen und ein Satz pro Wort</small></div><button id="prac">Üben</button></div>`:`<p class="hint">Ab 3 gemerkten Wörtern kannst du sie hier üben.</p>`)+`<ul class="list">${list.map(w=>wrow(w)).join('')}</ul>`;
}
$('#saved').addEventListener('submit',e=>{if(!e.target.closest('[data-foldf]'))return;e.preventDefault();const n=$('#fn').value.trim().slice(0,24),em=$('#fe')?firstEmoji($('#fe').value)||'📁':'';if(!n)return;
 if(fEdit==='new'){const id='f'+Date.now().toString(36);S.fold.push({id,n,e:em});S[id]=[];S.scat=S.wcat=id}else{const f=S.fold.find(x=>x.id===fEdit);if(f){f.n=n;f.e=em}else{S.wln={...(S.wln||{}),[fEdit]:n}}}
 fEdit=null;save();renderSaved()});
$('#saved').onclick=e=>{if(learnClick(e))return;if(e.target.closest('[data-bulk]'))return openBulk();
 const fb=e.target.closest('[data-fnew],[data-fren],[data-fcancel],[data-fdel]');if(fb){const d=fb.dataset;
  if('fnew' in d)fEdit='new';else if('fcancel' in d)fEdit=null;
  else if('fdel' in d){const id=fEdit;S.fold=S.fold.filter(f=>f.id!==id);delete S[id];S.foldDel=[...new Set([...(S.foldDel||[]),id])];fEdit=null;S.scat=S.wcat='saved';save();toast('Ordner gelöscht – die Wörter bleiben im Wörterbuch')}
  else fEdit=d.fren;
  renderSaved();if(fEdit)setTimeout(()=>$('#fn')?.focus(),30);return}if(e.target.closest('[data-aipr]'))return aiPractice();if(e.target.closest('[data-texts]'))return openTexts();const rm=e.target.closest('[data-erm]');if(rm)return removeErrWord(+rm.dataset.erm);const er=e.target.closest('[data-err]');if(er)return practiceErr(er.dataset.err);const sc=e.target.closest('[data-sc]');if(sc){lSess=null;S.scat=sc.dataset.sc;if(S.scat!=='err')S.wcat=S.scat;save();return renderSaved()}const v=e.target.closest('[data-save]');if(v)return toggleSave(v);const b=e.target.closest('[data-s]');if(b)return say(b.dataset.s);if(e.target.closest('#prac'))return practiceSaved(e.target.closest('#prac'));
 const w=e.target.closest('[data-w]');if(w)openWord(+w.dataset.w)};
$('#chips').onclick=e=>{const b=e.target.closest('[data-lv]');if(!b)return;lvl=b.dataset.lv;more=0;renderDict()};
$('#t-learn').onclick=e=>{if(cardClick(e))return;const s=e.target.closest('[data-s]');if(s)return say(s.dataset.s,.65);const lc=e.target.closest('[data-lnlv]');if(lc){S.lnLv=lc.dataset.lnlv;save();return renderHome()}const lo=e.target.closest('[data-lno]');if(lo){lnOpen=lnOpen===lo.dataset.lno?'':lo.dataset.lno;renderHome();return lo.isConnected||document.querySelector(`[data-lno="${CSS.escape(lo.dataset.lno)}"]`)?.scrollIntoView({block:'nearest'})}const lt=e.target.closest('[data-ln]');if(lt){lnTab='w';return openLn(lt.dataset.ln)}const b=e.target.closest('button[data-l]');if(b&&!b.disabled)start(+b.dataset.l)};
$('#dict').onclick=e=>{const v=e.target.closest('[data-save]');if(v)return toggleSave(v);const b=e.target.closest('[data-s]');if(b)return say(b.dataset.s);if(e.target.closest('#more')){more+=50;return renderDict()}const w=e.target.closest('[data-w]');if(w)openWord(+w.dataset.w)};
$('#q').oninput=()=>{more=0;renderDict()};
// the open tab / grammar topic lives in the URL hash, so a reload lands on the same page
const TABS={learn:'lernen',gram:'grammatik',saved:'gemerkt',welt:'welt',dict:'woerterbuch'};
let curTab='learn',wantTopic=null;
function showTab(tab,keepHash){
 curTab=tab;
 document.querySelectorAll('.tabbar button').forEach(x=>x.classList.toggle('on',x.dataset.tab===tab));
 for(const t of Object.keys(TABS))$('#t-'+t).hidden=tab!==t;
 if(tab==='gram')renderGram();
 if(tab!=='dict')setKb(false);if(tab==='dict')renderDict();if(tab==='saved')renderSaved();if(tab==='welt')renderWelt();if(tab!=='welt')wStop();
 if(!keepHash)history.replaceState(null,'','#'+TABS[tab]);
 document.title=(tab==='learn'?'Russisch ok – Russisch lernen auf Deutsch':$('.tabbar [data-tab='+tab+']').textContent.trim()+' – Russisch ok');
}
document.querySelector('.tabbar').onclick=e=>{const b=e.target.closest('[data-tab]');if(tmLong){tmLong=false;return}if(b){showTab(b.dataset.tab);scrollTo(0,0)}};
// long press on a tab (like iPhone): menu with what is in that tab; right click does the same on a computer
const TM={learn:'.pod,.next,h2:not(.sec)',welt:'.wbon,.wact button',gram:'.seg button,h2',saved:'.seg button,.chips button',dict:'#q,#chips .chip'};
let tmEls=[],tmT=0,tmLong=false,tmAt=0,tmXY=null,tmTab='';
const TMR={gram:()=>renderGram(),saved:()=>renderSaved(),welt:()=>renderWelt()};
function tmItems(t){ // read another tab's content without showing it: laid out off screen for a moment
 const sec=$('#t-'+t),pre=t!==curTab,q=()=>[...sec.querySelectorAll(TM[t])].filter(e=>e.offsetParent);
 if(pre){sec.classList.add('tmpre');sec.hidden=false}
 let els=q();if(!els.length&&pre&&TMR[t]){TMR[t]();els=q()}
 if(pre){sec.hidden=true;sec.classList.remove('tmpre');if(t==='welt')wStop()}
 return els}
function tabMenu(b,n=0){
 const t=b.dataset.tab;tmTab=t;if(!n)navigator.vibrate?.(10);
 tmEls=tmItems(t);
 if(!tmEls.length)return n<10&&setTimeout(()=>tabMenu(b,n+1),150); // Welt and Grammatik load their content on first open
 const tx=x=>{if(!x)return'';const c=x.cloneNode(true);c.querySelectorAll('small').forEach(s=>s.before(' · '));return c.textContent.trim().replace(/\s+/g,' ').slice(0,44)},
  lab=e=>e.id==='q'?'🔍 Suchen':e.matches('.next')?'▶️ '+tx(e.querySelector('h3')):e.matches('.pod')?'🃏 '+tx(e.querySelector('.podh span')):tx(e.matches('h2')||e.matches('button')&&!e.querySelector('b')?e:e.querySelector('.achh span,b,h3')||e);
 const m=$('#tabm'),tm=m.firstChild,r=b.getBoundingClientRect();
 const grp=e=>e.tagName==='H2'?'h':e.closest('.seg,.chips')?.className||'x'; // iOS-style band between groups
 tm.innerHTML=tmEls.map((e,i)=>`<button role="menuitem" data-tm="${i}"${i&&grp(e)!==grp(tmEls[i-1])?' class="grp"':''}>${esc(lab(e))}</button>`).join('');
 m.hidden=false;tmAt=Date.now();getSelection()?.removeAllRanges();document.documentElement.style.overflow='hidden';
 tm.style.left=Math.max(12,Math.min(innerWidth-tm.offsetWidth-12,r.left+r.width/2-tm.offsetWidth/2))+'px';
 tm.style.transformOrigin=(r.left+r.width/2-tm.offsetLeft)+'px 100%';
 tm.querySelector('button')?.focus({preventScroll:true});
}
const tmClose=()=>{$('#tabm').hidden=true;document.documentElement.style.overflow=''};
$('#tabm').addEventListener('touchmove',e=>{const tm=e.target.closest('.tm');if(!tm||tm.scrollHeight<=tm.clientHeight)e.preventDefault()},{passive:false}); // background stays put (iOS ignores overflow:hidden)
const tb=document.querySelector('.tabbar');
tb.addEventListener('pointerdown',e=>{tmLong=false;const b=e.target.closest('[data-tab]');if(!b)return;tmXY=[e.clientX,e.clientY];clearTimeout(tmT);tmT=setTimeout(()=>{tmLong=true;tabMenu(b)},450)});
tb.addEventListener('pointermove',e=>{if(tmXY&&Math.hypot(e.clientX-tmXY[0],e.clientY-tmXY[1])>10)clearTimeout(tmT)});
for(const ev of ['pointerup','pointercancel','pointerleave'])tb.addEventListener(ev,()=>clearTimeout(tmT));
// iOS keeps the long press going after the menu opens and would select the first word or emoji under the finger
document.addEventListener('selectstart',e=>{if(!$('#tabm').hidden||e.target.closest?.('.tabbar'))e.preventDefault()});
document.addEventListener('pointerup',()=>{if(!$('#tabm').hidden)getSelection()?.removeAllRanges()});
tb.addEventListener('contextmenu',e=>{e.preventDefault();const b=e.target.closest('[data-tab]');if(b&&e.button===2)tabMenu(b)}); // no "save image" menu on the icons
$('#tabm').addEventListener('click',e=>{if(Date.now()-tmAt<400)return; // the finger lifting after the long press is no choice
 const i=e.target.closest('[data-tm]')?.dataset.tm;tmClose();if(i===undefined)return;
 if(tmTab!==curTab){showTab(tmTab);scrollTo(0,0)}
 const el=[...$('#t-'+tmTab).querySelectorAll(TM[tmTab])].filter(e=>e.offsetParent)[i];if(!el)return;
 if(el.id==='q')el.focus();else if(el.matches('button'))el.click();else el.scrollIntoView({behavior:'smooth',block:'start'})});
$('#tabm').addEventListener('keydown',e=>{if(e.key==='Escape')tmClose()});
// on-screen keyboard for dictionary search
const dk=$('#dk'),qi_=$('#q'),kbt=$('#kbt');
$('#dkb').innerHTML=kbd(false);
const setKb=on=>{dk.hidden=!on;kbt.setAttribute('aria-pressed',on);document.body.classList.toggle('kbo',on);qi_.inputMode=on?'none':'';if(on)qi_.focus()};
kbt.onclick=()=>setKb(dk.hidden);
$('#dkx').onclick=()=>setKb(false);
dk.onpointerdown=e=>e.preventDefault(); // keep focus in the search field
dk.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;qi_.value=k==='⌫'?qi_.value.slice(0,-1):qi_.value+k;more=0;renderDict()};

// ---- lesson ----
const ov=$('#ov'),ex=$('#ex'),ft=$('#ft'),fb=$('#fb'),go=$('#go'),pb=$('#pb'),hpEl=$('#hp');
let lesson,gi0,Q,qi,hp,good,state,picked,win,lastWrong=null;
const noHp=()=>!L.some(l=>l.id===lesson.id); // lives only in the Lernen lessons; grammar, word drills and error practice: mistakes only cost stars
// slow speech for beginners: all Lernen lessons, grammar topics A1–B1, pronouns and the picture prepositions
const slowFor=l=>(l=l.src?{id:l.src}:l,!/^(g-|w-|saved|err)/.test(l.id)||/^g-(A1|A2|B1)-/.test(l.id)||/^w-p-|^w-h-|^w-r-[012]$/.test(l.id));
// an unfinished lesson is kept per id (S.runs) and continues where it was left, also after closing the app
const keepRun=()=>{if(lesson.more)return;S.runs[lesson.id]={Q:Q.map(q=>({t:q.t,p:q.p,g:q.g,end:q.end,pic:q.pic,alt:q.alt,neu:q.neu,src:q.src,form:q.form})),qi,hp,good,at:Date.now()};
 const ids=Object.keys(S.runs).sort((a,b)=>S.runs[b].at-S.runs[a].at);ids.slice(15).forEach(k=>delete S.runs[k]);save()};
// ---- „Was passt nicht?“: three words of one group, one from another family, each with a small picture ----
// pictures: img/odd/g<group>-<word>.webp from tools/cut.py – the group order in tools/odd.py must stay as it is
const ODD=/*ODD*/[["food","Obst",[["я́блоко","🍎","Apfel"],["гру́ша","🍐","Birne"],["бана́н","🍌","Banane"],["апельси́н","🍊","Orange"],["лимо́н","🍋","Zitrone"],["виногра́д","🍇","Weintrauben"],["клубни́ка","🍓","Erdbeere"],["ви́шня","🍒","Kirsche"],["арбу́з","🍉","Wassermelone"]]],["food","Gemüse",[["помидо́р","🍅","Tomate"],["огуре́ц","🥒","Gurke"],["морко́вь","🥕","Karotte"],["карто́шка","🥔","Erdapfel"],["лук","🧅","Zwiebel"],["капу́ста","🥬","Kraut"],["пе́рец","🫑","Paprika"],["чесно́к","🧄","Knoblauch"],["кукуру́за","🌽","Mais"]]],["food","Getränke",[["вода́","💧","Wasser"],["чай","🍵","Tee"],["ко́фе","☕","Kaffee"],["сок","🧃","Saft"],["молоко́","🥛","Milch"],["вино́","🍷","Wein"],["пи́во","🍺","Bier"]]],["food","Essen",[["хлеб","🍞","Brot"],["сыр","🧀","Käse"],["суп","🍲","Suppe"],["яйцо́","🥚","Ei"],["мя́со","🥩","Fleisch"],["ры́ба","🐟","Fisch"],["торт","🎂","Torte"],["пи́цца","🍕","Pizza"],["ма́сло","🧈","Butter"]]],["animal","Haustiere",[["ко́шка","🐈","Katze"],["соба́ка","🐕","Hund"],["попуга́й","🦜","Papagei"],["хомя́к","🐹","Hamster"],["кро́лик","🐇","Hase"]]],["animal","Bauernhof",[["коро́ва","🐄","Kuh"],["ло́шадь","🐎","Pferd"],["свинья́","🐖","Schwein"],["ку́рица","🐔","Huhn"],["коза́","🐐","Ziege"],["овца́","🐑","Schaf"],["у́тка","🦆","Ente"]]],["animal","Wildtiere",[["медве́дь","🐻","Bär"],["волк","🐺","Wolf"],["лиса","🦊","Fuchs"],["тигр","🐅","Tiger"],["слон","🐘","Elefant"],["обезья́на","🐒","Affe"],["жира́ф","🦒","Giraffe"],["лев","🦁","Löwe"]]],["thing","Kleidung",[["руба́шка","👔","Hemd"],["пла́тье","👗","Kleid"],["ку́ртка","🧥","Jacke"],["ша́пка","🧢","Mütze"],["носки","🧦","Socken"],["шарф","🧣","Schal"],["джи́нсы","👖","Jeans"],["перча́тки","🧤","Handschuhe"]]],["thing","Möbel",[["стул","🪑","Sessel"],["крова́ть","🛏️","Bett"],["дива́н","🛋️","Sofa"],["шкаф","🗄️","Kasten"],["полка","📚","Regal"]]],["thing","Küche",[["таре́лка","🍽️","Teller"],["ло́жка","🥄","Löffel"],["вилка","🍴","Gabel"],["нож","🔪","Messer"],["ча́шка","☕","Tasse"],["кастрю́ля","🍲","Topf"],["сковоро́дка","🍳","Pfanne"]]],["thing","Schule",[["ру́чка","🖊️","Kuli"],["каранда́ш","✏️","Bleistift"],["тетра́дь","📓","Heft"],["кни́га","📕","Buch"],["рюкза́к","🎒","Rucksack"],["лине́йка","📏","Lineal"],["но́жницы","✂️","Schere"]]],["thing","Technik",[["телефо́н","📱","Handy"],["компью́тер","💻","Computer"],["телеви́зор","📺","Fernseher"],["фотоаппара́т","📷","Fotoapparat"],["нау́шники","🎧","Kopfhörer"],["часы́","⌚","Uhr"]]],["move","Verkehrsmittel",[["маши́на","🚗","Auto"],["авто́бус","🚌","Bus"],["по́езд","🚆","Zug"],["самолёт","✈️","Flugzeug"],["велосипе́д","🚲","Fahrrad"],["трамва́й","🚋","Straßenbahn"],["метро́","🚇","U-Bahn"],["такси́","🚕","Taxi"],["кора́бль","🚢","Schiff"]]],["people","Familie",[["ма́ма","👩","Mama"],["па́па","👨","Papa"],["брат","👦","Bruder"],["сестра́","👧","Schwester"],["ба́бушка","👵","Oma"],["де́душка","👴","Opa"],["сын","👶","Sohn"],["дочь","👱‍♀️","Tochter"]]],["people","Berufe",[["врач","👨‍⚕️","Arzt"],["учи́тель","👨‍🏫","Lehrer"],["по́вар","👨‍🍳","Koch"],["полице́йский","👮","Polizist"],["пожа́рный","👨‍🚒","Feuerwehrmann"],["води́тель","🚗","Fahrer"],["программи́ст","👨‍💻","Programmierer"],["певи́ца","🎤","Sängerin"]]],["body","Körper",[["голова́","🗣️","Kopf"],["рука́","✋","Hand"],["нога́","🦵","Bein"],["глаз","👁️","Auge"],["у́хо","👂","Ohr"],["нос","👃","Nase"],["рот","👄","Mund"],["зуб","🦷","Zahn"]]],["nature","Wetter",[["со́лнце","☀️","Sonne"],["дождь","🌧️","Regen"],["снег","❄️","Schnee"],["ве́тер","💨","Wind"],["о́блако","☁️","Wolke"],["гроза́","⛈️","Gewitter"],["тума́н","🌫️","Nebel"],["ра́дуга","🌈","Regenbogen"]]],["nature","Natur",[["де́рево","🌳","Baum"],["цвето́к","🌸","Blume"],["гора́","⛰️","Berg"],["мо́ре","🌊","Meer"],["река́","🏞️","Fluss"],["лес","🌲","Wald"],["о́зеро","⛵","See"],["трава́","🌿","Gras"]]],["place","Orte in der Stadt",[["магази́н","🏪","Geschäft"],["апте́ка","💊","Apotheke"],["больни́ца","🏥","Krankenhaus"],["шко́ла","🏫","Schule"],["банк","🏦","Bank"],["вокза́л","🚉","Bahnhof"],["кафе́","☕","Café"],["музе́й","🏛️","Museum"],["це́рковь","⛪","Kirche"]]],["time","Wochentage",[["понеде́льник","📅","Montag"],["вто́рник","📅","Dienstag"],["среда́","📅","Mittwoch"],["четве́рг","📅","Donnerstag"],["пя́тница","📅","Freitag"],["суббо́та","📅","Samstag"],["воскресе́нье","📅","Sonntag"]]],["time","Jahreszeiten",[["зима́","⛄","Winter"],["весна́","🌷","Frühling"],["ле́то","🏖️","Sommer"],["о́сень","🍂","Herbst"]]],["color","Farben",[["кра́сный","🟥","rot"],["си́ний","🟦","blau"],["зелёный","🟩","grün"],["жёлтый","🟨","gelb"],["чёрный","⬛","schwarz"],["бе́лый","⬜","weiß"],["ора́нжевый","🟧","orange"],["фиоле́товый","🟪","lila"]]],["num","Zahlen",[["оди́н","1️⃣","eins"],["два","2️⃣","zwei"],["три","3️⃣","drei"],["четы́ре","4️⃣","vier"],["пять","5️⃣","fünf"],["шесть","6️⃣","sechs"],["семь","7️⃣","sieben"],["де́сять","🔟","zehn"]]],["feel","Gefühle",[["ра́дость","😊","Freude"],["грусть","😢","Traurigkeit"],["страх","😨","Angst"],["злость","😠","Wut"],["любо́вь","❤️","Liebe"],["удивле́ние","😲","Staunen"]]],["hobby","Sport",[["футбо́л","⚽","Fußball"],["те́ннис","🎾","Tennis"],["хокке́й","🏒","Eishockey"],["пла́вание","🏊","Schwimmen"],["лы́жи","⛷️","Schifahren"],["бокс","🥊","Boxen"],["баскетбо́л","🏀","Basketball"]]],["hobby","Musikinstrumente",[["гита́ра","🎸","Gitarre"],["пиани́но","🎹","Klavier"],["скри́пка","🎻","Geige"],["бараба́н","🥁","Trommel"],["труба́","🎺","Trompete"],["саксофо́н","🎷","Saxofon"]]],["verb","Bewegung (Verben)",[["идти́","🚶","gehen"],["бежа́ть","🏃","laufen"],["е́хать","🚗","fahren"],["лете́ть","✈️","fliegen"],["плыть","🏊","schwimmen"],["пры́гать","🤸","springen"]]],["verb2","Essen & Trinken (Verben)",[["есть","🍽️","essen"],["пить","🥤","trinken"],["гото́вить","🍳","kochen"],["за́втракать","🥐","frühstücken"],["ужинать","🍝","zu Abend essen"]]],["verb3","Sprechen (Verben)",[["говори́ть","🗣️","sprechen"],["сказа́ть","💬","sagen"],["спра́шивать","❓","fragen"],["отвеча́ть","💡","antworten"],["крича́ть","📢","schreien"],["шепта́ть","🤫","flüstern"]]]]/*ODD*/;
ODD.forEach((g,gi)=>{if(g[1]!=='Wochentage'&&g[1]!=='Zahlen')g[2].forEach((w,wi)=>w[3]=`img/odd/g${gi}-${wi}.webp`)});
function oddQ(words){ // words: Russian words of the lesson; a group containing one of them is preferred
 const has=new Set(words.map(w=>n2(w))),mine=ODD.filter(g=>g[2].some(x=>has.has(n2(x[0]))));
 const g=pick(mine.length?mine:ODD),other=pick(ODD.filter(x=>x[0]!==g[0])),odd=pick(other[2]);
 const three=shuf(g[2].filter(x=>has.has(n2(x[0])))).concat(shuf(g[2].filter(x=>!has.has(n2(x[0]))))).slice(0,3);
 const why=`${odd[2]} – gehört zu „${other[1]}“, die anderen sind ${g[1]}.`;
 return {t:'odd',g:[[...three,odd],odd[0]],p:[odd[0],'',why,'']};
}
function start(gi,custom){
 gi0=gi;lesson=custom||L[gi];const it=lesson.items;rate=slowFor(lesson)?.65:.85;
 const run=S.runs[lesson.id];
 if(run&&run.qi<run.Q.length&&(run.hp>0||noHp())){({Q,qi,hp,good}=run);ov.style.setProperty('--lc',lesson.u.c);ov.hidden=false;document.body.style.overflow='hidden';return show()}
 const first=custom?[]:it.map(p=>({t:'ru2de',p,neu:true}));
 const second=shuf(it).map(p=>mkQ(pick(lesson.noType?['ru2de','de2ru','hear']:p[0].includes(' ')?['de2ru','hear','build','type','dik']:['de2ru','hear','type','dik']),p));
 const gram=(lesson.g||[]).filter(g=>known(g[4])).map(g=>({t:'gap',g,p:[g[0].replace('_',g[1]),'',g[3],g[4]]}));
 const odd=!custom||lesson.id.startsWith('saved-')?[oddQ((lesson.u.p||[]).concat(it).map(p=>p[0]))]:[];
 const intro=custom?[]:[{t:'intro'}]; // Lernen: look at the new words and the rules first
 const ph=x=>x.filter(p=>p[0].includes(' ')),ero=custom?lesson.ero:lesson.noType?null:shuf(ph(it))[0]||shuf(ph(L.filter(x=>x.u===lesson.u&&x!==lesson&&S.done[x.id]).flatMap(x=>x.items)))[0];
 Q=[...intro,...first,...(lesson.lead||[]),...shuf([...second,...gram,...odd,...(lesson.extra||[])]),...eroQs(ero)]; qi=0;hp=5;good=0; // lead: fixed opening questions
 if(!lesson.noFill)Q.push(...roundFill(Q,custom?[]:L.filter(x=>x.u===lesson.u&&x!==lesson&&S.done[x.id]).flatMap(x=>x.items))); // grammar stages: each exercise once
 ov.style.setProperty('--lc',lesson.u.c);ov.hidden=false;document.body.style.overflow='hidden';show();
}
// a round has QN questions: short lessons are filled up with words from earlier lessons of the topic, then with the same questions again (words in another exercise type)
const QN=20;
const mkQ=(t,p)=>t==='dik'?{t:'type',hear:1,p}:{t,p}; // dik = dictation: hear the Russian, type it
// Wort-Erosion: one sentence typed 4 times in a row – copy it, ~30 % of each word's end hidden, only first letters, from memory (words of 1–2 letters stay)
const eroMask=(s,r)=>s.replace(/\u0301/g,'').replace(/[А-Яа-яЁё]+/g,w=>{if(w.length<3)return w;const h=r===2?Math.max(1,Math.round(w.length*.3)):w.length-1;return w.slice(0,w.length-h)+'_'.repeat(h)});
const EROK=['','Lies und schreib ab','Ein paar Buchstaben fehlen – schreib den ganzen Satz','Nur noch die Anfangsbuchstaben – schreib den ganzen Satz','Jetzt aus dem Gedächtnis'];
const eroQs=p=>p?[1,2,3,4].map(r=>({t:'type',ero:r,p})):[];
function roundFill(Q,review){
 const out=[],vt=lesson.noType?['ru2de','de2ru','hear']:['de2ru','hear','ru2de','type','dik'];
 for(const p of shuf(review)){if(Q.length+out.length>=QN)break;out.push(mkQ(pick(p[0].includes(' ')?['de2ru','hear','build']:vt),p))}
 const base=Q.filter(q=>q.t!=='odd'&&q.t!=='intro'&&!q.neu&&!q.ero);let k=0;
 while(base.length&&Q.length+out.length<QN){const q=base[k%base.length];out.push(q.p&&['ru2de','de2ru','hear','type','build'].includes(q.t)?mkQ(pick(q.t==='build'?['build','hear']:vt.filter(t=>t!==q.t)),q.p):{...q});k++;if(k%base.length===0)shuf(base)}
 return out;
}
function close(){rate=.85;ov.hidden=true;document.body.style.overflow='';speechSynthesis?.cancel?.();renderHome();renderGram();renderSaved();if(lesson?.topic&&!$('#t-gram').hidden)openTopic(lesson.topic);if(lesson?.ltop&&!$('#t-learn').hidden)openLn(lesson.ltop)} // a grammar stage ends back on its lesson
// a wrong option must really be wrong: no option whose meaning overlaps the right one (Hallo – Servus / Hallo, kennen – wissen, kennen)
const mParts=s=>new Set(String(s||'').toLowerCase().replace(/\u0301/g,'').replace(/ё/g,'е').replace(/<[^>]+>|\([^)]*\)|·.*$/g,'').split(/[\/,;]|\s[–-]\s/).map(x=>x.trim().replace(/[!?.…«»"]/g,'')).filter(x=>x.length>1));
const clash=(a,b,f)=>{const i=f===0?2:0,A=mParts(a[i]),B=mParts(b[i]);for(const x of A)if(B.has(x))return true;return f===0&&eqTok(n2(a[0]),n2(b[0]))};
function opts(p,f){
 const out=[p],sib=p[4]?lesson.u.p.filter(x=>x[4]===p[4]):[]; // homonyms: only the other meanings of the same word, no unrelated fillers
 for(const q of p[4]?sib:[...shuf(lesson.u.p),...shuf(U.flatMap(u=>u.p))]){if(out.length>3)break;if(!out.some(o=>o[f]===q[f])&&(sib.includes(q)||!clash(p,q,f)))out.push(q)}
 return shuf(out);
}
function show(){
 const q=Q[qi];picked=null;state='ask';keepRun();
 pb.style.width=(lesson.more?Math.min(good/QN,1):qi/Q.length)*100+'%';hpEl.textContent=hp;ov.classList.toggle('nohp',noHp());
 ft.className='';fb.innerHTML='';go.textContent='Prüfen';go.disabled=true;
 let h='';
 if(q.t==='intro'){
  const ks=q.ref?[]:lessonRules(lesson);ks.forEach(k=>S.seen[k]=1);save();
  if(q.html){ex.innerHTML=`<p class="k">Erst die Regel, dann die Übung</p>${q.html}`;ex.scrollTop=0;state='next';go.textContent='Los geht’s';go.disabled=false;return}
  if(q.ref){ex.innerHTML=`<p class="k">Erst die Regel, dann die Übung</p>${q.ref.map(t=>REF.find(r=>r.t===t)).filter(Boolean).map(r=>`<details class="rx" open><summary>${r.t}</summary>${r.h}</details>`).join('')}${q.words?`<p class="k">Die Wörter dieser Lektion</p><ul class="list ilist">${q.words.map(([a,d])=>`<li><button class="spk" data-s="${esc(a)}" aria-label="Anhören">${I.spk}</button><div class="wt"><span class="r">${esc(a)}</span><small>${esc(d)}</small></div></li>`).join('')}</ul>`:''}`;ex.scrollTop=0;state='next';go.textContent='Los geht’s';go.disabled=false;return}
  ex.innerHTML=`<p class="k">Neu in dieser Lektion</p><ul class="list ilist">${lesson.items.map(p=>`<li><button class="spk" data-s="${esc(p[0])}" aria-label="Anhören">${I.spk}</button><div class="wt"><span class="r">${p[0]}</span><small>${esc(p[2])}</small></div></li>`).join('')}</ul>${ks.length?`<p class="k">Regeln dazu</p>${ks.map(k=>`<details class="rx" open><summary>${RX[k][0]}</summary>${RX[k][1]}</details>`).join('')}`:''}`;
  ex.scrollTop=0;state='next';go.textContent='Los geht’s';go.disabled=false;return;
 }
 if(q.t==='build'){
  const w=norm(q.p[0]).split(' ');
  const notIn=x=>!w.some(y=>n2(y)===n2(x)),near=x=>w.some(y=>n2(y).slice(0,3)===n2(x).slice(0,3)); // no "Без" next to "без"
  const fm=shuf([...new Set((lesson.distr||[]).filter(notIn))]),oth=shuf([...new Set(lesson.u.p.flatMap(p=>norm(p[0]).split(' ')))].filter(notIn));
  const extra=[...fm.filter(near).slice(0,2)];for(const x of [...fm,...oth,...shuf(U.flatMap(u=>u.p.map(p=>p[0])).filter(x=>!x.includes(' ')))])if(extra.length<3&&notIn(x)&&!extra.includes(x))extra.push(x); // wrong forms of the sentence's own words first
  q.bank=shuf(w.concat(extra)).map(t=>({t,used:false}));q.sel=[];
  h=`<p class="k">Übersetze ins Russische</p><div class="de">${q.p[2]}</div><div class="ans" id="ans"></div><div class="bank" id="bank"></div>`;
 }else if(q.t==='fix'){
  h=`<p class="k">Fehler finden: Tippe auf das falsche Wort</p><div class="de">${esc(q.p[2])}</div><div class="bank fixs" lang="ru">${q.bad.split(' ').map((w,i)=>`<button class="tile" data-x="${i}">${esc(w)}</button>`).join('')}</div>`;
 }else if(q.t==='gapt'){
  // type the missing word, or only its ending (q.end = length of the shared stem)
  q.v='';const st=q.end?q.g[1].slice(0,q.end):'';q.ans=q.g[1].slice(q.end||0);
  h=`<p class="k">${q.form?(q.g[1].trim().includes(' ')?`Bilde die richtige Form – schreib alle ${q.g[1].trim().split(/\s+/).length===2?'beide':q.g[1].trim().split(/\s+/).length} Wörter`:'Bilde die richtige Form – schreib das Wort'):q.pic?'Schreib die Präposition':q.end?'Ergänze die Endung':'Schreib das fehlende Wort'}</p>${q.pic?`<div class="pic">${q.pic}</div>`:''}<div class="gs">${esc(q.g[0]).replace('_',`${esc(st)}<span class="blank${q.end?' e':''}">&nbsp;</span>`)}</div><div class="gde">${esc(q.g[3])}</div>${q.form?`<div class="ghint">${q.g[1].trim().includes(' ')?'Schreib die ganze Wortgruppe, nicht nur ein Wort. Beispiel: книга → dein = <b>твоя книга</b>':'Schreib nur das gesuchte Wort in der richtigen Form.'}</div>`:''}${q.g[5]?`<div class="ghint">Wort: ${esc(q.g[5])}</div>`:''}${typeBox()}`;
 }else if(q.t==='gap'){
  q.o=shuf([q.g[1],...q.g[2].filter(x=>!eqTok(n2(x),n2(q.g[1])))]); // no second right answer among the options
  h=q.who?`<p class="k">Wer tut was? Lies bis zum Ende und achte auf die Endungen</p><div class="say"><button class="spk" data-s="${esc(q.g[0])}" aria-label="Anhören">${I.spk}</button><div><div class="ru">${esc(q.g[0])}</div></div></div><div class="opts">${q.o.map((o,i)=>`<button class="opt" data-i="${i}"><span>${i+1}</span><div>${esc(o)}</div></button>`).join('')}</div>`:`<p class="k">${q.tx?'Lies den Text und beantworte die Frage':q.form?'Welche Form passt?':'Ergänze den Satz'}</p>${q.tx?`<div class="say"><button class="spk" data-s="${esc(q.g[0])}" aria-label="Anhören">${I.spk}</button><div class="ru txb" lang="ru">${esc(q.g[0])}</div></div>`:`<div class="gs">${esc(q.g[0]).replace('_','<span class="blank">&nbsp;</span>')}</div>`}<div class="gde">${esc(q.g[3])}</div>${q.g[5]?`<div class="ghint">Wort: ${esc(q.g[5])}</div>`:''}<div class="opts">${q.o.map((o,i)=>`<button class="opt" data-i="${i}"><span>${i+1}</span><div>${esc(o)}</div></button>`).join('')}</div>`;
 }else if(q.t==='odd'){
  q.o=shuf(q.g[0]);
  h=`<p class="k">Was passt nicht dazu?</p><div class="odd">${q.o.map((o,i)=>`<button class="opt oddi" data-i="${i}"><i>${o[3]?`<img src="${o[3]}" alt="">`:o[1]}</i><div class="ow">${esc(o[0])}</div></button>`).join('')}</div>`;
 }else if(q.t==='type'){
  q.v='';
  if(q.hear)setTimeout(()=>say(q.p[0]),250);
  h=q.ero?`<p class="k">🧩 ${EROK[q.ero]} · ${q.ero}/4</p>${q.ero<4?`<div class="eroq" lang="ru">${esc(q.ero===1?q.p[0]:eroMask(q.p[0],q.ero))}</div>`:''}<div class="de">${q.p[2]}</div>${typeBox()}`:q.hear?`<p class="k">Hör zu und schreib, was du hörst</p><div class="dikb"><button class="spk big" data-s="${esc(q.p[0])}" aria-label="Nochmal anhören">${I.spk}</button><button class="slow" data-slow="${esc(q.p[0])}" aria-label="Langsam anhören">🐢</button></div>${typeBox()}`:q.rd?`<p class="k">Übersetze ins Deutsche</p><div class="say"><button class="spk" data-s="${esc(q.p[0])}" aria-label="Anhören">${I.spk}</button><div><div class="ru" lang="ru">${esc(q.p[0])}</div></div></div><input class="typed" id="tin" lang="de" autocomplete="off" spellcheck="false" enterkeyhint="done" placeholder="Auf Deutsch tippen …" aria-label="Antwort">`:q.fr?`<p class="k">Antworte auf Russisch – mit deinem eigenen Satz</p><div class="de trd">${esc(q.p[2])}</div><p class="hint">Es gibt mehrere richtige Antworten.</p>${typeBox()}`:q.tr?`<p class="k">Übersetze den ganzen Satz</p><div class="de trd">${esc(q.p[2])}</div><p class="hint">Kein Wort parat? 📖 oben hilft.</p>${typeBox()}`:`<p class="k">Schreib es auf Russisch</p><div class="de">${q.p[2]}</div>${typeBox()}`;
 }else{
  q.f=q.t==='de2ru'?0:2;q.o=opts(q.p,q.f);
  const head=q.t==='ru2de'?`<p class="k">${q.neu?'<em>Neu</em>':''}${q.p[4]?'Was bedeutet das markierte Wort?':'Was bedeutet das?'}</p><div class="say"><button class="spk" data-s="${esc(q.p[0])}" aria-label="Anhören">${I.spk}</button><div><div class="ru">${q.p[0]}</div></div></div>`
   :q.t==='hear'?`<p class="k">Hör zu – was heißt das?</p><button class="spk big" data-s="${esc(q.p[0])}" aria-label="Nochmal anhören">${I.spk}</button>`
   :`<p class="k">Wie sagt man das auf Russisch?</p><div class="de">${q.p[2]}</div>`;
  h=head+`<div class="opts">${q.o.map((o,i)=>`<button class="opt" data-i="${i}"><span>${i+1}</span><div>${q.f===0?o[0]:o[2]}</div></button>`).join('')}</div>`;
  if(q.t!=='de2ru')setTimeout(()=>say(q.p[0]),250);
 }
 if(q.ctx){h=(q.ctx.length?ctxHTML(q):`<p class="k">🎭 Du fängst an: ${esc(uName()||'Агнес')}</p>`)+h.replace(/<p class="k">[^<]*<\/p>/,'');if(q.ctx.length)setTimeout(()=>say(q.ctx[q.ctx.length-1][1]),250)}
 ex.innerHTML=h;ex.scrollTop=0;
 if(q.t==='build')renderBuild();
 if(q.t==='type'||q.t==='gapt'){renderTyped();const ti=$('#tin');if(ti){ti.value=q.v;ti.oninput=()=>{q.v=ti.value;renderTyped()};ti.focus()}}
}
function renderTyped(){const q=Q[qi];
if($('#typed'))$('#typed').innerHTML=esc(q.v)+'<i class="caret"></i>';if(q.t==='gapt'){const bl=ex.querySelector('.blank');if(bl)bl.textContent=q.v||'\u00a0'}go.disabled=!q.v.trim()}
function typeKey(k){
 const q=Q[qi];if(state!=='ask'||(q.t!=='type'&&q.t!=='gapt'))return;
 q.v=k==='⌫'?q.v.slice(0,-1):q.v+k;renderTyped();
}
function renderBuild(){
 const q=Q[qi];
 $('#ans').innerHTML=q.sel.map((t,i)=>`<button class="tile" data-a="${i}">${t.t}</button>`).join('');
 $('#bank').innerHTML=q.bank.map((t,i)=>`<button class="tile ${t.used?'used':''}" data-b="${i}" ${t.used?'tabindex="-1"':''}>${t.t}</button>`).join('');
 go.disabled=!q.sel.length;
}
ex.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.s!==undefined){say(b.dataset.s);return}
 if(b.dataset.slow!==undefined){say(b.dataset.slow,.5);return}
 if(state!=='ask')return;
 const q=Q[qi];
 if(b.dataset.x!==undefined){ex.querySelectorAll('[data-x]').forEach(x=>x.classList.toggle('sel',x===b));picked=+b.dataset.x;go.disabled=false}
 else if(b.dataset.i!==undefined){ex.querySelectorAll('.opt').forEach(x=>x.classList.toggle('sel',x===b));picked=+b.dataset.i;go.disabled=false}
 else if(b.dataset.b!==undefined){const t=q.bank[+b.dataset.b];if(t.used)return;t.used=true;q.sel.push(t);say(t.t);renderBuild()}
 else if(b.dataset.a!==undefined){q.sel.splice(+b.dataset.a,1)[0].used=false;renderBuild()}
 else if(b.dataset.k!==undefined)typeKey(b.dataset.k);
};
// Rule explanations after an answer: shown open the first time a rule comes up (or after a mistake), otherwise one tap away
const RX={"nom": ["Nominativ – der Grundfall", "<p>Der Nominativ ist die Wörterbuchform. Er steht beim Subjekt (wer? was?) und nach э́то: Э́то мой дом.</p><p>Achtung bei есть und нет: у меня́ есть брат (Nominativ), aber у меня́ нет бра́та (Genitiv).</p>"], "gen": ["Genitiv – wessen? von wem? wovon?", "<p>Nach dem Nominativ der häufigste Fall. Er steht nach у, из, от, для, без, до, по́сле, о́коло, nach нет, nach Mengenwörtern (мно́го, ма́ло, ско́лько) und nach Zahlen ab 2.</p><table class=\"rxt\"><tr><th></th><th>männlich</th><th>sächlich</th><th>weiblich</th></tr><tr><td>Nom.</td><td>стол</td><td>окно́</td><td>ма́ма</td></tr><tr><td>Gen.</td><td>стола́</td><td>о́кна</td><td>ма́мы</td></tr><tr><td>Endung</td><td>-а / -я</td><td>-а / -я</td><td>-ы / -и</td></tr></table>"], "dat": ["Dativ – wem?", "<p>Wem gebe, schreibe, helfe ich? Der Dativ steht nach к und по, bei дать, звони́ть, помога́ть, писа́ть, нра́виться und in Sätzen wie мне хо́лодно oder мне 25 лет.</p><table class=\"rxt\"><tr><th></th><th>männlich</th><th>sächlich</th><th>weiblich</th></tr><tr><td>Nom.</td><td>брат</td><td>окно́</td><td>ма́ма</td></tr><tr><td>Dat.</td><td>бра́ту</td><td>окну́</td><td>ма́ме</td></tr><tr><td>Endung</td><td>-у / -ю</td><td>-у / -ю</td><td>-е (-ь → -и)</td></tr></table>"], "acc": ["Akkusativ – wen? was? wohin?", "<p>Das direkte Objekt: я ви́жу ма́му. Außerdem nach в und на auf die Frage wohin? (иду́ в шко́лу) und bei Wochentagen (в суббо́ту).</p><p>Sichtbar ändern sich nur weibliche Wörter auf -а/-я (→ -у/-ю). Männliche Lebewesen nehmen die Genitivform (ви́жу бра́та), Sachen bleiben wie im Nominativ (ви́жу стол).</p>"], "ins": ["Instrumental – mit wem? womit?", "<p>с ма́мой (mit Mama), писа́ть ру́чкой (mit dem Kuli schreiben). Auch nach над, под, пе́ред, ме́жду, за auf die Frage wo? und bei Berufen und Rollen: я рабо́таю врачо́м, он стал отцо́м.</p><table class=\"rxt\"><tr><th></th><th>männlich</th><th>sächlich</th><th>weiblich</th></tr><tr><td>Nom.</td><td>стол</td><td>окно́</td><td>ма́ма</td></tr><tr><td>Instr.</td><td>столо́м</td><td>окно́м</td><td>ма́мой</td></tr><tr><td>Endung</td><td>-ом / -ем</td><td>-ом / -ем</td><td>-ой / -ей</td></tr></table>"], "prp": ["Präpositiv – wo? worüber?", "<p>Steht nur nach Präpositionen: в und на auf die Frage wo? (в па́рке, на рабо́те), о/об = über (о ма́ме) und при.</p><p>Meist endet er auf -е. Wörter auf -ия und -ие sowie weibliche auf -ь bekommen -и: в Росси́и, о зда́нии, в тетра́ди.</p>"], "gen_pl": ["Genitiv Plural – die schwierigste Form", "<p>Gebraucht nach пять, шесть …, мно́го, ма́ло, ско́лько, не́сколько und нет (Mehrzahl).</p><table class=\"rxt\"><tr><th>Typ</th><th>Beispiel</th><th>Gen. Pl.</th></tr><tr><td>männlich, hart</td><td>стол</td><td>столо́в (-ов)</td></tr><tr><td>auf -й</td><td>музе́й</td><td>музе́ев (-ев)</td></tr><tr><td>auf -ь, -ж, -ш, -ч, -щ</td><td>ночь, врач</td><td>ноче́й, враче́й (-ей)</td></tr><tr><td>weiblich / sächlich</td><td>ма́ма, окно́</td><td>мам, о́кон (Endung fällt weg)</td></tr></table><p>Fällt die Endung weg, wird oft ein -о- oder -е- eingeschoben: де́вушка → де́вушек, окно́ → о́кон.</p>"], "num": ["Zahl + Nomen", "<p>Nach оди́н steht der Nominativ (оди́н стол), nach два, три, четы́ре der Genitiv Einzahl (два стола́), ab пять der Genitiv Mehrzahl (пять столо́в).</p><p>Es zählt die letzte Ziffer: 21 стол, 22 стола́, 25 столо́в – aber 11 bis 14 immer Genitiv Mehrzahl.</p>"], "neg_gen": ["нет + Genitiv", "<p>Was es nicht gibt, steht im Genitiv: у меня́ нет вре́мени, здесь нет магази́на.</p><p>In Vergangenheit und Zukunft: не бы́ло, не бу́дет – das Verb bleibt sächlich, egal was fehlt: не бы́ло де́нег.</p>"], "adj": ["Adjektivendungen", "<p>Das Adjektiv richtet sich nach Geschlecht, Zahl und Fall des Nomens.</p><table class=\"rxt\"><tr><th></th><th>m.</th><th>s.</th><th>w.</th><th>Mz.</th></tr><tr><td>Nom.</td><td>но́вый</td><td>но́вое</td><td>но́вая</td><td>но́вые</td></tr><tr><td>Gen.</td><td>но́вого</td><td>но́вого</td><td>но́вой</td><td>но́вых</td></tr><tr><td>Dat.</td><td>но́вому</td><td>но́вому</td><td>но́вой</td><td>но́вым</td></tr><tr><td>Akk.</td><td>= Nom./Gen.</td><td>но́вое</td><td>но́вую</td><td>= Nom./Gen.</td></tr><tr><td>Instr.</td><td>но́вым</td><td>но́вым</td><td>но́вой</td><td>но́выми</td></tr><tr><td>Präp.</td><td>но́вом</td><td>но́вом</td><td>но́вой</td><td>но́вых</td></tr></table><p>Nach г, к, х, ж, ш, ч, щ steht и statt ы (ру́сский); betontes Ende -ой statt -ый (молодо́й).</p>"], "short_adj": ["Kurzform des Adjektivs", "<p>Die Kurzform steht nur als Aussage nach „ist“: он за́нят, она́ гото́ва, мы ра́ды.</p><p>Endungen: männlich ohne Endung, weiblich -а, sächlich -о, Mehrzahl -ы. Manche Wörter gibt es fast nur kurz: рад, до́лжен, ну́жен.</p>"], "comp": ["Vergleichen", "<p>Die einfache Form endet meist auf -ее (быстре́е, интере́снее) und ändert sich nie. Häufige Ausnahmen: лу́чше, ху́же, бо́льше, ме́ньше, деше́вле, доро́же, ста́рше, моло́же.</p><p>„als“ = чем mit Komma (ста́рше, чем брат) oder einfach der Genitiv (ста́рше бра́та).</p>"], "superl": ["Superlativ", "<p>Am einfachsten: са́мый + Adjektiv, beide werden gebeugt: са́мый большо́й го́род, в са́мом большо́м го́роде.</p><p>„Am besten / am meisten“: лу́чше всех (von allen Personen), бо́льше всего́ (von allem).</p>"], "pers_pron": ["Personalpronomen in allen Fällen", "<table class=\"rxt\"><tr><th>Nom.</th><th>Gen./Akk.</th><th>Dat.</th><th>Instr.</th><th>Präp.</th></tr><tr><td>я</td><td>меня́</td><td>мне</td><td>мной</td><td>обо мне</td></tr><tr><td>ты</td><td>тебя́</td><td>тебе́</td><td>тобо́й</td><td>о тебе́</td></tr><tr><td>он / оно́</td><td>его́</td><td>ему́</td><td>им</td><td>о нём</td></tr><tr><td>она́</td><td>её</td><td>ей</td><td>ей</td><td>о ней</td></tr><tr><td>мы</td><td>нас</td><td>нам</td><td>на́ми</td><td>о нас</td></tr><tr><td>вы</td><td>вас</td><td>вам</td><td>ва́ми</td><td>о вас</td></tr><tr><td>они́</td><td>их</td><td>им</td><td>и́ми</td><td>о них</td></tr></table><p>Nach Präpositionen bekommen его́, ему́, её, ей, их, им ein н-: у него́, к ней, с ни́ми.</p>"], "poss": ["мой, твой, наш – und его, её, их", "<p>мой, твой, наш, ваш richten sich wie ein Adjektiv nach dem, was man besitzt: моя́ ма́ма, в моём до́ме, с на́шими друзья́ми.</p><p>его́, её, их ändern sich nie: его́ ма́ма, с его́ ма́мой, в их до́ме.</p>"], "svoj": ["свой – der eigene", "<p>Gehört etwas dem Subjekt desselben Satzes, steht meist свой: Он лю́бит свою́ жену́ (seine eigene).</p><p>Он лю́бит его́ жену́ heißt dagegen: die Frau eines anderen Mannes! Bei я, ты, мы, вы geht beides: я взял мой / свой зонт.</p>"], "sebya": ["себя – sich", "<p>себя́ hat keinen Nominativ und ist für alle Personen gleich: я купи́л себе́, она́ ду́мает о себе́, они́ дово́льны собо́й.</p><p>Formen: себя́ (Gen./Akk.), себе́ (Dat., Präp.), собо́й (Instr.).</p>"], "indef": ["-то, -нибудь, кое-", "<p><b>-то</b>: etwas Bestimmtes, das man nicht kennt – кто́-то звони́л (jemand hat angerufen).</p><p><b>-нибудь</b>: irgendein beliebiges, oft in Fragen, Bitten und in der Zukunft – позвони́ кому́-нибудь.</p><p><b>кое-</b>: ich weiß es, sage es aber nicht – мне на́до ко́е-что купи́ть.</p>"], "neg_pron": ["Doppelte Verneinung", "<p>Im Russischen verneint man doppelt: никто́ не зна́ет, я ничего́ не ви́жу, он никогда́ не опа́здывает. Das не darf nicht fehlen.</p><p>Mit Präposition wird das Wort geteilt: ни с кем, ни о чём, ни у кого́.</p>"], "kotoryj": ["который", "<p>кото́рый richtet sich in Geschlecht und Zahl nach dem Nomen davor, den Fall bestimmt aber der Nebensatz: де́вушка, кото́рую я люблю́ – Akkusativ, weil люблю́ (wen?).</p><p>Der Nebensatz wird immer mit Komma abgetrennt.</p>"], "pres": ["Präsens – zwei Konjugationen", "<table class=\"rxt\"><tr><th></th><th>e-Konjugation</th><th>i-Konjugation</th></tr><tr><td>я</td><td>чита́ю</td><td>говорю́</td></tr><tr><td>ты</td><td>чита́ешь</td><td>говори́шь</td></tr><tr><td>он / она́</td><td>чита́ет</td><td>говори́т</td></tr><tr><td>мы</td><td>чита́ем</td><td>говори́м</td></tr><tr><td>вы</td><td>чита́ете</td><td>говори́те</td></tr><tr><td>они́</td><td>чита́ют</td><td>говоря́т</td></tr></table><p>Verben auf -ить gehören fast immer zur i-Konjugation, die meisten anderen zur e-Konjugation.</p>"], "past": ["Vergangenheit", "<p>Stamm + -л, die Endung richtet sich nach dem Geschlecht, nicht nach der Person: он чита́л, она́ чита́ла, оно́ чита́ло, они́ чита́ли.</p><p>Eine Frau sagt also immer я чита́ла, ein Mann я чита́л.</p>"], "fut": ["Zukunft", "<p>Unvollendete Verben: бу́ду, бу́дешь, бу́дет … + Infinitiv – я бу́ду чита́ть (Vorgang, länger, wiederholt).</p><p>Vollendete Verben: einfach konjugieren, das ist schon Zukunft – я прочита́ю (ich werde zu Ende lesen).</p>"], "asp": ["Verbalaspekt", "<p>Fast jedes Verb hat ein Paar: unvollendet (де́лать) für Vorgang, Wiederholung und Gewohnheit; vollendet (сде́лать) für ein einmaliges, abgeschlossenes Ergebnis.</p><p>Frag dich: Geht es um den Prozess (unvollendet) oder darum, dass etwas fertig ist (vollendet)? Bei Verboten steht fast immer unvollendet: не открыва́й!</p>"], "imp": ["Imperativ", "<p>Aus der они-Form ohne Endung: чита́ют → чита́й, говоря́т → говори́, пи́шут → пиши́. Für вы und höflich -те anhängen: чита́йте, говори́те.</p><p>Bei Verboten fast immer unvollendet: не говори́!</p>"], "refl": ["Verben auf -ся", "<p>-ся (nach Vokal -сь) macht das Verb rückbezüglich oder passiv: мы́ться (sich waschen), учи́ться (lernen), магази́н открыва́ется (wird geöffnet).</p><p>Nach einem Verb auf -ся steht nie ein Akkusativobjekt.</p>"], "motion": ["Bewegungsverben", "<p><b>идти́ / е́хать</b>: eine Richtung, gerade jetzt – я иду́ домо́й.</p><p><b>ходи́ть / е́здить</b>: hin und zurück, regelmäßig oder allgemein – я хожу́ в спортза́л.</p><p>Zu Fuß: идти́ / ходи́ть, mit einem Verkehrsmittel: е́хать / е́здить.</p>"], "motion_prefix": ["Bewegung mit Vorsilben", "<p>Die Vorsilbe gibt die Richtung: при- (ankommen), у- (weggehen), в- (hinein), вы- (hinaus), пере- (hinüber), про- (vorbei), под- (heran), от- (weg von), за- (kurz vorbeischauen).</p><p>Mit Vorsilbe wird идти́ zu -йти: прийти́, уйти́, вы́йти.</p>"], "cond": ["Konjunktiv mit бы", "<p>Vergangenheitsform + бы = würde / hätte: я бы пошёл (ich würde gehen oder wäre gegangen).</p><p>Wenn-Sätze: е́сли бы …, то … – бы steht in beiden Teilen. Höflich: я бы хоте́л …</p>"], "impers": ["Sätze ohne Subjekt", "<p>Wer etwas fühlt, darf oder muss, steht im Dativ: мне хо́лодно, мне ску́чно, мне на́до идти́, тебе́ мо́жно, ему́ нельзя́.</p><p>Das Verb bleibt sächlich: мне бы́ло хо́лодно. Bei нра́виться ist die Sache das Subjekt: мне нра́вится му́зыка.</p>"], "modal": ["können, wollen, müssen, dürfen", "<p>мочь (могу́, мо́жешь, мо́гут) = können, хоте́ть (хочу́, хо́чешь, хоти́м, хотя́т) = wollen.</p><p>Ohne Person: мо́жно (man darf), нельзя́ (man darf nicht), на́до / ну́жно (man muss) + Infinitiv; wer muss, steht im Dativ: мне на́до идти́.</p>"], "chtoby": ["чтобы – um zu, damit", "<p>Gleiches Subjekt: что́бы + Infinitiv – я учу́ ру́сский, что́бы говори́ть с тобо́й.</p><p>Anderes Subjekt: что́бы + Vergangenheitsform – я хочу́, что́бы ты пришёл.</p>"], "subclause": ["Nebensätze", "<p>Anders als im Deutschen bleibt das Verb an seiner normalen Stelle – nichts rutscht ans Ende.</p><p>Nebensätze stehen immer mit Komma: что (dass), потому́ что (weil), когда́ (wenn, als), е́сли (falls), хотя́ (obwohl), ли (ob).</p>"], "part_act": ["Partizip Aktiv", "<p>Präsens: они-Form ohne -т + -щий – чита́ют → чита́ющий (der lesende).</p><p>Präteritum: Stamm + -вший – чита́вший (der gelesen hat).</p><p>Beide werden wie Adjektive gebeugt und ersetzen einen который-Satz.</p>"], "part_pas": ["Partizip Passiv", "<p>Langform wie ein Adjektiv: прочи́танная кни́га (das gelesene Buch).</p><p>Kurzform als Aussage: кни́га прочи́тана, дверь откры́та, магази́н закры́т. Die Endung richtet sich nach dem Subjekt.</p>"], "gerund": ["Adverbialpartizip", "<p>Zwei Handlungen, ein Subjekt. Unvollendet auf -я / -а = währenddessen: чита́я (beim Lesen).</p><p>Vollendet auf -в / -вшись = nachdem: прочита́в (nachdem ich gelesen hatte). Immer mit Komma.</p>"], "wordorder": ["Wortstellung", "<p>Grundordnung: Subjekt – Verb – Objekt, aber frei. Was am Satzende steht, ist die neue, betonte Information.</p><p>Fragewörter stehen vorne, не direkt vor dem Wort, das verneint wird.</p>"], "prep_vna": ["в oder на? wo oder wohin?", "<p>Wo? → Präpositiv (в шко́ле), wohin? → Akkusativ (в шко́лу), woher? → из (zu в) oder с (zu на).</p><p>в für geschlossene Räume, Länder und Städte; на für Flächen, offene Orte, Veranstaltungen und feste Wörter: на рабо́те, на по́чте, на конце́рте, на вокза́ле.</p>"], "time": ["Zeitangaben", "<p>Wochentag und Uhrzeit: в + Akkusativ (в суббо́ту, в пять часо́в). Monat und Jahr: в + Präpositiv (в ма́е, в 2026 году́).</p><p>Dauer ohne Präposition: два часа́, всю неде́лю. „vor“ = наза́д (час наза́д), „in“ = че́рез (че́рез час).</p>"], "ordinal": ["Ordnungszahlen und Datum", "<p>Ordnungszahlen werden wie Adjektive gebeugt: пе́рвый, второ́й, тре́тий.</p><p>Datum: Ordnungszahl sächlich + Monat im Genitiv – пя́тое ма́я (der 5. Mai); „am 5. Mai“ = пя́того ма́я.</p>"], "gender": ["Geschlecht der Nomen", "<p>Die Endung verrät das Geschlecht: Konsonant oder -й → männlich (дом, музе́й), -а / -я → weiblich (ма́ма, неде́ля), -о / -е → sächlich (окно́, мо́ре).</p><p>Bei -ь muss man es lernen: день (m.), ночь (w.). па́па und дя́дя sind männlich.</p>"], "plural": ["Mehrzahl", "<p>Männlich und weiblich: -ы, nach г, к, х, ж, ш, ч, щ und weichen Endungen -и (столы́, кни́ги, но́чи). Sächlich: -а / -я (о́кна, моря́).</p><p>Oft wandert die Betonung: го́род → го́рода. Unregelmäßig: друг → друзья́, челове́к → лю́ди, ребёнок → де́ти.</p>"], "inf": ["Infinitiv – die Grundform", "<p>Der Infinitiv endet auf -ть, selten auf -ти oder -чь: чита́ть, идти́, мочь.</p><p>Er steht nach Verben wie хоте́ть, мочь, люби́ть, начина́ть, уме́ть und nach мо́жно, нельзя́, на́до, ну́жно: я хочу́ спать, мне на́до рабо́тать.</p>"], "collect": ["Sammelzahlen und оба", "<p>дво́е, тро́е, че́тверо … für Gruppen von Personen (нас бы́ло тро́е) und für Wörter, die es nur in der Mehrzahl gibt (дво́е су́ток).</p><p>о́ба (m., s.) / о́бе (w.) = beide, mit Genitiv Einzahl: о́ба бра́та, о́бе сестры́.</p>"]};
const RXR=[[/(nominativ|genitiv|dativ|akkusativ|instrumental|präpositiv) (männlich|weiblich|sächlich|mehrzahl)/,'adj'],[/genitiv (plural|mehrzahl)/,'gen_pl'],[/dativ \+ (adverb|infinitiv)|unpersönlich|нравит/,'impers'],
 [/genitiv/,'gen'],[/dativ/,'dat'],[/akkusativ/,'acc'],[/instrumental/,'ins'],[/präpositiv/,'prp'],[/nominativ/,'nom'],[/kurzform/,'short_adj'],[/komparativ|vergleich|(^|[^а-я])чем([^а-я]|$)/,'comp'],
 [/superlativ|самый/,'superl'],[/adverbialpartizip/,'gerund'],[/passiv/,'part_pas'],[/partizip/,'part_act'],[/чтобы/,'chtoby'],[/(^|[^а-я])бы([^а-я]|$)/,'cond'],[/котор/,'kotoryj'],
 [/aspekt|vollendet/,'asp'],[/imperativ/,'imp'],[/vergangenheit/,'past'],[/zukunft|(^|[^а-я])буду/,'fut'],[/-form/,'pres'],[/infinitiv/,'inf'],[/-ся|-сь/,'refl'],[/(^|[^а-я])сво[йеяи]/,'svoj'],[/себ[яе]|собой/,'sebya'],
 [/-то|-нибудь|кое-/,'indef'],[/(^|[^а-я])ни(кто|чего|чем|кого|кому|когда|где|куда)|doppelte verneinung/,'neg_pron'],[/нет \+|не было/,'neg_gen'],[/идти|ходить|ехать|ездить/,'motion'],[/wohin\?|wo\?/,'prep_vna']];
const RXT={'Geschlecht der Nomen':'gender','Mehrzahl':'plural','Verben im Präsens':'pres','Wo? – der Präpositiv':'prp','Was? – der Akkusativ':'acc','Verneinung: не und нет':'neg_gen','Adjektive im Nominativ':'adj',
 'Wollen, können, mögen':'modal','Vergangenheit':'past','Der Genitiv':'gen','Der Dativ':'dat','Der Instrumental':'ins','Zukunft':'fut','Bewegungsverben':'motion','Wohin? Woher?':'prep_vna','Ordnungszahlen und Datum':'ordinal',
 'Zeitangaben':'time','Unregelmäßige Verben':'pres','Verbalaspekt':'asp','Adjektive in allen Fällen':'adj','Imperativ':'imp','Zahlen und Fälle':'num','Verben auf -ся':'refl','Vergleichen':'comp','через, назад, за, на':'time',
 'Konjunktionen':'subclause','Genitiv Plural':'gen_pl','Satzbau: Nebensätze':'subclause','Konjunktiv mit бы':'cond','Relativsätze mit который':'kotoryj','Bewegung mit Vorsilben':'motion_prefix','Kurzformen':'short_adj',
 'Sätze ohne Subjekt':'impers','чтобы':'chtoby','Indirekte Rede':'subclause','Zeitsätze':'subclause','Vorsilben bei Verben':'asp','Superlativ':'superl','Partizip Präsens Aktiv':'part_act','Partizip Passiv: сделан, открыт':'part_pas',
 'Adverbialpartizip':'gerund','Doppelte Verneinung':'neg_pron','Zahlwörter deklinieren':'num','Konzessivsätze':'subclause','Sammelzahlen und оба':'collect','Verben mit Genitiv':'gen','Partizip Präteritum Aktiv':'part_act',
 'Aspekt bei Bitten und Verboten':'asp','-то, -нибудь, кое-':'indef','Passiv: строится oder построен':'part_pas','Partizip Präsens Passiv':'part_pas','Aspekt nach bestimmten Verben':'asp','Dativ + Infinitiv':'impers',
 'Zahl, Adjektiv und Nomen':'num','Personalpronomen':'pers_pron','Possessivpronomen':'poss','Reflexiv: себя und свой':'svoj','Relativpronomen который':'kotoryj','Verneinende Pronomen':'neg_pron','Unbestimmte Pronomen':'indef'};
const W=s=>s.split(' '),PG=W('у из от для без до после около кроме вместо возле мимо против среди из-за из-под'),PD=W('к ко по'),PA=W('через про сквозь'),PP=W('о об обо при'),PI=W('над перед между'),
 N2=W('два две три четыре оба обе полтора'),N5=W('пять шесть семь восемь девять десять одиннадцать двенадцать двадцать тридцать сорок пятьдесят сто много мало сколько несколько'),
 PALL=[...PG,...PD,...PA,...PP,...PI,...W('в во на с со за под')];
// "Warum?": a preposition or number right before the gap decides the case
function why(q){
 if(!q.g||!q.g[0].includes('_'))return null;
 const pre=toks(q.g[0].split('_')[0]).pop();if(!pre||PALL.includes(nk(q.g[1]||'')))return null;
 const C={gen:'Genitiv',dat:'Dativ',acc:'Akkusativ',prp:'Präpositiv',ins:'Instrumental'},one=k=>[`Nach «${pre}» steht immer der ${C[k]}.`,k],
  wo=k=>[`Nach «${pre}»: ${k==='ins'?'Instrumental':'Präpositiv'} auf die Frage wo?, Akkusativ auf die Frage wohin?`,k==='ins'?'ins':'prep_vna'];
 const r=PG.includes(pre)?one('gen'):PD.includes(pre)?one('dat'):PA.includes(pre)?one('acc'):PP.includes(pre)?one('prp'):PI.includes(pre)?one('ins')
  :['в','во','на'].includes(pre)?wo('prp'):['за','под'].includes(pre)?wo('ins'):['с','со'].includes(pre)?[`Nach «${pre}»: Instrumental für „mit“, Genitiv für „von … weg“ oder „seit“.`,'ins']
  :pre==='нет'?['Nach «нет» steht der Genitiv.','neg_gen']:N2.includes(pre)?[`Nach «${pre}» steht der Genitiv Einzahl.`,'num']:N5.includes(pre)?[`Nach «${pre}» steht der Genitiv Mehrzahl.`,'num']:null;
 if(!r)return null;
 const rule=nk(q.p[3]||'');return {t:rule.includes(pre+' +')||rule.includes('«'+pre)?'':r[0],k:r[1]}; // no repeat if the rule already says it
}
function lessonRules(l){ // rule keys (RX) for a Lernen lesson: its unit, its gap exercises, its notes
 const k=[],add=x=>{if(x&&RX[x]&&!k.includes(x))k.push(x)};add(RXT[l.u.name]);
 for(const t of [...(l.g||[]).map(g=>g[4]),...l.items.map(p=>p[3])])for(const[re,x]of RXR)if(re.test(nk(t||'')))add(x);
 return k.slice(0,3);
}
function rxHtml(q,ok){
 if(!['gap','gapt','build'].includes(q.t))return '';
 const r=nk(q.p[3]||''),w=why(q),k=[],add=x=>{if(x&&RX[x]&&!k.includes(x))k.push(x)};
 for(const[re,x]of RXR)if(re.test(r))add(x);
 add(w?.k);add(RXT[lesson.u.name]);if(q.t==='build')add('wordorder');
 const nw=k.find(x=>!S.seen[x]),key=nw||k[0];
 if(nw){S.seen[nw]=1;save()}
 return (w?.t?`<p class="why"><b>Warum?</b> ${w.t}</p>`:'')+(key?`<details class="rx"${nw||!ok?' open':''}><summary>Regel dazu: ${RX[key][0]}</summary>${RX[key][1]}</details>`:'');
}
// ---- mistakes: S.err[topic id] keeps the questions answered wrong, S.errw[word form] marks the word in the dictionary ----
const errWord=q=>{if(q.t==='odd')return '';if(q.g&&/^[А-ЯЁ]/.test(q.g[1]||'')&&!q.g[0].trim().startsWith('_'))return ''; // names like Вене: no dictionary mark
 const n=nk(q.g?q.g[1]||'':q.p[0].trim().includes(' ')?'':q.p[0]).replace(/[^а-я-]/g,'');return n.length>1?n:''};
const qkey=q=>q.t+'|'+q.p[0];
async function fxRanks(n){await fxLoad(n.codePointAt(0));return FXC[n.codePointAt(0)]?.get(n)||[]}
function recordErr(q,id){
 if(!id||id==='err-*')return;
 const e=S.err[id]||={title:title(lesson).replace(/^Fehler · /,''),name:lesson.u.name,c:lesson.u.c,qs:[]};
 if(!e.qs.some(x=>qkey(x)===qkey(q)))e.qs.push({t:q.t,p:q.p,g:q.g,end:q.end,pic:q.pic,alt:q.alt,tr:q.tr,hear:q.hear,bad:q.bad,idx:q.idx,nw:q.nw,fr:q.fr,rd:q.rd,form:q.form});
 e.qs=e.qs.slice(-30);e.at=Date.now();
 const w=errWord(q);if(w){const x=S.errw[w]||={n:0,r:[]};x.n++;if(!x.r.length)fxRanks(w).then(r=>{x.r=r;save()})}
 save();
}
function clearErr(q){
 const e=S.err[q.src];if(e){e.qs=e.qs.filter(x=>qkey(x)!==qkey(q));if(!e.qs.length)delete S.err[q.src]}
 save(); // words stay marked until removed by hand in „Fehler“
}
function removeErrWord(r){const w=D[r-1];for(const k of Object.keys(S.errw))if(k===w.k||S.errw[k].r.includes(r))delete S.errw[k];save();renderSaved();renderDict()}
const errN=id=>S.err[id]?.qs.length||0,errTag=id=>errN(id)?` · <span class="eb">${errN(id)} Fehler</span>`:'';
const errOf=w=>{let n=S.errw[w.k]?.n||0;for(const x of Object.values(S.errw))if(x.r.includes(w.r))n+=x.n;return n};
// practise the mistakes of one topic, topped up with more exercises from the same topic; '*' = all mistakes mixed
let aiPrBusy=false,aiPrErr='';
async function aiPractice(){
 if(aiPrBusy)return;
 if(!AU){aiPrErr='Bitte zuerst anmelden – Konto-Knopf oben auf der Seite „Lernen“.';return renderSaved()}
 const qs=Object.values(S.err).sort((a,b)=>b.at-a.at).flatMap(e=>e.qs.filter(q=>q.t!=='odd').slice(-4).reverse()).slice(0,QN);
 if(!qs.length){aiPrErr='Dafür braucht die KI Fehler aus Übungen mit Sätzen oder Lücken.';return renderSaved()}
 const errors=qs.map(q=>({task:q.g?'Lücke füllen: '+q.g[0]:'Übersetze: '+q.p[2],correct:q.g?q.g[1]:q.p[0],rule:q.g?.[4]||q.p[3]||''}));
 aiPrBusy=true;aiPrErr='';renderSaved();
 try{const t=await token();const r=await fetch(KI,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({mode:'practice',errors})});
  const raw=await r.text(),j=(()=>{try{return JSON.parse(raw)}catch(e){return {}}})();if(!r.ok||!Array.isArray(j.items))throw j.error||('Fehler '+r.status);
  const ex=j.items.map(x=>gramEx({ru:x.ru,ok:x.ok,wr:x.wr,full:x.ru.replace('_',x.ok),de:x.de,rule:x.rule}));
  aiPrBusy=false;renderSaved();
  start(-1,{id:'ai-err',src:'err-*',title:'KI-Übung zu deinen Fehlern',u:{name:'KI-Übung',c:'#7b2ff7',p:[]},items:[],extra:ex})}
 catch(e){aiPrBusy=false;aiPrErr=typeof e==='string'?e:'Keine Verbindung zur KI.';renderSaved()}
}
function practiceErr(id){
 const lv=id.startsWith('lv:')&&id.slice(3),all=id==='*'||!!lv,ids=lv?lvErr(lv):id==='*'?Object.keys(S.err):[id];if(!ids.length||!S.err[ids[0]])return;
 const qs=shuf(ids.flatMap(k=>S.err[k].qs.map(q=>({...q,src:k})))).slice(0,all?12:30),e=S.err[ids[0]];
 let fill=[],l=null;
 if(!all){const t=id.startsWith('g-')&&topicById(id.slice(2)),p=id.startsWith('w-p-')&&PRON?.[+id.slice(4)];l=L.find(x=>x.id===id);
  fill=t?t.ex.map(gramEx):p?p.ex.map(gramEx):l?[...(l.g||[]).map(g=>({t:'gap',g,p:[g[0].replace('_',g[1]),'',g[3],g[4]]})),...l.items.map(p=>({t:'de2ru',p}))]:[];
  fill=shuf(fill.filter(f=>!qs.some(q=>q.p[0]===f.p[0]))).slice(0,Math.max(0,10-qs.length))}
 start(-1,{id:'err-'+id,src:all?'':id,title:lv?'Fehler · '+lv:all?'Alle Fehler':'Fehler · '+e.title,u:{name:all?'Fehler':e.name,c:all?'#e03131':e.c,p:l?l.u.p:[]},items:[],extra:shuf([...qs,...fill])});
}
// after a mistake in a grammar lesson: what was chosen, and one more simple example of the same rule
function fbMore(q){
 const t=topicById(lesson.topic);if(!t)return '';
 const mine=q.t==='fix'?q.bad.split(' ')[picked]:q.t==='gap'?q.o?.[picked]:q.t==='gapt'?q.v:'',right=q.t==='fix'?q.bad.split(' ').slice(q.idx,q.idx+(q.nw||1)).join(' '):q.t==='gapt'?q.ans:q.t==='gap'?q.g[1]:'';
 const own=mine&&right?(q.t==='fix'?`<p class="note">Du hast «${esc(mine)}» angetippt – falsch war «${esc(right)}», richtig ist «${esc(q.g[1])}».</p>`:`<p class="note">Du hast «${esc(mine)}» gewählt – richtig ist «${esc(right)}».</p>`):'';
 const pool=(t.bsp||[]).concat(t.ex.filter(x=>!x.s||x.s===1).map(x=>[x.full,x.de])).filter(b=>b[0]!==q.p[0]),b=pool.length?pick(pool):null;
 return own+(b?`<p class="note">Noch ein Beispiel: <b lang="ru">${esc(b[0])}</b> – ${esc(b[1])}</p>`:'');
}
function check(){
 const q=Q[qi];let ok,typo=false;if($('#tin'))$('#tin').readOnly=true;
 if(q.t==='type'&&q.rd){const g=x=>x.toLowerCase().replace(/ß/g,'ss').replace(/[.,!?;:–—"„“«»()]/g,' ').replace(/\s+/g,' ').trim(),a=g(q.v);
  ok=q.alt.some(x=>g(x)===a||sameSent(a,g(x),true));if(!ok&&Math.min(...q.alt.map(x=>lev(a,g(x))))<=Math.max(1,Math.floor(a.length/20)))ok=typo=true} // German: any word order, small typos
 else if(q.t==='type'){const a=n3(q.v),al=q.alt||[q.p[0]],xs=al.filter(x=>!x.startsWith('/')).map(n3);ok=xs.some(x=>sameSent(a,x,!!(q.tr||q.fr)))||al.some(x=>x.startsWith('/')&&new RegExp(x.slice(1,-1),'i').test(nk(q.v).replace(/[.!?]+$/,'').trim()));
  if(!ok&&xs[0].length>4&&Math.min(...xs.map(x=>lev(a,x)))<=(q.tr?Math.max(1,Math.floor(xs[0].length/15)):1))ok=typo=true}
 else if(q.t==='gapt'){ok=n2(q.v)===n2(q.ans)||!q.end&&eqTok(n2(q.v),n2(q.ans))||(q.alt||[]).some(a=>n2(a)===n2(q.v));if(!ok&&!q.end&&!q.pic&&n2(q.ans).length>4&&lev(n2(q.v),n2(q.ans))<=1)ok=typo=true;const bl=ex.querySelector('.blank');if(bl){bl.textContent=q.ans;bl.classList.add('fill')}} // endings count letter by letter: no typo tolerance
 else if(q.t==='odd'){ok=q.o[picked][0]===q.g[1];ex.querySelectorAll('.opt').forEach((x,i)=>{x.classList.remove('sel');x.insertAdjacentHTML('beforeend',`<small>${esc(q.o[i][2])}</small>`);if(q.o[i][0]===q.g[1])x.classList.add('right');else if(i===picked)x.classList.add('wrong')})}
 else if(q.t==='fix'){const n=q.nw||1,ws=q.bad.split(' ');ok=picked>=q.idx&&picked<q.idx+n; // the mistake can be several words (с ложкой → ложкой): any of them counts
  ex.querySelectorAll('[data-x]').forEach((x,i)=>{x.classList.remove('sel');if(i===q.idx){x.classList.add('right');x.innerHTML=`<s>${esc(ws.slice(i,i+n).join(' '))}</s> → ${esc(q.g[1])}`}else if(i>q.idx&&i<q.idx+n)x.hidden=true;else if(i===picked)x.classList.add('wrong')});
  if(!q.fol)Q.splice(qi+1,0,{t:'gap',g:q.g,p:q.p,src:q.src,form:1})} // then: which form is right?
 else if(q.t==='build'){const a=n2(q.sel.map(t=>t.t).join(' '));ok=(q.alt||[q.p[0]]).some(x=>n2(x)===a)}
 else if(q.t==='gap'){ok=q.o[picked]===q.g[1];ex.querySelectorAll('.opt').forEach((x,i)=>{x.classList.remove('sel');if(q.o[i]===q.g[1])x.classList.add('right');else if(i===picked)x.classList.add('wrong')});const bl=ex.querySelector('.blank');if(bl){bl.textContent=q.g[1];bl.classList.add('fill')}}
 else{ok=q.o[picked][q.f]===q.p[q.f];ex.querySelectorAll('.opt').forEach((x,i)=>{x.classList.remove('sel');if(q.o[i][q.f]===q.p[q.f])x.classList.add('right');else if(i===picked)x.classList.add('wrong')})}
 if(!ok)lastWrong={ // for „Warum?“ (AI explanation)
  task:q.rd?'Übersetze ins Deutsche: '+q.p[0]:q.t==='fix'?'Finde das falsche Wort: '+q.bad:q.t==='odd'?'Welches Wort passt nicht: '+q.g[0].map(x=>x[0]).join(', '):q.t==='gap'||q.t==='gapt'?'Lücke füllen: '+q.g[0]:q.hear?'Diktat: gehört wurde '+q.p[0]:q.t==='type'||q.t==='build'?'Übersetze ins Russische: '+q.p[2]:q.t==='ru2de'?'Was bedeutet: '+q.p[0]:q.t==='hear'?'Hörverstehen, gehört: '+q.p[0]:'Wie sagt man auf Russisch: '+q.p[2],
  given:q.t==='fix'?q.bad.split(' ')[picked]:q.t==='odd'?q.o[picked][0]:q.t==='type'||q.t==='gapt'?q.v:q.t==='build'?q.sel.map(t=>t.t).join(' '):q.t==='gap'?q.o[picked]:q.o[picked]?.[q.f],
  correct:q.rd?q.p[2]:q.t==='fix'?q.bad.split(' ').slice(q.idx,q.idx+(q.nw||1)).join(' ')+' (richtig: '+q.g[1]+')':q.t==='odd'?q.g[1]:q.t==='gap'?q.g[1]:q.t==='gapt'?q.ans:q.f===2?q.p[2]:q.p[0],full:q.p[0],de:q.p[2],rule:q.p[3]||q.g?.[4]||''};
 if(ok){if(q.src)clearErr(q)}else recordErr(q,q.src||lesson.src||lesson.id);
 if(ok&&lesson.more&&good+1===QN){S.done[lesson.id]=Math.max(S.done[lesson.id]||0,3);save();toast(`✓ ${QN} richtig – Lektion geschafft! Üb weiter, solange du willst.`)} // good is counted just below
 if(ok&&lesson.id.startsWith('t-')&&q.p){const k=nk(q.p[0]);S.tw[k]=(S.tw[k]||0)+1}
 if(ok)good++;else{hp--;hpEl.textContent=hp;Q.push({t:q.t,p:q.p,g:q.g,end:q.end,pic:q.pic,alt:q.alt,src:q.src,form:q.form,tr:q.tr,ctx:q.ctx,hear:q.hear,bad:q.bad,idx:q.idx,nw:q.nw,fr:q.fr,rd:q.rd,fol:q.t==='fix'?1:0})} // wrong ones come back at the end
 ft.className=ok?'ok':'bad';
 fb.innerHTML=`<b>${typo?'Fast! Kleiner Tippfehler.':ok?pick(['Richtig!','Passt!','Super!','Genau!','Molodez!']):'Nicht ganz.'}</b><div class="sol"><strong>${q.p[0]}</strong> – ${q.p[2]}</div>${q.p[3]?`<p class="note">${q.p[3]}</p>`:''}${!ok&&lesson.topic?fbMore(q):''}${rxHtml(q,ok)}${mnote(q.p[0])}${!ok&&(q.tr||q.fr||q.rd)?`<p class="note">Deine Antwort: ${esc(q.v)}</p><button class="aiwhy" data-mine>✓ Meine Antwort stimmt auch</button>`:''}${!ok&&KI?'<button class="aiwhy" data-aiwhy>🤖 Warum ist das falsch?</button><div class="aiw" id="aiw"></div>':''}`;
 say(q.p[0]);state='next';go.textContent=hp<=0&&!noHp()?'Ergebnis':'Weiter';go.disabled=false;
}
// lost all hearts in Lernen → a "commercial break", closable after 3 s; a passed Lernen lesson shows ads/win1
function showAd(img){
 const ad=$('#ad'),x=$('#adx');$('#adi').src=img||'ads/ad'+(1+Math.floor(Math.random()*2))+'.webp';ad.hidden=false;x.disabled=true;
 let n=3;x.textContent=n;const t=setInterval(()=>{if(--n>0)x.textContent=n;else{clearInterval(t);x.textContent='✕';x.disabled=false}},1000);
}
$('#adx').onclick=()=>{$('#ad').hidden=true};
function finish(w){
 state='end';win=w;delete S.runs[lesson.id];save();pb.style.width='100%';ft.className='';fb.innerHTML='';go.disabled=false;
 if(w){
  const stars=hp>=5?3:hp>=3?2:1,gain=10+good*2,t=ymd(new Date());
  const tr_=lesson.id.startsWith('t-')&&topById(lesson.id.slice(2)),tLeft=tr_?tr_.ws.filter(w=>!twL(w)).length:0;
  const miss=Math.max(0,5-hp),n0=Math.max(1,Q.length-miss),pct=Math.round(Math.max(0,n0-miss)/n0*100),passed=!lesson.test||pct>=80; // first-try score: every mistake came back once at the end
  if(lesson.topic||lesson.lvTest||lesson.ltop){const r=S.gres||={},o=r[lesson.id]||{};r[lesson.id]={best:Math.max(o.best||0,pct),last:pct,at:Date.now()}}
  if(!tLeft&&passed)S.done[lesson.id]=Math.max(S.done[lesson.id]||0,stars);
  if(lesson.test&&lesson.topic&&passed)S.done['g-'+lesson.topic]=Math.max(S.done['g-'+lesson.topic]||0,stars); // the final test completes the lesson // Wortschatz: done only when every word is learnedS.xp+=gain;stAdd(2,1);stAdd(3,gain);if(lesson.id.startsWith('err-'))S.cnt.ef=cnt('ef')+1;
  if(S.last!==t){S.streak=streakNow()+1;S.last=t}
  save();
  ex.innerHTML=`<div class="end"><img class="huhn" src="img/ui/win.webp" alt="Die Henne jubelt" width="200" height="200"><h2>${passed?'Geschafft!':'Noch nicht bestanden'}</h2><p>${title(lesson)}</p>${lesson.dlgEnd?.length?ctxHTML({ctx:lesson.dlgEnd}).replace(/<p class="k">.*?<\/p>/,''):''}${lesson.topic||lesson.lvTest||lesson.ltop?`<p class="twend">${pct} % beim ersten Versuch richtig${lesson.test?passed?' – bestanden ✓':' – zum Bestehen brauchst du 80 %':''}</p>${lesson.test&&!passed?'<p class="hint">Wiederhole die Stufen oder deine Fehler und versuch es dann nochmal.</p>':''}`:''}${tr_?`<p class="twend">${tr_.ws.length-tLeft} von ${tr_.ws.length} Wörtern gelernt</p>${tLeft?`<p class="hint">Noch ${tLeft} Wörter – die Lektion ist erst danach fertig.</p><button class="gstart" data-tnext="${lesson.id.slice(2)}">Nächste Runde · 10 Wörter</button>`:'<p class="hint">Lektion fertig!</p>'}`:`<div class="bigstars">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div>`}<div class="nums"><div><b>+${gain}</b>XP</div><div><b>${S.streak}</b>Tage Serie</div>${noHp()?`<div><b>${Math.max(0,5-hp)}</b>Fehler</div>`:`<div><b>${hp}</b>Herzen übrig</div>`}</div></div>`;
  go.textContent=gi0>=0&&gi0+1<L.length?'Nächste Lektion':'Fertig';
  if(!noHp())showAd('ads/win1.webp');
 }else{
  ex.innerHTML=`<div class="end"><img class="huhn" src="img/ui/lose.webp" alt="Die Henne mit einem Herz" width="200" height="200"><h2>Keine Herzen mehr</h2><p>Kein Stress – beim zweiten Mal sitzt es besser.</p></div>`;
  go.textContent='Nochmal';
  showAd();
 }
}
go.onclick=()=>{
 if(state==='ask')return check();
 if(state==='next'){if(hp<=0&&!noHp())return finish(false);if(++qi>=Q.length){if(!lesson.more)return finish(true);Q.push(...lesson.more())}return show()} // more(): no rounds, practise until ✕
 if(state==='end'){if(!win)return start(gi0,gi0<0?lesson:null);if(gi0>=0&&gi0+1<L.length&&open(gi0+1)){renderHome();return start(gi0+1)}close()}
};
$('#x').onclick=close;
ex.addEventListener('click',e=>{const t=e.target.closest('[data-tnext]');if(t&&state==='end')practiceTop(t.dataset.tnext)});
fb.addEventListener('click',e=>{const b=e.target.closest('[data-aiwhy]');if(b)aiWhy(b);
 const m=e.target.closest('[data-mine]');if(m&&state==='next'){const q=Q[qi];Q.pop();hp++;good++;hpEl.textContent=hp;clearErr({...q,src:q.src||lesson.src||lesson.id});ft.className='ok';m.outerHTML='<p class="note">Gezählt als richtig. Russisch erlaubt oft mehrere Lösungen.</p>';go.textContent='Weiter'}}); // a free translation can be right in another way
// ---- help during an exercise: dictionary and grammar tables ----
const hlp=$('#hlp');let hM='d';
function hRender(){
 const q=$('#hq').value.trim(),hr=$('#hr');$('#hq').placeholder=hM==='d'?'Deutsch oder Russisch, auch privet …':'Suchen: Dativ, мне, Zahlen …';
 hlp.querySelectorAll('[data-hm]').forEach(b=>b.setAttribute('aria-selected',b.dataset.hm===hM));
 if(hM==='t'){refQ=q;hr.innerHTML=(q?'':curRules())+refAll(true);return}
 if(D===null)loadDict();
 if(!D||!D.length){hr.innerHTML=`<p class="hint">${D===false?'Wörterbuch konnte nicht geladen werden.':'Wörterbuch wird geladen …'}</p>`;if(D!==false)setTimeout(()=>hlp.open&&hRender(),500);return}
 if(!q){hr.innerHTML='<p class="hint">Such ein Wort auf Deutsch oder Russisch.</p>';return}
 const l0=lvl;lvl='';const res=search(q).slice(0,15);lvl=l0; // the dictionary tab's level chip must not hide words here
 hr.innerHTML=res.length?`<ul class="list">${res.map(w=>`<li><button class="spk" data-s="${esc(w.bare)}" aria-label="Anhören">${I.spk}</button><div class="wt"><span class="r">${esc(w.acc)}</span><small>${esc(w.de.split(/;\s*/).slice(0,3).join('; '))}</small></div></li>`).join('')}</ul>`:'<p class="hint">Nichts gefunden.</p>';
}
// the rules for the exercise on screen come first: its grammar topic (in a grammar run) and the general rules (RX) its rule text points to – never the solution itself
function curRules(){
 const q=!ov.hidden&&Q[qi];if(!q||!lesson)return '';
 const id=lesson.topic||String(lesson.id||'').replace(/^gt?-/,''),t=(lesson.topic||/^gt?-/.test(lesson.id||''))&&(topicById(id)||(PRON||[]).find(x=>x.id===id));
 const k=[],add=x=>{if(x&&RX[x]&&!k.includes(x))k.push(x)};
 for(const[re,x]of RXR)if(re.test(nk((q.p&&q.p[3])||'')))add(x);
 add(why(q)?.k);add(RXT[lesson.u?.name]);if(q.t==='build')add('wordorder');
 const tb=t&&t.table.length?tbl(t.table[0].map(esc),t.table.slice(1).map(r=>r.map(esc))).replace('class="ft"','class="ft wrap"'):'';
 const h=(t?`<section class="refc open"><div class="refh"><b>${esc(t.title)}</b></div><div class="refb">${t.text.map(p=>`<p>${esc(p)}</p>`).join('')}${tb}</div></section>`:'')
  +k.map(x=>`<section class="refc open"><div class="refh"><b>${RX[x][0]}</b></div><div class="refb">${RX[x][1]}</div></section>`).join('');
 return h?`<h2 class="sec">Gerade geübt</h2>${h}`:'';
}
$('#hb').onclick=()=>{$('#hq').value='';hlp.showModal();hRender()};
$('#hq').oninput=hRender;
hlp.onclick=e=>{
 if(e.target===hlp||e.target.closest('[data-hx]'))return hlp.close();
 const m=e.target.closest('[data-hm]');if(m){hM=m.dataset.hm;$('#hq').value='';return hRender()}
 const sp=e.target.closest('[data-s]');if(sp)return say(sp.dataset.s,.8);
 const rh=e.target.closest('[data-ref]');if(rh){const i=+rh.dataset.ref;refOpen=refOpen===i?-1:i;$('#hq').value='';hRender()}
 const ro=e.target.closest('[data-rxo]');if(ro){rxOpen=rxOpen===ro.dataset.rxo?'':ro.dataset.rxo;$('#hq').value='';hRender()}
};
hlp.onclose=()=>$('#tin')?.focus();
document.addEventListener('keydown',e=>{
 if(ov.hidden||hlp.open)return;
 if(e.key==='Escape')return close();
 if(state==='ask'&&KBM==='site'&&(Q[qi].t==='type'&&!Q[qi].rd||Q[qi].t==='gapt')&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  let k=null;
  if(e.key==='Backspace')k='⌫';else if(e.key===' ')k=' ';else if(e.key==='-')k='-';
  else if(/^[а-яё]$/i.test(e.key))k=e.key.toLowerCase(); // Russian layout already active
  else if(CODE[e.code])k=CODE[e.code];
  if(k!==null){e.preventDefault();typeKey(k);const el=ex.querySelector(`.key[data-c="${e.code}"]`);if(el){el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),120)}return}
 }
 if(e.key==='Enter'&&!go.disabled&&document.activeElement!==go&&document.activeElement!==$('#x')){e.preventDefault();go.click()}
 if(state==='ask'&&/^[1-4]$/.test(e.key))ex.querySelectorAll('.opt')[e.key-1]?.click();
});


renderHome();
// offline cache + updates (sw.js); not available inside Claude's preview frame, which is fine
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('sw.js').then(reg=>{if(!reg)return;setInterval(()=>reg.update().catch(()=>{}),30*60e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})})}).catch(()=>{});
 navigator.serviceWorker.addEventListener('message',e=>{if(e.data?.dv&&e.data.dv!==DV)$('#upd').hidden=false});
 $('#upd').onclick=()=>location.reload();
}
// iPhone home-screen apps resume the old page instead of reloading: compare the page version (PV, set by tools/stamp.py) with the live one
const checkPage=()=>fetch('./app.js?pv='+Date.now(),{cache:'no-store'}).then(r=>r.text()).then(t=>{const m=t.match(/const PV='(\w+)'/);if(m&&m[1]!==PV)$('#upd').hidden=false}).catch(()=>{});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkPage()});
setTimeout(checkPage,3000);
// the login link opens the site with #access_token=… (or #error=…), on a fresh load or in an open tab
function authFromHash(){
 if(!/access_token=|error_description=/.test(location.hash))return false;
 const q=new URLSearchParams(location.hash.slice(1));
 if(q.get('access_token')){setSession(q.get('access_token'),q.get('refresh_token'),q.get('expires_at'));accMsg=q.get('type')==='signup'?'E-Mail bestätigt – willkommen!':'';if(q.get('type')==='recovery')accView='reset'}
 else accMsg=q.get('error_code')==='otp_expired'?'Der Link ist abgelaufen – bitte nochmal anfordern.':'Anmeldung fehlgeschlagen: '+q.get('error_description');
 history.replaceState(null,'',location.pathname+'#lernen');showTab('learn',true);
 setTimeout(()=>{if($('#accd').open)renderAcc();else openAcc()},300);
 return true;
}
window.addEventListener('hashchange',()=>{if(authFromHash()&&AU){syncReady=false;pull(true,true)}});
setKBM(KBM);{const link=authFromHash();renderAcc();if(AU)pull(true,link)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&AU&&syncReady)pull(false)});
{const h=location.hash.slice(1),tab=Object.keys(TABS).find(k=>TABS[k]===h);
 if(tab)showTab(tab,true);
 else if(h.startsWith('g-')){wantTopic=h.slice(2);showTab('gram',true)}
 else if(h.startsWith('l-')){showTab('learn',true);lnLoad()}
 else if(/^w\d+$/.test(h)){showTab('dict',true);route()}}
}
