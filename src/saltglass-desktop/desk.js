/* ===================================================================
   SALTGLASS FOR DESKTOP · the shell
   The dock becomes a side rail with the house mark, pages lay their
   sections side by side, and the keyboard can do what thumbs did.
   =================================================================== */
(function(){
const SECTIONS=['island','floor','lab','winery','atelier','market','aura'];
const NAMES={island:'Island',floor:'Floor',lab:'Lab',winery:'Winery',atelier:'Atelier',market:'Market',aura:'Aura'};window.DESKUI={SECTIONS,NAMES};
function rail(){const dock=$('#dock');if(!dock||dock.hidden||!S)return;
 if(!$('#dbrand')){const b=document.createElement('div');b.id='dbrand';b.setAttribute('role','button');b.tabIndex=0;b.title='The island';b.onclick=()=>go('island');dock.prepend(b)}
 const b=$('#dbrand'),key=S.house+'|'+JSON.stringify(S.brand.logo||'').length;
 if(b.dataset.n!==key){b.dataset.n=key;b.innerHTML=`<div class="m">${logoSVG()}</div><b>${esc(S.house)}</b><span>${esc(S.island)} · spirits &amp; wine</span>`}
 dock.querySelectorAll(':scope>button[data-go]').forEach(x=>{const k=x.dataset.go;const sp=x.querySelector("span");if(!x.querySelector("svg")||!sp||sp.textContent!==NAMES[k])x.innerHTML=(IC[k]||'')+`<span>${NAMES[k]}</span>`;if(!x.querySelector('kbd')){const kb=document.createElement('kbd');kb.textContent=SECTIONS.indexOf(k)+1;x.appendChild(kb);x.title=NAMES[k]+' ('+kb.textContent+')'}});
 if(!$('#dfoot')){const f=document.createElement('div');f.id='dfoot';f.innerHTML=`<span class="kick">Shortcuts</span><div class="keys"><kbd>1–7</kbd><span>Sections</span><kbd>← →</kbd><span>Tabs</span><kbd>N</kbd><span>Next month</span><kbd>Esc</kbd><span>Close</span><kbd>⌘ S</kbd><span>Save a design</span></div><a href="index.html">Phone version →</a>`;dock.appendChild(f)}
 const nx=$('#next');if(nx&&!nx.querySelector('kbd')){const k=document.createElement('kbd');k.textContent='N';nx.appendChild(k)}}
/* each heading and what follows it becomes a block; blocks flow in columns */
function cards(box){const kids=[...box.children];let run=[];const flush=()=>{if(run.length>=3){const g=document.createElement('div');g.className='dcards'+(run.length===4?' n4':'');run[0].before(g);run.forEach(x=>g.appendChild(x))}run=[]};
 kids.forEach(k=>{if(k.classList&&k.classList.contains('card')&&!k.classList.contains('nogroup'))run.push(k);else flush()});flush()}
function columns(){const v=$('#views .view:last-child');if(!v||v.dataset.dk)return;v.dataset.dk='1';if(v.querySelector('.wfull'))return;
 const roots=[v,...v.children].filter(x=>x.children);for(const r of roots)cards(r);
 let box=null;for(const c of [v,...v.querySelectorAll(':scope>div,:scope>div>div')]){if([...c.children].filter(x=>x.classList&&x.classList.contains('sec')).length>=2){box=c;break}}
 if(!box)return;const kids=[...box.children],first=kids.findIndex(x=>x.classList.contains('sec')),blocks=[];let cur=null;
 kids.slice(first).forEach(k=>{if(k.classList.contains('sec')){cur=[k];blocks.push(cur)}else if(cur)cur.push(k)});
 if(blocks.length<2)return;const cols=document.createElement('div');cols.className='dcols'+(blocks.length>=5?' d3':'');
 blocks.forEach(bl=>{const d=document.createElement('div');d.className='dblk';bl.forEach(x=>d.appendChild(x));cols.appendChild(d)});box.appendChild(cols)}
AFTER.push(()=>{try{rail();columns()}catch(e){console.warn(e)}});
{const _sa=startApp;startApp=function(){_sa();rail()}}
const obs=new MutationObserver(()=>{if(!$('#dock').hidden)rail()});obs.observe($('#dock'),{attributes:true,attributeFilter:['hidden']});
document.addEventListener('keydown',e=>{const t=e.target,typing=t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable);
 const modalOpen=!$('#modal').hidden,studio=$('#studio')||$('#wstudio'),sheet=$('#sheet.on'),press=sel=>{const b=document.querySelector(sel);if(b){b.click();return true}return false};
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='s'){if(studio){e.preventDefault();press('#studio [data-act=edsave],#wstudio [data-act=wsave]')}return}
 if(e.key==='Escape'){if(modalOpen){const c=[...document.querySelectorAll('#modal [data-act=cm]')];const cancel=c.find(b=>/cancel|close|not now/i.test(b.textContent))||(c.length===1?c[0]:null);if(cancel)cancel.click();return}
  if(sheet){closeSheet();return}if($('#wstudio')){press('#wstudio [data-act=wclose]');return}if($('#studio')){press('#studio [data-act=edclose]');return}if(typing)t.blur();return}
 if(typing||e.metaKey||e.ctrlKey||e.altKey||modalOpen||studio||sheet||$('#creator')||!S)return;
 if(/^[1-7]$/.test(e.key)&&!$('#dock').hidden){e.preventDefault();go(SECTIONS[+e.key-1]);return}
 if(e.key==='n'||e.key==='N'){if(!$('#top').hidden){e.preventDefault();press('#next')}return}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const tb=[...document.querySelectorAll('#views .view:last-child .tabs button')];const i=tb.findIndex(b=>b.classList.contains('on'));if(i<0)return;const j=i+(e.key==='ArrowRight'?1:-1);if(tb[j]){e.preventDefault();tb[j].click()}}});
})();
/* first desktop run after playing on the phone: say where the house came from */
{const _sa2=startApp;startApp=function(){_sa2();try{if(localStorage.getItem('saltglass-desktop-from-phone')==='1'){localStorage.setItem('saltglass-desktop-from-phone','2');setTimeout(()=>toast(`${S.house} came over from your phone. Your phone game stays as it is.`,'gold'),1200)}}catch(e){}}}
