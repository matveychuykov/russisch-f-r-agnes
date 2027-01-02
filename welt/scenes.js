import {over} from './story.js';import {roomThings,foto} from './things3.js';import {phone as phoneM} from './kit2.js';import * as K from './kit.js';import {bookC} from './kit2.js';
const {G,at,sc,box,flat,cyl,sph,tor,tube,lathe,pic,live,canvas,text,F,T}=K,PI=Math.PI,Q=PI/2;
const WO='#c98d55',WD='#a8703f',WL='#e0b07a',CR='#fbf3e4';
// floor slab with two walls; the open sides face the camera
const shell=(floor,wallT,skirt=CR,h=5.6)=>{const wm=()=>K.tmat(wallT());const a=wm(),b=wm();return G(at(box(11,.5,11,WD,.16),-.1,-.62,-.1),at(flat(10.3,.12,10.3,floor),0,-.12,0),
 at(flat(.3,h,10.3,a),-5.15,0,0),at(flat(10.3,h,.3,b),0,0,-5.15),at(box(.44,.2,10.6,skirt,.05),-5.14,h-.04,0),at(box(10.6,.2,.44,skirt,.05),0,h-.04,-5.14),at(box(.1,.34,9.9,skirt,.03),-4.97,0,.05),at(box(9.9,.34,.1,skirt,.03),.05,0,-4.97))};
const paper=(bg,ln,dot,wains)=>()=>canvas(1024,576,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);if(ln)for(let x=0;x<w;x+=64){g.fillStyle=ln;g.fillRect(x,0,30,h)}if(dot)for(let y=0;y<9;y++)for(let x=0;x<16;x++){const X=x*64+(y%2)*32+16,Y=y*64+20;g.fillStyle=dot;for(let k=0;k<4;k++){g.beginPath();g.ellipse(X+Math.cos(k*Q)*7,Y+Math.sin(k*Q)*7,6,4,k*Q,0,7);g.fill()}}if(wains){g.fillStyle=wains;g.fillRect(0,h*.68,w,h);g.fillStyle='#ffffff40';for(let x=0;x<w;x+=52)g.fillRect(x,h*.7,3,h);g.fillStyle=CR;g.fillRect(0,h*.665,w,10)}});
const rug=(r,a,b,c)=>{const t=canvas(512,512,g=>{const d=(R,f)=>{g.fillStyle=f;g.beginPath();g.arc(256,256,R,0,7);g.fill()};d(256,a);d(226,CR);d(214,b);d(150,CR);d(140,a);for(let i=0;i<18;i++){g.save();g.translate(256,256);g.rotate(i*PI/9);g.fillStyle=c;g.beginPath();g.ellipse(182,0,15,9,0,0,7);g.fill();g.fillStyle=CR;g.beginPath();g.ellipse(100,0,18,8,0,0,7);g.fill();g.restore()}d(48,c);d(26,CR)}),o=new T.Mesh(new T.CircleGeometry(r,48),K.tmat(t,{roughness:1}));o.receiveShadow=true;o.rotation.x=-Q;return G(cyl(r+.04,r+.06,.03,a,48),at(o,0,.034,0,0,-Q))};
const art=(k)=>canvas(256,192,(g,w,h)=>{const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},C=(c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},P=(c,...p)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));g.fill()};
 if(k==='berg'){R('#bfe0ee',0,0,w,h);C('#ffd76a',200,45,22);P('#8fa9bd',[0,150],[80,40],[170,150]);P('#fff',[55,74],[80,40],[108,75],[82,86]);P('#7391a8',[90,160],[185,70],[256,150],[256,192],[90,192]);R('#8dbf7a',0,145,w,60)}
 if(k==='spb'){R('#f7c9c2',0,0,w,h);R('#7fb0cf',0,140,w,60);R('#e6c067',60,70,50,72);P('#e6c067',[76,72],[85,8],[94,72]);R('#d99a7c',120,92,110,50);for(let i=0;i<6;i++)R('#fff5',128+i*17,104,9,26);C('#fff8',200,40,14)}
 if(k==='blume'){R('#fdf0d8',0,0,w,h);for(const [x,y,c] of [[85,80,'#e8697c'],[140,60,'#f2b33d'],[180,95,'#7c8fd6']]){g.strokeStyle='#5f9e55';g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.lineTo(130,175);g.stroke();for(let i=0;i<6;i++)C(c,x+Math.cos(i*1.05)*17,y+Math.sin(i*1.05)*17,12);C('#fff3c0',x,y,10)}R('#6fa9b0',105,140,50,48)}
 if(k==='karte'){R('#d7ead0',0,0,w,h);g.strokeStyle='#8cc3df';g.lineWidth=18;g.beginPath();g.moveTo(-5,60);g.bezierCurveTo(90,10,110,170,262,120);g.stroke();g.strokeStyle='#fff';g.lineWidth=6;[[0,120,256,40],[60,0,120,192],[190,0,170,192],[0,170,256,160]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()});for(const [x,y,c] of [[40,35,'#e2574c'],[150,55,'#4f46e5'],[215,90,'#f2b63c'],[90,150,'#e2574c'],[205,165,'#4f46e5']]){C(c,x,y,10);C('#fff',x,y,4)}}});
const board=(w,h,title,rows,c=WO)=>{const t=text(Math.round(w*220),Math.round(h*220),'#24392f',(g,W,H)=>{F(g,W*.12,'#ffd76a',800);g.textAlign='center';g.fillText(title,W/2,H*.13);rows.forEach(([a,b],i)=>{const y=H*(.3+i*.64/rows.length);F(g,W*.085,'#fff',600);g.textAlign='left';g.fillText(a,W*.08,y);g.textAlign='right';g.fillText(b,W*.92,y)})});return G(at(box(w+.16,h+.16,.1,c,.04),0,0,0),at(pic(w,h,t,{roughness:1}),0,h/2+.08,.056))};
const row=(n,dx,f)=>Array.from({length:n},(_,i)=>at(f(i),(i-(n-1)/2)*dx));
const matr=(s=1,c='#d9483f')=>sc(G(lathe([[0,0],[.16,0],[.21,.16],[.19,.3],[.13,.38],[.15,.48],[.1,.58],[0,.61]],c),at(sc(sph(.1,'#f9dcc0',18),1,1,.5),0,.47,.112),at(sc(sph(.09,'#7a4a2a',14),1.05,.5,.5),0,.535,.118),[-1,1].map(x=>[K.eye(x*.035,.475,.157,.012),at(sc(sph(.018,'#f0978a',8),1,.7,.4),x*.056,.447,.15)]),at(sc(sph(.012,'#c23b3b',8),1.5,.8,.5),0,.43,.155),at(sc(sph(.11,'#ffd76a',14),1,1.2,.4),0,.2,.165),at(sph(.035,'#5aa8a0',8),0,.2,.215)),s);
const book3=()=>G(at(box(.34,.04,.46,'#5d86c4',.015),-.17,0,0,0,0,.08),at(box(.34,.04,.46,'#5d86c4',.015),.17,0,0,0,0,-.08),at(box(.3,.04,.42,CR,.01),-.16,.035,0,0,0,.08),at(box(.3,.04,.42,CR,.01),.16,.035,0,0,0,-.08));
// put(id, object, x, y, z, turn, word, german, options)
export const SC={
zimmer:{ru:'Ко́мната',de:'Zimmer',win:[-2.05,.85,2.4,4.45],hen:[.6,2.2],shaft:[-4.8,-.4,3.2],build(put){
 put('_',shell(K.wood('#dba873','#cf9a64',[2,2],8),paper('#f3e1c9','#f6e8d5','#e4b79a','#a9c4b5')),0,0,0);
 put('rug',rug(2.25,'#d98a78','#8fb5a5','#f1c27d'),.35,0,.9,0,'ковёр','Teppich',{walk:1});
 put('window',K.windowW(3.1,2.3),-4.99,2.25,-.6,Q,'окно́','Fenster');
 put('desk',G([-1.3,1.3].map(x=>at(box(.12,1.36,1.1,WD,.03),x,0)),at(box(2.9,.12,1.25,WO,.05),0,1.36),[.2,.62,1].map(y=>at(box(1,.34,.06,WL,.03),.75,y-.06,.56)),[.2,.62,1].map(y=>at(sph(.045,'#f7ead0',10),.75,y+.1,.61))),-4.3,0,-.6,Q,'стол','Tisch');
 put('laptop',G(box(.85,.05,.56,'#cfd6de',.02),at(G(box(.85,.56,.04,'#cfd6de',.02),at(pic(.77,.47,text(320,200,'#fff',(g,w,h)=>{g.fillStyle='#8b2ff0';g.fillRect(0,0,w,50);F(g,30,'#fff',800);g.fillText('Я́годка',18,27);g.fillStyle='#fff';g.fillRect(190,14,112,22);['#e2574c','#4f7fd8','#f2b63c','#5aa874'].forEach((c,i)=>{g.fillStyle='#f1eaff';g.fillRect(14+i*75,64,66,84);g.fillStyle=c;g.beginPath();g.arc(47+i*75,106,22,0,7);g.fill();g.fillStyle='#c026d3';g.fillRect(14+i*75,160,46,12)})}),{emissive:'#ffffff',emissiveIntensity:.12}),0,.28,.024)),0,.04,-.27,0,-.28),at(box(.76,.01,.3,'#59626e',.005),0,.048,-.05)),-4.3,1.48,-.45,Q,'компью́тер','Computer',{open:'shop'});
 put('phone',at(sc(phoneM(),.36),0,.03,.16,0,-Q),-3.92,1.48,-1.32,Q+.3,'телефо́н','Handy',{open:'phone'});
 put('dlamp',G(cyl(.17,.19,.05,'#5aa8a0'),tube([[0,.04,0],[-.05,.35,0],[.08,.62,0]],.022,'#5aa8a0',12),at(lathe([[.07,.16],[.19,0],[.17,0],[.05,.16]],'#5aa8a0'),.12,.5,0,0,0,.35),at(sph(.07,K.bulb(),12),.12,.53)),-4.45,1.48,-1.6,.5,'ла́мпа','Lampe',{lamp:1});
 put('mug',G(K.cup('#f0c04a'),at(K.steam(2,.55),0,.25)),-4.05,1.48,.3,.4,'кру́жка','Häferl');
 put('pens',G(cyl(.11,.1,.24,'#7c8fd6'),[['#e2574c',.2],['#f2b63c',-.15],['#5aa874',.05]].map(([c,a],i)=>at(cyl(.02,.02,.42,c,8),(i-1)*.045,.04,0,0,a*.4,a))),-4.6,1.48,.55,0,'карандаши́','Bleistifte');
 put('cat',sc(K.cat(),.74),-4.55,2.19,.42,Q*.9,'ко́шка','Katze',{a:'purr'});
 put('sillp',sc(K.plant(.4,'#e58f7b'),.42),-4.66,2.19,-1.6,0);
 put('chair',K.chair(WL,'#8fb5a5'),-2.75,0,-.75,-Q-.25,'стул','Sessel');
 put('bstack',K.bstack(4),-4.35,0,1.55,.6,'кни́ги','Bücher');
 put('armchair',K.armchair(),-3.75,0,3.3,Q-.25,'кре́сло','Fauteuil');
 put('plant2',K.plant(1.25),-4.35,0,-3.2,0,'расте́ние','Pflanze');
 put('clock',K.clock(.5),-4.98,3.9,2.9,Q,'часы́','Uhr');
 put('pic1',K.frame(.95,.72,art('blume')),-4.99,2.35,3.4,Q,'карти́на','Bild');
 over()?put('foto',K.frame(.72,.55,foto()),-4.99,2.5,2.2,Q,'сва́дебное фо́то','Hochzeitsfoto'):put('pic4',K.frame(.72,.55,art('berg')),-4.99,2.5,2.2,Q);
 put('shelf',G(at(box(2.3,.14,.75,WO),0,0),[-1,1].map(s=>at(box(.13,3.7,.75,WO),s*1.1,0)),at(box(2.1,3.6,.06,WD,.01),0,.05,-.33),[.95,1.85,2.75,3.6].map(y=>at(box(2.2,.1,.72,WO,.03),0,y)),at(K.books(9,.66,1),-.35,.15),[['Лев','#d9695f'],['Га́лка','#5d86c4'],['Дед','#5aa874']].map(([t,c],i)=>at(sc(bookC(t,c),.66),-.78+i*.52,1.95,.12,0,-.1)),at(K.books(5,.6,3),-.65,1.05),at(matr(1),.25,1.05,.05),at(matr(.75,'#5d86c4'),.58,1.05,.1),at(matr(.55,'#5aa874'),.84,1.05,.12),at(K.books(2,.62,5),.86,1.95),at(K.bstack(2,2),-.55,2.85),at(sph(.24,'#7fb5d6'),.45,3.18,0),at(tor(.27,.02,'#c9935c'),.45,3.18,0,0,0,.4),at(cyl(.15,.17,.08,WD),.45,2.85)),-3,0,-4.5,0,'кни́жная по́лка','Bücherregal',{open:'shelf'});
 put('lamp',K.lamp(),-1.25,0,-4.35,0,'торше́р','Stehlampe',{lamp:1});
 put('map',K.frame(2,1.4,art('karte')),.45,2.75,-4.99,0,'ка́рта','Karte',{go:'karte'});
 put('chest',G(box(1.7,.95,.85,'#e9d3b0'),at(box(1.82,.1,.95,WO),0,.95),[0,1].flatMap(i=>[0,1].map(j=>[at(box(.74,.36,.05,CR,.03),(i-.5)*.8,.1+j*.42,.43),at(sph(.04,WD,10),(i-.5)*.8,.28+j*.42,.48)]))),.45,0,-4.4,0,'комо́д','Kommode');
 put('flowers',sc(K.flowers(['#e8697c','#ffd25e','#fff','#f08fa8','#a98fd6']),1.15),.95,1.05,-4.35,0,'цветы́','Blumen');
 put('radio',G(at(box(.72,.46,.3,'#d9695f',.08)),at(cyl(.15,.15,.03,CR),-.17,.23,.14,0,Q),at(cyl(.1,.1,.03,'#5a3b2b'),-.17,.23,.155,0,Q),[0,1].map(i=>at(cyl(.045,.045,.05,CR,12),.12+i*.14,.14,.14,0,Q)),at(box(.26,.11,.03,K.glow('#ffdf9a',.5),.01),.19,.27,.14),at(cyl(.012,.012,.5,'#8a8f96',6),.28,.44,0,0,0,-.4)),.15,1.05,-4.4,.12,'ра́дио','Radio',{a:'notes'});
 put('tvt',G(box(1.9,.1,.85,WO),at(box(1.9,.1,.85,WO),0,.68),[-1,1].map(s=>at(box(.1,.72,.8,WO),s*.9,0)),at(K.books(6,.44,2),-.45,.1,.05),at(basket2(),.4,.1,.05)),2.85,0,-4.35);
 put('tv',G(at(box(1.4,1.1,.6,'#b56a43',.14),0,.16),[-1,1].map(s=>at(cyl(.045,.03,.18,WD,8),s*.5,0)),at(box(.98,.8,.06,'#3a2a24',.1),-.15,.32,.29),tvs(),[0,1].map(i=>at(cyl(.07,.07,.06,CR,16),.52,.72-i*.22,.29,0,Q)),[0,1,2].map(i=>at(box(.17,.025,.02,'#7d452a',.005),.52,.28+i*.06,.305)),[-1,1].map(s=>at(cyl(.014,.014,.6,'#8a8f96',6),s*.03,1.24,0,0,0,s*-.45))),2.85,.78,-4.35,0,'телеви́зор','Fernseher',{open:'tv'});
 put('wshelf',G(K.shelfW(2),at(sc(K.plant(.35,'#8fc0cf'),.42),-.7,.09,.25),at(K.books(5,.46,4),0,.09,.24),at(K.clock&&matr(.7,'#e59a6b'),.62,.09,.24)),2.85,3.55,-5,0,'по́лка','Regal');
 put('guitar',G(at(sc(sph(.34,'#d8934a',24),1,1,.3),0,.34),at(sc(sph(.25,'#d8934a',24),1,1,.34),0,.78),at(cyl(.1,.1,.01,'#4a2a18'),0,.62,.085,0,Q),at(box(.11,1.1,.06,'#6b4226',.02),0,.95),at(box(.17,.24,.05,'#4a2a18',.02),0,2),at(box(.22,.05,.05,'#4a2a18',.01),0,.3,.1)),4.35,0,-4.62,-.15,'гита́ра','Gitarre',{a:'notes',rx:-.1});
 put('bear',K.bear(),4.35,0,-2.75,-.7,'ми́шка','Teddybär');
 put('table',G(K.table(.78,1.15),at(cyl(.5,.5,.012,'#fff',32),0,1.15)),3.55,0,.5,0);
 put('samovar',sc(K.samovar(),.68),3.55,1.16,.42,.2,'самова́р','Samowar',{a:'steam'});
 put('cups',G(at(G(K.saucer(),at(K.cup('#fff'),0,.03)),-.46,0,.24),at(G(K.saucer(),at(K.cup('#fff'),0,.03)),.46,0,.24,2),at(K.bublik(),0,0,.56)),3.55,1.165,.42,0,'чай','Tee');
 put('basket',G(K.basketW(.68,.42),at(sc(sph(.52,'#f6c9c3'),1,.34,1),0,.24),at(sc(sph(.3,'#fff6e8'),1,.45,1),.1,.36)),2.95,0,3.45,0,'корзи́нка для ку́рицы','Körbchen für die Henne',{open:'hshop'});
 put('boots',G([-1,1].map(s=>at(G(at(cap2(.16,.5,'#8d8579')),at(sc(sph(.17,'#8d8579'),1,.75,1.5),0,.13,.13),at(tor(.15,.03,'#d9544a'),0,.62,0,0,Q)),s*.2,0))),4.45,0,2.35,-.6,'ва́ленки','Filzstiefel');
 put('book',book3(),-.55,.06,1.75,.5,'кни́га','Buch',{walk:1});
 put('ball',K.sph(.27,'#e2574c'),1.75,.3,.05,0,'мяч','Ball',{a:'hop'});
 put('gift',G(box(.75,.6,.75,'#7c8fd6',.05),at(box(.82,.13,.82,'#8fa1e2',.04),0,.56),at(box(.14,.7,.84,'#ffd76a',.02)),at(box(.84,.7,.14,'#ffd76a',.02)),[-1,1].map(s=>at(tor(.13,.04,'#ffd76a'),s*.13,.8,0,0,0,s*.5))),-1.75,0,4.1,.35,'пода́рок','Geschenk',{a:'hop'});
 put('train',G(at(G(box(.5,.14,.28,'#5aa8a0',.04),at(cyl(.11,.11,.32,'#5aa8a0',18),.2,.24,0,0,0,Q),at(box(.2,.3,.28,'#d9695f',.03),-.14,.13),at(cyl(.04,.06,.14,'#3f4f57'),.13,.33)),.0,.07),[[.55,'#f2b63c'],[1.05,'#7c8fd6']].map(([x,c])=>at(G(box(.38,.2,.28,c,.04),[-1,1].map(s=>at(sph(.07,['#e2574c','#5aa874'][(s+1)/2],12),s*.09,.22))),-x,.07)),[.15,-.15,-.43,-.67,-.93,-1.17].flatMap(x=>[-1,1].map(z=>at(cyl(.07,.07,.04,'#3f4f57',16),x,.07,z*.14-.02,0,Q)))),1.35,0,4.2,.1,'по́езд','Zug',{a:'hop'});
 put('blocks',G(at(box(.3,.3,.3,'#e2574c',.03)),at(box(.3,.3,.3,'#f2b63c',.03),.36,0,.06,.3),at(box(.3,.3,.3,'#5f93b5',.03),.16,.31,.02,.2)),-.6,0,4.3,.3,'ку́бики','Bauklötze',{a:'hop'});
 put('pouf',G(at(sc(sph(.52,'#f1c27d'),1,.62,1),0,.32),at(sph(.06,CR,10),0,.64)),-2.2,0,1.9,0,'пуф','Hocker');
 put('g1',K.garland([-4.9,5.25,4.7],[-4.9,5.25,-4.7],15,.16),0,0,0);put('g2',K.garland([-4.7,5.25,-4.9],[4.8,5.25,-4.9],15,.35),0,0,0);
 roomThings(put);
 return {lights:[[-1.25,3,-4],[-4.1,2.2,-1.5],[3,4.5,-2]],bounds:5}}},
cafe:{ru:'Кафе́',de:'Café',hen:[.2,.6],shaft:[-4.8,1,3.6],build(put){
 put('_',shell(K.tmat(canvas(512,512,g=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#f1e3cf':'#c98f76';g.fillRect(i*64,j*64,64,64);g.strokeStyle='#8a5a4433';g.lineWidth=2;g.strokeRect(i*64,j*64,64,64)}}),{roughness:.45}),paper('#3f7a70','#478479',null,'#2f5f58'),'#e9cfa4'),0,0,0);
 put('window',K.windowW(3.6,2.5,'#e7c27a'),-4.99,2.1,.9,Q,'окно́','Fenster');
 put('back',G(box(6,1.5,.85,'#2f5f58',.04),at(box(6.1,.12,.95,WL,.04),0,1.5),[-2.4,-1.2,0,1.2,2.4].map(x=>[at(box(1.06,1.15,.05,'#3f7a70',.03),x,.16,.43),at(sph(.045,'#e7b64a',10),x+.38,.8,.47)])),1.75,0,-4.5);
 put('coffee',G(box(1.5,.18,.75,'#c9503f',.05),at(box(1.5,.85,.5,'#c9503f',.08),0,.1,-.12),at(box(1.56,.14,.78,'#e9edf0',.05),0,.95),at(box(1.3,.08,.5,'#a9b2ba',.02),0,.17,.1),[-.35,.35].map(x=>G(at(cyl(.1,.1,.13,'#a9b2ba'),x,.62,.2),at(cyl(.03,.03,.34,'#3a2a20',8),x,.66,.25,0,Q),at(K.cup('#fff'),x,.24,.22))),at(cyl(.1,.1,.03,CR),0,.72,.135,0,Q),row(4,.3,()=>K.cup('#f0c04a')).map(o=>(o.position.y=1.08,o)),at(steam1(),0,1.1)),.1,1.62,-4.5,0,'кофемаши́на','Kaffeemaschine',{a:'steam'});
 put('grinder',G(box(.42,.5,.42,'#4a3a30',.05),at(lathe([[0,0],[.14,0],[.24,.42],[0,.42]],K.glass),0,.5),at(cyl(.17,.12,.26,'#5a3420'),0,.52),at(cyl(.25,.25,.05,'#4a3a30'),0,.92)),1.3,1.62,-4.5,0,'ко́фе','Kaffee');
 put('jars',G(['#8a4b2a','#d98b3a','#5f9e55','#c9425a'].map((c,i)=>at(K.jar(c),i*.36-.54))),2.5,1.62,-4.6,0,'ба́нки','Gläser');
 put('plates',G([0,1,2,3,4].map(i=>at(cyl(.3,.2,.045,i%2?'#dbe9f4':'#fff'),0,i*.05))),3.65,1.62,-4.5,0,'таре́лки','Teller');
 put('teap',K.pot('#e9b4a8'),4.3,1.62,-4.5,.5,'ча́йник','Teekanne');
 put('sh1',G(K.shelfW(3,.45,WL),row(6,.44,i=>at(K.cup(['#f4a7a0','#fff','#f0c04a','#8fc0cf'][i%4]),0,0)).map(o=>(o.position.set(o.position.x,.09,.24),o))),3.2,3.1,-5,0,'ча́шки','Tassen');
 put('sh2',G(K.shelfW(3,.45,WL),at(K.books(5,.44,2),-1,.09,.24),at(sc(K.plant(.35,'#f2efe8'),.42),-.2,.09,.25),at(K.jar('#eba52c'),.3,.09,.24),at(K.jar('#c9425a'),.65,.09,.24),at(matr(.68),1.1,.09,.25)),3.2,4.1,-5,0,'по́лка','Regal');
 put('menu',board(2,1.7,'Меню́',[['Капучи́но','250'],['Чай','150'],['Торт','300'],['Пирожо́к','90']]),.3,3.2,-4.93,0,'меню́','Speisekarte');
 put('olga',K.person({top:'#8b3a4a',apron:'#fff',hair:'#6b3f2a',tail:1}),1.95,0,-3.45,.5,'О́льга','Olga, Kellnerin',{a:'hello',say:'Здра́вствуйте!'});
 put('counter',G(box(6,1.55,.95,WO,.05),at(box(6.2,.13,1.15,'#f3e6d0',.05),0,1.55),[-2.4,-1.2,0,1.2,2.4].map(x=>at(box(1,1.1,.05,WL,.04),x,.22,.47)),at(box(6,.14,.98,WD,.03))),1.75,0,-2.25,0,'прила́вок','Theke');
 put('display',G(at(box(2.2,.1,.8,WD,.03)),at(box(2.2,.05,.72,'#dfe8ea',.01),0,.5),[-1,1].flatMap(s=>[at(flat(.02,.86,.7,K.glass),s*1.07,.1),[-1,1].map(z=>at(box(.05,.95,.05,WL,.01),s*1.07,.05,z*.37))]),at(box(2.2,.05,.8,WL,.02),0,.97),at(flat(2.1,.86,.02,K.glass),0,.1,.38),at(K.cake(),-.72,.1),at(K.cake('#8a5236',1),.02,.1),at(K.cake('#f6e3a8',1),.72,.1),row(4,.48,()=>K.croissant()).map(o=>(o.position.y=.55,o))),-.05,1.68,-2.25,0,'то́рты','Torten');
 put('register',G(box(.62,.34,.55,'#5aa8a0',.06),at(box(.58,.3,.09,'#5aa8a0',.04),0,.34,-.15,0,-.3),at(box(.42,.17,.03,K.glow('#ffdf9a',.5),.01),0,.42,-.11,0,-.3),[0,1,2].flatMap(i=>[0,1].map(j=>at(box(.1,.04,.09,CR,.015),(i-1)*.15,.33,.04+j*.13)))),3.25,1.68,-2.25,0,'ка́сса','Kassa');
 put('dome',G(lathe([[0,0],[.2,0],[.05,.05],[.05,.2],[.36,.24],[0,.24]],'#fff'),[0,1,2,3].map(i=>at(K.bun(),Math.sin(i*Q)*.16,.24,Math.cos(i*Q)*.16)),at(K.bun(),0,.36),at(new T.Mesh(new T.SphereGeometry(.35,24,12,0,7,0,Q),K.glass),0,.25),at(sph(.045,'#fff',10),0,.62)),4.2,1.68,-2.25,0,'пирожки́','Piroggen');
 [[-1.25],[1.9],[4.1]].forEach(([x],i)=>put('pend'+i,K.wallLamp(1.2),x,4.75,-5,0,i===1?'ла́мпа':'','Lampe',{lamp:1}));
 const set=(n,x,z,o)=>put(n,G(K.table(.72,1.35),at(cyl(.52,.52,.012,'#fff',32),0,1.35),o),x,0,z,0,n==='t1'?'стол':'','Tisch');
 set('t1',-3.55,-.55,[at(sc(K.flowers(),.75),-.2,1.36,-.25),at(G(K.saucer(),at(K.cup('#fff'),0,.03)),.3,1.36,.1),at(steamAt(),.3,1.62,.1)]);
 set('t2',-3.55,3,[at(sc(K.flowers(['#a98fd6','#fff','#f08fa8']),.75),-.25,1.36,0),at(G(cyl(.27,.2,.03,'#fff'),at(K.croissant(),0,.03)),.25,1.36,.25),at(G(K.saucer(),at(K.cup('#8fc0cf'),0,.03)),.28,1.36,-.33)]);
 [[-3.55,-1.9,0],[-3.55,.8,PI],[-3.55,1.72,0],[-3.55,4.35,PI]].forEach(([x,z,r],i)=>put('ch'+i,K.chair(WL,i%2?'#e58f7b':'#f0c04a'),x,0,z,r,i?'':'стул','Sessel'));
 put('rug',rug(1.75,'#b5574a','#e7c27a','#3f7a70'),1.8,0,2,0,'ковёр','Teppich',{walk:1});
 put('t3',G(K.table(.8,1.35),at(cyl(.58,.58,.012,'#f7d9d3',32),0,1.35),at(K.pot('#fff'),-.15,1.36,-.2),at(G(K.saucer(),at(K.cup(),0,.03)),.38,1.36,.15),at(G(cyl(.27,.2,.03,'#fff'),at(sc(K.cake('#f7b7c0',1),.55),0,.03)),-.2,1.36,.37)),1.8,0,2,0);
 put('ch5',K.chair(WL,'#8fb5a5'),.35,0,2,Q);put('ch6',K.chair(WL,'#8fb5a5'),3.25,0,2,-Q);
 put('aboard',G([-1,1].map(s=>at(G(board(.85,1.1,s>0?'Сего́дня':'Ко́фе',s>0?[['Борщ','220'],['Блины́','180']]:[['Ла́тте','270']])),0,.05,s*.24,s>0?0:PI,-.17))),4.1,0,-.35,.35,'вы́веска','Schild');
 put('coat',G(lathe([[0,0],[.36,0],[.3,.07],[.05,.12],[0,.12]],WD),cyl(.045,.05,3.1,WD,12),[0,1,2,3].map(i=>at(tube([[0,0,0],[.2,.05,0],[.3,.2,0]],.025,WD,8),0,2.75,0,i*Q)),at(sc(sph(.26,'#d9695f',18),.9,1.9,.55),.34,2.3),at(sph(.2,'#7c8fd6',16),-.3,2.95)),-2.5,0,-4.4,.5,'ве́шалка','Garderobe');
 put('plant',K.plant(1.7),-4.3,0,-4.25,0,'расте́ние','Pflanze');put('plant3',sc(K.plant(.6,'#e58f7b'),.8),4.4,0,4.4,0);
 put('pic2',K.frame(1.1,.82,art('spb')),-4.99,2.9,-3.05,Q,'карти́на','Bild');put('pic3',K.frame(.7,.52,art('berg')),-4.99,3.3,4.1,Q);
 put('umb',G(cyl(.22,.19,.6,'#8fa0ad'),[['#d9544a',-.1],['#f0c04a',.12]].map(([c,a])=>G(at(cone2(c),a*.6,.25,0,0,0,-a),at(tor(.07,.018,WD,PI),a*.6+a*1+.0,1.2,0)))),4.45,0,1.05,0,'зонт','Regenschirm');
 put('gram',G(at(box(.95,.95,.8,WD,.05)),at(box(1.05,.08,.9,WO,.03),0,.95),at(K.books(5,.42,3),0,.22,.2),at(G(box(.56,.2,.56,'#b5574a',.04),at(cyl(.22,.22,.03,'#2d2320'),0,.2),at(cyl(.07,.07,.035,'#ffd25e'),0,.2),tube([[.2,.2,-.2],[.2,.5,-.25],[.12,.62,-.12]],.03,'#d9a441',12),at(new T.Mesh(new T.ConeGeometry(.34,.5,24,1,true),new T.MeshStandardMaterial({color:'#d9a441',metalness:.5,roughness:.35,side:T.DoubleSide})),-.02,.8,.08,0,-2.2)),0,1.04)),.35,0,4.35,PI,'му́зыка','Musik',{a:'notes'});
 put('cat',K.cat('#8f97a8','#fff'),-1.4,0,3.9,.6,'ко́шка','Katze',{a:'purr'});
 put('g1',K.garland([-4.9,5.3,4.7],[-4.9,5.3,-4.7],15,.16,['#ffd25e']),0,0,0);
 return {lights:[[-1.25,4.1,-3.7],[4.1,4.1,-3.7],[-3.5,3.6,1.2]],bounds:5}}},
markt:{ru:'Ры́нок',de:'Markt',out:1,hen:[.3,1.9],build(put){
 put('_',G(at(box(11,.5,11,'#8f7558',.2),0,-.62,0),at(flat(10.5,.12,10.5,K.tmat(canvas(512,512,(g)=>{g.fillStyle='#b8aa98';g.fillRect(0,0,512,512);const r=K.rnd;for(let j=0;j<12;j++)for(let i=0;i<9;i++){const v=r()*18-9|0;g.fillStyle=`rgb(${212+v},${200+v},${183+v})`;g.beginPath();g.roundRect(i*64-(j%2)*32+2,j*43+2,59,38,9);g.fill()}}),{roughness:.9})),0,-.12,0)),0,0,0);
 const fac=(c,r,t,w=3)=>G(box(w,3.2,1,c,.06),at(box(w+.2,.16,1.15,CR,.04),0,3.15),[-1,1].flatMap(s=>[0,1].map(i=>at(box(w+.3,.08,.42,i?r:c2(r),.03),0,3.3+i*.27,s*(.5-i*.27),0,s*.78))),at(box(w+.06,.5,.34,c,.03),0,3.2),at(box(w+.34,.12,.2,r,.05),0,3.72),[-.85,.85].map(x=>G(at(box(.66,.82,.05,K.glow('#ffdf9a',.45),.02),x*w/3,1.95,.49),[0,.82].map(y=>at(box(.86,.1,.12,'#fff',.03),x*w/3,1.9+y,.52)),at(box(.05,.82,.07,'#fff',.01),x*w/3,1.95,.51),[-.2,0,.2].map((q,i)=>at(K.flower(['#f08fa8','#ffd25e','#fff'][i]),x*w/3+q,2.02,.62)))),at(box(.8,1.45,.08,'#5f7f95',.04),-w/4,0,.49),at(box(1.15,.95,.06,K.glow('#ffe9b8',.4),.02),w/5,.4,.49),at(box(w*.86,.34,.1,'#fff',.05),0,1.5,.52),at(pic(w*.8,.28,text(512,96,'#ffffff',(g,W,H)=>{F(g,62,'#8b3a4a',800);g.textAlign='center';g.fillText(t,W/2,H/2+4)})),0,1.67,.575));
 put('bak',fac('#f0c5a8','#b4574a','Хлеб'),-3.55,0,-4.55,0,'пека́рня','Bäckerei');
 put('blu',fac('#bcd3c8','#5f8d86','Цветы'),3.55,0,-4.55,0,'магази́н','Geschäft');
 put('treeb',K.tree('#6cb257',null,.92),0,0,-4.6,0,'де́рево','Baum');
 const aw=(w,d)=>G(Array.from({length:10},(_,i)=>{const s=w/10;return at(G(at(box(s+.005,.07,d,i%2?'#fff':'#e2574c',.01)),at(sc(cyl(s/2,s/2,.07,i%2?'#fff':'#e2574c',16),1),0,-.0,d/2+.035,0,Q)),(i-4.5)*s,0,0)}));
 put('stall',G([-1,1].flatMap(x=>[at(cyl(.07,.07,3.1,WD,12),x*2.45,0,1),at(cyl(.07,.07,3.6,WD,12),x*2.45,0,-.95)]),at(aw(5.3,2.5),0,3.33,.1,0,.25),at(box(5,1.15,.9,WO,.04),0,0,.25),[-1.9,-.95,0,.95,1.9].map(x=>at(box(.84,.85,.05,WL,.03),x,.12,.71)),at(box(5.2,.1,1.05,WL,.04),0,1.15,.25)),-.1,0,-1.9,0,'прила́вок','Marktstand');
 put('c1',G(at(K.crate('apple',1.1,.75),0,0,0,0,.22)),-1.95,1.36,-1.6,0,'я́блоки','Äpfel');
 put('c2',G(at(K.crate('pear',1.1,.75),0,0,0,0,.22)),-.72,1.36,-1.6,0,'гру́ши','Birnen');
 put('c3',G(at(K.crate('orange',1.1,.75),0,0,0,0,.22)),.5,1.36,-1.6,0,'апельси́ны','Orangen');
 put('scale',G(box(.56,.16,.42,'#4f86b5',.05),at(cyl(.05,.05,.32,'#8a949c',10),0,.14,-.05),at(lathe([[0,0],[.2,.02],[.34,.12],[.32,.12],[.18,.05],[0,.04]],'#cdd5da'),0,.44,-.05),at(cyl(.06,.06,.03,'#fff'),0,.08,.21,0,Q),at(K.FR.apple(),.02,.48,-.05)),1.72,1.25,-1.6,0,'весы́','Waage');
 put('galya',K.person({top:'#5f9e6a',apron:'#fff6e0',hair:'#b5603a',scarf:'#e9695f'}),4.1,0,-.78,.5,'Га́ля','Galja, Verkäuferin',{a:'hello',say:'Ско́лько я́блок?'});
 [['carrot',-2.1,'морко́вь','Karotten'],['cabbage',-.85,'капу́ста','Kraut'],['tomato',.4,'помидо́ры','Paradeiser'],['cucumber',1.65,'огурцы́','Gurken']].forEach(([f,x,ru,de],i)=>put('l'+i,G(box(1,.3,.66,WD,.03),at(K.crate(f,1.05,.72,f==='cabbage'?3:4,f==='cabbage'?2:3),0,.31,0,0,.16)),x,0,-.5,0,ru,de));
 put('price',G(at(cyl(.05,.05,.8,WD,10),0,.04),cyl(.26,.3,.06,WD,20),at(board(.95,.85,'Це́ны',[['Я́блоко','40'],['Гру́ша','50'],['Огуре́ц','25']]),0,.8)),-2.1,0,1.1,.6,'це́ны','Preise',{});
 put('cart',G(box(2,.12,1.1,WL,.04),[-.5,.5].map(z=>at(box(2,.32,.07,WO,.03),0,.08,z)),[-1,1].map(s=>at(box(.07,.32,1.1,WO,.03),s*.97,.08)),[-1,1].map(s=>at(G(at(tor(.42,.05,WD),0,0),[0,1,2,3].map(i=>at(cyl(.02,.02,.8,WD,6),Math.sin(i*PI/4)*.4,-Math.cos(i*PI/4)*.4,0,0,0,i*PI/4)),at(sph(.08,WD,10))),-.35,-.32,s*.62)),[-1,1].map(s=>at(cyl(.035,.035,1.05,WD,8),.95,.02,s*.4,0,0,-1.45)),at(cyl(.04,.04,.72,WD,8),.7,-.72),[0,1,2,3].flatMap(i=>[0,1].map(j=>at(sc(K.flowers([['#f08fa8','#fff'],['#ffd25e','#f39a8b'],['#a98fd6','#fff'],['#e2574c','#ffd25e']][(i+j)%4].concat(['#fff','#f6b7c6']),['#e9edf0','#8fc0cf','#e7c27a'][(i+j)%3]),1.1),-.7+i*.46,.1,-.22+j*.46)))),-3.9,.77,1.85,Q,'цветы́','Blumen');
 put('htab',G(box(1.7,.1,.95,WL,.04),[-1,1].flatMap(x=>[-1,1].map(z=>at(box(.09,1,.09,WD,.02),x*.74,-1,z*.38)))),3.75,1.0,.75,-Q);
 put('honey',G([0,1,2,3].map(i=>at(K.honey(),-.57+i*.38,0,-.2)),[0,1,2].map(i=>at(K.honey(),-.38+i*.38,0,.18))),3.75,1.1,.75,-Q,'мёд','Honig');
 put('pump',G(at(K.FR.pumpkin(),0,0,0),at(sc(K.FR.pumpkin(),1.3),.72,0,.15,1),at(sc(K.FR.pumpkin(),.8),.25,0,.58,2)),2.45,0,2.95,.3,'ты́квы','Kürbisse');
 put('melon',G(at(K.crate('potato',1.15,.85),0,0),at(K.FR.melon(),.0,0,.85),at(K.FR.melon(),.62,0,.82,1)),-1.9,0,3.55,.25,'карто́шка','Erdäpfel');
 put('barrel',G(K.barrel(),at(cyl(.3,.3,.03,'#8fae55'),0,.98),[0,1,2,3].map(i=>at(sc(K.FR.cucumber(),.85),-.14+.02*i,1,-.17+i*.11,.3*i))),2.93,0,-.58,0,'бо́чка','Fass');
 put('bench',K.bench(),1.15,0,4.25,PI,'скаме́йка','Bank');
 put('dog',K.dog(),-.45,0,4.35,.5,'соба́ка','Hund',{a:'hop'});
 put('sl1',K.streetLamp(4.1),-4.55,0,-2.5,0,'фона́рь','Laterne',{lamp:1,h:1});put('sl2',K.streetLamp(4.1),4.55,0,-2.5,0,'','',{lamp:1,h:1});
 put('flags',K.flags([-4.42,4.3,-2.5],[4.42,4.3,-2.5],17,.16),0,0,0);
 put('tree2',K.tree('#7dbb5f',null,.95),-4.1,0,4.25,1);put('bush',K.bush(undefined,'#f08fa8'),4.5,0,4.45,.4,'куст','Strauch');
 put('eggs',G(K.basketW(.42,.3),[0,1,2,3,4,5,6].map(i=>at(sc(sph(.11,i%2?'#fff6e6':'#e9bd92',14),1,1.25,1),i?Math.sin(i*1.047)*.2:0,i?.25:.33,i?Math.cos(i*1.047)*.2:0))),2.5,0,4.3,0,'я́йца','Eier');
 put('beet',G(box(.98,.5,.72,WL,.03),[.02,.19,.36].map(y=>at(box(1.01,.12,.75,WO,.02),0,y)),at(K.crate('beet',.95,.66,3,3),0,.51)),-4.3,0,-1.15,Q,'свёкла','Rote Rüben');
 put('bike',G([-1,1].map(s=>at(G(tor(.42,.035,'#3a4046'),[0,1,2,3].map(i=>at(cyl(.008,.008,.8,'#c9d0d6',5),Math.sin(i*PI/4)*.4,-Math.cos(i*PI/4)*.4,0,0,0,i*PI/4))),s*.62,.46)),tube([[-.62,.46,0],[-.2,1,0],[.42,1,0],[.62,.46,0]],.03,'#5aa8a0',24),tube([[-.2,1,0],[-.05,.42,0],[.42,1,0]],.03,'#5aa8a0',18),at(box(.32,.08,.2,'#70431f',.04),-.24,1.08),tube([[.42,.98,0],[.4,1.25,0]],.025,'#8a949c',8),at(cyl(.022,.022,.6,'#3a4046',8),.4,1.25,-.3,0,Q),at(K.basketW(.24,.26),.7,1.02),at(cyl(.02,.02,.46,'#8a949c',6),-.1,0,.2,0,-.42)),4.35,0,2.5,Q,'велосипе́д','Fahrrad');
 put('balloons',G(['#e2574c','#ffd25e','#7c8fd6','#5aa874'].map((c,i)=>{const x=Math.sin(i*1.57)*.32,z=Math.cos(i*1.57)*.32,y=2.5+(i%2)*.35;return K.swayer(G(tube([[0,.3,0],[x*.3,1.4,z*.3],[x,y-.3,z]],.008,'#fff',16),at(sc(sph(.3,K.mat(c,{roughness:.25}),22),1,1.18,1),x,y,z)),.03)}),box(.3,.3,.3,WO,.04)),-2.7,0,2.2,0,'ша́рики','Luftballons');
 put('bird1',K.bird(),1.25,0,1.35,.6,'го́лубь','Taube');put('bird2',K.bird('#c9b8a6'),1.75,0,1.9,-1.4);put('bird3',K.bird('#b9c0d0'),-1.2,0,1.75,2);
 put('sack',G(at(sc(sph(.42,'#d8bf94'),1,1.15,.9),0,.42),at(tor(.19,.06,'#c7a977'),0,.86,0,0,Q),[0,1,2].map(i=>at(K.FR.potato(),(i-1)*.1,.82,(i%2)*.08))),-3.1,0,-.9,0,'мешо́к','Sack');
 return {lights:[[-4.4,4.2,-2.2],[4.4,4.2,-2.2],[0,2.9,-1.3]],bounds:5.1}}},
datscha:{ru:'Да́ча',de:'Datscha',out:1,hen:[.9,2.6],build(put){
 put('_',G(at(box(11,.6,11,'#8a6242',.25),0,-.75,0),at(box(10.9,.2,10.9,K.tmat(canvas(512,512,g=>{g.fillStyle='#8cc46a';g.fillRect(0,0,512,512);const r=K.rnd;for(let i=0;i<2600;i++){g.strokeStyle=['#7ab65a','#9ed27b','#6fa84f','#a9da88'][i%4];g.lineWidth=2;const x=r()*512,y=r()*512;g.beginPath();g.moveTo(x,y);g.lineTo(x+r()*6-3,y-5-r()*7);g.stroke()}}),{roughness:1}),.1),0,-.2,0)),0,0,0);
 put('path',G([[-1.3,-.35,.42],[-.75,.3,.36],[-.3,1,.42],[.15,1.75,.36],[.55,2.6,.42],[.95,3.45,.36],[1.45,4.3,.42]].map(([x,z,r],i)=>at(sc(cyl(r,r+.03,.045,'#cfc6b8',14),1,1,.8),x,0,z,i))),0,0,0,0,'','',{walk:1});
 put('house',K.house(),-2.25,0,-3.15,0,'дом','Haus',{lamp:1,a:'steam'});
 put('baba',K.person({top:'#8a6fb5',hair:'#c9c5c0',bun:1,glasses:1,legs:'#6b5a7a',apron:'#fff'}),1.1,0,-.8,.55,'ба́бушка','Oma',{a:'hello',say:'Посади́ морко́вь, пожа́луйста!'});
 put('tree',K.tree('#63ab52','#dc3f3f',1.25),3.35,0,-3.45,0,'я́блоня','Apfelbaum',{a:'apples'});
 put('fb',K.fence(23),0,0,-5.08,0,'забо́р','Zaun');put('fl',K.fence(23),-5.08,0,0,Q);
 put('b1',K.bed('carrot'),3.55,0,.35,0,'морко́вь','Karotten');put('b2',K.bed('cabbage',4),3.55,0,1.5,0,'капу́ста','Kraut');put('b3',K.bed('tomato'),3.55,0,2.65,0,'помидо́ры','Paradeiser');
 put('well',K.well(),-3.9,0,.35,.35,'коло́дец','Brunnen');
 put('sun',G([0,1,2].map(i=>at(K.sunflower(1.5+.28*(i%2)),i*.55-.55,0,(i%2)*.1))),1.15,0,-4.4,0,'подсо́лнухи','Sonnenblumen');
 put('table',G(box(2,.1,1.05,WL,.04),[-1,1].flatMap(x=>[-1,1].map(z=>at(box(.1,1.05,.1,WD,.02),x*.86,-1.05,z*.4))),at(box(.62,.014,1.07,'#e9695f',.005),0,.095),at(box(2.02,.012,.4,'#fff',.005),0,.096)),-2.2,1.05,2.5,0);
 put('samovar',sc(K.samovar(),.85),-2.2,1.165,2.4,.3,'самова́р','Samowar',{a:'steam'});
 put('tea',G(at(G(K.saucer(),at(K.cup('#fff'),0,.03)),-.65,0,.1),at(G(K.saucer(),at(K.cup('#fff'),0,.03)),.6,0,.2,2),at(K.honey(),.62,0,-.25),at(G(cyl(.27,.2,.03,'#fff'),[0,1,2].map(i=>at(K.bublik(),Math.sin(i*2.1)*.1,.03+i*.02,Math.cos(i*2.1)*.1))),-.6,0,-.28)),-2.2,1.165,2.5,0,'чай','Tee');
 put('s1',K.chair(WL,'#e58f7b'),-2.65,0,3.55,PI-.1);put('s2',K.chair(WL,'#f0c04a'),-1.65,0,3.55,PI+.1,'стул','Sessel');
 put('hive',G([-1,1].flatMap(x=>[-1,1].map(z=>at(box(.08,.3,.08,WD,.02),x*.3,0,z*.3))),at(box(.8,.5,.8,'#f2c24e',.04),0,.28),at(box(.8,.42,.8,'#fff3d0',.04),0,.79),at(box(.94,.12,.94,'#5f93b5',.04),0,1.2),at(box(.34,.06,.03,'#5b3a1e',.01),0,.4,.4),bees()),4.45,0,-1.15,-.4,'у́лей','Bienenstock');
 put('can',K.wcan(),1.85,0,.2,.5,'ле́йка','Gießkanne',{a:'hop'});
 put('barrow',G(at(lathe4(),0,.42),at(cyl(.24,.24,.1,'#4a4f55',24),.82,.24,-.05,0,Q),at(cyl(.1,.1,.12,'#e9c25a',16),.82,.24,-.06,0,Q),[-1,1].map(s=>G(at(cyl(.03,.03,.46,WD,8),.84,.22,s*.1,0,0,1.0),at(cyl(.03,.03,1,WD,8),-.35,.47,s*.28,0,0,1.5),at(cyl(.03,.03,.45,WD,8),-.35,0,s*.28))),[0,1,2,3,4].map(i=>at(K.FR.pumpkin&&sc(K.FR.pumpkin(),.5),(i-2)*.17,.72+(i%2)*.04,(i%2)*.16-.08,i))),3.9,0,4.15,.25,'та́чка','Scheibtruhe');
 put('wood',G([0,1,2].flatMap(j=>Array.from({length:5-j},(_,i)=>at(G(cyl(.13,.13,.8,'#a06a3c',14),at(cyl(.11,.11,.81,'#ecc896',14),0,-.005)),(i-(4-j)/2)*.265,.13+j*.23,-.4,0,Q)))),-4.25,0,-1.05,Q,'дрова́','Brennholz');
 put('line',G([-1,1].map(s=>[at(cyl(.05,.06,1.9,WD,10),s*1.25),at(box(.06,.06,.5,WD,.02),s*1.25,1.8)]),tube([[-1.25,1.83,0],[0,1.72,0],[1.25,1.83,0]],.012,'#fff',20),[[-.75,'#8fc0cf',.5,.6],[-.05,'#f4a7a0',.6,.5],[.65,'#fff',.55,.66]].map(([x,c,w,h],i)=>at(sway2(G(at(box(w,h,.03,c,.012),0,-h),i===1?[at(box(w*.9,.07,.034,'#fff',.01),0,-h+.1)]:[at(box(.16,.26,.03,c,.01),-w/2-.03,-.27,0,0,0,-.35),at(box(.16,.26,.03,c,.01),w/2+.03,-.27,0,0,0,.35)]),i),x,1.75+Math.abs(x)*.03,0))),-.9,0,4.75,0,'бельё','Wäsche');
 put('apples',G(K.basketW(.4,.3),[0,1,2,3,4,5,6].map(i=>at(K.FR.apple(),i?Math.sin(i*1.047)*.22:0,i?.16:.28,i?Math.cos(i*1.047)*.22:0))),2.3,0,-1.75,0,'я́блоки','Äpfel',{a:'hop'});
 put('cat',K.cat('#fff','#fff'),-.45,0,3.5,.4,'ко́шка','Katze',{a:'purr'});
 put('bush1',K.bush(undefined,'#f08fa8'),-4.35,0,4.35,.5,'ро́зы','Rosen');put('bush2',K.bush('#4f9160','#ffd25e'),-4.4,0,2.2,1);put('bush3',K.bush('#5f9e55','#fff'),2,0,-3.1,2);
 put('fl2',G([[0,0],[.35,.2],[-.3,.25],[.1,.45],[.55,-.1]].map(([x,z],i)=>at(G(cyl(.014,.014,.3,'#437f45',6),at(K.flower(['#fff','#f08fa8','#ffd25e'][i%3]),0,.3)),x,0,z))),2.25,0,4.6,0,'цветы́','Blumen');
 put('mush',G([[0,0,1],[.28,.12,.75],[-.2,.2,.6]].map(([x,z,s])=>at(sc(G(cyl(.07,.09,.22,CR,14),at(new T.Mesh(new T.SphereGeometry(.18,20,10,0,7,0,Q),K.mat('#d9483f')),0,.18),[0,1,2].map(i=>at(sph(.03,'#fff',8),Math.sin(i*2.1)*.1,.32,Math.cos(i*2.1)*.1))),s),x,0,z))),4.55,0,-2.5,0,'грибы́','Pilze');
 put('bird1',K.bird('#d98a78'),2.2,0,3.75,-.5,'пти́ца','Vogel');
 return {lights:[[-2.2,2,-1],[-2.2,2.6,2.6]],bounds:5.2}}}
};
const c2=r=>r==='#5f8d86'?'#78a59d':'#c9685a',sway2=(g,i)=>{live(g);g.userData.flap=i*2;return g};
function cap2(r,l,c){return K.cap(r,l-r,c)}
function cone2(c){return K.cone(.11,.85,c,12)}
function basket2(){return K.basketW(.36,.3)}
function steam1(){return K.steam(3,1)}
function steamAt(){return K.steam(2,.6)}
function lathe4(){return G(box(1,.1,.66,'#5aa874',.04),[-1,1].map(s=>at(box(1.1,.34,.06,'#5aa874',.02),0,.03,s*.34,0,s*.2)),[-1,1].map(s=>at(box(.06,.34,.7,'#5aa874',.02),s*.52,.03,0,0,0,s*-.2)))}
function tvs(){const g=live(G());const s=new T.Mesh(new T.PlaneGeometry(.84,.64),new T.MeshBasicMaterial({map:canvas(256,192,g=>{g.fillStyle='#2b3350';g.fillRect(0,0,256,192);F(g,34,'#fff',800);g.textAlign='center';g.fillText('Но́вости',128,70);g.fillStyle='#4f46e5';g.fillRect(28,112,200,12);g.fillStyle='#ffd43b';g.fillRect(28,136,130,12)}),color:'#cfd6ff'}));s.userData.keep=1;s.userData.tv=1;g.add(s);return at(g,-.15,.72,.33)}
function bees(){return [0,1,2,3].map(i=>{const g=live(G(at(sc(sph(.055,'#ffc62e',10),1.3,1,1)),at(box(.03,.1,.1,'#3a2a20',.01),0,-.05),at(sc(sph(.05,'#ffffff',8),.6,.3,1.5),0,.06)));g.userData.bee=i;return g})}
export {shell,paper,rug,art,board,row,matr,book3,tvs,sway2,WO,WD,WL,CR};
