import W from './worker.js'; // run: node ki/test.mjs (mocked Gemini and Supabase)
import assert from 'node:assert/strict';
let gem=[], prompts=[], auth=200, hit=1;
globalThis.fetch=async (url,opt={})=>{
  url=String(url);
  if(url.includes('/auth/v1/user')) return new Response('{}',{status:auth});
  if(url.includes('/rpc/ki_hit')) return new Response(String(hit),{status:200});
  if(url.includes('generativelanguage')){
    const body=JSON.parse(opt.body); prompts.push(body.contents[0].parts.map(p=>p.text||'[img]').join(''));
    const r=gem.shift(); if(!r) return new Response('{}',{status:503});
    if(r==='throw') throw new Error('net'); if(typeof r==='number') return new Response('{}',{status:r});
    return new Response(JSON.stringify({candidates:[{content:{parts:[{text:typeof r==='string'?r:JSON.stringify(r)}]}}]}),{status:200});
  }
  throw new Error('unexpected '+url);
};
const env={GEMINI_KEY:'k'};
const call=async b=>{const r=await W.fetch(new Request('https://w/',{method:'POST',headers:{Authorization:'Bearer x'},body:JSON.stringify(b)}),env);return [r.status,await r.json()]};
let s,j;
// auth + limit
auth=401;[s]=await call({mode:'translate',text:'Привет'});assert.equal(s,401);auth=200;
hit=999;[s,j]=await call({mode:'translate',text:'Привет'});assert.equal(s,429);hit=1;
// explain: alternative answer accepted, learner context in prompt, older text field still there
gem=[{verdict:'richtig',warum:'Beide Wortstellungen sind möglich.',richtig:'Я живу в Вене.'}];prompts=[];
[s,j]=await call({mode:'explain',task:'Übersetze: Ich wohne in Wien',given:'В Вене я живу.',correct:'Я живу в Вене.',name:'Matvey',level:'A1',weak:['в + Präpositiv']});
assert.equal(s,200);assert.equal(j.verdict,'richtig');assert.ok(j.text.includes('Beide'));
assert.ok(prompts[0].includes('Matvey')&&prompts[0].includes('Niveau A1')&&prompts[0].includes('в + Präpositiv'));
// explain: empty answer is never right; unknown verdict → falsch
gem=[{verdict:'richtig',warum:'x'}];[s,j]=await call({mode:'explain',task:'t',given:'',correct:'c'});assert.equal(j.verdict,'falsch');
gem=[{verdict:'vielleicht',was:'x',warum:'y'}];[s,j]=await call({mode:'explain',task:'t',given:'a',correct:'c'});assert.equal(j.verdict,'falsch');
// explain: unreadable answers move on to the next model, empty content → error, not a fake success
gem=['kein json',{verdict:'teilweise',was:'Endung',warum:'Präpositiv'}];[s,j]=await call({mode:'explain',task:'t',given:'a',correct:'c'});assert.equal(j.verdict,'teilweise');
gem=[{verdict:'falsch'}];[s,j]=await call({mode:'explain',task:'t',given:'a',correct:'c'});assert.equal(s,502);assert.ok(j.error);
// model busy / rate limit / network: falls through, finally a clear error
gem=[503,429,'throw',500];[s,j]=await call({mode:'explain',task:'t',given:'a',correct:'c'});assert.ok(s>=500);assert.ok(/nicht erreichbar/.test(j.error));
gem=[429,429,429,429];[s,j]=await call({mode:'explain',task:'t',given:'a',correct:'c'});assert.equal(s,429);
// chat: learner's name instead of "Agnes", note only together with a fix, help passed on
gem=[{reply:'Привет! Что будете?',de:'Hallo!',fix:'',note:'soll weg',help:'„Будете“ ist höflich.'}];prompts=[];
[s,j]=await call({mode:'chat',who:'Аня',role:'Kellnerin',persona:'',level:'A2',name:'Matvey',history:[{role:'user',text:'Привет, как сказать Kaffee?'}]});
assert.equal(j.note,'');assert.ok(j.help);assert.ok(prompts[0].includes('Matvey: Привет')&&!prompts[0].includes('Agnes'));
gem=[{reply:'Хорошо.',de:'Gut.',fix:'Я хочу кофе.',note:'кофе ist männlich.'}];[s,j]=await call({mode:'chat',who:'Аня',history:[{role:'user',text:'Я хочу кофа'}]});assert.equal(j.note,'кофе ist männlich.');
// practice: answer given away, duplicate sentences and duplicate wrong forms are filtered
gem=[{items:[
 {ru:'Я живу в _.',ok:'Вене',wr:['Вена','Вену','Веной'],de:'a',rule:'r'},
 {ru:'Я живу в _.',ok:'Вене',wr:['Вена','Вену'],de:'dup',rule:'r'},
 {ru:'Вене _ я живу в Вене.',ok:'Вене',wr:['Вена','Вену'],de:'given away',rule:'r'},
 {ru:'Мы идём в _.',ok:'парк',wr:['парке','парке'],de:'same wrong',rule:'r'},
 {ru:'Он пишет _.',ok:'ручкой',wr:['ручка','ручку'],de:'b',rule:'r'},
 {ru:'Это книга _.',ok:'брата',wr:['брат','брату'],de:'c',rule:'r'}]}];
[s,j]=await call({mode:'practice',errors:[{task:'Lücke',correct:'Вене'}],level:'A1'});
assert.equal(s,200);assert.deepEqual(j.items.map(x=>x.de),['a','b','c']);
// word: the dictionary data from the page is in the prompt
gem=[{text:'**Bedeutungen** …'}];prompts=[];[s,j]=await call({mode:'word',word:'стол',de:'Tisch',info:'Genus: m; Plural: столы́',level:'A1'});
assert.equal(s,200);assert.ok(prompts[0].includes('столы́')&&prompts[0].includes('**Grammatik**'));
// text: invalid words rejected, level hint in prompt
[s]=await call({words:['<b>x</b>']});assert.equal(s,400);
gem=[{title:'T',sentences:[{ru:'а',de:'a'},{ru:'б',de:'b'},{ru:'в',de:'c'}]}];prompts=[];[s,j]=await call({words:['кошка'],level:'B1',name:'Agnes'});assert.equal(j.lvl,'B1');assert.ok(prompts[0].includes('Meinungen und Begründungen'));
// level / name validation
gem=[{text:'ok'}];prompts=[];await call({mode:'word',word:'дом',de:'Haus',level:'Z9',name:'<script>x</script>Bob'});assert.ok(prompts[0].includes('Niveau A2')&&!prompts[0].includes('<script>'));
console.log('worker tests: all passed');
