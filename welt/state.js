// what stays on the device: coins, opened places, learned words, clothes, things for the room (same names as in the app)
export const safe=f=>{try{return f()}catch(e){return null}};
const LS='welt3dw',old=JSON.parse(safe(()=>localStorage.getItem('welt3dt'))||'{}');
const own={c:1200,at:'cafe',open:['cafe','markt','pc','zimmer'],sc:{...old.done},best:{},w:{},own:[],hide:[],wear:{},books:[],sv:{},...JSON.parse(safe(()=>localStorage.getItem(LS))||'{}')};
if(old.wear&&!own.v){const s={ushanka:'head',shlyapa:'head',ochki:'eyes',sharf:'neck',valenki:'feet'};for(const k in old.wear)if(s[k])own.wear[s[k]]||=k}own.v=1;
// inside the app everything lives in its progress (S.world) and is synced with the account; alone (tests) in localStorage
export const app=safe(()=>parent!==self&&parent.WELT)||null;
const D={w:{},own:[],hide:[],wear:{},books:[],sv:{},sc:{},best:{},open:['cafe','markt']};let seen=null;
const world=()=>{const w=app.S.world;if(w!==seen){for(const k in D)w[k]??=structuredClone(D[k]);seen=w}return w}; // a sync can put a new object there
export const W=app?new Proxy({},{get:(_,k)=>world()[k],set:(_,k,v)=>{world()[k]=v;return true}}):own;
export const save=()=>app?app.save():safe(()=>localStorage.setItem(LS,JSON.stringify(own)));
export const dayN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
export const coin=n=>{W.c+=n;save();const e=document.querySelector('#coin b');if(e)e.textContent=W.c};
let tt=0;export const toast=t=>{const e=document.querySelector('#toast'),d=document.querySelector('dialog[open]');(d||document.body).append(e);e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,3200)};
export const isOpen=k=>k==='pc'||k==='zimmer'||k==='karte'||W.open.includes(k);
// the app's weather: the same all day, by season; the time of day comes from the clock
export function wWx(){const d=new Date(),m=d.getMonth(),h=d.getHours(),r=((dayN()*9301+49297)%233280)/233280,season=m<2||m>10?'w':m<5?'sp':m<8?'su':'au';
 return {k:season==='w'?(r<.7?'snow':r<.85?'fog':'clear'):r<.2?'rain':r<.3?'fog':'clear',season,tod:h>=5&&h<10?'morning':h<17&&h>=10?'day':h>=17&&h<21?'evening':'night'}}
