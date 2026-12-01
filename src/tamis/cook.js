/* ============ PLAY MODE: one step at a time, big and calm ============ */
let playDir='fwd',spotAuto=false,tilt=false,doneNote='',donePhoto=null;
const speakOn=()=>!!S.speak;
function say(t){try{speechSynthesis.cancel();if(speakOn()&&t){const u=new SpeechSynthesisUtterance(t);u.rate=.95;u.lang='en-GB';speechSynthesis.speak(u)}}catch(e){}}
ACT.play=id=>{const r=recipe(id);if(!r)return;closeSheet(true);S.play={id,step:S.play&&S.play.id===id?S.play.step:0,k:servings(r)/r.serves};save();openPlay()};
ACT.resume=()=>{if(S.play&&recipe(S.play.id))openPlay();else{S.play=null;go('cook',null,{tab:true})}};
function openPlay(){$('#play')?.remove();const el=document.createElement('div');el.id='play';el.setAttribute('role','dialog');el.setAttribute('aria-label','Cooking');document.body.appendChild(el);
 el.innerHTML='<div class="glow"></div><div class="ptop"></div><div class="pbody"></div><div class="spotnav"></div><div class="pfoot" style="display:flex;justify-content:center;position:relative"></div>';
 let x0=null,y0=0;el.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6){const left=el.classList.contains('flipped')?dx>0:dx<0;ACT[left?'pnext':'pprev']()}},{passive:true});
 document.body.style.overflow='hidden';$('#view').inert=true;$('#tabs').inert=true;awake(true);if(S.flip)startTilt();playStep();pill()}
function playStep(){const el=$('#play');if(!el)return;const p=S.play,r=recipe(p.id),n=r.steps.length,i=p.step,k=p.k||1,end=i>n,t=topic(r.topic);
 el.style.setProperty('--c',`var(--${t.c})`);
 $('.ptop',el).innerHTML=`<button class="icon-btn" data-a="pclose" aria-label="Leave cooking">${ic('close')}</button><div class="segs" aria-label="Step ${Math.min(i,n)} of ${n}">${r.steps.map((_,x)=>`<i class="${x<i-1||end?'done':x===i-1?'now':''}"></i>`).join('')}</div><button class="icon-btn ${speakOn()?'on':''}" data-a="pspeak" aria-pressed="${speakOn()}" aria-label="Read steps aloud">${ic(speakOn()?'sound':'mute')}</button><button class="icon-btn" data-a="pspot" aria-label="Spotlight view, only the words">${ic('moon')}</button><button class="icon-btn ${tilt?'on':''}" data-a="ptilt" aria-pressed="${tilt}" aria-label="Turn on flip to spotlight">${ic('flip')}</button>`;
 let body,foot,spoken='';
 if(i===0){el.classList.remove('spot','flipped');spoken='Gather your ingredients.';
  body=`<div class="lab c-${t.c}">${ic('list')}<span>Before you start</span></div><h1>${escH(r.title)}</h1><p class="sub">Put everything on the counter. Tick as you go.</p><div class="card list">${r.ing.map((g,x)=>{const got=((S.ws['got:'+r.id]||{}).d||[]).includes(x);return`<button class="ing ${got?'on':''}" data-a="pgot" data-x="${x}" aria-pressed="${got}"><span class="check">${ic('check')}</span><span class="a">${amt(g[0]*k,g[1])} ${escH(g[1])}</span><span class="n grow">${escH(g[2])}</span></button>`}).join('')}</div>${r.safe?`<div class="card stitched c-red"><div class="lab">${ic('warn')}<span>Stay safe</span></div><p class="mt2">${escH(r.safe)}</p></div>`:''}`;
  foot=`<div class="island"><button class="nx" data-a="pnext" style="flex:1">${ic('play')}Start cooking</button></div>`}
 else if(!end){const s=r.steps[i-1],used=[...s.t.matchAll(/\[(\d+)\]/g)].map(m=>r.ing[+m[1]]).filter(Boolean),gram=used.find(g=>g[1]==='g');spoken=s.t.replace(/\[(\d+)\]/g,(m,x)=>r.ing[+x]?ingText(r.ing[+x],k):'');
  body=`<div class="lab c-${t.c}"><span>Step ${i} of ${n} · ${escH(SCENE_NAMES[s.s]||'Cooking')}</span></div><div class="card pstage">${scene(s.s,{veg:r.topic==='ferment',...(s.s==='weigh'&&gram?{grams:Math.round(gram[0]*k),unit:'g'}:{}),...(s.temp&&(s.s==='bake'||s.s==='temp')?{temp:s.temp}:{})})}</div><p class="ptext" aria-live="polite">${stepText(r,s,k)}</p><div class="pextra chips">${s.temp?`<span class="pill c-red">${ic('temp')}${s.temp} °C</span>`:''}${s.m?`<span class="pill c-blue">${ic('timer')}${dur(s.m)}</span>`:''}</div>`;
  foot=`<div class="island"><button class="b" data-a="pprev" aria-label="Previous step">${ic('back',2)}</button><button class="tm" data-a="ptimer" id="ptm"></button><button class="nx" data-a="pnext">${i===n?'Finish':'Continue'}${ic(i===n?'check':'chevr',2.2)}</button></div>`}
 else{el.classList.remove('spot','flipped');spoken='Done. Well cooked.';
  body=`<div class="center"><div style="height:min(30dvh,230px)">${cook('serve','-24 -116 66 120')}</div><h1>Well cooked</h1><p class="sub">${escH(r.title)}</p></div><label class="field"><span>A note for next time</span><textarea class="in" id="pnote" maxlength="400" placeholder="A little more salt. Five minutes less.">${escH(doneNote)}</textarea></label><label class="btn full">${ic('image')}<span id="pphl">${donePhoto?'Photo added':'Add a photo'}</span><input type="file" id="pph" accept="image/*" hidden></label>${tog(!!el._share,'Share it at the table','pshare')}`;
  foot=`<div class="island"><button class="b" data-a="pprev" aria-label="Back to the last step">${ic('back',2)}</button><button class="nx" data-a="pdone" style="flex:1">${ic('check',2.2)}Save and close</button></div>`}
 $('.pbody',el).innerHTML=`<div class="pstep ${playDir}">${body}</div>`;$('.pbody',el).scrollTop=0;$('.pfoot',el).innerHTML=foot;
 $('.spotnav',el).innerHTML=`<button class="btn ghost" data-a="pprev">${ic('back')}Back</button><button class="btn ghost" data-a="pspot">Show all</button><button class="btn ghost" data-a="pnext">Next${ic('chevr')}</button>`;
 const note=$('#pnote',el);if(note){note.oninput=()=>doneNote=note.value;$('#pph',el).onchange=async e=>{const f=e.target.files[0];if(!f)return;try{donePhoto=await shrink(f);$('#pphl').textContent='Photo added'}catch(x){toast('That picture could not be read')}}}
 playTick();animScan();say(spoken)}
const stepTimer=()=>S.timers.find(t=>t.ref===`play:${S.play.id}:${S.play.step}`);
function playTick(){const b=$('#ptm');if(!b||!S.play)return;const r=recipe(S.play.id),s=r.steps[S.play.step-1];if(!s)return;const t=stepTimer();
 const h=t?(t.done?ic('check')+'Time':ic(t.left?'play':'pause')+clock(timerLeft(t))):ic('timer')+(s.m?dur(s.m):'Timer');b.classList.toggle('run',!!t&&!t.left);if(b._h!==h){b.innerHTML=h;b._h=h}
 b.setAttribute('aria-label',t?(t.done?'Timer finished, clear it':t.left?'Resume timer':'Pause timer'):'Start a timer for this step')}
ACT.ptimer=()=>{const r=recipe(S.play.id),s=r.steps[S.play.step-1],t=stepTimer();
 if(!t){if(!s.m){ACT.newtimer();return}addTimer(`${r.title}, step ${S.play.step}`,s.m,`play:${S.play.id}:${S.play.step}`);beep([660],.1)}
 else if(t.done)S.timers=S.timers.filter(x=>x!==t);else if(t.left){t.end=NOW()+t.left*1000;t.left=0}else t.left=Math.max(1,(t.end-NOW())/1000);save();playTick()};
ACT.pnext=()=>{if(!S.play)return;const n=recipe(S.play.id).steps.length;if(S.play.step>n)return;S.play.step++;playDir='fwd';save();buzz(18);playStep()};
ACT.pprev=()=>{if(!S.play||S.play.step<=0)return;S.play.step--;playDir='bwd';save();playStep()};
ACT.pgot=x=>{ACT_got(S.play.id,+x);const y=$('#play .pbody').scrollTop;playDir='';playStep();$('#play .pbody').scrollTop=y};
function ACT_got(id,x){const d=new Set((S.ws['got:'+id]||{}).d||[]);d.has(x)?d.delete(x):d.add(x);S.ws['got:'+id]={d:[...d]};save()}
ACT.pspeak=()=>{S.speak=!S.speak;save();toast(S.speak?'Reading aloud':'Quiet');playDir='';playStep()};
ACT.pspot=()=>{const el=$('#play');if(!el||S.play.step<1||S.play.step>recipe(S.play.id).steps.length){toast('Spotlight works on the steps');return}const on=!el.classList.contains('spot');el.classList.toggle('spot',on);el.classList.remove('flipped');spotAuto=false};
/* turning the phone upside down: only the words stay, lit, and turned to face you */
function onTilt(e){const el=$('#play');if(!el||e.beta==null||!S.play)return;const n=recipe(S.play.id).steps.length;if(S.play.step<1||S.play.step>n)return;
 if(e.beta<-40&&!el.classList.contains('flipped')){spotAuto=!el.classList.contains('spot');el.classList.add('spot','flipped')}
 else if(e.beta>20&&el.classList.contains('flipped')){el.classList.remove('flipped');if(spotAuto)el.classList.remove('spot')}}
async function startTilt(){try{if(typeof DeviceOrientationEvent==='undefined')return false;if(DeviceOrientationEvent.requestPermission){const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted')return false}addEventListener('deviceorientation',onTilt);tilt=true;return true}catch(e){return false}}
function stopTilt(){removeEventListener('deviceorientation',onTilt);tilt=false}
ACT.ptilt=async()=>{if(tilt){stopTilt();S.flip=false;toast('Flip is off')}else{const ok=await startTilt();S.flip=ok;toast(ok?'Turn the phone upside down for spotlight':'Motion is not available. Use the moon button.')}save();playDir='';playStep()};
function closePlay(){const el=$('#play');if(!el)return;el.remove();document.body.style.overflow='';$('#view').inert=false;$('#tabs').inert=false;stopTilt();awake(false);say('');pill();refresh()}
ACT.pclose=()=>{const p=S.play;if(p&&(p.step===0||p.step>recipe(p.id).steps.length))S.play=null;save();closePlay();if(S.play)toast('Kept your place')};
ACT.pshare=(x,y,el)=>{const pl=$('#play');pl._share=!pl._share;el.classList.toggle('on',pl._share);el.setAttribute('aria-checked',pl._share)};
ACT.pdone=async()=>{const el=$('#play'),r=recipe(S.play.id),share=el._share,note=doneNote.trim();let photo=null;
 if(donePhoto){photo=uid('ph');await IDB.set(photo,donePhoto)}
 S.cooked.push({r:r.id,at:NOW(),note,photo});S.timers=S.timers.filter(t=>!(t.ref||'').startsWith('play:'+r.id+':')||!t.done);
 for(const t of r.tech)S.practiced[t]=(S.practiced[t]||0)+1;
 if(share){S.posts.push({id:uid('post'),by:'me',at:NOW(),text:note||`I cooked ${r.title}.`,photo,w:[{k:'recipe',id:r.id}]})}
 delete S.ws['got:'+r.id];S.play=null;doneNote='';donePhoto=null;save();closePlay();toast(share?'Saved and shared':'Saved to your day');
 award('first');const map={bread:'bread',sauce:'sauce',dairy:'cheese'};if(map[r.topic])award(map[r.topic]);if(r.topic==='heat'||/steak|chicken|salmon|braise/.test(r.id))award('heat');if(share)award('share');if(CUTS.filter(c=>S.practiced[c.id]).length>=3)award('knife')};
/* photos are shrunk before they are kept */
function shrink(file,max=1280){return new Promise((res,rej)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.82))};img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('image'))};img.src=url})}
