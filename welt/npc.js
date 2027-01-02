// what you can do with every person besides the task: questions, presents, a chat; and what the other figures say when you tap them
// dat = [Dativ, Nominativ, other wrong case], de = name after „Ich schenke …“, du = says du, ask = [question, German, answer, German]
export const NPC={
cafe:{dat:['О́льге','О́льга','О́льгу'],de:'Olga',ask:[
 ['Как у вас дела́?','Wie geht es Ihnen?','Спаси́бо, хорошо́! Сего́дня мно́го госте́й.','Danke, gut! Heute sind viele Gäste da.'],
 ['Что вы посове́туете?','Was empfehlen Sie?','Возьми́те наш торт, он о́чень вку́сный.','Nehmen Sie unsere Torte, sie ist sehr gut.'],
 ['Вы давно́ здесь рабо́таете?','Arbeiten Sie schon lange hier?','Да, уже́ три го́да.','Ja, schon drei Jahre.'],
 ['Вы лю́бите ко́фе?','Mögen Sie Kaffee?','Коне́чно! Я пью его́ ка́ждое у́тро.','Natürlich! Ich trinke ihn jeden Morgen.']]},
markt:{dat:['тёте Га́ле','тётя Га́ля','тётю Га́лю'],de:'Tante Galja',ask:[
 ['Э́то ваш мёд?','Ist das Ihr Honig?','Мой, коне́чно! У меня́ своя́ па́сека.','Meiner, natürlich! Ich habe eigene Bienenstöcke.'],
 ['Помидо́ры сла́дкие?','Sind die Paradeiser süß?','Сла́дкие, как мёд! Попро́буйте, дорога́я!','Süß wie Honig! Kosten Sie, meine Liebe!'],
 ['Когда́ вы встаёте?','Wann stehen Sie auf?','В пять утра́! Ры́нок рабо́тает с семи́.','Um fünf in der Früh! Der Markt hat ab sieben offen.'],
 ['Как зову́т ва́шу соба́ку?','Wie heißt Ihr Hund?','Ша́рик! Он лю́бит колбасу́.','Scharik! Er mag Wurst.']]},
bahnhof:{dat:['касси́ру','касси́р','касси́ра'],de:'dem Kassier',ask:[
 ['Когда́ отправля́ется по́езд?','Wann fährt der Zug ab?','В де́сять часо́в, с пе́рвого пути́.','Um zehn Uhr, vom ersten Gleis.'],
 ['Где зал ожида́ния?','Wo ist der Wartesaal?','Напра́во, ря́дом с кафе́.','Rechts, neben dem Café.'],
 ['По́езд опа́здывает?','Hat der Zug Verspätung?','Нет, сего́дня всё по расписа́нию.','Nein, heute ist alles nach Plan.'],
 ['Вы уста́ли?','Sind Sie müde?','Немно́го. Я рабо́таю с шести́ утра́.','Ein bisschen. Ich arbeite seit sechs in der Früh.']]},
datscha:{dat:['ба́бушке Ни́не','ба́бушка Ни́на','ба́бушку Ни́ну'],de:'Oma Nina',du:1,ask:[
 ['Ба́бушка, как ты себя́ чу́вствуешь?','Oma, wie geht es dir?','Хорошо́, ми́лая! Когда́ ты ря́дом – ещё лу́чше.','Gut, meine Liebe! Wenn du da bist, noch besser.'],
 ['Что ты сего́дня гото́вишь?','Was kochst du heute?','Пирожки́ с капу́стой, твои́ люби́мые!','Piroggen mit Kraut, deine liebsten!'],
 ['Тебе́ помо́чь?','Soll ich dir helfen?','Да, поле́й, пожа́луйста, помидо́ры.','Ja, gieß bitte die Paradeiser.'],
 ['Как зову́т ко́шку?','Wie heißt die Katze?','Му́рка. Она́ лю́бит спать на со́лнце.','Murka. Sie schläft gern in der Sonne.']]},
apotheke:{dat:['фармаце́вту','фармаце́вт','фармаце́вта'],de:'der Apothekerin',ask:[
 ['У вас есть витами́ны?','Haben Sie Vitamine?','Да, они́ вон там.','Ja, sie sind dort drüben.'],
 ['Как ча́сто принима́ть табле́тки?','Wie oft soll ich die Tabletten nehmen?','Три ра́за в день, по́сле еды́.','Dreimal am Tag, nach dem Essen.'],
 ['Ну́жен реце́пт?','Braucht man ein Rezept?','Для э́того лека́рства – нет.','Für dieses Medikament nicht.'],
 ['До кото́рого ча́са вы рабо́таете?','Bis wann haben Sie offen?','До девяти́ ве́чера.','Bis neun Uhr abends.']]},
taxi:{dat:['Ге́не','Ге́на','Ге́ну'],de:'Gena',ask:[
 ['До́лго е́хать?','Fahren wir lange?','Мину́т два́дцать, е́сли не бу́дет про́бок.','Etwa zwanzig Minuten, wenn kein Stau ist.'],
 ['Вы давно́ рабо́таете в такси́?','Fahren Sie schon lange Taxi?','Два́дцать лет! Я зна́ю ка́ждую у́лицу.','Zwanzig Jahre! Ich kenne jede Straße.'],
 ['Мо́жно откры́ть окно́?','Darf ich das Fenster öffnen?','Коне́чно, открыва́йте!','Natürlich, machen Sie auf!'],
 ['Кака́я му́зыка вам нра́вится?','Welche Musik gefällt Ihnen?','Ста́рый рок. Включи́ть?','Alter Rock. Soll ich einschalten?']]},
pc:{dat:['Али́се','Али́са','Али́су'],de:'Alisa',ask:[
 ['Когда́ придёт мой зака́з?','Wann kommt meine Bestellung?','За́втра у́тром. Он уже́ в пути́.','Morgen in der Früh. Sie ist schon unterwegs.'],
 ['Мо́жно верну́ть това́р?','Kann man Waren zurückgeben?','Да, в тече́ние четы́рнадцати дней.','Ja, innerhalb von vierzehn Tagen.'],
 ['Ско́лько сто́ит доста́вка?','Was kostet die Lieferung?','В пункт вы́дачи – беспла́тно.','Zum Abholpunkt ist sie gratis.'],
 ['Как зову́т ва́шу ко́шку?','Wie heißt Ihre Katze?','Мы́шка! Она́ спит на коро́бках.','Myschka (Maus)! Sie schläft auf den Schachteln.']],
 scene:[['Здра́вствуйте! Како́й у вас вопро́с?','Guten Tag! Was für eine Frage haben Sie?',[['Мой зака́з ещё не пришёл.',1,''],['Мой зака́з ещё не пришла́.',0,'зака́з ist männlich: пришёл.'],['Я зака́з.',0,'Das heißt „Ich bin eine Bestellung“ 😄']]],
 ['Назови́те, пожа́луйста, но́мер зака́за.','Nennen Sie bitte die Bestellnummer.',[['Сто два́дцать пять.',1,''],['Он си́ний.',0,'Sie fragt nach der Nummer, nicht nach der Farbe.'],['Я не по́мню но́мер.',1,'']]],
 ['За́втра он бу́дет в пу́нкте вы́дачи.','Morgen ist sie am Abholpunkt.',[['Отли́чно, спаси́бо за по́мощь!',1,''],['Отли́чно, спаси́бо за по́мощи!',0,'спаси́бо за + Akkusativ: за по́мощь.'],['За́втра бы́ло хорошо́.',0,'за́втра ist Zukunft: бу́дет хорошо́.']]]]},
arzt:{dat:['до́ктору','до́ктор','до́ктора'],de:'dem Doktor',ask:[
 ['У меня́ боли́т го́рло. Что де́лать?','Mir tut der Hals weh. Was soll ich tun?','Пе́йте тёплый чай с мёдом и отдыха́йте.','Trinken Sie warmen Tee mit Honig und ruhen Sie sich aus.'],
 ['Мо́жно занима́ться спо́ртом?','Darf ich Sport machen?','Пока́ нет. Подожди́те неде́лю.','Noch nicht. Warten Sie eine Woche.'],
 ['Когда́ прийти́ ещё раз?','Wann soll ich wiederkommen?','Че́рез три дня, в то же вре́мя.','In drei Tagen, zur gleichen Zeit.'],
 ['До́ктор, э́то опа́сно?','Herr Doktor, ist das gefährlich?','Нет, не волну́йтесь.','Nein, keine Sorge.']]},
spb:{dat:['Арка́дию Петро́вичу','Арка́дий Петро́вич','Арка́дия Петро́вича'],de:'Arkadij Petrowitsch',ask:[
 ['Ско́лько лет Петербу́ргу?','Wie alt ist Petersburg?','Бо́льше трёхсо́т лет!','Mehr als dreihundert Jahre!'],
 ['Где лу́чше погуля́ть?','Wo geht man am besten spazieren?','По на́бережной Невы́, осо́бенно ве́чером.','Am Ufer der Newa, besonders am Abend.'],
 ['Здесь ча́сто идёт дождь?','Regnet es hier oft?','О́чень ча́сто! Зонт всегда́ ну́жен.','Sehr oft! Einen Schirm braucht man immer.'],
 ['Како́е ва́ше люби́мое ме́сто?','Was ist Ihr Lieblingsort?','Ле́тний сад. Там ти́хо и краси́во.','Der Sommergarten. Dort ist es ruhig und schön.']]},
moskau:{dat:['Ка́те','Ка́тя','Ка́тю'],de:'Katja',ask:[
 ['Ско́лько лет э́тому собо́ру?','Wie alt ist diese Kathedrale?','Бо́льше четырёхсо́т лет!','Mehr als vierhundert Jahre!'],
 ['Что тако́е ГУМ?','Was ist das GUM?','Большо́й магази́н. Там о́чень вку́сное моро́женое!','Ein großes Kaufhaus. Dort gibt es sehr gutes Eis!'],
 ['Почему́ пло́щадь Кра́сная?','Warum heißt der Platz „rot“?','Ра́ньше „кра́сная“ зна́чило „краси́вая“.','Früher hat „красная“ „schön“ bedeutet.'],
 ['Вы москви́чка?','Sind Sie Moskauerin?','Да, я родила́сь здесь.','Ja, ich bin hier geboren.']]},
party:{dat:['Ди́ме','Ди́ма','Ди́му'],de:'Dima',du:1,ask:[
 ['Ско́лько тебе́ лет?','Wie alt bist du?','Сего́дня – два́дцать четы́ре!','Seit heute vierundzwanzig!'],
 ['Кто испёк торт?','Wer hat die Torte gebacken?','Ба́бушка! Она́ гото́вит лу́чше всех.','Oma! Sie kocht am besten von allen.'],
 ['Потанцу́ем?','Tanzen wir?','Дава́й! Я включу́ му́зыку погро́мче.','Los! Ich mache die Musik lauter.'],
 ['Что тебе́ подари́ли?','Was hast du geschenkt bekommen?','Гита́ру! Тепе́рь я учу́сь игра́ть.','Eine Gitarre! Jetzt lerne ich spielen.']]},
uni:{dat:['Ма́ше','Ма́ша','Ма́шу'],de:'Mascha',du:1,ask:[
 ['Что ты изуча́ешь?','Was studierst du?','Филоло́гию. Я о́чень люблю́ кни́ги.','Philologie. Ich liebe Bücher.'],
 ['Когда́ у тебя́ экза́мен?','Wann hast du die Prüfung?','В пя́тницу. Я немно́го волну́юсь.','Am Freitag. Ich bin ein bisschen nervös.'],
 ['Где ты живёшь?','Wo wohnst du?','В общежи́тии, ря́дом с университе́том.','Im Studentenheim, neben der Uni.'],
 ['Пообе́даем вме́сте?','Essen wir zusammen zu Mittag?','Дава́й! В столо́вой сего́дня борщ.','Gern! In der Mensa gibt es heute Borschtsch.']]},
zoo:{dat:['Со́не','Со́ня','Со́ню'],de:'Sonja',du:1,ask:[
 ['Ско́лько тебе́ лет?','Wie alt bist du?','Де́вять! А ско́ро бу́дет де́сять.','Neun! Und bald zehn.'],
 ['Кто твой люби́мый зверь?','Was ist dein Lieblingstier?','Обезья́на! Она́ така́я смешна́я.','Der Affe! Er ist so lustig.'],
 ['Что ест слон?','Was frisst der Elefant?','Траву́, бана́ны и я́блоки.','Gras, Bananen und Äpfel.'],
 ['Ты ча́сто здесь быва́ешь?','Bist du oft hier?','Почти́ ка́ждый день!','Fast jeden Tag!']],
 scene:[['Приве́т! Ты ви́дела обезья́ну?','Hallo! Hast du den Affen gesehen?',[['Да, она́ о́чень смешна́я!',1,''],['Да, я ви́дел.',0,'Als Frau sagst du: я ви́дела.'],['Нет, ещё не ви́дела.',1,'']]],
 ['Как ты ду́маешь, что она́ ест?','Was glaubst du, was er frisst?',[['Она́ ест бана́ны.',1,''],['Она́ ест бана́нами.',0,'есть + Akkusativ: она́ ест бана́ны.'],['Она́ ест снег.',0,'Schnee frisst er nicht 😄']]],
 ['Пойдём к слону́?','Gehen wir zum Elefanten?',[['Пойдём!',1,''],['Да, пойдём к слон!',0,'к + Dativ: к слону́.'],['Дава́й снача́ла к жира́фу.',1,'']]]]},
stadion:{dat:['Ди́не','Ди́ня','Ди́ню'],de:'Dinja',du:1,ask:[
 ['За кого́ ты боле́ешь?','Zu wem hältst du?','За на́шу шко́льную кома́нду!','Zu unserer Schulmannschaft!'],
 ['Како́й счёт?','Wie steht es?','Три – два! Мы выи́грываем!','Drei zu zwei! Wir gewinnen!'],
 ['Ты хорошо́ игра́ешь?','Spielst du gut?','Вчера́ я заби́л два го́ла!','Gestern habe ich zwei Tore geschossen!'],
 ['На чём ты игра́ешь?','Welches Instrument spielst du?','На гита́ре. Но пока́ не о́чень хорошо́.','Gitarre. Aber noch nicht sehr gut.']],
 scene:[['Приве́т! Ты лю́бишь футбо́л?','Hallo! Magst du Fußball?',[['Да, о́чень люблю́!',1,''],['Да, я люблю́ футбо́лом.',0,'люби́ть + Akkusativ: я люблю́ футбо́л.'],['Нет, я бо́льше люблю́ те́ннис.',1,'']]],
 ['А ты уме́ешь игра́ть на гита́ре?','Und kannst du Gitarre spielen?',[['Немно́го уме́ю.',1,''],['Я уме́ю игра́ть в гита́ру.',0,'Instrument: игра́ть на + Präpositiv (на гита́ре). Sport: игра́ть в + Akkusativ.'],['Нет, но хочу́ научи́ться.',1,'']]],
 ['За́втра у нас матч. Придёшь?','Morgen haben wir ein Match. Kommst du?',[['Коне́чно, приду́!',1,''],['Да, я пришла́.',0,'Das ist Vergangenheit. Morgen: я приду́.'],['А во ско́лько?',1,'']]]]},
kueche:{dat:['Па́влу','Па́вел','Па́вла'],de:'Pawel',ask:[
 ['Что ну́жно для борща́?','Was braucht man für Borschtsch?','Свёкла, капу́ста, карто́шка, лук и мя́со.','Rote Rüben, Kraut, Erdäpfel, Zwiebeln und Fleisch.'],
 ['Ско́лько вари́ть борщ?','Wie lange kocht man Borschtsch?','Часа́ полтора́, на ма́леньком огне́.','Etwa eineinhalb Stunden, auf kleiner Flamme.'],
 ['Мо́жно попро́бовать?','Darf ich kosten?','Мо́жно, но осторо́жно: он горя́чий!','Ja, aber Vorsicht: Er ist heiß!'],
 ['Како́е ва́ше люби́мое блю́до?','Was ist Ihr Lieblingsgericht?','Пельме́ни со смета́ной!','Pelmeni mit Sauerrahm!']],
 scene:[['Здра́вствуйте! Вы лю́бите гото́вить?','Guten Tag! Kochen Sie gern?',[['Да, я ча́сто гото́влю до́ма.',1,''],['Да, я гото́вый.',0,'Das heißt „Ich bin fertig“ (männlich). Kochen = гото́вить: я гото́влю.'],['Я то́лько учу́сь.',1,'']]],
 ['Что вы обы́чно гото́вите?','Was kochen Sie meistens?',[['Суп и сала́т.',1,''],['Су́пом и сала́том.',0,'гото́вить + Akkusativ: суп и сала́т.'],['На ку́хне.',0,'Er fragt, was du kochst, nicht wo.']]],
 ['Попро́буйте борщ. Со́ли доста́точно?','Kosten Sie den Borschtsch. Ist genug Salz drin?',[['Да, о́чень вку́сно!',1,''],['Нет со́ль.',0,'Nach нет steht der Genitiv: нет со́ли.'],['Мо́жно ещё немно́го.',1,'']]]]},
kleidung:{dat:['Ни́не','Ни́на','Ни́ну'],de:'Nina',ask:[
 ['У вас есть друго́й разме́р?','Haben Sie eine andere Größe?','Да, есть S, M и L.','Ja, es gibt S, M und L.'],
 ['Где мо́жно приме́рить?','Wo kann ich das probieren?','Каби́на вон там.','Die Kabine ist dort drüben.'],
 ['Мне идёт э́тот цвет?','Steht mir diese Farbe?','О́чень! Он вам к лицу́.','Sehr! Sie steht Ihnen gut.'],
 ['Сего́дня есть ски́дки?','Gibt es heute Rabatte?','Да, на носки́ и ша́пки.','Ja, auf Socken und Hauben.']],
 scene:[['Здра́вствуйте! Вам помо́чь?','Guten Tag! Kann ich Ihnen helfen?',[['Да, я ищу́ тёплую ку́ртку.',1,''],['Да, я ищу́ тёплая ку́ртка.',0,'иска́ть + Akkusativ: тёплую ку́ртку.'],['Спаси́бо, я про́сто смотрю́.',1,'']]],
 ['Како́й у вас разме́р?','Welche Größe haben Sie?',[['Сре́дний, М.',1,''],['Мне два́дцать лет.',0,'Das ist dein Alter. Sie fragt nach der Größe.'],['Три́дцать восьмо́й.',1,'']]],
 ['Ну как, ку́ртка подхо́дит?','Und, passt die Jacke?',[['Да, я беру́ её.',1,''],['Да, я беру́ она́.',0,'Akkusativ von она́: её.'],['Нет, она́ мне велика́.',1,'']]]]},
park:{dat:['А́не','А́ня','А́ню'],de:'Anja',du:1,ask:[
 ['Во что ты игра́ешь?','Was spielst du?','В мяч! Хо́чешь со мной?','Ball! Magst du mitspielen?'],
 ['Что ты лю́бишь де́лать в па́рке?','Was machst du gern im Park?','Ката́ться на каче́лях!','Schaukeln!'],
 ['Кто живёт в скворе́чнике?','Wer wohnt im Vogelhaus?','Скворцы́! Они́ прилета́ют весно́й.','Stare! Sie kommen im Frühling.'],
 ['Како́е вре́мя го́да ты лю́бишь?','Welche Jahreszeit magst du?','Зи́му! Мо́жно лепи́ть снеговика́.','Den Winter! Da kann man einen Schneemann bauen.']],
 scene:[['Приве́т! Дава́й дружи́ть!','Hallo! Wollen wir Freunde sein?',[['Дава́й! Меня́ зову́т А́гнес.',1,''],['Дава́й! Я зову́т А́гнес.',0,'Wörtlich „mich nennt man“: меня́ зову́т.'],['Коне́чно! А как тебя́ зову́т?',1,'']]],
 ['Меня́ зову́т А́ня. Хо́чешь на каче́ли?','Ich heiße Anja. Magst du schaukeln?',[['Да, хочу́!',1,''],['Да, хо́чешь!',0,'Von dir selbst sagst du: я хочу́.'],['Дава́й лу́чше на го́рку.',1,'']]],
 ['Мне пора́ домо́й. Ты придёшь за́втра?','Ich muss nach Hause. Kommst du morgen?',[['Да, до за́втра!',1,''],['Да, до вчера́!',0,'Das heißt „bis gestern“ 😄'],['За́втра не могу́. Дава́й в суббо́ту.',1,'']]]]},
fund:{dat:['Серге́ю','Серге́й','Серге́я'],de:'Sergej',ask:[
 ['Вы не находи́ли мой зонт?','Haben Sie meinen Schirm gefunden?','Сейча́с посмо́трим. Како́го он цве́та?','Schauen wir gleich. Welche Farbe hat er?'],
 ['Что лю́ди теря́ют ча́ще всего́?','Was verlieren die Leute am öftesten?','Зонты́ и ключи́.','Schirme und Schlüssel.'],
 ['Ско́лько вы храни́те ве́щи?','Wie lange heben Sie die Sachen auf?','Шесть ме́сяцев.','Sechs Monate.'],
 ['Чья э́то гита́ра?','Wem gehört diese Gitarre?','Никто́ не зна́ет. Она́ здесь уже́ ме́сяц.','Das weiß niemand. Sie ist schon einen Monat hier.']],
 scene:[['Здра́вствуйте! Что вы потеря́ли?','Guten Tag! Was haben Sie verloren?',[['Я потеря́ла су́мку.',1,''],['Я потеря́л су́мку.',0,'Als Frau sagst du: я потеря́ла.'],['Я потеря́ла су́мка.',0,'теря́ть + Akkusativ: су́мку.']]],
 ['Где вы её потеря́ли?','Wo haben Sie sie verloren?',[['В метро́.',1,''],['В авто́бус.',0,'Wo? → Präpositiv: в авто́бусе.'],['Ка́жется, в па́рке.',1,'']]],
 ['Кака́я она́?','Wie sieht sie aus?',[['Ма́ленькая и кра́сная.',1,''],['Ма́ленький и кра́сный.',0,'су́мка ist weiblich: ма́ленькая и кра́сная.'],['Больша́я и чёрная.',1,'']]]]}};
// Moscow: same form as the app's places in welt.js
const a=(x,full,rest)=>[[x,full,''],...rest];
export const MOSKAU={id:'moskau',ru:'Москва́',name:'Moskau',cost:120,lvl:'A2',role:'Stadtführerin auf dem Roten Platz',persona:'Katja, 27, fröhliche Stadtführerin in Moskau. Sie zeigt Gästen den Roten Platz, das GUM und die Metro und fragt gern, was sie schon gesehen haben.',words:[["Москва́", "Moskau"], ["Кремль", "Kreml"], ["пло́щадь", "Platz"], ["собо́р", "Kathedrale"], ["ба́шня", "Turm"], ["звезда́", "Stern"], ["метро́", "U-Bahn"], ["ста́нция", "Station"], ["столи́ца", "Hauptstadt"], ["тури́ст", "Tourist"], ["сувени́р", "Andenken"], ["матрёшка", "Matrjoschka"], ["моро́женое", "Eis"], ["худо́жник", "Maler"], ["музыка́нт", "Musiker"], ["река́", "Fluss"], ["мост", "Brücke"], ["теа́тр", "Theater"], ["музе́й", "Museum"], ["стена́", "Mauer"], ["экску́рсия", "Führung"], ["большо́й", "groß"], ["краси́вый", "schön"], ["гуля́ть", "spazieren"]],items:[["mos/basil", "собо́р", "die Kathedrale"], ["mos/tower", "ба́шня", "der Turm"], ["mos/metro", "метро́", "die U-Bahn"], ["mos/matr", "матрёшка", "die Matrjoschka"], ["mos/ice", "моро́женое", "das Eis"], ["mos/bala", "балала́йка", "die Balalaika"], ["odd/g18-7", "музе́й", "das Museum"]],who:'Ка́тя',scene:[
 ['Здра́вствуйте! Вы пе́рвый раз в Москве́?','Guten Tag! Sind Sie zum ersten Mal in Moskau?',[['Да, пе́рвый раз.',1,''],['Да, я пе́рвая в Москве́.',0,'Das heißt „Ich bin die Erste in Moskau“. Zum ersten Mal = пе́рвый раз.'],['Нет, я уже́ была́ здесь.',1,'']]],
 ['Мы на Кра́сной пло́щади. Вам нра́вится?','Wir sind am Roten Platz. Gefällt es Ihnen?',[['О́чень! Здесь так краси́во!',1,''],['Да, я нра́влюсь пло́щадь.',0,'Die Person steht im Dativ: мне нра́вится пло́щадь.'],['Да, мне нра́вится пло́щадь.',1,'']]],
 ['Э́то собо́р Васи́лия Блаже́нного. Хоти́те войти́?','Das ist die Basilius-Kathedrale. Möchten Sie hineingehen?',[['Да, с удово́льствием!',1,''],['Да, хочу́ войти́ в собо́ре.',0,'Wohin? → в + Akkusativ: в собо́р.'],['А ско́лько сто́ит биле́т?',1,'']]],
 ['А пото́м куда́ пойдём?','Und wohin gehen wir dann?',[['Пото́м в ГУМ, за моро́женым.',1,''],['Пото́м в ГУ́Ме.',0,'Wohin? → в + Akkusativ: в ГУМ.'],['Дава́йте погуля́ем у реки́.',1,'']]],
 ['Тогда́ встре́тимся у метро́ в шесть.','Dann treffen wir uns um sechs bei der U-Bahn.',[['Хорошо́, до встре́чи!',1,''],['Хорошо́, в шесть часа́.',0,'Nach 5 bis 20 steht der Genitiv Plural: шесть часо́в.'],['А мо́жно в семь?',1,'']]]],
st:{line:['Добро́ пожа́ловать в Москву́!','Willkommen in Moskau!'],end:['До свида́ния! Приезжа́йте ещё!','Auf Wiedersehen! Kommen Sie wieder!'],tip:['Где? – в Москве́. Куда́? – в Москву́.','Wo? – in Moskau (Präpositiv). Wohin? – nach Moskau (Akkusativ).'],steps:[
 {l:['На чём пое́дем в центр?','Womit fahren wir ins Zentrum?'],t:['Вы́бери тра́нспорт.','Such ein Verkehrsmittel aus.'],its:[['mos/metro','метро́','m'],['odd/g12-1','авто́бус','b'],['odd/g12-5','трамва́й','t']],q:{
  m:['Мы пое́дем на ','',' в центр.','Wir fahren mit der U-Bahn ins Zentrum.',a('метро́','метро́',[['метре́','метре́','метро́ ändert sich nie: на метро́.'],['метро́м','метро́м','метро́ ändert sich nie: на метро́.']])],
  b:['Мы пое́дем на ','авто́бус',' в центр.','Wir fahren mit dem Bus ins Zentrum.',a('е','авто́бусе',[['–','авто́бус','Womit? → на + Präpositiv: на авто́бусе.'],['ом','авто́бусом','Nach на steht der Präpositiv: на авто́бусе.']])],
  t:['Мы пое́дем на ','трамва́',' в центр.','Wir fahren mit der Straßenbahn ins Zentrum.',a('е','трамва́е',[['й','трамва́й','Womit? → на + Präpositiv: на трамва́е.'],['ем','трамва́ем','Nach на steht der Präpositiv: на трамва́е.']])]}},
 {l:['Кака́я красота́! Сде́лаем фо́то?','Wie schön! Machen wir ein Foto?'],t:['Что ты сфотографи́руешь?','Was fotografierst du?'],foto:1,its:[['mos/basil','собо́р','s'],['mos/tower','ба́шня','b'],['odd/g18-7','музе́й','m']],q:{
  s:['Я сфотографи́ровала ','собо́р','.','Ich habe die Kathedrale fotografiert.',a('–','собо́р',[['а','собо́ра','Keine Person, kein Tier: Akkusativ wie Nominativ, собо́р.'],['у','собо́ру','Das ist Dativ. Hier Akkusativ: собо́р.']])],
  b:['Я сфотографи́ровала ','ба́шн','.','Ich habe den Turm fotografiert.',a('ю','ба́шню',[['я','ба́шня','Weiblich auf -я: im Akkusativ ба́шню.'],['и','ба́шни','Weiblich auf -я: im Akkusativ ба́шню.']])],
  m:['Я сфотографи́ровала ','музе́','.','Ich habe das Museum fotografiert.',a('й','музе́й',[['я','музе́я','Keine Person, kein Tier: Akkusativ wie Nominativ, музе́й.'],['ю','музе́ю','Das ist Dativ. Hier Akkusativ: музе́й.']])]}},
 [{l:['Она́ высо́кая и кра́сная. На ней часы́ и звезда́.','Sie ist hoch und rot. Darauf sind eine Uhr und ein Stern.'],t:['Послу́шай и найди́.','Hör zu und such.'],hid:1,its:[['mos/basil','собо́р','s'],['mos/tower','ба́шня','b'],['odd/g18-7','музе́й','m']],ok:'b',no:'Hoch, rot, mit Uhr und Stern …',q:['Э́то ','Спа́сск',' ба́шня.','Das ist der Erlöserturm.',a('ая','Спа́сская',[['ий','Спа́сский','ба́шня ist weiblich: Спа́сская ба́шня.'],['ое','Спа́сское','ба́шня ist weiblich: Спа́сская ба́шня.']])]},
  {l:['Оно́ холо́дное и сла́дкое. В ГУ́Ме его́ едя́т да́же зимо́й.','Es ist kalt und süß. Im GUM isst man es sogar im Winter.'],t:['Послу́шай и найди́.','Hör zu und such.'],hid:1,its:[['odd/g2-1','чай','c'],['mos/ice','моро́женое','i'],['odd/g3-6','торт','t']],ok:'i',no:'Kalt und süß …',q:['Я ем ','вку́сн',' моро́женое.','Ich esse ein gutes Eis.',a('ое','вку́сное',[['ый','вку́сный','моро́женое ist sächlich: вку́сное.'],['ая','вку́сная','моро́женое ist sächlich: вку́сное.']])]}],
 [{l:['Сувени́ры! Ско́лько матрёшек?','Andenken! Wie viele Matrjoschkas?'],t:['В спи́ске: матрёшки – 2','Auf dem Zettel: Matrjoschkas – 2'],put:['mos/matr','матрёшка'],n:2,f:1,q:['Да́йте, пожа́луйста, две ','матрёшк','.','Geben Sie mir bitte zwei Matrjoschkas.',a('и','матрёшки',[['а','матрёшка','Nach 2, 3, 4 steht der Genitiv Singular: две матрёшки.'],['у','матрёшку','Nach 2, 3, 4 steht der Genitiv Singular: две матрёшки.']])]},
  {l:['Сувени́ры! Ско́лько матрёшек?','Andenken! Wie viele Matrjoschkas?'],t:['В спи́ске: матрёшки – 5','Auf dem Zettel: Matrjoschkas – 5'],put:['mos/matr','матрёшка'],n:5,f:1,q:['Да́йте, пожа́луйста, пять ','матрёш','.','Geben Sie mir bitte fünf Matrjoschkas.',a('ек','матрёшек',[['ки','матрёшки','Ab 5 steht der Genitiv Plural: пять матрёшек.'],['ка','матрёшка','Ab 5 steht der Genitiv Plural: пять матрёшек.']])]}],
 {l:['Вот и всё! Где вы сего́дня бы́ли?','Das war es schon! Wo waren Sie heute?'],q:['Сего́дня я была́ в ','Москв','.','Heute war ich in Moskau.',a('е́','Москве́',[['у́','Москву́','Wo? → в + Präpositiv: в Москве́. (в Москву́ = wohin?)'],['а́','Москва́','Wo? → в + Präpositiv: в Москве́.']])]}]}};
// other figures: the first tap names them, then they talk
const KAT=[['Мяу! Погла́дь меня́!','Miau! Streichle mich!'],['Мур-мур-мур …','Schnurr …']],HUND=[['Гав-гав! Поигра́й со мной!','Wau! Spiel mit mir!']],VOGEL=[['Гу-у, гу-у! Есть кро́шки?','Gurr! Gibt es Brösel?']];
export const SAY={zimmer:{cat:KAT,bear:[['Обними́ меня́!','Umarme mich!']]},cafe:{cat:[['Мяу! А мне молока́?','Miau! Und für mich Milch?'],KAT[1]]},markt:{dog:HUND,bird1:VOGEL},
 kueche:{cat:[['Мяу! Да́йте мя́са!','Miau! Gib mir Fleisch!'],KAT[1]]},pc:{cat:KAT},taxi:{cat:KAT},spb:{cat:KAT,b1:VOGEL,b2:[['Где моя́ ры́ба?','Wo ist mein Fisch?']]},datscha:{cat:KAT,bird1:[['Чик-чири́к!','Tschilp!']]},bahnhof:{dog:HUND,b1:VOGEL},
 zoo:{ele:[['Ту-ту! Где мои́ бана́ны?','Töröö! Wo sind meine Bananen?']],gir:[['Мне све́рху всё ви́дно!','Von oben sehe ich alles!']],lion:[['Р-р-р! Я царь звере́й!','Roar! Ich bin der König der Tiere!']],tiger:[['Р-р-р! Я хочу́ спать.','Roar! Ich will schlafen.']],bear:[['Я люблю́ мёд!','Ich liebe Honig!']],wolf:[['У-у-у! Где луна́?','Auuu! Wo ist der Mond?']],ape:[['У-у, а-а! Дай бана́н!','Uh-ah! Gib mir eine Banane!']],pen:[['Мне не хо́лодно!','Mir ist nicht kalt!']],duck:[['Кря-кря! Пла́вать – здо́рово!','Quak! Schwimmen ist toll!']]},
 stadion:{fan0:[['Го-о-ол!','Tooor!'],['Впере́д, на́ши!','Vorwärts, unsere!']]},park:{ducks:[['Кря-кря! Есть хлеб?','Quak! Gibt es Brot?']],sq:[['Где мой оре́х?','Wo ist meine Nuss?']],hed:[['Фыр-фыр! Не тро́гай меня́!','Fauch! Fass mich nicht an!']]},
 uni:{owl:[['Ух-ух! Учи́сь хорошо́!','Uhu! Lern brav!']]},arzt:{skel:[['Не бо́йся, я до́брый!','Keine Angst, ich bin lieb!']],bear:[['Я уже́ здоро́в!','Ich bin schon gesund!']]},apotheke:{duck:[['Кря! Мой ру́ки!','Quak! Wasch dir die Hände!']]},
 party:{oma:[['Ку́шай торт, дорога́я!','Iss Torte, meine Liebe!'],['Ди́ма уже́ тако́й большо́й!','Dima ist schon so groß!']],opa:[['За здоро́вье Ди́мы!','Auf Dimas Gesundheit!'],['В мои́ го́ды мы танцева́ли!','In meiner Jugend haben wir getanzt!']],mama:[['Хо́чешь ещё со́ка?','Magst du noch Saft?'],['Спаси́бо, что ты пришла́!','Danke, dass du gekommen bist!']],bro:[['Когда́ бу́дет торт?','Wann gibt es Torte?'],['Дава́й игра́ть!','Komm, spielen wir!']],bear:[['С днём рожде́ния!','Alles Gute zum Geburtstag!']]},
 moskau:{maler:[['Я рису́ю собо́р.','Ich male die Kathedrale.'],['Хоти́те портре́т?','Möchten Sie ein Porträt?']],gast:[['Улы́бочку!','Bitte lächeln!'],['Мы прие́хали из Каза́ни.','Wir kommen aus Kasan.']],musik:[['«Кали́нка, кали́нка моя́ …»','„Kalinka, Kalinka maja …“'],['Вам нра́вится?','Gefällt es Ihnen?']],b1:VOGEL,verk:[['Матрёшки! Ша́пки! Самова́ры!','Matrjoschkas! Mützen! Samoware!'],['Э́то ру́чная рабо́та!','Das ist Handarbeit!']]}};
