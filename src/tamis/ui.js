/* ============ SLIDE TO START: a raised knob in a groove; drag it across and the track turns green ============ */
const slider=(label,act,x='',done='Here we go')=>`<div class="slide" role="slider" tabindex="0" aria-label="${escH(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-slide="${act}" data-sx="${escH(x)}" data-done="${escH(done)}" data-key="slide:${act}:${escH(x)}"><i class="sfill"></i><span class="stxt">${escH(label)}<em aria-hidden="true">${ic('chevr',2.4)}${ic('chevr',2.4)}${ic('chevr',2.4)}</em></span><span class="sdone" aria-hidden="true">${escH(done)}</span><span class="knob" aria-hidden="true"><b class="a">${ic('play')}</b><b class="b">${ic('check',2.6)}</b><i></i></span></div>`;
const slideMax=el=>el.clientWidth-$('.knob',el).offsetWidth-10;
function slideSet(el,k){const m=slideMax(el);el.style.setProperty('--x',f1(k*m)+'px');el.style.setProperty('--k',k.toFixed(3));el.setAttribute('aria-valuenow',Math.round(k*100))}
function slideDone(el){if(el.classList.contains('done'))return;el.classList.remove('drag');const ok=ACT[el.dataset.slide+'Check'];
 /* nothing turns green unless it can really start */
 if(ok&&!ok()){slideSet(el,0);el.classList.add('no');buzz(60);setTimeout(()=>el.classList.remove('no'),500);return}
 el.classList.add('done');slideSet(el,1);buzz([14,40,26]);beep([660,990],.08);
 setTimeout(()=>{const f=ACT[el.dataset.slide];if(f)f(el.dataset.sx);else $('#'+el.dataset.slide)?.click();setTimeout(()=>{if(el.isConnected){el.classList.remove('done');slideSet(el,0)}},700)},REDUCE.matches?0:420)}
let _sl=null;
addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('.slide');if(!el||el.classList.contains('done'))return;
 const knob=$('.knob',el),r=knob.getBoundingClientRect();
 /* you take hold of the knob; a tap elsewhere only shows which way it goes */
 if(e.clientX>r.right+28||e.clientX<r.left-28){el.classList.remove('hint');void el.offsetWidth;el.classList.add('hint');return}
 _sl={el,x:e.clientX,k:0};el.classList.add('drag');try{el.setPointerCapture(e.pointerId)}catch(x){}buzz(8)});
addEventListener('pointermove',e=>{if(!_sl)return;_sl.k=clamp((e.clientX-_sl.x)/slideMax(_sl.el),0,1);slideSet(_sl.el,_sl.k)},{passive:true});
const slideEnd=()=>{if(!_sl)return;const{el,k}=_sl;_sl=null;el.classList.remove('drag');if(k>.88)slideDone(el);else slideSet(el,0)};
addEventListener('pointerup',slideEnd);addEventListener('pointercancel',slideEnd);
addEventListener('keydown',e=>{const el=e.target.closest&&e.target.closest('.slide');if(el&&['Enter',' ','ArrowRight','End'].includes(e.key)){e.preventDefault();slideDone(el)}});

/* ============ THE SIDE KNOB: tap to open, hold to carry it to the other side ============ */
let _rd=null,_rquiet=0;
/* the knob steps aside when a slider is underneath it */
function railShy(){const r=$('#rail');if(!r||r.hidden||r.classList.contains('open'))return;const h=$('.handle',r);if(!h)return;const a=h.getBoundingClientRect();
 r.classList.toggle('shy',$$('#view .slide').some(s=>{const b=s.getBoundingClientRect();return b.top<a.bottom+8&&b.bottom>a.top-8}))}
addEventListener('scroll',railShy,{passive:true});
function railPlace(){setTimeout(railShy,40);const r=$('#rail');if(!r)return;const s=S.rail||{side:'right',y:52};r.classList.toggle('left',s.side==='left');r.style.top=clamp(s.y,18,80)+'%'}
function railLift(){if(!_rd||_rd.on)return;_rd.on=true;clearTimeout(_rd.t);railSet(false);buzz(24);const r=$('#rail');r.classList.add('lifted');
 const g=document.createElement('div');g.id='railgrab';g.innerHTML=`<i class="tg l"><span>${ic('back',2.2)}</span></i><i class="tg r"><span>${ic('chevr',2.2)}</span></i><div class="orb"><i></i><span></span></div><p>Slide to either side</p>`;document.body.appendChild(g);railMove(_rd.x,_rd.y)}
function railMove(x,y){const g=$('#railgrab');if(!g)return;const W=innerWidth,zone=x<W*.38?'l':x>W*.62?'r':'';
 /* near an edge the knob is pulled in, like a magnet */
 let ox=x;if(zone==='l')ox=x<W*.2?30:30+(x-W*.2)*.55;if(zone==='r')ox=x>W*.8?W-30:W-30-(W*.8-x)*.55;
 const o=$('.orb',g);o.style.translate=`${f1(ox)}px ${f1(clamp(y,90,innerHeight-120))}px`;o.dataset.z=zone;$$('.tg',g).forEach(t=>t.classList.toggle('on',!!zone&&t.classList.contains(zone)));
 if(zone&&zone!==_rd.zone)buzz(10);_rd.zone=zone;_rd.x=x;_rd.y=y}
function railDrop(){const d=_rd;_rd=null;if(!d)return;clearTimeout(d.t);if(!d.on)return;_rquiet=Date.now()+400;
 const side=d.x<innerWidth/2?'left':'right',y=clamp(d.y/innerHeight*100,18,80);S.rail={side,y:Math.round(y)};save();
 const g=$('#railgrab'),r=$('#rail');if(g){const o=$('.orb',g);o.classList.add('snap');o.style.translate=`${side==='left'?8:innerWidth-8}px ${f1(y/100*innerHeight)}px`;g.classList.add('bye');setTimeout(()=>g.remove(),420)}
 setTimeout(()=>{railPlace();r.classList.remove('lifted');r.classList.add('landed');setTimeout(()=>r.classList.remove('landed'),500)},REDUCE.matches?0:240)}
addEventListener('pointerdown',e=>{const h=e.target.closest&&e.target.closest('#rail .handle');if(!h)return;_rd={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,on:false};_rd.t=setTimeout(railLift,300);try{h.setPointerCapture(e.pointerId)}catch(x){}});
addEventListener('pointermove',e=>{if(!_rd)return;if(!_rd.on){if(Math.hypot(e.clientX-_rd.x0,e.clientY-_rd.y0)>14){_rd.x=e.clientX;_rd.y=e.clientY;railLift()}return}e.preventDefault();railMove(e.clientX,e.clientY)},{passive:false});
addEventListener('pointerup',railDrop);addEventListener('pointercancel',railDrop);
addEventListener('click',e=>{if(Date.now()<_rquiet&&e.target.closest('#rail,#railgrab')){e.stopPropagation();e.preventDefault()}},true);
addEventListener('contextmenu',e=>{if(e.target.closest('#rail,.slide'))e.preventDefault()});

/* ---- the words that matter in a step: times and heat, set apart by hand ---- */
const KEYRE=/\b(?:(?:rest|leave|wait|simmer|bake|cook|chill|proof|prove|knead|boil|whisk|stir|roast|fry|steam|soak|sear|blanch|cool|stand|marinate|rise|brown|braise|toast|reduce|strain|ferment)(?:\s+(?:it|them))?(?:\s+(?:for|at|to))?\s+(?:about\s+|around\s+|another\s+|at least\s+)?)?\d+(?:[.,]\d+)?(?:\s*(?:to|-|–)\s*\d+(?:[.,]\d+)?)?\s*(?:seconds?|minutes?|hours?|days?|weeks?|°\s?C)(?![a-z])/gi;
const keyWords=html=>html.replace(KEYRE,m=>`<em class="key">${m}</em>`);
