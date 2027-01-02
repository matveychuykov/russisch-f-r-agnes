// Moscow: Red Square with the Basilius cathedral, the Kremlin wall, GUM – and the same buildings small for the map
import * as K from './kit.js';import * as Z from './kit2.js';import {matr,art,WO,WD,WL,CR} from './scenes.js';
const {T,G,at,sc,box,flat,cyl,sph,cone,tor,cap,lathe,pic,tube,live,canvas,F,text,mat,glow}=K,{row,ext,word,post,THING}=Z,PI=Math.PI,Q=PI/2,DK='#3a4046',ME='#8a949c',BR='#bd5440',ST='#f6ecdc',GO=()=>mat('#e6b53c',{metalness:.65,roughness:.28});
const memo=f=>{const c={};return k=>c[k]||=f(k)};
// ---- St. Basil: every dome has its own pattern ----
const DOM=[['#2f8f6b','#fff',0],['#3f78c9','#fff',1],['#d9463c','#2f8f6b',2],['#efb73a','#2f8f6b',1],['#3f78c9','#efb73a',0],['#d9463c','#fff',1],['#2f8f6b','#efb73a',2],['#8a5cb8','#fff',0]];
const skin=memo(i=>{const [a,b,k]=DOM[i];return K.tmat(canvas(256,128,g=>{g.fillStyle=a;g.fillRect(0,0,256,128);g.fillStyle=b;
 if(k===0)for(let x=-128;x<384;x+=32){g.beginPath();g.moveTo(x,128);g.lineTo(x+16,128);g.lineTo(x+112,0);g.lineTo(x+96,0);g.fill()}
 if(k===1)for(let y=-16;y<144;y+=32){g.beginPath();g.moveTo(0,y+16);for(let x=0;x<=256;x+=16)g.lineTo(x,y+(x/16%2?0:16));for(let x=256;x>=0;x-=16)g.lineTo(x,y+(x/16%2?13:29));g.fill()}
 if(k===2)for(let x=0;x<256;x+=32)for(let y=0;y<128;y+=32){g.beginPath();g.moveTo(x+(y/32%2)*16,y+16);g.lineTo(x+16+(y/32%2)*16,y);g.lineTo(x+32+(y/32%2)*16,y+16);g.lineTo(x+16+(y/32%2)*16,y+32);g.fill()}}),{roughness:.45})});
const onion=(r,m)=>lathe([[.6,0],[.9,.16],[1,.4],[.94,.66],[.72,.96],[.42,1.22],[.17,1.46],[.05,1.7],[0,1.72]].map(([x,y])=>[x*r,y*r]),m,28);
const cross=s=>sc(G(at(sph(.05,GO(),10),0,.02),cyl(.018,.018,.34,GO(),6),at(box(.19,.03,.03,GO(),.005),0,.2),at(box(.1,.025,.025,GO(),.005),0,.27)),s);
const arch=(w,h,c=glow('#ffe2a0',.45))=>G(box(w,h-w/2,.04,c,.005),at(cyl(w/2,w/2,.04,c,16),0,h-w/2,-.02,0,Q),at(tor(w/2+.02,.022,ST,PI),0,h-w/2,.02));
const turm=(x,z,r,h,d)=>at(G(cyl(r*.86,r*.9,h,BR,16),[.3,.62].map(y=>at(cyl(r*.95,r*.95,.06,ST,16),0,h*y)),at(cyl(r*1.02,r*.92,.12,ST,16),0,h-.06),[0,1,2,3].map(i=>{const a=i*Q;return at(arch(r*.5,h*.24),Math.sin(a)*r*.87,h*.68,Math.cos(a)*r*.87,a)}),at(cyl(r*.72,r*.76,.18,ST,16),0,h+.05),at(onion(r,skin(d)),0,h+.2),at(cross(r*1.9),0,h+.2+r*1.7)),x,0,z);
export const basil=()=>G(at(box(3.5,.16,3.1,'#cfc4b4',.03)),at(box(3.15,.5,2.75,BR,.05),0,.14),at(box(3.25,.1,2.85,ST,.03),0,.62),row(6,.5,()=>arch(.28,.36,'#7d3326')).map(o=>G(at(o,o.position.x,.2,1.375))),row(5,.5,()=>arch(.28,.36,'#7d3326')).map(o=>G(at(G(at(o,o.position.x,.2,1.575)),0,0,0,Q))),
 [0,1,2].map(i=>at(box(.7,.14-.045*i,.18,'#d9cdbb',.01),0,0,1.62+i*.15)),
 at(G(cyl(.5,.56,1.5,BR,8),at(cyl(.58,.58,.08,ST,8),0,.7),at(cyl(.6,.54,.12,ST,8),0,1.45),[...Array(8)].map((_,i)=>at(arch(.2,.4),Math.sin(i*PI/4)*.5,.95,Math.cos(i*PI/4)*.5,i*PI/4)),at(cone(.54,1.55,'#c9654c',8),0,1.55),[.3,.62,.94].map(y=>at(cyl(.56*(1-y/1.6),.56*(1-(y-.05)/1.6),.05,ST,8),0,1.55+y)),at(cyl(.12,.14,.16,ST,12),0,2.92),at(onion(.2,GO()),0,3.06),at(cross(.75),0,3.38)),0,.68),
 [[0,1.02,.36,1.15,0],[1.2,0,.36,1.15,1],[0,-1.02,.36,1.15,2],[-1.2,0,.36,1.15,3]].map(([x,z,r,h,d])=>at(turm(0,0,r,h,d),x,.68,z)),[[.95,.85,.25,.72,4],[-.95,.85,.25,.72,5],[.95,-.85,.25,.72,6],[-.95,-.85,.25,.72,7]].map(([x,z,r,h,d])=>at(turm(0,0,r,h,d),x,.68,z)));
// ---- Kremlin wall and the tower with the clock ----
const brick=memo(k=>K.tmat(canvas(256,256,g=>{g.fillStyle='#a8452f';g.fillRect(0,0,256,256);for(let j=0;j<16;j++)for(let i=0;i<9;i++){g.fillStyle=['#bd5440','#c45c46','#b44d39'][(i*5+j*3)%3];g.fillRect(i*32-(j%2)*16+1,j*16+1,30,14)}},k),{roughness:.9}));
const zinne=()=>ext([[-.15,0],[.15,0],[.15,.42],[0,.28],[-.15,.42]],.2,BR,.01);
export const wall=(l,h=1.45)=>G(flat(l,h,.5,brick([Math.round(l),Math.round(h*1.4)].join())),at(box(l,.08,.58,ST,.01),0,h-.02),row(Math.floor(l/.44),.44,zinne).map(o=>G(at(o,o.position.x,h+.05,.14))),at(box(l,.12,.56,'#8f8a84',.01)));
const stern=()=>{const p=[...Array(10)].map((_,i)=>{const r=i%2?.11:.27,a=i*PI/5;return [Math.sin(a)*r,Math.cos(a)*r]});return ext(p,.07,glow('#ff4a3d',.8),.02)};
export const tower=(turn=Q/2)=>{const w=s=>[0,1,2,3].map(i=>at(G(s()),0,0,0,i*Q));return G(box(1.7,.2,1.7,'#cfc4b4',.03),at(box(1.5,2.35,1.5,BR,.03)),w(()=>G([-1,1].map(s=>at(box(.1,2.2,.05,ST,.01),s*.66,.15,.75)),at(box(1.56,.1,.06,ST,.01),0,2.3,.76))),at(G(at(box(.62,.72,.06,'#4a2a20',.01)),at(cyl(.31,.31,.06,'#4a2a20',20),0,.72,-.03,0,Q),at(tor(.34,.045,ST,PI),0,.72,.03),[-1,1].map(s=>at(box(.08,.72,.08,ST,.01),s*.34,0))),0,.2,.76),w(()=>row(5,.3,()=>cone(.06,.26,ST,4)).map(o=>G(at(o,o.position.x,2.35,.7)))),
 at(box(1.15,1.05,1.15,BR,.03),0,2.35),w(()=>at(box(1.22,.08,.06,ST,.01),0,3.36,.57)),[0,Q].map(a=>at(G(at(K.clock(.38),0,2.9,.585)),0,0,0,a)),at(box(.85,.5,.85,BR,.03),0,3.4),w(()=>row(2,.34,()=>arch(.2,.36)).map(o=>G(at(o,o.position.x,3.46,.425)))),w(()=>at(box(.94,.07,.06,ST,.01),0,3.87,.43)),at(cone(.64,1.25,'#2f7a5b',4),0,3.93,0,Q/2),at(cyl(.05,.07,.2,GO(),8),0,5.1),at(stern(),0,5.5,0,turn))};
// ---- GUM, fir tree, balalaika, ice cream ----
const gum=()=>{const c='#ecd9b4';return G(box(4,.14,1.5,'#cfc4b4',.02),at(box(3.8,2,1.3,c,.03),0,.1),at(box(3.94,.12,1.42,ST,.02),0,2.06),at(box(3.86,.08,1.36,ST,.01),0,1.12),row(7,.52,i=>i===3?G():arch(.32,.66)).map(o=>G(at(o,o.position.x,.28,.65),at(arch(.28,.6),o.position.x,1.3,.65))),at(G(box(.86,2.5,.3,c,.03),at(ext([[-.5,0],[.5,0],[0,.42]],.34,ST,.02),0,2.5),at(arch(.46,1,'#8a5a34'),0,.02,.16),at(word('ГУМ',.7,.34,'#8b3a4a','#ffffff',.72),0,1.7,.165)),0,.1,.62),
 at(cyl(.42,.42,3.5,mat('#bfe0ea',{roughness:.2}),28),1.75,2.14,-.05,0,0,Q),row(13,.3,()=>sph(.045,glow('#ffd76a',1),8)).map(o=>G(at(o,o.position.x,2.24,.68))).filter((_,i)=>i<5||i>7),[-1,1].map(s=>G(at(box(.5,.5,.5,c,.02),s*1.6,2.1,.3),at(cone(.4,.45,'#7d8f97',4),s*1.6,2.6,.3,Q/2))))};
const fir=(h=1)=>sc(G(cyl(.13,.16,.5,'#7a5236',10),K.swayer(G([[.95,1.15,.35],[.78,1.05,.95],[.58,.95,1.5],[.38,.8,2.05]].map(([r,k,y],i)=>at(cone(r,k,i%2?'#3f7f6b':'#37735f',14),0,y)))),),h);
const bala=()=>G(ext([[-.42,0],[.42,0],[.06,.7],[-.06,.7]],.14,'#d8934a',.03),at(cyl(.07,.07,.01,'#4a2a18',16),0,.25,.1,0,Q),at(box(.08,.85,.06,'#6b4226',.01),0,.68),at(box(.16,.2,.05,'#4a2a18',.02),0,1.5),at(box(.2,.04,.04,'#4a2a18',.01),0,.1,.1));
const ice=()=>G(at(cone(.3,.8,'#d99a4e',18),0,.82,0,0,PI),at(tor(.28,.05,'#c98a3e'),0,.8,0,0,Q),[['#fff3c9',-.15,.95,.05],['#f7b7c0',.15,.95,.05],['#8a5236',0,1.2,0]].map(([c,x,y,z])=>at(sph(.23,c,20),x,y,z)));
const metro=(h=2.3)=>post(G(at(box(.9,.9,.12,'#fff',.08),0,-.06),at(word('М',.72,.72,'#e2303a','#ffffff',1),0,.39,.065)),h);
Object.assign(THING,{'mos/metro':()=>metro(.9),'mos/basil':basil,'mos/tower':()=>tower(),'mos/ice':ice,'mos/matr':()=>matr(2),'mos/bala':bala});
export const moskauMini=()=>G(at(basil(),.9,0,.1),at(tower(),-2.1,0,-.35),at(wall(2.1),-.3,0,-1.95+.0),at(wall(1.3),-3.55,0,-.35));
export const moskau={ru:'Москва́',de:'Moskau',out:1,who:'katja',hen:[1.5,1.9],build(put){
 const st=K.tmat(canvas(512,512,g=>{g.fillStyle='#8d8078';g.fillRect(0,0,512,512);for(let j=0;j<32;j++)for(let i=0;i<22;i++){const v=K.rnd()*22-11|0;g.fillStyle=`rgb(${[178+v,160+v,150+v].join()})`;g.beginPath();g.roundRect(i*24-(j%2)*12+1,j*16+1,22,14,4);g.fill()}g.strokeStyle='#e9dccb';g.lineWidth=5;g.strokeRect(150,210,330,270)}),{roughness:.9});
 put('_',G(at(box(11,.5,11,'#7a6a60',.2),0,-.62),at(flat(10.5,.12,10.5,st),0,-.12)),0,0,0);
 put('wall1',wall(4.1),-4.75,0,-2.95,Q,'стена́','Mauer');put('wall2',wall(3.4),-4.75,0,3.3,Q);
 put('tower',tower(-Q/2),-4.3,0,.35,Q,'Спа́сская ба́шня','Erlöserturm');
 put('basil',sc(basil(),1.14),-1.75,0,-3.1,0,'собо́р','Kathedrale');
 put('gum',gum(),3.05,0,-4.35,0,'ГУМ','Kaufhaus GUM');
 put('fir1',fir(.85),-3.55,0,2.25,0,'ёлка','Tanne');put('fir2',fir(.9),-3.4,0,4.3);put('fir3',fir(.42),.65,0,-4.5);
 put('verk',K.person({top:'#8d6fc0',hair:'#8a5236',scarf:'#d9463c'}),3.45,0,-2.75,.15,'продавщи́ца','Verkäuferin',{a:'hello'});
 put('stall',G(box(2.5,1.1,.75,WO,.04),at(box(2.62,.1,.9,WL,.03),0,1.1),at(box(2.3,.62,.03,'#d9463c',.005),0,.44,.385),row(5,.44,i=>sph(.11,['#fff','#ffd43b'][i%2],12)).map(o=>G(at(sc(o,1,1,.3),0,.64,.4))),[-1,1].map(x=>at(cyl(.045,.045,3.5,WD,10),x*1.2,0,-.3)),at(G(row(9,.3,i=>box(.3,.05,1.5,i%2?'#fff':'#d9463c',.01))),0,3.42,.1,0,.2)),3.45,0,-1.75);
 put('matr',G([[1,'#d9483f'],[.82,'#3f78c9'],[.66,'#2f8f6b'],[.5,'#efb73a']].map(([s,c],i)=>at(matr(s,c),i*.33-.5,0))),2.95,1.2,-1.6,0,'матрёшки','Matrjoschkas',{a:'hop'});
 put('hats',at(sc(Z.ushanka(),.62),0,0),3.86,1.2,-1.65,-.2,'ша́пка-уша́нка','Fellmütze');put('samo',sc(K.samovar(),.5),4.4,1.2,-1.75,0,'самова́р','Samowar');
 put('katja',K.person({top:'#3f78c9',hair:'#6b3f2a',long:1,hat:'beanie',hc:'#d9463c',legs:'#39404a'}),.75,0,.2,.45,'Ка́тя','Katja, Stadtführerin',{a:'hello'});
 put('gast',G(K.person({top:'#efb73a',hair:'#3a2a20',hat:'cap',hc:'#2f8f6b',legs:'#4f74b0'}),at(sc(Z.camera(),.5),0,1.15,.55)),-2.2,0,.75,.35,'тури́ст','Tourist',{a:'hello'});
 put('maler',K.person({top:'#5aa8a0',hair:'#c9c5c0',must:'#c9c5c0',hat:'beanie',hc:'#8b3a4a',legs:'#6b5b4a'}),-2.1,0,3.1,.9,'худо́жник','Maler',{a:'hello'});
 put('easel',G([-.35,.35].map(x=>at(cyl(.035,.035,1.9,WD,8),x,0,0,0,-.12)),at(cyl(.035,.035,1.75,WD,8),0,0,-.55,0,.2),at(box(1,.07,.14,WD,.02),0,.72,.02),at(G(at(box(.95,.72,.05,'#fff',.01)),at(pic(.87,.64,canvas(256,192,(g,w,h)=>{g.fillStyle='#bfe0ee';g.fillRect(0,0,w,h);g.fillStyle='#c9b8a4';g.fillRect(0,150,w,42);g.fillStyle=BR;g.fillRect(66,104,124,50);[[92,70,'#2f8f6b'],[128,40,'#e6b53c'],[164,70,'#3f78c9'],[74,92,'#d9463c'],[182,92,'#efb73a']].forEach(([x,y,c])=>{g.fillStyle=BR;g.fillRect(x-9,y,18,60);g.fillStyle=c;g.beginPath();g.arc(x,y,14,0,7);g.fill();g.beginPath();g.moveTo(x-8,y-10);g.lineTo(x,y-32);g.lineTo(x+8,y-10);g.fill()})})),0,.36,.03)),0,.8,-.02,0,-.12)),-.75,0,3.75,.55,'карти́на','Bild');
 put('musik',G(K.person({top:'#d9463c',hair:'#e0b25a',must:'#e0b25a',legs:'#39404a'}),at(sc(bala(),.95),.28,.95,.6,0,0,.95)),3.95,0,1.15,-.1,'музыка́нт','Musikant',{a:'notes'});
 put('hut',G(at(sc(Z.strawhat(),.6),0,.24,0,0,PI),[0,1,2].map(i=>at(cyl(.06,.06,.02,GO(),12),Math.sin(i*2)*.1,.12+i*.02,Math.cos(i*2)*.1))),3.55,0,2.35,0,'де́ньги','Geld');
 put('metro',metro(),2,0,4.85,.3,'метро́','U-Bahn');
 put('bench',K.bench(),3.4,0,4.6,-.1,'скаме́йка','Bank');
 put('ice',G(at(cyl(.3,.34,.9,'#8fd3c8',20)),at(cyl(.36,.36,.06,'#fff',20),0,.9),at(ice(),0,.96)),4.6,0,-.05,0,'моро́женое','Eis');
 put('l1',K.streetLamp(3),-3.2,0,-1.0,0,'фона́рь','Laterne',{lamp:1});put('l2',K.streetLamp(3),4.9,0,3.7,0,'','',{lamp:1});
 put('b1',K.bird(),.35,0,2.3,.8,'го́лубь','Taube');put('b2',K.bird('#fff'),1.0,0,2.9,-.4);put('b3',K.bird(),-.1,0,2.85,2);
 put('beet',G(cyl(.62,.66,.2,'#d5cfc4',28),at(cyl(.55,.55,.04,'#6b4a34',28),0,.19),[...Array(9)].map((_,i)=>at(K.flower(['#e2574c','#ffd43b','#fff'][i%3]),Math.sin(i*2.4)*.13*Math.sqrt(i),.2,Math.cos(i*2.4)*.13*Math.sqrt(i)))),2.45,0,.55,0,'цветы́','Blumen');
 return {lights:[[-3.2,3,-.9],[3.4,2.6,-1.1],[4.6,3,3.5]],bounds:5.1,wx:1}}};
