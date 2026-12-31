{
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const fx=s=>frac(esc(s));
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const DAYS=['सोम','मंगळ','बुध','गुरु','शुक्र','शनि','रवि'],DAYF=['सोमवार','मंगळवार','बुधवार','गुरुवार','शुक्रवार','शनिवार','रविवार'];
const ORDER=WEEKS.flat(2).filter(c=>CAPS[c]);
const today=()=>(new Date().getDay()+6)%7;
const dkey=t=>{const d=new Date(t);return`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const time=s=>s<60?`${Math.round(s)} से.`:`${s/60|0} मि. ${Math.round(s%60)} से.`;
const clock=s=>`${s/60|0}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const name=c=>c=='rev-m'?'गणिताची उजळणी':c=='rev-x'?'अवघड विषयाची उजळणी':`${SUBJECTS[c[0]].mr} ${c.slice(1)}`;
const PASS=8;

/* ---------- saved attempts: this browser first, then the signed-in person's private store ---------- */
let KEY='capsule:anon',log=[],quiz=null,last=null,day=null,week=null,db=null,base='';
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const okc=c=>!!CAPS[c]||c=='rev-m'||c=='rev-x';
function clean(a){
 if(!a||!okc(a.c)||!Array.isArray(a.ans)||!/^[a-z0-9]{6,40}$/.test(a.id))return null;
 const ans=a.ans.filter(x=>x&&CAPS[x.c]&&CAPS[x.c].s[x.s]).map(x=>({c:x.c,k:+x.k||0,s:+x.s,ok:x.ok?1:0,t:+x.t||0}));
 return ans.length?{id:a.id,c:a.c,at:+a.at||0,ans,read:+a.read||0,n:ans.filter(x=>x.ok).length,t:ans.reduce((s,x)=>s+x.t,0),run:bestRun(ans)}:null}
function bestRun(ans){let b=0,r=0;for(const x of ans){r=x.ok?r+1:0;b=Math.max(b,r)}return b}
function merge(list){const m=new Map(log.map(a=>[a.id,a]));for(const x of list||[]){const a=clean(x);if(a)m.set(a.id,a)}log=[...m.values()].sort((a,b)=>a.at-b.at)}
const save=()=>ls.set(KEY,log);
const saveQuiz=()=>ls.set(KEY+':quiz',quiz);
const push=a=>me?sync():db&&db.doc(base+'/'+a.id).set({id:a.id,c:a.c,at:a.at,ans:a.ans,read:a.read}).catch(()=>{});
async function connect(){
 try{
  const [d,u]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);if(!d||!u)return;
  const id=await u.id();if(!id)return;
  const old=KEY,mine='capsule:'+id;
  merge(ls.get(mine));KEY=mine;save();if(quiz)saveQuiz();else quiz=ls.get(mine+':quiz');
  try{localStorage.removeItem(old);localStorage.removeItem(old+':quiz')}catch{}
  const snap=await d.collection('data/users/'+id).get();db=d;base='data/users/'+id;
  const there=new Set(snap.docs.map(x=>x.id));merge(snap.docs.map(x=>x.data()));save();
  if(!snap.metadata?.fromCache)for(const a of log)if(!there.has(a.id))await push(a);
  if(/^#?(home|progress|plan)?$/.test(location.hash))show(false);
 }catch{}
}

/* ---------- login on the public site: the parent gives a name and PIN, progress follows the name ---------- */
const CLOUD=window.CLOUD?.url&&!window.claude?window.CLOUD:null;
let me=CLOUD?ls.get('capsule:login'):null,syncing=null,again=false,state='';
async function rpc(f,body){
 const x=await fetch(CLOUD.url+'/rest/v1/rpc/study_'+f,{method:'POST',headers:{apikey:CLOUD.key,'content-type':'application/json'},body:JSON.stringify(body)});
 if(!x.ok)throw Error(x.status);return x.status==204?null:x.json()}
const keyOf=m=>'capsule:s'+m.id;
function sync(){
 if(!me)return;if(syncing){again=true;return syncing}
 return syncing=(async()=>{
  try{do{again=false;
   const m=me,K=keyOf(m),c=ls.get(K+':sync')||{seq:0,sent:[]},sent=new Set(c.sent),mine=log.filter(a=>!sent.has(a.id)),out=mine.slice(0,100);
   const x=await rpc('sync',{p_token:m.token,p_rows:out.map(a=>({id:a.id,c:a.c,at:a.at,ans:a.ans,read:a.read})),p_since:c.seq});
   if(me!==m)return;
   if(x.error){me=null;ls.set('capsule:login',null);state='expired';leave();return}
   merge(x.rows);save();out.forEach(a=>sent.add(a.id));x.rows.forEach(a=>sent.add(a.id));
   ls.set(K+':sync',{seq:x.seq,sent:[...sent]});state='ok';if(mine.length>out.length)again=true;
   if(x.rows.some(a=>!out.some(o=>o.id==a.id)))refresh();
  }while(again&&me)}catch{state='offline'}finally{syncing=null;const e=document.getElementById('sync');if(e)e.textContent=stateText()}
 })()}
const refresh=()=>{if(/^#?(home|progress|plan)?$/.test(location.hash))show(false)};
const stateText=()=>state=='ok'?'प्रगती साठवली आहे.':state=='offline'?'इंटरनेट नाही. प्रगती या फोनवर आहे, इंटरनेट आलं की आपोआप साठेल.':'प्रगती साठवत आहे…';
function use(k){KEY=k;log=[];quiz=null;last=null;day=null;week=null;auto=true;merge(ls.get(KEY));quiz=ls.get(KEY+':quiz')}
function enter(m,bring){
 const old=log,oq=quiz;me=m;ls.set('capsule:login',m);use(keyOf(m));state='';
 if(bring){merge(old);quiz=quiz||oq;save();saveQuiz();try{localStorage.removeItem('capsule:anon');localStorage.removeItem('capsule:anon:quiz')}catch{}}}
function leave(){use('capsule:anon');show(false)}
const ERR={wrong:'नाव किंवा PIN चुकला. पुन्हा बघून टाक.',locked:'खूप वेळा चुकलं. थोड्या वेळाने पुन्हा प्रयत्न कर.',name:'नाव 2 ते 20 अक्षरांचं हवं: अक्षरं, अंक, टिंब किंवा डॅश.',taken:'हे नाव आधीच आहे. दुसरं निवडा.',full:'200 नावं झाली आहेत.',none:'हे नाव सापडलं नाही.',net:'जोडता आलं नाही. इंटरनेट बघून पुन्हा प्रयत्न कर.'};
const to=h=>{if(location.hash=='#'+h)show();else location.hash=h};
function login(){
 if(!CLOUD)return home();
 if(me){app.innerHTML=`<div class="res"><h1>${esc(me.name)}</h1><section class="panel"><p id="sync" role="status">${stateText()}</p><p>दुसऱ्या फोनवरही याच नावाने आणि PIN ने लॉगिन कर. प्रगती तिथे दिसेल.</p><div class="row" style="margin-top:16px"><a class="btn" href="#home">आजच्या पानावर जा</a><button class="btn line" id="out">लॉगआउट</button></div></section></div>`;
  app.querySelector('#out').onclick=async()=>{await sync();const m=me;if(!m)return;
   if(state!='ok'){const e=app.querySelector('#sync');e.textContent='इंटरनेट नाही, म्हणून अजून साठवलं नाही. इंटरनेट आल्यावर लॉगआउट कर.';return}
   me=null;ls.set('capsule:login',null);state='';rpc('logout',{p_token:m.token}).catch(()=>{});use('capsule:anon');to('home')};return}
 app.innerHTML=`<div class="res"><h1>लॉगिन</h1><form class="panel lg"><p>${state=='expired'?'PIN बदलला आहे. नवीन PIN टाकून पुन्हा लॉगिन कर.':'तुला दिलेलं नाव आणि 4 अंकी PIN टाक. मग कुठल्याही फोनवर तुझी प्रगती दिसेल.'}</p>
 <label>नाव<input id="un" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="30" required></label>
 <label>PIN<input id="pn" type="password" inputmode="numeric" autocomplete="current-password" maxlength="4" pattern="[0-9]{4}" required></label>
 ${log.length||quiz?`<label class="ck"><input type="checkbox" id="br" checked><span>या फोनवर आधी सोडवलेल्या क्विझ माझ्याच आहेत (${log.length})</span></label>`:''}
 <p class="er" role="alert"></p><button class="btn go">लॉगिन कर</button></form><section class="panel"><h2>पालकांसाठी</h2><p>मुलाचं नाव अजून जोडलं नसेल तर आधी इथून नाव आणि PIN द्या.</p><a class="btn line" href="#admin" style="margin-top:14px">नाव आणि PIN द्या</a></section></div>`;
 const f=app.querySelector('form'),er=f.querySelector('.er'),b=f.querySelector('button');
 f.onsubmit=async e=>{e.preventDefault();b.disabled=true;er.textContent='';
  try{const x=await rpc('login',{p_name:f.un.value,p_pin:f.pn.value});if(x.error)er.textContent=ERR[x.error];else{enter({id:x.id,name:x.name,token:x.token},f.br?.checked);await sync();to('home');return}}catch{er.textContent=ERR.net}
  b.disabled=false}}
let pass='';
function admin(x){
 if(!CLOUD)return home();
 if(!x){app.innerHTML=`<div class="res"><h1>विद्यार्थ्यांची नावं</h1><form class="panel lg"><p>हे पान पालकांसाठी आहे.</p><label>पालकांचा पासवर्ड<input id="ap" type="password" autocomplete="current-password" required></label><p class="er" role="alert"></p><button class="btn">उघडा</button></form></div>`;
  const f=app.querySelector('form');f.onsubmit=e=>{e.preventDefault();pass=f.ap.value.trim();ask('list')};return}
 app.innerHTML=`<div class="res"><h1>विद्यार्थ्यांची नावं</h1>${x.pin?`<section class="panel pin"><p><b>${esc(x.name)}</b> साठी PIN</p><p class="num">${x.pin}</p><p>हा आत्ता लिहून ठेवा, पुन्हा दिसणार नाही. विसरल्यास नवीन PIN देता येतो.</p></section>`:''}
 <form class="panel lg"><label>नवीन नाव<input id="nn" autocapitalize="none" autocomplete="off" maxlength="20" required></label><p>टोपणनाव द्या, पूर्ण नाव नको.</p><p class="er" role="alert"></p><button class="btn go">नाव जोडा</button></form>
 <section class="panel"><h2>${x.list.length} नावं</h2>${x.list.map(l=>`<div class="who"><div><b>${esc(l.name)}</b><small>${l.n} क्विझ${l.last?` · शेवटची ${new Date(+l.last).toLocaleDateString('mr-IN',{day:'numeric',month:'long',numberingSystem:'latn'})}`:''}</small></div><div class="row"><button class="btn line" data-pin="${esc(l.name)}">नवीन PIN</button><button class="btn line" data-del="${esc(l.name)}">काढा</button></div></div>`).join('')||'<p>अजून एकही नाव नाही.</p>'}</section>
 <form class="panel lg" id="pwf"><h2>पासवर्ड बदला</h2>${x.changed?'<p role="status"><b>पासवर्ड बदलला. पुढच्या वेळी नवीन पासवर्ड टाका.</b></p>':''}<label>आत्ताचा पासवर्ड<input id="p0" type="password" autocomplete="current-password" required></label><label>नवीन पासवर्ड<input id="p1" type="password" autocomplete="new-password" minlength="8" maxlength="72" required></label><label>नवीन पासवर्ड पुन्हा<input id="p2" type="password" autocomplete="new-password" required></label><p>कमीत कमी 8 अक्षरं किंवा अंक.</p><p class="er" role="alert"></p><button class="btn">पासवर्ड बदला</button></form></div>`;
 const w=app.querySelector('#pwf');w.onsubmit=async e=>{e.preventDefault();const er=w.querySelector('.er'),b=w.querySelector('button'),n=w.p1.value.trim();er.textContent='';
  if(n!=w.p2.value.trim()){er.textContent='दोन्ही नवीन पासवर्ड सारखे नाहीत.';return}
  b.disabled=true;try{const y=await rpc('password',{p_pass:w.p0.value.trim(),p_new:n});if(!y.error){pass=n;admin(y);app.querySelector('#pwf').scrollIntoView();return}er.textContent=y.error=='wrong'?'आत्ताचा पासवर्ड चुकला.':y.error=='weak'?'नवीन पासवर्ड कमीत कमी 8 अक्षरांचा हवा, फार मोठाही नको.':ERR[y.error]||ERR.net}catch{er.textContent=ERR.net}b.disabled=false};
 const f=app.querySelector('form');f.onsubmit=e=>{e.preventDefault();ask('add',f.nn.value)};
 // second tap confirms: both steps cut something off
 const twice=(b,t,go)=>b.onclick=()=>{if(b.dataset.sure)go();else{b.dataset.sure=1;b.textContent=t}};
 app.querySelectorAll('[data-pin]').forEach(b=>twice(b,'नक्की? जुना PIN बंद होईल',()=>ask('pin',b.dataset.pin)));
 app.querySelectorAll('[data-del]').forEach(b=>twice(b,'नक्की? सगळी प्रगती जाईल',()=>ask('delete',b.dataset.del)))}
async function ask(d,n){
 const er=app.querySelector('.er'),bs=[...app.querySelectorAll('button')];bs.forEach(b=>b.disabled=true);er.textContent='';
 try{const x=await rpc('admin',{p_pass:pass,p_do:d,p_name:n??null});if(!x.error){admin(x);scrollTo(0,0);return}er.textContent=x.error=='wrong'?'पासवर्ड चुकला.':ERR[x.error]||ERR.net}catch{er.textContent=ERR.net}
 bs.forEach(b=>b.disabled=false)}

/* ---------- what the attempts say ---------- */
const tries=c=>log.filter(a=>a.c==c);
const best=c=>tries(c).reduce((b,a)=>Math.max(b,a.n),0);
const passed=c=>tries(c).some(a=>a.n>=PASS);
const failing=c=>!passed(c)&&tries(c).length>0;
const same=c=>ORDER.filter(x=>x[0]==c[0]);
const nextIn=s=>ORDER.filter(x=>x[0]==s).find(x=>!passed(x));
const unlocked=c=>{const l=same(c),i=l.indexOf(c);return i<1||passed(l[i-1])};
const stars=()=>ORDER.reduce((s,c)=>s+Math.max(0,best(c)-PASS+1),0);
function streak(){const d=new Set(log.map(a=>dkey(a.at)));const t=new Date();t.setHours(12,0,0,0);if(!d.has(dkey(t)))t.setDate(t.getDate()-1);let n=0;while(d.has(dkey(t))){n++;t.setDate(t.getDate()-1)}return n}
function weak(){const m={};for(const a of log){const g={};for(const x of a.ans){const k=x.c+':'+x.s;g[k]=(g[k]||0)+(x.ok?0:1)}Object.assign(m,g)}return Object.keys(m).filter(k=>m[k]>0).map(k=>{const[c,s]=k.split(':');return{c,s:+s}})}
function hardest(){const r={};for(const a of log)for(const x of a.ans){const o=r[x.c[0]]??=[0,0];o[0]+=x.ok;o[1]++}const l=Object.entries(r).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]);return(l.find(x=>x[0]!='m')||l[0])?.[0]}

/* ---------- crossword layout ---------- */
function layout(words){
 let bestL=null;const W=words.map(([w,c])=>({w,c}));
 const at=(g,x,y)=>g.get(x+','+y);
 const fits=(g,w,x,y,d)=>{let cross=0;const dx=d?0:1,dy=d?1:0;
  if(at(g,x-dx,y-dy)||at(g,x+dx*w.length,y+dy*w.length))return 0;
  for(let i=0;i<w.length;i++){const X=x+dx*i,Y=y+dy*i,c=at(g,X,Y);if(c){if(c!=w[i])return 0;cross++}else if(at(g,X+dy,Y+dx)||at(g,X-dy,Y-dx))return 0}return cross};
 const go=(g,put,left)=>{
  if(!left.length){const xs=[],ys=[];for(const k of g.keys()){const[x,y]=k.split(',').map(Number);xs.push(x);ys.push(y)}const x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0+1,h=Math.max(...ys)-y0+1,sc=Math.max(w-9,0)*50+w*h;if(!bestL||sc<bestL.sc)bestL={sc,w,h,put:put.map(p=>({...p,x:p.x-x0,y:p.y-y0}))};return}
  for(const it of left)for(const p of put)for(let i=0;i<it.w.length;i++)for(let j=0;j<p.w.length;j++)if(it.w[i]==p.w[j]){
   const d=1-p.d,x=p.d?p.x-i:p.x+j,y=p.d?p.y+j:p.y-i;if(!fits(g,it.w,x,y,d))continue;
   const n=new Map(g);[...it.w].forEach((c,k)=>n.set((d?x:x+k)+','+(d?y+k:y),c));go(n,[...put,{...it,x,y,d}],left.filter(q=>q!=it))}};
 for(const d of[0,1]){const f=W[0],g=new Map([...f.w].map((c,k)=>[d?`0,${k}`:`${k},0`,c]));go(g,[{...f,x:0,y:0,d}],W.slice(1))}
 if(!bestL)return null;
 const num={};let n=0;for(const p of[...bestL.put].sort((a,b)=>a.y-b.y||a.x-b.x)){const k=p.x+','+p.y;num[k]??=++n;p.n=num[k]}
 bestL.put.sort((a,b)=>a.n-b.n);return bestL}

/* ---------- choosing and preparing 10 questions ---------- */
const GAMES=['match','cross','order','sort','jumble'];
function choose(cs){
 const seen={},bad={},wk=new Set(weak().map(w=>w.c+':'+w.s));
 for(const a of log)for(const x of a.ans){const k=x.c+':'+x.k;seen[k]=(seen[k]||0)+1;bad[k]=!x.ok}
 let pool=[];for(const c of cs)CAPS[c].q.forEach((q,k)=>{const n=q.g?1:0;for(let r=0;r<=n;r++){const m=q.g?q.g():q,id=c+':'+k;pool.push({m,c,k,p:(q.g?r*4+1:(seen[id]||0)*10)-(wk.has(c+':'+m.s)?6:0)-(bad[id]?4:0)+Math.random()*3})}});
 pool.sort((a,b)=>a.p-b.p);
 const out=[],take=(f,n)=>{for(const x of pool)if(n>0&&!out.includes(x)&&f(x)&&!out.some(o=>o.m.q==x.m.q)){out.push(x);n--}};
 take(x=>x.m.t=='cross',1);take(x=>x.m.t=='match',1);take(x=>GAMES.includes(x.m.t)&&!['cross','match'].includes(x.m.t),2);
 take(x=>x.m.t=='fill',3);take(x=>!GAMES.includes(x.m.t),10-out.length);take(()=>1,10-out.length);
 return shuf(out).sort((a,b)=>(a.m.t=='cross')-(b.m.t=='cross')).map(x=>prep(x))}
function prep({m,c,k}){
 const q={t:m.t,q:m.q,e:m.e,s:m.s,c,k};
 if(m.t=='mcq'){q.o=shuf(m.o);q.a=m.o[0];q.st=null}
 if(m.t=='fill'){q.a=m.a;q.st=''}
 if(m.t=='match'){q.l=shuf(m.p.map(x=>x[0]));q.r=shuf(m.p.map(x=>x[1]));q.a=Object.fromEntries(m.p);q.st={p:{},cur:null}}
 if(m.t=='order'){q.a=m.i;do q.o=shuf(m.i);while(q.o.join()==m.i.join());q.st=[]}
 if(m.t=='sort'){q.b=m.b;q.i=shuf(m.i);q.st={}}
 if(m.t=='jumble'){q.a=m.a;do q.o=shuf([...m.a]);while(q.o.join('')==m.a);q.st=[]}
 if(m.t=='cross'){q.x=layout(m.w);q.st={}}
 return q}
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9\/ ]/g,'').replace(/\s+/g,' ').trim();
const cells=q=>{const m={};for(const p of q.x.put)[...p.w].forEach((c,i)=>m[(p.d?p.x:p.x+i)+','+(p.d?p.y+i:p.y)]=c);return m};
function ready(q){const s=q.st;return{mcq:()=>s!==null,fill:()=>norm(s)!='',match:()=>Object.keys(s.p).length==q.l.length,order:()=>s.length==q.o.length,jumble:()=>s.length==q.o.length,sort:()=>Object.keys(s).length==q.i.length,cross:()=>Object.keys(cells(q)).every(k=>s[k])}[q.t]()}
function right(q){const s=q.st;return{mcq:()=>s==q.a,fill:()=>q.a.some(a=>norm(a).replace(/ /g,'')==norm(s).replace(/ /g,'')),match:()=>q.l.every(l=>s.p[l]==q.a[l]),order:()=>s.every((x,i)=>q.o[x]==q.a[i]),jumble:()=>s.map(i=>q.o[i]).join('')==q.a,sort:()=>q.i.every((x,i)=>s[i]==x[1]),cross:()=>Object.entries(cells(q)).every(([k,c])=>s[k]==c)}[q.t]()}
function answer(q){return{mcq:()=>q.a,fill:()=>/^\d+$/.test(q.a[0])?fmt(q.a[0]):q.a[0],match:()=>q.l.map(l=>`${l} → ${q.a[l]}`).join(', '),order:()=>q.a.join(' → '),jumble:()=>q.a,sort:()=>q.b.map((b,n)=>`${b}: ${q.i.filter(x=>x[1]==n).map(x=>x[0]).join(', ')}`).join('. '),cross:()=>q.x.put.map(p=>p.w).join(', ')}[q.t]()}

/* ---------- pictures used around the pages ---------- */
const buddy=(mood='ok')=>`<svg class="buddy" viewBox="0 0 160 170" aria-hidden="true"><ellipse cx="80" cy="162" rx="46" ry="7" fill="#0003"/><path d="M28 100q-18 ${mood=='ok'?'-14 -16 -34':'10 -12 26'}M132 100q18 ${mood=='ok'?'-14 16 -34':'10 12 26'}M64 146v14M96 146v14" stroke="var(--line)" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="28" y="8" width="104" height="142" rx="52" fill="#fff"/><path d="M28 92h104v6a52 52 0 0 1-104 0z" fill="#ef4b3a"/><path d="M112 40q8 12 8 30" stroke="#dfe3ea" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="28" y="8" width="104" height="142" rx="52" fill="none" stroke="#23203b" stroke-width="6"/><circle cx="62" cy="62" r="7" fill="#23203b"/><circle cx="98" cy="62" r="7" fill="#23203b"/><path d="${mood=='ok'?'M64 76q16 16 32 0':'M66 82q14 -9 28 0'}" stroke="#23203b" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="50" cy="75" r="6" fill="#ffb3a8"/><circle cx="110" cy="75" r="6" fill="#ffb3a8"/></svg>`;
const ICON={
 m:'<g transform="rotate(-8 60 60)"><rect x="14" y="16" width="42" height="42" rx="9" fill="#ffc933"/><rect x="62" y="16" width="42" height="42" rx="9" fill="#fff"/><rect x="14" y="64" width="42" height="42" rx="9" fill="#fff"/><rect x="62" y="64" width="42" height="42" rx="9" fill="#23203b"/></g><g font-family="Baloo 2,sans-serif" font-weight="800" font-size="34" text-anchor="middle"><text x="33" y="52" fill="#23203b">5</text><text x="80" y="45" fill="#23203b">+</text><text x="40" y="100" fill="#23203b">9</text><text x="87" y="93" fill="#fff">=</text></g>',
 e:'<path d="M60 32q-22 -14 -50 -6v66q28 -8 50 6q22 -14 50 -6V26q-28 -8 -50 6z" fill="#fff"/><path d="M60 32v66" stroke="#23203b" stroke-width="4"/><path d="M20 44q16 -3 30 4M20 58q16 -3 30 4M20 72q16 -3 30 4" stroke="#9db8f0" stroke-width="5" fill="none" stroke-linecap="round"/><text x="85" y="74" font-family="Baloo 2,sans-serif" font-weight="800" font-size="34" text-anchor="middle" fill="#23203b">Aa</text>',
 w:'<path d="M60 8q36 44 36 66a36 36 0 0 1-72 0q0 -22 36 -66z" fill="#bfeaff"/><path d="M26 78q17 -12 34 0t35 0a36 36 0 0 1-69 0z" fill="#2f8fd0"/><path d="M42 58q4 -12 10 -20" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>',
 a:'<path d="M60 18c-32 0 -50 20 -50 44s22 42 46 42c12 0 8 -12 6 -18s2 -12 12 -12h16c12 0 20 -8 20 -20c0 -22 -20 -36 -50 -36z" fill="#fff"/><circle cx="36" cy="48" r="9" fill="#ef4b3a"/><circle cx="62" cy="36" r="9" fill="#ffc933"/><circle cx="88" cy="48" r="9" fill="#2f6fe0"/><circle cx="32" cy="74" r="9" fill="#2e8b4a"/>',
 p:'<circle cx="62" cy="58" r="42" fill="#ffc933"/><path d="M26 38q26 18 24 60M98 38q-26 18 -24 60M20 60h84" stroke="#23203b" stroke-width="5" fill="none"/><path d="M4 96h16M8 82h8" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'};
const icon=s=>`<svg viewBox="0 0 120 120" aria-hidden="true">${ICON[s]}</svg>`;

/* ---------- pages ---------- */
// Sunday revision: this week's tried capsules of the subject, or all tried ones if there are none yet.
function revSet(s){const l=ORDER.filter(c=>c[0]==s&&tries(c).length),w=l.filter(c=>WEEKS[week].flat().includes(c));return w.length?w:l}
let auto=true;
function home(){
 const fresh=!log.length,t=today();if(day===null)day=fresh&&t==6?0:t;
 const inWeek=w=>WEEKS[w].flat().filter(c=>CAPS[c]),cur=Math.max(0,WEEKS.findIndex((_,w)=>!inWeek(w).every(passed)));if(week===null||(auto&&week<cur))week=cur;const WEEK=WEEKS[week],LIST=inWeek(week);
 const cards=WEEK[day].map((slot,i)=>{
  if(!CAPS[slot]){
   const sub=slot=='rev-m'?'m':hardest(),src=sub&&revSet(sub);
   const okk=src?.length;return card(sub||'e',name(slot)+(slot=='rev-x'&&okk?`: ${SUBJECTS[sub].mr}`:''),okk?'झालेल्या कॅप्सूलमधले 10 मिश्र प्रश्न':'आधी एखादी कॅप्सूल पूर्ण कर',okk?'आधी चुकलेल्या भागांवरचे प्रश्न येतील.':'मग इथे उजळणी दिसेल.',okk?`<button class="btn" data-rev="${slot}">उजळणी सुरू कर</button>`:'')}
  let c=slot,note='';if(!unlocked(c)){c=nextIn(c[0]);note=`ही पूर्ण झाली की ${name(slot)} उघडेल.`}
  const C=CAPS[c],b=best(c);
  note||=passed(c)?`पूर्ण! सर्वोत्तम ${b}/10`:failing(c)?`${b}/10 मिळाले. 8 हवेत, आधी उजळणी कर.`:`${/^\d/.test(C.pages)?'पुस्तकातली पानं '+C.pages:C.pages}`;
  return card(c[0],name(c),C.mrT,note,`<a class="btn ${passed(c)?'line':''}" href="#c-${c}">${passed(c)?'पुन्हा बघ':failing(c)?'उजळणी कर':'सुरू कर'}</a>`)}).join('');
 const doneN=ORDER.filter(passed).length,st=streak();
 app.innerHTML=`<section class="hi"><div><h1>${day==t?'आजच्या':DAYF[day]+'च्या'} 2 कॅप्सूल</h1><p>${fresh&&t==6&&day==0?'आज रविवार, म्हणजे उजळणीचा दिवस. अजून काही शिकलो नाही, म्हणून सोमवारपासून सुरू करू.':'धडा वाच, 10 प्रश्न सोडव. 8 बरोबर आले की पुढची कॅप्सूल उघडते.'}</p></div>${buddy()}</section>
 ${quiz&&!quiz.done?`<p class="row mr" style="margin-bottom:16px"><b>${name(quiz.c)}: प्रश्न ${quiz.i+1} वर थांबला आहेस.</b><a class="btn" href="#quiz">पुढे चालू कर</a></p>`:''}
 <div class="weeks" role="group" aria-label="आठवडा निवड">${WEEKS.map((_,w)=>`<button data-week="${w}" aria-pressed="${w==week}">आठवडा ${w+1}${inWeek(w).every(passed)?' ✓':''}</button>`).join('')}</div>
 <div class="days" role="group" aria-label="वार निवड">${DAYS.map((d,i)=>`<button data-day="${i}" aria-pressed="${i==day}">${d}<small>${i==t?'आज':WEEK[i].every(c=>CAPS[c]&&passed(c))?'✓':''}</small></button>`).join('')}</div>
 <div class="caps">${cards}</div>
 <div class="stats"><div><span class="num">${st}</span>दिवसांचा स्ट्रीक</div><div><span class="num">${Math.max(0,...log.map(a=>a.run))}</span>सलग बरोबर उत्तरं</div><div><span class="num">${stars()}</span>स्टार (${ORDER.length*3} पैकी)</div><div><span class="num">${doneN}/${ORDER.length}</span>कॅप्सूल पूर्ण</div></div>
 <h2>आठवडा ${week+1}</h2><ul class="track">${LIST.map(c=>`<li class="sub-${c[0]} ${passed(c)?'done':''} ${!passed(c)&&unlocked(c)?'now':''}">${unlocked(c)?`<a href="#c-${c}" aria-label="${name(c)}${passed(c)?', पूर्ण':''}">${SUBJECTS[c[0]].mr[0]=='आ'?'जग':{m:'गणित',e:'Eng',a:'कला',p:'खेळ'}[c[0]]} ${c.slice(1)}</a>`:`<span aria-label="${name(c)}, बंद">${{m:'गणित',e:'Eng',w:'जग',a:'कला',p:'खेळ'}[c[0]]} ${c.slice(1)}</span>`}</li>`).join('')}</ul>
 ${doneN==ORDER.length?`<p class="mr" style="margin-top:18px"><b>शाब्बास! तयार असलेले सगळे आठवडे पूर्ण.</b>${WEEKS.length<16?' पुढच्या आठवड्याच्या कॅप्सूल अजून तयार व्हायच्या आहेत.':''}</p>`:''}
 <p class="foot">धडे आणि प्रश्न NCERT इयत्ता 5 वीच्या पुस्तकांवर आधारित, नव्या शब्दांत लिहिलेले आहेत. मूळ धडा पुस्तकातूनच वाच.</p>`;
 const wk=app.querySelector('.weeks [aria-pressed=true]');wk.parentNode.scrollLeft=wk.offsetLeft-90;
 app.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{day=+b.dataset.day;home();app.querySelector(`[data-day="${day}"]`).focus()});
 app.querySelectorAll('[data-week]').forEach(b=>b.onclick=()=>{week=+b.dataset.week;auto=false;home();app.querySelector(`[data-week="${week}"]`).focus()});
 app.querySelectorAll('[data-rev]').forEach(b=>b.onclick=()=>{const s=b.dataset.rev=='rev-m'?'m':hardest();start(b.dataset.rev,revSet(s))});
}
const card=(s,sub,title,note,btn)=>`<article class="cap sub-${s}"><div class="art">${icon(s)}</div><div class="in"><b class="sub">${sub}</b><h2>${title}</h2><p class="note">${note}</p>${btn}</div></article>`;

let readAt=0;
function lesson(c){
 if(!CAPS[c]||!unlocked(c)){location.hash='home';return}
 const C=CAPS[c],lastT=tries(c).at(-1),rev=failing(c)&&!lesson.full,ws=rev?[...new Set(lastT.ans.filter(x=>!x.ok).map(x=>x.s))].sort():C.s.map((_,i)=>i);
 readAt=Date.now();
 app.innerHTML=`<div class="sub-${c[0]}"><div class="head"><p>${name(c)} · ${SUBJECTS[c[0]].book}, ${/^\d/.test(C.pages)?'पानं ':''}${C.pages}</p><h1 lang="en">${rev?'उजळणी: ':''}${C.t}</h1><p>${rev?`मागच्या वेळी ${lastT.n}/10 आले. चुकलेले ${ws.length} भाग परत वाच, मग नवीन 10 प्रश्न सोडव.`:C.mrT}</p></div>
 ${bookCard(c)}
 ${ws.map(i=>{const s=C.s[i];return`<section class="sec ${s.f?'pic':''}"><div class="txt" lang="en"><h2>${s.h}</h2>${s.p.map(p=>`<p>${frac(p)}</p>`).join('')}<p class="mr" lang="mr">${frac(s.mr)}</p></div>${s.f?`<div class="fig" data-f="${s.f}" lang="en">${FIG[s.f]()}</div>`:''}</section>`}).join('')}
 ${ruleCard(c)}
 ${rev?'':`<div class="act"><h3>वहीत किंवा घरी करून बघ</h3><p lang="en">${frac(C.act)}</p></div>`}
 <div class="end"><h2>वाचून झालं?</h2><p>10 प्रश्न, 8 बरोबर हवेत. वेळ मोजली जाईल, पण घाई नको.</p><div class="row"><button class="btn go" id="go">क्विझ सुरू कर</button>${rev?'<button class="btn line" id="full">पूर्ण धडा दाखव</button>':''}</div></div></div>`;
 app.querySelectorAll('[data-f]').forEach(f=>LIVE[f.dataset.f]?.(f));
 $('#go').onclick=()=>start(c,[c],Math.min(3600,(Date.now()-readAt)/1000));
 if(rev)$('#full').onclick=()=>{lesson.full=true;lesson(c);scrollTo(0,0)};lesson.full=false;
}
function start(c,cs,read=0){quiz={c,i:0,qs:choose(cs),ans:[],t:0,chk:false,done:false,read:Math.round(read)};saveQuiz();if(location.hash=='#quiz')show();else location.hash='quiz'}

const KIND={mcq:'योग्य पर्याय निवड',fill:'रिकामी जागा भर',match:'जोड्या लाव: डावीकडचं निवड, मग उजवीकडचं',order:'योग्य क्रमाने टॅप कर',jumble:'अक्षरं जुळव',sort:'गटात टाक',cross:'शब्दकोडं (crossword)'};
function quizPage(){
 if(!quiz){location.hash='home';return}if(quiz.done){last=quiz;result();return}
 const q=quiz.qs[quiz.i],s=q.st,ck=quiz.chk,ok=ck&&right(q),dis=ck?'disabled':'';let body='';
 if(q.t=='mcq')body=`<div class="opts">${q.o.map((o,i)=>`<button class="opt ${ck&&o==q.a?'y':ck&&o==s?'n':''}" data-v="${i}" aria-pressed="${o==s}" ${dis}>${fx(o)}</button>`).join('')}</div>`;
 if(q.t=='fill')body=`<input class="fill" id="ans" aria-label="उत्तर" autocomplete="off" autocapitalize="off" spellcheck="false" ${/^\d+$/.test(q.a[0])?'inputmode="numeric"':''} placeholder="इथे उत्तर लिही" value="${esc(s)}" ${dis}>`;
 if(q.t=='match'){const ls=Object.keys(s.p),col=l=>{const i=ls.indexOf(l);return i<0?'':'p'+q.l.indexOf(l)};body=`<div class="match"><div>${q.l.map((l,i)=>`<button class="opt ${col(l)}" data-l="${i}" aria-pressed="${s.cur==l}" ${dis}>${fx(l)}${ck?(s.p[l]==q.a[l]?' ✓':' ✗'):''}</button>`).join('')}</div><div>${q.r.map((r,i)=>{const l=ls.find(l=>s.p[l]==r);return`<button class="opt ${l?col(l):''}" data-r="${i}" ${dis}>${fx(r)}</button>`}).join('')}</div></div>`}
 if(q.t=='order'||q.t=='jumble'){const v=q.t=='order'?'v':'';body=`<div class="slots ${v}" aria-label="तुझं उत्तर">${s.map((x,i)=>`<button class="tile" data-out="${i}" ${dis}>${v?i+1+'. ':''}${fx(q.o[x])}</button>`).join('')||'<span class="kind">खालून टॅप कर</span>'}</div><div class="tiles ${v}">${q.o.map((o,i)=>s.includes(i)?'':`<button class="tile" data-in="${i}" ${dis}>${fx(o)}</button>`).join('')}</div>`}
 if(q.t=='sort')body=`<div class="sort">${q.i.map((x,i)=>`<div><span>${fx(x[0])}${ck?(s[i]==x[1]?' ✓':' ✗'):''}</span>${q.b.map((b,n)=>`<button class="opt ${ck&&x[1]==n?'y':ck&&s[i]==n?'n':''}" data-s="${i}" data-n="${n}" aria-pressed="${s[i]==n}" ${dis}>${fx(b)}</button>`).join('')}</div>`).join('')}</div>`;
 if(q.t=='cross'){const m=cells(q),num={};q.x.put.forEach(p=>num[p.x+','+p.y]=p.n);
  body=`<p class="kind" lang="mr">सूचनेवर टॅप कर आणि टाइप कर.</p><div class="xw" style="grid-template-columns:repeat(${q.x.w},minmax(0,44px))">${Object.keys(m).map(k=>{const[x,y]=k.split(',').map(Number);return{k,x,y}}).sort((a,b)=>a.y-b.y||a.x-b.x).map(({k,x,y})=>`<label class="${ck?(s[k]==m[k]?'y':'n'):''}" style="grid-area:${y+1}/${x+1}">${num[k]?`<small>${num[k]}</small>`:''}<input data-k="${k}" aria-label="ओळ ${y+1}, रकाना ${x+1}" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(s[k]||'')}" ${dis}></label>`).join('')}</div><ul class="clues">${q.x.put.map(p=>`<li><button data-w="${p.x},${p.y}" data-d="${p.d}" ${dis}><b>${p.n} ${p.d?'↓':'→'}</b> ${fx(p.c)} (${p.w.length})</button></li>`).join('')}</ul>`}
 const run=(()=>{let r=0;for(const a of quiz.ans)r=a.ok?r+1:0;return r})();
 app.innerHTML=`<div class="quiz sub-${q.c[0]}"><div class="qtop"><span>प्रश्न ${quiz.i+1}/${quiz.qs.length}</span><span>${run>1?`सलग ${run} बरोबर!`:''}</span><span id="clk">${clock(quiz.t)}</span></div><div class="pips" aria-hidden="true">${quiz.qs.map((_,i)=>`<i class="${quiz.ans[i]?(quiz.ans[i].ok?'y':'n'):''} ${i==quiz.i?'cur':''}"></i>`).join('')}</div>
 <div class="qbox"><p class="kind">${KIND[q.t]}</p><h2 lang="en">${fx(q.q)}</h2><div lang="en">${body}</div>
 <div aria-live="polite">${ck?`<div class="fb ${ok?'y':'n'}"><h3>${ok?'बरोबर!':'चुकलं, पण आता लक्षात राहील'}</h3>${ok?'':`<p lang="en"><b>Answer:</b> ${fx(answer(q))}</p>`}<p lang="en">${fx(q.e)}</p></div>`:''}</div>
 <button class="btn go" id="next" ${!ck&&!ready(q)?'disabled':''}>${ck?(quiz.i==quiz.qs.length-1?'निकाल बघ':'पुढचा प्रश्न'):'तपास'}</button></div></div>`;
 const nx=$('#next'),upd=sel=>{saveQuiz();quizPage();if(sel)$(sel)?.focus({preventScroll:true})};
 nx.onclick=()=>{if(!quiz.chk){if(!ready(q))return;quiz.chk=true;quiz.ans.push({c:q.c,k:q.k,s:q.s,ok:right(q)?1:0,t:Math.max(1,Math.round(quiz.t))});upd('#next');$('#next').scrollIntoView({block:'nearest'})}else if(quiz.i==quiz.qs.length-1)finish();else{quiz.i++;quiz.t=0;quiz.chk=false;saveQuiz();quizPage();scrollTo(0,0);app.focus({preventScroll:true})}};
 if(ck)return;
 const on=(a,f)=>app.querySelectorAll(`[${a}]`).forEach(b=>b.onclick=()=>f(b));
 on('data-v',b=>{q.st=q.o[+b.dataset.v];upd(`[data-v="${b.dataset.v}"]`)});
 on('data-l',b=>{const l=q.l[+b.dataset.l];delete s.p[l];s.cur=s.cur==l?null:l;upd(`[data-l="${b.dataset.l}"]`)});
 on('data-r',b=>{const r=q.r[+b.dataset.r],o=Object.keys(s.p).find(l=>s.p[l]==r);if(o)delete s.p[o];if(s.cur){s.p[s.cur]=r;s.cur=null}upd(`[data-r="${b.dataset.r}"]`)});
 on('data-in',b=>{s.push(+b.dataset.in);upd('[data-in]')});on('data-out',b=>{s.splice(+b.dataset.out,1);upd('[data-in]')});
 on('data-s',b=>{s[b.dataset.s]=+b.dataset.n;upd(`[data-s="${b.dataset.s}"][data-n="${b.dataset.n}"]`)});
 const f=$('#ans');if(f){f.oninput=()=>{q.st=f.value;saveQuiz();nx.disabled=!ready(q)};f.onkeydown=e=>{if(e.key=='Enter'&&!e.isComposing)nx.click()}}
 let dir=q.t=='cross'?q.x.put[0].d:0;const xs=[...app.querySelectorAll('[data-k]')],cell=k=>xs.find(i=>i.dataset.k==k);
 const step=(k,n)=>{const[x,y]=k.split(',').map(Number);return cell(dir?`${x},${y+n}`:`${x+n},${y}`)};
 on('data-w',b=>{cell(b.dataset.w).focus();dir=+b.dataset.d});
 for(const i of xs){const k=i.dataset.k;
  i.onfocus=()=>{i.select();if(!step(k,1)&&!step(k,-1))dir=1-dir};
  i.onclick=()=>{const p=q.x.put.filter(p=>p.x+','+p.y==k);if(p.length==1)dir=p[0].d};
  i.oninput=()=>{const c=(i.value.match(/[a-z]/gi)||[]).pop()?.toUpperCase()||'';i.value=c;if(c)s[k]=c;else delete s[k];saveQuiz();nx.disabled=!ready(q);if(c)step(k,1)?.focus()};
  i.onkeydown=e=>{const go={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,1],ArrowUp:[1,-1]}[e.key];if(go){e.preventDefault();dir=go[0];step(k,go[1])?.focus()}else if(e.key=='Backspace'&&!i.value){step(k,-1)?.focus();e.preventDefault()}}}
}
let tick=Date.now();setInterval(()=>{const n=Date.now(),d=Math.min(2,(n-tick)/1000);tick=n;if(location.hash=='#quiz'&&quiz&&!quiz.done&&!quiz.chk&&!document.hidden){quiz.t+=d;const c=$('#clk');if(c)c.textContent=clock(quiz.t)}},500);
addEventListener('pagehide',()=>{if(quiz)saveQuiz()});

function finish(){
 const prev=tries(quiz.c).at(-1),a=clean({id:'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,8),c:quiz.c,at:Date.now(),ans:quiz.ans,read:quiz.read});
 quiz.done=true;quiz.at=a;quiz.prev=prev?{n:prev.n,t:prev.t}:null;merge([a]);save();push(a);last=quiz;ls.set(KEY+':quiz',null);result();scrollTo(0,0);app.focus({preventScroll:true})}
function result(){
 const a=last.at,c=last.c,rev=!CAPS[c],ok=a.n>=PASS,s=last.qs[0].c[0],bad=last.qs.filter((q,i)=>!last.ans[i].ok),mx=Math.max(...a.ans.map(x=>x.t)),fast=a.ans.map((x,i)=>({...x,i})).filter(x=>x.ok).sort((x,y)=>x.t-y.t)[0],nxt=rev?null:nextIn(s);
 const secs=[...new Set(bad.map(q=>q.c+':'+q.s))].map(k=>k.split(':')),pv=last.prev;
 app.innerHTML=`<div class="res sub-${s}"><section class="score">${ok?`<div class="fall">${[...Array(14)].map((_,i)=>`<i style="left:${i*7+2}%;animation-delay:${(i*37%10)/8}s"></i>`).join('')}</div>`:''}<div><p>${name(c)}</p><div class="num">${a.n}/10</div><h2>${rev?(ok?'उजळणी मस्त झाली!':'या भागांवर अजून सराव हवा'):ok?(a.n==10?'सगळी बरोबर! 3 स्टार':`पास! ${a.n-7} स्टार`):`आणखी ${PASS-a.n} बरोबर हवेत. आधी उजळणी करू.`}</h2></div>${buddy(ok?'ok':'sad')}</section>
 <div class="row">${rev?'<a class="btn go" href="#home">आजच्या पानावर जा</a>':ok?(nxt?`<a class="btn go" href="#c-${nxt}">पुढची: ${name(nxt)}</a><a class="btn line" href="#home">आजच्या पानावर जा</a>`:'<a class="btn go" href="#home">आजच्या पानावर जा</a>'):`<a class="btn go" href="#c-${c}">${passed(c)?'धडा परत वाच':'उजळणी सुरू कर'}</a>`}</div>
 <div class="stats" style="margin:0"><div><span class="num">${a.run}</span>सलग बरोबर</div><div><span class="num">${clock(a.t)}</span>एकूण वेळ (मि:से)</div><div><span class="num">${Math.round(a.t/a.ans.length)}</span>सेकंद, सरासरी प्रश्नाला</div><div><span class="num">${streak()}</span>दिवसांचा स्ट्रीक</div></div>
 <section class="panel"><h2>कोणत्या प्रश्नाला किती वेळ लागला</h2><p>${fast?`सर्वात झटपट बरोबर उत्तर: प्रश्न ${fast.i+1}, ${fast.t} सेकंद. `:''}${pv?`मागच्या वेळी ${pv.n}/10 आणि ${time(pv.t)}, या वेळी ${a.n}/10 आणि ${time(a.t)}.`:''}</p><div class="tb">${a.ans.map((x,i)=>`<div class="${x.ok?'':'n'}"><span>${x.t}</span><i style="height:${Math.round(x.t/mx*120)}px"></i><span>${i+1} ${x.ok?'✓':'✗'}</span></div>`).join('')}</div><p class="kind">वर सेकंद, खाली प्रश्न क्रमांक. शब्दकोड्याला जास्त वेळ लागणं साहजिक आहे.</p></section>
 ${bad.length?`<section class="panel"><h2>हे भाग परत बघ</h2><p lang="en">${secs.map(([c,s])=>`<b>${CAPS[c].s[s].h}</b>`).join(' · ')}</p><ul class="wrong" lang="en">${bad.map(q=>`<li><b>${fx(q.q)}</b><br>Answer: ${fx(answer(q))}<br>${fx(q.e)}</li>`).join('')}</ul></section>`:''}</div>`}

function progress(){
 const all=log.flatMap(a=>a.ans),wk=weak();
 if(!all.length){app.innerHTML=`<section class="hi"><div><h1>तुझी प्रगती</h1><p>पहिली क्विझ झाली की इथे तुझे गुण, वेळ, स्ट्रीक आणि अवघड गेलेले भाग दिसतील.</p></div>${buddy()}</section><a class="btn go" href="#home">पहिली कॅप्सूल सुरू कर</a>`;return}
 const rec=log.slice(-10),mx=Math.max(...rec.map(a=>a.t/a.ans.length));
 app.innerHTML=`<div class="res"><h1>तुझी प्रगती</h1><div class="stats" style="margin:0"><div><span class="num">${Math.round(all.filter(x=>x.ok).length/all.length*100)}%</span>उत्तरं बरोबर</div><div><span class="num">${Math.round(all.reduce((s,x)=>s+x.t,0)/all.length)}</span>सेकंद, सरासरी प्रश्नाला</div><div><span class="num">${Math.max(...log.map(a=>a.run))}</span>सलग बरोबर, सर्वोत्तम</div><div><span class="num">${streak()}</span>दिवसांचा स्ट्रीक</div></div>
 <section class="panel"><h2>विषयानुसार बरोबर उत्तरं</h2>${Object.keys(SUBJECTS).map(s=>{const l=all.filter(x=>x.c[0]==s);if(!l.length)return'';const p=Math.round(l.filter(x=>x.ok).length/l.length*100);return`<div class="meter sub-${s}"><span>${SUBJECTS[s].mr}</span><i><b style="width:${p}%"></b></i><span>${p}%</span></div>`}).join('')}</section>
 <section class="panel"><h2>परत बघण्यासारखे भाग</h2>${wk.length?`<ul class="list">${wk.map(w=>`<li><a href="#c-${w.c}" lang="en">${CAPS[w.c].s[w.s].h}</a><span>${name(w.c)}</span></li>`).join('')}</ul>`:'<p>सध्या एकही अवघड भाग उरला नाही. छान!</p>'}</section>
 <section class="panel"><h2>शेवटच्या ${rec.length} क्विझचा वेग</h2><p>प्रत्येक प्रश्नाला लागलेले सरासरी सेकंद. पट्टी लहान म्हणजे वेग जास्त.</p><div class="tb">${rec.map(a=>{const v=a.t/a.ans.length;return`<div class="${a.n>=PASS?'':'n'}"><span>${Math.round(v)}</span><i style="height:${Math.round(v/mx*120)}px"></i><span>${a.n}</span></div>`}).join('')}</div><p class="kind">वर सेकंद, खाली 10 पैकी गुण.</p></section>
 <section class="panel"><h2>सगळे प्रयत्न</h2><ul class="list">${[...log].reverse().slice(0,40).map(a=>`<li><b>${name(a.c)}</b><b>${a.n}/10 ${a.n>=PASS?'✓':''}</b><small>${new Date(a.at).toLocaleDateString('mr-IN',{day:'numeric',month:'long',numberingSystem:'latn'})} · क्विझ ${time(a.t)}${a.read?` · वाचन ${time(a.read)}`:''} · सलग ${a.run}</small></li>`).join('')}</ul></section></div>`}

function plan(){
 app.innerHTML=`<h1 style="margin-block:12px 8px">16 आठवड्यांचा तक्ता</h1><p style="margin-bottom:18px">192 कॅप्सूल. ${WEEKS.length<16?`पहिले ${WEEKS.length} आठवडे इथे तयार आहेत, बाकीचे पुढे येतील.`:'सगळे 16 आठवडे तयार आहेत.'}</p>${PLAN.map((w,i)=>`<details ${i==(week??0)?'open':''}><summary>आठवडा ${i+1}<small>${i<WEEKS.length?'तयार':'पुढे येणार'}</small></summary><dl>${w.map((d,j)=>`<dt>${DAYF[j]}</dt><dd>${d.map(x=>`<span>${esc(x)}</span>`).join('')}</dd>`).join('')}</dl></details>`).join('')}`}

const NAV=document.querySelector('nav').innerHTML;
function show(move=true){
 let h=location.hash.slice(1)||'home';
 if(CLOUD){if(!me&&h!='admin')h='login';document.querySelector('nav').innerHTML=(me?NAV:'')+(me?'<a href="#login">खातं</a>':'<a href="#login">लॉगिन</a>')}
 document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')=='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(h=='quiz')quizPage();else if(h.startsWith('c-'))lesson(h.slice(2));else if(h=='progress')progress();else if(h=='plan')plan();else if(h=='login')login();else if(h=='admin')admin();else home();
 if(move){scrollTo(0,0);app.focus({preventScroll:true})}}
addEventListener('hashchange',()=>show());
if(me)KEY=keyOf(me);
merge(ls.get(KEY));quiz=ls.get(KEY+':quiz');show(false);connect();sync();
addEventListener('online',()=>sync());document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
}
