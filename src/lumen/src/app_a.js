
(function(){
'use strict';
/* ======================================================================
   LUMEN · ENGINE MAP (v0.8)
   Build order (build.sh): content → core → engines → UI.
   CONTENT   themes.js, themes2.js, themes3.js   50 topics: facts, questions, sources
   CORE      app_a.js    helpers, storage, Workbench clock, question generation,
                         library index (LIB), learner state per topic
   ENGINES   memory.js   per-fact memory: FSRS stability / difficulty / recall
             engine.js   ability per subject (Bayesian Elo/IRT), Maximum, compass
                         directions, prediction, session planner pipeline
             daily.js    daily learning budget (a planner stage)
             spell.js    typing engine: “Did you mean…?”, forgiving grading
             jeo.js      “find the question”: keyword engine and card
             tree.js     knowledge tree: growth, leaves, topic dots
             streak.js   streak, shields, flame tiers
   ART       art_*.js    picture engine and scene library · pron.js pronunciation
   UI        builders.js question formats · compass.js · app_b.js home, tree tab,
             Workbench · app_c.js onboarding, Method · app_d.js quiz flow,
             feedback, results, demo
   One answer: builder.grade → submit (app_d) → topic skill, fact memory (fsStep),
   subject ability (abUpdate), compass direction, tree, daily log → feedback sheet
   → commit at session end (store, flows, streak, tree).
   ====================================================================== */
const _DN=Date.now.bind(Date);let WB={};try{WB=JSON.parse(localStorage.getItem('lumen_wb')||'{}')||{};}catch(e){}
const RELEASE=!!window.LUMEN_RELEASE;if(RELEASE)WB.off=0;
Date.now=()=>_DN()+(RELEASE?0:(WB.off||0))*864e5; // Workbench “Skip a day” moves the app's clock forward
function wbSave(){try{localStorage.setItem('lumen_wb',JSON.stringify(WB));}catch(e){}}
/* ================= HELPERS ================= */
const $=s=>document.querySelector(s);
function h(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function shuffledNotIdentity(n){let a;do{a=shuffle([...Array(n).keys()]);}while(n>1&&a.every((v,i)=>v===i));return a;}
function norm(s){return s.normalize('NFKD').toLowerCase().replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
/* importance scale for teaching text (after ANSI Z535 signal colours, used sparingly):
   !!critical!! red · **key** amber · __context__ blue · ~aside~ grey; numbers set in tabular figures */
function md(s){return esc(s).replace(/!!(.+?)!!/g,'<mark class="crit">$1</mark>').replace(/\*\*(.+?)\*\*/g,'<mark class="hl">$1</mark>').replace(/__(.+?)__/g,'<span class="ctx">$1</span>').replace(/~(.+?)~/g,'<span class="aside">$1</span>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/(^|[\s(>])(\d[\d,.]*\d|\d)(?=[\s%°.,;:)<]|$)/g,'$1<span class="num">$2</span>');}
function plain(s){return String(s).replace(/\*/g,'');}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const sig=x=>1/(1+Math.exp(-x));
const DAY=864e5;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const uniq=a=>[...new Set(a)];
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const ICON={check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17"/></svg>'};
const SPK='<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
const MK_OK='<svg class="mk" viewBox="0 0 24 24" fill="none" stroke="var(--good)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const MK_NO='<svg class="mk" viewBox="0 0 24 24" fill="none" stroke="var(--bad)" stroke-width="3" stroke-linecap="round"><path d="M7 7l10 10M17 7 7 17"/></svg>';
let toastT;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),1900);}
function todayStr(d){d=d||new Date(Date.now());return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
const plural=(n,w,p)=>n+' '+(n===1?w:(p||w+'s'));

/* ================= TYPES ================= */
const TYPES={
 mcq:{label:'Pick one',ic:'A',instr:'Pick one answer.',ch:'read'},
 multi:{label:'Pick all',ic:'✓',instr:'Select all that apply.',ch:'read'},
 tf:{label:'True / False',ic:'T',instr:'Is this statement true or false?',ch:'read'},
 match:{label:'Match',ic:'⇄',instr:'Tap an item on the left, then its partner on the right.',ch:'see'},
 order:{label:'Order',ic:'↕',instr:'Use the arrows to put them in order.',ch:'see'},
 slider:{label:'Estimate',ic:'≈',instr:'Drag the slider to your best estimate.',ch:'see'},
 text:{label:'Type it',ic:'Aa',instr:'Type your answer. Spelling is forgiving.',ch:'do'},
 recall:{label:'Recall',ic:'?',instr:'Answer in your head first, then reveal.',ch:'do'},
 why:{label:'Why?',ic:'∵',instr:'Pick the best reason.',ch:'read'}
};
const TYD={why:.25,tf:0,mcq:.1,recall:.2,match:.2,multi:.25,order:.3,slider:.3,text:.35};
const CHN={see:{n:'See',full:'Seeing',d:'Pictures, maps, timelines, lines between ideas.',train:'Picture each answer: where is it on a map, a timeline, a building?'},
 hear:{n:'Hear',full:'Hearing',d:'Ideas explained out loud.',train:'Turn on “Read to me” and say answers out loud before you reveal them.'},
 read:{n:'Read',full:'Reading',d:'Clear words, lists and definitions.',train:'Choose full explanations and write a one-line summary in your head.'},
 do:{n:'Do',full:'Doing',d:'Typing, sorting, testing yourself.',train:'Pick “Type it” and recall cards: produce the answer yourself.'}};
const CHK=['see','hear','read','do'];
const SUBJECTS=Object.keys(SUBJ).filter(s=>s!=='Mixed');

/* ================= STORAGE ================= */
const KEY='lumen_v2';
const defSet=()=>({len:'std',challenge:'bal',hints:'auto',fb:'full',aloud:'off',big:false,serif:true,calm:false,stretch:true,checkin:true,
  types:{mcq:1,multi:1,tf:1,match:1,order:1,slider:1,text:1,recall:1,why:1},focus:[]});
const blank=()=>({v:2,xp:0,sessions:0,best:null,streak:0,lastDay:null,cal:{g:[0,0],f:[0,0],s:[0,0]},
  th:{},qh:{},kc:{},ab:{},md:[],rq:{},anc:{},cdots:[],maxi:null,tree:{g:0,hp:.8,bloom:0,low:false},prof:null,ci:{},log:[],set:defSet()});
let store=blank();
function loadStore(){
  store=blank();
  let s=null;try{s=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){s=null;}
  if(!s||typeof s!=='object'){try{const b=JSON.parse(localStorage.getItem(KEY+'_backup')||'null');if(b&&typeof b==='object')s=b;}catch(e){}}
  try{
    if(s){store=Object.assign(blank(),s);store.set=Object.assign(defSet(),s.set||{});store.set.types=Object.assign(defSet().types,(s.set||{}).types||{});store.tree=Object.assign(blank().tree,s.tree||{});}
    else{const o=JSON.parse(localStorage.getItem('lumen_v1')||'null'); // carry over beta progress
      if(o){['xp','sessions','best','streak','lastDay'].forEach(k=>{if(o[k]!=null)store[k]=o[k];});if(o.cal)store.cal=o.cal;}}
  }catch(e){}
}
loadStore();
let _lastBk=0;
function save(){try{const j=JSON.stringify(store);localStorage.setItem(KEY,j);
  if(Date.now()-_lastBk>6e4){localStorage.setItem(KEY+'_backup',j);_lastBk=Date.now();}}catch(e){}}
function saveNow(){try{const j=JSON.stringify(store);localStorage.setItem(KEY,j);localStorage.setItem(KEY+'_backup',j);_lastBk=Date.now();}catch(e){}}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});}catch(e){}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveNow();});
window.addEventListener('pagehide',saveNow);

/* ================= QUESTION GENERATION =================
   Themes are the source of truth. Every question is generated from a theme:
   its hand-written questions (+ their flipped versions), its key facts (as recall
   cards and as reversed "here is the answer, what was the question?" cards),
   its pairs (forward, reversed and matching) and its timeline (order, estimate,
   which-came-first). Dynamic questions are re-drawn every time they appear.     */
/* ---- find-the-question keyword engine (v0.7, see jeo.js) ---- */
const QSTOP=new Set(('a an the and or of in on at to is are was were be been by for with from as it its this that these those who whom whose what which when where why how '+
 'did does do has have had he she they them his her their i you we my your our not no into onto than then there here one ones about after before during over under also only '+
 'called named name known kind type sort part thing things something someone people person most more very much many some any every can could would should will may might').split(' '));
const QSYN=[['largest','biggest','greatest','huge','large','big','bigger','larger','vast','massive'],['smallest','tiny','small','little','smaller'],
 ['wrote','write','writes','written','author','writer','penned','pen','authored'],['painted','painter','paint','painting','artist'],
 ['built','build','builder','made','make','makes','construct','constructed','created','create','creator','erected'],
 ['invented','inventor','invent','invention','devised'],['discovered','discover','discoverer','found','finds','identified'],['founded','founder','established','started','began'],
 ['country','nation','state'],['city','town','capital'],['longest','long','length'],['tallest','highest','high','tall','height'],['deepest','deep','depth'],
 ['first','earliest','original'],['composed','composer','compose','music'],['king','queen','ruler','emperor','monarch','pharaoh','ruled','reign','reigned'],
 ['ocean','sea','seas','oceans'],['mountain','peak','summit','mount'],['animal','creature','species'],['planet','world','globe'],['country','land'],
 ['war','battle','fought','conflict'],['died','death','dead','killed'],['born','birth'],['river','flows','flow'],['desert','sand'],['fastest','fast','speed','quick'],
 ['hottest','hot','heat'],['coldest','cold'],['oldest','old','ancient'],['scientist','physicist','chemist','biologist'],['theory','idea','law'],['element','chemical'],
 ['language','speak','spoken','tongue'],['god','goddess','deity'],['currency','money'],['play','drama','playwright'],['novel','book','story'],['poem','poet','poetry'],['sculpted','sculptor','sculpture','statue']];
const QSYNM={};QSYN.forEach((g,i)=>g.forEach(w=>{(QSYNM[w]=QSYNM[w]||[]).push(i);}));
function qstem(w){return w.length<=4?w:w.replace(/(ings?|edly|ed|er|ers|est|ly|ies|es|s)$/,'').replace(/(.)\1$/,'$1');}
function qtoks(s){return uniq(norm(s).split(' ').filter(w=>w.length>1&&!QSTOP.has(w)&&!/^\d+$/.test(w)||/^\d{3,4}$/.test(w)));}
function qkeys(ask,ans){const no=new Set(qtoks(ans).map(qstem));const seen=new Set(),out=[];qtoks(ask).forEach(w=>{const st=qstem(w);if(no.has(st)||seen.has(st))return;seen.add(st);out.push({w,st});});return out;}
function qmatch(u,key){const us=qstem(u);if(us===key.st||u===key.w)return 1;const a=QSYNM[u]||QSYNM[us]||[],b=QSYNM[key.w]||QSYNM[key.st]||[];if(a.some(x=>b.includes(x)))return 1;
  if(us.length>=4&&key.st.length>=4&&(us.startsWith(key.st.slice(0,5))&&key.st.length>=5||key.st.startsWith(us)&&us.length>=5))return 1;
  if(u.length>=4&&key.w.length>=4){const c={k:key.w,v:vowelSeq(key.w),p:phonKey(key.w)},S=spellScore(u,c);if(S.d<=(key.w.length<=6?1.1:1.8))return 1;}return 0;}
function qscore(typed,keys){const ut=qtoks(typed);const hit=keys.map(k=>ut.some(u=>qmatch(u,k)));const m=hit.filter(Boolean).length,n=keys.length,need=n<=2?n:Math.ceil(n*.5);return {hit,m,n,need,ok:m>=need&&n>0};}
function jeoOK(f){const k=String(f.k||'');if(/^[≈~]/.test(k)||k.length<4||/\d/.test(k)||/^(yes|no|true|false)$/i.test(k))return false;
  if(norm(f.ask).includes(norm(k)))return false;
  // a name, place or title: short, or mostly capitalised words (not a sentence like “They help bring it down”)
  const ws=k.replace(/^(The|A|An)\s+/,'').split(/\s+/),cap=ws.filter(w=>/^[A-ZÀ-ŽΑ-Ω]/.test(w)).length,small=ws.filter(w=>/^(of|the|and|de|da|von|van|del|la|le|in|on|al|bin)$/.test(w)).length;
  if(!(cap>=Math.max(1,ws.length-small)||(ws.length<=2&&cap>=1)))return false;
  return qkeys(f.ask,k).length>=2;}
const TH={}; THEMES.forEach(t=>TH[t.id]=t);
const fill=(tpl,a,b)=>tpl.replace('{a}',a).replace('{b}',b);
function genTheme(T){
  const out=[], base=[1.2,3.2,5,6.8][T.lvl]||5;
  // difficulty on a 0–10 scale: how widely known the fact is (g), the theme level, the format, and flipping
  const add=(q,fam,rev)=>{q.th=T.id;q.fam=fam;q.rev=!!rev;const f=q.f!=null?T.facts[q.f]:null;const b0=f&&f.g?f.g*1.7-.5:base;
    q.b=+clamp(b0+TYD[q.type]*4+(rev?.6:0)+(T.basic?-.6:0),0,10).toFixed(2);q.d=clamp(q.b/10,0,1);if(T.basic)q.anchor=1;out.push(q);};
  T.qs.forEach((q,i)=>{const id=T.id+':q'+i, c=Object.assign({id},q);delete c.flip;add(c,id);
    if(q.flip) add(Object.assign({id:id+'f'},q.flip),id,true);});
  T.facts.forEach((f,i)=>{add({id:T.id+':r'+i,type:'recall',prompt:f.ask,k:f.k,t:f.t,f:i},T.id+':f'+i);
    if(jeoOK(f)) add({id:T.id+':a'+i,type:'recall',ask:true,prompt:f.k,k:f.k,qtext:f.ask,t:f.t,f:i},T.id+':a'+i,true);});
  T.facts.forEach((f,i)=>{if(f.why)add({id:T.id+':w'+i,type:'why',dyn:'opts',prompt:f.why.q,right:f.why.a,wrong:f.why.x,why:f.t,tk:f.why.a,f:i},T.id+':w'+i);});
  if(T.pairs){const P=T.pairs,pl=T.pl;
    P.forEach((p,i)=>{const [a,b,note]=p;
      const why=note?(pl.flipA?b+' '+a+'. ':'**'+b+'**: “'+a+'”. ')+note:(pl.flipA?'**'+b+'** '+a+'.':'“'+a+'” → **'+b+'**.');
      const wB=uniq(P.filter(x=>x[1]!==b).map(x=>x[1]));
      if(wB.length>=2) add({id:T.id+':pf'+i,type:'mcq',dyn:'opts',prompt:fill(pl.f,a,b),right:b,wrong:wB,why,tk:b},T.id+':p'+i);
      const wA=P.filter(x=>x[1]!==b).map(x=>x[0]);
      if(wA.length>=2) add({id:T.id+':pr'+i,type:'mcq',dyn:'opts',prompt:fill(pl.r,a,b),right:a,wrong:wA,why,tk:a},T.id+':p'+i,true);
      if(T.id==='geo-cap') add({id:T.id+':pt'+i,type:'text',prompt:fill(pl.f,a,b),accept:[b],display:b,placeholder:'Type the city',why,tk:b},T.id+':p'+i);
    });
    const ub=uniq(P.map(x=>x[1])).length;
    if(ub>=3){add({id:T.id+':m',type:'match',dyn:'pairs',prompt:pl.m},T.id+':m');
      add({id:T.id+':mr',type:'match',dyn:'pairs',flipped:1,prompt:pl.mr},T.id+':mr',true);}
  }
  if(T.tl){const L=T.tl;
    if(L.length>=4){add({id:T.id+':o',type:'order',dyn:'tl',prompt:'Put these in time order, oldest first.'},T.id+':o');
      add({id:T.id+':o2',type:'tf',dyn:'before',prompt:''},T.id+':o2');}
    L.forEach(([ev,y,lab],i)=>{if(y>1000&&!/^c/.test(lab)) add({id:T.id+':y'+i,type:'slider',year:1,prompt:'In what year: '+ev+'?',min:Math.floor(y/100)*100-100,max:Math.floor(y/100)*100+200,step:1,start:Math.floor(y/100)*100+50,answer:y,tol:y>1900?2:5,unit:'',why:ev+': **'+lab+'**.',tk:lab},T.id+':y'+i);});
  }
  return out;
}
const ALLQ=[]; THEMES.forEach(T=>{T.Q=genTheme(T);ALLQ.push(...T.Q);});

/* ================= LIBRARY INDEX (internal; the learner never browses it) =================
   Every question is tagged with the knowledge component (KC) it practises:
   one fact, one pair or one timeline (Koedinger, Corbett & Perfetti 2012, KLI).
   The app queries this index to build sessions and keeps a strength estimate
   per KC, in the spirit of knowledge tracing (Corbett & Anderson 1995).      */
ALLQ.forEach(q=>{const m=q.id.match(/:(p[ftr]|y)(\d+)$/);
  q.kc=q.f!=null?q.th+':f'+q.f:m?q.th+':'+(m[1]==='y'?'y':'p')+m[2]:q.dyn==='pairs'?q.th+':pairs':(q.dyn==='tl'||q.dyn==='before')?q.th+':tl':q.id;});
const LIB=(function(){
  const ix=(key)=>{const o={};ALLQ.forEach(q=>{const k=key(q);(o[k]||(o[k]=[])).push(q);});return o;};
  const byTheme=ix(q=>q.th),bySub=ix(q=>TH[q.th].sub),byType=ix(q=>q.type),byKC=ix(q=>q.kc);
  return {byTheme,bySub,byType,byKC,kcs:Object.keys(byKC),
    query(f){f=f||{};let a=f.themes?[].concat(...f.themes.map(t=>byTheme[t]||[])):ALLQ;
      return a.filter(q=>(!f.types||f.types.includes(q.type))&&(!f.subjects||f.subjects.includes(TH[q.th].sub))&&(f.maxD==null||q.d<=f.maxD)&&(f.minD==null||q.d>=f.minD)&&(!f.excludeKC||!f.excludeKC.has(q.kc)));},
    kcOfTheme(id){return uniq((byTheme[id]||[]).map(q=>q.kc));}};
})();

/* instantiate: shuffle options and draw the dynamic parts */
function inst(q0){
  const q=Object.assign({},q0), T=TH[q.th];
  if(q.dyn==='opts'){const opts=shuffle([q.right,...shuffle(q.wrong).slice(0,3)]);q.options=opts;q.answer=opts.indexOf(q.right);}
  else if(q.type==='mcq'){const ord=shuffle([...q.options.keys()]);q.options=ord.map(i=>q0.options[i]);q.answer=ord.indexOf(q0.answer);}
  else if(q.type==='multi'){const ord=shuffle([...q.options.keys()]);q.options=ord.map(i=>q0.options[i]);q.answer=q0.answer.map(a=>ord.indexOf(a)).sort((a,b)=>a-b);}
  if(q.dyn==='pairs'){const seenA=new Set(),seenB=new Set(),ch=[];
    shuffle(T.pairs).forEach(p=>{if(ch.length<4&&!seenA.has(p[0])&&!seenB.has(p[1])){seenA.add(p[0]);seenB.add(p[1]);ch.push(p);}});
    const n=Math.min(ch.length,ch.some(p=>p[0].length>22)?3:4), use=ch.slice(0,n);
    q.left=use.map(p=>q.flipped?p[1]:p[0]); q.right=use.map(p=>q.flipped?p[0]:p[1]);
    q.why=use.map(p=>(T.pl.flipA?'**'+p[1]+'** '+p[0]:'“'+p[0]+'” → **'+p[1]+'**')).join(' · ');}
  if(q.dyn==='tl'){const ev=shuffle(T.tl).slice(0,4).sort((a,b)=>a[1]-b[1]);q.items=ev.map(e=>e[0]);q.notes=ev.map(e=>e[2]);
    q.why=ev.map(e=>e[0]+' (**'+e[2]+'**)').join(' → ')+'.';}
  if(q.dyn==='before'){let a,b;do{[a,b]=shuffle(T.tl).slice(0,2);}while(a[1]===b[1]);
    q.prompt='“'+a[0]+'” happened before “'+b[0]+'”.';q.answer=a[1]<b[1];
    q.why=a[0]+': **'+a[2]+'**. '+b[0]+': **'+b[2]+'**.';q.tk=(a[1]<b[1]?a:b)[2]+' first';}
  return q;
}
function teachOf(q,g){
  const T=TH[q.th], f=q.f!=null?T.facts[q.f]:null;
  if(q.type==='recall'&&!q.ask) return {k:q.k,t:q.t};
  if(q.ask) return {k:q.qtext,t:q.t,ask:true};
  // the headline is THIS question's answer; the linked fact only supplies the background
  // (v0.7 fix: “Which country is the Great Barrier Reef part of?” used to show “Great Barrier Reef”)
  const own=q.tk||(g&&g.answerText&&g.answerText.length<40&&!/<br>/.test(g.answerText)?plain(g.answerText):'');
  const k=f&&norm(q.prompt||'')===norm(f.ask)?f.k:own;
  return {k,t:q.why||(f?f.t:'')};
}

/* ================= LEARNER MODEL =================
   skill per theme: Elo-style update (Pelánek 2016); recall: half-life model
   p = 2^(-Δ/h) (Settles & Meeder 2016); difficulty target ≈ 85% (Wilson et al. 2019). */
function priorSkill(sub){const p=store.prof&&store.prof.prior?store.prof.prior[sub]:null;return p==null?.4:[.3,.45,.6][p];}
function thState(id,src){src=src||store.th;return src[id]||{s:priorSkill(TH[id].sub),n:0,c:0,last:0,h:1,first:0};}
function recallP(st,now){if(!st.n)return 1;return Math.pow(2,-((now||Date.now())-st.last)/DAY/st.h);}
function mastery(st){return st.n?clamp(st.s*(.75+.25*recallP(st)),0,1):0;}
function tier(st){if(!st.n)return 'new';const m=mastery(st);if(m>=.7&&st.n>=8)return 'mastered';if(m>=.48)return 'good';return 'learning';}
const TIER={new:['Not started','var(--ink3)'],learning:['Learning','#E8940C'],good:['Good','#40C057'],mastered:['Mastered','#E0A800']};
function isDue(st,id){if(!st.n)return false;if(id){const M=themeMem(id);if(M.met)return M.due>=Math.max(1,Math.ceil(M.met*.25));}return recallP(st)<.5;}
function nextReview(st,id){if(!st.n)return '';let at=st.last+st.h*DAY;if(id){const M=themeMem(id);if(M.met)at=M.due>=Math.max(1,Math.ceil(M.met*.25))?Date.now():M.next;}const d=(at-Date.now())/DAY;if(d<=0)return 'due now';if(d<1)return 'in '+Math.max(1,Math.round(d*24))+' h';return 'in '+Math.round(d)+' day'+(Math.round(d)===1?'':'s');}
const _fmtMemo={n:-1,v:{}};
function fmtSkill(type){if(_fmtMemo.n!==store.log.length){_fmtMemo.n=store.log.length;_fmtMemo.v={};}if(type in _fmtMemo.v)return _fmtMemo.v[type];return _fmtMemo.v[type]=fmtSkill0(type);}
function fmtSkill0(type){const L=store.log.slice(-250);if(L.length<15)return 0;const a=L.filter(x=>x.ty===type);if(a.length<5)return 0;
  const all=L.reduce((s,x)=>s+x.ok,0)/L.length, mine=a.reduce((s,x)=>s+x.ok,0)/a.length;return clamp((mine-all)*2.5,-.6,.6);}

/* ================= COMPASS: profile + daily state ================= */
function profileModes(){return (store.prof&&store.prof.modes)||{see:1,hear:1,read:1,do:1};}
function channelPerf(){ // accuracy per channel relative to overall, from behaviour
  const L=store.log.slice(-300), out={}; if(L.length<12) return null;
  const all=L.reduce((s,x)=>s+x.ok,0)/L.length;
  CHK.forEach(c=>{const a=c==='hear'?L.filter(x=>x.au):L.filter(x=>TYPES[x.ty]&&TYPES[x.ty].ch===c);
    out[c]=a.length>=6?{v:clamp(.5+(a.reduce((s,x)=>s+x.ok,0)/a.length-all)*1.8,0,1),n:a.length,acc:a.reduce((s,x)=>s+x.ok,0)/a.length}:null;});
  return out;}
function channels(){const m=profileModes(), perf=channelPerf(), out={};
  CHK.forEach(c=>{const pref=m[c]/2, p=perf&&perf[c];out[c]=p?.6*pref+.4*p.v:pref;});return out;}
function weakestChannel(){const c=channels();return CHK.slice().sort((a,b)=>c[a]-c[b])[0];}
function profileName(){
  const c=channels(), vals=CHK.map(k=>c[k]), mx=Math.max(...vals), mn=Math.min(...vals);
  const top=CHK.filter(k=>c[k]>=mx-.08);
  const adj=mx-mn<.2||top.length>=3?'All-round':{see:'Visual',hear:'Listening',read:'Reading',do:'Hands-on'}[top[0]]+(top.length===2?' & '+{see:'Visual',hear:'Listening',read:'Reading',do:'Hands-on'}[top[1]]:'');
  const goal=(store.prof&&store.prof.goal)||'broad';
  return 'The '+adj+' '+{broad:'Explorer',deep:'Specialist',trivia:'Quizzer',think:'Thinker'}[goal];
}
const MOODS=[['Drained','M8 15.5c1-1 2.4-1.5 4-1.5s3 .5 4 1.5','M8.5 10h1M14.5 10h1'],['Low','M8.5 15.5c.9-.6 2-1 3.5-1s2.6.4 3.5 1','M9 10h.5M14.5 10h.5'],['Okay','M8.5 15h7','M9 10h.5M14.5 10h.5'],['Good','M8.5 14.5c.9.8 2 1.3 3.5 1.3s2.6-.5 3.5-1.3','M9 10h.5M14.5 10h.5'],['Energised','M8 14c1 1.4 2.3 2.1 4 2.1s3-.7 4-2.1','M8.5 9.5l1 1M15.5 9.5l-1 1']];
function todayCI(){return store.ci[todayStr()]||null;}
function dayParams(){
  const ci=todayCI(), S=store.set;
  const e=ci?(ci.m-3)/2+(ci.v-2):0;
  const P={e,lenMult:e<=-1.2?.6:e<-.3?.8:e<.8?1:1.25,target:{gentle:.9,bal:.85,tough:.78}[S.challenge],reviewBias:e<-.3?2.6:e>.8?1.4:2,newBias:e<-.3?.3:e>.8?1.6:1,typeAdj:{},tone:'',moreHints:e<-.3};
  if(e<-.3){P.target=Math.min(.93,P.target+.04);P.typeAdj={text:-1,recall:-.3,tf:.4,mcq:.4,match:.2};P.tone='Gentler today: shorter, more familiar, fewer typed answers.';}
  else if(e>.8){if(S.challenge!=='gentle')P.target-=.03;P.typeAdj={text:.5,order:.3,recall:.3};P.tone='You’re fired up: a longer, harder mix with new themes.';}
  else P.tone=ci?'A balanced mix aimed at the 85% sweet spot.':'';
  return P;
}
/* planSession, qPriority and predict live in engine.js */
