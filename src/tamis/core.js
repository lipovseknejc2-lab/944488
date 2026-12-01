/* ============ TAMIS · CORE ============ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const REDUCE=matchMedia('(prefers-reduced-motion: reduce)');
const LS={m:{},get(k){try{return localStorage.getItem(k)}catch(e){return this.m[k]||null}},set(k,v){try{localStorage.setItem(k,v);return true}catch(e){this.m[k]=v;return false}},del(k){try{localStorage.removeItem(k)}catch(e){}delete this.m[k]}};
const KEY='tamis-v1';
const DEF=()=>({v:1,me:null,theme:'auto',skin:'mint',sound:true,awake:true,flip:false,home:[{id:'hello',s:2},{id:'trackers',s:2},{id:'today',s:2},{id:'timers',s:1},{id:'learn',s:1},{id:'shortcuts',s:2},{id:'community',s:2}],
 pins:['tool:timer','tool:salt','rec:sauerkraut'.replace('sauerkraut','kraut'),'tech:julienne'],saved:[],mine:[],cooked:[],lessons:{},practiced:{},trackers:[],timers:[],shop:[],posts:[],liked:{},bookmarks:{},comments:{},ws:{},follows:{},chats:[],patches:{},play:null,shared:0});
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
function hydrate(root=document){$$('[data-blob]',root).forEach(async el=>{const v=await IDB.get(el.dataset.blob);if(!v){el.alt='Photo not on this phone';return}if(el.tagName==='IMG')el.src=v;else el.href=v})}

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
const stepText=(r,st,k=1)=>escH(st.t).replace(/\[(\d+)\]/g,(m,i)=>r.ing[+i]?`<b>${escH(ingText(r.ing[+i],k))}</b>`:m);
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
 $$('[data-until]').forEach(el=>{const s=(+el.dataset.until-NOW())/1000;el.textContent=s<=0?'now':s<3600?'in '+clock(s):s<86400?'in '+Math.floor(s/3600)+' h '+Math.round(s%3600/60)+' min':'in '+Math.round(s/86400)+' d'});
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
function sheet(title,html,{onClose}={}){closeSheet(true);const sc=document.createElement('div');sc.id='scrim';sc.dataset.a='close';
 const sh=document.createElement('div');sh.id='sheet';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');sh.setAttribute('aria-label',title);
 sh.innerHTML=`<div class="grab"></div><div class="shead"><h2>${escH(title)}</h2><button class="icon-btn" data-a="close" aria-label="Close">${ic('close')}</button></div><div class="sbody">${html}</div>`;
 $('#layers').append(sc,sh);_sheet={onClose};hydrate(sh);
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
 el.innerHTML=`<div class="page ${entering?'enter':'still'}">${v.html(route.arg)}</div>`;
 const pg=el.firstElementChild;[...pg.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,9)));$$('.grid2,.grid3,.wgrid,.list,.stag',pg).forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,12))));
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
ACT.close=()=>closeSheet();ACT.back=()=>back();ACT.go=(n,a)=>go(n,a||null);ACT.tab=n=>{if(route.name===n&&!stack.length){scrollTo({top:0,behavior:'smooth'});return}go(n,null,{tab:true})};
addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#sheet'))closeSheet();else if($('#play'))ACT.pclose()}});

/* ---- tab bar (built once) and the side rail ---- */
function navBuild(){const n=$('#tabs');if(!n.childElementCount)n.innerHTML=`<div class="brand">${mark(34,{flat:true})}Tamis</div><i id="tabhi"></i>`+TABS.map(([id,l,i])=>`<button data-a="tab" data-x="${id}" data-tab="${id}">${ic(i)}<span>${l}</span></button>`).join('');
 n.hidden=false;const r=$('#rail');r.hidden=false;if(!r.childElementCount)r.innerHTML=`<button class="handle" data-a="rail" aria-label="Quick actions" aria-expanded="false"><span></span></button><div class="panel"><button data-a="newtimer">${ic('timer')}Timer</button><button data-a="tool" data-x="convert">${ic('scale')}Convert</button><button data-a="tool" data-x="salt">${ic('jar')}Salt</button><button data-a="compose">${ic('edit')}Post</button><button data-a="tool" data-x="temps">${ic('temp')}Temps</button></div>`}
function navSync(tab){$$('#tabs button[data-tab]').forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle('on',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
 const i=TABS.findIndex(t=>t[0]===tab),h=$('#tabhi');if(h){h.style.opacity=i<0?0:1;if(i>=0){h.style.translate=`${i*100}% 0`;const b=$(`#tabs [data-tab="${tab}"]`);b&&$('#tabs').style.setProperty('--hitop',b.offsetTop+'px')}}
 railSet(false);$('#rail').style.display=['chat','new','compose'].includes(route.name)?'none':''}
function railSet(o){const r=$('#rail');r.classList.toggle('open',o);const h=r.querySelector('.handle');h&&h.setAttribute('aria-expanded',o)}
ACT.rail=()=>railSet(!$('#rail').classList.contains('open'));
document.addEventListener('click',e=>{if($('#rail').classList.contains('open')&&!e.target.closest('#rail .handle'))railSet(false)},true);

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
function award(id){if(S.patches[id])return;S.patches[id]=NOW();save();const p=PATCHES.find(x=>x[0]===id);if(!p)return;beep([523,659,784,1047],.13);
 /* never cover something you are filling in: wait for a quiet screen */
 const show=()=>{if(!S.me)return;if($('#sheet')||$('#play')){setTimeout(show,800);return}sheet('New patch',`<div class="center"><div class="stag" style="display:grid;place-items:center;padding:8px;animation:pop .6s var(--spring)">${patch(id,160)}</div><h2 class="serif" style="font-size:28px">${escH(p[1])}</h2><p class="sub">${escH(p[2])} Done.</p><button class="btn primary full" data-a="close">Sew it on</button></div>`)};
 setTimeout(show,900)}

/* ============ WIDGETS: the way Tamis carries information ============ */
const WK={recipe:['Recipe','cook','c-accent'],tech:['Technique','knife','c-green'],salt:['Salt calculator','jar','c-green'],baker:['Baker’s maths','scale','c-yellow'],timer:['Timer','timer','c-blue'],temps:['Safe temperatures','temp','c-red'],poll:['Poll','poll','c-violet'],check:['Checklist','list','c-blue'],starter:['Tracker','jar','c-yellow'],convert:['Converter','scale','c-blue'],ph:['pH check','info','c-violet'],plate:['Plating guide','plate','c-violet'],file:['File','file','c-blue'],servings:['Ingredients','list','c-accent']};
const WREG={};
function widget(w,key){const k=WK[w.k];if(!k)return'';WREG[key]=w;const st=S.ws[key]||{};
 return`<div class="wg ${k[2]}" data-wg="${escH(key)}"><span class="mk">${mark(20,{flat:true,domeC:'currentColor',threadC:'currentColor'})}</span><div class="lab">${ic(k[1])}<span>${k[0]}</span></div>${WB[w.k](w,st,key)}</div>`}
function wstate(key,patchObj){S.ws[key]={...(S.ws[key]||{}),...patchObj};save();redrawW(key)}
function redrawW(key){const w=WREG[key];if(!w)return;$$('[data-wg]').filter(e=>e.dataset.wg===key).forEach(el=>{const t=document.createElement('div');t.innerHTML=widget(w,key);el.replaceWith(t.firstElementChild)})}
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
function cleanRecipe(r){const s=(v,n)=>String(v??'').slice(0,n);if(!r||!Array.isArray(r.ing)||!Array.isArray(r.steps))return null;
 return{id:'u'+uid(''),title:s(r.title,80),topic:TOPICS.some(t=>t.id===r.topic)?r.topic:'world',level:clamp(Math.round(num(r.level,1)),1,3),active:clamp(num(r.active,30),0,9999),total:s(r.total,30),serves:clamp(num(r.serves,2),1,100),unit:s(r.unit||'servings',20),desc:s(r.desc,200),
  ing:r.ing.slice(0,40).map(i=>[clamp(num(i&&i[0]),0,1e6),['g','ml',''].includes(i&&i[1])?i[1]:'g',s(i&&i[2],80)]),
  steps:r.steps.slice(0,40).map(x=>({t:s(x&&x.t,400),s:SCENES[x&&x.s]?x.s:'stir',...(num(x&&x.m)>0?{m:clamp(num(x.m),1,172800)}:{}),...(num(x&&x.temp)>0?{temp:clamp(num(x.temp),1,320)}:{})})),
  tech:[],src:[],w:[],veg:!!r.veg,safe:s(r.safe,200),by:s(r.by||'A friend',30),shared:true}}
function importLink(hash){const m=/#s=([\w-]+)/.exec(hash||'');if(!m)return false;try{const o=JSON.parse(unb64u(m[1]));if(o.t==='recipe'){const r=cleanRecipe(o.r);if(!r)return false;const bad=kitchenCheck(r);
   sheet('A recipe for you',`<h2 class="serif" style="font-size:26px">${escH(r.title)}</h2><p class="sub">by ${escH(r.by)} · ${r.ing.length} ingredients · ${r.steps.length} steps</p><div class="mt">${bad.length?`<div class="pill c-yellow">${ic('warn')}Check before cooking</div><ul class="sub mt2">${bad.map(b=>`<li>${escH(b)}</li>`).join('')}</ul>`:`<div class="pill c-green">${ic('verified')}Passes kitchen check</div>`}</div><button class="btn primary full" id="imp">Add to my recipes</button>`);
   $('#imp').onclick=()=>{S.mine.unshift(r);save();closeSheet();go('recipe',r.id);toast('Added to your recipes')};return true}}catch(e){toast('That link could not be read')}return false}
addEventListener('hashchange',()=>{if(S.me&&importLink(location.hash))history.replaceState(null,'',location.pathname)});

/* ============ SPLASH: the needle sews the mark while you watch ============ */
function splash(done,quick){const el=document.createElement('div');el.id='splash';el.setAttribute('role','img');el.setAttribute('aria-label','Tamis is opening');
 const size=Math.min(230,innerWidth*.6);
 el.innerHTML=`<svg id="spm" width="${size}" height="${size}" viewBox="0 0 100 100">${mark(100,{cls:'m'}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg><svg id="spw" width="${size}" height="${size*84/224}" viewBox="${WORD.view}">${wordmark(224).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg><div class="tag">Cook slowly. Learn by hand.</div><div class="skip">Tap to skip</div>`;
 document.body.appendChild(el);
 let over=false;const finish=()=>{if(over)return;over=true;el.classList.add('bye');setTimeout(()=>el.remove(),500);done()};el.addEventListener('click',finish);
 if(REDUCE.matches){$('.tag',el).classList.add('on');setTimeout(finish,700);return}
 const NS='http://www.w3.org/2000/svg';
 /* each part is uncovered by a mask whose stroke the needle follows */
 const zig=(()=>{let d='M24 50';for(let i=0,y=44;y<=72;i++,y+=4.2)d+=i%2?`L22 ${y+3}L78 ${y}`:`L78 ${y}L22 ${y+3}`;return d})();
 const parts=(svg,list)=>list.map(([sel,d,w,time],i)=>{const els=$$(sel,svg);const id='mk'+(++_uid),m=document.createElementNS(NS,'mask');m.id=id;m.setAttribute('maskUnits','userSpaceOnUse');m.setAttribute('x','-30');m.setAttribute('y','-30');m.setAttribute('width','300');m.setAttribute('height','160');
   const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke','#fff');p.setAttribute('stroke-width',w);p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');m.appendChild(p);svg.appendChild(m);
   const g=document.createElementNS(NS,'g');g.setAttribute('mask',`url(#${id})`);if(els[0]){els[0].parentNode.insertBefore(g,els[0]);els.forEach(e=>g.appendChild(e))}
   const L=p.getTotalLength();p.style.strokeDasharray=L+' '+(L+10);p.style.strokeDashoffset=L+.5;g.style.visibility='hidden';return{svg,p,g,L,time}});
 const ms=$('#spm',el),ws=$('#spw',el);
 const seq=[...parts(ms,[['.m-hoop',M.hoop+M.screwL+M.screwR,9,520],['.m-dome',zig,7.5,820],['.m-score',M.score,6,170],['.m-table',M.table,7,260],['.m-steam',M.steam,8,430],['.fknot',`M${M.knot[0]-1} ${M.knot[1]}h2`,10,120]]),
   ...parts(ws,WORD.strokes.map((d,i)=>[`.wst:nth-of-type(${i+1})`,d,11,0]).slice(0,0))];
 const wsts=$$('.wst',ws),wk=$('.fknot',ws);
 WORD.strokes.forEach((d,i)=>{wsts[i].classList.add('w'+i);seq.push(...parts(ws,[['.w'+i,d,11,[170,70,190,300,110,200][i]]]))});
 wk.style.visibility='hidden';
 const needle=document.createElementNS(NS,'g');needle.innerHTML=`<path class="trail" fill="none" style="stroke:var(--th-coral)" stroke-width="1" stroke-linecap="round"/><g class="nd"><path d="M0 0L13 -15.4C14.4 -17.2 17.6 -16.6 17.4 -14C17.3 -12.4 15.8 -11.4 14.4 -11.8Z" style="fill:var(--card2);stroke:var(--text)" stroke-width="1" stroke-linejoin="round"/><ellipse cx="14.8" cy="-14" rx="1.5" ry=".7" transform="rotate(-48 14.8 -14)" style="fill:var(--th-coral)"/></g>`;
 const k=quick?.5:1;let i=0,t0=null,trail=[];
 const frame=ts=>{if(over)return;const s=seq[i];if(!s){needle.remove();wk.style.visibility='';wk.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.34,1.36,.64,1)'});$('.tag',el).classList.add('on');setTimeout(finish,quick?420:900);return}
  if(t0==null){t0=ts;s.g.style.visibility='';s.svg.appendChild(needle);trail=[]}
  const q=Math.min(1,(ts-t0)/(s.time*k)),e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;s.p.style.strokeDashoffset=s.L*(1-e);
  const pt=s.p.getPointAtLength(s.L*e),sc=s.svg===ws?1.7:1,bob=Math.sin(ts/38)*1.6*sc;
  $('.nd',needle).setAttribute('transform',`translate(${pt.x} ${pt.y+bob}) scale(${sc})`);
  const ex=pt.x+14.8*sc,ey=pt.y-14*sc+bob;trail.push(ex);$('.trail',needle).setAttribute('d',`M${ex} ${ey}C${ex+16*sc} ${ey-10*sc} ${ex+22*sc} ${ey+14*sc+Math.sin(ts/130)*5} ${ex+34*sc} ${ey+4*sc}`);
  $('.trail',needle).setAttribute('stroke-width',sc);
  if(q>=1){i++;t0=null}requestAnimationFrame(frame)};
 requestAnimationFrame(frame);setTimeout(finish,quick?4000:7000)}
const cutSize=c=>c.id==='chiffonade'?'ribbons about 3 mm wide':c.id==='concasse'?'about 6 mm dice, peeled and seeded':`${c.w} × ${c.h} × ${c.l} mm`;
