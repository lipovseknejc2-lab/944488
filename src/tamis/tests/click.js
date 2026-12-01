/* The big check: every control on every screen is pressed, from a fresh copy of the same data. */
const {open,SEED}=require('./lib');
const SCREENS=[['today'],['today',null,'ACT.edit()'],['learn'],['flavours'],['flavour','smoke'],['topic','rolls'],['recipe','potica'],['search'],['today',null,"sq='roll';go('search')"],['cook',null,'ACT.filters()'],['recipe','potica','ACT.knots()'],['new',null,"draft=blank();draft.steps[0]={t:'Rest.',s:'rest',media:{key:'rmx',kind:'photo'}};draft.cover='rmx';IDB.mem.rmx='data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==';render(true)"],['today',null,"S.ratings.potica={o:{a:{n:5},b:{n:5},c:{n:5}}};render(true)"],['topic','knife'],['topic','bread'],['topic','ferment'],['lesson','l1'],['techs'],['tech','julienne'],['ruler'],['sources'],['cook'],['recipe','kraut'],['recipe','sourdough'],['recipe','umine'],['shop'],['new'],['track'],['track1','tr1'],['track1','tr2'],['social'],['social',null,"ACT.stab('chats')"],['social',null,"ACT.stab('groups')"],['social',null,"ACT.stab('saved')"],['compose'],['profile','s_lea'],['profile','me'],['chat','c_mira'],['chat','c_bake'],['you'],['patches'],['posters'],
 ['today',null,'ACT.rail()'],['today',null,'ACT.newtimer()'],['today',null,'ACT.timers()'],['today',null,'ACT.hwadd()'],['today',null,'ACT.picktrack()'],['today',null,"ACT.newtrack('lacto')"],['today',null,"ACT.newtrack('custom')"],['track1','tr1',"ACT.trdo('tr1')"],['track1','tr2',"ACT.trmore('tr2')"],['today',null,'ACT.editme()'],['social',null,"ACT.comments('post1')"],['recipe','kraut',"ACT.shareW('recipe','kraut')"],['chat','c_mira',"ACT.chatadd('c_mira')"],['chat','c_bake',"ACT.chatmore('c_bake')"],['compose',null,'ACT.cwidget()'],['today',null,'ACT.newchat()'],['today',null,'ACT.newgroup()'],['today',null,"ACT.play('focaccia')"],['today',null,"ACT.play('focaccia');ACT.pnext()"],['today',null,"ACT.play('steak');for(let i=0;i<4;i++)ACT.pnext()"],['today',null,"ACT.play('dal');for(let i=0;i<20;i++)ACT.pnext()"]];
(async()=>{const dark=process.argv[2]==='dark',w=+(process.argv[3]||390),h=+(process.argv[4]||844);const {browser,p,errs}=await open({dark,w,h});
 p.on('filechooser',()=>{});let total=0;const problems=[],small=new Set(),wide=new Set(),dead=new Set();
 const setup=async([n,a,code])=>{await p.evaluate(`(()=>{try{closeSheet(true);document.querySelector('#play')?.remove();document.querySelector('#toast')?.remove();document.body.style.overflow='';document.querySelector('#view').inert=false;document.querySelector('#tabs').inert=false}catch(e){}})()`);
  await p.evaluate(SEED);await p.evaluate(([n,a,code])=>{editing=false;dayOff=null;socialTab='feed';draft=null;comp={text:'',w:[],photo:null};chatText='';S.speak=false;Object.assign(F,{q:'',topic:'',level:0,veg:false,quick:false,box:'all'},FDEF);sq='';window.go(n,a);if(code)eval(code)},[n,a||null,code||null])};
 const list=()=>p.evaluate(()=>{const root=document.querySelector('#play')||document.querySelector('#sheet')||document;document.querySelectorAll('[data-ti]').forEach(e=>e.removeAttribute('data-ti'));return[...root.querySelectorAll('button,a[href],label.btn,select,input,textarea')].map((el,i)=>{el.dataset.ti=i;const r=el.getBoundingClientRect(),vis=r.width>0&&r.height>0&&getComputedStyle(el).visibility!=='hidden';return{i,vis,hidden:el.classList.contains('vh'),own:!!el.onclick||el.type==='submit',edit:!!el.closest('.editing .hw>.card'),rail:!!el.closest('#rail .handle'),tag:el.tagName,type:el.type,w:Math.round(r.width),h:Math.round(r.height),a:el.dataset.a||'',x:el.dataset.x||'',id:el.id,label:(el.getAttribute('aria-label')||el.textContent||el.placeholder||'').trim().slice(0,30),disabled:el.disabled}}).filter(e=>e.vis&&e.type!=='file'&&!e.hidden)});
 for(const sc of SCREENS.filter((_,i)=>i%+(process.argv[5]||1)===+(process.argv[6]||0))){const name=sc.filter(Boolean).join(' ');await setup(sc);await p.waitForTimeout(650);
  const over=await p.evaluate(()=>{const W=document.documentElement.clientWidth,out=[];for(const el of document.querySelectorAll('#view *,#sheet *,#play *')){if(el.closest('.chips.scroll,.bgwash,svg,.medal,#rail,.glow,.pstep.fwd'))continue;const r=el.getBoundingClientRect();if(r.width&&(r.right>W+1.5||r.left<-1.5)){out.push(el.tagName+'.'+el.className+' '+Math.round(r.left)+'..'+Math.round(r.right));if(out.length>2)break}}return out});
  if(over.length)wide.add(name+': '+over.join(' ; '));
  const els=await list(),seen=new Set();
  for(const e of els){const key=e.tag+e.a+e.x+e.label+e.id;if(seen.has(key)&&!e.a.startsWith('hw'))continue;seen.add(key);
   if(['BUTTON'].includes(e.tag)&&!e.disabled&&!e.rail&&(e.h<43.5||e.w<43.5))small.add(`${name}: ${e.a||e.id} "${e.label}" ${e.w}x${e.h}`);
   if(!e.a&&e.tag==='BUTTON'){if(!e.own)dead.add(name+': '+e.label)}
   if(['export','replay','obimport'].includes(e.a)&&sc[0]!=='you')continue;
   await setup(sc);await p.waitForTimeout(60);await list();const before=errs.length;
   try{const loc=p.locator(`[data-ti="${e.i}"]`).first();
    if(e.disabled||e.edit)continue;
    if(e.tag==='A'){const href=await loc.getAttribute('href');if(href!==null&&!/^(https:|data:)/.test(href))problems.push(name+' bad link '+href);total++;continue}
    if(e.tag==='SELECT')await loc.selectOption({index:1},{timeout:1500});
    else if(e.tag==='INPUT'&&e.type==='range')await loc.fill('50');
    else if(e.tag==='INPUT'||e.tag==='TEXTAREA')await loc.fill('12',{timeout:1500});
    else await loc.click({timeout:2500});
    total++;await p.waitForTimeout(50);
    /* a second confirmation sheet gets pressed too */
    const c=await p.$('#cfy');if(c&&e.a!=='close'){await c.click({timeout:1500});total++;await p.waitForTimeout(50)}
    if(e.a&&!(await p.evaluate(a=>typeof ACT[a]==='function',e.a)))problems.push(name+' no handler for '+e.a);
   }catch(x){problems.push(`${name}: could not press ${e.a||e.id||e.tag} "${e.label}" (${x.message.split('\n')[0]})`)}
   if(errs.length>before){problems.push(`${name} / ${e.a||e.id} "${e.label}" -> ${errs[errs.length-1]}`)}
   const sp=await p.$('#splash');if(sp)await p.evaluate(()=>document.querySelector('#splash')?.remove());
   if(await p.$('#onb')){await p.evaluate(()=>document.querySelector('#onb').remove())}
  }
 }
 console.log(`pressed ${total} controls on ${SCREENS.length} screens (${dark?'dark':'light'} ${w}x${h})`);
 for(const[t,s]of[['PROBLEMS',problems],['WIDER THAN SCREEN',wide],['SMALL TARGETS',small],['DEAD BUTTONS',dead]]){const a=[...s];console.log(t+': '+a.length);a.slice(0,40).forEach(x=>console.log('  '+x))}
 console.log('script errors: '+errs.length);[...new Set(errs)].slice(0,10).forEach(e=>console.log('  '+e));await browser.close()})();
