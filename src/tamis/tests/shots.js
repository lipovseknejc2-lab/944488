const {open}=require('./lib');
(async()=>{const dark=process.argv[2]==='dark',w=+(process.argv[3]||390),h=+(process.argv[4]||844);const {browser,p,errs}=await open({dark,w,h});
 const out='/tmp/tm';require('fs').mkdirSync(out,{recursive:true});const tag=(dark?'d':'l')+w;
 const snap=async n=>{await p.waitForTimeout(1100);await p.screenshot({path:`${out}/${tag}_${n}.png`})};
 const go=async(n,a)=>{await p.evaluate(([n,a])=>{closeSheet(true);stack=[];document.querySelector('#toast')?.remove();window.go(n,a)},[n,a])};
 await snap('today');
 await p.evaluate(()=>{S.home.push({id:'shop',s:1},{id:'temps',s:1},{id:'patches',s:2});S.home.find(w=>w.id==='trackers').s=3;refresh()});await p.evaluate(()=>scrollTo(0,500));await snap('today2');
 await p.evaluate(()=>{scrollTo(0,0);ACT.edit()});await snap('edit');await p.evaluate(()=>ACT.edit());
 for(const[n,a,f]of[['topic','knife'],['lesson','l1'],['tech','julienne'],['tech','brunoise','tech2'],['ruler'],['sources'],['recipe','kraut'],['recipe','umine','mine'],['shop'],['new'],['track'],['track1','tr1','tr1'],['track1','tr2','tr2'],['profile','s_lea'],['chat','c_bake'],['you'],['patches'],['posters'],['compose']]){await go(n,a);await snap(f||n)}
 await go('social');await p.evaluate(()=>scrollTo(0,300));await snap('feed2');
 await p.evaluate(()=>ACT.trdo('tr1'));await snap('weigh');await p.evaluate(()=>{closeSheet(true);ACT.timers()});await snap('timers');await p.evaluate(()=>{closeSheet(true);ACT.rail()});await snap('rail');
 await go('today');await p.evaluate(()=>ACT.play('focaccia'));await snap('play0');await p.evaluate(()=>ACT.pnext());await snap('play1');await p.evaluate(()=>{ACT.pnext();ACT.pnext()});await snap('play3');await p.evaluate(()=>ACT.pspot());await snap('spot');await p.evaluate(()=>{ACT.pspot();S.play.step=99;S.play.step=recipe('focaccia').steps.length+1;playStep()});await snap('done');
 console.log(errs.join('\n')||'no errors');await browser.close()})();
