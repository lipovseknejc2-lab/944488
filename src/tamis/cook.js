/* ============ PLAY MODE: one step at a time, big and calm ============ */
let playDir='fwd',spotAuto=false,tilt=false,doneNote='',donePhoto=null;
const speakOn=()=>!!S.speak;
function say(t){try{speechSynthesis.cancel();if(speakOn()&&t){const u=new SpeechSynthesisUtterance(t);u.rate=.95;u.lang='en-GB';speechSynthesis.speak(u)}}catch(e){}}
ACT.play=id=>{const r=recipe(id);if(!r)return;closeSheet(true);S.play={id,step:S.play&&S.play.id===id?S.play.step:0,k:servings(r)/r.serves};save();openPlay()};
ACT.resume=()=>{if(S.play&&recipe(S.play.id))openPlay();else{S.play=null;go('cook',null,{tab:true})}};
function playChrome(){const on=!!$('#play.spot'),r=document.documentElement;r.toggleAttribute('data-spot',on);const m=$('meta[name=theme-color]');if(on)m&&m.setAttribute('content','#000000');else applyTheme()}
function openPlay(){$('#play')?.remove();const el=document.createElement('div');el.id='play';el.setAttribute('role','dialog');el.setAttribute('aria-label','Cooking');document.body.appendChild(el);
 el.innerHTML='<div class="glow"></div><div class="ptop"></div><div class="pbody"></div><div class="spot-l"></div><div class="pfoot" style="display:flex;justify-content:center;position:relative"></div>';
 let x0=null,y0=0;el.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;const a=-(el.classList.contains('spot')?spotRot():el.classList.contains('flipped')?180:0)*Math.PI/180,u=dx*Math.cos(a)-dy*Math.sin(a),v=dx*Math.sin(a)+dy*Math.cos(a);if(Math.abs(u)>70&&Math.abs(u)>Math.abs(v)*1.6)ACT[u<0?'pnext':'pprev']()},{passive:true});
 new MutationObserver(playChrome).observe(el,{attributes:true,attributeFilter:['class']});
 document.body.style.overflow='hidden';$('#view').inert=true;$('#tabs').inert=true;awake(true);if(S.flip)startTilt();playStep();pill()}
function playStep(){const el=$('#play');if(!el)return;const p=S.play,r=recipe(p.id),n=r.steps.length,i=p.step,k=p.k||1,end=i>n,t=topic(r.topic);
 el.style.setProperty('--c',`var(--${t.c})`);
 const same=el._step===p.id+':'+i;el._step=p.id+':'+i;if(!same)el._dir=playDir;
 repaint($('.ptop',el),`<button class="icon-btn" data-a="pclose" aria-label="Leave cooking">${ic('close')}</button><div class="segs" aria-label="Step ${Math.min(i,n)} of ${n}">${r.steps.map((_,x)=>`<i class="${x<i-1||end?'done':x===i-1?'now':''}"></i>`).join('')}</div><button class="icon-btn ${speakOn()?'on':''}" data-a="pspeak" aria-pressed="${speakOn()}" aria-label="Read steps aloud">${ic(speakOn()?'sound':'mute')}</button><button class="icon-btn" data-a="pspot" aria-label="Spotlight view, only the words">${ic('moon')}</button><button class="icon-btn ${tilt?'on':''}" data-a="ptilt" aria-pressed="${tilt}" aria-label="Turn on flip to spotlight">${ic('flip')}</button>`);
 let body,foot,spoken='';
 if(i===0){el.classList.remove('spot','flipped');spoken='Gather your ingredients.';
  body=`<div class="lab c-${t.c}">${ic('list')}<span>Before you start</span></div><h1>${escH(r.title)}</h1><p class="sub">Put everything on the counter. Tick as you go.</p><div class="card list">${r.ing.map((g,x)=>{const got=((S.ws['got:'+r.id]||{}).d||[]).includes(x);return`<button class="ing ${got?'on':''}" data-a="pgot" data-x="${x}" aria-pressed="${got}"><span class="check">${ic('check')}</span><span class="a">${amt(g[0]*k,g[1])} ${escH(g[1])}</span><span class="n grow">${escH(g[2])}</span></button>`}).join('')}</div>${r.safe?`<div class="card stitched c-red"><div class="lab">${ic('warn')}<span>Stay safe</span></div><p class="mt2">${escH(r.safe)}</p></div>`:''}`;
  foot=`<div class="island"><button class="nx" data-a="pnext" style="flex:1">${ic('play')}Start cooking</button></div>`}
 else if(!end){const s=r.steps[i-1],used=[...s.t.matchAll(/\[(\d+)\]/g)].map(m=>r.ing[+m[1]]).filter(Boolean),gram=used.find(g=>g[1]==='g');spoken=s.t.replace(/\[(\d+)\]/g,(m,x)=>r.ing[+x]?ingText(r.ing[+x],k):'');
  body=`<div class="lab c-${t.c}"><span>Step ${i} of ${n} · ${escH(SCENE_NAMES[s.s]||'Cooking')}</span></div><div class="card pstage ${s.media?'own':''}">${s.media?mediaTag(s.media):scene(s.s,{...sceneOpts(r,s,k),...(s.s==='weigh'&&gram?{grams:Math.round(gram[0]*k),unit:'g'}:{})})}</div><p class="ptext" aria-live="polite">${stepText(r,s,k)}</p><div class="pextra chips"><button class="spotbtn" data-a="pspot">${ic('spark')}<span>Spotlight<small>only the words, large</small></span></button>${s.temp?`<span class="pill c-red">${ic('temp')}${s.temp} °C</span>`:''}${s.m?`<span class="pill c-blue">${ic('timer')}${dur(s.m)}</span>`:''}</div>`;
  foot=`<div class="island"><button class="b" data-a="pprev" aria-label="Previous step">${ic('back',2)}</button><button class="tm" data-a="ptimer" id="ptm"></button><button class="nx" data-a="pnext">${i===n?'Finish':'Continue'}${ic(i===n?'check':'chevr',2.2)}</button></div>`}
 else{el.classList.remove('spot','flipped');spoken='Done. Well cooked.';
  body=`<div class="center"><div style="height:min(30dvh,230px)">${cook('serve','-24 -116 66 120')}</div><h1>Well cooked</h1><p class="sub">${escH(r.title)}</p></div>${rateShort(r)}<label class="field"><span>A note for next time</span><textarea class="in" id="pnote" maxlength="400" placeholder="A little more salt. Five minutes less.">${escH(doneNote)}</textarea></label><label class="btn full">${ic('image')}<span id="pphl">${donePhoto?'Photo added':'Add a photo'}</span><input type="file" id="pph" accept="image/*" hidden></label>${tog(!!el._share,'Share it at the table','pshare')}`;
  foot=`<div class="island"><button class="b" data-a="pprev" aria-label="Back to the last step">${ic('back',2)}</button><button class="nx" data-a="pdone" style="flex:1">${ic('check',2.2)}Save and close</button></div>`}
 const wrap=`<div class="pstep ${el._dir||''}">${body}</div>`;
 if(same){repaint($('.pbody',el),wrap);repaint($('.pfoot',el),foot);const b=$('#ptm',el);if(b)b._h=null}else{$('.pbody',el).innerHTML=wrap;$('.pbody',el).scrollTop=0;$('.pfoot',el).innerHTML=foot}
 spotDraw();
 const note=$('#pnote',el);if(note){note.oninput=()=>doneNote=note.value;$('#pph',el).onchange=async e=>{const f=e.target.files[0];if(!f)return;try{donePhoto=await shrink(f);$('#pphl').textContent='Photo added'}catch(x){toast('That picture could not be read')}}}
 playTick();animScan();hydrate(el);if(!same)say(spoken)}
const stepTimer=()=>S.timers.find(t=>t.ref===`play:${S.play.id}:${S.play.step}`);
function playTick(){spotTick();const b=$('#ptm');if(!b||!S.play)return;const r=recipe(S.play.id),s=r.steps[S.play.step-1];if(!s)return;const t=stepTimer();
 const h=t?(t.done?ic('check')+'Time':ic(t.left?'play':'pause')+clock(timerLeft(t))):ic('timer')+(s.m?dur(s.m):'Timer');b.classList.toggle('run',!!t&&!t.left);if(b._h!==h){b.innerHTML=h;b._h=h}
 b.setAttribute('aria-label',t?(t.done?'Timer finished, clear it':t.left?'Resume timer':'Pause timer'):'Start a timer for this step')}
ACT.ptimer=()=>{const r=recipe(S.play.id),s=r.steps[S.play.step-1],t=stepTimer();
 if(!t){if(!s.m){ACT.newtimer();return}addTimer(`${r.title}, step ${S.play.step}`,s.m,`play:${S.play.id}:${S.play.step}`);beep([660],.1)}
 else if(t.done)S.timers=S.timers.filter(x=>x!==t);else if(t.left){t.end=NOW()+t.left*1000;t.left=0}else t.left=Math.max(1,(t.end-NOW())/1000);save();playTick()};
ACT.pnext=()=>{if(!S.play)return;const n=recipe(S.play.id).steps.length;if(S.play.step>n)return;S.play.step++;playDir='fwd';save();buzz(18);playStep()};
ACT.pprev=()=>{if(!S.play||S.play.step<=0)return;S.play.step--;playDir='bwd';save();playStep()};
ACT.pgot=x=>{ACT_got(S.play.id,+x);playStep()};
function ACT_got(id,x){const d=new Set((S.ws['got:'+id]||{}).d||[]);d.has(x)?d.delete(x):d.add(x);S.ws['got:'+id]={d:[...d]};save()}
ACT.pspeak=()=>{S.speak=!S.speak;save();toast(S.speak?'Reading aloud':'Quiet');playStep();const t=$('#play .ptext');t&&say(t.textContent)};
ACT.pspot=()=>{const el=$('#play');if(!el||S.play.step<1||S.play.step>recipe(S.play.id).steps.length){toast('Spotlight works on the steps');return}const on=!el.classList.contains('spot');el.classList.toggle('spot',on);el.classList.remove('flipped');spotAuto=false;spotDraw();if(on)buzz(16)};
/* ---- spotlight: this step sharp and large, the one before and after soft in the background; turns four ways ---- */
const spotRot=()=>$('#play.flipped')?180:(S.spotRot||0);
function spotDraw(){const el=$('#play');if(!el||!S.play)return;const box=$('.spot-l',el),r=recipe(S.play.id),n=r.steps.length,i=S.play.step,k=S.play.k||1;if(i<1||i>n){box.innerHTML='';return}
 const s=r.steps[i-1],line=x=>x?stepText(r,x,k):'',t=stepTimer(),btn=(a,icon,label,extra='')=>`<button data-a="${a}" aria-label="${label}" data-key="sp:${a}" ${extra}><span>${icon}</span><small>${label}</small></button>`;
 const html=`<div class="sp-wrap" data-key="wrap"><div class="sp-head" data-key="head"><span>Step ${i} of ${n}</span><div class="segs">${r.steps.map((_,x)=>`<i class="${x<i-1?'done':x===i-1?'now':''}"></i>`).join('')}</div></div><div class="sp-stage" data-key="stage"><div class="sp-lines" data-key="lines${i}"><p class="sp-prev" aria-hidden="true">${line(r.steps[i-2])}</p><p class="sp-now" aria-live="polite">${line(s)}</p><p class="sp-next" aria-hidden="true">${i<n?line(r.steps[i]):'Then you are done.'}</p></div></div><div class="sp-nav" data-key="nav">${btn('pprev',ic('back',2),'Back')}${btn('ptimer',ic(t&&!t.left&&!t.done?'pause':'timer',2),'Timer','id="sptm"')}${btn('pspot',ic('close',2),'Show all')}${btn('pturn',ic('flip',2),'Turn')}${btn('pnext',ic(i===n?'check':'chevr',2.4),i===n?'Finish':'Next','class="go"')}</div></div>`;
 repaint(box,html);spotLay();spotTick()}
function spotLay(){const el=$('#play'),w=el&&$('.sp-wrap',el);if(!w)return;const box=$('.spot-l',el),rot=spotRot(),side=rot===90||rot===270,W=box.clientWidth,H=box.clientHeight;if(!W)return;
 w.style.width=(side?H:W)+'px';w.style.height=(side?W:H)+'px';w.style.rotate=rot+'deg';w.classList.toggle('side',side);
 /* make the words as large as they can be and still fit */
 const stage=$('.sp-stage',w),now=$('.sp-now',w);let size=Math.min(side?(W-60)*.11:W*.093,54);now.style.fontSize=size+'px';
 while(size>19&&now.offsetHeight>stage.clientHeight*(side?.86:.66)){size-=1.5;now.style.fontSize=size+'px'}}
function spotTick(){const b=$('#sptm small');if(!b||!S.play)return;const t=stepTimer(),s=recipe(S.play.id).steps[S.play.step-1];if(!s)return;const v=t?(t.done?'Done':clock(timerLeft(t))):s.m?dur(s.m):'Timer';if(b.textContent!==v)b.textContent=v;$('#sptm').classList.toggle('run',!!t&&!t.left)}
ACT.pturn=()=>{const el=$('#play');if(el.classList.contains('flipped'))el.classList.remove('flipped');else S.spotRot=((S.spotRot||0)+90)%360;save();spotLay();buzz(12);setTimeout(spotLay,60)};
addEventListener('resize',spotLay);
/* turning the phone upside down: only the words stay, lit, and turned to face you */
function onTilt(e){const el=$('#play');if(!el||e.beta==null||!S.play)return;const n=recipe(S.play.id).steps.length;if(S.play.step<1||S.play.step>n)return;
 if(e.beta<-40&&!el.classList.contains('flipped')){spotAuto=!el.classList.contains('spot');el.classList.add('spot','flipped');spotDraw()}
 else if(e.beta>20&&el.classList.contains('flipped')){el.classList.remove('flipped');if(spotAuto)el.classList.remove('spot');else spotLay()}}
async function startTilt(){try{if(typeof DeviceOrientationEvent==='undefined')return false;if(DeviceOrientationEvent.requestPermission){const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted')return false}addEventListener('deviceorientation',onTilt);tilt=true;return true}catch(e){return false}}
function stopTilt(){removeEventListener('deviceorientation',onTilt);tilt=false}
ACT.ptilt=async()=>{if(tilt){stopTilt();S.flip=false;toast('Flip is off')}else{const ok=await startTilt();S.flip=ok;toast(ok?'Turn the phone upside down for spotlight':'Motion is not available. Use the moon button.')}save();playDir='';playStep()};
function closePlay(){document.documentElement.removeAttribute('data-spot');applyTheme();const el=$('#play');if(!el)return;el.remove();document.body.style.overflow='';$('#view').inert=false;$('#tabs').inert=false;stopTilt();awake(false);say('');pill();refresh()}
ACT.pclose=()=>{const p=S.play;if(p&&(p.step===0||p.step>recipe(p.id).steps.length))S.play=null;save();closePlay();if(S.play)toast('Kept your place')};
ACT.pshare=(x,y,el)=>{const pl=$('#play');pl._share=!pl._share;el.classList.toggle('on',pl._share);el.setAttribute('aria-checked',pl._share)};
ACT.pdone=async()=>{const el=$('#play'),r=recipe(S.play.id),share=el._share,note=doneNote.trim();let photo=null;
 if(donePhoto){photo=uid('ph');await IDB.set(photo,donePhoto)}
 S.cooked.push({r:r.id,at:NOW(),note,photo});S.timers=S.timers.filter(t=>!(t.ref||'').startsWith('play:'+r.id+':')||!t.done);
 for(const t of r.tech)S.practiced[t]=(S.practiced[t]||0)+1;
 if(share){S.posts.push({id:uid('post'),by:'me',at:NOW(),text:note||`I cooked ${r.title}.`,photo,w:[{k:'recipe',id:r.id}]})}
 delete S.ws['got:'+r.id];S.play=null;doneNote='';donePhoto=null;save();closePlay();toast(share?'Saved and shared':'Saved to your day');
 ['first','bread','sauce','cheese','heat','roll','table','knife'].forEach(award);if(share)award('share')};
/* photos are shrunk before they are kept */
function shrink(file,max=1280){return new Promise((res,rej)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.82))};img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('image'))};img.src=url})}
