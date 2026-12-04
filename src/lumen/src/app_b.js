
/* ================= SIMULATOR FRAME ================= */
const DEVICES=[
 {id:'15',name:'iPhone 15',w:393,h:852,top:59,sub:'393 × 852 pt'},
 {id:'15p',name:'iPhone 15 Pro',w:393,h:852,top:59,sub:'393 × 852 pt'},
 {id:'15pl',name:'iPhone 15 Plus / 15 Pro Max',w:430,h:932,top:59,sub:'430 × 932 pt'},
 {id:'16',name:'iPhone 16',w:393,h:852,top:59,sub:'393 × 852 pt'},
 {id:'16pl',name:'iPhone 16 Plus',w:430,h:932,top:59,sub:'430 × 932 pt'},
 {id:'16p',name:'iPhone 16 Pro',w:402,h:874,top:62,sub:'402 × 874 pt'},
 {id:'16pm',name:'iPhone 16 Pro Max',w:440,h:956,top:62,sub:'440 × 956 pt'}
];
let dev=DEVICES.find(d=>d.id===WB.dev)||DEVICES[5];
const framed=!RELEASE&&Math.min(window.innerWidth,window.screen.width)>560&&!/[?&]phone/.test(location.search);
if(framed) document.body.classList.add('framed');
function layout(){
  if(!framed) return;
  const scr=$('#screen'),wrap=$('#wrap'),device=$('#device');
  scr.style.setProperty('--w',dev.w+'px');scr.style.setProperty('--h',dev.h+'px');
  scr.style.setProperty('--sat',dev.top+'px');scr.style.setProperty('--sab','34px');
  const W=dev.w+24,H=dev.h+24;
  const avail=Math.min((window.innerHeight-40)/H,(window.innerWidth-(window.innerWidth>900?400:40))/W,1);
  const s=Math.max(.45,avail);
  device.style.transform='scale('+s+')';device.style.width=W+'px';device.style.height=H+'px';
  wrap.style.width=(W*s)+'px';wrap.style.height=(H*s)+'px';
  document.querySelectorAll('.match').forEach(m=>m._redraw&&m._redraw());
}
function buildPanel(){
  const seg=$('#devSeg');
  DEVICES.forEach(d=>{const b=h('button',d===dev?'on':'',esc(d.name)+'<small>'+d.sub+'</small>');
    b.onclick=()=>{dev=d;WB.dev=d.id;wbSave();seg.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');layout();};seg.appendChild(b);});
  document.querySelectorAll('#appSeg button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='calm'){store.set.calm=!store.set.calm;save();applyDisplay();}else setTheme(a);wbRefresh();});
  document.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{const n=+b.dataset.sk;store.streak=n;store.lastDay=n?todayStr():null;store.bestStreak=Math.max(store.bestStreak||0,n);save();refreshAll();toast(n?'Streak set to '+n+': '+flameTier(n).name:'Streak cleared');});
  $('#skipDay').onclick=()=>{WB.off=(WB.off||0)+1;wbSave();refreshAll();wbRefresh();toast('Skipped to '+wbDateText());};
  $('#todayBtn').onclick=()=>{WB.off=0;wbSave();refreshAll();wbRefresh();toast('Back to today');};
  $('#fillBudget').onclick=()=>{const D=dayRec(),B=dayBudget().B;let i=0;for(const q of ALLQ){if(i>=B)break;if(!(q.kc in D.nw)){D.nw[q.kc]=1;i++;}}D.q=Math.max(D.q,B);save();refreshAll();wbRefresh();toast('Budget filled: consolidation mode');};
  $('#clearBudget').onclick=()=>{if(store.days)delete store.days[todayStr()];save();refreshAll();wbRefresh();toast('Today’s budget reset');};
  $('#resetBtn').onclick=()=>{try{localStorage.removeItem(KEY);localStorage.removeItem('lumen_v1');}catch(e){}loadStore();applyDisplay();refreshAll();openOnb();toast('Everything reset');wbRefresh();};
  $('#demoBtn').onclick=()=>{loadDemo();wbRefresh();};
  wbRefresh();
}
function wbDateText(){return new Date(Date.now()).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});}
function wbRefresh(){try{const o=WB.off||0;$('#wbDate').innerHTML='<b>'+wbDateText()+'</b>'+(o?' <span class="wbo">+'+o+(o===1?' day':' days')+'</span>':' <span class="wbo0">real date</span>');
  const DB=dayBudget();$('#wbBudget').innerHTML='<b>'+DB.learned+' / '+DB.B+'</b> new facts learned · '+DB.q+' answers · mode <b>'+DB.mode+'</b><br>'+plural(learnDays(),'learning day')+' counted';
  const th=document.documentElement.dataset.theme==='dark'?'dark':'light';document.querySelectorAll('#appSeg button').forEach(b=>b.classList.toggle('on',b.dataset.a==='calm'?!!store.set.calm:b.dataset.a===th));}catch(e){}}
/* Theme: 'auto' follows the phone's light or dark mode, or a fixed 'light' / 'dark' */
const sysDark=()=>!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
function themePref(){let t=null;try{t=localStorage.getItem('lumen_theme');}catch(e){}return t==='light'||t==='dark'?t:'auto';}
function paintTheme(t){document.documentElement.dataset.theme=t;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#0D0E11':'#F5F3EE';}
function setTheme(t){try{if(t==='auto')localStorage.removeItem('lumen_theme');else localStorage.setItem('lumen_theme',t);}catch(e){}
  paintTheme(t==='auto'?(sysDark()?'dark':'light'):t);}
(function(){const p=themePref();paintTheme(p==='auto'?(sysDark()?'dark':'light'):p);
  try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(themePref()==='auto')setTheme('auto');});}catch(e){}})();
function tick(){const d=new Date(Date.now());$('#clock').textContent=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');}
$('#screen').addEventListener('scroll',e=>{e.target.scrollTop=0;e.target.scrollLeft=0;});
function applyDisplay(){const s=$('#screen'),S=store.set;s.classList.toggle('big',!!S.big);s.classList.toggle('noserif',!S.serif);s.classList.toggle('calm',!!S.calm);}
function speak(txt){try{if(!('speechSynthesis' in window))return false;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(plain(txt));u.rate=.97;u.lang='en-GB';speechSynthesis.speak(u);return true;}catch(e){return false;}}

/* ================= TABS ================= */
let curTab='home';
function goTab(t){
  if(t===curTab){$('#v-'+t+' .scroll').scrollTo({top:0,behavior:'smooth'});return;}
  const ord=['home','tree','compass','method'],dir=ord.indexOf(t)>ord.indexOf(curTab)?'fromR':'fromL',nv=$('#v-'+t);
  $('#v-'+curTab).classList.remove('active','fromR','fromL');nv.classList.remove('fromR','fromL');void nv.offsetWidth;nv.classList.add('active',dir);
  document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));curTab=t;
  if(t==='tree')renderTree(); if(t==='compass')renderCompass();
}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>goTab(b.dataset.tab)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>goTab(b.dataset.go)));
document.querySelectorAll('.view').forEach(v=>{const sc=v.querySelector('.scroll'),nb=v.querySelector('.navbar');
  sc.addEventListener('scroll',()=>nb.classList.toggle('show',sc.scrollTop>52),{passive:true});});

function healthText(t){const lf=leafFrac(t.hp);
  if(t.bloom>0)return ['Blossoming','You bounced back after a hard patch. The blossoms mark your recovery: that comeback is real learning.','#F783AC'];
  if(lf>=.85)return ['Healthy','Lush leaves: your recent answers are close to the 85% sweet spot.','var(--good)'];
  if(lf>=.5)return ['A little thin','Some leaves have turned yellow. Short, regular sessions bring them back.','var(--amber)'];
  if(lf>.1&&store.tree.dN)return ['Losing leaves','Your tree has been left alone for a while, so it is shedding leaves slowly. One good session starts bringing them back.','var(--amber)'];
  if(lf>.1)return ['Losing leaves','Recent questions were tough. That is useful information, not failure: Lumen is easing the difficulty.','var(--amber)'];
  return ['Bare branches','Only the wood is left, but the wood stays: everything you grew is still there. A few easy wins will bring the leaves back.','var(--bad)'];}

/* ================= HOME ================= */
let homePlan=null;
function faceSVG(i){const m=MOODS[i];return '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="'+m[1]+'"/><path d="'+m[2]+'"/></svg>';}
const MOT=['Not really','Somewhat','Fired up'];
function renderCheckin(){
  const box=$('#checkin');box.innerHTML='';
  if(!store.set.checkin)return;
  const ci=todayCI();
  if(ci){const P=dayParams();
    box.innerHTML='<div class="checkin"><div class="cisum"><span style="color:var(--accent)">'+faceSVG(ci.m-1).replace('<svg','<svg width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"')+'</span><span class="rt"><b>'+MOODS[ci.m-1][0]+' · '+MOT[ci.v-1].toLowerCase()+'</b><span>'+esc(P.tone)+'</span></span><button class="linkbtn" id="ciEdit">Change</button></div></div>';
    $('#ciEdit').onclick=()=>{delete store.ci[todayStr()];save();refreshHome();};return;}
  let m=0,v=0;
  const c=h('div','checkin','<h3>How are you today?</h3><p>Your answer shapes today’s session: length, difficulty and format.</p><div class="mood" id="moodRow"></div><p style="margin:14px 0 8px;color:var(--ink);font-weight:600;font-size:15px">Feel like learning?</p><div class="segc" id="motRow"></div>');
  box.appendChild(c);
  MOODS.forEach((mo,i)=>{const b=h('button','',faceSVG(i)+mo[0]);b.setAttribute('aria-label',mo[0]);b.onclick=()=>{m=i+1;c.querySelectorAll('#moodRow button').forEach((x,j)=>x.classList.toggle('on',j===i));done();};c.querySelector('#moodRow').appendChild(b);});
  MOT.forEach((t,i)=>{const b=h('button','',t);b.onclick=()=>{v=i+1;c.querySelectorAll('#motRow button').forEach((x,j)=>x.classList.toggle('on',j===i));done();};c.querySelector('#motRow').appendChild(b);});
  function done(){if(!m||!v)return;store.ci[todayStr()]={m,v,t:Date.now()};save();setTimeout(()=>{refreshHome();toast('Today’s session is tuned');},250);}
}
function roseMini(){return compassMini();}
/* v0.7: a tree left alone slowly sheds leaves. Two days' grace, then about 2% of
   leaf health per missed day (wood/growth never shrinks). Applied once per day. */
function parseDay(s){const [y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d).getTime();}
function treeDecay(){const t=store.tree;if(!store.lastDay||!t)return 0;const td=parseDay(todayStr()),gap=Math.round((td-parseDay(store.lastDay))/DAY),owed=Math.max(0,gap-2);
  if(t.dFor!==store.lastDay){t.dFor=store.lastDay;t.dN=0;}const n=owed-(t.dN||0);if(n>0){t.hp=Math.max(.2,t.hp-.02*n);t.dN=owed;if(leafFrac(t.hp)<.5)t.low=true;save();}return n;}
function refreshHome(){
  try{treeDecay();}catch(e){}
  const hr=new Date(Date.now()).getHours();
  $('#greet').textContent=hr<5?'Good night':hr<12?'Good morning':hr<18?'Good afternoon':'Good evening';
  const streak=curStreak();
  streakPill();$('#hStreak').textContent=streak;$('#hStreakL').textContent=streak===1?'day streak':'day streak';
  $('#hLeaves').textContent=leafCount(store.tree);
  renderCheckin();
  const plan=homePlan=planSession();
  const names=uniq(plan.themes.map(id=>TH[id].sub)).map(x=>x==='Mixed'?'Mixed bag':x);
  const bits=[];if(plan.due)bits.push(plural(plan.due,'review'));if(plan.fresh)bits.push(plural(plan.fresh,'new topic'));
  $('#hero').innerHTML='<div class="glow"></div><div class="glow2"></div><div class="kicker">'+(plan.DB&&plan.DB.mode!=='learn'?(plan.DB.mode==='rest'?'Light review · no new facts':'Consolidation · no new facts today'):'Daily mix · tuned by your compass')+'</div>'+
    '<div class="hm">'+roseMini()+'<h2 style="margin:0">'+plan.N+' questions<br>'+plural(names.length,'subject')+'</h2></div>'+
    '<p>'+esc(names.slice(0,3).join(' · ')+(names.length>3?' +'+(names.length-3):''))+(bits.length?'<br><b style="opacity:1">'+bits.join(' · ')+'</b>':'')+(plan.P.tone?'<br>'+esc(plan.P.tone):'')+'</p>'+
    '<button class="btn" id="startBtn">Start session <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>';
  $('#startBtn').onclick=()=>startQuiz();
  try{$('#dayCard').innerHTML=dayCardHTML();}catch(e){}
  try{wbRefresh();}catch(e){}
  const t=store.tree,ht=healthText(t),st=STAGES[stageOf(t.g)][1];
  $('#miniTree').innerHTML='<div class="treebox mini">'+treeSVG(t,{zoom:'fit'})+'</div><div class="mi2"><b>'+st+'</b><span>'+plural(leafCount(t),'leaf','leaves')+' · <span style="color:'+ht[2]+';font-weight:700">'+ht[0]+'</span></span><span>Tap to see what you’ve mastered.</span></div>';
}
function agoText(ts){const d=(Date.now()-ts)/DAY;if(d<1)return 'today';const n=Math.round(d);return n===1?'yesterday':n+' days ago';}
$('#miniTree').onclick=()=>goTab('tree');

/* ================= TREE TAB ================= */
function renderTree(){
  const t=store.tree,si=stageOf(t.g),nx=STAGES[si+1],ht=healthText(t),played=Object.keys(store.th).filter(id=>TH[id]&&!TH[id].basic&&store.th[id].n);
  const mastered=played.filter(id=>tier(store.th[id])==='mastered').length;
  let s='<div class="treebox" id="bigTree">'+treeSVG(t,{dots:true})+'<div class="tstage"><div><b>'+STAGES[si][1]+'</b><span>'+plural(leafCount(t),'leaf','leaves')+'</span></div><div style="text-align:right"><span>'+(played.length?plural(played.length,'topic')+' on the tree':'Answer questions to grow')+'</span></div></div></div>';
  s+='<div class="legend"><span><i style="background:#E8940C"></i>Learning</span><span><i style="background:#40C057"></i>Good</span><span><i style="background:#FFD43B;box-shadow:0 0 0 3px rgba(255,212,59,.4)"></i>Mastered</span><span><i style="border:2px dashed var(--ink3)"></i>Review due</span></div>';
  s+='<div class="stat" style="margin-top:12px"><div class="k">'+(nx?'Growth to '+nx[1]:'Fully grown')+'</div><div class="nextbar"><i data-w="'+(nx?((t.g-STAGES[si][0])/(nx[0]-STAGES[si][0])*100):100)+'"></i></div><div class="k" style="margin-top:6px;font-size:12px">'+(nx?Math.ceil(nx[0]-t.g)+' growth to go · each right answer adds 0.3 to 1.5; full growth only when most of a session is right':'An ancient tree. Keep it healthy.')+'</div></div>';
  s+='<div class="health"><span class="hi" style="background:color-mix(in srgb,'+ht[2]+' 16%,transparent);color:'+ht[2]+'"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z"/></svg></span><span><b style="display:block;font-size:16px">'+ht[0]+'</b>'+ht[1]+'</span></div>';
  s+='<div class="trio3"><div class="stat"><div class="k">Growth</div><div class="v">'+Math.round(t.g)+'</div></div><div class="stat"><div class="k">Topics</div><div class="v">'+played.length+'</div></div><div class="stat"><div class="k">Mastered</div><div class="v">'+mastered+'</div></div></div>';
  // branches: each subject grows from a small branch (first topic) to a big one (all levels open)
  s+='<div class="sect">Your branches</div><div class="branches">';
  SUBJECTS.forEach(sub=>{const all=THEMES.filter(T=>T.sub===sub&&!T.basic);if(!all.length)return;const open=all.filter(themeOpen),pl=all.filter(T=>store.th[T.id]&&store.th[T.id].n),m=pl.length?pl.reduce((a,T)=>a+mastery(store.th[T.id]),0)/all.length:0;
    s+='<div class="brow"><span class="bn" style="color:'+SUBJ[sub]+'">'+esc(sub)+'</span><span class="bt">'+all.map(T=>'<i class="'+(store.th[T.id]&&store.th[T.id].n?'p':themeOpen(T)?'o':'')+'" style="--c:'+SUBJ[sub]+'"></i>').join('')+'</span><span class="bm">'+(pl.length?Math.round(m*100)+'%':open.length?'ready':'locked')+'</span></div>';});
  s+='</div><p class="insight" style="margin:8px 4px 0">Filled marks are topics you have practised, rings are open to you, faint ones open as you grow. New topics are added to the library over time.</p>';
  s+='<div class="sect">Topics on your tree</div>';
  if(!played.length)s+='<div class="card"><p class="empty" style="padding:8px">Each topic you practise becomes a dot on a branch. Tap a dot to see how well you know it.</p></div>';
  else{s+='<div class="list">';played.sort((a,b)=>mastery(store.th[b])-mastery(store.th[a])).forEach(id=>{const st=store.th[id],tt=tier(st);
    s+='<button class="row" data-th="'+id+'"><span class="ri" style="background:color-mix(in srgb,'+SUBJ[TH[id].sub]+' 15%,transparent);color:'+SUBJ[TH[id].sub]+'">'+Math.round(mastery(st)*100)+'</span><span class="rt"><b>'+esc(TH[id].title)+'</b><span style="color:'+TIER[tt][1]+';font-weight:600">'+TIER[tt][0]+(isDue(st,id)?' · review due':' · review '+nextReview(st,id))+'</span></span><span class="chev">›</span></button>';});s+='</div>';}
  $('#treeBody').innerHTML=s;
  $('#treeBody').querySelectorAll('.row[data-th]').forEach(e=>e.addEventListener('click',()=>themeDlg(e.dataset.th)));
  requestAnimationFrame(()=>requestAnimationFrame(()=>$('#treeBody').querySelectorAll('.nextbar i').forEach(i=>i.style.width=i.dataset.w+'%')));
}
/* per-fact memory bar for a topic: strong (stable ≥ 3 weeks) · holding · due · not met yet */
function memBar(id){const M=themeMem(id);if(!M.met)return '';const hold=M.met-M.strong-M.due,un=M.kcs-M.met,W=n=>(n/M.kcs*100).toFixed(1)+'%';
  return '<div class="membar"><i class="ms" style="width:'+W(M.strong)+'"></i><i class="mh" style="width:'+W(Math.max(0,hold))+'"></i><i class="md" style="width:'+W(M.due)+'"></i></div>'+
   '<p class="memk"><span><i class="ms"></i>'+M.strong+' strong</span><span><i class="mh"></i>'+Math.max(0,hold)+' holding</span><span><i class="md"></i>'+M.due+' fading</span>'+(un?'<span><i></i>'+un+' not met</span>':'')+'</p>';}
function themeDlg(id){const T=TH[id],st=thState(id),t=tier(st);
  $('#tdlgBody').innerHTML='<div style="font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:'+SUBJ[T.sub]+'"><span class="pdot" style="background:'+SUBJ[T.sub]+'"></span>'+esc(T.sub)+'</div><h3 class="serif" style="font-size:22px;margin:8px 0 2px">'+esc(T.title)+'</h3>'+
    '<div class="pm" style="color:'+TIER[t][1]+'">'+(st.n?Math.round(mastery(st)*100)+'%':'New')+'</div><p style="margin:0 0 6px"><b>'+TIER[t][0]+'</b></p><p>'+(st.n?st.c+' of '+st.n+' answers right · review '+nextReview(st,id):'Not practised yet.')+'</p>'+memBar(id)+
    '<button class="btn" id="tdGo">Practise now</button><button class="btn ghost" id="tdClose" style="margin-top:8px">Close</button>';
  const tsc=heroFor(id);if(tsc){$('#tdlgBody').insertAdjacentHTML('afterbegin',heroHTML(tsc));heroMount($('#tdlgBody'));}
  $('#tdlg').classList.add('show');
  $('#tdGo').onclick=()=>{$('#tdlg').classList.remove('show');startQuiz({theme:id});};
  $('#tdClose').onclick=()=>$('#tdlg').classList.remove('show');}
$('#tdlg').addEventListener('click',e=>{if(e.target.id==='tdlg')$('#tdlg').classList.remove('show');});
$('#treeBody').addEventListener('click',e=>{const d=e.target.closest('.tdot');if(d)themeDlg(d.dataset.th);});
$('#streakPill').addEventListener('click',()=>streakDlg());
