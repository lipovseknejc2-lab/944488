/* renders the home screen icons from the one true mark: node icons.js */
const {open}=require('./tests/lib');const path=require('path');const out=path.resolve(__dirname,'../../tamis');
(async()=>{const {browser,p,errs}=await open({w:512,h:512,seed:false});await p.evaluate(()=>{document.querySelector('#splash')?.remove();document.querySelector('#onb')?.remove();document.documentElement.dataset.theme='light'});
 for(const[name,size,scale,round]of[['icon-512.png',512,.86,false],['icon-192.png',192,.86,false],['apple-touch-icon.png',180,.84,false],['icon-maskable.png',512,.66,false]]){
  await p.setViewportSize({width:size,height:size});
  await p.evaluate(([size,scale])=>{document.querySelector('#ico')?.remove();const d=document.createElement('div');d.id='ico';d.style.cssText=`position:fixed;inset:0;z-index:999;display:grid;place-items:center`;
   d.style.background='#f4f1e8';
   const s=size*scale;d.innerHTML=`<div style="width:${s}px;height:${s}px;translate:0 ${size*.004}px;color:#17423b">${mark(100,{hoopC:'#17423b',domeC:'#ee7450',threadC:'#ee7450',stitch:true}).replace(/width="[^"]*"/,`width="${s}"`).replace(/height="[^"]*"/,`height="${s}"`)}</div>`;document.body.appendChild(d)},[size,scale]);
  await p.waitForTimeout(150);await p.screenshot({path:path.join(out,name),scale:'css'})}
 console.log(errs.join('\n')||'icons written');await browser.close()})();
