/* renders the home screen icons from the one true mark: node icons.js */
const {open}=require('./tests/lib');const path=require('path');const out=path.resolve(__dirname,'../../tamis');
(async()=>{const {browser,p,errs}=await open({w:512,h:512,seed:false});await p.evaluate(()=>{document.querySelector('#splash')?.remove();document.querySelector('#onb')?.remove();document.documentElement.dataset.theme='light'});
 for(const[name,size,scale,round]of[['icon-512.png',512,.84,false],['icon-192.png',192,.84,false],['apple-touch-icon.png',180,.82,false],['icon-maskable.png',512,.66,false]]){
  await p.setViewportSize({width:size,height:size});
  await p.evaluate(([size,scale])=>{document.querySelector('#ico')?.remove();const d=document.createElement('div');d.id='ico';d.style.cssText=`position:fixed;inset:0;z-index:999;display:grid;place-items:center;background:radial-gradient(circle at 22% 16%,#d6f3e4,transparent 62%),radial-gradient(circle at 88% 88%,#cbe6fa,transparent 60%),#f6f1e3`;
   const weave=`<svg width="${size}" height="${size}" viewBox="0 0 128 128" style="position:absolute;inset:0">${[...Array(43)].map((_,i)=>`<path d="M0 ${i*3+1}H128" stroke="#7a6a4a" stroke-width=".7" opacity="${i%2?.09:.055}"/><path d="M${i*3+1} 0V128" stroke="#7a6a4a" stroke-width=".7" opacity="${i%3?.07:.045}"/>`).join('')}</svg>`;
   const s=size*scale;d.innerHTML=weave+`<div style="position:relative;width:${s}px;height:${s}px;translate:0 ${-size*.005}px">${mark(100).replace(/width="[^"]*"/,`width="${s}"`).replace(/height="[^"]*"/,`height="${s}"`)}</div>`;document.body.appendChild(d)},[size,scale]);
  await p.waitForTimeout(150);await p.screenshot({path:path.join(out,name),scale:'css'})}
 console.log(errs.join('\n')||'icons written');await browser.close()})();
