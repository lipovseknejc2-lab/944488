/* ===================================================================
   SALTGLASS · MARKS & CALM MENUS
   More logo kinds, new shapes, deeper controls (stroke, shadow, glow,
   mirror, bold, alignment, keyboard nudging, palette recolouring), the
   mark previewed where it will live, and menus that keep their place.
   =================================================================== */
/* ---------- menus keep their place ---------- */
{let lastV=null;const _r=render;render=function(anim){const v=$('#views .view:last-child');const same=lastV===view&&!!v;const st=same?v.scrollTop:0;_r(same?false:anim);lastV=view;if(same){const n=$('#views .view:last-child');if(n){n.scrollTop=st;requestAnimationFrame(()=>{n.scrollTop=st;requestAnimationFrame(()=>{n.scrollTop=st})})}}}}
{const _rf=refresh;refresh=function(){const v=$('#views .view:last-child');const st=v?v.scrollTop:0;const bd=$('#sheet.on .bd');const bs=bd?bd.scrollTop:0;_rf();const n=$('#views .view:last-child');const fix=()=>{if(n)n.scrollTop=st;const b2=$('#sheet.on .bd');if(b2&&bd)b2.scrollTop=bs};fix();requestAnimationFrame(()=>{fix();requestAnimationFrame(fix)})}}
{let lastT='';const _os=openSheet;openSheet=function(title,html,onMount,re){const sh=$('#sheet');const bd=sh.querySelector('.bd');const same=sh.classList.contains('on')&&lastT===title;const st=same?bd.scrollTop:0;_os(title,html,onMount,re);lastT=title;if(same){bd.scrollTop=st;requestAnimationFrame(()=>{bd.scrollTop=st})}}}
{const _cs=closeSheet;closeSheet=function(){_cs.apply(this,arguments)}}
{const _cr=crRender;crRender=function(){const el=$('#creator');const a=el?el.scrollTop:0;const b=el&&el.querySelector('.bd')?el.querySelector('.bd').scrollTop:0;_cr();const e2=$('#creator');if(e2){e2.scrollTop=a;const d=e2.querySelector('.bd');if(d)d.scrollTop=b}}}
{const _wr=wsRender;wsRender=function(full){const s=$('#wsstage');const st=s?s.scrollTop:0;const t=$('#wstools');const tt=t?t.scrollTop:0;_wr(full);const s2=$('#wsstage');if(s2)s2.scrollTop=st;const t2=$('#wstools');if(t2&&full)t2.scrollTop=tt}}
{const _er=edRender;edRender=function(){const s=$('#studio .stage');const st=s?s.scrollTop:0;_er();const s2=$('#studio .stage');if(s2)s2.scrollTop=st}}

/* ---------- new shapes for marks ---------- */
(function(){const bumps=(n,r1,r2)=>{let d='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+.5)/n*Math.PI*2;d+=(i?'L':'M')+(Math.cos(a)*r1).toFixed(1)+' '+(Math.sin(a)*r1).toFixed(1)+'L'+(Math.cos(b)*r2).toFixed(1)+' '+(Math.sin(b)*r2).toFixed(1)}return d+'Z'};
 const leaves=[];for(let i=0;i<22;i++){const a=-Math.PI/2+.42+i*(Math.PI*2-.84)/21;const x=Math.cos(a)*46,y=Math.sin(a)*46;leaves.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="4" transform="rotate(${(a*180/Math.PI+90+(i%2?25:-25)).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`)}
 Object.assign(SHAPE_K,{hex:'<path d="M0-54L47-27V27L0 54-47 27V-27Z"/>',hexo:'<path d="M0-54L47-27V27L0 54-47 27V-27Z" fill="none" stroke-width="4"/><path d="M0-45L39-22.5V22.5L0 45-39 22.5V-22.5Z" fill="none" stroke-width="1.2"/>',
  stamp:`<path d="${bumps(40,54,49)}"/>`,rope:'<circle r="52" fill="none" stroke-width="6" stroke-dasharray="6 3"/><circle r="43" fill="none" stroke-width="1.4"/>',wreath:leaves.join(''),
  deco:'<path d="M-46 50V-6A46 46 0 0 1 46-6V50" fill="none" stroke-width="3"/><path d="M-34 50V0A34 34 0 0 1 34 0V50M-22 50V6A22 22 0 0 1 22 6V50" fill="none" stroke-width="1.4"/><path d="M-56 50H56" fill="none" stroke-width="3"/>',
  mountains:'<path d="M-58 40L-18-30 2 2 22-22 58 40Z"/><path d="M-18-30L-8-12-14-8-22-14ZM22-22L30-8 24-6 18-12Z" fill="#fff" fill-opacity=".55"/>',
  swallow:'<path d="M-56 4C-30-6-14-6 0-20C6-30 18-34 26-28C20-24 18-18 22-14C34-14 46-20 58-34C52-14 40-2 22 2C14 8 8 14 4 30C-2 16-8 8-20 8C-30 8-44 8-56 4Z"/>',
  star8:'<path d="M0-56L10-24 40-40 24-10 56 0 24 10 40 40 10 24 0 56-10 24-40 40-24 10-56 0-24-10-40-40-10-24Z"/>',
  tri:'<path d="M0-50L50 40H-50Z" fill="none" stroke-width="4"/>',
  barrel:'<path d="M-34-50Q-48 0-34 50H34Q48 0 34-50Z" fill="none" stroke-width="4"/><path d="M-40-26H40M-40 26H40M-44-6H44M-44 6H44" fill="none" stroke-width="3"/>',
  grape2:'<g><circle cx="-14" cy="-6" r="10"/><circle cx="6" cy="-6" r="10"/><circle cx="26" cy="-6" r="10"/><circle cx="-4" cy="12" r="10"/><circle cx="16" cy="12" r="10"/><circle cx="6" cy="30" r="10"/><path d="M6-16Q8-36 26-46Q14-30 30-24Q12-24 6-16Z"/></g>',
  frame2:'<rect x="-52" y="-52" width="104" height="104" fill="none" stroke-width="3.5"/><rect x="-44" y="-44" width="88" height="88" fill="none" stroke-width="1.2"/>',
  cross:'<path d="M0-56L14-14 56 0 14 14 0 56-14 14-56 0-14-14Z"/><circle r="9" fill="#fff" fill-opacity=".5"/>',
  arch2:'<path d="M-40 56V-10A40 40 0 0 1 40-10V56Z" fill="none" stroke-width="3.5"/><path d="M-32 56V-8A32 32 0 0 1 32-8V56" fill="none" stroke-width="1.2"/>',
  ribbon2:'<path d="M-50-14H50V14H-50Z"/><path d="M-50-8L-62-8-56 4-62 16-44 16-44 14M50-8L62-8 56 4 62 16 44 16 44 14"/>',
  bars:'<path d="M-56-4H56M-56 4H56" fill="none" stroke-width="2"/>',
  oval2:'<ellipse rx="56" ry="38" fill="none" stroke-width="3.5"/><ellipse rx="48" ry="31" fill="none" stroke-width="1.2"/>',
  droplet:'<path d="M0-54C18-24 36-6 36 16A36 36 0 0 1-36 16C-36-6-18-24 0-54Z"/>',
  bottle2:'<path d="M-8-56H8V-34Q22-26 22-8V50Q22 56 16 56H-16Q-22 56-22 50V-8Q-22-26-8-34Z"/>'});
 ['hexo','rope','deco','tri','barrel','frame2','arch2','bars','oval2'].forEach(k=>STROKED.add(k));
 ['hex','hexo','stamp','rope','wreath','deco','mountains','swallow','star8','tri','barrel','grape2','frame2','cross','arch2','ribbon2','bars','oval2','droplet','bottle2'].forEach(k=>{if(!SHAPE_LIST.includes(k))SHAPE_LIST.push(k)})})();

/* ---------- more kinds of mark ---------- */
const MARK_KINDS=['Wax seal','Art deco','Hex badge','Wreath crest','Mountain estate','Swallow','Rope ring','Compass star','Cooperage','Grape arch','Ribbon crest','Wordmark','Stacked monogram','Maltese','Square frame','Modern triangle','Sun deco','Signature','Oval cartouche','Droplet','The bottle','Stamp & date'];
const T2=(txt,x,y,o={})=>Object.assign(T(txt,x,y,o),o.b?{b:1}:{},o.arc?{arc:o.arc}:{});
function markKind(i,name,pal){pal=pal||(S?S.brand.pal:['#1a0c10','#f3ead9','#c7a15a','#7a2433']);const n=name||(S?S.house:'Domaine');const w=n.trim().split(/\s+/);const I=(w[0]||'S').charAt(0).toUpperCase(),I2=(w[1]||w[0]||'S').charAt(0).toUpperCase();const a=pal[2],b=pal[1],c0=pal[0];const yr='Est. Y'+(S?Math.max(1,yearOf(S.month)):1);
 const P=[()=>[SH('stamp',100,92,1.25,a),T2(I+I2,100,92,{z:44,c:c0,f:'italiana'}),T2(n,100,170,{z:12,c:b,f:'mono',up:1,ls:4})],
  ()=>[SH('deco',100,86,1.15,a),T2(n,100,150,{z:26,c:b,f:'bebas',up:1,ls:5}),T2('Spirits & wine',100,172,{z:9,c:a,f:'mono',up:1,ls:5})],
  ()=>[SH('hexo',100,88,1.2,a),T2(I,100,88,{z:52,c:b,f:'bodoni'}),T2(n,100,170,{z:12,c:a,f:'mono',up:1,ls:4})],
  ()=>[SH('wreath',100,90,1.25,a),T2(I,100,92,{z:60,c:b,f:'script'}),T2(n,100,172,{z:13,c:b,f:'serif',up:1,ls:3})],
  ()=>[SH('mountains',100,80,.9,a),SH('bars',100,122,1,a),T2(n,100,146,{z:22,c:b,f:'syne',up:1,ls:2}),T2('Estate',100,168,{z:10,c:a,f:'mono',up:1,ls:6})],
  ()=>[SH('swallow',100,78,.95,a),T2(n,100,148,{z:28,c:b,f:'serif',it:1})],
  ()=>[SH('rope',100,88,1.15,a),T2(I,100,88,{z:44,c:b,f:'bodoni'}),T2(n,100,170,{z:12,c:a,f:'mono',up:1,ls:4})],
  ()=>[SH('star8',100,86,.95,a),T2(n,100,160,{z:20,c:b,f:'bodoni',up:1,ls:4})],
  ()=>[SH('barrel',100,82,.85,a),T2(n,100,150,{z:24,c:b,f:'bebas',up:1,ls:3}),T2('Cellars',100,172,{z:10,c:a,f:'mono',up:1,ls:6})],
  ()=>[SH('arch2',100,92,1.25,a),SH('grape2',100,104,.55,b),T2(n,100,180,{z:12,c:a,f:'mono',up:1,ls:4})],
  ()=>[SH('crest',100,78,.95,a),SH('ribbon2',100,138,1.25,a),T2(n,100,138,{z:13,c:c0,f:'bodoni',up:1,ls:2})],
  ()=>[T2(n,100,96,{z:34,c:b,f:'syne',b:1}),SH('line',100,124,.9,a),T2(yr,100,144,{z:10,c:a,f:'mono',up:1,ls:5})],
  ()=>[T2(I,86,90,{z:96,c:a,f:'italiana'}),T2(I2,116,104,{z:96,c:b,f:'italiana',o:.85}),T2(n,100,176,{z:12,c:b,f:'mono',up:1,ls:4})],
  ()=>[SH('cross',100,90,1,a),T2(I,100,90,{z:30,c:c0,f:'bodoni'}),T2(n,100,170,{z:13,c:b,f:'bodoni',up:1,ls:3})],
  ()=>[SH('frame2',100,100,1.4,a),T2(w[0]||n,100,90,{z:26,c:b,f:'bodoni',up:1,ls:2}),T2(w.slice(1).join(' ')||'House',100,118,{z:14,c:a,f:'serif',it:1})],
  ()=>[SH('tri',100,86,1,a),T2(I,100,98,{z:40,c:b,f:'sans'}),T2(n,100,168,{z:14,c:b,f:'sans',up:1,ls:5})],
  ()=>[SH('rays',100,104,1.1,a,{o:.8}),SH('circle',100,104,.42,c0),T2(n,100,170,{z:20,c:b,f:'italiana',up:1,ls:4})],
  ()=>[T2(n,100,96,{z:40,c:b,f:'script'}),SH('dline',100,130,.8,a),T2(yr,100,150,{z:9,c:a,f:'mono',up:1,ls:5})],
  ()=>[SH('oval2',100,100,1.45,a),T2(n,100,96,{z:22,c:b,f:'serif',it:1}),T2(yr,100,118,{z:9,c:a,f:'mono',up:1,ls:4})],
  ()=>[SH('droplet',100,84,.85,a),T2(I,100,94,{z:34,c:c0,f:'bodoni'}),T2(n,100,168,{z:14,c:b,f:'mono',up:1,ls:4})],
  ()=>[SH('bottle2',100,86,1,a),T2(I,100,100,{z:22,c:c0,f:'bodoni'}),T2(n,100,170,{z:14,c:b,f:'bodoni',up:1,ls:3})],
  ()=>[SH('stamp',100,96,1.35,a,{o:.2}),SH('ring',100,96,1.1,a),T2(n,100,90,{z:16,c:b,f:'bodoni',up:1,ls:2}),T2(yr,100,110,{z:10,c:a,f:'mono',up:1,ls:3})]];
 return{w:200,h:200,bg:c0,els:P[i%P.length]()}}

/* ---------- new properties: stroke, shadow, glow, mirror ---------- */
const FXDEFS='<defs><filter id="fxSh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity=".55"/></filter><filter id="fxGl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="fxIn" x="-10%" y="-10%" width="120%" height="120%"><feOffset dx="0" dy="1.4"/><feGaussianBlur stdDeviation=".8" result="o"/><feComposite in="SourceGraphic" in2="o" operator="over"/></filter></defs>';
{const _es=elSVG;elSVG=function(e,i,o={}){let g=_es(e,i,o);if(!e)return g;
 if(e.sw>0){const sc=String(e.sc||'#000000').startsWith('foil')?`url(#${e.sc})`:(e.sc||'#000000');const under=g.replace(/ data-el="\d+"/,'').replace(/<rect [^>]*fill="transparent"\/>/g,'').replace(/fill="(?!none)[^"]*"/g,`fill="${sc}"`).replace(/stroke="(?!none)[^"]*"/g,`stroke="${sc}"`);g=`<g filter="url(#fxE${Math.round(e.sw*2)})" pointer-events="none">${under}</g>${g}`}
 if(e.fl)g=`<g transform="translate(${e.x} ${e.y}) scale(-1 1) translate(${-e.x} ${-e.y})">${g}</g>`;
 if(e.fx&&e.fx!=='none')g=`<g filter="url(#${{shadow:'fxSh',glow:'fxGl',inset:'fxIn'}[e.fx]||'fxSh'})">${g}</g>`;return g}}
const fxNeed=els=>{const fx=(els||[]).some(e=>e&&e.fx&&e.fx!=='none');const ed=[...new Set((els||[]).filter(e=>e&&e.sw>0).map(e=>Math.round(e.sw*2)))];if(!fx&&!ed.length)return'';return(fx?FXDEFS:'')+(ed.length?`<defs>${ed.map(k=>`<filter id="fxE${k}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology operator="dilate" radius="${(k/2).toFixed(1)}"/></filter>`).join('')}</defs>`:'')};
{const _cv=canvasSVG;canvasSVG=function(C,o={}){const g=_cv(C,o);const d=fxNeed(C.els);return d?g.replace(/(<svg[^>]*>)/,'$1'+d):g}}
{const _bs=bottleSVG;bottleSVG=function(D,o={}){const g=_bs(D,o);const d=fxNeed(D&&D.els);return d?g.replace(/(<svg[^>]*>)/,'$1'+d):g}}

/* ---------- the studio: more marks, more control ---------- */
{const _et=edTools;edTools=function(){let h=_et();if(!ED)return h;const C=ED.C,e=C.els&&C.els[ED.sel];
 if(ED.kind==='logo'&&!e&&ED.mode==='decorate'){const cats=`<div class="kick" style="margin:6px 0 8px">More marks · ${MARK_KINDS.length} kinds</div><div class="mkgrid">${MARK_KINDS.map((n,i)=>`<button class="mkk" data-act="edlogo3" data-v="${i}" title="${esc(n)}">${canvasSVG(markKind(i,S.house,S.brand.pal))}<span>${esc(n)}</span></button>`).join('')}</div>`;
  h=h.replace('<p class="mut small">Tap anything',cats+'<p class="mut small">Tap anything')+markUseHTML(C)}
 if(e&&ED.mode==='decorate'&&['text','shape'].includes(e.t)){const adv=`<div class="card flat edadv"><div class="kick" style="margin-bottom:8px">More control</div>
  <div class="chips" style="margin-bottom:8px">${e.t==='text'?`<button class="chip ${e.b?'on':''}" data-act="edtog" data-v="b"><b>Bold</b></button>`:''}<button class="chip ${e.fl?'on':''}" data-act="edtog" data-v="fl">Mirror</button>${[['none','No effect'],['shadow','Shadow'],['glow','Glow'],['inset','Pressed']].map(([k,n])=>`<button class="chip ${(e.fx||'none')===k?'on':''}" data-act="edfx" data-v="${k}">${n}</button>`).join('')}</div>
  <div class="slab"><span>Edge</span><b class="mono" id="edSwV">${e.sw||0}</b></div><input type="range" id="edSw" min="0" max="8" step=".5" value="${e.sw||0}">${e.sw>0?`<div style="margin:2px 0 8px">${swatches(e.sc,'edsc')}</div>`:''}
  <div class="kick" style="margin:8px 0 6px">Line up with the canvas</div><div class="chips">${[['l','Left'],['cx','Centre'],['r','Right'],['t','Top'],['cy','Middle'],['b','Bottom']].map(([k,n])=>`<button class="chip" data-act="edalign" data-v="${k}">${n}</button>`).join('')}</div>
  <p class="mut small" style="margin:8px 0 0">Arrow keys nudge it, Shift for ten. Delete removes it, Ctrl or Cmd + D copies it, Ctrl or Cmd + Z undoes.</p></div>`;h=h.replace('<div class="slab"><span>Size</span></div>',adv+'<div class="slab"><span>Size</span></div>')}
 if(!e&&ED.mode==='decorate'&&(C.els||[]).length)h+=`<div class="card flat edadv"><div class="kick" style="margin-bottom:8px">The whole design</div><div class="chips"><button class="chip" data-act="edrecol" data-v="pal">Recolour with the house palette</button><button class="chip" data-act="edrecol" data-v="inv">Light on dark ↔ dark on light</button><button class="chip" data-act="edrecol" data-v="mono">One colour</button><button class="chip" data-act="edrecol" data-v="foil">Gold foil</button><button class="chip" data-act="edrecol" data-v="centre">Centre everything</button></div></div>`;
 return h}}
{const _ew=edWire;edWire=function(){_ew();const r=$('#edSw');if(r)r.oninput=()=>{const e=ED.C.els[ED.sel];if(!e)return;e.sw=+r.value;$('#edSwV').textContent=r.value;edRedraw()};if(r)r.onchange=()=>edRender()}}
ACT.edlogo3=d=>{edPush();const L=markKind(+d.v,S.house,S.brand.pal);ED.C.els=L.els;ED.C.bg=L.bg;ED.sel=-1;blip('tap');edRender()};
ACT.edfx=d=>{const e=ED.C.els[ED.sel];if(!e)return;edPush();e.fx=d.v;edRender()};
ACT.edsc=d=>{const e=ED.C.els[ED.sel];if(!e)return;edPush();e.sc=d.v;edRender()};
{const _tg=ACT.edtog;ACT.edtog=d=>{if(d.v==='b'||d.v==='fl'){const e=ED.C.els[ED.sel];if(!e)return;edPush();e[d.v]=e[d.v]?0:1;edRender();return}_tg(d)}}
ACT.edalign=d=>{const C=ED.C,e=C.els[ED.sel];if(!e)return;edPush();const W=C.w||200,H=C.h||200;const b=elBox(e),s=e.s||1;const hw=b.w*s/2,hh=b.h*s/2,m=W*.06;
 if(d.v==='l')e.x=m+hw;if(d.v==='r')e.x=W-m-hw;if(d.v==='cx')e.x=W/2;if(d.v==='t')e.y=m+hh;if(d.v==='b')e.y=H-m-hh;if(d.v==='cy')e.y=H/2;edRender()};
ACT.edrecol=d=>{const C=ED.C;edPush();const pal=S.brand.pal;const els=C.els||[];
 if(d.v==='pal'){let k=0;els.forEach(e=>{if(e.t==='text'||e.t==='shape'){e.c=[pal[2],pal[1],pal[3]][k%3];k++}});C.bg=pal[0]}
 if(d.v==='inv'){const bg=C.bg||pal[0];const light=c=>{const m=String(c||'').match(/^#(..)(..)(..)/);if(!m)return true;return(parseInt(m[1],16)*.3+parseInt(m[2],16)*.59+parseInt(m[3],16)*.11)>140};const isL=light(bg);C.bg=isL?pal[0]:pal[1];els.forEach(e=>{if((e.t==='text'||e.t==='shape')&&!String(e.c).startsWith('foil')&&light(e.c)===!isL)e.c=isL?pal[1]:pal[0]})}
 if(d.v==='mono'){els.forEach(e=>{if(e.t==='text'||e.t==='shape')e.c=pal[2]})}
 if(d.v==='foil'){els.forEach(e=>{if(e.t==='text'||e.t==='shape')e.c='foil-gold'})}
 if(d.v==='centre'){els.forEach(e=>{e.x=(C.w||200)/2})}
 blip('tap');edRender()};
document.addEventListener('keydown',e=>{if(!ED||!$('#studio'))return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;const el=ED.C.els&&ED.C.els[ED.sel];const mod=e.metaKey||e.ctrlKey;
 if(mod&&e.key.toLowerCase()==='z'){e.preventDefault();e.stopImmediatePropagation();ACT.edundo&&ACT.edundo();return}
 if(!el)return;if(mod&&e.key.toLowerCase()==='d'){e.preventDefault();e.stopImmediatePropagation();ACT.eddup&&ACT.eddup();return}
 if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();e.stopImmediatePropagation();ACT.eddel&&ACT.eddel();return}
 const st=e.shiftKey?10:1;const mv={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[e.key];if(mv){e.preventDefault();e.stopImmediatePropagation();if(!ED._nud){edPush();ED._nud=1;setTimeout(()=>{if(ED)ED._nud=0},800)}el.x=+(el.x+mv[0]).toFixed(1);el.y=+(el.y+mv[1]).toFixed(1);edRedraw()}},true);

/* ---------- the mark where it will live ---------- */
function markUseHTML(C){const L=canvasSVG(C);const pal=S.brand.pal;const mono=JSON.parse(JSON.stringify(C));mono.bg=null;(mono.els||[]).forEach(e=>{if(e.t==='text'||e.t==='shape')e.c=pal[0]});const M=canvasSVG(mono);
 const box=(lab,inner,bg,cls='')=>`<div class="mku"><div class="mkuv ${cls}" style="background:${bg}">${inner}</div><span>${lab}</span></div>`;
 return`<div class="card flat edadv"><div class="kick" style="margin-bottom:10px">Where it will live</div><div class="mkuse">${box('Cork top',`<div class="mkcork">${L}</div>`,'#3a2a1e')}${box('Label','<div class="mklab">'+M+'</div>','#f4ecd8')}${box('Website',`<div class="mkweb"><div>${L}</div><i></i><i></i><i></i></div>`,pal[0])}${box('In the glass',`<div class="mkemb">${M}</div>`,'#2e4a40')}${box('Tiny',`<div class="mktiny">${L}</div>`,'#0b1716')}${box('Wax seal',`<div class="mkwax">${M}</div>`,'#5a1620')}</div><p class="mut small" style="margin:8px 0 0">A good mark reads at every size: on a cork, a label, a screen and pressed into glass.</p></div>`}
