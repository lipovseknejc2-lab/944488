/* whole journeys, checked by their results */
const {open,URL_}=require('./lib');const fs=require('fs');
let ok=0;const bad=[];const check=(c,n)=>c?ok++:bad.push(n);
(async()=>{
 /* 1. a brand new person */
 let {browser,p,errs}=await open({seed:false});const w=t=>p.waitForTimeout(t);const E=c=>p.evaluate(c);const tap=async s=>{if(!s.startsWith('#sheet')&&await p.evaluate(()=>document.querySelector('#sheet [data-a=close].primary')&&/New patch/.test(document.querySelector('#sheet').textContent)))await p.evaluate(()=>closeSheet(true));return p.click(s,{timeout:5000})};
 await w(5200);check(!(await p.$('#splash')),'splash leaves by itself');
 await tap('[data-a=obnext]');await tap('[data-a=obnext]');check(await E('ob.step')===1,'name is required');
 await p.fill('#on','Nejc Test');await tap('[data-a=obface][data-x="3"]');check(await p.inputValue('#on')==='Nejc Test','name survives choosing a look');
 await tap('[data-a=obnext]');await tap('[data-a=oblevel][data-x=Chef]');await tap('[data-a=obnext]');await tap('[data-a=oblike][data-x=ferment]');await tap('[data-a=obnext]');await w(700);
 check(await E('S.me.handle')==='nejc.test'&&await E('S.me.level')==='Chef','account created');check(await E("S.pins.includes('topic:ferment')"),'interest pinned');
 await p.reload();await w(3500);check(await E('S.me&&S.me.name')==='Nejc Test','account survives a reload');await E("document.querySelector('#splash')?.remove()");
 /* 2. write a recipe, with the kitchen check */
 await tap('#tabs [data-x=cook]');await tap('[data-a=newrecipe]');await p.fill('[data-f=title]','Chicken stew');await p.fill('[data-i="0"][data-k="0"]','600');await p.fill('[data-i="0"][data-k="2"]','chicken thighs');await p.fill('[data-i="1"][data-k="0"]','200');await p.fill('[data-i="1"][data-k="2"]','onions');
 await p.fill('[data-s="0"][data-k="t"]','Brown the chicken.');await p.fill('[data-s="1"][data-k="t"]','Simmer gently.');await p.fill('[data-s="1"][data-k="m"]','30');
 check((await p.textContent('#chk')).includes('74'),'chicken needs 74 degrees');await p.fill('[data-s="1"][data-k="temp"]','74');check((await p.textContent('#chk')).includes('Passes'),'check passes with 74');
 await tap('[data-a=dsave]');await w(400);check(await E('S.mine.length===1&&route.name==="recipe"'),'recipe saved and opened');
 await tap('[data-a=save]');check(await E('S.saved.length')===1,'saved');await tap('[data-a=serv][data-y="1"]');check((await p.textContent('.ing .a')).trim()==='900 g','servings scale 600 to 900');
 await tap('[data-a=toshop]');check(await E('S.shop.length')===2,'to shopping list');await tap('[data-a=editrecipe]');await p.fill('[data-f=title]','Chicken stew two');await tap('[data-a=dsave]');await w(300);check(await E('S.mine.length===1&&S.mine[0].title==="Chicken stew two"'),'edit keeps one copy');
 /* 3. play mode all the way, with a timer, spotlight and flipping */
 await p.press('.slide[data-slide=play]','Enter');await w(900);await tap('#play .island [data-a=pnext]');await tap('#play .island [data-a=pnext]');await tap('#ptm');check(await E('S.timers.length')===1,'step timer starts');await w(1800);const tm=await p.textContent('#ptm');check(/29:5/.test(tm),'step timer counts down, saw '+tm);
 await tap('#play [data-a=pspot]');check(await E("document.querySelector('#play').classList.contains('spot')"),'spotlight on');check(await p.isVisible('.sp-nav'),'spot controls visible');check(!(await p.isVisible('.island')),'island hidden in spotlight');await tap('.sp-nav [data-a=pspot]');
 await E("onTilt({beta:-75})");check(await E("['spot','flipped'].every(c=>document.querySelector('#play').classList.contains(c))"),'upside down turns the words');await E("onTilt({beta:60})");check(await E("!document.querySelector('#play').classList.contains('spot')"),'upright brings controls back');
 await tap('#play [data-a=pclose]');check(await E('!!S.play&&S.timers.length===1'),'place and timer kept');await tap('[data-a=tab][data-x=cook]');await tap('[data-a=resume]');check(await E('S.play.step')===2,'resumes on the same step');
 await tap('#play .island [data-a=pnext]');await p.fill('#pnote','More thyme');await p.setInputFiles('#pph',{name:'a.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAEklEQVR4nGP4z8DAwPCfgQEIAA/+Af/RBnGvAAAAAElFTkSuQmCC','base64')});await w(300);await tap('[data-a=pshare]');await tap('[data-a=pdone]');await w(900);
 check(await E('S.cooked.length===1&&S.posts.length===1&&!!S.posts[0].photo&&!S.play'),'finished, noted, shared with photo');check(await E('!!S.patches.first&&!!S.patches.share'),'patches sewn');await E('closeSheet(true)');
 /* patches queue up one after another; sew them all on, then keep them quiet for the rest */
 for(let k=0;k<3;k++){await w(1800);check(k>0||await E("!!document.querySelector('#sheet')"),'a patch is shown');await E('closeSheet(true)')}await E('award=id=>{if(!S.patches[id]){S.patches[id]=Date.now();save()}}');
 /* 4. a timer that ends */
 await E("addTimer('Egg',1)");await w(1800);check(await E('S.timers.find(t=>t.name==="Egg").done'),'timer finishes');check((await p.textContent('#timerpill')).includes('Done'),'pill says done');
 /* 5. sourdough all the way */
 await w(1500);await E('closeSheet(true)');
 await tap('#tabs [data-x=track]');await tap('[data-a=newtrack][data-x=starter_scratch]');await p.fill('#trn','Doughy');await p.press('.slide[data-slide=trgo]','Enter');await w(900);await w(300);
 for(let i=0;i<9;i++){await tap('[data-a=trdo]');if(await p.$('#trr'))await p.fill('#trr',String(30+i*10));await tap('#trok');await w(250)}await w(1000);await E('closeSheet(true)')
 check(await E('S.trackers[0].stage===8&&!S.trackers[0].done&&S.trackers[0].log.length===9'),'eight stages then daily care');check((await p.textContent('#view')).includes('Daily care'),'daily care shown');check(await E('!!S.patches.starter'),'starter patch');
 const ics=await E('icsFor(S.trackers[0])');check(ics.includes('BEGIN:VEVENT')&&(ics.match(/BEGIN:VEVENT/g)||[]).length===7&&ics.endsWith('END:VCALENDAR'),'calendar file');
 await tap('[data-a=trmore]');await tap('[data-a=trundo]');check(await E('S.trackers[0].log.length')===8,'undo a step');
 /* 6. ferment: salt and pH */
 await w(1500);await E('closeSheet(true)');
 await tap('#tabs [data-x=track]');await tap('[data-a=picktrack]');await tap('#sheet [data-a=newtrack][data-x=lacto]');await p.fill('#trg','800');await p.fill('#trp','2.5');check((await p.textContent('#trsalt')).startsWith('20.0'),'salt sum');await p.fill('#trp','0.5');await p.press('.slide[data-slide=trgo]','Enter');await w(900);check(await E('S.trackers.length')===1,'too little salt refused');await p.fill('#trp','2.5');await p.press('.slide[data-slide=trgo]','Enter');await w(900);await w(300);
 await tap('[data-a=trph]');await p.fill('#v','5.2');await tap('#ok');check((await p.textContent('#view')).includes('Above 4.6'),'high pH warns');await tap('[data-a=trph]');await p.fill('#v','3,6');await tap('#ok');check((await p.textContent('#view')).includes('At or below 4.6'),'comma pH read');
 await tap('#tabs [data-x=track]');await tap('[data-a=picktrack]');await tap('#sheet [data-a=newtrack][data-x=custom]');await p.fill('#trplan','Salt the cheese, 24\nTaste it, 0');await p.press('.slide[data-slide=trgo]','Enter');await w(900);await w(200);check(await E('S.trackers[0].plan.length')===2,'custom plan');
 for(let i=0;i<2;i++){await tap('[data-a=trdo]');await tap('#trok');await w(200)}check(await E('S.trackers[0].done'),'custom plan finishes');
 /* 7. social */
 await w(1500);await E('closeSheet(true)');
 await tap('#tabs [data-x=social]');await tap('[data-a=compose]');await tap('[data-a=cpost]');check(await E('route.name')==='compose','empty post refused');await p.fill('#ctext','<img src=x onerror=alert(1)> hello');
 await tap('[data-a=cwidget]');await tap('#pk_poll');await p.fill('#a','Soup or salad?');await p.fill('#b','Soup');await p.fill('#c','Salad');await tap('#wok');
 await tap('[data-a=cwidget]');await tap('#pk_file');await p.setInputFiles('#fi',{name:'plan.txt',mimeType:'text/plain',buffer:Buffer.from('hi')});await w(500);
 await tap('[data-a=cpost]');await w(700);check(await E('S.posts.length===2&&S.posts[1].w.length===2'),'post with poll and file');check(await E("!document.querySelector('#view img[src=x]')"),'text is only text');
 await tap('[data-a=wvote] >> nth=0');check((await p.textContent('#view')).includes('Your vote'),'poll vote');check((await p.getAttribute('a[download="plan.txt"]','href')).startsWith('data:'),'file can be saved');
 await tap('[data-a=comments] >> nth=0');await p.fill('#cmi','Yum');await p.press('#cmi','Enter');check((await p.textContent('#cml')).includes('Yum'),'comment');await tap('#sheet [data-a=close]');
 await tap('[data-a=like] >> nth=0');await tap('[data-a=keep] >> nth=0');await tap('[data-a=stab][data-x=saved]');check((await p.$$('article.post')).length===1,'saved post listed');
 await tap('[data-a=stab][data-x=feed]');await tap('[data-a=pinpost] >> nth=0');check(await E("S.home.some(h=>h.id==='card')"),'card pinned to Today');
 await tap('#tabs [data-x=today]');check(await E("!!document.querySelector('.wgrid .wg')"),'pinned card shows on Today');
 await tap('#tabs [data-x=social]');await tap('[data-a=stab][data-x=chats]');await tap('[data-a=go][data-x=chat]');await p.fill('#cin','Hello there');await p.press('#cin','Enter');await w(1600);check(await E("S.chats.find(c=>c.id===route.arg).msgs.length")===3,'chat and sample reply');
 await tap('[data-a=chatadd]');await tap('#ca1');await tap('#pk_temps');await w(300);check(await E("!!S.chats.find(c=>c.id===route.arg).msgs.find(m=>m.w)"),'card sent in chat');await w(1500);
 await tap('#tabs [data-x=social]');await tap('[data-a=stab][data-x=groups]');await tap('[data-a=newgroup]');await p.fill('#gn','Ferment club');await tap('.gm >> nth=0');await tap('#gok');await w(300);check(await E('route.name==="chat"&&S.chats[0].name==="Ferment club"'),'group made');
 /* 8. a recipe by link, as another phone would open it */
 const link=await E("linkFor({t:'recipe',r:{...recipe('kraut'),title:'Shared <b>kraut</b>',by:'Ana'}})");const before=await E('S.mine.length');
 await E(`importLink(${JSON.stringify(link.slice(link.indexOf('#')))})`);await tap('#addrec');await w(300);check(await E('S.mine.length')===before+1&&await E("!document.querySelector('#view h1 b')"),'recipe link imports safely');
 /* 9. look and settings */
 await tap('#tabs [data-x=today]');await tap('.thav');for(const s of['sky','butter','berry','mint'])await tap(`[data-a=skin][data-x=${s}]`);await tap('[data-a=theme][data-x=dark]');await w(500);check(await E("document.documentElement.dataset.theme")==='dark','dark theme');await tap('[data-a=theme][data-x=auto]');
 /* 10. backup, wipe, restore */
 const[dl]=await Promise.all([p.waitForEvent('download'),tap('[data-a=export]')]);const file=await dl.path();const backup=fs.readFileSync(file,'utf8');check(JSON.parse(backup).data.posts.length===2,'backup holds posts');
 await tap('[data-a=wipe]');await tap('#cfy');await w(500);check(await E('!S.me&&!!document.querySelector("#onb")'),'everything deleted');
 await p.setInputFiles('#obfile',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(backup)});await w(300);await tap('#cfy');await w(700);check(await E('S.me&&S.me.name==="Nejc Test"&&S.posts.length===2'),'backup restored');
 /* 11. home editing */
 await E('closeSheet(true)');await tap('#tabs [data-x=today]');await tap('[data-a=edit]');const n=await E('S.home.length');await tap('[data-a=hwdel] >> nth=0');check(await E('S.home.length')===n-1,'widget removed');await tap('[data-a=hwadd]');await tap('#sheet [data-a=hwput] >> nth=0');check(await E('S.home.length')===n,'widget added');const first=await E('S.home[0].id');await tap('[data-a=hwmove][data-y="1"] >> nth=0');check(await E('S.home[1].id')===first,'widget moved');const s0=await E('S.home[0].s');await tap('[data-a=hwsize] >> nth=0');check(await E('S.home[0].s')!==s0,'widget resized');await tap('[data-a=edit]');
 /* 12. every recipe and lesson and technique renders */
 const r=await E(`(()=>{const out=[];for(const r of RECIPES){go('recipe',r.id);ACT.play(r.id);S.play.step=0;for(let i=0;i<=r.steps.length+1;i++){S.play.step=i;playStep();if(/\\[\\d+\\]|undefined|NaN/.test(document.querySelector('#play').textContent))out.push(r.id+' step '+i)}S.play=null;closePlay();if(/\\[\\d+\\]|undefined|NaN/.test(document.querySelector('#view').textContent))out.push(r.id+' page')}
  for(const[v,l]of[['lesson',LESSONS],['tech',TECHS],['topic',TOPICS]])for(const x of l){go(v,x.id);if(/undefined|NaN/.test(document.querySelector('#view').textContent))out.push(v+' '+x.id)}return out})()`);
 check(!r.length,'all content renders: '+r.slice(0,5).join(', '));
 const t0=await E(`(()=>{let worst=['',0];for(const n of['today','learn','cook','track','social','you']){const a=performance.now();go(n);document.body.offsetHeight;const d=performance.now()-a;if(d>worst[1])worst=[n,d]}return worst})()`);console.log('slowest tab',t0[0],Math.round(t0[1])+' ms');check(t0[1]<150,'screens are quick');
 /* 13. this round: more recipes, dynamic recipes, ratings, filters, search, the starter you already have */
 await E("closeSheet(true);award=()=>{}");
 check(await E("RECIPES.length>=69&&['rouladen','potica','carbonara','brownbutter'].every(i=>recipe(i))&&RECIPES.filter(r=>r.country).length>=15"),'new recipes are there');
 await E("go('flavours')");await w(250);check(await E("document.querySelectorAll('#view .card.tile').length>=10"),'flavour profiles listed');await tap('[data-a=go][data-x=flavour] >> nth=0');await w(250);check(await E("route.name==='flavour'&&!!document.querySelector('.rcard')"),'a flavour opens its recipes');
 await E("draft=null;ACT.newrecipe()");await w(300);await p.fill('[data-f=title]','Timed beans');await p.fill('[data-i="0"][data-k="2"]','beans');await p.fill('textarea[data-s="0"]','Simmer for 15 minutes.');
 check(await E('draft.steps[0].m')===900&&await p.inputValue('[data-s="0"][data-k="m"]')==='15','the timer writes itself from the step');
 await p.fill('textarea[data-s="0"]','Stir.');check(await E('!draft.steps[0].m'),'and leaves again with the words');await p.fill('textarea[data-s="0"]','Rest 2 hours.');
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAIAAADwyuo0AAAAEklEQVR4nGP4z8AAR0gMGAsAmQsH+RB2yk8AAAAASUVORK5CYII=','base64'),pic={name:'a.png',mimeType:'image/png',buffer:png};
 await p.setInputFiles('#dcover',pic);await w(400);await p.setInputFiles('#dm0',pic);await w(400);check(await E("!!draft.cover&&draft.steps[0].media.kind==='photo'"),'cover and step photo kept');
 check(await E("(async()=>{const i=new Image();i.src=await IDB.get(draft.steps[0].media.key);await i.decode();return i.width===i.height})()"),'step photo is cut square');
 await p.fill('[data-f=letter]','From the old kitchen.');await tap('[data-a=dtag][data-y=christmas]');await tap('[data-a=dsave]');await w(500);
 check(await E("route.name==='recipe'&&S.mine[0].letter&&S.mine[0].occ[0]==='christmas'&&S.mine[0].steps[0].m===7200&&!!document.querySelector('#view .cover.present')&&!!document.querySelector('#view .letter')"),'dynamic recipe presents itself');
 const[rf]=await Promise.all([p.waitForEvent('download'),E('recipeFile(S.mine[0].id)')]);const file2=fs.readFileSync(await rf.path(),'utf8'),n0=await E('S.mine.length');await E(`openRecipeFile(${JSON.stringify(file2)})`);await w(400);await tap('#addrec');await w(400);
 check(await E('S.mine.length')===n0+1&&await E("(async()=>S.mine[0].cover!==S.mine[1].cover&&!!(await IDB.get(S.mine[0].cover))&&S.mine[0].rk===S.mine[1].rk)()"),'a recipe file carries its pictures');
 await E("openRecipeFile(JSON.stringify({app:'tamis-recipe',r:{title:'x<img src=x onerror=boom()>',ing:[[1,'g','a']],steps:[{t:'b',media:{key:'k'}}],cover:'k'},blobs:{k:'data:text/html;base64,AAAA'}}))");await w(300);check(await E("!document.querySelector('#sheet h2 img')&&!document.querySelector('#sheet .cover')"),'a bad recipe file brings nothing live');await E('closeSheet(true)');
 await E("go('recipe','potica')");await w(300);await tap('.rate [data-y="5"]');await w(200);check(await E("stats(recipe('potica')).mine===5&&route.arg==='potica'"),'rating stays on the page');
 await E("for(let i=0;i<2;i++)takeRating({k:'potica',n:5,rid:'f'+i,by:'Ana'})");await w(500);check(await E("knotsOf(recipe('potica'))===1"),'three good ratings earn one knot');
 await E("takeRating({k:'potica',n:4,rid:'f1',by:'Ana'})");check(await E("stats(recipe('potica')).count")===3,'one rating per person');
 await E("ACT.rate(S.mine[1].id,5)");check(await E("stats(S.mine[1]).count")===0,'own dish is not counted from its writer');
 await E("closeSheet(true);go('today',null,{tab:true})");await w(300);check(await E("!!document.querySelector('.spotaward')"),'a knotted dish comes round on Today');
 await E("go('cook',null,{tab:true})");await w(300);await tap('#fbtn');await tap('[data-a=fx][data-y=christmas]');await tap('[data-a=fxt][data-x=knots]');await tap('#sheet [data-a=sclose]');await w(300);
 check(await E("found().length===1&&found()[0].id==='potica'&&document.querySelector('#fbtn i').textContent==='2'"),'filters narrow the shelf');await tap('#fbtn');await tap('[data-a=fxclear]');await tap('#sheet [data-a=sclose]');check(await E('found().length>60'),'filters clear');
 await E("go('search')");await w(500);await p.fill('#sq','julienne');await w(200);check(await E("[...document.querySelectorAll('#sres h2')].some(h=>h.textContent==='Techniques')"),'search finds techniques');await p.fill('#sq','slovenia potica');await w(200);await tap('#sres .li >> nth=0');await w(300);check(await E("route.arg==='potica'"),'search opens the result');
 await E("go('track',null,{tab:true});ACT.newtrack('starter_have')");await w(500);await tap('#sheet #cok');await w(500);check(await E("S.trackers.some(t=>t.care)&&!!document.querySelector('#view .peak')"),'a three month old starter is tracked');
 check(!errs.length,'no script errors: '+errs.join(' / '));await browser.close();
 console.log(`flows: ${ok} passed, ${bad.length} failed`);bad.forEach(b=>console.log('  FAIL '+b));process.exit(bad.length?1:0)
})().catch(e=>{console.log(`flows: ${ok} passed before stopping`);bad.forEach(b=>console.log('  FAIL '+b));console.log(e.message.split('\n').slice(0,8).join('\n'));process.exit(1)});
