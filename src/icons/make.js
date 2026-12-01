// Draws the Atelier and Atelier Plugins app icons from the mark: a lit mark on plain charcoal, nothing else.
// node src/icons/make.js   (needs playwright). Writes atelier/ and atelier-plugins/ icons.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..','..');
const art=fs.readFileSync(path.join(__dirname,'..','atelier','art.js'),'utf8');
const A=art.match(/const MARK_A='([^']+)'/)[1],B=art.match(/const MARK_B='([^']+)'/)[1],D=JSON.parse(art.match(/const MARK_DOT=(\[[^\]]+\])/)[1]),W=eval('('+art.match(/const MARK_W=(\{[^}]+\})/)[1]+')');
const HB='M13.4 34.4C18.6 32 22.8 31.4 26 31.4C31.4 31.4 36.6 32.8 41.4 30.8C43.4 30 45.2 27.8 45.6 25.6';
const BG='#191714',INK='#f8f2e8',CLAY='#f2926b';
function icon({hub=false,round=true,scale=.74}){const t=(56-56*scale)/2,end=hub?`<path d="${HB}" stroke="${CLAY}" stroke-width="${W.b}"/><rect x="41.2" y="16" width="8.8" height="8.6" rx="2.4" fill="${CLAY}" stroke="none"/><path d="M43.4 16V12.2M47.8 16V12.2" stroke="${CLAY}" stroke-width="${W.b*.62}"/>`:`<path d="${B}" stroke="${CLAY}" stroke-width="${W.b}"/><circle cx="${D[0]}" cy="${D[1]}" r="${W.r}" fill="${CLAY}" stroke="none"/>`;
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><defs><filter id="lit" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="b"/><feColorMatrix in="b" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 .5 0" result="glow"/><feOffset in="SourceAlpha" dy="1.1" result="o"/><feGaussianBlur in="o" stdDeviation="1.2" result="ob"/><feColorMatrix in="ob" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`+
 `<rect width="56" height="56" ${round?'rx="12.6"':''} fill="${BG}"/><g transform="translate(${t.toFixed(2)} ${(t+.6).toFixed(2)}) scale(${scale})" filter="url(#lit)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${A}" stroke="${INK}" stroke-width="${W.a}"/>${end}</g></svg>`}
(async()=>{const b=await chromium.launch(),p=await b.newPage();
 for(const [dir,hub] of [['atelier',false],['atelier-plugins',true]]){const out=path.join(R,dir);
  fs.writeFileSync(path.join(out,'icon.svg'),icon({hub}));
  for(const [f,size,o] of [['apple-touch-icon.png',180,{round:false}],['icon-192.png',192,{round:false}],['icon-512.png',512,{round:false}],['icon-maskable-512.png',512,{round:false,scale:.6}]]){
   await p.setViewportSize({width:size,height:size});await p.setContent(`<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>`+icon({hub,...o}));await p.screenshot({path:path.join(out,f)})}}
 await b.close()})();
