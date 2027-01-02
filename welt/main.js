import * as K from './kit.js';import {SC as S1} from './scenes.js';import {SC2,setAll} from './scenes2.js';import {Talk,dress,due,weather,accept} from './talk.js';import {SAY} from './npc.js';import {open as win,view as win_,bonus,counts,next,zFrom,zWay,SUV,WAY,SRI,HSAY,HSAYW,QCALL} from './win.js';import {W as ST,save,coin,toast,dayN,isOpen,wWx,app} from './state.js';import {tidy,souvenirs,dueS} from './things3.js';import {CH,now,wed,over,recall} from './story.js';import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const SC={};['karte','zimmer','cafe','markt','kueche','kleidung','zoo','park','stadion','uni','pc','apotheke','arzt','bahnhof','taxi','spb','moskau','fund','datscha','party'].forEach(k=>SC[k]=S1[k]||SC2[k]);setAll(()=>SC);
const {T}=K,$=s=>document.querySelector(s),V=T.Vector3,PI=Math.PI,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let R;try{R=new T.WebGLRenderer({canvas:$('#c'),antialias:true})}catch(e){$('#nogl').hidden=false;app?.off();throw e}
if(app)app.safe().forEach((v,i)=>v&&document.documentElement.style.setProperty(['--sat','--sab'][i],v));
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NeutralToneMapping;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(24,1,1,200);
{const p=new T.PMREMGenerator(R);scene.environment=p.fromScene(new RoomEnvironment(),.04).texture}
const hemi=new T.HemisphereLight('#fff','#c9a27c',1),sun=new T.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});scene.add(hemi,sun,sun.target);
// times of day: background, sky light, sun colour/strength/place, strength of the lamps
const TOD={day:{bg:['#fdf3e3','#dfeaf0'],h:['#ffffff','#d9b48f',.62],s:['#fff0d6',2.5,[4.5,12,9]],env:.3,lamp:.12,sky:1,shaft:.17},
 eve:{bg:['#f8cfae','#a98bb5'],h:['#ffd9c2','#a87878',.55],s:['#ffb583',1.9,[11,6.5,5]],env:.24,lamp:.6,sky:1,shaft:.19},
 night:{bg:['#3b4478','#171b3a'],h:['#8fa0e8','#4a4468',.5],s:['#8ba2ff',.85,[5,12,9]],env:.11,lamp:1,sky:.55,shaft:.07}};
let tod={morning:'day',evening:'eve'}[wWx().tod]||wWx().tod,de=false,cur,id,az=PI/4,el=.56,zoom=1,drag=null,moved=0,idle=0,lampsOn=true,lastTap=0;
function safe(f){try{return f()}catch(e){return null}}
const pool=[0,1,2].map(()=>{const l=new T.PointLight('#ffb866',0,9,1.6);scene.add(l);return l});
const sprite=(c,s,o=.5)=>{const h=K.halo(s,c);h.material.opacity=o;return h};
function build(k){
 const S=SC[k],g=new T.Group(),it=[],o=S.build((name,obj,x,y,z,ry=0,ru='',de='',op={})=>{
  const h=new T.Group();h.add(obj);h.position.set(x,y,z);h.rotation.set(op.rx||0,ry,0);h.updateMatrixWorld(true);
  const parts=[];h.traverse(m=>{if(m.isMesh&&!m.userData.flat){const b=new T.Box3().setFromObject(m,true);b.m=m.matrixWorld.clone();m.geometry.computeBoundingBox();b.g=m.geometry.boundingBox.clone();parts.push(b)}});
  const box=new T.Box3();parts.forEach(p=>box.union(p));K.bake(h);h.userData={name,ru,de,...op,base:y};h.traverse(m=>m.isMesh&&(m.userData.it=h));g.add(h);it.push({h,parts,box,name,ru,de,op});return h});
 const c={g,it,S,...o,anim:[],pts:[],halos:[]};
 it.forEach(i=>{const b=i.box;for(let q=0;q<8;q++)c.pts.push(new V(q&1?b.min.x:b.max.x,q&2?b.min.y:b.max.y,q&4?b.min.z:b.max.z));
  i.h.traverse(m=>{const u=m.userData;if(['sway','tail','wag','head','nod','arm','wing','leg','bee','peck','flap','drift','hand','steam','swing','leaf','bob'].some(k=>u[k]!==undefined))c.anim.push([m,u,m.position.clone(),m.rotation.clone(),i]);if(u.sky)c.sky=m.material;if(u.dim)(c.dim||=[]).push([m.material,m.material.color.clone()])})});
 o.lights.forEach(p=>{const s=sprite('#ffbf70',2.6);s.position.set(...p);g.add(s);c.halos.push(s)});
 if(S.shaft){const [x,z,w]=S.shaft,y0=2.3,y1=4.5,f=new T.BufferGeometry(),P=[[x,y1,z-w/2],[x,y1,z+w/2],[x+6,.05,z+w/2+1.4],[x+6,.05,z-w/2+1.4],[x,y0,z-w/2],[x,y0,z+w/2],[x+2.9,.05,z+w/2+.7],[x+2.9,.05,z-w/2+.7]];
  f.setAttribute('position',new T.Float32BufferAttribute([0,1,2,0,2,3,4,5,6,4,6,7].flatMap(i=>P[i]),3));f.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,1,0,0,1,1,0,0,0,0,1,1,1,1,0,0,1,1,0,0,0],2));
  c.shaft=new T.Mesh(f,new T.MeshBasicMaterial({color:'#ffe3ae',map:K.canvas(8,64,g=>{const r=g.createLinearGradient(0,0,0,64);r.addColorStop(0,'#fff');r.addColorStop(1,'#000');g.fillStyle=r;g.fillRect(0,0,8,64)}),blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide}));g.add(c.shaft)}
 {const n=S.out?36:60,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=K.rnd()*9-4.5;a[i*3+1]=.4+K.rnd()*4;a[i*3+2]=K.rnd()*9-4.5}c.dust=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(a,3)),new T.PointsMaterial({size:S.out?.13:.055,map:K.glowTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:'#ffe9b0',opacity:.7}));c.dust.userData.a=a.slice();g.add(c.dust)}
 c.hen=K.hen();c.hen.updateMatrixWorld(true);K.bake(c.hen);c.hen.traverse(m=>{const u=m.userData;if(m.isMesh)u.it=c.hen;if(u.wing||u.leg||u.head)c.anim.push([m,u,m.position.clone(),m.rotation.clone(),{h:c.hen}])});c.hen.userData={...c.hen.userData,name:'hen',ru:'ку́рица',de:'Henne',op:{}};c.hen.position.set(S.hen[0],0,S.hen[1]);dress(c.hen);if(S.map)c.hen.scale.setScalar(.6);c.hen.rotation.y=.7;g.add(c.hen);
 c.pts.push(new V(5.4,-.6,5.4),new V(-5.4,-.6,5.4),new V(5.4,-.6,-5.4));
 // where the hen can walk: everything lower than herself blocks, rugs and paths do not
 const N=44,B=o.bounds-.3,cell=c.cell=(x,z)=>[Math.round((x+5.5)*4),Math.round((z+5.5)*4)];c.free=(i,j)=>{const x=i/4-5.5,z=j/4-5.5;return Math.abs(x)<B&&Math.abs(z)<B&&!c.block[i*99+j]};c.block={};const area=([a,b,d,e],v)=>{for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const x=i/4-5.5,z=j/4-5.5;if(x>a&&x<d&&z>b&&z<e)v?c.block[i*99+j]=1:delete c.block[i*99+j]}};
 for(const t of it){if(t.op.walk||t.name==='_'||t.op.block)continue;for(const p of t.parts){if(p.min.y>1.3||p.max.y<.06)continue;for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const x=i/4-5.5,z=j/4-5.5,d=S.map?.12:.42;if(x>p.min.x-d&&x<p.max.x+d&&z>p.min.z-d&&z<p.max.z+d)c.block[i*99+j]=1}}}
 for(const t of it)t.op.block&&area(t.op.block,1);c.bridge=up=>{for(const t of it)t.op.pass&&area(t.op.pass,up)};
 if(S.out&&c.wx||S.win){const k=weather(),n=(k==='snow'?260:k==='rain'?200:0)/(S.win?5:1),a=new Float32Array(n*(k==='rain'?6:3)),g=new T.BufferGeometry();c.fog=k==='fog'&&!S.win;if(n){for(let i=0;i<n;i++){const w=S.win,p=w?[-4.84,w[2]+K.rnd()*(w[3]-w[2]),w[0]+K.rnd()*(w[1]-w[0])]:[K.rnd()*10-5,K.rnd()*6,K.rnd()*10-5];k==='rain'?a.set([...p,p[0]+.02,p[1]+.3,p[2]],i*6):a.set(p,i*3)}g.setAttribute('position',new T.BufferAttribute(a,3));c.fall=k==='rain'?new T.LineSegments(g,new T.LineBasicMaterial({color:'#7fa6cf',transparent:true,opacity:.7})):new T.Points(g,new T.PointsMaterial({size:(S.win?.22:.3)/Math.tan(cam.fov*PI/360),map:K.glowTex,transparent:true,depthWrite:false,color:'#ffffff'}));c.fall.userData.s=k==='rain'?7:.7;c.fall.userData.lo=S.win?S.win[2]:0;c.fall.userData.h=S.win?S.win[3]-S.win[2]:6;c.fall.raycast=()=>{};c.fall.frustumCulled=false;c.g.add(c.fall)}}
 return c}
function path(x,z){ // shortest free way to the nearest reachable spot
 const c=cur,[si,sj]=c.cell(c.hen.position.x,c.hen.position.z),from={[si*99+sj]:-1},q=[[si,sj]];let best=null,bd=1e9;
 for(let n=0;n<q.length;n++){const [i,j]=q[n],d=Math.hypot(i/4-5.5-x,j/4-5.5-z);if(d<bd){bd=d;best=i*99+j}for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const k=(i+a)*99+j+b;if(from[k]!==undefined||!c.free(i+a,j+b)||(a&&b&&(!c.free(i+a,j)||!c.free(i,j+b))))continue;from[k]=i*99+j;q.push([i+a,j+b])}}
 const r=[];for(let k=best;k!==-1&&k!=null;k=from[k])r.unshift(new V((k/99|0)/4-5.5,0,k%99/4-5.5));return r.slice(1)}
const built={};
function show(k){
 if(k===id)return;$('#fade').classList.add('on');setTimeout(()=>{talk.close();if(cur)scene.remove(cur.g);id=k;cur=fresh(k);for(const o of Object.keys(built))if(Object.keys(built).length>4&&o!==k&&o!=='karte'){free(built[o].g);delete built[o]}dress(cur.hen);scene.add(cur.g);safe(()=>history.replaceState(null,'','#'+k));mark();zoom=1;az=PI/4;el=W<H*.7?.78:.56;label=null;$('#lab').hidden=true;light();ui();$('#fade').classList.remove('on');if(cur.S.map)call()},still||!id?0:260)}
// room and map are built anew when something was bought, tidied up or learned
const stamp=k=>k==='zimmer'?JSON.stringify([ST.own,ST.hide,ST.tidy,ST.sv,ST.sc,dayN(),over()]):k==='karte'?JSON.stringify([ST.own,ST.hide]):k==='party'?''+wed():'';
function fresh(k){if(built[k]&&built[k].stamp!==stamp(k)){free(built[k].g);delete built[k]}const c=built[k]||=build(k);c.stamp=stamp(k);return c}
function redo(){if(cur.stamp===stamp(id))return ui();const p=cur.hen.position.clone();scene.remove(cur.g);cur=fresh(id);cur.hen.position.copy(p);ways=[];fx=[];hide();scene.add(cur.g);mark();light();ui()}
const free=g=>g.traverse(m=>{m.geometry?.dispose();m.material?.map?.dispose()});
// the map: a golden sign over the house where somebody is waiting for her
let sign=null;
function mark(){if(cur.S.map)for(const i of cur.it){const k=i.op.go,l=cur.g.getObjectByName('lock_'+k);if(!k||k==='zimmer')continue;if(isOpen(k))l?.removeFromParent();else if(!l){const c=i.box.getCenter(new V()),g=K.G(K.box(.34,.28,.16,'#f2b63c',.05),K.at(K.tor(.11,.032,'#8a8f96',PI),0,.27),K.at(K.sph(.035,'#5a3b10',8),0,.15,.08));g.name='lock_'+k;g.position.set(c.x,i.box.max.y+.06,c.z);g.rotation.y=.78;g.traverse(m=>m.userData.it=i.h);cur.g.add(g);cur.pts.push(new V(c.x,i.box.max.y+.5,c.z))}}
 if(sign)sign.removeFromParent();sign=null;const d=cur.S.map&&due(),i=d&&cur.it.find(i=>i.name==='go_'+d.id);if(!i)return;const c=i.box.getCenter(new V()),g=new T.Group();g.add(K.G(K.at(K.sph(.11,K.glow('#ffc22e',.5),16),0,.1),K.at(K.cap(.1,.28,K.glow('#ffc22e',.5)),0,.3)));g.position.set(c.x,i.box.max.y+.12,c.z);g.userData.y=g.position.y;g.traverse(m=>m.userData.it=i.h);cur.pts.push(new V(c.x,i.box.max.y+1.1,c.z));cur.g.add(sign=g)}
function light(){
 const t=TOD[tod],L=t.lamp*(lampsOn?1:0),out=cur.S.out;scene.background=t.tex||=K.canvas(512,512,g=>{const r=g.createRadialGradient(256,230,20,256,256,370);r.addColorStop(0,t.bg[0]);r.addColorStop(1,t.bg[1]);g.fillStyle=r;g.fillRect(0,0,512,512);if(tod==='night'){g.fillStyle='#ffffffaa';for(let i=0;i<70;i++){g.beginPath();g.arc(K.rnd()*512,K.rnd()*300,K.rnd()*.9+.2,0,7);g.fill()}}});document.body.dataset.tod=tod;
 hemi.color.set(t.h[0]);hemi.groundColor.set(t.h[1]);hemi.intensity=t.h[2];sun.color.set(t.s[0]);sun.intensity=t.s[1];sun.position.set(...t.s[2]);scene.environmentIntensity=t.env;R.toneMappingExposure=tod==='night'?1.12:1.02;
 K.lampMats().forEach(m=>m.emissiveIntensity=(m.side===T.DoubleSide?.55:2.2)*L+.03);K.glows().forEach(m=>m.emissiveIntensity=m.lampI*(.12+L));
 pool.forEach((p,i)=>{const q=cur.lights[i];p.visible=!!q;if(q){p.position.set(...q);p.intensity=(out?11:13)*L}});cur.halos.forEach(h=>h.material.opacity=.27*L);
 if(cur.sky){cur.sky.map=K.sky(tod)};(cur.dim||[]).forEach(([m,c])=>m.color.copy(c).multiplyScalar(tod==='night'?.35:tod==='eve'?.75:1));if(cur.shaft){cur.shaft.material.opacity=t.shaft;cur.shaft.material.color.set({day:'#ffe9bd',eve:'#ff9d5c',night:'#8ea6ff'}[tod])}
 cur.dust.material.color.set(tod==='night'&&out?'#d9ff8a':'#ffe9b0');cur.dust.visible=!out||tod==='night';cur.bridge(tod==='day'?0:1);scene.fog=cur.fog?new T.Fog(t.bg[1],20,52):null;dirty=true;if(talk.on)talk.draw()}
// ---- camera: the whole scene always fits between the top and the bottom bar ----
let W,H,dirty=true,view={},ratio=2; // ratio goes down by itself on slow devices
function size(){W=innerWidth;H=innerHeight;if(!W||!H)return; // the tab is hidden
 R.setPixelRatio(Math.min(devicePixelRatio,W*H>1.6e6?1.5:2,ratio));R.setSize(W,H,false);talk.lay();dirty=true}
function fit(){
 const br=$('#bar').getBoundingClientRect(),side=br.left>W*.4,tight=talk.on&&H<640&&W<600,top=tight?6:$('#top').getBoundingClientRect().bottom+8,bot=side?tabs?82:12:H-br.top+8,rt=side?W-br.left+4:0,uh=Math.max(120,H-top-bot),th=Math.tan(cam.fov*PI/360),tx=th*(W-rt)/H*.965,ty=th*uh/H*.97,a=az+sway,d=new V(Math.sin(a)*Math.cos(el),Math.sin(el),Math.cos(a)*Math.cos(el)),r=new V(Math.cos(a),0,-Math.sin(a)),u=new V().crossVectors(d,r),c=new V(0,1.6,0);let D=20;
 for(let n=0;n<6;n++){D=0;let x0=9,x1=-9,y0=9,y1=-9;const q=cur.pts.map(p=>{const e=p.clone().sub(c);return [e.dot(r),e.dot(u),e.dot(d)]});for(const [x,y,z] of q)D=Math.max(D,z+Math.abs(x)/tx,z+Math.abs(y)/ty);for(const [x,y,z] of q){const X=x/(D-z)/tx,Y=y/(D-z)/ty;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}c.addScaledVector(r,(x0+x1)/2*D*tx*.9).addScaledVector(u,(y0+y1)/2*D*ty*.9)}
 let ox=rt/2,oy=(bot-top)/2;cam.zoom=1;
 if(near>0&&talk.who){const b=near*near*(3-2*near),h=head(),p=new V(h.x,h.y-1,h.z);c.lerp(p,b);const z=Math.min(3.2,Math.max(1,uh*(tight?.62:.5)/(2.6/(2*D*th)*H)));cam.zoom=1+(z-1)*b;const hy=Math.min(uh*.6,Math.max($('#say').offsetHeight+(tight?6:22),uh*.34)),px=(Math.cos(el)/(2*D*th)*H)*cam.zoom;oy+=(H/2-px-top-hy-oy)*b}
 cam.aspect=W/H;cam.position.copy(c).addScaledVector(d,D/zoom);cam.up.set(0,1,0);cam.lookAt(c);cam.setViewOffset(W,H,ox,oy,W,H);cam.near=Math.max(.5,D/zoom-14);cam.far=D/zoom+16;cam.updateProjectionMatrix();cam.updateMatrixWorld();view={top,bot,tight}}
let near=0;const head=()=>{if(talk.who===cur.hen){const b=new T.Box3().setFromObject(cur.hen);return new V((b.min.x+b.max.x)/2,b.max.y,(b.min.z+b.max.z)/2)}const b=cur.it.find(i=>i.h===talk.who)?.box;return b?new V((b.min.x+b.max.x)/2,b.max.y,(b.min.z+b.max.z)/2):new V(0,2,0)};
// ---- touching ----
const ray=new T.Raycaster(),ptr=new Map();let pinch=0;
const el0=$('#c');
el0.addEventListener('pointerdown',e=>{el0.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=ptr.size>1?99:0;idle=performance.now()});
el0.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);idle=performance.now();
 if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom=Math.min(2.4,Math.max(1,zoom*d/pinch));pinch=d;dirty=true}else if(moved>6){az=Math.min(1.42,Math.max(.15,az-dx*.006));el=Math.min(1.05,Math.max(.26,el+dy*.005));dirty=true}});
const up=e=>{if(!ptr.delete(e.pointerId))return;pinch=0;if(e.type==='pointerup'&&moved<=6)tap(e.clientX,e.clientY)};el0.addEventListener('pointerup',up);el0.addEventListener('pointercancel',up);
el0.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.min(2.4,Math.max(1,zoom*Math.exp(-e.deltaY*.001)));dirty=true;idle=performance.now()},{passive:false});
function hit(x,y){ray.setFromCamera(new T.Vector2(x/W*2-1,1-y/H*2),cam);return ray.intersectObject(cur.g,true).find(h=>h.object.isMesh&&h.object!==cur.shaft&&h.object.visible)}
function tap(x,y){const h=hit(x,y);if(!h)return hide();let i=h.object;while(i&&!i.userData.it)i=i.parent;const it=i?.userData.it;if(talk.on){if(talk.far&&it?.userData.ru&&it!==cur.hen&&it!==person())talk.found({ru:it.userData.ru,de:it.userData.de,name:it.userData.name});else if(it?.userData.name==='bridge')talk.act('p:b');return}if(it&&it===person())return talk.open(id);if(it?.userData.ru)return touch(it);hide();if(h.point.y<.3)walk(h.point.x,h.point.z)}
// n things of the scene that can be seen right now, for „Где э́то?“
function pick(n){const k=near,z=zoom;near=0;zoom=1;fit();const L=cur.it.filter(i=>i.ru&&i.h!==person()).map(i=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),r=[];
 for(const i of L){if(r.length===n)break;if(r.some(q=>q.ru===i.ru))continue;if(i.parts.slice(0,8).some(b=>{const s=b.getCenter(new V()).project(cam);let m=hit((s.x+1)/2*W,(1-s.y)/2*H)?.object;while(m&&!m.userData.it)m=m.parent;return m?.userData.it===i.h}))r.push(i)}near=k;zoom=z;dirty=true;return r}
let label=null,ways=[],after=null,fx=[];
const hide=()=>{label=null;$('#lab').hidden=true};
function walk(x,z,f){ways=path(x,z);after=f||null}
function touch(h){
 const u=h.userData,t=new T.Box3().setFromObject(h);label=new V((t.min.x+t.max.x)/2,t.max.y+.1,(t.min.z+t.max.z)/2);
 const S=u.name==='hen'?henTalk():SAY[id]?.[u.name],n=S&&(u.told=(u.told??-1)+1)%(S.length+1),[ru,d]=n?S[n-1]:[u.ru,u.de]; // first the word, then what it says
 $('#lab').innerHTML=`<b lang="ru">${ru}</b>${de?`<small>${d}</small>`:''}${u.go&&isOpen(u.go)&&counts(u.go)?`<small class="ct">${counts(u.go).join(' / ')} <span lang="ru">слов</span></small>`:''}`;$('#lab').hidden=false;speak($('#lab b').textContent);
 if(!((ST.sn||={})[id]||=[]).includes(u.name)){ST.sn[id].push(u.name);save();spark(label)}
 h.userData.jump=performance.now();if(u.go||u.open||u.act){clearTimeout(going);const at=id;going=setTimeout(()=>{if(id!==at)return;u.go?enter(u.go):u.open?window_(u.open):job(u.act)},750)}if(u.name!=='hen')walk((t.min.x+t.max.x)/2,(t.min.z+t.max.z)/2);
 if(u.lamp){lampsOn=!lampsOn;light()}if(u.a==='tv')u.on=!u.on;if(u.a==='notes')notes(label);if(u.a==='purr')notes(label,'#ff8fa3');if(u.a==='apples')notes(label,'#ff6a5a');ui()}
let going=0;const window_=(k,x)=>{hide();if(k==='story')return tell();win(k,{de:()=>de,flip:()=>{de=!de;hide();ui();talk.draw()},speak,place:()=>SC[id].ru,go:show,story:k=>k===id?tell():enter(k),accept:()=>{accept();toast('📜 Поруче́ние при́нято!');ui();enter(due().id)},closed:()=>{dress(cur.hen);redo();mark()}},x)};
// the next step of the story: go there, then read, hear or talk
function tell(){const s=now();if(!s)return window_('phone');if(s.at!==id)return enter(s.at);if(s.s.d)return window_('real',{id,d:s.s.d,story:1});talk.open(id);talk.act('story')}
// into a place: closed ones have to be opened, an errand starts with a sentence about the way
function enter(k){const q=due();if(SC[k]&&!isOpen(k)&&k!=='karte')return window_('place',{id:k});
 if(cur.S.map&&q?.on&&q.id===k&&ST.at!==k&&WAY[ST.at])return talk.solo([{l:['Идём! Отку́да и куда́?','Gehen wir! Woher und wohin?'],q:zWay(ST.at,k)}],()=>{ST.at=k;save();show(k)},['weg','Unterwegs']);
 show(k)}
// jobs in the room: the thing on the floor, souvenirs that ask where they are from
function job(a){if(a==='tidy'){const t=tidy();return t&&talk.put(id,t,()=>{ST.tidy=dayN();coin(5);toast('🧹 Тепе́рь всё на ме́сте! +5 моне́т');redo()})}
 const k=a.slice(2);if(!dueS(k))return;const [pic,ru,d]=SUV[k];talk.solo([{l:[`Отку́да ${ru}?`,`${d} – woher?`],q:zFrom(k),show:[pic,ru]}],miss=>{const l=miss?0:Math.min(SRI.length-1,(ST.sv[k]?.[1]??-1)+1);ST.sv[k]=[dayN()+SRI[l],l];coin(5);toast('+5 моне́т');redo()},['zimmer','Andenken'])}
const henTalk=()=>{const x=wWx(),L=[...HSAY,...(HSAYW[x.k]||[]),...(x.tod==='night'?HSAYW.night:[])];return [L[Math.random()*L.length|0]]};
// on the map somebody calls until the errand is accepted
function call(){const q=due();if(!q||q.on||!sign)return;label=sign.position.clone().add(new V(0,.75,0));$('#lab').innerHTML=`<b lang="ru">${QCALL[q.key]}</b>`;$('#lab').hidden=false}
// in the room the hen says something by herself now and then
setInterval(()=>{if(id!=='zimmer'||talk.on||label||document.hidden||document.querySelector('dialog[open]')||Math.random()<.4)return;const b=new T.Box3().setFromObject(cur.hen),[r,d]=henTalk()[0];if(ways.length)return;label=new V((b.min.x+b.max.x)/2,b.max.y+.1,(b.min.z+b.max.z)/2);$('#lab').innerHTML=`<b lang="ru">${r}</b>${de?`<small>${d}</small>`:''}`;$('#lab').hidden=false;const me=label;setTimeout(()=>label===me&&hide(),5000)},14000);
const WHO={cafe:'olga',markt:'galya',datscha:'baba'},person=()=>cur.it.find(i=>i.name===(cur.S.who||WHO[id]))?.h;
function spark(p){for(let i=0;i<12;i++)add(p,'#ffd76a',.22,new V(Math.sin(i*.52)*1.6,1.1+K.rnd()*1.4,Math.cos(i*.52)*1.6),900,3)}
function notes(p,c='#9db2ff'){for(let i=0;i<6;i++)add(p,c,.3,new V(Math.sin(i*2)*.5,1.1,Math.cos(i*2)*.5),1700,0,i*170)}
function add(p,c,s,v,ms,g,wait=0){const o=sprite(c,s,1);o.position.copy(p);o.visible=false;cur.g.add(o);fx.push({o,v,g,p:p.clone(),ms,t:performance.now()+wait,par:cur.g})}
function speak(t,rate=.85){if(app)return app.say(t,rate);safe(()=>{speechSynthesis.cancel();const s=new SpeechSynthesisUtterance(t.replace(/\u0301/g,''));s.lang='ru-RU';s.rate=rate;const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('ru'));if(v)s.voice=v;speechSynthesis.speak(s)})}
// ---- small bar at the bottom ----
const words=()=>cur.it.filter(i=>i.ru&&(!cur.S.map||i.op.go));
function ui(){
 const w=words(),n=w.filter(i=>ST.sn?.[id]?.includes(i.name)).length;
 $('#coin b').textContent=ST.c;const x=wWx(),G={morning:['До́брое у́тро!','Guten Morgen!'],day:['До́брый день!','Guten Tag!'],evening:['До́брый ве́чер!','Guten Abend!'],night:['До́брой но́чи!','Gute Nacht!']}[x.tod],M={snow:['Сего́дня снег.','Heute schneit es.'],rain:['Сего́дня дождь.','Heute regnet es.'],fog:['Сего́дня тума́н.','Heute ist es neblig.'],clear:x.tod==='night'?['Я́сная ночь.','Klare Nacht.']:['Сего́дня со́лнечно.','Heute ist es sonnig.']}[x.k];$('#hi').hidden=id!=='zimmer';$('#hi').innerHTML=`<span lang="ru">${G[0]} ${M[0]}</span>${de?`<small>${G[1]} ${M[1]}</small>`:''}`;
 {const s=now(),h=s?.at===id,p=s&&(s.at==='zimmer'?SC.zimmer:SC[s.at]);$('#story').className=h?'gold':'';$('#story').innerHTML=s?`<span aria-hidden="true">📖</span><span><span lang="ru">${s.ru}${h?'':' → '+p.ru}</span>${de?`<small lang="de">${s.de}${h?'':' → '+p.de}</small>`:''}</span><em aria-label="Kapitel ${s.n+1} von ${CH.length}">${s.n+1} / ${CH.length}</em>`:`<span aria-hidden="true">📖</span><span><span lang="ru">Сва́дьба в Петербу́рге</span>${de?'<small lang="de">Die Hochzeit in Petersburg</small>':''}</span><em>✓</em>`}
 const q=due(),B=(a,i,r,d,c='')=>`<button ${a} class="${c}"><span aria-hidden="true">${i}</span><span><span lang="ru">${r}</span>${de?`<small lang="de">${d}</small>`:''}</span></button>`;
 $('#scenes').innerHTML=cur.S.map?(q?B(q.on?`data-k="${q.id}"`:'data-quest="1"','❗',`${q.title} → ${SC[q.id].ru}`,`${q.de} → ${SC[q.id].de}`,'gold'):B('data-k="zimmer"','🏠','В ко́мнату','Ins Zimmer')):B('data-k="karte"','🗺️','Ка́рта','Karte')+(person()?B('data-talk="1"',q?.id===id?'❗':'💬','Поговори́ть','Reden','main'):'')+(id==='pc'?B('data-win="shop"','💻','Магази́н','Shop'):'')+(id==='zimmer'?step(B,q):'');
 $('#mini').hidden=id!=='zimmer';$('#mini').innerHTML=id!=='zimmer'?'':[['win="shelf"','📚','Кни́ги','Bücher'],['win="shop"','💻','Магази́н','Shop'],['win="hshop"','🧺','Оде́жда','Kleidung'],['win="game"','🎯','Слова́','Wörter'],['win="roulette"','🎰','Руле́тка','Roulette'],...(ST.bday===dayN()?[]:[['gift="1"','🎁','Пода́рок','Geschenk']])].map(([a,i,r,d])=>`<button data-${a}><span aria-hidden="true">${i}</span><span lang="ru">${r}</span>${de?`<small lang="de">${d}</small>`:''}</button>`).join('');
 $('#cnt').innerHTML=`<span lang="ru">${cur.S.map?'Места́':'Слова́'}</span> ${n} / ${w.length}`;$('#pr').style.width=n/w.length*100+'%';
 document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tod));$('#de').setAttribute('aria-pressed',de);
 $('#list').innerHTML=w.map(i=>`<button data-w="${i.name}" class="${ST.sn?.[id]?.includes(i.name)?'ok':''}" lang="ru">${i.ru}${de?`<small lang="de">${i.de}</small>`:''}</button>`).join('');dirty=true}
// the next step in the room, as in the app: tidy up, remember a souvenir, somebody's errand
const step=(B,q)=>{const t=tidy(),s=souvenirs().find(dueS);return t?B('data-job="tidy"','🧹','Убра́ть','Aufräumen','gold'):s?B(`data-job="s:${s}"`,'❓',`Отку́да ${SUV[s][1]}?`,`${SUV[s][2]} – woher?`,'gold'):q?B('data-k="karte" data-x="1"','❗','Пойдём!','Gehen wir!','gold'):''};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.closest('dialog'))return;if(b.dataset.k)enter(b.dataset.k);if(b.id==='story')tell();if(b.dataset.win)window_(b.dataset.win,b.dataset.win==='game'?{id:next()}:{});if(b.dataset.job)job(b.dataset.job);if(b.dataset.quest)window_('quest',{q:due()});if(b.dataset.gift){bonus();ui()}if(b.dataset.talk){const p=person();if(!((ST.sn||={})[id]||=[]).includes(p.userData.name)){ST.sn[id].push(p.userData.name);save()}talk.open(id)}if(b.dataset.t){tod=b.dataset.t;lampsOn=true;light();ui()}if(b.id==='de'){de=!de;hide();ui();talk.draw()}if(b.id==='wbtn'){const l=$('#sheet');l.hidden=!l.hidden;b.setAttribute('aria-expanded',!l.hidden)}if(b.dataset.w){$('#sheet').hidden=true;$('#wbtn').setAttribute('aria-expanded',false);touch(cur.it.find(i=>i.name===b.dataset.w).h)}});
// the tab bar of the app shows in the room only, like before
let tabs=null;const bar=()=>{const b=!!app&&id==='zimmer'&&!talk.on&&!$('#win').open;if(b!==tabs){tabs=b;document.body.classList.toggle('tabs',b);app?.tabs(b);dirty=true}};
// the tab is opened again or the progress came from another device
const wake=()=>{if(!cur)return;tabs=null;size();if(cur.stamp!==stamp(id))talk.close();redo();dress(cur.hen);mark()};
// ---- life ----
let sway=0,last=0,slow=16,prev=0,tuned=0;
function frame(now){
 const t=now/1000,dt=Math.min(.05,t-last);last=t;if(!cur||!W||!H)return;bar();if(!dirty&&$('#win').open){prev=now;return} // nothing moves behind an open window
 const w=!still&&!ptr.size&&now-idle>3500&&zoom<1.01?Math.sin((now-idle-3500)/5200)*.09:sway*.9;if(Math.abs(w-sway)>1e-5){sway=w;dirty=true}
 {const n=Math.max(0,Math.min(1,near+(talk.on&&!talk.far?1:-1)*(still?1:dt*2)));if(n!==near){near=n;dirty=true}}talk.frame(t,dt);slow=slow*.95+(now-prev)*.05;prev=now;if(slow>34&&t>6&&now-tuned>2500&&ratio>.8){ratio=Math.max(.8,ratio*.8);tuned=now;slow=20;size()}
 if(dirty){dirty=false;fit()}
 const hen=cur.hen,go=ways[0];let run=0;
 if(go){const d=go.clone().sub(hen.position);d.y=0;const l=d.length(),s=2.6*dt;if(l<=s){hen.position.x=go.x;hen.position.z=go.z;ways.shift()}else{hen.position.addScaledVector(d,s/l);let a=Math.atan2(d.x,d.z)-hen.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));hen.rotation.y+=a*Math.min(1,dt*11)}run=1;hen.position.y=Math.abs(Math.sin(t*13))*.07}else hen.position.y=0;
 for(const [m,u,p,r,i] of cur.anim){const q=still?0:1;
  if(u.sway)m.rotation.z=r.z+Math.sin(t*1.1+p.x*3+i.h.position.x)*u.sway*q,m.rotation.x=r.x+Math.cos(t*.9+i.h.position.z)*u.sway*.6*q;
  if(u.tail)m.rotation.z=r.z+Math.sin(t*1.7)*.25*q;if(u.wag)m.rotation.z=Math.sin(t*9)*.45*q;
  if(u.head)m.position.z=p.z+(run?Math.sin(t*13)*.04:0),m.rotation.y=run?0:Math.sin(t*.8)*.35*q,m.rotation.x=!run&&Math.sin(t*.37)>.93?.5:0;
  if(u.nod)m.rotation.z=Math.sin(t*1.1)*.04*q,m.rotation.y=Math.sin(t*.5)*.18*q;
  if(u.arm){const j=now-(i.h.userData.jump||-9e9);m.rotation.z=j<2200&&u.arm>0?2.5+Math.sin(j/110)*.28:r.z+Math.sin(t*1.3)*.03*u.arm*q}
  if(u.wing)m.rotation.z=u.wing*(now-(i.h.userData.jump||-9e9)<800?.9+Math.sin(t*34)*.5:.08);if(u.leg)m.rotation.x=run?Math.sin(t*13)*.65*u.leg:0;
  if(u.bee!==undefined){const a=t*(1.1+u.bee*.13)+u.bee*1.7;m.position.set(Math.sin(a)*.75,1.45+Math.sin(a*2.3)*.16,Math.cos(a)*.75);m.rotation.y=a}
  if(u.peck)m.rotation.x=Math.max(0,Math.sin(t*1.3+u.peck)-.55)*1.5*q;if(u.flap!==undefined)m.rotation.x=Math.sin(t*2.1+u.flap*.7)*.16*q;if(u.drift)m.position.x=p.x+Math.sin(t*.12)*u.drift*q;
  if(u.swing!==undefined)m.rotation.x=Math.sin(t*1.5+u.swing*1.9)*.3*q;if(u.leaf){const a=-u.leaf*(tod==='day'?0:1.05);m.rotation.z+=(a-m.rotation.z)*(still?1:Math.min(1,dt*1.6))}
  if(u.hand){const d=new Date();m.rotation.z=-(u.hand==='h'?(d.getHours()%12+d.getMinutes()/60)/12:d.getMinutes()/60)*2*PI}
  if(u.steam)m.children.forEach(s=>{const k=(t*.33+s.userData.st)%1;s.position.set(Math.sin((k+s.userData.st)*5)*.07*u.steam,k*.8*u.steam,0);s.scale.setScalar((.14+k*.34)*u.steam);s.material.opacity=Math.sin(k*PI)*.34})}
 for(const i of cur.it){const u=i.h.userData;if(u.a==='bob'&&!still)i.h.position.y=u.base+Math.sin(t*1.1+i.h.position.x)*.035;if(!u.jump)continue;const k=(now-u.jump)/620;if(k>1){i.h.position.y=u.base;i.h.scale.setScalar(1);if(now-u.jump>2400)u.jump=0;continue}const s=Math.sin(k*PI*2)*(1-k);i.h.scale.set(1+s*.03,1+s*.07,1+s*.03);if(u.a==='hop')i.h.position.y=u.base+Math.abs(Math.sin(k*PI))*.5}
 if(hen.userData.jump){const k=(now-hen.userData.jump)/600;if(k<1)hen.position.y=Math.sin(k*PI)*.55;else if(k>2)hen.userData.jump=0}
 cur.g.traverse(m=>{if(m.userData.tv)m.material.color.set(tvOn()?(Math.sin(t*7)>.3?'#ffffff':'#dfe6ff'):'#4a5170')});
 {const a=cur.dust.geometry.attributes.position,b=cur.dust.userData.a;if(!still&&cur.dust.visible){for(let i=0;i<a.count;i++){a.array[i*3]=b[i*3]+Math.sin(t*.25+i)*.5;a.array[i*3+1]=b[i*3+1]+Math.sin(t*.35+i*2)*.35;a.array[i*3+2]=b[i*3+2]+Math.cos(t*.22+i*3)*.5}a.needsUpdate=true}}
 if(sign&&!still)sign.position.y=sign.userData.y+Math.abs(Math.sin(t*2.4))*.16;
 if(cur.fall){const a=cur.fall.geometry.attributes.position,l=cur.fall.isLineSegments?6:3;for(let i=0;i<a.array.length;i+=l){let d=-cur.fall.userData.s*dt*(still?0:1);if(a.array[i+1]+d<cur.fall.userData.lo)d+=cur.fall.userData.h;a.array[i+1]+=d;if(l===6)a.array[i+4]+=d;else if(!cur.S.win)a.array[i]+=Math.sin(t+i)*.002}a.needsUpdate=true}
 fx=fx.filter(f=>{const k=now-f.t;if(k<0)return true;const s=k/1000;if(k>f.ms){f.par.remove(f.o);f.o.material.dispose();return false}f.o.visible=true;f.o.position.copy(f.p).addScaledVector(f.v,s);f.o.position.y-=f.g*s*s/1;f.o.material.opacity=1-k/f.ms;return true});
 if(label){const p=label.clone().project(cam),e=$('#lab'),x=(p.x+1)/2*W,y=(1-p.y)/2*H,w=e.offsetWidth/2+8;e.style.transform=`translate(${Math.min(W-w,Math.max(w,x))}px,${Math.max(view.top+e.offsetHeight,y)}px) translate(-50%,-100%)`}
 if(talk.on){const p=head().project(cam),e=$('#say'),w=e.offsetWidth/2+8,x=(p.x+1)/2*W,rt=$('#bar').getBoundingClientRect(),mx=rt.left>W*.4?rt.left:view.tight?W-58:W,X=Math.min(mx-w,Math.max(w,x));e.style.transform=`translate(${X}px,${Math.max(view.top+e.offsetHeight,(1-p.y)/2*H-8)}px) translate(-50%,-100%)`;e.style.setProperty('--t',`${Math.max(18,Math.min(e.offsetWidth-18,x-X+e.offsetWidth/2))}px`)}
 R.render(scene,cam);talk.render(R)}
const tvOn=()=>cur.it.find(i=>i.name==='tv')?.h.userData.on!==true;
addEventListener('resize',size);addEventListener('keydown',e=>{const d={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[e.key];if(d&&document.activeElement?.closest('#sheet')==null){az=Math.min(1.42,Math.max(.15,az+d[0]));el=Math.min(1.05,Math.max(.26,el+d[1]));idle=performance.now();dirty=true}});
const talk=Talk({env:scene.environment,still,hen:()=>cur.hen,win:(k,at)=>window_(k,{id:at}),go:k=>enter(k),de:()=>de,tod:()=>tod,person,speak,show,refit:()=>dirty=true,name:k=>[SC[k].ru,SC[k].de],hop:()=>{cur.hen.userData.jump=performance.now()},cheer:(h,love)=>{const b=new T.Box3().setFromObject(h),p=new V((b.min.x+b.max.x)/2,b.max.y,(b.min.z+b.max.z)/2);love?notes(p,'#ff6f8b'):spark(p);ui()},words:n=>pick(n),hint:h=>{const b=new T.Box3().setFromObject(h);h.userData.jump=performance.now();spark(new V((b.min.x+b.max.x)/2,b.max.y+.1,(b.min.z+b.max.z)/2))},unhint:hide,walkTo:h=>{hide();walk(h.position.x+.6,h.position.z+1.6)},dress:()=>{dress(cur.hen)}});
window.W3={wake,ui,ST,tell,now,recall,win_,due,enter,job,redo,window_,talk,frame,fit,size,hit,path,T,cam,R,scene,get cur(){return cur},show,touch,set:(a,e)=>{az=a;el=e;idle=1e15;sway=0;dirty=true},time:x=>{tod=x;lampsOn=true;light();ui()},get ways(){return ways},SC,view:()=>view,info:()=>R.info.render};
size();document.fonts.load('700 20px "Golos Text"','Аа').catch(()=>{}).then(()=>{show(SC[location.hash.slice(1)]?location.hash.slice(1):'karte');R.setAnimationLoop(frame)});
