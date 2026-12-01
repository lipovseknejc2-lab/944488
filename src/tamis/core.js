/* ============ TAMIS · CORE ============ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const REDUCE=matchMedia('(prefers-reduced-motion: reduce)');
const LS={m:{},get(k){try{return localStorage.getItem(k)}catch(e){return this.m[k]||null}},set(k,v){try{localStorage.setItem(k,v);return true}catch(e){this.m[k]=v;return false}},del(k){try{localStorage.removeItem(k)}catch(e){}delete this.m[k]}};
const KEY='tamis-v1';
const DEF=()=>({v:1,me:null,theme:'auto',skin:'mint',sound:true,awake:true,flip:false,home:[{id:'hello',s:2},{id:'trackers',s:2},{id:'today',s:2},{id:'timers',s:1},{id:'learn',s:1},{id:'shortcuts',s:2},{id:'community',s:2}],
 pins:['tool:timer','tool:salt','rec:sauerkraut'.replace('sauerkraut','kraut'),'tech:julienne'],saved:[],mine:[],cooked:[],lessons:{},practiced:{},trackers:[],timers:[],shop:[],posts:[],liked:{},bookmarks:{},comments:{},ws:{},follows:{},chats:[],ratings:{},patches:{},ranks:{},play:null,shared:0});
let S=DEF();
try{const raw=LS.get(KEY);if(raw){const d=JSON.parse(raw);if(d&&typeof d==='object')S={...DEF(),...d}}}catch(e){try{const b=LS.get(KEY+'-backup');if(b)S={...DEF(),...JSON.parse(b)}}catch(_){}}
let _sv=0,_warned=false,_dirty=false;
function saveNow(){clearTimeout(_sv);_sv=0;if(!_dirty)return;_dirty=false;const j=JSON.stringify(S),prev=LS.get(KEY);if(prev)LS.set(KEY+'-backup',prev);if(!LS.set(KEY,j)&&!_warned){_warned=true;toast('This browser is not keeping data. Export a backup in You.')}}
function save(){_dirty=true;if(!_sv)_sv=setTimeout(saveNow,200)}
addEventListener('pagehide',saveNow);
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* photos and files live in IndexedDB, with a memory fallback */
const IDB={mem:{},db:null,open(){return this.db||(this.db=new Promise(res=>{try{const r=indexedDB.open('tamis',1);r.onupgradeneeded=()=>r.result.createObjectStore('blobs');r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}}))},
 async tx(mode,fn){const db=await this.open();if(!db)return null;return new Promise(res=>{try{const t=db.transaction('blobs',mode),r=fn(t.objectStore('blobs'));t.oncomplete=()=>res(r&&r.result);t.onerror=()=>res(null)}catch(e){res(null)}})},
 async set(k,v){this.mem[k]=v;await this.tx('readwrite',s=>s.put(v,k))},async get(k){if(this.mem[k])return this.mem[k];const v=await this.tx('readonly',s=>s.get(k));if(v)this.mem[k]=v;return v||null},
 async del(k){delete this.mem[k];await this.tx('readwrite',s=>s.delete(k))},async clear(){this.mem={};await this.tx('readwrite',s=>s.clear())},async keys(){const k=await this.tx('readonly',s=>s.getAllKeys());return[...new Set([...(k||[]),...Object.keys(this.mem)])]}};
/* ---- update what is on screen in place: nothing blinks, scroll and typing stay, only new things move in ---- */
const keyOf=n=>n.nodeType!==1?null:n.id||n.getAttribute('data-key')||n.getAttribute('data-wg')||(n.hasAttribute('data-a')?`a:${n.getAttribute('data-a')}:${n.getAttribute('data-x')}:${n.getAttribute('data-y')}`:null)||(n.hasAttribute('data-f')?'f:'+n.getAttribute('data-f'):null)||(n.hasAttribute('data-i')||n.hasAttribute('data-s')?`d:${n.getAttribute('data-i')}:${n.getAttribute('data-s')}:${n.getAttribute('data-k')}`:null);
function morph(a,b){if(a.nodeType!==1){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return}
 const tag=a.tagName,oldVal=a.getAttribute('value'),oldText=tag==='TEXTAREA'?a.defaultValue:null,live=a.hasAttribute('data-scene')||a.hasAttribute('data-cook'),was=live?a.getAttribute('data-scene')+a.getAttribute('data-cook')+a.getAttribute('data-o'):'',blob=a.getAttribute('data-blob');
 for(const{name}of[...a.attributes])if(!b.hasAttribute(name)&&!(name==='open'&&tag==='DETAILS')&&!((name==='src'||name==='href')&&a.hasAttribute('data-blob')&&b.hasAttribute('data-blob')))a.removeAttribute(name);
 for(const{name,value}of[...b.attributes])if(a.getAttribute(name)!==value)a.setAttribute(name,value);
 if(blob&&b.getAttribute('data-blob')!==blob){a.removeAttribute('src')}
 if(tag==='INPUT'&&a.type!=='file'&&b.getAttribute('value')!==oldVal)a.value=b.getAttribute('value')||'';
 if(tag==='TEXTAREA'){if(b.defaultValue!==oldText){a.defaultValue=b.defaultValue;a.value=b.defaultValue}return}
 if(live){if(was!==b.getAttribute('data-scene')+b.getAttribute('data-cook')+b.getAttribute('data-o')){a.replaceChildren(...b.childNodes);a._o=null}return}
 morphKids(a,b);if(tag==='SELECT'&&b.value!==a.value)a.value=b.value}
function morphKids(a,b){const keyed=new Map,used=new Set;for(const o of a.childNodes){const k=keyOf(o);if(k&&!keyed.has(k))keyed.set(k,o)}
 let ref=a.firstChild;
 for(const n of[...b.childNodes]){while(ref&&used.has(ref))ref=ref.nextSibling;const k=keyOf(n);let m=k?keyed.get(k):null;
  if(m&&(used.has(m)||m.nodeName!==n.nodeName))m=null;
  if(!m&&!k&&ref&&!keyOf(ref)&&ref.nodeName===n.nodeName)m=ref;
  if(m){used.add(m);if(m===ref)ref=ref.nextSibling;else a.insertBefore(m,ref);morph(m,n)}
  else{a.insertBefore(n,ref);used.add(n);if(n.nodeType===1&&n.namespaceURI==='http://www.w3.org/1999/xhtml'&&!REDUCE.matches){n.classList.add('fresh');setTimeout(()=>n.classList.remove('fresh'),460)}}}
 for(const o of[...a.childNodes])if(!used.has(o))o.remove()}
function repaint(el,html){const t=el.cloneNode(false);t.innerHTML=html;morphKids(el,t)}
function hydrate(root=document){$$('[data-blob]',root).forEach(async el=>{const v=await IDB.get(el.dataset.blob);if(!v){el.alt='Photo not on this phone';return}if(el.tagName==='IMG'||el.tagName==='VIDEO'){if(el.getAttribute('src')!==v){el.src=v;if(el.tagName==='VIDEO'){el.muted=true;el.play().catch(()=>{})}}}else el.href=v})}

/* ---- time and numbers ---- */
const NOW=()=>Date.now(),DAY=864e5;
const hm=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const when=t=>{const k=dayKey(t);if(k===dayKey(NOW()))return'today '+hm(t);if(k===dayKey(NOW()+DAY))return'tomorrow '+hm(t);if(k===dayKey(NOW()-DAY))return'yesterday '+hm(t);return new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'})+' '+hm(t)};
const ago=h=>h<1?'just now':h<24?Math.round(h)+' h ago':Math.round(h/24)+' d ago';
const clock=s=>{s=Math.max(0,Math.ceil(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
const dur=s=>s<60?s+' s':s<3600?Math.round(s/60)+' min':(Math.round(s/360)/10)+' h';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const num=(v,d=0)=>{const n=parseFloat(String(v).replace(',','.'));return Number.isFinite(n)?n:d};
function amt(v,u){if(!u){const h=Math.round(v*2)/2||.5;return String(h)}return String(v>=20?Math.round(v):v>=3?Math.round(v*2)/2:Math.round(v*10)/10)}
const ingText=(i,k=1)=>`${amt(i[0]*k,i[1])}${i[1]?' '+i[1]:''} ${i[2]}`;
const recipe=id=>RECIPES.find(r=>r.id===id)||S.mine.find(r=>r.id===id)||null;
const allRecipes=()=>[...S.mine,...RECIPES];
const topic=id=>TOPICS.find(t=>t.id===id)||TOPICS[0];
const ingHTML=(i,k=1)=>{const q=`${amt(i[0]*k,i[1])}${i[1]?' '+i[1]:''}`.trim();return`<b class="ingx">${q?`<span class="q">${escH(q)}</span> `:''}<span class="w">${escH(i[2])}</span></b>`};
const stepText=(r,st,k=1)=>keyWords(escH(st.t)).replace(/\[(\d+)\]/g,(m,i)=>r.ing[+i]?ingHTML(r.ing[+i],k):m);
/* the kitchen check: simple, honest rules that a shared recipe has to pass before it can be pinned */
function kitchenCheck(r){const bad=[],text=(r.title+' '+r.ing.map(i=>i[2]).join(' ')+' '+r.steps.map(s=>s.t).join(' ')).toLowerCase(),ing=r.ing.map(i=>String(i[2]).toLowerCase()).join(' '),temps=[...text.matchAll(/(\d{2,3})\s*°\s*c/g)].map(m=>+m[1]).concat(r.steps.map(s=>s.temp||0));
 if(!r.title.trim())bad.push('Give it a name.');if(r.ing.length<2)bad.push('List at least two ingredients.');if(r.steps.length<2)bad.push('Write at least two steps.');
 if(r.topic==='ferment'||/ferment/.test(text)){const salt=r.ing.filter(i=>/\bsalt\b/i.test(i[2])).reduce((a,i)=>a+i[0],0),total=r.ing.filter(i=>i[1]==='g'||i[1]==='ml').reduce((a,i)=>a+i[0],0)-salt,p=total?salt/total*100:0;if(!salt)bad.push('A ferment needs salt, weighed in grams.');else if(p<1.5||p>12)bad.push(`Salt is ${p.toFixed(1)} percent of the weight. Ferments here need 1.5 to 12 percent.`)}
 const need=/\b(chicken|turkey|duck|poultry)\b/.test(ing)?74:/\b(mince|minced|ground (beef|pork|lamb))\b/.test(ing)?71:/\b(beef|pork|lamb|veal|steak|salmon|fish|cod|trout)\b/.test(ing)&&!/\b(stock|sauce|bones)\b/.test(ing)?63:0;
 if(need&&!temps.some(t=>t>=need&&t<=100))bad.push(`Say that it must reach at least ${need} °C in the middle.`);
 if(/oil/.test(ing)&&/garlic/.test(ing)&&/room temperature|shelf|cupboard/.test(text))bad.push('Garlic in oil must be refrigerated, never kept on a shelf.');
 return bad}

/* ---- sound, vibration, keeping the screen on ---- */
let _ac=null,_acT=0;
function beep(freqs=[660,880],gap=.18){if(!S.sound)return;try{_ac=_ac||new(window.AudioContext||window.webkitAudioContext)();_ac.resume();try{navigator.audioSession&&(navigator.audioSession.type='ambient')}catch(e){}freqs.forEach((f,i)=>{const t=_ac.currentTime+.02+i*gap,o=_ac.createOscillator(),g=_ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(g).connect(_ac.destination);o.start(t);o.stop(t+.75)});clearTimeout(_acT);_acT=setTimeout(()=>_ac.suspend(),2600)}catch(e){}}
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
let _wl=null,_wv=null,_wantAwake=false;
async function awake(on){_wantAwake=on&&S.awake;
 if(!_wantAwake){try{_wl&&await _wl.release()}catch(e){}_wl=null;if(_wv){_wv.pause();_wv.remove();_wv=null}return}
 try{if(navigator.wakeLock&&!_wl){_wl=await navigator.wakeLock.request('screen');_wl.addEventListener('release',()=>{_wl=null})}}catch(e){}
 try{if(!_wv){_wv=document.createElement('video');_wv.id='awake';_wv.muted=true;_wv.loop=true;_wv.playsInline=true;_wv.setAttribute('muted','');_wv.setAttribute('playsinline','');_wv.src=AWAKE_MP4;document.body.appendChild(_wv)}_wv.play().catch(()=>{})}catch(e){}}
addEventListener('visibilitychange',()=>{if(!document.hidden){if(_wantAwake)awake(true);tick()}else saveNow()});
addEventListener('pointerdown',()=>{if(_wantAwake)awake(true)},{passive:true});

/* ---- timers keep real end times, so locking the phone loses nothing ---- */
function addTimer(name,secs,ref){const t={id:uid('t'),name:String(name).slice(0,60),total:Math.max(1,Math.round(secs)),end:NOW()+secs*1000,ref:ref||null,done:false,left:0};S.timers.push(t);save();tick();return t}
const timerLeft=t=>t.left?t.left:Math.max(0,(t.end-NOW())/1000);
function tick(){let rang=null;for(const t of S.timers)if(!t.done&&!t.left&&t.end<=NOW()){t.done=true;rang=t}
 if(rang){save();beep([784,988,1175,988,1175],.22);buzz([200,120,200,120,300]);toast(rang.name+' is done');if(!$('#play'))refresh()}
 $$('[data-timer]').forEach(el=>{const t=S.timers.find(x=>x.id===el.dataset.timer);if(t)el.textContent=t.done?'Done':clock(timerLeft(t))});
 $$('[data-until]').forEach(el=>{const s=(+el.dataset.until-NOW())/1000;el.textContent=s<=0?'now':s<3600?'in '+clock(s):s<86400?'in '+Math.floor(Math.round(s/60)/60)+' h '+Math.round(s/60)%60+' min':'in '+Math.round(s/86400)+' d'});
 pill();if(typeof playTick==='function')playTick()}
setInterval(tick,500);
function pill(){const run=S.timers.filter(t=>!t.done).sort((a,b)=>timerLeft(a)-timerLeft(b))[0],done=S.timers.find(t=>t.done),t=done||run;let el=$('#timerpill');
 document.body.classList.toggle('haspill',!!t&&!$('#play')&&!$('#onb'));
 if(!t||$('#play')||$('#onb')){el&&el.remove();return}
 if(!el){el=document.createElement('button');el.id='timerpill';el.dataset.a='timers';document.body.appendChild(el)}
 const h=ic('timer',2)+`<span>${escH(t.name.slice(0,22))}</span><b>${t.done?'Done':clock(timerLeft(t))}</b>`;if(el._h!==h){el.innerHTML=h;el._h=h}}

/* ---- toast, sheets ---- */
let _tt=0;
function toast(msg){let t=$('#toast');if(t)t.remove();t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.textContent=msg;document.body.appendChild(t);clearTimeout(_tt);_tt=setTimeout(()=>t.remove(),2600)}
let _sheet=null;
function sheet(title,html,{onClose}={}){const open=$('#sheet');
 if(open){/* already open: change what is inside, never slide away and back */
  const body=$('.sbody',open);
  if(open.getAttribute('aria-label')===title){repaint(body,html);_sheet={onClose}}
  else{const c=_sheet&&_sheet.onClose;c&&c();_sheet={onClose};open.setAttribute('aria-label',title);$('.shead h2',open).textContent=title;body.innerHTML=html;body.classList.remove('swap');void body.offsetWidth;body.classList.add('swap');open.scrollTop=0}
  hydrate(open);animScan();return}
 const sc=document.createElement('div');sc.id='scrim';sc.dataset.a='close';
 const sh=document.createElement('div');sh.id='sheet';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');sh.setAttribute('aria-label',title);
 sh.innerHTML=`<div class="grab"></div><div class="shead"><h2>${escH(title)}</h2><button class="icon-btn" data-a="close" aria-label="Close">${ic('close')}</button></div><div class="sbody">${html}</div>`;
 $('#layers').append(sc,sh);_sheet={onClose};hydrate(sh);animScan();
 /* swipe the head down to close */
 let y0=null;const hd=sh.firstElementChild.nextElementSibling;[sh.firstElementChild,hd].forEach(h=>{h.addEventListener('touchstart',e=>y0=e.touches[0].clientY,{passive:true});h.addEventListener('touchend',e=>{if(y0!=null&&e.changedTouches[0].clientY-y0>60)closeSheet();y0=null},{passive:true})})}
function closeSheet(now){const sh=$('#sheet'),sc=$('#scrim');if(!sh)return;const c=_sheet&&_sheet.onClose;_sheet=null;sh.id='';sc.id='';sc.remove();if(now===true||REDUCE.matches)sh.remove();else{sh.id='';sh.className='';sh.style.cssText='display:none';sh.remove()}if(c)c()}
const sheetBody=()=>$('#sheet .sbody');
function confirmSheet(title,text,yes,fn,danger=true){sheet(title,`<p class="sub">${escH(text)}</p><button class="btn ${danger?'danger':'primary'} full" id="cfy">${escH(yes)}</button><button class="btn full" data-a="close">Keep as it is</button>`);$('#cfy').onclick=()=>{closeSheet();fn()}}

/* ---- router ---- */
const VIEWS={},ACT={},TABS=[['today','Today','today'],['learn','Learn','learn'],['cook','Cook','cook'],['track','Track','track'],['social','Social','social']];
let route={name:'today',arg:null},stack=[];
function go(name,arg=null,{replace=false,tab=false}={}){if(!VIEWS[name])return;closeSheet(true);if(tab)stack=[];else if(!replace&&(route.name!==name||route.arg!==arg))stack.push({...route,y:scrollY});route={name,arg};render(true);scrollTo(0,0)}
function back(){closeSheet(true);const p=stack.pop();route=p?{name:p.name,arg:p.arg}:{name:'today',arg:null};render(true);scrollTo(0,p?p.y:0)}
function render(entering){const v=VIEWS[route.name]||VIEWS.today,el=$('#view');
 const box=document.createElement('div');box.innerHTML=`<div class="page ${entering?'enter':'still'}">${v.html(route.arg)}</div>`;
 const next=box.firstElementChild;[...next.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,9)));$$('.grid2,.grid3,.wgrid,.list,.stag',next).forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,12))));
 if(!entering&&el.firstElementChild)morph(el.firstElementChild,next);else el.replaceChildren(next);
 const pg=el.firstElementChild;
 hydrate(el);v.after&&v.after(route.arg);navSync(v.tab||route.name);animScan();countUp(pg,entering)}
function refresh(){if(!S.me)return;const y=scrollY;const f=document.activeElement,fid=f&&f.id;render(false);scrollTo(0,y);if(fid){const e=document.getElementById(fid);e&&e.focus()}}
function countUp(root,entering){if(!entering||REDUCE.matches)return;$$('[data-n]',root).forEach(el=>{const to=+el.dataset.n,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/650);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
const backBtn=()=>`<button class="icon-btn" data-a="back" aria-label="Back">${ic('back')}</button>`;
const head=(eyebrow,title,right='')=>`<div class="ph">${stack.length?backBtn():''}<div class="grow"><div class="eyebrow">${escH(eyebrow)}</div><h1>${escH(title)}</h1></div>${right}</div>`;
const handTitle=(word,left,right)=>`<header class="th">${left||`<button class="thav" data-a="go" data-x="you" aria-label="Your profile">${avatar(S.me,36)}</button>`}<h1 class="ttl">${escH(word)}<svg class="uline" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true"><path d="M3 6C30 3 60 8 90 4C100 3 110 4 117 5" fill="none" stroke="var(--blue)" stroke-width="2.4" stroke-linecap="round"/></svg></h1>${right||'<span></span>'}</header>`;
const empty=(pose,title,text,btn='')=>`<div class="card tile empty stitched"><div class="art">${cookSVG(pose,.6,{vb:'-24 -116 66 120'})}</div><h2>${escH(title)}</h2><p>${escH(text)}</p>${btn}</div>`;
const tog=(on,label,a,x='')=>`<button class="tog ${on?'on':''}" role="switch" aria-checked="${on}" data-a="${a}" data-x="${x}"><span>${escH(label)}</span><i></i></button>`;
const li=(o)=>`<button class="li" data-a="${o.a}" data-x="${escH(o.x||'')}" ${o.y!=null?`data-y="${escH(o.y)}"`:''}>${o.lead!=null?o.lead:o.icon?`<span class="lead ${o.c||''}">${ic(o.icon)}</span>`:''}<span class="grow"><span class="t" style="display:block">${escH(o.t)}</span>${o.s?`<span class="s" style="display:block">${escH(o.s)}</span>`:''}</span>${o.r!=null?o.r:ic('chevr')}</button>`;

/* one click handler for everything */
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const f=ACT[el.dataset.a];if(!f)return;e.preventDefault();f(el.dataset.x,el.dataset.y,el,e)});
ACT.close=()=>closeSheet();
/* a change of colours cross-fades */
const smooth=fn=>document.startViewTransition&&!REDUCE.matches?document.startViewTransition(fn):fn();ACT.back=()=>back();ACT.go=(n,a)=>go(n,a||null);ACT.tab=n=>{if(route.name===n&&!stack.length){scrollTo({top:0,behavior:'smooth'});return}go(n,null,{tab:true})};
addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#sheet'))closeSheet();else if($('#play'))ACT.pclose()}});

/* ---- tab bar (built once) and the side rail ---- */
function navBuild(){const n=$('#tabs');if(!n.childElementCount)n.innerHTML=`<div class="brand">${mark(34,{flat:true})}Tamis</div><i id="tabhi"></i>`+TABS.map(([id,l,i])=>`<button data-a="tab" data-x="${id}" data-tab="${id}">${ic(i)}<span>${l}</span></button>`).join('');
 n.hidden=false;const r=$('#rail');r.hidden=false;if(!r.childElementCount)r.innerHTML=`<button class="handle" data-a="rail" aria-label="Quick actions. Hold to move to the other side." aria-expanded="false"><span></span></button><div class="panel"><button data-a="newtimer">${ic('timer')}Timer</button><button data-a="tool" data-x="convert">${ic('scale')}Convert</button><button data-a="tool" data-x="salt">${ic('jar')}Salt</button><button data-a="compose">${ic('edit')}Post</button><button data-a="tool" data-x="temps">${ic('temp')}Temps</button></div>`}
function navSync(tab){$$('#tabs button[data-tab]').forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle('on',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
 const i=TABS.findIndex(t=>t[0]===tab),h=$('#tabhi');if(h){h.style.opacity=i<0?0:1;if(i>=0){h.style.translate=`${i*100}% 0`;const b=$(`#tabs [data-tab="${tab}"]`);b&&$('#tabs').style.setProperty('--hitop',b.offsetTop+'px')}}
 railPlace();railSet(false);$('#rail').style.display=['chat','new','compose'].includes(route.name)?'none':''}
function railSet(o){const r=$('#rail');r.classList.toggle('open',o);const h=r.querySelector('.handle');h&&h.setAttribute('aria-expanded',o)}
ACT.rail=()=>railSet(!$('#rail').classList.contains('open'));
document.addEventListener('click',e=>{if($('#rail').classList.contains('open')&&!e.target.closest('#rail .handle,#railgrab'))railSet(false)},true);

/* ---- theme ---- */
const darkMQ=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){const d=S.theme==='dark'||(S.theme==='auto'&&darkMQ.matches),r=document.documentElement;r.dataset.theme=d?'dark':'light';r.dataset.skin=S.skin;const m=$('meta[name=theme-color]');m&&m.setAttribute('content',getComputedStyle(r).getPropertyValue('--bg').trim())}
darkMQ.addEventListener('change',applyTheme);

/* ---- one animation loop for every scene and cook on screen ---- */
let _anim=[],_raf=0,_last=0;
function animScan(){_anim=$$('[data-scene],[data-cook]');if(_anim.length&&!_raf&&!REDUCE.matches)_raf=requestAnimationFrame(animFrame)}
function animFrame(ms){_raf=0;if(ms-_last>32){_last=ms;const t=ms/1000,H=innerHeight;let alive=0;for(const el of _anim){if(!el.isConnected)continue;alive++;const r=el.getBoundingClientRect();if(r.bottom<-40||r.top>H+40||document.hidden)continue;
   if(el.dataset.scene){el.firstElementChild.innerHTML=SCENES[el.dataset.scene](t,el._o||(el._o=JSON.parse(el.dataset.o||'{}')))}
   else el.firstElementChild.innerHTML=cookSVG(el.dataset.cook,t,{inner:true})}if(!alive){_anim=[];return}}
 if(_anim.length)_raf=requestAnimationFrame(animFrame)}
const scene=(name,o={})=>`<div data-scene="${name}" data-o="${escH(JSON.stringify(o))}">${sceneSVG(name,1.3,o)}</div>`;
const cook=(pose,vb='-24 -116 80 120')=>`<div data-cook="${pose}" style="width:100%;height:100%">${cookSVG(pose,.6,{vb})}</div>`;

/* ---- patches ---- */
/* ranks are counted from what you have really done; once sewn on, a rank never comes off */
const cookedIn=f=>S.cooked.filter(c=>{const r=recipe(c.r);return r&&f(r)}).length;
const HOT=r=>r.topic==='heat'||/steak|chicken|salmon|braise|beef|fish|pork|goulash|schnitzel/.test(r.id);
const COUNT={first:()=>S.cooked.length,knife:()=>CUTS.filter(c=>S.practiced[c.id]).length,starter:()=>S.trackers.filter(t=>t.tpl.startsWith('starter')).reduce((n,t)=>n+t.log.filter(l=>l.stage!=null||l.weighed).length,0),
 ferment:()=>S.trackers.filter(t=>(t.lacto||t.tpl==='lacto'||t.tpl==='hotsauce'||t.tpl==='lemons')&&t.log.length).length,bread:()=>cookedIn(r=>r.topic==='bread'),sauce:()=>cookedIn(r=>r.topic==='sauce'),heat:()=>cookedIn(HOT),share:()=>S.posts.filter(p=>p.by==='me').length,cheese:()=>cookedIn(r=>r.topic==='dairy'),scholar:()=>Object.keys(S.lessons).length,roll:()=>cookedIn(r=>r.topic==='rolls'||/roulade|roll|potica|struklji/.test(r.id)),table:()=>cookedIn(r=>!!r.country)};
const rankOf=id=>(S.ranks&&S.ranks[id])||(S.patches[id]?1:0);
function award(id){const p=PATCHES.find(x=>x[0]===id);if(!p)return;const count=COUNT[id](),now=Math.max(S.patches[id]?1:0,p[3].filter(n=>count>=n).length),had=rankOf(id);if(now<=had&&S.patches[id])return;if(!now)return;
 S.ranks={...S.ranks,[id]:now};if(!S.patches[id])S.patches[id]=NOW();save();beep([523,659,784,1047],.13);
 /* never cover something you are filling in: wait for a quiet screen */
 const show=()=>{if(!S.me)return;if($('#sheet')||$('#play')){setTimeout(show,800);return}sheet(now>1?'Patch rank '+RANKN[now]:'New patch',`<div class="center"><div class="stag sewn" style="display:grid;place-items:center;padding:8px">${patch(id,170,true,now)}</div><h2 class="serif" style="font-size:28px">${escH(p[1])}${now>1?' '+RANKN[now]:''}</h2><p class="sub">${count} ${escH(p[4])}. ${now<3?`Rank ${RANKN[now+1]} at ${p[3][now]}.`:'Top rank, in gold thread.'}</p><button class="btn primary full" data-a="close">Sew it on</button></div>`)};
 setTimeout(show,900)}

/* ============ WIDGETS: the way Tamis carries information ============ */
const WK={recipe:['Recipe','cook','c-accent'],tech:['Technique','knife','c-green'],salt:['Salt calculator','jar','c-green'],baker:['Baker’s maths','scale','c-yellow'],timer:['Timer','timer','c-blue'],temps:['Safe temperatures','temp','c-red'],poll:['Poll','poll','c-violet'],check:['Checklist','list','c-blue'],starter:['Tracker','jar','c-yellow'],convert:['Converter','scale','c-blue'],ph:['pH check','info','c-violet'],plate:['Plating guide','plate','c-violet'],file:['File','file','c-blue'],servings:['Ingredients','list','c-accent']};
const WREG={};
function widget(w,key){const k=WK[w.k];if(!k)return'';WREG[key]=w;const st=S.ws[key]||{};
 return`<div class="wg ${k[2]}" data-wg="${escH(key)}"><span class="mk">${mark(20,{flat:true,domeC:'currentColor',threadC:'currentColor'})}</span><div class="lab">${ic(k[1])}<span>${k[0]}</span></div>${WB[w.k](w,st,key)}</div>`}
function wstate(key,patchObj){S.ws[key]={...(S.ws[key]||{}),...patchObj};save();redrawW(key)}
function redrawW(key){const w=WREG[key];if(!w)return;$$('[data-wg]').filter(e=>e.dataset.wg===key).forEach(el=>{const t=document.createElement('div');t.innerHTML=widget(w,key);morph(el,t.firstElementChild)})}
const wbtn=(label,a,key,y='',cls='')=>`<button class="btn sm ${cls}" data-a="${a}" data-x="${escH(key)}" data-y="${escH(y)}">${label}</button>`;
const stepper=(key,field,val,step,label)=>`<div class="stepper" role="group" aria-label="${field}"><button data-a="wstep" data-x="${escH(key)}" data-y="${field}:${-step}" aria-label="Less">${ic('minus')}</button><b>${label}</b><button data-a="wstep" data-x="${escH(key)}" data-y="${field}:${step}" aria-label="More">${ic('plus')}</button></div>`;
const WB={
 recipe(w,st,key){const r=recipe(w.id);if(!r)return'<h3>Recipe not found</h3>';return`<h3>${escH(r.title)}</h3><div class="sub">${escH(r.total)} · ${r.steps.length} steps · by ${escH(r.by)}</div><div class="row mt wrap"><button class="btn sm primary" data-a="play" data-x="${escH(r.id)}">${ic('play')}Cook</button><button class="btn sm" data-a="go" data-x="recipe" data-y="${escH(r.id)}">Open</button></div>`},
 tech(w){const t=TECHS.find(x=>x.id===w.id);if(!t)return'<h3>Technique not found</h3>';return`<h3>${escH(t.n)}</h3><div class="sub">${t.cut?cutSize(t.cut):escH(t.d)}</div><div class="mt"><button class="btn sm" data-a="go" data-x="tech" data-y="${t.id}">Practise</button></div>`},
 salt(w,st,key){const g=st.g??w.g??1000,p=st.p??w.pct??2.2,salt=Math.round(g*p)/100;return`<div class="big mt2">${salt.toFixed(1)}<small>g salt</small></div><div class="sub">for ${g} g of vegetables at ${p.toFixed(1)} percent</div><div class="row mt wrap">${stepper(key,'g',g,100,g+' g')}${stepper(key,'p',p,.1,p.toFixed(1)+'%')}</div>`},
 baker(w,st,key){const f=st.f??w.f??500,h=st.h??w.h??70;return`<div class="big mt2">${Math.round(f*h/100)}<small>g water</small></div><table class="temps"><tr><td>Flour 100%</td><td>${f} g</td></tr><tr><td>Water ${h}%</td><td>${Math.round(f*h/100)} g</td></tr><tr><td>Starter 20%</td><td>${Math.round(f*.2)} g</td></tr><tr><td>Salt 2%</td><td>${Math.round(f*.02)} g</td></tr></table><div class="row mt wrap">${stepper(key,'f',f,50,f+' g')}${stepper(key,'h',h,1,h+'%')}</div>`},
 timer(w,st,key){const t=st.tid&&S.timers.find(x=>x.id===st.tid);return`<h3>${escH(w.n)}</h3><div class="big">${t?`<span data-timer="${t.id}">${t.done?'Done':clock(timerLeft(t))}</span>`:clock(w.s)}</div><div class="mt">${t?wbtn(ic('close')+'Stop','wstop',key):wbtn(ic('play')+'Start','wstart',key,'','primary')}</div>`},
 temps(){return`<table class="temps"><tr><td>Poultry</td><td>74 °C</td></tr><tr><td>Minced beef, pork, lamb</td><td>71 °C</td></tr><tr><td>Whole cuts, then rest 3 min</td><td>63 °C</td></tr><tr><td>Fish</td><td>63 °C</td></tr><tr><td>Reheating leftovers</td><td>74 °C</td></tr></table><div class="sub sm mt">Source: US food safety agencies.</div>`},
 poll(w,st,key){const total=st.v!=null?1:0;return`<h3>${escH(w.q)}</h3>${w.opts.map((o,i)=>`<button class="opt" data-a="wvote" data-x="${escH(key)}" data-y="${i}" aria-pressed="${st.v===i}"><i style="width:${st.v===i?100:0}%"></i><span>${escH(o)}</span>${st.v===i?`<span>${ic('check',2.4)}</span>`:''}</button>`).join('')}<div class="sub sm mt2">${total?'Your vote':'Tap to vote'}</div>`},
 check(w,st,key){const d=st.d||[];return`<h3>${escH(w.t)}</h3>${w.items.map((it,i)=>`<button class="ing ${d.includes(i)?'on':''}" data-a="wcheck" data-x="${escH(key)}" data-y="${i}" aria-pressed="${d.includes(i)}"><span class="check">${ic('check')}</span><span class="n grow">${escH(it)}</span></button>`).join('')}<div class="pbar mt" style="--c:var(--green)"><i style="width:${d.length/w.items.length*100}%;animation:none"></i></div>`},
 starter(w){return`<h3>${escH(w.n)}</h3><div class="big">Day ${w.day}</div><div class="sub">${escH(w.stage)}${w.rise?` · rose ${w.rise}%`:''}</div>`},
 convert(w,st,key){const c=st.c??w.c??180;return`<div class="big mt2">${Math.round(c*9/5+32)}<small>°F</small></div><div class="sub">${c} °C · gas mark ${c<135?'½–1':c<150?'1–2':c<165?'2–3':c<180?'3–4':c<195?'4–5':c<205?'5–6':c<218?'6':c<230?'7':'8–9'}</div><div class="mt">${stepper(key,'c',c,5,c+' °C')}</div>`},
 ph(w,st,key){const p=st.p??4.0,ok=p<=4.6;return`<div class="big mt2">${p.toFixed(1)}<small>pH</small></div><div class="pill ${ok?'c-green':'c-red'}">${ic(ok?'check':'warn')}${ok?'At or below 4.6':'Above 4.6: not safe to keep'}</div><div class="mt">${stepper(key,'p',p,.1,p.toFixed(1))}</div>`},
 plate(){return`<div class="mt2">${scene('plate')}</div><div class="sub sm">Sauce first, main off centre, something fresh, wipe the rim.</div>`},
 file(w){return`<h3 style="overflow-wrap:anywhere">${escH(w.name)}</h3><div class="sub">${Math.max(1,Math.round(w.size/1024))} KB</div><div class="mt"><a class="btn sm" data-blob="${escH(w.blob)}" download="${escH(w.name)}">${ic('download')}Save file</a></div>`},
 servings(w,st,key){const r=recipe(w.id);if(!r)return'';const n=st.n??r.serves;return`<h3>${escH(r.title)}</h3>${stepper(key,'n',n,1,n+' '+escH(r.unit))}<table class="temps">${r.ing.map(i=>`<tr><td>${escH(i[2])}</td><td>${amt(i[0]*n/r.serves,i[1])} ${escH(i[1])}</td></tr>`).join('')}</table>`}};
ACT.wstep=(key,y)=>{const[f,d]=y.split(':'),w=WREG[key],st=S.ws[key]||{},step=+d,lim={g:[100,10000],p:w.k==='ph'?[2,7]:[1.5,10],f:[100,3000],h:[50,100],c:[40,300],n:[1,40]}[f];
 const base=st[f]??{g:w.g??1000,p:w.k==='ph'?4:w.pct??2.2,f:w.f??500,h:w.h??70,c:w.c??180,n:(recipe(w.id)||{}).serves||1}[f];wstate(key,{[f]:Math.round(clamp(base+step,...lim)*10)/10})};
ACT.wvote=(key,i)=>wstate(key,{v:+i});
ACT.wcheck=(key,i)=>{const d=new Set((S.ws[key]||{}).d||[]);d.has(+i)?d.delete(+i):d.add(+i);wstate(key,{d:[...d]})};
ACT.wstart=key=>{const w=WREG[key];const t=addTimer(w.n,w.s);wstate(key,{tid:t.id})};
ACT.wstop=key=>{S.timers=S.timers.filter(t=>t.id!==(S.ws[key]||{}).tid);wstate(key,{tid:null});pill()};

/* ---- carrying things to other phones: a link holds the whole card ---- */
const b64u=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64u=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
const linkFor=o=>location.href.split('#')[0]+'#s='+b64u(JSON.stringify(o));
async function shareOut(title,text,url){try{if(navigator.share){await navigator.share({title,text,url});return}}catch(e){if(e&&e.name==='AbortError')return}copyText(url||text,url?'Link copied':'Copied')}
function copyText(t,msg='Copied'){const done=()=>toast(msg);if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,()=>manualCopy(t));else manualCopy(t)}
function manualCopy(t){sheet('Copy this',`<textarea class="in mono" readonly rows="6">${escH(t)}</textarea>`);const a=$('#sheet textarea');a.select()}
/* anything arriving from outside is rebuilt field by field */
function cleanRecipe(r,keep){const media=m=>{const k=m&&keep&&keep(String(m.key));return k?{media:{key:k,kind:m.kind==='video'?'video':'photo',start:clamp(num(m.start),0,3600)}}:{}};const s=(v,n)=>String(v??'').slice(0,n);if(!r||!Array.isArray(r.ing)||!Array.isArray(r.steps))return null;
 return{id:'u'+uid(''),rk:String(r.rk||'').replace(/[^\w-]/g,'').slice(0,40)||undefined,title:s(r.title,80),topic:TOPICS.some(t=>t.id===r.topic)?r.topic:'world',level:clamp(Math.round(num(r.level,1)),1,3),active:clamp(num(r.active,30),0,9999),total:s(r.total,30),serves:clamp(num(r.serves,2),1,100),unit:s(r.unit||'servings',20),desc:s(r.desc,200),letter:s(r.letter,1500),country:s(r.country,30),cover:r.cover&&keep&&keep(String(r.cover))||null,occ:(Array.isArray(r.occ)?r.occ:[]).filter(o=>OCCASIONS.some(x=>x[0]===o)).slice(0,12),fl:(Array.isArray(r.fl)?r.fl:[]).filter(o=>FLAVOURS.some(x=>x[0]===o)).slice(0,10),
  ing:r.ing.slice(0,40).map(i=>[clamp(num(i&&i[0]),0,1e6),['g','ml',''].includes(i&&i[1])?i[1]:'g',s(i&&i[2],80)]),
  steps:r.steps.slice(0,40).map(x=>({t:s(x&&x.t,400),s:SCENES[x&&x.s]?x.s:'stir',...(num(x&&x.m)>0?{m:clamp(num(x.m),1,172800)}:{}),...(num(x&&x.temp)>0?{temp:clamp(num(x.temp),1,320)}:{}),...media(x&&x.media)})),
  tech:[],src:[],w:[],veg:!!r.veg,safe:s(r.safe,200),by:s(r.by||'A friend',30),shared:true}}
function importLink(hash){const m=/#s=([\w-]+)/.exec(hash||'');if(!m)return false;try{const o=JSON.parse(unb64u(m[1]));if(o.t==='rating')return takeRating(o.r);if(o.t==='recipe'){const r=cleanRecipe(o.r);if(!r)return false;const bad=kitchenCheck(r);
   presentRecipe(r);return true}}catch(e){toast('That link could not be read')}return false}
addEventListener('hashchange',()=>{if(S.me&&importLink(location.hash))history.replaceState(null,'',location.pathname)});

/* ============ SPLASH: the hoop closes round the loaf and the knot drops in, in about a second ============ */
function splash(done,quick){const el=document.createElement('div');el.id='splash';if(quick)el.className='quick';el.setAttribute('role','img');el.setAttribute('aria-label','Tamis is opening');
 const size=Math.min(150,innerWidth*.4);
 el.innerHTML=`<div class="sm">${mark(size,{cls:'smark',hoopC:TH.ink,stitch:true})}<i class="ripple"></i></div>${wordmark(size*1.15,{cls:'sword'})}<div class="tag">Cook slowly. Learn by hand.</div>`;
 document.body.appendChild(el);
 let over=false;const finish=()=>{if(over)return;over=true;el.classList.add('bye');setTimeout(()=>el.remove(),380);done()};el.addEventListener('click',finish);
 setTimeout(finish,REDUCE.matches?450:quick?750:1500)}
const cutSize=c=>c.id==='chiffonade'?'ribbons about 3 mm wide':c.id==='concasse'?'about 6 mm dice, peeled and seeded':`${c.w} × ${c.h} × ${c.l} mm`;
