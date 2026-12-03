/* ============ Selvedge for desktop ============
   Runs after the game. It does not change the game itself: it dresses the shell for a big screen.
   The rail gets the house name and mark, pages lay their sections side by side,
   and the keyboard can do what thumbs did. */
(function(){
const SECTIONS=['house','design','make','sell','show','aura'];
const $=s=>document.querySelector(s);
/* ---- the rail: mark, name, shortcut hints, a way back to the phone version ---- */
function rail(){const dock=$('#dock');if(!dock||dock.hidden)return;
 if(!$('#dbrand')){const b=document.createElement('div');b.id='dbrand';b.setAttribute('role','button');b.tabIndex=0;b.title='The house';b.onclick=()=>{try{tabs.house='home'}catch(e){}go('house')};dock.prepend(b)}
 const nm=(typeof S!=='undefined'&&S&&S.brand&&S.brand.name)||'Selvedge',b=$('#dbrand');
 if(b.dataset.n!==nm){b.dataset.n=nm;b.innerHTML=`<div class="m">${typeof gameMark==='function'?gameMark():''}</div><b>${nm.replace(/[<&>]/g,'')}</b><span>A fashion house</span>`}
 dock.querySelectorAll(':scope>button[data-go]').forEach(x=>{if(!x.querySelector('kbd')){const k=document.createElement('kbd');k.textContent=SECTIONS.indexOf(x.dataset.go)+1;x.appendChild(k);x.title=x.textContent.replace(/\d$/,'')+' ('+k.textContent+')'}});
 if(!$('#dfoot')){const f=document.createElement('div');f.id='dfoot';f.innerHTML=`<span class="kick">Shortcuts</span><div class="keys"><kbd>1–6</kbd><span>Sections</span><kbd>← →</kbd><span>Tabs</span><kbd>N</kbd><span>Next month</span><kbd>Esc</kbd><span>Close</span><kbd>⌘ S</kbd><span>Save a design</span></div><a href="index.html">Phone version →</a>`;dock.appendChild(f)}
 const nx=$('#next');if(nx&&!nx.querySelector('kbd')){const k=document.createElement('kbd');k.textContent='N';nx.appendChild(k)}}
/* ---- pages: each heading and what follows it becomes a block; blocks flow in columns ---- */
function columns(){const v=$('#views .view');if(!v)return;const root=v.firstElementChild;if(!root||root.dataset.dk)return;root.dataset.dk='1';
 let box=null;for(const c of [root,...root.children]){if(c.children&&[...c.children].some(x=>x.classList&&x.classList.contains('sec'))){box=c;break}}
 cards(root);for(const c of root.children)if(c.tagName==='DIV'&&!c.className)cards(c);
 if(!box)return;const kids=[...box.children],first=kids.findIndex(x=>x.classList.contains('sec')),blocks=[];let cur=null;
 kids.slice(first).forEach(k=>{if(k.classList.contains('sec')){cur=[k];blocks.push(cur)}else if(cur)cur.push(k)});
 if(blocks.length<2)return;const cols=document.createElement('div');cols.className='dcols'+(blocks.length>=5?' d3':'');
 blocks.forEach(bl=>{const d=document.createElement('div');d.className='dblk';bl.forEach(x=>d.appendChild(x));cols.appendChild(d)});box.appendChild(cols)}
/* three or more cards in a row of the page sit side by side */
function cards(box){const kids=[...box.children];let run=[];const flush=()=>{if(run.length>=3){const g=document.createElement('div');g.className='dcards'+(run.length===4?' n4':'');run[0].before(g);run.forEach(x=>g.appendChild(x))}run=[]};
 kids.forEach(k=>{if(k.classList&&k.classList.contains('card'))run.push(k);else flush()});flush()}
let queued=false;const tidy=()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;obs.disconnect();try{rail();columns()}catch(e){console.warn(e)}watch()})};
const obs=new MutationObserver(tidy);const watch=()=>{const vs=$('#views');if(vs)obs.observe(vs,{childList:true,subtree:true});const d=$('#dock');if(d)obs.observe(d,{attributes:true,attributeFilter:['hidden']})};
watch();setTimeout(tidy,300);
/* ---- the keyboard ---- */
document.addEventListener('keydown',e=>{const t=e.target,typing=t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable);
 const modalOpen=$('#modal')&&!$('#modal').hidden,studio=$('#studio'),sheet=$('#sheet.on'),press=sel=>{const b=document.querySelector(sel);if(b){b.click();return true}return false};
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='s'){if(studio){e.preventDefault();press('#studio [data-act=stsave]')}return}
 if(e.key==='Escape'){if(modalOpen){const c=[...document.querySelectorAll('#modal [data-act=cm]')];const cancel=c.find(b=>/cancel/i.test(b.textContent))||(c.length===1?c[0]:null);if(cancel)cancel.click();return}
  if(sheet){try{closeSheet()}catch(x){}return}if(studio){press('#studio [data-act=stclose]');return}if(typing)t.blur();return}
 if(typing||e.metaKey||e.ctrlKey||e.altKey||modalOpen||studio||sheet||$('#creator')||$('.runway')||$('.mag'))return;
 if(/^[1-6]$/.test(e.key)&&!$('#dock').hidden){e.preventDefault();go(SECTIONS[+e.key-1]);return}
 if(e.key==='n'||e.key==='N'){if(!$('#top').hidden){e.preventDefault();press('#next')}return}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const tb=[...document.querySelectorAll('#views .view .tabs button')];const i=tb.findIndex(b=>b.classList.contains('on'));if(i<0)return;const j=i+(e.key==='ArrowRight'?1:-1);if(tb[j]){e.preventDefault();tb[j].click()}}
});
})();
