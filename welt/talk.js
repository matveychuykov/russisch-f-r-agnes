// conversations in the room: the person speaks, the things of each task stand as 3D models on a shelf above the panel
import * as K from './kit.js';import {THING} from './kit2.js';import * as Z from './kit2.js';import {P,QUESTS,cfAsk} from './welt.js';import {season} from './scenes2.js';import {W,coin,save as keep,isOpen,wWx,app} from './state.js';import {HS} from './win.js';import {WEAR} from './things3.js';import {now,step as onward,recall,remember,order} from './story.js';import {NPC,MOSKAU} from './npc.js';
const {T,G,at,sc,box,cyl,sph,tor,tube}=K,$=s=>document.querySelector(s),PI=Math.PI,Q=PI/2,V=T.Vector3;
const CFN=['','оди́н','два','три','четы́ре','пять'],shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const safe=f=>{try{return f()}catch(e){return null}};
P.moskau=MOSKAU;for(const k in NPC)if(NPC[k].scene)P[k].scene=NPC[k].scene;
const GIFT={f:['odd/g17-1','цветы́','цветы́','Blumen'],t:['odd/g3-6','торт','торт','eine Torte'],m:['mos/matr','матрёшка','матрёшку','eine Matrjoschka'],s:['ya/medved','ми́шка','ми́шку','einen Teddybären']};
const gift=n=>({l:['Ой, э́то мне?','Oh, ist das für mich?'],t:['Вы́бери пода́рок.','Such ein Geschenk aus.'],its:Object.entries(GIFT).map(([k,g])=>[g[0],g[1],k]),set:(c,k)=>c.gk=k,q:c=>{const g=GIFT[c.key],[d,...no]=n.dat;return [`Я дарю́ ${g[2]} `,'','.',`Ich schenke ${n.de} ${g[3]}.`,[[d,d,''],...no.map(x=>[x,x,`Wem? → Dativ: ${d}.`])]]}});
export const save=Object.assign({v:0},JSON.parse(safe(()=>localStorage.welt3dt)||'{}'));
const store=()=>safe(()=>localStorage.welt3dt=JSON.stringify(save));
// the errand of the moment: only when all its places are open; on = accepted
// W.qa = the accepted one {id, i}, W.qd = the finished ones
const errand=()=>W.qa&&QUESTS.find(q=>q.id===W.qa.id)||QUESTS.find(q=>!W.qd?.includes(q.id)&&q.steps.every(s=>isOpen(s[0])));
export const due=()=>{const q=errand();return q?{...q,key:q.id,id:q.steps[W.qa?.i||0][0],on:!!W.qa}:null};
export const accept=()=>{W.qa={id:errand().id,i:0};keep()};
export const weather=()=>wWx().k;
const pay=id=>{const n=W.sc[id]?5:20;W.sc[id]=1;if(WAYS(id))W.at=id;coin(n);return n},WAYS=id=>id!=='pc'&&id!=='moskau',TO={shelf:['shelf'],basket:['basket'],chair:['armchair'],desk:['desk','laptop','dlamp','mug','pens','phone']};
// the café has its own logic in the app; here the same conversation in the form of all the others (c = what was chosen so far)
const cf=(c,p)=>{const q=cfAsk({...c,p});return [q.a,q.st,q.z,q.de,q.o.map(o=>[...o,''].slice(0,3))]},sum=c=>(c.dr==='tee'?150:250)+300*c.n;
const CAFE={line:['Здра́вствуйте! Прия́тно вас ви́деть!','Guten Tag! Schön, Sie zu sehen!'],end:c=>c.ort==='hier'?['Прия́тного аппети́та!','Guten Appetit!']:['Спаси́бо! Хоро́шего дня!','Danke! Schönen Tag noch!'],
 R:['Меню́',['Капучи́но','250'],['Чай','150'],['Торт','300']],steps:[
 {l:['Что вы бу́дете?','Was nehmen Sie?'],t:['Вы́бери напи́ток.','Such dir ein Getränk aus.'],its:[['odd/g2-2','капучи́но','kaffee'],['odd/g2-1','чай','tee']],set:(c,k)=>c.dr=k,q:c=>cf(c,'order')},
 c=>{const t=c.dr==='tee';return {l:t?['С лимо́ном и́ли без?','Mit Zitrone oder ohne?']:['С молоко́м и́ли без?','Mit Milch oder ohne?'],t:t?['Доба́вить лимо́н?','Zitrone dazu?']:['Доба́вить молоко́?','Milch dazu?'],its:[t?['odd/g0-4','да','1']:['odd/g2-4','да','1'],['#Нет','','0']],set:(c,k)=>c.mit=k==='1',q:c=>cf(c,'extraSay')}},
 {l:['Что́-нибудь ещё? У нас вку́сный торт!','Noch etwas? Wir haben leckere Torte!'],t:['Ско́лько то́ртов ты хо́чешь?','Wie viele Torten möchtest du?'],put:['odd/g3-6','торт'],free:1,q:c=>cf(c,'cakeSay')},
 {l:['Здесь и́ли с собо́й?','Hier oder zum Mitnehmen?'],t:['Остаёшься и́ли ухо́дишь?','Bleibst du oder gehst du?'],its:[['odd/g8-0','остаю́сь','hier'],['odd/g10-4','ухожу́','mitn']],set:(c,k)=>c.ort=k,q:c=>cf(c,'ortSay')},
 c=>({l:[`С вас ${sum(c)} рубле́й. Ка́ртой и́ли нали́чными?`,`Das macht ${sum(c)} Rubel. Mit Karte oder bar?`],t:['Как ты пла́тишь?','Wie zahlst du?'],its:[['karte','ка́рта','karte'],['ui/coins','де́ньги','bar']],set:(c,k)=>c.pay=k,q:c=>cf(c,'paySay')})]};
// taxi: 3 × 3 crossings, d = direction (0 up, 1 right, 2 down, 3 left); the destination stands left or right of its crossing
const OD=[[0,-1],[1,0],[0,1],[-1,0]],OT=[[2,0,1,'Вокза́л','вокза́л','Bahnhof',()=>Z.stationB()],[0,0,3,'Музе́й','музе́й','Museum',()=>Z.museum()],[2,1,1,'Больни́ца','больни́ца','Krankenhaus',()=>Z.hospital()]];
const dist=k=>Math.abs(k.x-k.t[0])+Math.abs(k.y-k.t[1]),turn=(k,a)=>{const d=(k.d+{l:3,s:0,r:1}[a])%4,x=k.x+OD[d][0],y=k.y+OD[d][1];return x>=0&&x<3&&y>=0&&y<3?{...k,x,y,d,k:k.k+1,a:k.a+{l:Q,s:0,r:-Q}[a]}:null};
function taxiQ(k){const r=(k.t[2]-k.d+4)%4,s=[['впереди́','вперёд','сза́ди'],['спра́ва','напра́во','сле́ва'],['сза́ди','наза́д','впереди́'],['сле́ва','нале́во','спра́ва']][r],de=['vorne','rechts','hinten','links'][r];
 return [k.t[3]+' ','','.',`${k.t[5]==='Bahnhof'?'Der':'Das'} ${k.t[5]} ist ${de}.`,[[s[0],s[0],''],[s[1],s[1],`${s[1]} sagt man für die Richtung (wohin?). Wo? → ${s[0]}.`],[s[2],s[2],`Schau aus der Sicht des Autos: Es ist ${de}, also ${s[0]}.`]]]}
export function Talk(api){
 let c=null,id,who; // c = the running conversation
 const de=api.de,R=(ru,d)=>`<span lang="ru">${ru}</span>${de()&&d?`<small lang="de">${d}</small>`:''}`,B=(a,ru,d,cls='',x='')=>`<button data-a="${a}" class="${cls}" ${x}>${R(ru,d)}</button>`,hint=x=>x?`<p class="why" role="alert" lang="de">${x}</p>`:'';
 const st=()=>id==='cafe'?CAFE:P[id]?.st;
 const story=()=>{const s=now();return s?.at===id&&!s.s.d}; // somebody here belongs to the next step of the story
 const flags=()=>{const s=season(),w=weather(),f={[w]:1,[s]:1,korb:save.korb,grown:save.beet&&save.beet<day(),night:api.tod()!=='day',cold:s==='w'||w==='snow'};return n=>n[0]==='!'?!f[n.slice(1)]:!!f[n]};
 // ---- start and end ----
 function open(k){id=k;who=api.person();if(!who||!P[k])return;c={m:'menu',mem:recall(k,NPC[k].du)};document.body.classList.add('talk');$('#in').hidden=true;$('#talk').hidden=false;api.walkTo(who);draw();voice()}
 function close(){if(!c)return;c=null;document.body.classList.remove('talk');$('#in').hidden=false;$('#talk').hidden=true;$('#say').hidden=true;clear();api.refit()}
 // a task with the hen instead of a person: sentences to finish, then end(had a mistake)
 function solo(steps,end,tag=['zimmer','Zimmer aufräumen']){who=api.hen();c={m:'do',i:-1,said:[],steps,n:0,solo:end,tag};document.body.classList.add('talk');$('#in').hidden=true;$('#talk').hidden=false;next()}
 function put(k,t,end){id=k;who=api.hen();c={m:'put',t,end};document.body.classList.add('talk');$('#in').hidden=true;$('#talk').hidden=false;draw();voice()}
 const placed=()=>{const {t,end}=c;solo([['Куда́?','Wohin?'],[`А где тепе́рь ${t.ru}?`,'Und wo ist es jetzt?']].map((l,i)=>({l,q:t.qs[i],show:[t.img,t.ru]})),end)};
 function tasks(){const on=flags(),v=save.v++;store();c={m:'do',i:-1,said:[],v,steps:st().steps.map(s=>Array.isArray(s)?s[v%s.length]:s).filter(s=>!s.on||on(s.on)),dr:'',n:0,day:{}};next()}
 function next(){c.i++;Object.assign(c,{key:'',no:'',bad:[],ok:0,ord:shuf([0,1,2])});let s=c.steps[c.i];if(!s)return finish();if(typeof s==='function')s=c.steps[c.i]=s(c);
  if(s.put)c.n=0;c.m=s.its||s.put||s.map?'do':'say';if(s.map)c.car={x:1,y:2,d:0,a:0,k:0,t:OT[c.v%3]};draw();voice()}
 function finish(){if(c.solo){const f=c.solo,miss=c.said.some(x=>x[1]);close();return f(miss)}if(c.gift){remember('gift',id,c.gk);return bye(['Пода́рок пода́рен!','Geschenk überreicht!'],NPC[id].du?['Ух ты! Спаси́бо большо́е!','Wow! Vielen Dank!']:['Како́й прия́тный сюрпри́з! Спаси́бо вам!','Was für eine nette Überraschung! Danke Ihnen!'],1)}if(id==='cafe')order(c.dr);c.m='end';c.win=pay(id);if(id==='markt')save.korb=1;if(id==='kueche')delete save.korb;if(id==='datscha')save.beet=day();store();draw();voice();api.cheer(who)}
 function choices(list,quest){c={m:'chat',i:0,list,quest,bad:[],ok:0,ord:shuf([0,1,2].slice(0,list[0][2].length)),said:[]};draw();voice()}
 // ---- besides the task: questions, a search game in the room, a present, a photo ----
 const bye=(h,line,love)=>{c={m:'bye',h,line};draw();voice();api.cheer(who,love)};
 const found=it=>{if(c?.m==='put'){if(TO[c.t.to].includes(it.name))return placed();c.saw=it;draw();return voice()}if(c?.m!=='find'||c.ok)return;const t=c.its[c.i],ok=it.ru===t.ru;c.saw=it;ok?c.ok=1:c.miss++;draw();voice();if(ok){api.cheer(t.h);api.hop()}};
 const gap=()=>{const s=c.steps[c.i];return s.map?taxiQ(c.car):typeof s.q==='function'?s.q(c):Array.isArray(s.q)?s.q:s.q[c.key]};
 // ---- what the person says ----
 function line(){
  if(c.m==='menu')return c.mem||st().line;if(c.m==='put')return c.saw?[`Э́то ${c.saw.ru}.`,`Das ist: ${c.saw.de}.`]:c.t.say;if(c.m==='look'){const x=P[id].items[c.sel];return x?[`Э́то ${x[1]}.`,`Das ist ${x[2]}.`]:['Нажима́й и слу́шай!','Tipp an und hör zu!']}if(c.m==='end'){const e=st().end;return typeof e==='function'?e(c):e}if(c.m==='bye')return c.line||['Молоде́ц! До встре́чи!','Super! Bis bald!'];
  if(c.m==='ask'){const q=NPC[id].ask[c.q];return q?[q[2],q[3]]:NPC[id].du?['Спра́шивай!','Frag nur!']:['Спра́шивайте!','Fragen Sie nur!']}
  if(c.m==='find'){const t=c.its[c.i],s=c.saw;return c.ok?[`Пра́вильно! Э́то ${s.ru}.`,`Richtig! ${s.de}.`]:s?[`Нет, э́то ${s.ru}. Где ${t.ru}?`,`Nein, das ist: ${s.de}. Such: ${t.de}.`]:[`Где ${t.ru}?`,`Such: ${t.de}.`]}
  if(c.bad.length&&!c.ok)return c.m==='chat'?c.list[c.i]:['Прости́те, как?','Wie bitte?'];
  if(c.m==='chat')return c.list[c.i];const s=c.steps[c.i];
  if(c.no)return s.bad||['Нет, посмотри́ ещё раз.','Nein, schau noch einmal.'];
  if(s.map)return c.m==='say'?['Прие́хали! А где э́то?','Wir sind da! Und wo ist es?']:c.off?['Ой, не туда́! Е́дем в объе́зд.','Oje, falsch! Wir fahren einen Umweg.']:c.car.k?['Хорошо́! А тепе́рь куда́?','Gut! Und wohin jetzt?']:s.l;
  return s.hid&&c.m==='do'?['🔊 Послу́шай!','Hör zu!']:s.l}
 const voice=()=>{const s=c.steps?.[c.i];api.speak(c.m==='ask'&&NPC[id].ask[c.q]?NPC[id].ask[c.q][0]+' '+line()[0]:s?.hid&&c.m==='do'&&!c.no?s.l[0]:line()[0]);who.userData.jump=performance.now()};
 // ---- panel ----
 function draw(){
  const s=c.steps?.[c.i],L=line(),q=due(),b=c.m==='say'&&small()?0:s?.R||(c.steps&&!c.gift&&c.m!=='end'&&Array.isArray(st()?.R)?st().R:0),focus=$('#talk').contains(document.activeElement);let h='';
  $('#say').hidden=false;$('#say').innerHTML=`<i lang="ru">${who===api.hen()?'Ку́рица':P[id].who}</i>${R(...L)}`;
  const ans=(o,f)=>`<div class="opts">${c.ord.map(i=>`<button data-a="t:${i}" lang="ru" class="${c.bad.includes(i)?'bad':c.ok&&f(o[i])?'good':''}" ${c.bad.includes(i)||c.ok?'disabled':''}>${o[i][0]}</button>`).join('')}</div>`;
  if(c.m==='menu'){const miss=st().need&&!flags()(st().need);h=`<h2>${R('Что де́лаем?','Was machen wir?')}</h2>${miss?`<p>${R('Снача́ла купи́ лук и карто́шку на ры́нке.','Kauf zuerst Zwiebeln und Erdäpfel am Markt.')}</p>`:''}<div class="col">${story()||c.mem?`<div class="row">${story()?B('story','📖 '+now().ru,now().de,'gold'):''}${c.mem?B('mem','Отве́тить','Antworten','gold'):''}</div>`:''}${q?.id===id?B('quest','Поруче́ние: '+q.title,'Auftrag: '+q.de,'gold'):''}${miss?B('go:markt','На ры́нок','Zum Markt','main'):B('tasks','Зада́ние','Aufgabe','main')}<div class="more">${B('chat','Разгово́р','Gespräch')}${B('ask','Вопро́сы','Fragen')}${B('gift','Пода́рок','Geschenk')}${B('find','Где э́то?','Wo ist das?')}${B('foto','Фо́то','Foto')}${B('look','Ве́щи','Dinge')}${B('win:game','Игра́','Spiel')}${B('win:chat','Чат','Plaudern')}${B('win:real','Из жи́зни','Alltag')}${id==='kleidung'?B('win:hshop','Оде́жда','Hühner-Shop'):id==='pc'?B('win:shop','Магази́н','Shop'):''}</div></div>`}
  else if(c.m==='put')h=`<h2>${R(...c.t.say)}</h2><p>${R(...c.t.t)}</p><div class="row">${B('placed','Гото́во','Erledigt','main')}</div>`;
  else if(c.m==='look'){const x=P[id].items[c.sel];h=`<h2>${x?R(x[1][0].toUpperCase()+x[1].slice(1),x[2]):R('Ве́щи и слова́','Dinge und Wörter')}</h2><div class="row">${B('menu','Наза́д','Zurück',c.seen.length===P[id].items.length?'main':'')}${x?B('w:'+c.sel,'🔊 Ещё раз','Nochmal'):''}</div>`}
  else if(c.m==='ask')h=`<h2>${R('Что ты спро́сишь?','Was fragst du?')}</h2><div class="opts col">${NPC[id].ask.map((q,i)=>B('q:'+i,q[0],q[1],c.seen.includes(i)?'good':'')).join('')}</div>${B('menu','Наза́д','Zurück',c.seen.length===NPC[id].ask.length?'main':'')}`;
  else if(c.m==='find')h=`<h2>${R(`Где ${c.its[c.i].ru}?`,'Such: '+c.its[c.i].de)}</h2><p>${R('Нажми́ на э́то. Всё мо́жно поверну́ть.','Tipp es in der Szene an. Du kannst sie drehen.')}</p><div class="row">${c.ok?B('fnext','Да́льше','Weiter','main'):B('fhelp','Подска́зка','Tipp')+B('fsay','🔊 Ещё раз','Nochmal')}</div>`;
  else if(c.m==='chat'){const o=c.list[c.i][2],last=c.bad.at(-1);h=`<h2>${R('Что ты отве́тишь?','Was antwortest du?')}</h2><div class="opts col">${c.ord.map(i=>`<button data-a="t:${i}" lang="ru" class="${c.bad.includes(i)?'bad':c.ok===i+1?'good':''}" ${c.bad.includes(i)||c.ok?'disabled':''}>${o[i][0]}</button>`).join('')}</div>${!c.ok&&last!==undefined?hint(o[last][2]):''}${c.ok?B('next','Да́льше','Weiter','main'):''}`}
  else if(c.m==='bye')h=`<h2>${R(...(c.h||[c.quest?c.more?'Тепе́рь иди́ да́льше!':'Поруче́ние вы́полнено!':'Гото́во!',c.quest?c.more?'Jetzt geht es weiter!':'Auftrag erledigt!':'Geschafft!']))}${c.win?` <span class="win">+${c.win} 🪙</span>`:''}</h2><div class="row">${B('menu','Наза́д','Zurück')}${c.more===id?B('win:story','Да́льше','Weiter','main'):c.more?B('go:'+c.more,api.name(c.more)[0],api.name(c.more)[1],'main'):B('map','На ка́рту','Zur Karte','main')}</div>`;
  else if(c.m==='end')h=`<h2>${R('Гото́во!','Geschafft!')} <span class="win">+${c.win} 🪙</span></h2><ul lang="ru">${c.said.map(([x,e])=>`<li class="${e?'again':''}">${x}</li>`).join('')}</ul>${st().tip?`<p>${R(...st().tip)}</p>`:''}<div class="row">${B('tasks','Ещё раз','Nochmal')}${B('map','На ка́рту','Zur Karte','main')}</div>`;
  else if(c.m==='say'){const g=gap(),last=c.bad.at(-1);h=`<p class="gap"><span lang="ru">${g[0]}${c.ok?`<b class="good">${g[4][0][1]}</b>`:`${g[1]}<u>&nbsp;&nbsp;&nbsp;&nbsp;</u>`}${g[2]}</span>${de()?`<small lang="de">${g[3]}</small>`:''}</p>${ans(g[4],o=>o===g[4][0])}${!c.ok&&last!==undefined?hint(g[4][last][2]):''}${c.ok?B('next','Да́льше','Weiter','main'):''}`}
  else if(s.map){const A={l:['нале́во','links'],s:['пря́мо','geradeaus'],r:['напра́во','rechts']};h=`<h2>${R('Е́дем: '+c.car.t[4],'Ziel: '+c.car.t[5])}</h2><p>${R('Смотри́ из маши́ны!','Schau aus der Sicht des Autos!')}</p><div class="opts">${[...'lsr'].map(a=>B('d:'+a,...A[a],'',c.busy||!turn(c.car,a)?'disabled':'')).join('')}</div>`}
  else h=`<h2>${R(...s.t)}</h2>${hint(c.no)}${s.put?`<div class="opts cnt"><button data-a="minus" aria-label="eines weniger" ${c.n?'':'disabled'}>−</button><b aria-live="polite">${c.n}</b><button data-a="plus" aria-label="eines mehr" ${c.n<5?'':'disabled'}>+</button>${s.free&&!c.n?B('put','Нет, спаси́бо','Nein, danke','main'):B('put','Гото́во','Fertig','main',c.n?'':'disabled')}</div>`:s.it?`<p>${R('Перетащи́ и́ли нажми́ на цель.','Zieh es hin oder tipp auf das Ziel.')}</p>`:''}${s.hid?`<div class="row">${B('again','🔊 Ещё раз','Nochmal anhören')}</div>`:''}`;
  $('#panel').innerHTML=`<div class="hd">${(c.steps||c.m==='find'&&c.its)&&c.m!=='end'?`<span class="st" aria-label="Schritt ${c.i+1} von ${(c.steps||c.its).length}">${(c.steps||c.its).map((x,i)=>`<i class="${i<c.i?'ok':i===c.i?'on':''}"></i>`).join('')}</span>`:'<span></span>'}<button data-a="close" class="x" aria-label="Gespräch beenden">✕</button></div>${b?`<div class="R" lang="ru"><b>${b[0]}</b>${b.slice(1).map(r=>`<span>${r[0]} <em>${r[1]}</em></span>`).join('')}</div>`:''}${h}`;
  if(focus)$('#panel').querySelector('.main,.opts button:not(:disabled)')?.focus({preventScroll:true});$('#panel').scrollTop=0;
  fill();api.refit()}
 // ---- doing something ----
 const flash=()=>{const f=$('#flash');f.classList.remove('on');void f.offsetWidth;f.classList.add('on')};
 const word=t=>t&&api.speak(t[1]||t[0].slice(1)),no=x=>{c.no=x;draw();shake=performance.now()};
 function act(a){
  if(!c)return;const s=c.steps?.[c.i];
  if(a==='close')return close();if(a==='map'){close();return api.show('karte')}if(a.startsWith('go:')){close();return api.go(a.slice(3))}
  if(a==='menu'){c={m:'menu'};draw();return voice()}if(a==='story')return story()&&choices(now().s.say,2);if(a==='mem')return c.mem&&choices([c.mem],3);if(a==='tasks')return tasks();if(a==='again')return voice();if(a==='placed')return placed();if(a.startsWith('win:')){const k=id;close();return api.win(a.slice(4),k)}
  if(a==='look'){c={m:'look',sel:-1,seen:[]};draw();return voice()}if(a.startsWith('w:')&&c.m==='look'){c.sel=+a.slice(2);if(!c.seen.includes(c.sel))c.seen.push(c.sel);draw();return api.speak(P[id].items[c.sel][1])}
  if(a==='ask'){c={m:'ask',q:-1,seen:[]};draw();return voice()}if(a.startsWith('q:')){c.q=+a.slice(2);if(!c.seen.includes(c.q))c.seen.push(c.q);draw();return voice()}
  if(a==='gift'){c={m:'do',i:-1,said:[],steps:[gift(NPC[id])],gift:1};return next()}
  if(a==='foto'){flash();api.hop();return bye(['Фо́то гото́во!','Foto fertig!'],['Улыба́емся! Отли́чное фо́то!','Bitte lächeln! Super Foto!'])}
  if(a==='find'){const its=api.words(5);c={m:'find',i:0,its,miss:0};draw();return voice()}if(a==='fsay')return voice();if(a==='fhelp'){c.miss++;return api.hint(c.its[c.i].h)}
  if(a==='fnext'){c.i++;c.ok=0;c.saw=null;api.unhint();if(c.its[c.i]){draw();return voice()}return bye(['Всё нашла́!','Alles gefunden!'],c.miss?['Молоде́ц! Ты всё нашла́!','Super! Du hast alles gefunden!']:['Ни одно́й оши́бки! Здо́рово!','Kein einziger Fehler! Toll!'])}
  if(a==='chat')return choices(P[id].scene);if(a==='quest'){const x=errand().steps[W.qa?.i||0];return choices([x.slice(1)],1)}
  if(a==='next'&&c.m==='chat'){c.i++;if(c.list[c.i]){Object.assign(c,{bad:[],ok:0,ord:shuf([0,1,2].slice(0,c.list[c.i][2].length))})}else{c.m='bye';if(c.quest===3)c.h=['Прия́тно поговори́ли!','Nett geplaudert!'];else if(c.quest===2){const r=onward();c.win=r.win;c.more=r.next?.at;c.h=r.end?[`Глава́ ${r.end} гото́ва!`,`Kapitel ${r.end} geschafft!`]:['Исто́рия идёт да́льше!','Die Geschichte geht weiter!']}else if(c.quest){const q=errand(),n=(W.qa?.i||0)+1;if(n>=q.steps.length){W.qa=null;(W.qd||=[]).push(q.id);c.win=q.reward;coin(c.win)}else{W.qa={id:q.id,i:n};c.more=due().id}if(c.more===id)c.more=0;if(WAYS(id)){W.at=id}keep()}else c.win=pay(id);api.cheer(who)}draw();return voice()}
  if(a==='next')return next();
  if(a.startsWith('t:')){const i=+a.slice(2);if(c.ok)return;
   if(c.m==='chat'){const o=c.list[c.i][2][i];api.speak(o[0]);if(o[1]){c.ok=i+1;api.hop()}else c.bad.push(i);return draw()}
   const q=gap();if(!i){c.ok=1;const x=q[0]+q[4][0][1]+q[2];c.said.push([x,c.bad.length>0]);draw();api.hop();return api.speak(x)}if(!c.bad.length)app?.err(...(c.tag||[id,P[id].name]),q,i);c.bad.push(i);draw();return voice()}
  if(c.m!=='do'||c.busy)return;
  if(a==='it')return api.speak(s.it[1]);
  if(a==='plus'&&c.n<5){c.n++;c.no='';if(s.max&&c.n>s.max){c.n=0;no(s.no);return voice()}drop=performance.now();draw();return api.speak(({1:{1:'одна́',2:'две'},2:{1:'одно́'}}[s.f]||{})[c.n]||CFN[c.n])}
  if(a==='minus'&&c.n){c.n--;c.no='';return draw()}
  if(a==='put'){if(s.free&&!c.n)return next();if(s.free||c.n===s.n){c.no='';c.m='say';draw();return api.hop()}return no(s.no||`Gebraucht werden ${s.n}, du hast ${c.n}.`)}
  if(a.startsWith('p:')){c.key=a.slice(2);const t=(s.its||[]).find(t=>t[2]===c.key);if(!t&&s.ok!==c.key)return;word(t);
   if(s.ok&&!s.ok.split(' ').includes(c.key))return no(s.no);
   c.no='';c.m='say';s.set?.(c,c.key);if(s.foto)flash();
   if(WEAR[c.key]){W.wear[HS.find(h=>h[0]===c.key)[5]]=c.key;keep();api.dress()}draw();return api.hop()}
  if(a.startsWith('d:')){const k=turn(c.car,a[2]);if(!k)return;c.off=dist(k)>dist(c.car);c.car=k;c.busy=1;draw();api.speak({l:'Поверни́те нале́во!',s:'Пря́мо!',r:'Поверни́те напра́во!'}[a[2]]);const me=c;
   setTimeout(()=>{if(c!==me)return;c.busy=0;if(!dist(k)){c.m='say';c.off=0}draw();if(c.off||c.m==='say')voice()},900)}}
 // ---- the shelf: own little scene, 1 unit = 50 px, seen straight from the front; the boards are tilted so that you look onto them ----
 const ts=new T.Scene(),tc=new T.OrthographicCamera(0,1,0,-1,-40,40),sun=new T.DirectionalLight('#fff3df',1.7),front=new T.DirectionalLight('#fff',.9),root=new T.Group();ts.environment=api.env;ts.environmentIntensity=.36;ts.add(new T.HemisphereLight('#fff','#c9a27c',.7),sun,sun.target,front,root);front.position.set(0,0,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=4;sun.shadow.bias=-.001;sun.shadow.normalBias=.02;
 const U=50,TILT=.36;let cells=[],drag=null,drop=0,shake=0,car=null;
 const clear=()=>{root.traverse(m=>m.geometry?.dispose());root.clear();cells=[];car=null};
 const bare=o=>{const d=[];o.traverse(m=>(m.isSprite||m.isLight)&&d.push(m));d.forEach(m=>m.removeFromParent());return o};
 const model=k=>k[0]==='#'?G(box(1.5,1.05,.12,'#fff',.05),at(Z.word(k.slice(1),1.3,.85,'#3a3580','#ffffff',.5),0,.525,.066)):bare(THING[k]());
 const sized=(o,w,h)=>{const b=new T.Box3().setFromObject(o,true),s=Math.min(w/(b.max.x-b.min.x),h/(b.max.y-b.min.y)),g=new T.Group();o.position.set(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);g.add(o);g.scale.setScalar(s);return g};
 const ZONE={plate:()=>at(sc(G(cyl(1,.8,.1,'#fff',48),at(cyl(.86,.86,.012,'#dfe9f2',48),0,.1)),2.25,1,.8),0,0),bed:()=>G(box(4.5,.3,1.5,'#7a5236',.12),[-.45,0,.45].map(z=>at(K.cap(.14,4,'#6b4630'),-2,.3,z,0,0,-Q))),
  pot:()=>G(cyl(1.25,1.15,1.0,'#e2574c',40),at(tor(1.25,.06,'#fff'),0,1,0,0,Q),at(cyl(1.2,1.2,.02,'#a8263f',36),0,.9),[-1,1].map(s=>at(tor(.22,.06,'#fff'),s*1.38,.75,0,0,Q))),goal:()=>G([-2.1,2.1].map(x=>at(cyl(.07,.07,1.6,'#fff',12),x,0,-.5)),at(cyl(.07,.07,4.34,'#fff',12),-2.17,1.6,-.5,0,0,-Q),Array.from({length:15},(_,i)=>at(cyl(.012,.012,1.6,'#fff',5),-1.96+i*.28,0,-.6)),[.3,.6,.9,1.2].map(y=>at(cyl(.012,.012,4.2,'#fff',5),-2.1,y,-.6,0,0,-Q)),box(4.6,.04,1.5,'#8cc46a',.02))};
 const BRIDGE=()=>G(at(box(3.4,.06,1.3,'#6fb9dd',.02)),at(sc(tor(1,.09,'#8f8a84',PI),1.35,.6,1),0,.05,.35),at(sc(tor(1,.09,'#8f8a84',PI),1.35,.6,1),0,.05,-.35),[-1.1,-.75,-.38,0,.38,.75,1.1].map(x=>at(box(.36,.08,.8,'#d5cfc4',.02),x,.05+.6*Math.sqrt(1-(x/1.35)**2)+.02,0,0,0,-x*.32)));
 function city(k){const X=i=>(i-1)*1.55,Y=j=>(j-1)*1.3,[tx,ty,ts,,,,f]=k.t,road=(w,d,x,z)=>at(box(w,.03,d,'#5b6072',.01),x,.1,z);car=new T.Group();car.add(sc(Z.car('#f6c62e',1),.34));car.position.set(X(k.x),.13,Y(k.y));car.rotation.y=Q+k.a;car.to=[X(k.x),Y(k.y),Q+k.a];
  return G(box(6.4,.1,3.9,'#9ed27b',.06),[0,1,2].map(i=>[road(.52,3.2,X(i),0),road(3.7,.5,0,Y(i))]),[-.5,.5].flatMap((a,i)=>[-.5,.5].map((b,j)=>at(sc(i===j?K.tree('#63ab52',null,.36):Z.block(['#f0b98f','#a9c3d6'][i],1.6,1.5+i*.5,1.3,2,2),i===j?.4:.34),a*1.55,.1,b*1.3))),
   at(cyl(.24,.24,.02,K.glow('#ffd43b',.6),24),X(tx),.13,Y(ty)),at(sized(f(),1.15,1.1),ts===1?2.55:-2.55,.1,Y(ty)),car)}
 const small=()=>innerHeight<640&&innerWidth<600;
 function fill(){
  clear();const s=c.steps?.[c.i],t=$('#tray');let L=[];
  if(s&&c.m==='do'){if(s.map)L=[{k:'map',span:4}];else if(s.put)L=[{k:'zone',z:'plus',span:3},{k:s.put[0],w:s.put[1],a:'plus',src:1,off:c.n>=5}];else if(!s.its.length)L=[{k:'bridge',w:'мост',a:'p:b'}];else{L=s.its.map(x=>({k:x[0],w:x[1],a:'p:'+x[2],z:s.it&&'p:'+x[2],key:x[2]}));if(s.it)L.push({k:s.it[0],w:s.it[1],a:'it',src:1,it:1})}}
  else if(s&&c.m==='say'){if(s.show)L=[{k:s.show[0],w:s.show[1]}];else if(s.map)L=[{k:'map',span:4}];else if(s.put)L=[{k:'zone',span:4}];else if(s.sc==='bridge')L=[{k:'bridge',w:'мост'}];else if(s.sc==='soup')L=[{k:'odd/g3-2'}];else{const x=s.its?.find(x=>x[2]===c.key);if(x)L=s.it?[{k:x[0],w:x[1]},{k:s.it[0],w:s.it[1]}]:[{k:x[0],w:x[1]}]}}
  if(c.m==='look')L=P[id].items.map((x,i)=>({k:x[0],w:x[1],a:'w:'+i}));
  if(c.m==='say'&&small()&&!s.map)L=[]; // on small phones the sentence needs the room
  t.hidden=!L.length;if(!L.length)return;
  const wide=t.parentElement.clientWidth>=640,n=L.some(x=>x.span)?4:L.length<=4?L.length:wide?L.length:4,rows=Math.ceil(L.reduce((a,x)=>a+(x.span||1),0)/n);
  t.style.gridTemplateColumns=`repeat(${n},1fr)`;t.dataset.rows=rows;t.classList.toggle('map',L[0].k==='map');
  t.innerHTML=L.map((x,i)=>{const in_=`${x.w?`<span lang="ru" class="${x.w.replace(/\u0301/g,'').length>8?'l':''}">${x.w}</span>`:''}`;return x.a?`<button class="cell ${x.src?'src':''} ${c.no&&x.key===c.key?'no':''}" data-c="${i}" data-a="${x.a}" ${x.off?'disabled':''} lang="ru" aria-label="${x.w||x.k.slice(1)}" ${x.it&&L.length===5&&n===4?'style="grid-column:1/-1"':''}>${in_}</button>`:`<div class="cell" data-c="${i}" style="grid-column:span ${x.span||1}" ${x.z?'data-zone="1"':''}>${in_}</div>`}).join('');
  L.forEach(x=>{const o=x.k==='map'?city(c.car):x.k==='zone'?zone(s):x.k==='bridge'?BRIDGE():model(x.k);o.updateMatrixWorld(true);const g=new T.Group();g.add(o);if(x.k!=='map'&&x.k!=='zone'){g.updateMatrixWorld(true);K.bake(g)}g.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});cells.push({...x,g})});
  lay()}
 const KIND={bed:'bed',pot:'pot',goal:'goal'};
 function zone(s){const k=KIND[s.to]||'plate',g=G(ZONE[k]()),top={plate:.11,bed:.34,pot:.9,goal:.05}[k],w=k==='pot'?.5:.82;
  for(let i=0;i<c.n;i++){const o=sized(model(s.put[0]),w*.95,k==='pot'?.62:.8),p=new T.Group();p.add(o);p.position.set((i-(c.n-1)/2)*(k==='pot'?.46:.88),top,k==='goal'?.2:k==='pot'?.15*(i%2):.1);p.userData={last:i===c.n-1&&c.m==='do',y:top};g.add(p)}
  g.userData.zone=k;return g}
 function lay(){ // put every model into the place of its button
  const t=$('#tray').getBoundingClientRect(),w=t.width/U,h=t.height/U;root.clear();root.add(at(box(w,h,.3,'#b07a4c',.12),w/2,-h,-4));const rows=new Map();
  const labs={};cells.forEach((x,i)=>{const e=$(`#tray [data-c="${i}"]`);labs[e.offsetTop]=Math.max(labs[e.offsetTop]||0,e.querySelector('span')?.offsetHeight||0)});
  cells.forEach((x,i)=>{const e=$(`#tray [data-c="${i}"]`),r=e.getBoundingClientRect(),lab=labs[e.offsetTop],cw=r.width/U,ch=r.height/U,key=Math.round(r.top-t.top),map=x.k==='map',til=map?.92:TILT,fl=-(r.bottom-t.top)/U+(map?ch*.5:lab/U+.5);
   if(!rows.has(key)){const s=new T.Group();s.position.set(0,fl,0);s.rotation.x=til;if(!map)s.add(at(box(w-.3,.16,2,'#e8bd8b',.06),w/2,-.16,0));root.add(s);rows.set(key,s)}
   const g=x.g,flat=x.k[0]==='#'||x.k==='zone'||map,o=new T.Group();g.rotation.y=flat?0:-.4;g.position.set(0,0,0);o.rotation.x=til;o.add(g);o.updateMatrixWorld(true);
   const b=x.k==='zone'?new T.Box3(new V(-2.5,-.3,-1),new V(2.5,1.5,1)).union(new T.Box3().setFromObject(o,true)):new T.Box3().setFromObject(o,true),up=map?ch*.47:ch-lab/U-.5-.12,s=Math.min((cw-(n1(cells)?.5:.2))/(b.max.x-b.min.x),up/b.max.y,(map?ch*.47:.44)/Math.max(.01,-b.min.y),1.9);
   o.scale.setScalar(s);o.rotation.x=0;o.position.set((r.left+r.width/2-t.left)/U-(b.min.x+b.max.x)/2*s,0,0);rows.get(key).add(o);x.o=o;x.home=o.position.clone();x.s=s});
  tc.left=0;tc.right=w;tc.top=0;tc.bottom=-h;tc.updateProjectionMatrix();sun.position.set(w/2+3,8,9);sun.target.position.set(w/2,-h/2,0);const S=Math.max(w,h)*.62+1;Object.assign(sun.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:-10,far:40});sun.shadow.camera.updateProjectionMatrix()}
 const n1=x=>x.length===1;
 function frame(t,dt){
  if(!c)return;if(car){const [x,z,a]=car.to,k=api.still?1:Math.min(1,dt*6);car.position.x+=(x-car.position.x)*k;car.position.z+=(z-car.position.z)*k;car.rotation.y+=(a-car.rotation.y)*k}
  cells.forEach((x,i)=>{if(!x.o)return;const d=drag?.i===i,j=(performance.now()-shake)/400,l=x.home;x.o.position.x=l.x+(d?drag.x:0)+(x.key&&x.key===c.key&&c.no&&j<1?Math.sin(j*24)*.12*(1-j):0);x.o.position.y=d?drag.y+.25:x.src&&!x.off&&!api.still?Math.abs(Math.sin(t*2.2))*.07:0;x.o.position.z=d?2.5:0;
   if(x.k==='zone')x.g.children[0].children.forEach(p=>{if(p.userData.last){const k=Math.min(1,(performance.now()-drop)/260);p.scale.setScalar(.3+.7*k)}})})}
 function render(R){const t=$('#tray');if(!c||t.hidden||!cells.length)return;const r=t.getBoundingClientRect(),H=innerHeight;R.autoClear=false;R.clearDepth();R.setViewport(r.left,H-r.bottom,r.width,r.height);R.setScissor(r.left,H-r.bottom,r.width,r.height);R.setScissorTest(true);R.render(ts,tc);R.setScissorTest(false);R.setViewport(0,0,innerWidth,H);R.autoClear=true}
 // ---- tapping and dragging on the shelf ----
 let down=null,skip=0;const tray=$('#tray');
 tray.addEventListener('pointerdown',e=>{const b=e.target.closest('.src');if(b&&!b.disabled&&c?.m==='do'){down={i:+b.dataset.c,x:e.clientX,y:e.clientY};safe(()=>b.setPointerCapture(e.pointerId))}});
 tray.addEventListener('pointermove',e=>{if(!down)return;const x=e.clientX-down.x,y=e.clientY-down.y;if(!drag&&Math.hypot(x,y)<8)return;drag={i:down.i,x:x/U,y:-y/U/Math.cos(TILT)};const h=over(e);tray.querySelectorAll('.cell').forEach(q=>q.classList.toggle('over',q===h))});
 const over=e=>[...tray.querySelectorAll('.cell')].find((q,i)=>{const r=q.getBoundingClientRect();return cells[i]?.z&&e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom});
 const end=e=>{const d=drag;down=drag=null;if(!d)return;skip=performance.now();tray.querySelectorAll('.over').forEach(q=>q.classList.remove('over'));const h=e.type==='pointerup'&&over(e);if(h)act(cells[+h.dataset.c].z)};tray.addEventListener('pointerup',end);tray.addEventListener('pointercancel',end);
 $('#talk').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&performance.now()-skip>250)act(b.dataset.a)});
 addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 return {open,close,act,found,solo,put,get far(){return c?.m==='find'||c?.m==='put'},frame,render,draw:()=>c&&draw(),lay:()=>c&&cells.length&&(fill(),0),get on(){return !!c},get state(){return c},get who(){return who},cells:()=>cells}}
// ---- clothes of the hen: they stay on in every room ----
export function dress(hen){hen.traverse(m=>{if(m.userData.cloth)m.userData.old=1});const d=[];hen.traverse(m=>m.userData.old&&d.push(m));d.forEach(m=>m.removeFromParent());let head;hen.traverse(m=>{if(m.userData.head)head=m});
 for(const k of Object.values(W.wear).filter(k=>WEAR[k])){const [f,s,x,y,z,h]=WEAR[k],g=new T.Group();g.add(f());g.updateMatrixWorld(true);K.bake(g);g.scale.setScalar(s);g.position.set(x,y,z);g.userData.cloth=1;g.traverse(m=>{if(m.isMesh){m.userData.it=hen;m.castShadow=true}});(h?head:hen).add(g)}}
