/* ============ DYNAMIC RECIPES: your steps with their own timer, photo or short clip, a cover and a letter ============ */
const CLIP=5,SQ=720;
const readURL=b=>new Promise((res,rej)=>{const f=new FileReader();f.onload=()=>res(f.result);f.onerror=rej;f.readAsDataURL(b)});
/* the middle of any picture, cut square (or 4:3 for a cover) and made small */
function cropImage(file,ratio=1,max=SQ){return new Promise((res,rej)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const w=img.naturalWidth,h=img.naturalHeight,sw=Math.min(w,h*ratio),sh=sw/ratio,c=document.createElement('canvas');c.width=Math.round(Math.min(max,sw));c.height=Math.round(c.width/ratio);c.getContext('2d').drawImage(img,(w-sw)/2,(h-sh)/2,sw,sh,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.82))};img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('image'))};img.src=url})}
const videoEl=src=>new Promise((res,rej)=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.onloadeddata=()=>res(v);v.onerror=()=>rej(new Error('video'));v.src=src;v.load()});
const recMime=()=>window.MediaRecorder&&['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));
/* a clip is played once into a square canvas and recorded again: cropped, silent, at most five seconds, small */
async function cutClip(file,start,onProgress){const url=URL.createObjectURL(file);try{const v=await videoEl(url),mime=recMime(),len=Math.min(CLIP,(v.duration||CLIP)-start),side=Math.min(480,Math.min(v.videoWidth,v.videoHeight)||480);
  const canvas=document.createElement('canvas');canvas.width=canvas.height=side;
  if(!mime||!canvas.captureStream)return await keepWhole(file,start);
  const x=canvas.getContext('2d'),draw=()=>{const s=Math.min(v.videoWidth,v.videoHeight);x.drawImage(v,(v.videoWidth-s)/2,(v.videoHeight-s)/2,s,s,0,0,side,side)};
  if(start>0){v.currentTime=start;await new Promise(r=>{v.onseeked=r;setTimeout(r,1500)})}
  draw();const stream=canvas.captureStream(24),rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:1100000}),parts=[];rec.ondataavailable=e=>e.data.size&&parts.push(e.data);
  const done=new Promise(r=>rec.onstop=r);await v.play();rec.start(200);const t0=performance.now();
  await new Promise(r=>{const step=()=>{draw();const t=(performance.now()-t0)/1000;onProgress&&onProgress(Math.min(1,t/len));if(t>=len||v.ended)return r();setTimeout(step,40)};step()});
  rec.stop();v.pause();stream.getTracks().forEach(t=>t.stop());await done;
  const blob=new Blob(parts,{type:mime.split(';')[0]});if(blob.size<2000)return await keepWhole(file,start);
  return{data:await readURL(blob),start:0}}finally{URL.revokeObjectURL(url)}}
/* where the phone cannot re-record, the original is kept if small, and only five seconds of it are played */
async function keepWhole(file,start){if(file.size>14e6)throw new Error('big');return{data:await readURL(file),start}}
const mediaTag=(m,cls='')=>m.kind==='video'?`<video class="media ${cls}" data-blob="${escH(m.key)}" data-start="${m.start||0}" muted loop autoplay playsinline aria-label="Short clip of this step"></video>`:`<img class="media ${cls}" data-blob="${escH(m.key)}" alt="Photo of this step">`;
document.addEventListener('timeupdate',e=>{const v=e.target;if(v.tagName!=='VIDEO'||!v.classList.contains('media'))return;const s=+v.dataset.start||0;if(v.currentTime<s-.3||v.currentTime>s+CLIP)v.currentTime=s},true);

/* the timer writes itself from the words of the step */
function timerFrom(text){const m=/(\d+(?:[.,]\d+)?)(?:\s*(?:to|-|–)\s*\d+(?:[.,]\d+)?)?\s*(seconds?|secs?|minutes?|mins?|hours?|hrs?)\b/i.exec(text||'');if(!m)return 0;const u=m[2][0].toLowerCase(),v=num(m[1])*(u==='s'?1:u==='m'?60:3600);return v>0&&v<=172800?Math.round(v):0}
const mediaKeys=r=>r?[r.cover,...(r.steps||[]).map(s=>s.media&&s.media.key)].filter(Boolean):[];
function dropUnused(keys){const live=new Set([...S.mine,draft].flatMap(mediaKeys));for(const k of keys)if(!live.has(k))IDB.del(k)}

/* ---- the writing desk ---- */
let draft=null;
const blank=()=>({id:null,title:'',topic:'world',level:1,active:30,total:'45 min',serves:2,unit:'servings',desc:'',letter:'',country:'',cover:null,occ:[],fl:[],ing:[[0,'g',''],[0,'g','']],steps:[{t:'',s:'weigh'},{t:'',s:'stir'}],veg:false,safe:''});
ACT.newrecipe=()=>{if(!draft||draft.id)draft=blank();go('new')};
ACT.editrecipe=id=>{const r=S.mine.find(x=>x.id===id);if(!r)return;draft={...blank(),...JSON.parse(JSON.stringify(r))};go('new')};
const cleanDraft=()=>({...draft,title:draft.title.trim(),letter:(draft.letter||'').trim(),ing:draft.ing.filter(i=>i[2].trim()),steps:draft.steps.filter(s=>s.t.trim()||s.media)});
function checkPanel(){const bad=kitchenCheck(cleanDraft());return bad.length?`<div class="pill c-yellow">${ic('warn')}Kitchen check</div>${bad.map(b=>`<div class="sub mt2">${escH(b)}</div>`).join('')}`:`<div class="pill c-green">${ic('verified')}Passes kitchen check</div><div class="sub sm mt2">An automatic check of a few safety rules.</div>`}
const timerNote=s=>s.m?`<span class="pill c-blue">${ic('timer')}${dur(s.m)}${s.auto?' · from your words':''}</span>`:'<span class="sub sm">Write “for 15 minutes” and the timer adds itself.</span>';
const pickFile=(label,icon,id,accept,cls='')=>`<label class="btn ${cls}">${ic(icon)}<span>${label}</span><input type="file" id="${id}" class="dfile" data-what="${id}" accept="${accept}" hidden></label>`;
function stepCard(s,x,n){return`<div class="card dstep" data-key="st:${x}" style="margin:0"><div class="row between"><div class="lab c-accent">Step ${x+1}</div><div class="row" style="gap:6px"><button class="icon-btn" data-a="dmove" data-x="${x}" data-y="-1" aria-label="Move step ${x+1} up" ${x===0?'disabled':''}><span class="up">${ic('chevr')}</span></button><button class="icon-btn" data-a="dmove" data-x="${x}" data-y="1" aria-label="Move step ${x+1} down" ${x===n-1?'disabled':''}><span class="down">${ic('chevr')}</span></button><button class="icon-btn" data-a="ddel" data-x="steps" data-y="${x}" aria-label="Remove step ${x+1}">${ic('close')}</button></div></div>
 <textarea class="in mt2" data-s="${x}" data-k="t" aria-label="Step ${x+1} text" maxlength="400" placeholder="Simmer gently for 15 minutes.">${escH(s.t)}</textarea><div class="mt2" id="tn${x}" data-key="tn${x}">${timerNote(s)}</div>
 <div class="dmedia">${s.media?`<div class="square">${mediaTag(s.media)}</div><button class="btn sm" data-a="dnomedia" data-x="${x}">${ic('trash')}Remove ${s.media.kind==='video'?'clip':'photo'}</button>`:`<div class="square ghost">${scene(s.s,{})}</div><div class="col" style="gap:8px">${pickFile('Photo or clip','image','dm'+x,'image/*,video/*','sm')}<span class="sub sm">Cut to a square. Clips keep ${CLIP} seconds, no sound.</span></div>`}</div>
 <div class="grid3"><label class="field"><span>Drawing</span><select class="in" data-s="${x}" data-k="s">${Object.keys(SCENES).map(k=>`<option value="${k}" ${s.s===k?'selected':''}>${escH(SCENE_NAMES[k]||k)}</option>`).join('')}</select></label><label class="field"><span>Timer, min</span><input class="in" data-s="${x}" data-k="m" inputmode="decimal" value="${s.m?Math.round(s.m/6)/10:''}"></label><label class="field"><span>Heat °C</span><input class="in" data-s="${x}" data-k="temp" inputmode="numeric" value="${s.temp||''}"></label></div></div>`}
const multi=(key,list,have)=>`<div class="chips">${list.map(([k,n])=>`<button class="chip ${have.includes(k)?'on':''}" data-a="dtag" data-x="${key}" data-y="${k}" aria-pressed="${have.includes(k)}">${escH(n)}</button>`).join('')}</div>`;
VIEWS.new={tab:'cook',html(){draft=draft||blank();const d=draft;d.occ=d.occ||[];d.fl=d.fl||[];
 return head(d.id?'Edit':'Dynamic recipe','Your recipe')+`<div class="cover ${d.cover?'has':''}">${d.cover?`<img data-blob="${escH(d.cover)}" alt="Cover photo">`:`<div class="ph0">${cook('serve','-24 -116 66 120')}<span>A cover photo, so it presents itself.</span></div>`}<div class="cbtns">${pickFile(d.cover?'Change cover':'Add a cover','image','dcover','image/*','sm')}${d.cover?`<button class="btn sm" data-a="dnocover" aria-label="Remove cover">${ic('trash')}</button>`:''}</div></div>
 <div class="card mt"><label class="field" style="margin-top:0"><span>Name</span><input class="in" data-f="title" value="${escH(d.title)}" maxlength="80" placeholder="Grandmother’s soup"></label>
 <label class="field"><span>One line about it</span><input class="in" data-f="desc" value="${escH(d.desc)}" maxlength="200"></label>
 <label class="field"><span>Topic</span><select class="in" data-f="topic">${TOPICS.map(t=>`<option value="${t.id}" ${d.topic===t.id?'selected':''}>${escH(t.n)}</option>`).join('')}</select></label>
 <label class="field"><span>Level</span><select class="in" data-f="level">${[1,2,3].map(n=>`<option value="${n}" ${d.level===n?'selected':''}>${['Easy','Medium','Fine'][n-1]}</option>`).join('')}</select></label>
 <div class="grid3"><label class="field"><span>Serves</span><input class="in" data-f="serves" inputmode="numeric" value="${d.serves}"></label><label class="field"><span>Hands on, min</span><input class="in" data-f="active" inputmode="numeric" value="${d.active}"></label><label class="field"><span>Total</span><input class="in" data-f="total" value="${escH(d.total)}" maxlength="30"></label></div>
 ${tog(d.veg,'Vegetarian','dveg')}</div>
 <section><div class="sh"><h2>Ingredients</h2></div><div class="col">${d.ing.map((i,x)=>`<div class="row" data-key="in:${x}"><input class="in" style="width:72px" data-i="${x}" data-k="0" inputmode="decimal" aria-label="Amount ${x+1}" value="${i[0]||''}" placeholder="0"><select class="in" style="width:74px;padding:8px" data-i="${x}" data-k="1" aria-label="Unit ${x+1}">${['g','ml',''].map(u=>`<option value="${u}" ${i[1]===u?'selected':''}>${u||'pcs'}</option>`).join('')}</select><input class="in grow" data-i="${x}" data-k="2" aria-label="Ingredient ${x+1}" value="${escH(i[2])}" placeholder="Ingredient" maxlength="80"><button class="icon-btn" data-a="ddel" data-x="ing" data-y="${x}" aria-label="Remove ingredient ${x+1}">${ic('close')}</button></div>`).join('')}</div><button class="btn full" data-a="dadd" data-x="ing">${ic('plus')}Add ingredient</button></section>
 <section><div class="sh"><h2>Step by step</h2></div><div class="col">${d.steps.map((s,x)=>stepCard(s,x,d.steps.length)).join('')}</div><button class="btn full" data-a="dadd" data-x="steps">${ic('plus')}Add step</button></section>
 <section><div class="sh"><h2>The letter</h2></div><div class="card letter"><textarea class="in" data-f="letter" maxlength="1500" rows="5" aria-label="A short letter to whoever cooks it" placeholder="Why this dish, who taught you, what to watch for.">${escH(d.letter||'')}</textarea><div class="hand sign">from ${escH(S.me.name)}</div></div></section>
 <section><div class="sh"><h2>When is it for?</h2></div>${multi('occ',OCCASIONS,d.occ)}</section>
 <section><div class="sh"><h2>What it tastes of</h2></div>${multi('fl',FLAVOURS.map(f=>[f[0],f[1]]),d.fl)}<label class="field"><span>A country it belongs to (optional)</span><input class="in" data-f="country" value="${escH(d.country||'')}" maxlength="30" placeholder="Slovenia"></label></section>
 <div class="card mt" id="chk">${checkPanel()}</div><button class="btn primary full" data-a="dsave">${ic('check')}Save recipe</button><button class="btn ghost full" data-a="ddrop">Discard</button>`},
 after(){const v=$('#view');$$('[data-f],[data-i],[data-s]',v).forEach(el=>{if(el._b)return;el._b=1;const up=()=>{const d=draft;if(!d)return;if(el.dataset.f){const f=el.dataset.f;d[f]=['serves','active','level'].includes(f)?clamp(Math.round(num(el.value,1)),f==='active'?0:1,9999):el.value}
   else if(el.dataset.i!=null){const k=+el.dataset.k,i=d.ing[+el.dataset.i];if(i)i[k]=k===0?clamp(num(el.value),0,1e6):el.value}
   else{const x=+el.dataset.s,s=d.steps[x],k=el.dataset.k;if(!s)return;
    if(k==='m'){const m=num(el.value);m>0?s.m=Math.round(m*60):delete s.m;delete s.auto;s.manual=m>0}
    else if(k==='temp'){const t=num(el.value);t>0?s.temp=Math.min(320,t):delete s.temp}else s[k]=el.value;
    if(k==='t'&&!s.manual){const t=timerFrom(s.t);if(t){s.m=t;s.auto=true}else if(s.auto){delete s.m;delete s.auto}const mi=$(`[data-s="${x}"][data-k="m"]`);if(mi)mi.value=s.m?Math.round(s.m/6)/10:''}
    const n=$('#tn'+x);if(n&&(k==='t'||k==='m')){const h=timerNote(s);if(n._h!==h){n.innerHTML=h;n._h=h}}
    if(k==='s'&&!s.media)refresh()}
   $('#chk').innerHTML=checkPanel()};el.addEventListener('input',up);el.addEventListener('change',up)});
  $$('.dfile',v).forEach(f=>f.onchange=e=>{const file=e.target.files[0];e.target.value='';if(file)takeMedia(f.dataset.what,file)})}};
async function takeMedia(what,file){const d=draft;if(!d)return;
 try{if(what==='dcover'){const old=d.cover,k=uid('rm');await IDB.set(k,await cropImage(file,4/3,1080));d.cover=k;save();refresh();dropUnused([old]);return}
  const x=+what.slice(2),s=d.steps[x];if(!s)return;
  if(/^video\//.test(file.type)){clipSheet(file,s);return}
  const k=uid('rm');await IDB.set(k,await cropImage(file));s.media={key:k,kind:'photo'};refresh();toast('Photo cut to a square')}catch(e){toast('That file could not be read')}}
/* a long video asks where the five seconds begin */
async function clipSheet(file,s){const url=URL.createObjectURL(file);let v;try{v=await videoEl(url)}catch(e){URL.revokeObjectURL(url);toast('That video could not be read');return}
 const dur_=isFinite(v.duration)?v.duration:CLIP,max=Math.max(0,Math.floor((dur_-CLIP)*10)/10);
 sheet('Your clip',`<div class="square big"><video id="clv" class="media" muted playsinline loop autoplay src="${url}"></video></div>${max>0?rng('clstart','Start at',0,max,.1,0,' s'):''}<p class="sub sm mt">Tamis keeps ${Math.min(CLIP,Math.round(dur_*10)/10)} seconds, cut to this square, without sound.</p><div class="pbar mt" id="clbar" hidden><i style="width:0;animation:none"></i></div><button class="btn primary full" id="clok">${ic('check')}Use this clip</button>`,{onClose:()=>setTimeout(()=>URL.revokeObjectURL(url),500)});
 const pv=$('#clv'),st=()=>+($('#clstart')?.value||0);pv.play().catch(()=>{});pv.ontimeupdate=()=>{if(pv.currentTime>st()+CLIP||pv.currentTime<st()-.2)pv.currentTime=st()};
 if($('#clstart'))$('#clstart').oninput=()=>{pv.currentTime=st()};
 $('#clok').onclick=async()=>{const b=$('#clok');if(b.disabled)return;b.disabled=true;b.textContent='Cutting your clip…';const bar=$('#clbar');bar.hidden=false;
  try{const out=await cutClip(file,st(),p=>{bar.firstElementChild.style.width=p*100+'%'}),k=uid('rm');await IDB.set(k,out.data);s.media={key:k,kind:'video',start:out.start};closeSheet();refresh();toast('Clip added')}
  catch(e){b.disabled=false;b.textContent='Use this clip';bar.hidden=true;toast(e.message==='big'?'That video is too large for this phone. Trim it shorter first.':'That clip could not be cut')}}}
ACT.dveg=()=>{draft.veg=!draft.veg;refresh()};
ACT.dtag=(k,v)=>{const l=draft[k];const i=l.indexOf(v);i>=0?l.splice(i,1):l.push(v);refresh()};
ACT.dnocover=()=>{const old=draft.cover;draft.cover=null;refresh();dropUnused([old])};
ACT.dnomedia=x=>{const s=draft.steps[+x],old=s.media&&s.media.key;delete s.media;refresh();dropUnused([old])};
ACT.dmove=(x,y)=>{const i=+x,j=i+ +y,l=draft.steps;if(j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];refresh()};
ACT.dadd=k=>{if(draft[k].length>=40)return;draft[k].push(k==='ing'?[0,'g','']:{t:'',s:'stir'});refresh()};
ACT.ddel=(k,x)=>{const gone=draft[k].splice(+x,1)[0];refresh();if(gone&&gone.media)dropUnused([gone.media.key])};
ACT.ddrop=()=>{const keys=mediaKeys(draft);draft=null;back();dropUnused(keys)};
ACT.dsave=()=>{const d=cleanDraft();if(!d.title){toast('Give it a name first');return}if(!d.ing.length||!d.steps.length){toast('Add an ingredient and a step');return}
 for(const s of d.steps){delete s.manual;if(!s.t.trim())s.t='Watch the clip.'}
 const r={...d,rk:d.rk||uid('k')+uid('').slice(-4),tech:d.tech||[],src:[],w:d.w||[],by:d.by||S.me.name};const i=S.mine.findIndex(x=>x.id===d.id),old=i>=0?mediaKeys(S.mine[i]):[];if(i>=0)S.mine[i]=r;else{r.id=uid('u');S.mine.unshift(r)}const all=mediaKeys(draft);draft=null;save();dropUnused([...old,...all]);go('recipe',r.id,{replace:true});toast('Saved to your recipes')};

/* ---- how a recipe presents itself ---- */
const recipeStage=r=>r.cover?`<figure class="cover has present"><img data-blob="${escH(r.cover)}" alt="${escH(r.title)}"><i class="stitchframe" aria-hidden="true"></i></figure>`:`<div class="card tile stage c-${topic(r.topic).c}">${scene(heroScene(r),sceneOpts(r,heroStep(r)))}</div>`;
const letterCard=r=>r.letter?`<div class="card letter mt"><p>${escH(r.letter)}</p><div class="hand sign">from ${escH(r.by)}</div></div>`:'';

/* ---- a recipe as a file, so photos and clips can travel with it ---- */
async function recipeFile(id){const r=recipe(id);if(!r)return;const blobs={};for(const k of mediaKeys(r)){const v=await IDB.get(k);if(v)blobs[k]=v}
 const name=(r.title.replace(/[^\w ]+/g,'').trim().replace(/ +/g,'-')||'recipe')+'.tamis.json',data=JSON.stringify({app:'tamis-recipe',r:{...r,by:r.by==='Tamis'?'Tamis':S.me.name},blobs});
 try{const f=new File([data],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:r.title});return}}catch(e){if(e&&e.name==='AbortError')return}
 download(name,data,'application/json');toast('Recipe file saved')}
const okData=v=>typeof v==='string'&&/^data:(image\/(jpeg|png|webp|gif)|video\/(mp4|webm|quicktime));base64,[A-Za-z0-9+/=]+$/.test(v);
function openRecipeFile(text){let o;try{o=JSON.parse(text)}catch(e){toast('That is not a Tamis recipe');return}if(!o||o.app!=='tamis-recipe'){toast('That is not a Tamis recipe');return}
 const map={},blobs={};for(const[k,v]of Object.entries(o.blobs||{}))if(okData(v)){const n=uid('rm')+Object.keys(map).length;map[k]=n;blobs[n]=v}
 const r=cleanRecipe(o.r,k=>map[k]||null);if(!r){toast('That is not a Tamis recipe');return}presentRecipe(r,blobs)}
/* someone sent you a dish: the picture first, then their letter, then the choice */
function presentRecipe(r,blobs={}){const bad=kitchenCheck(r);for(const[k,v]of Object.entries(blobs))IDB.mem[k]=v;let kept=false;
 sheet('A recipe for you',`<div class="gift">${r.cover?`<figure class="cover has present"><img data-blob="${escH(r.cover)}" alt=""><i class="stitchframe" aria-hidden="true"></i></figure>`:`<div class="card tile stage">${scene(heroScene(r),sceneOpts(r,heroStep(r)))}</div>`}<h2 class="serif" style="font-size:28px">${escH(r.title)}</h2><p class="sub">by ${escH(r.by)} · ${r.ing.length} ingredients · ${r.steps.length} steps</p>${letterCard(r)}<div class="mt">${bad.length?`<div class="pill c-yellow">${ic('warn')}Check before cooking</div><ul class="sub mt2">${bad.map(b=>`<li>${escH(b)}</li>`).join('')}</ul>`:`<div class="pill c-green">${ic('verified')}Passes kitchen check</div>`}</div><button class="btn primary full" id="addrec">Add to my recipes</button></div>`,{onClose:()=>{if(!kept)for(const k of Object.keys(blobs))delete IDB.mem[k]}});
 $('#addrec').onclick=async()=>{kept=true;for(const[k,v]of Object.entries(blobs))await IDB.set(k,v);S.mine.unshift(r);save();closeSheet();go('recipe',r.id);toast('Added to your recipes')}}
ACT.recfile=id=>{closeSheet();recipeFile(id)};
document.addEventListener('change',e=>{if(e.target.id!=='recin')return;const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>40e6){toast('That file is too large');return}f.text().then(openRecipeFile).catch(()=>toast('That file could not be read'))});
