// the window over the room: bookshelf, online shop, shop for the hen, roulette, word game, chat, news – taken over from the app by gen2.py
import {W,save,coin,toast,safe,isOpen,dayN,app} from './state.js';import {P} from './welt.js';import {REAL,now,step as onward,inbox,facts} from './story.js';
const $=s=>document.querySelector(s),dlg=$('#win'),wEl=$('#wb'),rvc=wEl,rv=dlg,WS=()=>W,wCoins=coin,curTab='welt';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),S=app?.S||{saved:[],known:[],cnt:{}},cnt=k=>S.cnt[k]||0,KBM='own',shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
let api,wView=null,rvText=null,wTimer=0,hsMsg='';const scrollTo=()=>dlg.scrollTop=0,COIN='<img class="coin" src="../img/ui/coin.webp" alt="Münzen">';
const DE=t=>`<small class="de" lang="de"${api.de()?'':' hidden'}>${esc(t)}</small>`,R=(ru,de)=>`<span lang="ru">${ru}</span>${de?`<small class="de" lang="de"${api.de()?'':' hidden'}>${de}</small>`:''}`,ic=n=>({back:'‹ ',search:'🔍'})[n],say=(t,r)=>api.speak(t,r),pRu=p=>p.ru||p.name;
const wP=id=>id==='pc'?{...P.pc,shop:SHOP}:P[id],talk=()=>{};
// words learned in the word game open places for free, as in the app
const wCnt=id=>W.w[id]?.length||0,PL=()=>Object.values(P),wKnown=()=>PL().reduce((n,p)=>n+wCnt(p.id),0),wNeed=p=>Math.round(p.cost*2/3);
export const counts=id=>P[id]?.words?[wCnt(id),P[id].words.length]:null;
export const next=()=>PL().filter(p=>isOpen(p.id)&&p.id!=='pc').sort((a,b)=>wCnt(a.id)-wCnt(b.id))[0].id;
const ava=id=>id==='moskau'?'<span class="wava"><b>К</b></span>':`<span class="wava"><img src="../img/${P[id].pic}.webp" alt=""></span>`;
let AU=false; // logged in? the chat runs over the account
const kiPost=(b,o)=>app.ki({...b,persona:`${b.persona} ${facts(wView.id)}`},o);
const kiField=(r,k)=>app?app.kiField(r,k):'';
const SHOP={"cats":[["Оде́жда","Kleidung"],["О́бувь","Schuhe"],["Дом","Haushalt"],["Электро́ника","Elektronik"],["Красота́","Kosmetik"],["Де́тям","Für Kinder"]],"items":[{"id":"shapka","n":"Ша́пка тёплая вя́заная","de":"warme Strickmütze","cat":"Одежда","price":790,"r":4.8,"icon":"🧶","colors":["чёрный","се́рый","кра́сный"],"sizes":["S","M","L"],"imgs":{"чёрный":"../img/ya/shapka-black.webp","се́рый":"../img/ya/shapka-grey.webp","кра́сный":"../img/ya/shapka-red.webp"}},{"id":"sharf","n":"Шарф шерстяно́й","de":"Wollschal","cat":"Одежда","price":990,"r":4.7,"icon":"🧣","colors":["се́рый","си́ний"],"sizes":[],"imgs":{"се́рый":"../img/ya/sharf-grey.webp","си́ний":"../img/ya/sharf-blue.webp"}},{"id":"kurtka","n":"Ку́ртка зи́мняя","de":"Winterjacke","cat":"Одежда","price":5990,"r":4.6,"icon":"🧥","colors":["чёрный","зелёный"],"sizes":["S","M","L","XL"],"imgs":{"чёрный":"../img/ya/kurtka-black.webp","зелёный":"../img/ya/kurtka-green.webp"}},{"id":"krossovki","n":"Кроссо́вки для бе́га","de":"Laufschuhe","cat":"Обувь","price":3490,"r":4.5,"icon":"👟","colors":["бе́лый","чёрный"],"sizes":["38","39","40","41"],"imgs":{"бе́лый":"../img/ya/krossovki-white.webp","чёрный":"../img/ya/krossovki-black.webp"}},{"id":"valenki","n":"Ва́ленки","de":"Filzstiefel","cat":"Обувь","price":2490,"r":4.9,"icon":"🥾","colors":["се́рый"],"sizes":["37","38","39","40"],"imgs":{"се́рый":"../img/ya/valenki.webp"}},{"id":"kruzhka","n":"Кру́жка керами́ческая","de":"Keramiktasse","cat":"Дом","price":350,"r":4.8,"icon":"☕","colors":["бе́лый","кра́сный","си́ний"],"sizes":[],"imgs":{"бе́лый":"../img/ya/kruzhka-white.webp","кра́сный":"../img/ya/kruzhka-red.webp","си́ний":"../img/ya/kruzhka-blue.webp"}},{"id":"pled","n":"Плед мя́гкий","de":"weiche Decke","cat":"Дом","price":1290,"r":4.7,"icon":"🛋️","colors":["бе́жевый","се́рый"],"sizes":[],"imgs":{"бе́жевый":"../img/ya/pled-beige.webp","се́рый":"../img/ya/pled-grey.webp"}},{"id":"naushniki","n":"Нау́шники беспроводны́е","de":"kabellose Kopfhörer","cat":"Электроника","price":2990,"r":4.6,"icon":"🎧","colors":["бе́лый","чёрный","си́ний"],"sizes":[],"imgs":{"бе́лый":"../img/ya/naushniki-white.webp","чёрный":"../img/ya/naushniki-black.webp","си́ний":"../img/ya/naushniki-blue.webp"}},{"id":"zaryadka","n":"Заря́дка для телефо́на","de":"Handy-Ladegerät","cat":"Электроника","price":690,"r":4.4,"icon":"🔌","colors":["бе́лый"],"sizes":[],"imgs":{"бе́лый":"../img/ya/zaryadka.webp"}},{"id":"krem","n":"Крем для рук","de":"Handcreme","cat":"Красота","price":290,"r":4.8,"icon":"🧴","colors":[],"sizes":[]},{"id":"shampun","n":"Шампу́нь","de":"Shampoo","cat":"Красота","price":450,"r":4.5,"icon":"🧴","colors":[],"sizes":[]},{"id":"medved","n":"Мя́гкая игру́шка «Медве́дь»","de":"Kuscheltier Bär","cat":"Детям","price":890,"r":4.9,"icon":"🧸","colors":["кори́чневый","бе́лый"],"sizes":[],"imgs":{"кори́чневый":"../img/ya/medved.webp","бе́лый":"../img/ya/medved-white.webp"}}],"pvz":["ул. Ле́нина, 5","Не́вский проспе́кт, 28","ул. Пу́шкина, 10"],"missions":[{"ru":"Тебе́ нужна́ тёплая ша́пка на зи́му: чёрная, разме́р M. Доста́вка в пункт вы́дачи на ул. Ле́нина, опла́та при получе́нии.","de":"Du brauchst für den Winter eine warme Mütze: schwarz, Größe M. Lieferung an den Abholpunkt in der ул. Ленина, Bezahlung bei Abholung.","item":"shapka","color":"чёрный","size":"M","qty":1,"deliv":"pvz","pvz":0,"pay":"cash"},{"ru":"Закажи́ две бе́лые кру́жки для ку́хни. Доста́вка курье́ром, опла́та ка́ртой онла́йн.","de":"Bestell zwei weiße Tassen für die Küche. Lieferung mit dem Kurier, online mit Karte bezahlen.","item":"kruzhka","color":"бе́лый","size":"","qty":2,"deliv":"kur","pvz":-1,"pay":"card"},{"ru":"Купи́ своему́ па́рню си́ние беспроводны́е нау́шники. Пункт вы́дачи на Не́вском проспе́кте, опла́та ка́ртой онла́йн.","de":"Kauf deinem Freund blaue kabellose Kopfhörer. Abholpunkt am Невский проспект, online mit Karte bezahlen.","item":"naushniki","color":"си́ний","size":"","qty":1,"deliv":"pvz","pvz":1,"pay":"card"},{"ru":"Для да́чи нужны́ ва́ленки 39-го разме́ра. Доста́вка курье́ром, опла́та при получе́нии.","de":"Für die Datscha brauchst du Filzstiefel in Größe 39. Lieferung mit dem Kurier, Bezahlung bei Erhalt.","item":"valenki","color":"се́рый","size":"39","qty":1,"deliv":"kur","pvz":-1,"pay":"cash"},{"ru":"Подари́ ребёнку кори́чневого плю́шевого медве́дя, а ма́ме – крем для рук. Пункт вы́дачи на ул. Пу́шкина, опла́та ка́ртой онла́йн.","de":"Schenk einem Kind einen braunen Kuscheltier-Bären und dazu eine Handcreme für die Mama. Abholpunkt ул. Пушкина, online mit Karte bezahlen.","item":"medved","color":"кори́чневый","size":"","qty":1,"extra":"krem","deliv":"pvz","pvz":2,"pay":"card"}]},TX=[{"id":"t50","lvl":"A0","title":"Ма́ленькие расска́зы","by":"Лев Толсто́й","s":[["Я веду́ Та́ню за ру́ку.","Ich führe Tanja an der Hand."],["Она́ ещё мала́, и но́ги Та́ни малы́.","Sie ist noch klein, und Tanjas Füße sind klein."],["Сел дед пить чай.","Der Großvater setzte sich hin, um Tee zu trinken."],["«Дед! И мне ча́ю дай».","„Opa! Gib mir auch Tee.“"],["«Вот тебе́, внук, чай. Пей, на себя́ не лей».","„Hier hast du Tee, Enkel. Trink, aber schütt ihn nicht auf dich.“"],["Де́ду ску́чно бы́ло до́ма.","Dem Großvater war zu Hause langweilig."],["Пришла́ вну́чка, спе́ла пе́сню.","Die Enkelin kam und sang ein Lied."],["Была́ у до́ма лу́жа.","Beim Haus war eine Pfütze."],["На лу́жу се́ли гу́си.","Auf die Pfütze setzten sich Gänse."],["Гу́си бы́ли се́ры.","Die Gänse waren grau."],["Была́ зима́, но бы́ло тепло́.","Es war Winter, aber es war warm."],["Бы́ло мно́го сне́гу.","Es lag viel Schnee."],["Де́ти бы́ли на пруду́.","Die Kinder waren am Teich."],["Взя́ли сне́гу, кла́ли ку́клу.","Sie nahmen Schnee und bauten eine Puppe (einen Schneemann)."],["Ру́ки зя́бли.","Die Hände froren."],["Зато́ ку́кла вы́шла сла́вно.","Dafür wurde die Puppe schön."],["Во рту ку́клы была́ тру́бка.","Im Mund der Puppe war eine Pfeife."],["Глаза́ ку́клы бы́ли у́гли.","Die Augen der Puppe waren Kohlen."]],"w":{}},{"id":"t51","lvl":"A1","title":"У́мная га́лка","by":"Лев Толсто́й","s":[["Хоте́ла га́лка пить.","Eine Dohle wollte trinken."],["На дворе́ стоя́л кувши́н с водо́й, а в кувши́не была́ вода́ то́лько на дне.","Im Hof stand ein Krug mit Wasser, aber im Krug war Wasser nur am Boden."],["Га́лке нельзя́ бы́ло доста́ть.","Die Dohle kam nicht heran."],["Она́ ста́ла кида́ть в кувши́н ка́мушки и сто́лько накла́ла, что вода́ ста́ла вы́ше и мо́жно бы́ло пить.","Sie begann, Steinchen in den Krug zu werfen, und legte so viele hinein, dass das Wasser stieg und sie trinken konnte."]],"w":{}},{"id":"t52","lvl":"A2","title":"Мураве́й и голу́бка","by":"Лев Толсто́й","s":[["Мураве́й спусти́лся к ручью́: захоте́л напи́ться.","Eine Ameise ging zum Bach hinunter: Sie wollte trinken."],["Волна́ захлестну́ла его́ и чуть не потопи́ла.","Eine Welle überspülte sie und ertränkte sie fast."],["Голу́бка несла́ ве́тку; она́ уви́дела — мураве́й то́нет, и бро́сила ему́ ве́тку в руче́й.","Eine Taube trug einen Zweig; sie sah, dass die Ameise ertrinkt, und warf ihr den Zweig in den Bach."],["Мураве́й сел на ве́тку и спа́сся.","Die Ameise setzte sich auf den Zweig und rettete sich."],["Пото́м охо́тник расста́вил сеть на голу́бку и хоте́л захло́пнуть.","Später stellte ein Jäger ein Netz für die Taube auf und wollte es zuschlagen."],["Мураве́й подпо́лз к охо́тнику и укуси́л его́ за но́гу; охо́тник о́хнул и урони́л сеть.","Die Ameise kroch zum Jäger und biss ihn ins Bein; der Jäger stöhnte auf und ließ das Netz fallen."],["Голу́бка вспорхну́ла и улете́ла.","Die Taube flatterte auf und flog davon."]],"w":{}},{"id":"t53","lvl":"A2","title":"Ко́сточка","by":"Лев Толсто́й","s":[["Купи́ла мать слив и хоте́ла их дать де́тям по́сле обе́да.","Die Mutter kaufte Pflaumen und wollte sie den Kindern nach dem Mittagessen geben."],["Они́ лежа́ли на таре́лке.","Sie lagen auf einem Teller."],["Ва́ня никогда́ не ел слив и всё ню́хал их.","Wanja hatte noch nie Pflaumen gegessen und roch immer wieder an ihnen."],["И о́чень они́ ему́ нра́вились.","Und sie gefielen ihm sehr."],["О́чень хоте́лось съесть.","Er wollte sie so gern essen."],["Он всё ходи́л ми́мо слив.","Er ging immer wieder an den Pflaumen vorbei."],["Когда́ никого́ не бы́ло в го́рнице, он не удержа́лся, схвати́л одну́ сли́ву и съел.","Als niemand in der Stube war, hielt er es nicht aus, schnappte sich eine Pflaume und aß sie."],["Пе́ред обе́дом мать сочла́ сли́вы и ви́дит, одно́й нет.","Vor dem Mittagessen zählte die Mutter die Pflaumen und sieht: Eine fehlt."],["Она́ сказа́ла отцу́.","Sie sagte es dem Vater."],["За обе́дом оте́ц и говори́т: «А что, де́ти, не съел ли кто-нибудь одну́ сли́ву?»","Beim Essen sagt der Vater: „Nun, Kinder, hat nicht jemand eine Pflaume gegessen?“"],["Все сказа́ли: «Нет».","Alle sagten: „Nein.“"],["Ва́ня покрасне́л, как рак, и сказа́л то́же: «Нет, я не ел».","Wanja wurde rot wie ein Krebs und sagte auch: „Nein, ich hab nicht gegessen.“"],["Тогда́ оте́ц сказа́л: «Что съел кто-нибудь из вас, э́то нехорошо́; но не в том беда́.","Da sagte der Vater: „Dass einer von euch sie gegessen hat, ist nicht schön; aber das ist nicht das Schlimme."],["Беда́ в том, что в сли́вах есть ко́сточки, и е́сли кто не уме́ет их есть и прогло́тит ко́сточку, то че́рез день умрёт.","Das Schlimme ist, dass in Pflaumen Kerne sind, und wenn jemand sie nicht zu essen weiß und einen Kern verschluckt, dann stirbt er nach einem Tag."],["Я э́того бою́сь».","Davor habe ich Angst.“"],["Ва́ня побледне́л и сказа́л: «Нет, я ко́сточку бро́сил за око́шко».","Wanja wurde blass und sagte: „Nein, den Kern hab ich aus dem Fenster geworfen.“"],["И все засмея́лись, а Ва́ня запла́кал.","Und alle lachten, und Wanja fing an zu weinen."]],"w":{}},{"id":"t54","lvl":"A2","title":"Ста́рый дед и вну́чек","by":"Лев Толсто́й","s":[["Стал дед о́чень стар.","Der Großvater wurde sehr alt."],["Но́ги у него́ не ходи́ли, глаза́ не ви́дели, у́ши не слы́шали, зубо́в не бы́ло.","Seine Beine gingen nicht mehr, die Augen sahen nicht, die Ohren hörten nicht, Zähne hatte er keine."],["И когда́ он ел, у него́ текло́ наза́д и́зо рта.","Und wenn er aß, lief ihm das Essen wieder aus dem Mund."],["Сын и неве́стка переста́ли его́ за стол сажа́ть, а дава́ли ему́ обе́дать за пе́чкой.","Sohn und Schwiegertochter setzten ihn nicht mehr an den Tisch, sondern gaben ihm sein Essen hinter dem Ofen."],["Снесли́ ему́ раз обе́дать в ча́шке.","Einmal brachten sie ihm das Essen in einer Schale."],["Он хоте́л её подви́нуть, да урони́л и разби́л.","Er wollte sie zu sich ziehen, ließ sie aber fallen und zerbrach sie."],["Неве́стка ста́ла брани́ть старика́ за то, что он им всё в до́ме по́ртит и ча́шки бьёт, и сказа́ла, что тепе́рь она́ ему́ бу́дет дава́ть обе́дать в лоха́нке.","Die Schwiegertochter schimpfte mit dem Alten, dass er ihnen alles im Haus kaputt macht und Schalen zerschlägt, und sagte, dass sie ihm jetzt sein Essen in einem Holztrog geben werde."],["Стари́к то́лько вздохну́л и ничего́ не сказа́л.","Der Alte seufzte nur und sagte nichts."],["Сидя́т раз муж с жено́й до́ма и смо́трят — сыни́шка их на полу́ доще́чками игра́ет — что-то сла́живает.","Einmal sitzen Mann und Frau zu Hause und sehen: Ihr Söhnchen spielt auf dem Boden mit Brettchen und baut etwas zusammen."],["Оте́ц и спроси́л: «Что ты э́то де́лаешь, Ми́ша?»","Der Vater fragte: „Was machst du da, Mischa?“"],["А Ми́ша и говори́т: «Э́то я, ба́тюшка, лоха́нку де́лаю.","Und Mischa sagt: „Ich mache einen Trog, Väterchen."],["Когда́ вы с ма́тушкой стары́ бу́дете, что́бы вас из э́той лоха́нки корми́ть».","Damit ich euch, wenn du und Mütterchen alt seid, aus diesem Trog füttere.“"],["Муж с жено́й погляде́ли друг на дру́га и запла́кали.","Mann und Frau sahen einander an und fingen an zu weinen."],["Им ста́ло сты́дно за то, что они́ так обижа́ли старика́; и ста́ли с тех пор сажа́ть его́ за стол и уха́живать за ним.","Sie schämten sich, dass sie den Alten so gekränkt hatten; und von da an setzten sie ihn an den Tisch und kümmerten sich um ihn."]],"w":{}},{"id":"t55","lvl":"B1","title":"Лев и соба́чка","by":"Лев Толсто́й","s":[["В Ло́ндоне пока́зывали ди́ких звере́й и за смотре́нье бра́ли деньга́ми и́ли соба́ками и ко́шками на корм ди́ким зверя́м.","In London zeigte man wilde Tiere, und fürs Anschauen nahm man Geld oder Hunde und Katzen als Futter für die wilden Tiere."],["Одному́ челове́ку захоте́лось погляде́ть звере́й: он ухвати́л на у́лице собачо́нку и принёс её в звери́нец.","Ein Mann wollte die Tiere sehen: Er schnappte sich auf der Straße ein Hündchen und brachte es in die Menagerie."],["Его́ пусти́ли смотре́ть, а собачо́нку взя́ли и бро́сили в кле́тку ко льву на съеде́нье.","Man ließ ihn zuschauen, und das Hündchen nahm man und warf es dem Löwen in den Käfig zum Fressen."],["Соба́чка поджа́ла хвост и прижа́лась в у́гол кле́тки.","Das Hündchen zog den Schwanz ein und drückte sich in die Ecke des Käfigs."],["Лев подошёл к ней и поню́хал её.","Der Löwe ging zu ihm und beschnupperte es."],["Соба́чка легла́ на спи́ну, подняла́ ла́пки и ста́ла маха́ть хво́стиком.","Das Hündchen legte sich auf den Rücken, hob die Pfötchen und begann, mit dem Schwänzchen zu wedeln."],["Лев тро́нул её ла́пой и переверну́л.","Der Löwe berührte es mit der Pfote und drehte es um."],["Соба́чка вскочи́ла и ста́ла пе́ред львом на за́дние ла́пки.","Das Hündchen sprang auf und stellte sich vor dem Löwen auf die Hinterpfoten."],["Лев смотре́л на соба́чку, повора́чивал го́лову со стороны́ на сто́рону и не тро́гал её.","Der Löwe sah das Hündchen an, drehte den Kopf von einer Seite zur anderen und tat ihm nichts."],["Когда́ хозя́ин бро́сил льву мя́са, лев оторва́л кусо́к и оста́вил соба́чке.","Als der Besitzer dem Löwen Fleisch hinwarf, riss der Löwe ein Stück ab und ließ es dem Hündchen."],["Ве́чером, когда́ лев лёг спать, соба́чка легла́ по́дле него́ и положи́ла свою́ го́лову ему́ на ла́пу.","Am Abend, als der Löwe sich schlafen legte, legte sich das Hündchen neben ihn und legte seinen Kopf auf seine Pfote."],["С тех пор соба́чка жила́ в одно́й кле́тке со львом, лев не тро́гал её, ел корм, спал с ней вме́сте, а иногда́ игра́л с ней.","Von da an lebte das Hündchen mit dem Löwen in einem Käfig; der Löwe tat ihm nichts, fraß sein Futter, schlief mit ihm zusammen und spielte manchmal mit ihm."],["Хозя́ин хоте́л отда́ть, но как то́лько ста́ли звать соба́чку, что́бы взять её из кле́тки, лев ощети́нился и зарыча́л.","Der Besitzer wollte es zurückgeben, doch sobald man das Hündchen rief, um es aus dem Käfig zu holen, sträubte der Löwe die Mähne und knurrte."],["Так прожи́ли лев и соба́чка це́лый год в одно́й кле́тке.","So lebten der Löwe und das Hündchen ein ganzes Jahr in einem Käfig."],["Че́рез год соба́чка заболе́ла и издо́хла.","Nach einem Jahr wurde das Hündchen krank und starb."],["Лев переста́л есть, а всё ню́хал, лиза́л соба́чку и тро́гал её ла́пой.","Der Löwe hörte auf zu fressen und beschnupperte und leckte das Hündchen und berührte es mit der Pfote."],["Когда́ он по́нял, что она́ умерла́, он вдруг вспры́гнул, ощети́нился, стал хлеста́ть себя́ хвосто́м по бока́м, бро́сился на сте́ну кле́тки и стал грызть засо́вы и пол.","Als er verstand, dass es tot war, sprang er plötzlich auf, sträubte die Mähne, peitschte sich mit dem Schwanz die Seiten, warf sich gegen die Käfigwand und begann, an den Riegeln und am Boden zu nagen."],["Це́лый день он би́лся, мета́лся в кле́тке и реве́л, пото́м лёг по́дле мёртвой соба́чки и зати́х.","Den ganzen Tag tobte er, warf sich im Käfig hin und her und brüllte, dann legte er sich neben das tote Hündchen und wurde still."],["Хозя́ин хоте́л унести́ мёртвую соба́чку, но лев никого́ не подпуска́л к ней.","Der Besitzer wollte das tote Hündchen wegbringen, doch der Löwe ließ niemanden an es heran."],["Хозя́ин ду́мал, что лев забу́дет своё го́ре, е́сли ему́ дать другу́ю соба́чку, и пусти́л к нему́ в кле́тку живу́ю соба́чку; но лев то́тчас разорва́л её на куски́.","Der Besitzer dachte, der Löwe würde seinen Kummer vergessen, wenn man ihm ein anderes Hündchen gibt, und ließ ein lebendes Hündchen zu ihm in den Käfig; doch der Löwe riss es sofort in Stücke."],["Пото́м он о́бнял свои́ми ла́пами мёртвую соба́чку и так лежа́л пять дней.","Dann umarmte er mit seinen Pfoten das tote Hündchen und lag so fünf Tage lang."],["На шесто́й день лев у́мер.","Am sechsten Tag starb der Löwe."]],"w":{}},{"id":"t65","lvl":"A2","title":"Встре́ча","by":"Дании́л Хармс","s":[["Вот одна́жды оди́н челове́к пошёл на слу́жбу, да по доро́ге встре́тил друго́го челове́ка, кото́рый, купи́в по́льский бато́н, направля́лся к себе́ восвоя́си.","Eines Tages ging ein Mensch zur Arbeit und traf unterwegs einen anderen Menschen, der sich, nachdem er ein polnisches Weißbrot gekauft hatte, auf den Heimweg machte."],["Вот, со́бственно, и всё.","Das ist eigentlich schon alles."]],"w":{}},{"id":"t66","lvl":"B1","title":"Ры́жий челове́к","by":"Дании́л Хармс","s":[["Был оди́н ры́жий челове́к, у кото́рого не бы́ло глаз и уше́й.","Es war einmal ein rothaariger Mensch, der keine Augen und keine Ohren hatte."],["У него́ не бы́ло и воло́с, так что ры́жим его́ называ́ли усло́вно.","Haare hatte er auch keine, sodass man ihn nur so rothaarig nannte."],["Говори́ть он не мог, так как у него́ не бы́ло рта.","Sprechen konnte er nicht, denn er hatte keinen Mund."],["Но́са то́же у него́ не бы́ло.","Eine Nase hatte er auch nicht."],["У него́ не бы́ло да́же рук и ног.","Er hatte nicht einmal Arme und Beine."],["И живота́ у него́ не бы́ло, и спины́ у него́ не бы́ло, и хребта́ у него́ не бы́ло, и никаки́х вну́тренностей у него́ не бы́ло.","Und einen Bauch hatte er nicht, und einen Rücken hatte er nicht, und eine Wirbelsäule hatte er nicht, und keinerlei Eingeweide hatte er."],["Ничего́ не бы́ло!","Nichts hatte er!"],["Так что непоня́тно, о ком идёт речь.","Es ist also unklar, von wem die Rede ist."],["Уж лу́чше мы о нём не бу́дем бо́льше говори́ть.","Reden wir lieber nicht mehr über ihn."]],"w":{}},{"id":"t67","lvl":"B1","title":"Выва́ливающиеся стару́хи","by":"Дании́л Хармс","s":[["Одна́ стару́ха от чрезме́рного любопы́тства вы́валилась из о́кна, упа́ла и разби́лась.","Eine alte Frau fiel aus übermäßiger Neugier aus dem Fenster, stürzte hinunter und zerschellte."],["Из о́кна вы́сунулась друга́я стару́ха и ста́ла смотре́ть вниз на разби́вшуюся, но от чрезме́рного любопы́тства то́же вы́валилась из о́кна, упа́ла и разби́лась.","Aus dem Fenster beugte sich eine andere alte Frau und schaute hinunter auf die Zerschellte, aber aus übermäßiger Neugier fiel auch sie aus dem Fenster, stürzte hinunter und zerschellte."],["Пото́м из о́кна вы́валилась тре́тья стару́ха, пото́м четвёртая, пото́м пя́тая.","Dann fiel die dritte alte Frau aus dem Fenster, dann die vierte, dann die fünfte."],["Когда́ вы́валилась шеста́я стару́ха, мне надое́ло смотре́ть на них, и я пошёл на Мальце́вский ры́нок, где, говоря́т, одному́ слепо́му подари́ли вя́заную шаль.","Als die sechste alte Frau hinausfiel, hatte ich keine Lust mehr, ihnen zuzuschauen, und ging auf den Malzew-Markt, wo man, wie es heißt, einem Blinden einen gestrickten Schal geschenkt hat."]],"w":{}}];
const ruPl=(n,a,b,c)=>{const m=n%100,k=n%10;return m>10&&m<20?c:k===1?a:k>1&&k<5?b:c};
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
const nk=s=>s.toLowerCase().replace(/ё/g,'е').replace(/\u0301/g,'');
export const HS=[ // id, picture, Russian, German, price, slot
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
 // Russisch, Österreichisch und einfach gemütlich (../img/hs from kurica-dinge.jpg, tools/cut_dinge.py); only in the room (RDEC), the map has no free spots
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
const HSD=['balalayka','bliny','lozhka','pryanik','sacher','schnitzel','glocke','ski','girlyanda','gitara','proigryvatel','myach']; // one sheet ../img/hs/dinge.webp, 4 × 3 (tools/cut_dinge.py)
for(const h of HS){const k=HSD.indexOf(h[0]);h[1]=k<0?`<img src="../img/hs/${h[0]}.webp" alt="">`:`<span class="hsp" style="background-position:${k%4/3*100}% ${(k/4|0)/2*100}%"></span>`}
const hsI=id=>HS.find(h=>h[0]===id),hsW=()=>WS().wear||={};
const HROWS=['','ushanka','shlyapa','kokoshnik','korona','alpenhut','kepka']; // rows of ../img/hen.webp, same order as hats in tools/cut.py
function hen(w=hsW()){ // one picture per outfit, all in ../img/hen.webp (rows: hats, columns: glasses × neck × boots – tools/cut.py)
 const row=HROWS.indexOf(w.head||''),col=(w.eyes?6:0)+({sharf:2,dirndl:4}[w.neck]||0)+(w.feet?1:0);
 return `<span class="hen" role="img" aria-label="Henne"><i class="hsvg" style="background-position:${col/11*100}% ${Math.max(0,row)/(HROWS.length-1)*100}%"></i></span>`;
}
const K4='Wohin? на/в + Akkusativ',K6='Wo? на/в + Präpositiv';
export const TIDY=[
 {img:'odd/g10-3',at:[59,34.5,7],to:'shelf',ru:'кни́га',lab:['по́лка','Regal'],say:['Кни́га на полу́!','Das Buch liegt am Boden!'],t:['Поста́вь её на по́лку.','Stell es ins Regal.'],qs:[['Я поста́вила кни́гу на ','по́лк','.','Ich habe das Buch ins Regal gestellt.',[['у','по́лку',''],['е','по́лке',`${K4}: на по́лку. по́лке sagt, wo etwas steht.`],['а','по́лка',`${K4}: на по́лку. по́лка ist die Grundform.`]]],['Тепе́рь кни́га стои́т на ','по́лк','.','Jetzt steht das Buch im Regal.',[['е','по́лке',''],['у','по́лку',`${K6}: на по́лке. по́лку sagt, wohin.`],['и','по́лки',`${K6}: на по́лке. по́лки ist Genitiv.`]]]]},
 {img:'odd/g7-3',at:[50,85,7],to:'basket',ru:'ша́пка',lab:['корзи́нка','Körbchen'],say:['Ша́пка на полу́!','Die Haube liegt am Boden!'],t:['Положи́ её в корзи́нку.','Leg sie ins Körbchen.'],qs:[['Я положи́ла ша́пку в ','корзи́нк','.','Ich habe die Haube ins Körbchen gelegt.',[['у','корзи́нку',''],['е','корзи́нке',`${K4}: в корзи́нку. корзи́нке sagt, wo etwas liegt.`],['а','корзи́нка',`${K4}: в корзи́нку. корзи́нка ist die Grundform.`]]],['Тепе́рь ша́пка лежи́т в ','корзи́нк','.','Jetzt liegt die Haube im Körbchen.',[['е','корзи́нке',''],['у','корзи́нку',`${K6}: в корзи́нке. корзи́нку sagt, wohin.`],['и','корзи́нки',`${K6}: в корзи́нке. корзи́нки ist Genitiv.`]]]]},
 {img:'odd/g7-5',at:[29,76,7],to:'chair',ru:'шарф',lab:['кре́сло','Fauteuil'],say:['Шарф на полу́!','Der Schal liegt am Boden!'],t:['Положи́ его́ на кре́сло.','Leg ihn auf den Fauteuil.'],qs:[['Я положи́ла шарф на ','кре́сл','.','Ich habe den Schal auf den Fauteuil gelegt.',[['о','кре́сло',''],['е','кре́сле',`${K4}: на кре́сло. кре́сле sagt, wo etwas liegt.`],['у','кре́слу',`${K4}: на кре́сло. кре́слу ist Dativ.`]]],['Тепе́рь шарф лежи́т на ','кре́сл','.','Jetzt liegt der Schal auf dem Fauteuil.',[['е','кре́сле',''],['о','кре́сло',`${K6}: на кре́сле. кре́сло sagt, wohin.`],['а','кре́сла',`${K6}: на кре́сле. кре́сла ist Genitiv.`]]]]},
 {img:'odd/g10-0',at:[18,53,5],to:'desk',ru:'ру́чка',lab:['стол','Tisch'],say:['Ру́чка на полу́!','Der Kugelschreiber liegt am Boden!'],t:['Положи́ её на стол.','Leg ihn auf den Tisch.'],qs:[['Я положи́ла ру́чку на ','стол','.','Ich habe den Kugelschreiber auf den Tisch gelegt.',[['–','стол',''],['е́','столе́',`${K4}: на стол. столе́ sagt, wo etwas liegt.`],['у́','столу́',`${K4}: на стол. столу́ ist Dativ.`]]],['Тепе́рь ру́чка лежи́т на ','стол','.','Jetzt liegt der Kugelschreiber auf dem Tisch.',[['е́','столе́',''],['–','стол',`${K6}: на столе́. на стол sagt, wohin.`],['у́','столу́',`${K6}: на столе́. столу́ ist Dativ.`]]]]},
];
export const SRI=[1,3,7,16,35,80];
export const WAY={cafe:['из','кафе́','','','в кафе́','vom Café','ins Café'],markt:['с','ры́нк','а','','на ры́нок','vom Markt','zum Markt'],bahnhof:['с','вокза́л','а','','на вокза́л','vom Bahnhof','zum Bahnhof'],
 datscha:['с','да́ч','и','','на да́чу','von der Datscha','zur Datscha'],apotheke:['из','апте́к','и','','в апте́ку','aus der Apotheke','in die Apotheke'],taxi:['из','такси́','','','к такси́','aus dem Taxi','zum Taxi'],
 arzt:['от','врач','а́','','к врачу́','vom Arzt','zum Arzt'],spb:['из','Петербу́рг','а','','в Петербу́рг','aus Petersburg','nach Petersburg'],party:['с','дн','я',' рожде́ния','на день рожде́ния','vom Geburtstag','zum Geburtstag'],
 uni:['из','университе́т','а','','в университе́т','von der Uni','zur Uni'],zoo:['из','зоопа́рк','а','','в зоопа́рк','aus dem Zoo','in den Zoo'],stadion:['со','стадио́н','а','','на стадио́н','vom Stadion','ins Stadion'],
 kueche:['с','ку́хн','и','','на ку́хню','aus der Küche','in die Küche'],kleidung:['из','магази́н','а','','в магази́н','aus dem Geschäft','ins Geschäft'],park:['из','па́рк','а','','в парк','aus dem Park','in den Park'],fund:['из','бюро́','',' нахо́док','в бюро́ нахо́док','aus dem Fundbüro','ins Fundbüro']};
const zPre=p=>({'из':['с','в'],'с':['из','на'],'со':['из','на'],'от':['из','с']})[p];
export function zFrom(id,a='Э́то сувени́р ',z='.',de){ // gap = the little word: из, с or от
 const [p,st,e,rest,to,dF]=WAY[id],full=`${p} ${st}${e}${rest}`,inn=p==='из';
 const why=w=>p==='от'?`Bei Personen sagt man от + Genitiv: ${full}.`:w==='в'||w==='на'?`${w} sagt, wo oder wohin. Woher? ${full}.`:inn?`с gehört zu Orten mit на. Hier sagt man ${id==='taxi'?'в такси́':to}, also ${full}.`:`из gehört zu Orten mit в. Hier sagt man ${to}, also ${full}.`;
 return [a,'',` ${st}${e}${rest}${z}`,de||`Das ist ein Andenken ${dF}.`,[[p,p,''],...zPre(p).map(w=>[w,w,why(w)])]];
}
export function zWay(f,t){ // the way from place f to place t as a sentence
 const [p,st,e,rest,,dF]=WAY[f],[,,,,to,,dT]=WAY[t],ride=[f,t].some(x=>x==='spb'||x==='datscha'),go=ride?'Я е́ду ':'Я иду́ ',de=`Ich ${ride?'fahre':'gehe'} `;
 if(f==='taxi'){const k=to.split(' ')[0];return [go,'',to.slice(k.length)+'.',`${de}${dT}.`,[[k,k,''],...['в','на','к'].filter(w=>w!==k).map(w=>[w,w,`${w} passt hier nicht. Man sagt ${to}.`])]]}
 if(!e)return zFrom(f,go,` ${to}.`,`${de}${dF} ${dT}.`);
 const fem=e==='и',ends={'а':['у','е'],'а́':['у́','е́'],'я':['ю','е'],'и':[f==='kueche'?'ю':'у','е']}[e];
 return [`${go}${p} `,st,`${rest} ${to}.`,`${de}${dF} ${dT}.`,[[e,st+e,''],...ends.map((w,i)=>[w,st+w,`Woher? ${p} + Genitiv: ${p} ${st}${e}${rest}. ${st}${w} ist ${fem?(i?'Dativ oder Präpositiv':'Akkusativ'):(i?'Präpositiv':'Dativ')}.`])]];
}
export const SUV={cafe:['pin/cafe','ча́шка','Häferl'],markt:['odd/g0-0','я́блоко','Apfel'],bahnhof:['odd/g12-2','по́езд','Zug'],datscha:['odd/g17-1','цвето́к','Blume'],apotheke:['odd/g0-4','лимо́н','Zitrone'],taxi:['odd/g12-7','маши́нка','Spielzeugauto'],arzt:['odd/g15-7','зуб','Zahn'],spb:['odd/g12-8','кора́блик','Schifferl'],
 party:['odd/g25-3','бараба́н','Trommel'],uni:['odd/g10-2','тетра́дь','Heft'],zoo:['odd/g6-7','лев','Löwe'],stadion:['odd/g24-0','мяч','Ball'],kueche:['odd/g9-1','ло́жка','Löffel'],kleidung:['odd/g7-4','носки́','Socken'],park:['odd/g5-6','у́точка','Entchen'],fund:['odd/g10-4','рюкза́к','Rucksack']};
const NEWSU='https://newslingo.online/russian';let newsAsk=false;
function wTv(){
 wEl.innerHTML=`<div class="tvv"><img src="../img/room/tv.webp" alt=""><button class="tvs" data-tvask aria-label="Nachrichten öffnen"><b lang="ru">Но́вости</b><span>NewsLingo</span></button></div>
  <div class="card tvc"><p class="tvh" lang="ru">Но́вости для тех, кто у́чит ру́сский</p>${DE('Nachrichten für Russischlernende')}
   <p class="hint">${R('Ка́ждый день – но́вые статьи́ по у́ровням: A1–A2, B1–B2 и C1.','Jeden Tag neue Artikel nach Niveau: A1–A2, B1–B2 und C1.')}</p>
   ${newsAsk?`<div class="tvq"><p>${R('Хоти́те прочита́ть но́вости в интерне́те?','Möchtest du die Nachrichten im Internet lesen?')}</p><div class="tvbtn"><button data-tvno>${R('Нет','Nein')}</button><a class="main" data-tvgo target="_blank" rel="noopener" href="${NEWSU}">${R('Да','Ja')}</a></div><p class="hint">${R('Откро́ется сайт','Es öffnet sich die Seite')} newslingo.online.</p></div>`
   :`<div class="tvbtn"><button class="main" data-tvask>${R('Смотре́ть но́вости','Nachrichten ansehen')}</button></div>`}</div>`;
}
function tvClick(e){
 if(e.target.closest('[data-tvask]')){newsAsk=true;wTv();return true}
 if(e.target.closest('[data-tvno]')){newsAsk=false;wTv();return true}
 if(e.target.closest('[data-tvgo]')){newsAsk=false;setTimeout(wTv);return true}
 return false;
}
function wHshop(){
 const w=WS(),own=w.own||[],wear=hsW();
 wEl.innerHTML=`
 <section class="card hsh"><div class="hsprev">${hen()}</div><h3>🧺 ${R('Магази́н для ку́рицы','Hühner-Shop')}</h3><p class="hint">${R('Купи́ ку́рице что́-нибудь из оде́жды. Нажми́ на ку́пленное, что́бы наде́ть и́ли снять. Украше́ния появля́ются в ко́мнате и на ка́рте.','Kauf deiner Henne etwas zum Anziehen – tipp auf Gekauftes, um es an- oder auszuziehen. Deko steht dann im Zimmer, manche auch auf der Karte.')}</p>
 ${hsMsg?`<p class="wfb">${hsMsg}</p>`:''}${hsAsk?(h=>`<div class="wbuyo" data-hsn><div class="wbuyc"><i class="hsask">${h[1]}</i><p><b>${R(`${h[2][0].toUpperCase()+h[2].slice(1)} за ${h[4]} моне́т – купи́ть?`,`${h[3]} für ${h[4]} Münzen kaufen?`)}</b></p><p class="hint">${R(`Твои́ моне́ты: ${w.c}`,`Du hast ${w.c} Münzen.`)}</p><div class="tvbtn"><button data-hsn>${R('Нет','Nein')}</button><button class="main" data-hsy="${h[0]}">${R('Купи́ть','Kaufen')}</button></div></div></div>`)(hsI(hsAsk)):''}${[['Для ку́рицы','Für die Henne',h=>h[5]!=='decor'],['Для ко́мнаты','Fürs Zimmer',h=>h[5]==='decor']].map(([ru,de,f])=>`<h3 class="wsec">${ru} ${DE(de)}</h3><div class="hsg">${HS.filter(f).map(h=>{const has=own.includes(h[0]),on=h[5]==='decor'?has&&!(w.hide||[]).includes(h[0]):has&&wear[h[5]]===h[0];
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
const RLO=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],RLR=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const rlCol=n=>n===0?'green':RLR.has(n)?'red':'black',RL={bet:10,col:'red',spin:false,rot:0,last:null,msg:''};
const rlWheel=`conic-gradient(${RLO.map((n,i)=>`${{green:'#1e9e5a',red:'#d63031',black:'#222'}[rlCol(n)]} ${i*360/37}deg ${(i+1)*360/37}deg`).join(',')})`;
function wRoulette(){wEl.innerHTML=``+rlHtml()}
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
let wGame=null;
function wGameView(){
 const p=wP(wView.id);
 if(!wGame||wGame.over&&!wGame.end){wGame={p,round:0,score:0,lives:3,over:false}}
 const g=wGame;
 if(g.end){const best=Math.max(WS().best[p.id]||0,g.score),rec=g.score>(WS().best[p.id]||0);if(!g.paid){g.paid=1;WS().best[p.id]=best;wCoins(g.score+(g.score>=10?5:0))}
  wEl.innerHTML=`<div class="card wrew"><div class="em">${g.score>=8?'🏆':'🎯'}</div><h2>${R(`${g.score} ${ruPl(g.score,'попада́ние','попада́ния','попада́ний')}`,`${g.score} Treffer`)}</h2><p>+${g.score+(g.score>=10?5:0)} ${COIN}${g.score>=10?' (с бо́нусом)':''}${rec&&g.score?' · но́вый реко́рд!':''}</p><div class="btns"><button data-wback="place" lang="ru">Гото́во</button><button class="main" data-wdo="game" lang="ru">Ещё раз</button></div></div>`;return}
 const words=p.words,fresh=words.filter((_,i)=>!WS().w?.[p.id]?.includes(i)),pool=fresh.length&&Math.random()<.75?fresh:words,right=pool[(Math.random()*pool.length)|0], // mostly words not caught yet
  opts=shuf([right,...shuf(words.filter(w=>w!==right)).slice(0,2)]),dur=Math.max(2.6,6-g.round*.3);
 g.right=right;g.round++;
 wEl.innerHTML=`<div class="wgame" id="wgame">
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
 if(ok){const l=(WS().w||={})[g.p.id]||=[],k=g.p.words.indexOf(g.right);if(!l.includes(k)){l.push(k);save()}g.score++;say(g.right[0],.85)}else{g.lives--;if(el&&!el.classList.contains('ok'))el.classList.add('no')}
 wTimer=setTimeout(()=>{if(g.over)return;if(g.lives<=0||g.round>=12)g.end=true;wGameView()},ok?500:1100);
}
function wChat(){
 const p=wP(wView.id),v=wView;
 if(!v.msgs){const l=p.scene[0]||p.st.line;v.msgs=[{w:'npc',t:l[0],de:l[1]}]};
 wEl.innerHTML=`<div class="wchv">
  <div class="wmsgs" id="wmsgs"><p class="hint" style="text-align:center">${R('Нажми́ на сообще́ние – уви́дишь перево́д.','Tipp auf eine Nachricht für die Übersetzung.')}</p>${v.msgs.map((m,k)=>m.w==='npc'?`<div class="mrow">${ava(p.id,k===v.msgs.length-1?v.ex||'n':'n')}<div class="bub npc" data-wsay="${esc(m.t)}">${esc(m.t)}${m.de?`<div class="tr">${esc(m.de)}</div>`:''}</div></div>`:`<div class="bub me">${esc(m.t)}${m.fix?`<span class="fix">✏️ Лу́чше: ${esc(m.fix)}${m.note?`<small>${esc(m.note)}</small>`:''}</span>`:''}${m.help?`<span class="fix help">💡 ${esc(m.help)}</span>`:''}</div>`).join('')}
  ${v.busy?`<div class="mrow">${ava(p.id,'n')}<div class="bub npc" id="wpend">…</div></div>`:''}${v.err?`<p class="wfb">${esc(v.err)}</p>`:''}</div>
  ${AU?`<div class="wsend"><input id="wmsg" placeholder="Пиши́ по-ру́сски …" autocomplete="off" lang="ru" enterkeyhint="send"><button data-wsend ${v.busy?'disabled':''} lang="ru">Отпра́вить</button></div>`:`<p class="hint">${R('Что́бы поболта́ть, снача́ла войди́ в аккау́нт – кно́пка вверху́ на страни́це «Lernen».','Zum Plaudern bitte zuerst anmelden – Konto-Knopf oben auf der Seite „Lernen“.')}</p>`}</div>`;
 
 const avs=wEl.querySelectorAll('.wava'),sv=avs[avs.length-1];if(v.talk){talk(sv,v.talk);v.talk=''}
  const i=$('#wmsg');if(i){i.value=v.draft||'';i.oninput=()=>v.draft=i.value;i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();wSend()}}}
 const ms=$('#wmsgs');ms.scrollTop=ms.scrollHeight;
}
async function wSend(){
 const p=wP(wView.id),v=wView,t=(v.draft||'').trim();if(!t||v.busy)return;
 v.msgs.push({w:'me',t});v.draft='';v.busy=true;v.err='';v.ex='n';wChat();
 try{const j=await kiPost({mode:'chat',who:p.who.replace(/\u0301/g,''),role:p.role,persona:p.persona,level:p.lvl,history:v.msgs.slice(-10).map(m=>({role:m.w==='me'?'user':'npc',text:m.t}))},
   {onDelta:raw=>{const t=kiField(raw,'reply'),el=document.getElementById('wpend');if(t&&el&&wView===v)el.textContent=t}});
  if(!j.reply)throw 'Die Antwort der KI war nicht lesbar – bitte nochmal.';
  const me=v.msgs[v.msgs.length-1];if(j.fix&&nk(j.fix)!==nk(me.t)){me.fix=j.fix;me.note=j.note||''}if(j.help)me.help=j.help;v.msgs.push({w:'npc',t:j.reply,de:j.de});say(j.reply,.85);v.talk=j.reply;v.ex=j.fix?'n':'h';
  v.n=(v.n||0)+1;S.cnt.msg=cnt('msg')+1;if(v.n<=10)wCoins(2);else save()}
 catch(e){v.err=typeof e==='string'?e:'Нет свя́зи с ИИ.';const last=v.msgs[v.msgs.length-1];if(last?.w==='me'&&last.t===t&&!v.draft){v.msgs.pop();v.draft=t}} // nothing gets lost: the message goes back into the input
 v.busy=false;if(wView===v)wChat();
}
export const HSAY=[['Пойдём гуля́ть!','Gehen wir spazieren!'],['Я хочу́ есть!','Ich habe Hunger!'],['Куда́ пойдём?','Wohin gehen wir?'],['Мне ску́чно…','Mir ist langweilig …'],['Ко-ко-ко!','Gack-gack!'],['Как дела́?','Wie geht’s?'],['Ты молоде́ц!','Du bist super!'],['Пойдём в кафе́?','Gehen wir ins Café?'],['Я люблю́ Москву́!','Ich liebe Moskau!'],['Дава́й учи́ть слова́!','Lernen wir Wörter!'],['Кру́то!','Cool!'],['Хочу́ но́вую ша́пку!','Ich will eine neue Mütze!']];
export const HSAYW={snow:[['Брр, хо́лодно!','Brr, ist das kalt!'],['Сего́дня снег!','Heute schneit es!']],rain:[['Где мой зо́нтик?','Wo ist mein Regenschirm?']],night:[['Я хочу́ спать…','Ich will schlafen …'],['Споко́йной но́чи!','Gute Nacht!']]};
export const QCALL={med:'Где мёд?',lek:'Кхе!',kosh:'Ой-ой!',konsp:'Конспе́кт!'}; // short, the German title stands in the panel
const nz=t=>t.replace(/́/g,'').toLowerCase().replace(/ё/g,'е');
const yPic=(i,c,cls='')=>`<img${cls?` class="${cls}"`:''} src="${i.imgs?.[c]||`../img/ya/${i.id}.webp`}" alt="${esc(i.n.replace(/\u0301/g,''))}${c?', '+c.replace(/\u0301/g,''):''}">`; // each colour has its own picture (tools/recolor.py)
const YCOL={'чёрный':'#222','серый':'#9aa0a6','красный':'#e03131','синий':'#1c64f2','зелёный':'#2f9e44','белый':'#fff','бежевый':'#e6d3ae','коричневый':'#8b5a2b'},yCol=c=>YCOL[c.replace(/\u0301/g,'')]||'#ccc';
function wShop(){
 const p=wP(wView.id),sh=p.shop,v=wView;
 if(v.m===undefined){v.m=(Math.random()*sh.missions.length)|0;v.page='home';v.cart=[];v.help=false}
 const RA=(ru,de)=>`<span lang="ru">${ru}</span><small class="hde">${esc(de)}</small>`,m=sh.missions[v.m],L=(ru,de)=>`${ru}${v.help?`<small class="hde">${esc(de)}</small>`:''}`,it=id=>sh.items.find(i=>i.id===id),n=v.cart.reduce((a,c)=>a+c.qty,0);
 const card=i=>`<button class="ycard" data-yi="${i.id}"><span class="yimg">${yPic(i,(WS().ysel?.[i.id]?.color)||i.colors[0])}</span><b>${i.price.toLocaleString('ru-RU')} ₽</b><span>${i.n}</span><small>★ ${i.r}</small></button>`;
 let body='';
 if(v.page==='home')body=`<h3>${L('Категории','Kategorien')}</h3><div class="ycats">${sh.cats.map(([c,de])=>`<button data-ycat="${esc(nz(c))}">${L(c,de)}</button>`).join('')}</div><h3>${L('Популярное','Beliebt')}</h3><div class="ygrid">${sh.items.slice(0,6).map(card).join('')}</div>`;
 if(v.page==='list'){const q=nz(v.q||''),st=q.slice(0,Math.max(3,q.length-2));const r=sh.items.filter(i=>nz(i.cat)===q||nz(i.n).split(/[\s«»]+/).some(w=>w.startsWith(st)));
  body=`<h3>${L(`Результаты: «${esc(v.q)}»`,'Suchergebnisse')}</h3>${r.length?`<div class="ygrid">${r.map(card).join('')}</div>`:`<p>${L('Ничего не найдено. Попробуйте другое слово.','Nichts gefunden. Versuch ein anderes Wort.')}</p>`}`}
 if(v.page==='item'){const i=it(v.item),sel=v.sel;
  const rv=WS().rev?.[i.id],got=WS().got?.[i.id],ed=v.rvEd===i.id,stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
  body=`<button class="ylink" data-ypage="home">${ic('back')}${L('Назад','Zurück')}</button><div class="yitem"><span class="yimg big">${yPic(i,sel.color,v.fade?'fade':'')}</span><div><h3 style="margin:0">${i.n}</h3>${sel.color?`<small class="yvar">${L('Вариа́нт','Variante')}: ${sel.color}</small>`:''}<small>★ ${i.r} · ${L('рейтинг магази́на','Shop-Bewertung (Spiel)')}</small><p class="yprice">${i.price.toLocaleString('ru-RU')} ₽</p></div></div>
   ${i.colors.length?`<p class="ylab">${L('Цвет','Farbe')}: <b>${sel.color||'—'}</b></p><div class="yopts">${i.colors.map(c=>`<button class="${sel.color===c?'on':''}" aria-pressed="${sel.color===c}" data-ycol="${c}"><i class="ysw" style="--c:${yCol(c)}"></i>${c}</button>`).join('')}</div>
   ${sel.color&&!i.imgs?.[sel.color]?`<p class="ynote">${RA(`Фо́то то́лько одно́ – цвет «${sel.color}» на нём не пока́зан.`,`Es gibt nur ein Foto. Die Farbe „${sel.color.replace(/\u0301/g,'')}“ ist darauf nicht zu sehen – bestellt wird die markierte Farbe.`)}</p>`:''}`:''}
   ${i.sizes.length?`<p class="ylab">${L('Размер','Größe')}</p><div class="yopts">${i.sizes.map(z=>`<button class="${sel.size===z?'on':''}" data-ysz="${z}">${z}</button>`).join('')}</div>`:''}
   <p class="ylab">${L('Количество','Menge')}</p><div class="yqty"><button data-yq="-1">−</button><b>${sel.qty}</b><button data-yq="1">+</button></div>
   ${v.warn?`<p class="wfb">${esc(v.warn)}</p>`:''}<button class="ybtn" data-yadd>${L('Добавить в корзину','In den Warenkorb')}</button>
   <p class="ylab">${L('Твой отзыв','Deine Bewertung')}</p>${rv&&!ed?`<div class="yrev"><b aria-label="${rv.s} von 5 Sternen">${stars(rv.s)}</b><small>${new Date(rv.at).toLocaleDateString('de-AT')}</small>${rv.t?`<p>${esc(rv.t)}</p>`:''}<div class="yopts"><button data-yrved>${L('Измени́ть','Ändern')}</button><button data-yrvdel>${L('Удали́ть','Löschen')}</button></div></div>`
   :got||ed?`<div class="yrev"><div class="ystars" role="radiogroup" aria-label="Sterne">${[1,2,3,4,5].map(k=>`<button role="radio" aria-checked="${v.rvS===k}" aria-label="${k} Sterne" class="${k<=(v.rvS||0)?'on':''}" data-yst="${k}">★</button>`).join('')}</div><textarea id="yrvt" maxlength="500" rows="3" lang="ru" placeholder="Напиши́ па́ру слов…">${esc(v.rvT||'')}</textarea>${v.rvW?`<p class="wfb">${esc(v.rvW)}</p>`:''}<div class="yopts">${ed?`<button data-yrvx>${L('Отме́на','Abbrechen')}</button>`:''}<button class="yon" data-yrvsave>${L('Сохрани́ть','Speichern')}</button></div></div>`
   :`<p class="ynote">${RA('Оцени́ть мо́жно то́лько това́р, кото́рый ты получи́ла.','Bewerten kannst du nur, was du bestellt und als erhalten markiert hast.')}</p>`}`}
 if(v.page==='cart')body=`<h3>${L('Корзина','Warenkorb')}</h3>${v.cart.length?v.cart.map((c,k)=>{const i=it(c.id);return `<div class="yrow"><span class="yimg">${yPic(i,c.color)}</span><div><b>${i.n}</b><small>${c.color?`<i class="ysw" style="--c:${yCol(c.color)}"></i>`:''}${[c.color,c.size&&L('размер','Größe')+' '+c.size].filter(Boolean).join(', ')} · ${c.qty} ${L('шт.','Stk.')}</small></div><button class="ydel" data-ydel="${k}" aria-label="Entfernen">✕</button></div>`}).join('')+
   `<p class="yprice">${L('Итого','Summe')}: ${v.cart.reduce((a,c)=>a+it(c.id).price*c.qty,0).toLocaleString('ru-RU')} ₽</p><button class="ybtn" data-ypage="checkout">${L('Оформить заказ','Zur Kassa')}</button>`:`<p>${L('В корзине пока пусто.','Der Warenkorb ist leer.')}</p>`}`;
 if(v.page==='checkout')body=`<button class="ylink" data-ypage="cart">${ic('back')}${L('Корзина','Warenkorb')}</button><h3>${L('Ваш зака́з','Deine Bestellung')}</h3>${v.cart.map(c=>{const i=it(c.id);return `<div class="yrow"><span class="yimg">${yPic(i,c.color)}</span><div><b>${i.n}</b><small>${c.color?`<i class="ysw" style="--c:${yCol(c.color)}"></i>`:''}${[c.color,c.size&&L('разме́р','Größe')+' '+c.size,c.qty+' шт.'].filter(Boolean).join(' · ')}</small></div></div>`}).join('')}<h3>${L('Способ доставки','Lieferart')}</h3>
   <div class="yopts"><button class="${v.deliv==='pvz'?'on':''}" data-ydl="pvz">${L('Пункт выдачи','Abholpunkt')}</button><button class="${v.deliv==='kur'?'on':''}" data-ydl="kur">${L('Курьер до двери','Kurier bis zur Tür')}</button></div>
   ${v.deliv==='pvz'?`<p class="ylab">${L('Адрес пункта выдачи','Adresse des Abholpunkts')}</p><div class="yopts col">${sh.pvz.map((a,k)=>`<button class="${v.pvz===k?'on':''}" data-ypvz="${k}">📍 ${a}</button>`).join('')}</div>`:''}
   <h3>${L('Оплата','Bezahlung')}</h3><div class="yopts"><button class="${v.pay==='card'?'on':''}" data-ypay="card">${L('Картой онлайн','Online mit Karte')}</button><button class="${v.pay==='cash'?'on':''}" data-ypay="cash">${L('При получении','Bei Erhalt')}</button></div>
   ${v.warn?`<p class="wfb">${esc(v.warn)}</p>`:''}<button class="ybtn" data-yorder>${L('Заказать','Bestellen')}</button>`;
 if(v.page==='done'){const ok=!v.errs.length;
  if(!v.paid){v.paid=1;if(ok)WS().sc[p.id]=1;wCoins(ok?25:5)}
  body=`<div class="wrew"><div class="em">${ok?'📦':'🤔'}</div><h3>${L(ok?'Заказ оформлен!':'Заказ оформлен, но…','Bestellung aufgegeben'+(ok?'!':', aber …'))}</h3>
   ${ok?`<p>${R('Всё то́чно как в зада́нии.','Alles genau wie in der Aufgabe.')} +25 ${COIN}</p>`:`<ul class="yerr">${v.errs.map(e=>`<li>${Array.isArray(e)?R(esc(e[0]),e[1]):esc(e)}</li>`).join('')}</ul><p>+5 ${COIN}</p>`}
   ${v.recv?`<p>${R('Заказ полу́чен. Оцени́ това́р:','Bestellung erhalten. Bewerte die Ware:')}</p><div class="yopts col">${[...new Set(v.cart.map(c=>c.id))].map(id=>`<button data-yi="${id}">${WS().rev?.[id]?'✓ ':'★ '}${it(id).n}</button>`).join('')}</div>`
   :v.probR?`<p class="ynote">${RA(`Обраще́ние при́нято: ${v.probR}.`,'Meldung aufgenommen (nur simuliert, es wird nichts verschickt). Nicht erhaltene Ware kann man nicht bewerten.')}</p>`
   :v.prob?`<p>${R('Что случи́лось?','Was ist passiert?')}</p><div class="yopts col">${['посы́лка не пришла́','посы́лка повреждена́','пришёл не тот това́р'].map(r=>`<button data-yprobr="${r}">${r}</button>`).join('')}</div>`
   :`<p>${R('Посы́лка пришла́?','Ist das Paket angekommen?')}</p><div class="yopts col"><button data-ygot>📦 ${R('Да, получи́ла','Ja, erhalten')}</button><button data-yprob>⚠️ ${R('Пробле́ма с доста́вкой','Problem mit der Lieferung')}</button></div>`}
   <div class="btns"><button data-wback lang="ru">Гото́во</button><button class="main" data-yagain lang="ru">Но́вое зада́ние</button></div></div>`}
 v.fade=false; // the cross-fade only right after a colour change
 wEl.innerHTML=`<div class="card ytask"><b>${R('Зада́ние','Aufgabe')}</b><p>${m.ru?R(m.ru,m.de):esc(m.de)}</p><small class="ysim">🧪 Lernspiel: nichts wird wirklich gekauft oder geliefert. Die Farbvarianten sind digital umgefärbte Abbildungen. Deine Bewertungen bleiben auf diesem Gerät.</small></div>
  <div class="ywin"><div class="ybar"><span></span><span></span><span></span><i>yagodka.ru</i></div>
   <div class="yhd"><button class="ylogo" data-ypage="home">🍓 Я́годка</button><form class="ysrch" data-ysearch><input id="yq" placeholder="Иска́ть на Я́годке" value="${esc(v.q||'')}" autocomplete="off" lang="ru"><button aria-label="Suchen">${ic('search')}</button></form><button class="ycart" data-ypage="cart">🛒<b>${n||''}</b></button></div>
   <div class="ybody">${body}</div></div>`;
 const f=wEl.querySelector('[data-ysearch]');if(f)f.onsubmit=e=>{e.preventDefault();v.q=wEl.querySelector('#yq').value.trim();if(v.q){v.page='list';wShop()}};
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
function shopClick(t){const v=wView,sh=SHOP,d=t.closest('button')?.dataset||{};
  if('yhelp' in d){v.help=!v.help;return wShop()}
  if(d.ypage){v.page=d.ypage;v.warn='';scrollTo(0,0);return wShop()}
  if(d.ycat){v.q=sh.cats.find(c=>nz(c[0])===d.ycat)[0].replace(/́/g,'');v.page='list';return wShop()}
  if(d.yi){const i=sh.items.find(x=>x.id===d.yi),o=WS().ysel?.[i.id]||{};v.item=i.id;Object.values(i.imgs||{}).forEach(u=>new Image().src=u); // all colours ready before the first tap
  v.sel={color:i.colors.includes(o.color)?o.color:i.colors[0]||'',size:i.sizes.includes(o.size)?o.size:'',qty:1};v.rvEd=null;v.rvW='';v.page='item';v.warn='';scrollTo(0,0);return wShop()}
  if(d.ycol||d.ysz){v.fade=!!d.ycol&&d.ycol!==v.sel.color;d.ycol?v.sel.color=d.ycol:v.sel.size=d.ysz;(WS().ysel||={})[v.item]={color:v.sel.color,size:v.sel.size};save();v.warn='';return wShop()} // remembered per item, also after reload
  if(d.yst){v.rvT=$('#yrvt')?.value||'';v.rvS=+d.yst;v.rvW='';return wShop()}
  if('yrvsave' in d){const t=($('#yrvt')?.value||'').trim().slice(0,500);v.rvT=t;if(!v.rvS){v.rvW='Выбери от 1 до 5 звёзд.';return wShop()}(WS().rev||={})[v.item]={s:v.rvS,t,at:Date.now()};save();v.rvEd=null;v.rvW='';return wShop()}
  if('yrved' in d){const r=WS().rev[v.item];v.rvEd=v.item;v.rvS=r.s;v.rvT=r.t;return wShop()}
  if('yrvx' in d){v.rvEd=null;v.rvW='';return wShop()}
  if('yrvdel' in d){delete WS().rev[v.item];save();v.rvS=0;v.rvT='';return wShop()}
  if('ygot' in d){v.recv=1;const g=WS().got||={};v.cart.forEach(c=>g[c.id]=1);save();return wShop()}
  if('yprob' in d){v.prob=1;return wShop()}
  if(d.yprobr){v.probR=d.yprobr;return wShop()}
  if(d.yq){v.sel.qty=Math.max(1,Math.min(9,v.sel.qty+ +d.yq));return wShop()}
  if('yadd' in d){const i=sh.items.find(x=>x.id===v.item);
   if(i.colors.length&&!v.sel.color||i.sizes.length&&!v.sel.size){v.warn=v.help?'Выберите цвет и размер. (Wähle Farbe und Größe.)':'Выберите цвет и размер.';return wShop()}
   const same=v.cart.find(c=>c.id===i.id&&c.color===v.sel.color&&c.size===v.sel.size);same?same.qty+=v.sel.qty:v.cart.push({id:i.id,...v.sel});v.page='cart';v.warn='';return wShop()}
  if(d.ydel!==undefined){v.cart.splice(+d.ydel,1);return wShop()}
  if(d.ydl){v.deliv=d.ydl;return wShop()}
  if(d.ypvz!==undefined){v.pvz=+d.ypvz;return wShop()}
  if(d.ypay){v.pay=d.ypay;return wShop()}
  if('yorder' in d){if(!v.deliv||v.deliv==='pvz'&&v.pvz===undefined||!v.pay){v.warn='Выберите доставку и оплату.';return wShop()}v.errs=wShopCheck(v,sh);v.page='done';return wShop()}
  if('yagain' in d){wView={k:'shop',id:v.id,help:v.help};return wShop()}
}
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
 
 if(t.closest('[data-dkchk]')){if($('#dkin'))d.v=$('#dkin').value.trim();const st=dkS()[d.i];d.chk=dkCmp(d.v,st[0]);d.res[d.i]=d.chk.m.every(x=>x===2)&&!d.chk.extra?1:d.chk.m.reduce((a,b)=>a+(b?1:0),0)/Math.max(1,d.chk.m.length);renderDk();return true}
 if(t.closest('[data-dknext]')){d.i++;d.v='';d.chk=null;d.played=0;renderDk();rv.scrollTop=0;return true}
 if(t.closest('[data-dkagain]')){rvDk={i:0,v:'',res:[],chk:null};renderDk();return true}
 if(t.closest('[data-dkend]')){rvDk=null;renderTexts();return true}
 return false;
}
const txMine=t=>{const m=new Set();for(const ks of Object.values(t.w))for(const k of ks)if(S.saved.includes(k))m.add(k);return [...m]};
const txKnownW=()=>true;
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
}

WAY.moskau=['из','Москв','ы́','','в Москву́','aus Moskau','nach Moskau'];SUV.moskau=['mos/matr','матрёшка','Matrjoschka'];
const COVER={'Ма́ленькие расска́зы':'kids','У́мная га́лка':'galka','Мураве́й и голу́бка':'murav','Ко́сточка':'kost','Ста́рый дед и вну́чек':'ded','Лев и соба́чка':'lev'};
function shelf(){const read=W.books;
 wEl.innerHTML=`<h2><img src="../img/ui/shelf.webp" alt="" width="30" height="30"> <span>${R('Кни́жная по́лка','Bücherregal')}</span></h2><p class="hint">${R('Настоя́щие расска́зы ру́сских писа́телей: Лев Толсто́й писа́л их для крестья́нских дете́й, Дании́л Хармс – для взро́слых. Чита́й, слу́шай и пиши́ дикта́нт. За ка́ждую но́вую кни́гу +10 моне́т.','Echte Geschichten russischer Autoren: Lew Tolstoi schrieb sie für Bauernkinder, Daniil Charms für Erwachsene. Lesen, anhören, Diktat schreiben. Für jedes neue Buch +10 Münzen.')}</p>
 <div class="books">${TX.map(t=>`<button class="book" data-wbook="${t.id}"><i><img src="../img/books/${COVER[t.title]||'open'}.webp" alt=""></i><b lang="ru">${t.title}</b><small lang="ru">${t.by}</small><small><span class="lv lv-${t.lvl}">${t.lvl}</span> ${t.s.length} ${ruPl(t.s.length,'предложе́ние','предложе́ния','предложе́ний')}${read.includes(t.id)?' · ✓':''}</small></button>`).join('')}</div>`}
// a place that is still closed: words open it for free, coins at once
function place(){const p=P[wView.id],k=wKnown(),n=wNeed(p),b=(a,r,d,c='',x='')=>`<button ${a} class="${c}" ${x}>${R(r,d)}</button>`;
 wEl.innerHTML=`<section class="card wrew"><div class="em">🔒</div><h2>${R(pRu(p),p.name)}</h2><p>${k>=n?R('Мо́жно откры́ть!','Du kannst den Ort öffnen!'):R(`Вы́учи ещё ${n-k} ${ruPl(n-k,'сло́во','сло́ва','слов')}: ${k} из ${n}`,`Lern noch ${n-k} Wörter: ${k} von ${n}`)}</p><div class="zbr"><i style="width:${Math.min(100,k/n*100)}%"></i></div>
 <div class="tvbtn">${k>=n?b('data-wopen','Откры́ть','Öffnen','main'):b('data-wlearn','Учи́ть слова́','Wörter lernen','main')+b('data-wopen',`Откры́ть за ${p.cost} ${ruPl(p.cost,'моне́ту','моне́ты','моне́т')}`,`Für ${p.cost} Münzen öffnen`,'',W.c>=p.cost?'':'disabled')}</div><p class="hint">${R(`Твои́ моне́ты: ${W.c}`,`Du hast ${W.c} Münzen.`)}</p></section>`}
// an errand somebody has for you
function quest(){const q=wView.q;wEl.innerHTML=`<section class="card wrew"><div class="em"><img src="../img/ui/quest.webp" alt=""></div><h2>${R(q.title,q.de)}</h2><p>${R(`Шаго́в: ${q.steps.length} · +${q.reward}`,`${q.steps.length} Schritte · +${q.reward} Münzen`)}</p><div class="tvbtn"><button class="main" data-wacc>${R('Приня́ть','Annehmen')}</button></div></section>`}
// a real thing from everyday life: a letter, a bill, a sign … to read, a message, a call, a loudspeaker to hear; then questions about it
const HEAR={voice:'🎙️',call:'📞',ansage:'📢'},ICO={letter:'✉️',note:'📝',bill:'🧾',sign:'📋',ticket:'🎫',sms:'💬',...HEAR},isCall=d=>d.k==='call',callName=d=>isCall(d)&&typeof d.x==='string'?d.x:'';
const heard=()=>{const v=wView,d=v.d;return isCall(d)?d.p[v.i].slice(0,2):d.x[0]},ring=()=>say(heard()[0],.85);
function real(){const v=wView,d=v.d,q=d.p[v.i];
 if(!q){wEl.innerHTML=`<section class="card wrew"><div class="em">${v.r.end?'🎉':'✅'}</div><h2>${v.r.end?R(`Глава́ ${v.r.end} гото́ва!`,`Kapitel ${v.r.end} geschafft!`):R('Всё пра́вильно!','Alles richtig!')}</h2>${v.r.win?`<p><b>+${v.r.win} ${COIN}</b></p>`:''}<div class="tvbtn">${v.r.next?`<button class="main" data-dgo="${v.r.next.at}">${R('Да́льше: '+(v.r.next.at==='zimmer'?'Ко́мната':pRu(P[v.r.next.at])),'Weiter: '+(v.r.next.at==='zimmer'?'Zimmer':P[v.r.next.at].name))}</button>`:`<button class="main" data-wback>${R('Гото́во','Fertig')}</button>`}</div></section>`;return}
 v.ord||=shuf(q[2].map((_,i)=>i));v.bad||=[];const h=HEAR[d.k],L=h?[heard()]:d.x,last=v.bad.at(-1);
 wEl.innerHTML=`<h2><span aria-hidden="true">${ICO[d.k]}</span> <span>${R(d.ru,d.de)}</span></h2>
 ${h?`<div class="doc hear ${d.k}">${callName(d)?`<b lang="ru">${callName(d)}</b>`:''}<button class="play" data-dplay aria-label="Anhören">▶</button><div class="bars" aria-hidden="true">${[5,9,14,8,16,11,6,13,17,9,12,6,10,15,8,5].map(n=>`<i style="height:${n*2}px"></i>`).join('')}</div>${v.txt||v.ok?`<p>${R(...L[0])}</p>`:`<button class="txt" data-dtxt>${R('Показа́ть текст','Text zeigen')}</button>`}</div>`:`<div class="doc ${d.k}">${L.map(l=>`<div><span>${R(l[0],l[1])}</span>${l[2]?`<b>${l[2]}</b>`:''}</div>`).join('')}</div>`}
 <p class="dst">${v.i+1} / ${d.p.length}</p><h3>${isCall(d)?R('Что ты отве́тишь?','Was antwortest du?'):R(q[0],q[1])}</h3>
 <div class="opts col">${v.ord.map(i=>`<button data-dq="${i}" lang="ru" class="${v.bad.includes(i)?'bad':v.ok===i+1?'good':''}" ${v.ok||v.bad.includes(i)?'disabled':''}>${q[2][i][0]}</button>`).join('')}</div>${!v.ok&&last!==undefined?`<p class="why" role="alert" lang="de">${q[2][last][2]}</p>`:''}${v.ok?`<button class="dkgo" data-dnext>${R('Да́льше','Weiter')}</button>`:''}`}
function realClick(t){const v=wView,d=v.d,g=t.closest('[data-dq]');
 if(t.closest('[data-dplay]'))return ring();if(t.closest('[data-dtxt]')){v.txt=1;return real()}
 if(g&&!v.ok){const i=+g.dataset.dq,x=d.p[v.i][2][i];if(x[1]){v.ok=i+1;say(x[0])}else v.bad.push(i);real();return wEl.querySelector('.dkgo,.why')?.scrollIntoView({block:'nearest'})}
 if(t.closest('[data-dnext]')&&v.ok){v.i++;v.ok=0;v.ord=v.bad=null;if(isCall(d))v.txt=0;
  if(!d.p[v.i])v.r=v.story?onward():v.old||W.rl?.[v.id]?{win:0}:((W.rl||={})[v.id]=1,coin(5),{win:5});real();scrollTo();if(d.p[v.i]&&isCall(d))ring();return}
 const go=t.closest('[data-dgo]');if(go){const a=api;dlg.close();a.story(go.dataset.dgo)}}
// the phone: everything that came in with the story, to read and hear again; messages to friends need the account of the app
const phone=()=>{const L=inbox();wEl.innerHTML=`<h2>📱 <span>${R('Сообще́ния','Nachrichten')}</span></h2>${L.length?'':`<p class="hint">${R('Пока́ ничего́ нет. Исто́рия начина́ется с письма́ в ко́мнате.','Noch nichts da. Die Geschichte beginnt mit dem Brief im Zimmer.')}</p>`}<div class="msgs">${L.map(([d,n],i)=>`<button data-dm="${i}"><i aria-hidden="true">${ICO[d.k]}</i><span>${R(d.ru,d.de)}</span><small>${n+1}</small></button>`).join('')}</div>${now()?'':`<div class="tvbtn"><button data-dre>${R('Нача́ть исто́рию снача́ла','Geschichte von vorn beginnen')}</button></div>`}<div class="tvbtn"><button class="main" data-dfr>${R('Друзья́','Freunde')}</button></div>`};
const V={shop:()=>wShop(),shelf:()=>rvText?renderTexts():shelf(),hshop:()=>wHshop(),roulette:()=>wRoulette(),game:()=>wGameView(),chat:()=>wChat(),tv:()=>wTv(),place,quest,phone,real},NAME={shop:'Online-Shop Ягодка',shelf:'Bücherregal',hshop:'Hühner-Shop',roulette:'Roulette',game:'Wörter-Spiel',chat:'Chat',tv:'Nachrichten',place:'Ort öffnen',quest:'Auftrag',phone:'Handy',real:'Aus dem Alltag'};
const head=()=>{$('#wback').textContent=rvText?(rvDk?'‹ Текст':'‹ По́лка'):'‹ '+api.place();$('#wde').setAttribute('aria-pressed',api.de());dlg.dataset.k=wView.k},draw=()=>{V[wView.k]();head()};
const stop=()=>{clearTimeout(wTimer);if(wGame)wGame.over=true;wGame=null;safe(()=>speechSynthesis.cancel())};
export const open=(k,a,x={})=>{api=a;AU=!!app?.user();stop();wView={k,id:'pc',...x};if(k==='real'){wView.i=0;wView.d||=REAL[wView.id]}rvText=rvDk=null;hsMsg=hsAsk='';newsAsk=false;if(k==='shop')wView.help=api.de();if(!dlg.open)dlg.showModal();draw();dlg.setAttribute('aria-label',NAME[k]);wEl.focus({preventScroll:true});dlg.scrollTop=0;if(k==='real'&&HEAR[wView.d.k])ring()};
export const view=()=>({...wView,p:wView.d?.p}); // for the tests
const back=()=>{safe(()=>speechSynthesis.cancel());if(rvDk)rvDk=null;else if(rvText)rvText=null;else return dlg.close();draw();dlg.scrollTop=0};
dlg.addEventListener('close',()=>{if(dlg.open)return;stop();/* the event comes late: the next window may be open already */const k=wView.k;wView={k:''};api.closed?.(k)});dlg.addEventListener('cancel',e=>{if(rvText){e.preventDefault();back()}else if(hsAsk){e.preventDefault();hsAsk='';wHshop()}});
$('#wback').onclick=back;$('#wx').onclick=()=>dlg.close();
$('#wde').onclick=()=>{const t=wEl.querySelector('.alltr'),v=$('#dkin')?.value;api.flip();$('#wde').setAttribute('aria-pressed',api.de());
 if(wView.k!=='shop'&&!rvText)return wEl.querySelectorAll('small.de').forEach(x=>x.hidden=!api.de()); // nothing is drawn anew: the word game goes on
 wView.help=api.de();if(rvDk&&v)rvDk.v=v;if($('#yrvt'))wView.rvT=$('#yrvt').value;draw();if(t)wEl.querySelector('.rtx')?.classList.add('alltr')};
wEl.onclick=e=>{const t=e.target,b=t.closest('[data-wbook]');
 if(b&&app){app.book(b.dataset.wbook);return setTimeout(draw,300)} // the app's own reader: tap words, save them, dictation
 if(b){rvText=TX.find(x=>x.id===b.dataset.wbook);if(!W.books.includes(rvText.id)){W.books.push(rvText.id);coin(10);toast('📚 +10 моне́т за но́вую кни́гу!')}draw();return scrollTo()}
 if(t.closest('[data-wback]'))return dlg.close();
 const sp=t.closest('[data-s]');if(sp)return say(sp.dataset.s,.85);
 if(t.closest('[data-wlearn]'))return open('game',api,{id:next()});
 if(t.closest('[data-wopen]')){const p=P[wView.id],free=wKnown()>=wNeed(p);if(!isOpen(p.id)&&(free||W.c>=p.cost)){W.open.push(p.id);coin(free?0:-p.cost);const a=api;dlg.close();a.go(p.id)}return}
 if(t.closest('[data-wacc]')){const a=api;dlg.close();return a.accept()}
 if(wView.k==='real')return realClick(t);
 if(wView.k==='phone'){const m=t.closest('[data-dm]');if(m)return open('real',api,{d:inbox()[+m.dataset.dm][0],old:1});if(t.closest('[data-dfr]'))return app?.phone();if(t.closest('[data-dre]')){W.st=[0,0];save();phone()}return}
 if(wView.k==='tv')return tvClick(e);
 if(wView.k==='hshop'){const y=t.closest('[data-hsy]');if(y)return hsTap(y.dataset.hsy,1);if(t.matches('[data-hsn]')||t.closest('button[data-hsn]')){hsAsk='';return wHshop()}const h=t.closest('[data-hs]');return h&&hsTap(h.dataset.hs)}
 if(wView.k==='roulette'){const c=t.closest('[data-rlb]'),d=t.closest('[data-rlc]');if(t.closest('[data-rlspin]'))return rlSpin();if(RL.spin)return;if(c)RL.bet=+c.dataset.rlb;else if(d)RL.col=d.dataset.rlc;else return;RL.msg='';return wRoulette()}
 if(wView.k==='game'){if(t.closest('[data-wdo]')){wGame=null;return wGameView()}const g=t.closest('[data-wg]');if(g&&wGame&&!wGame.lock)wHit(+g.dataset.wg===wGame.opts.indexOf(wGame.right),g);return}
 if(wView.k==='chat'){const m=t.closest('[data-wsay]');if(t.closest('[data-wsend]'))return wSend();if(m&&m.classList.toggle('open'))say(m.dataset.wsay);return}
 if(wView.k==='shop')return shopClick(t);if(wView.k!=='shelf')return;
 if(rvDk&&dkClick(e)){if(!rvDk)draw();return}
 if(t.closest('[data-dk]')){rvDk={i:0,v:'',res:[],chk:null};return draw()}
 const sb=t.closest('[data-rs]');if(sb){if(sb.classList.toggle('open'))say(rvText.s[+sb.dataset.rs][0],rvc.dataset.slow?.65:.85);return}
 const tr=t.closest('[data-rtr]');if(tr){tr.textContent='Übersetzung '+(wEl.querySelector('.rtx').classList.toggle('alltr')?'aus':'an');return}
 if(t.closest('[data-rall]'))say(rvText.s.map(x=>x[0]).join(' '),rvc.dataset.slow?.65:.85)};
// one free present a day, a big one every 7th day in a row
export const bonus=()=>{const t=dayN();if(W.bday===t)return;W.bn=W.bday===t-1?(W.bn||0)+1:1;W.bday=t;const g=W.bn%7===0?25:5;coin(g);toast(`🎁 +${g} моне́т – ${W.bn}-й день подря́д!`)};
