const {chromium,devices}=require('playwright');const D=__dirname+'/shots/';
const U='http://127.0.0.1:8812/atelier.html';let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
(async()=>{const b=await chromium.launch();
for(const theme of ['light','dark']){
const ctx=await b.newContext({...devices['iPhone 13'],colorScheme:theme});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/manifest|icon|404/i.test(m.text()))errs.push(m.text())});
const ev=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t),go=async h=>{await ev(h=>go(h),h);await W(450)},T=s=>s+' ('+theme+')';
await p.goto(U);await W(1700);
await p.click('#obS');await W(300);await p.fill('#obName','Nejc');await p.fill('#obSur','Lipovsek');await p.fill('#obMail','n@example.com');
await p.click('#obSt label:has-text("Working")');await p.fill('#obRole','Studio');await p.click('#obF button[type=submit]');await W(1300);
await ev(t=>{S.settings.theme=t;applyTheme();save()},theme);
// Today: day before and after
await go('today');const days=await ev(()=>[...document.querySelectorAll('[data-day]')].map(b=>b.dataset.day));const td=await ev(()=>today());
const past=days.filter(d=>d<td)[0],fut=days.filter(d=>d>td).slice(-1)[0];
if(past){await p.click(`[data-day="${past}"]`);await W(400);ok(await ev(()=>{const v=document.querySelector('.dayview');return v.classList.contains('fwd')&&v.lastElementChild.classList.contains('dvback')}),T('a past day puts Today on the right, arrow pointing right'));await p.screenshot({path:D+'a-past-'+theme+'.png'})}
if(fut){await p.click(`[data-day="${fut}"]`);await W(400);ok(await ev(()=>{const v=document.querySelector('.dayview');return!v.classList.contains('fwd')&&v.firstElementChild.classList.contains('dvback')}),T('a future day puts Today on the left'));await p.screenshot({path:D+'a-fut-'+theme+'.png'})}
// an old Guard 1.1 in a group: simulate a save from before
const gid=await ev(()=>S.groups[0].id);
await ev(gid=>{const st=PK.STARTERS.find(x=>x.id==='atelier.guard'),old=JSON.parse(JSON.stringify(st));old.ver='1.1';old.bots=old.bots.filter(b=>b.id!=='calm').map(b=>{const c={...b};delete c.rank;delete c.listen;delete c.types;return c});delete old.lists;old.changes=old.changes.slice(1);
 S.plugins=S.plugins||[];S.plugins.push(old);const g=G(gid);g.plugins=g.plugins||[];g.plugins.push({id:'iold',pid:'atelier.guard',on:true,store:{}});save()},gid);
const n=await ev(()=>plugStarterUp());ok(n===1,T('a starter with a new version is picked up'));
ok(await ev(gid=>{const i=G(gid).plugins.find(x=>x.id==='iold');return i.ver==='1.1'&&plugBehind(i)&&plugVer(i).ver==='1.1'&&plugOf('atelier.guard').ver==='2.0'},gid),T('the group keeps 1.1 until it updates'));
await go('g:'+gid);await W(300);
await go('group:'+gid);await W(300);ok(await p.isVisible('.plupd'),T('the group shows the update is ready'));await p.screenshot({path:D+'a-group-'+theme+'.png',fullPage:true});
await p.click('.plupd');await W(500);ok(await p.isVisible('.plnotes')&&(await p.textContent('.plnotes')).includes('Calm'),T('the dev notes show before updating'));await p.screenshot({path:D+'a-news-'+theme+'.png'});await ev(()=>closeSheet());await W(300);
await go('plugins');ok(await p.isVisible('.plupc'),T('the library lists updates ready'));await p.screenshot({path:D+'a-lib-'+theme+'.png'});
await go('plugin:atelier.guard');ok(await p.isVisible('.plupc')&&await p.isVisible('.plvtag.old'),T('the plugin page shows the new version and the old one per group'));await p.screenshot({path:D+'a-plug-'+theme+'.png',fullPage:true});
const y0=await ev(()=>route.k);await p.click('.plupc .btn.primary');await W(500);
ok(await ev(gid=>{const i=G(gid).plugins.find(x=>x.id==='iold');return i.ver==='2.0'&&!plugBehind(i)&&!(S.plOld&&S.plOld['atelier.guard'])},gid)&&await ev(()=>route.k)===y0,T('Update moves the group to 2.0, tidies the old copy and stays on the page'));
// now running 2.0: word list, mute, ranks
const cid=await ev(gid=>{const g=G(gid),ch=g.chs.find(c=>c.type==='talk');return chanChat(g,ch).id},gid);
await go('c:'+cid);
await ev(cid=>{const c=S.chats.find(x=>x.id===cid);sendMsg(c,'what an 1d1ot move')},cid);await W(900);
ok(await ev(cid=>{const c=S.chats.find(x=>x.id===cid),m=c.msgs.find(x=>x.text==='what an 1d1ot move');return!!(m.mod&&m.mod.words.includes('1d1ot'))},cid),T('Kind words blurs a word from its list, even written as 1d1ot'));
const ana=await ev(gid=>G(gid).members.find(x=>x!=='me'),gid),anaN=await ev(id=>person(id).name.split(' ')[0],ana);
await ev(([cid,n])=>{const c=S.chats.find(x=>x.id===cid);sendMsg(c,'/mute '+n+' 5')},[cid,anaN]);await W(900);
ok(await ev(([gid,id])=>!!gMuted(G(gid),id),[gid,ana]),T('/mute name 5 mutes a member'));
await ev(([cid])=>{const c=S.chats.find(x=>x.id===cid);sendMsg(c,'hello everyone')},[cid]);await W(2600);
ok(await ev(([cid,id])=>{const c=S.chats.find(x=>x.id===cid);const last=c.msgs.slice(-3);return!last.some(m=>m.from===id)},[cid,ana]),T('a muted teammate stays quiet'));
await p.screenshot({path:D+'a-chat-'+theme+'.png'});
// a bot cannot mute the owner
await ev(([gid])=>{const g=G(gid);plugAct(g,{name:'Calm',rank:'mod',bot:'calm',id:'x'},{t:'mute',who:'me',mins:5,ch:g.chs[0].id},{})},[gid]);
ok(await ev(([gid])=>!gMuted(G(gid),'me'),[gid]),T('no bot can mute the owner'));
await ev(([gid,id])=>{const g=G(gid);plugAct(g,{name:'X',rank:'mod',bot:'x',id:'x'},{t:'kick',who:id,ch:g.chs[0].id},{})},[gid,ana]);
ok(await ev(([gid,id])=>G(gid).members.includes(id),[gid,ana]),T('a moderator bot cannot remove members'));
await go('g:'+gid);await W(300);await ev(()=>{const b=document.querySelector('[onclick*="svMem"],.svmemb');})
ok(await ev(([gid])=>memPanel(G(gid)).includes('mutetag')&&memPanel(G(gid)).includes('rk-mod'),[gid]),T('members show who is muted and the bots their ranks'));
await ev(gid=>{const el=document.querySelector('#svMem');if(el)el.scrollIntoView()},gid);await p.screenshot({path:D+'a-mem-'+theme+'.png'});
// a plugin from the hub, sent twice with a new version
await ev(async()=>{const pl={f:'atelier-plugin',v:1,id:'ptest1',name:'Hello',desc:'Says hi',pic:{k:'spark'},size:'small',author:'Nejc',ver:'1.0',mode:'nodes',made:1,up:1,graph:{nodes:[{id:'n1',k:'command',x:0,y:0,p:{name:'hi'}},{id:'n2',k:'reply',x:300,y:0,p:{text:'Hi one'}}],links:[{id:'l1',a:'n1',ap:'next',b:'n2'}]}};plugKeep(PK.clean(pl),'test');plugAdd(S.groups[0].id,'ptest1');
 const p2=JSON.parse(JSON.stringify(pl));p2.ver='1.1';p2.graph.nodes[1].p.text='Hi two';p2.changes=[{v:'1.1',d:Date.now(),t:'Changed: the greeting.'}];plugKeep(PK.clean(p2),'test');save()});
await ev(cid=>{sendMsg(S.chats.find(x=>x.id===cid),'/hi')},cid);await W(900);
ok(await ev(cid=>S.chats.find(x=>x.id===cid).msgs.some(m=>m.from==='pl'&&m.text==='Hi one'),cid),T('a new version from the hub waits: the group still runs 1.0'));
await ev(gid=>{const i=G(gid).plugins.find(x=>x.pid==='ptest1');plugUpdate(gid,i.id)},gid);await ev(cid=>{sendMsg(S.chats.find(x=>x.id===cid),'/hi')},cid);await W(900);
ok(await ev(cid=>S.chats.find(x=>x.id===cid).msgs.some(m=>m.from==='pl'&&m.text==='Hi two'),cid),T('after Update it runs 1.1'));
ok(errs.length===0,T('no script errors '+errs.join(' | ')));await ctx.close()}
console.log(`\n${pass} passed, ${fail} failed`);await b.close()})();
