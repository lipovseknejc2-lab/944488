/* ================= SCENERY & MONUMENT BUILDERS ================= */
const GY=172;
function sky(d,o){o=o||{};const top=o.top==null?0:o.top,h=o.h||(o.night?AH:GY);
  if(o.night){d.flat(R(0,top,AW,h-top),PAL.night);if(o.band)d.wash([[-6,top+h*.55],[AW*.4,top+h*.5],[AW+6,top+h*.58],[AW+6,h+4],[-6,h+4]],PAL.night2,{o:.55,rim:false,amp:3});
    const r=artRng(o.seed||3),st=[];for(let i=0;i<(o.stars||46);i++)st.push([r()*AW,top+r()*(h-top)*.92,.3+r()*.8]);d.dots(st,{c:'#FFFDF3',op:.9});}
  else{const c=o.dusk?PAL.dusk:PAL.sky;d.flat(R(0,top,AW,h-top),PAL.sky2);d.wash([[-6,top-4],[AW+6,top-4],[AW+6,top+h*.34],[AW*.6,top+h*.42],[AW*.2,top+h*.36],[-6,top+h*.44]],c,{o:.55,rim:false,amp:3});}
  if(o.sun){const[x,y,rr]=o.sun;d.wash(E(x,y,rr*2.1,rr*2.1,22),o.dusk?'#F7B58A':'#FFF1C2',{o:.5,rim:false,amp:1.5});d.wash(E(x,y,rr,rr,18),o.dusk?'#E8673C':'#F6CF5B',{o:.95,amp:.6});d.ink(E(x,y,rr,rr,18),{close:1,curve:1,w:.7,c:o.dusk?'#B4452A':'#C99A2A',amp:.3});}
  if(o.clouds)o.clouds.forEach(([x,y,s])=>cloud(d,x,y,s));d.mark();}
function cloud(d,x,y,s){s=s||1;const p=[];[[-26,4],[-20,-4],[-8,-10],[6,-12],[18,-6],[26,2],[20,7],[-18,8]].forEach(([u,v])=>p.push([x+u*s,y+v*s]));d.wash(p,'#FFFFFF',{o:.9,amp:1.5*s});d.ink(p.slice(0,6),{w:.6,c:PAL.ink2,amp:.6});}
function ground(d,y,o){o=o||{};y=y||GY;const c=o.c||PAL.grass;d.wash([[-6,y+d.j(1)],[AW*.3,y-2+d.j(1)],[AW*.7,y+1],[AW+6,y-1],[AW+6,AH+6],[-6,AH+6]],c,{o:.9,amp:1.4});
  d.ink([[-2,y],[AW*.3,y-2],[AW*.7,y+1],[AW+2,y-1]],{w:1,amp:.8});
  if(o.tufts!==false)for(let i=0;i<(o.n||16);i++){const x=d.r()*AW,yy=y+4+d.r()*(AH-y-8);d.ink([[x-2,yy+2],[x,yy-2],[x+1,yy+2]],{w:.55,c:PAL.ink2,amp:.3,over:.3});}}
function hills(d,y,c,o){o=o||{};const p=[[-6,AH]],n=7;for(let i=0;i<=n;i++)p.push([i*AW/n,y-(o.h||14)*(.4+.6*Math.abs(Math.sin(i*1.7+(o.ph||0))))]);p.push([AW+6,AH]);d.wash(p,c||PAL.grass2,{o:o.o||.55,amp:2,rim:false});d.ink(p.slice(1,-1),{w:.7,c:PAL.ink2,amp:.8});}
function water(d,y0,y1,o){o=o||{};d.wash(R(-6,y0,AW+12,y1-y0),o.c||PAL.sea,{o:.85,amp:1.2});d.wash(R(-6,y0,AW+12,(y1-y0)*.35),'#FFFFFF',{o:.18,rim:false});
  for(let i=0;i<(o.n||14);i++){const x=d.r()*AW,y=y0+4+d.r()*(y1-y0-6),w=6+d.r()*10;d.ink([[x,y],[x+w*.5,y-1.5],[x+w,y]],{w:.55,c:'#FFFFFF',amp:.2,op:.9});d.ink([[x+2,y+2],[x+w*.5+2,y+.8],[x+w+2,y+2]],{w:.45,c:PAL.sea2,amp:.2,op:.6});}}
function mountain(d,x,base,w,h,o){o=o||{};const n=9,L=[],Rr=[];for(let i=0;i<=n;i++){const t=i/n;L.push([x-w/2+w/2*t+d.j(w*.02),base-h*Math.pow(t,1.1)+(i&&i<n?d.j(h*.05):0)]);}
  for(let i=n-1;i>=0;i--){const t=i/n;Rr.push([x+w/2-w/2*t+d.j(w*.02),base-h*Math.pow(t,1.15)+(i?d.j(h*.05):0)]);}const top=[x,base-h];const p=L.slice(0,-1).concat([top],Rr);
  d.wash(p,o.c||'#9AA3AC',{o:.95,amp:.8});const sh=[top].concat(Rr,[[x,base]]);d.wash(sh,o.sh||'#6E7882',{o:.45,rim:false,amp:.6});d.hatch(sh,{gap:2.6,op:.3,a:-62});
  if(o.snow!==false){const sl=o.snow||.32,sn=[top];for(let i=0;i<=6;i++){const t=i/6,yy=base-h*(1-sl)+Math.sin(i*2.1)*h*.04;sn.push([lerp(x+w*sl/2,x-w*sl/2,t),yy]);}d.wash(sn,PAL.snow,{o:1,amp:.5});}
  d.ink(L.slice(0,-1).concat([top]),{w:1.05,amp:.35,two:1});d.ink([top].concat(Rr),{w:1.05,amp:.35});
  for(let i=1;i<4;i++){const t=.25+i*.17;d.ink([lp(top,[x+w*.2*(i%2?1:-.6),base],t*.6),lp(top,[x+w*.18*(i%2?1:-.6),base],t)],{w:.5,c:PAL.ink2,amp:.4});}return top;}
function olive(d,x,y,s){s=s||1;const tr=[[x-2*s,y],[x-1*s,y-14*s],[x-4*s,y-22*s],[x+1*s,y-18*s],[x+3*s,y-24*s],[x+2*s,y-12*s],[x+3*s,y]];d.wash(tr,PAL.wood,{o:1,amp:.4});d.ink(tr,{close:1,curve:1,w:.7,amp:.2});
  const cr=E(x,y-28*s,15*s,10*s,16).map(([u,v],i)=>[u+(i%2?2:-1)*s,v+(i%3?1.5:-1.5)*s]);d.wash(cr,'#8FA46B',{o:.95,amp:1.4*s,glaze:[2*s,2*s]});d.ink(cr,{close:1,curve:1,w:.6,c:PAL.ink2,amp:.6});}
function cypress(d,x,y,s){s=s||1;const p=[[x,y-46*s],[x+5*s,y-30*s],[x+6*s,y-12*s],[x+3*s,y],[x-3*s,y],[x-6*s,y-12*s],[x-5*s,y-30*s]];d.wash(p,'#4F6E46',{o:1,amp:.6});d.ink(p,{close:1,curve:1,w:.65,amp:.3});d.hatch(p.slice(0,4).concat([[x,y]]),{gap:2,op:.35,a:-70});}
function birds(d,list){list.forEach(([x,y,s])=>{s=s||1;d.ink([[x-4*s,y-1*s],[x-1.5*s,y-2.5*s],[x,y]],{w:.6,amp:.1,over:.2});d.ink([[x,y],[x+1.5*s,y-2.5*s],[x+4*s,y-1*s]],{w:.6,amp:.1,over:.2});});}
function scroll(d,x,y,w,h,o){o=o||{};const p=R(x,y,w,h);d.wash(p,o.c||'#F1E2BC',{o:1,amp:.4});d.ink(p,{close:1,w:.7,amp:.25});d.ink([[x-2,y],[x-2,y+h]],{w:1.8});d.ink([[x+w+2,y],[x+w+2,y+h]],{w:1.8});
  const nl=o.lines==null?4:o.lines;for(let i=0;i<nl;i++){const yy=y+h*(.25+i*.5/nl);d.ink([[x+w*.15,yy],[x+w*(.7+d.r()*.15),yy]],{w:.45,c:PAL.ink2,amp:.4});}}
function table(d,x,y,w,o){o=o||{};const t=R(x,y,w,4);d.wash(t,PAL.wood,{o:1,amp:.3});d.ink(t,{close:1,w:.75,amp:.2});[x+4,x+w-4].forEach(u=>d.line(u,y+4,u,o.leg||GY,{w:1}));}
function chair(d,x,y,f){f=f||1;d.ink([[x,y],[x+12*f,y]],{w:1.1});d.ink([[x+(f>0?0:12*f),y],[x+(f>0?0:12*f),y-20]],{w:1.1});d.line(x+1*f,y,x+1*f,GY,{w:.9});d.line(x+11*f,y,x+11*f,GY,{w:.9});}
function candle(d,x,y){d.wash(R(x-2,y-10,4,10),'#F4EEDC',{o:1,amp:.2});d.ink(R(x-2,y-10,4,10),{close:1,w:.6,amp:.1});d.wash(E(x,y-14,2,4,8),'#F6C04E',{o:1,amp:.2});d.wash(E(x,y-14,14,14,14),'#FFE7A6',{o:.35,rim:false,amp:1});}
function flagRect(d,x,y,w,h,cols,o){o=o||{};d.line(x,y,x,y+(o.pole||h*2.6),{w:1.1});if(o.horiz){cols.forEach((c,i)=>d.wash(R(x,y+i*h/cols.length,w,h/cols.length),c,{o:1,amp:.3,rim:false}));}else{cols.forEach((c,i)=>d.wash(R(x+i*w/cols.length,y,w/cols.length,h),c,{o:1,amp:.3,rim:false}));}d.ink(R(x,y,w,h),{close:1,w:.6,amp:.2});}
function coin(d,x,y,r,o){o=o||{};d.wash(E(x,y,r,r*.9,12),o.c||PAL.gold,{o:1,amp:.2});d.ink(E(x,y,r,r*.9,12),{close:1,curve:1,w:.7,amp:.15});if(o.t)d.label(x,y+r*.35,o.t,{s:r*.9,cls:'b'});}
function stack(d,x,y,n,o){for(let i=0;i<n;i++){const yy=y-i*3.2;d.wash(E(x,yy,9,2.6,12),o&&o.c||PAL.gold,{o:1,amp:.15,rim:false});d.ink(E(x,yy,9,2.6,12,0,Math.PI),{w:.6,amp:.1});}d.ink(E(x,y-(n-1)*3.2,9,2.6,12),{close:1,curve:1,w:.6,amp:.1});}
function sunburst(d,x,y,r){for(let i=0;i<12;i++){const a=i*TAU/12;d.line(x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(a)*(r+6),y+Math.sin(a)*(r+6),{w:.7,c:'#C99A2A'});}}
function note(d,x,y,t,o){o=o||{};const w=o.w||t.length*5.2+10,h=o.h||16;const p=R(x-w/2,y-h/2,w,h);d.wash(p,o.c||'#FFFDF5',{o:1,amp:.4});d.ink(p,{close:1,w:.6,amp:.3});d.label(x,y+3.5,t,{s:o.s||9.5,cls:o.cls});}
function bar(d,x,y,w,h,c,o){o=o||{};const p=R(x,y-h,w,h);d.wash(p,c,{o:1,amp:.4});d.ink(p,{close:1,w:.75,amp:.25});if(o.hatch)d.hatch(p,{gap:2.4,op:.3});}

/* ---------- monuments ---------- */
function columns(d,x,y,w,h,n,o){o=o||{};const cw=n>1?w/(n*1.75):w,gap=n>1?(w-cw*n)/(n-1):0;for(let i=0;i<n;i++){const cx=x+i*(cw+gap),sh=o.entasis?cw*.08:0;
   const p=[[cx+sh,y-h],[cx+cw-sh,y-h],[cx+cw,y],[cx,y]];d.wash(p,o.c||PAL.marble,{o:1,amp:.25,rim:false});d.ink([[cx+sh,y-h],[cx,y]],{w:.75,amp:.2});d.ink([[cx+cw-sh,y-h],[cx+cw,y]],{w:.75,amp:.2});
   if(o.flutes)for(let k=1;k<3;k++)d.ink([[cx+cw*k/3,y-h+2],[cx+cw*k/3,y-1]],{w:.35,c:PAL.ink2,amp:.15,op:.8});
   d.hatch([[cx+cw*.62,y-h],[cx+cw-sh,y-h],[cx+cw,y],[cx+cw*.66,y]],{gap:1.8,op:.32,a:-75});
   if(o.order==='ionic'){[cx-1.5,cx+cw+1.5].forEach(u=>{d.ink(E(u,y-h-1.6,1.8,1.8,8),{close:1,curve:1,w:.55,amp:.05});});d.line(cx-2,y-h-3.5,cx+cw+2,y-h-3.5,{w:.7});}
   else{d.ink([[cx-1.2,y-h-1],[cx+cw+1.2,y-h-1]],{w:.8,amp:.1});d.ink(R(cx-1.8,y-h-3.4,cw+3.6,2.2),{close:1,w:.6,amp:.1});}}
  return cw;}
function parthenon(d,x,y,w,o){o=o||{};const h=w*.38,st=w*.035;
  for(let i=0;i<3;i++){const p=R(x-st*(3-i)*.9,y-st*(i+1),w+st*(3-i)*1.8,st);d.wash(p,PAL.stone,{o:1,amp:.2});d.ink(p,{close:1,w:.7,amp:.2});}
  const cy=y-st*3,colH=h*.62;columns(d,x,cy,w,colH,o.n||8,{flutes:1,entasis:1});
  const ar=R(x-2,cy-colH-h*.09,w+4,h*.09);d.wash(ar,PAL.stone,{o:1,amp:.2});d.ink(ar,{close:1,w:.75,amp:.2});
  const fr=R(x-2,cy-colH-h*.19,w+4,h*.1);d.wash(fr,PAL.stone2,{o:1,amp:.2});d.ink(fr,{close:1,w:.75,amp:.2});
  for(let i=0;i<=(o.n||8)*2-1;i++){const tx=x+2+i*(w-6)/((o.n||8)*2-1);d.ink(R(tx-1.2,cy-colH-h*.18,2.4,h*.08),{close:1,w:.45,amp:.05});}
  const top=cy-colH-h*.19,pd=[[x-4,top],[x+w/2,top-w*.115],[x+w+4,top]];d.wash(pd,PAL.stone,{o:1,amp:.2});d.ink(pd,{close:1,w:.9,amp:.2,two:1});
  d.hatch([[x,top-1],[x+w/2,top-w*.1],[x+w,top-1]],{gap:2.2,op:.22,a:0});
  d.hatch(R(x-2,cy-colH-h*.01,w+4,h*.03),{gap:1.6,op:.45,a:0});
  if(o.ruin){d.flat([[x+w*.35,top-w*.07],[x+w*.5,top-w*.115],[x+w*.6,top-w*.09],[x+w*.48,top-w*.03]],PAL.sky2);}
  return{top:top-w*.115};}
function colosseum(d,x,y,w,o){o=o||{};const tiers=[.25,.22,.21],at=.12,H=w*.42;let yy=y;const p0=[[x,y],[x+w,y],[x+w*.97,y-H*.8],[x+w*.03,y-H*.8]];d.wash(p0,'#E2CBA0',{o:1,amp:.4});
  tiers.forEach((t,ti)=>{const th=H*t,n=9,aw=w/(n+1.2);for(let i=0;i<n;i++){const ax=x+w*.06+i*(w*.88)/n+aw*.15,top=yy-th*.85,bot=yy-th*.05,a=[[ax,bot]];for(let k=0;k<=8;k++){const q=Math.PI+Math.PI*k/8;a.push([ax+aw*.45+Math.cos(q)*aw*.45,top+aw*.45+Math.sin(q)*aw*.45]);}a.push([ax+aw*.9,bot]);
      d.wash(a,ti===0?'#6B5640':'#7D6750',{o:.85,amp:.2,rim:false});d.ink(a,{w:.6,amp:.15});const col=R(ax+aw*.95,yy-th*.95,aw*.22,th*.9);d.ink([[col[0][0],col[0][1]],[col[3][0],col[3][1]]],{w:.4,c:PAL.ink2,amp:.1});}
    d.ink([[x+w*.02,yy-th],[x+w*.98,yy-th]],{w:.9,amp:.3});d.hatch(R(x+w*.02,yy-th,w*.96,th*.08),{gap:1.5,op:.4,a:0});yy-=th;});
  const att=R(x+w*.03,yy-H*at,w*.94,H*at);d.wash(att,'#E9D6AE',{o:1,amp:.3});d.ink(att,{close:1,w:.9,amp:.25});for(let i=0;i<10;i++){const wx=x+w*.08+i*w*.088;d.ink(R(wx,yy-H*at*.62,w*.022,H*at*.3),{close:1,w:.45,amp:.05});}
  if(o.masts)for(let i=0;i<14;i++){const mx=x+w*.05+i*w*.065;d.line(mx,yy-H*at,mx,yy-H*at-7,{w:.5});}
  d.ink([[x,y],[x+w*.03,yy-H*at]],{w:1,amp:.3,two:1});d.ink([[x+w,y],[x+w*.97,yy-H*at]],{w:1,amp:.3});
  d.hatch([[x+w*.7,y],[x+w,y],[x+w*.97,yy-H*at],[x+w*.75,yy-H*at]],{gap:2.6,op:.22,a:-70});
  if(o.ruin){const cut=[[x+w*.62,yy-H*at-1],[x+w+2,yy-H*at-1],[x+w+2,y-H*.48],[x+w*.85,y-H*.55],[x+w*.74,yy+H*.02]];d.flat(cut,PAL.sky2);d.ink(cut.slice(2),{w:.8,amp:.6});}
  return{top:yy-H*at};}
function eiffel(d,cx,y,h,o){o=o||{};const leg=t=>{/* half-width profile at height fraction t (exponential-ish curve) */return h*.21*Math.pow(1-t,2.2)+h*.012;};
  const side=s=>{const p=[];for(let i=0;i<=16;i++){const t=i/16*.93;p.push([cx+s*leg(t),y-h*t]);}return p;};const L=side(-1),Rr=side(1);
  const col=o.c||'#8B5A42';
  const legPoly=(s,t0,t1,inner)=>{const p=[];for(let i=0;i<=6;i++){const t=t0+(t1-t0)*i/6;p.push([cx+s*leg(t),y-h*t]);}for(let i=6;i>=0;i--){const t=t0+(t1-t0)*i/6;p.push([cx+s*(leg(t)-inner*(1-t)),y-h*t]);}return p;};
  [[-1],[1]].forEach(([s])=>{const lp1=legPoly(s,0,.2,h*.075),lp2=legPoly(s,.2,.4,h*.05);[lp1,lp2].forEach(p=>{d.wash(p,col,{o:.75,amp:.3,rim:false});d.hatch(p,{gap:2,op:.55,a:45,cross:1,c:'#4B2E22',w:.45});});});
  const up=[];for(let i=0;i<=10;i++){const t=.4+.53*i/10;up.push([cx-leg(t),y-h*t]);}for(let i=10;i>=0;i--){const t=.4+.53*i/10;up.push([cx+leg(t),y-h*t]);}d.wash(up,col,{o:.8,amp:.3,rim:false});d.hatch(up,{gap:1.7,op:.55,a:40,cross:1,c:'#4B2E22',w:.4});
  d.ink(L,{w:1.05,amp:.25,two:1});d.ink(Rr,{w:1.05,amp:.25,two:1});
  /* arch between legs */ const aw=leg(.12)-h*.06,ap=[];for(let k=0;k<=10;k++){const q=Math.PI+Math.PI*k/10;ap.push([cx+Math.cos(q)*aw,y-h*.05+Math.sin(q)*h*.09]);}d.ink(ap,{w:.9,amp:.2});
  [[.192,.03],[.385,.022],[.92,.012]].forEach(([t,th])=>{const w2=leg(t)+h*.03,p=R(cx-w2,y-h*t-h*th,w2*2,h*th);d.wash(p,'#6B4232',{o:1,amp:.2});d.ink(p,{close:1,w:.8,amp:.15});});
  const sp=[[cx-h*.01,y-h*.93],[cx,y-h],[cx+h*.01,y-h*.93]];d.ink(sp,{w:.9,amp:.1});if(o.flag){flagRect(d,cx,y-h-6,9,6,['#2B4C9B','#FFFFFF','#D3423B'],{pole:7});}
  return{top:y-h};}
function hagia(d,x,y,w,o){o=o||{};const ph=o.phase||0,H=w*.55,body=R(x,y-H*.45,w,H*.45);d.wash(body,'#E7B98E',{o:1,amp:.4});d.ink(body,{close:1,w:.9,amp:.25,two:1});
  d.hatch([[x+w*.62,y-H*.45],[x+w,y-H*.45],[x+w,y],[x+w*.62,y]],{gap:2.6,op:.22,a:-70});
  for(let i=0;i<6;i++){const wx=x+w*.1+i*w*.14;const a=[[wx,y-H*.12]];for(let k=0;k<=6;k++){const q=Math.PI+Math.PI*k/6;a.push([wx+w*.03+Math.cos(q)*w*.03,y-H*.27+Math.sin(q)*w*.03]);}a.push([wx+w*.06,y-H*.12]);d.wash(a,'#5C4A3E',{o:.8,amp:.1,rim:false});d.ink(a,{w:.5,amp:.1});}
  const mid=R(x+w*.18,y-H*.62,w*.64,H*.17);d.wash(mid,'#E9C39A',{o:1,amp:.3});d.ink(mid,{close:1,w:.85,amp:.2});
  [[x+w*.18,-1],[x+w*.82,1]].forEach(([sx,s])=>{const sd=E(sx,y-H*.62,w*.13,H*.13,12,Math.PI,s<0?Math.PI*1.5:Math.PI*2).concat(s<0?[[sx,y-H*.62]]:[[sx,y-H*.62]]);});
  const semi=(sx)=>{const p=E(sx,y-H*.62,w*.14,H*.12,12,Math.PI,Math.PI*2);p.push([sx+w*.14,y-H*.62]);d.wash(p,'#AEB8B6',{o:1,amp:.25});d.ink(p,{w:.85,amp:.15});};semi(x+w*.3);semi(x+w*.7);
  const dc=[x+w*.5,y-H*.74],dome=E(dc[0],dc[1],w*.23,H*.21,18,Math.PI,Math.PI*2);dome.push([dc[0]+w*.23,dc[1]]);d.wash(dome,'#9FAEAE',{o:1,amp:.25});d.hatch(dome.slice(9),{gap:2,op:.3,a:-60});d.ink(dome,{w:1,amp:.2,two:1});
  const drum=R(dc[0]-w*.24,dc[1],w*.48,H*.06);d.wash(drum,'#E2B88F',{o:1,amp:.2});d.ink(drum,{close:1,w:.75,amp:.15});for(let i=0;i<11;i++){const wx=dc[0]-w*.22+i*w*.043;d.ink([[wx,dc[1]+H*.012],[wx,dc[1]+H*.045]],{w:1.1,c:'#3E3530',amp:.05});}
  if(o.cross!==false&&ph===0){d.line(dc[0],dc[1]-H*.21,dc[0],dc[1]-H*.3,{w:.9});d.line(dc[0]-3,dc[1]-H*.27,dc[0]+3,dc[1]-H*.27,{w:.9});}
  if(ph>0){d.line(dc[0],dc[1]-H*.21,dc[0],dc[1]-H*.3,{w:.8});d.ink(E(dc[0],dc[1]-H*.31,2.4,2.4,10,-Math.PI*.2,Math.PI*1.2),{w:.8,amp:.05});}
  const mins=ph===1?[x-w*.08]:ph>=2?[x-w*.08,x+w*1.08,x-w*.2,x+w*1.2]:[];
  mins.forEach((mx,i)=>{const mh=H*(i<2?1.18:1.1),p=[[mx-3,y],[mx-2.2,y-mh],[mx,y-mh-H*.12],[mx+2.2,y-mh],[mx+3,y]];d.wash(p,ph===1?'#B99A72':'#F0EADD',{o:1,amp:.2});d.ink(p,{close:1,w:.8,amp:.15});d.line(mx-4,y-mh*.72,mx+4,y-mh*.72,{w:.8});});
  return{dome:dc};}
function gothicWindow(d,x,y,w,h,o){o=o||{};const a=[[x,y]];a.push([x,y-h*.62]);for(let k=0;k<=8;k++){const t=k/8,q=Math.PI*(1-t*.5);a.push([x+w+Math.cos(q)*w,y-h*.62-Math.sin(q)*h*.38*1.0]);}
  for(let k=1;k<=8;k++){const t=k/8,q=Math.PI*.5*(1-t);a.push([x+Math.cos(q)*w,y-h*.62-Math.sin(q)*h*.38]);}a.push([x+w,y]);
  const cols=o.cols||['#2F5DA8','#C0392B','#E1B12C','#2E8B57','#7D3C98'];const p=a.map(([u,v])=>[u,v]);d.wash(p,'#2D3E63',{o:.9,amp:.2});
  for(let i=0;i<14;i++){const u=x+d.r()*w,v=y-d.r()*h*.85;d.wash(R(u,v,w*.18,h*.07),cols[i%cols.length],{o:.9,amp:.3,rim:false});}
  d.ink(p,{close:1,w:1.1,amp:.15,two:1});d.line(x+w/2,y,x+w/2,y-h*.75,{w:.8});d.line(x,y-h*.35,x+w,y-h*.35,{w:.6});return a;}
function wallSeg(d,x0,x1,y,h,o){o=o||{};const n=Math.round((x1-x0)/12);for(let i=0;i<n;i++){const sx=x0+i*(x1-x0)/n,p=R(sx,y-h,(x1-x0)/n-.6,h);d.wash(p,o.c||'#C9C5BC',{o:1,amp:.3});d.ink(p,{close:1,w:.65,amp:.2});}
  d.wash(R(x0,y-h-3.5,x1-x0,3.5),'#D8D5CF',{o:1,amp:.2});d.ink([[x0,y-h-3.5],[x1,y-h-3.5]],{w:.9,amp:.3});d.ink([[x0,y-h],[x1,y-h]],{w:.6,amp:.3});
  if(o.graffiti){const g=['#D9480F','#1971C2','#2F9E44','#AE3EC9','#F08C00'];for(let i=0;i<9;i++){const gx=x0+d.r()*(x1-x0-14),gy=y-h*.2-d.r()*h*.6;d.ink([[gx,gy],[gx+4,gy-5],[gx+9,gy+1],[gx+13,gy-4]],{w:1.4,c:g[i%5],amp:.8,op:.85});}}}
function watchtower(d,x,y,h){const p=R(x-4,y-h,8,h);d.wash(p,'#BDB8AE',{o:1,amp:.2});d.ink(p,{close:1,w:.75,amp:.15});const c=R(x-7,y-h-9,14,9);d.wash(c,'#B4AFA5',{o:1,amp:.2});d.ink(c,{close:1,w:.8,amp:.15});d.wash(R(x-5.5,y-h-7,11,4),'#3B4048',{o:1,amp:.1});d.line(x-8,y-h-9,x+8,y-h-9,{w:1.2});}
function bastille(d,x,y,w){const H=w*.55,towers=[0,.3,.7,1];const body=R(x,y-H*.8,w,H*.8);d.wash(body,'#A79A86',{o:1,amp:.4});d.ink(body,{close:1,w:.9,amp:.3});d.hatch(body,{gap:3,op:.18,a:-60});
  towers.forEach(t=>{const tx=x+w*t,tw=w*.11,p=R(tx-tw,y-H,tw*2,H);d.wash(p,'#9C8E79',{o:1,amp:.3});d.ink(p,{close:1,w:.85,amp:.25});d.hatch([[tx+tw*.2,y-H],[tx+tw,y-H],[tx+tw,y],[tx+tw*.2,y]],{gap:1.8,op:.35,a:-80});
    for(let k=0;k<4;k++)d.ink(R(tx-tw+k*tw*.55,y-H-2.6,tw*.3,2.6),{close:1,w:.55,amp:.1});d.ink(R(tx-1,y-H*.6,2,4),{close:1,w:.5,amp:.05});});
  for(let k=0;k<12;k++)d.ink(R(x+w*.12+k*w*.065,y-H*.8-2.4,w*.03,2.4),{close:1,w:.5,amp:.1});const g=[[x+w*.46,y],[x+w*.46,y-H*.3],[x+w*.5,y-H*.36],[x+w*.54,y-H*.3],[x+w*.54,y]];d.wash(g,'#4A3F35',{o:1,amp:.1});d.ink(g,{w:.7,amp:.1});}
function smoke(d,x,y,h){const p=[];for(let i=0;i<10;i++){p.push([x+Math.sin(i*1.3)*6+i*2.2,y-i*h/10]);}d.wash(p.concat(p.slice().reverse().map(([u,v],i)=>[u+8+i*.5,v])),'#9C9A98',{o:.45,amp:2,rim:false});}
function sagrada(d,x,y,w){const sp=[[.1,.62],[.24,.8],[.38,.86],[.5,1],[.62,.86],[.76,.8],[.9,.62]],H=w*1.05;const base=R(x,y-H*.3,w,H*.3);d.wash(base,'#CDB48C',{o:1,amp:.4});d.ink(base,{close:1,w:.85,amp:.3});
  for(let i=0;i<5;i++){gothicWindow(d,x+w*.08+i*w*.18,y-H*.04,w*.06,H*.2,{cols:['#E67E22','#F1C40F','#27AE60']});}
  sp.forEach(([t,hh],i)=>{const sx=x+w*t,top=y-H*hh,bw=w*.045,p=[[sx-bw,y-H*.3],[sx-bw*.75,top+H*.12],[sx,top],[sx+bw*.75,top+H*.12],[sx+bw,y-H*.3]];d.wash(p,i===3?'#D9CDB5':'#C9AE84',{o:1,amp:.3});d.ink(p,{close:1,curve:1,w:.8,amp:.2});
    for(let k=1;k<6;k++)d.ink([[sx-bw*.6,y-H*.3-k*(y-H*.3-top)/7],[sx+bw*.6,y-H*.3-k*(y-H*.3-top)/7]],{w:.4,c:PAL.ink2,amp:.1});d.wash(E(sx,top-2.5,2.6,2.6,8),i===3?'#E8E1D0':'#D9A441',{o:1,amp:.1});});}
function crane(d,x,y,h,o){o=o||{};d.ink([[x,y],[x,y-h]],{w:1});d.ink([[x-3,y],[x-3,y-h]],{w:.6});for(let i=0;i<8;i++){const yy=y-i*h/8;d.line(x-3,yy,x,yy-h/8,{w:.4});}d.ink([[x-h*.25,y-h],[x+h*.6,y-h]],{w:1});d.line(x,y-h-6,x+h*.55,y-h,{w:.5});d.line(x,y-h-6,x-h*.25,y-h,{w:.5});d.line(x+h*.45,y-h,x+h*.45,y-h+h*.3,{w:.4});}
function opera(d,x,y,w){const pod=R(x,y-w*.08,w,w*.08);d.wash(pod,'#C8A984',{o:1,amp:.3});d.ink(pod,{close:1,w:.8,amp:.2});
  const sh=[[.08,.42,.3],[.26,.55,.36],[.45,.34,.26],[.58,.46,.3],[.76,.36,.26]];sh.forEach(([t,hh,ww])=>{const sx=x+w*t,base=y-w*.08,p=[[sx,base]];for(let k=0;k<=10;k++){const u=k/10;p.push([sx+w*ww*u,base-w*hh*Math.sin(Math.PI*(.15+.85*u)*.5+.0)*(1-u*.25)]);}p.push([sx+w*ww,base]);
    const p2=[[sx,base],[sx+w*ww*.05,base-w*hh*.9],[sx+w*ww*.55,base-w*hh*.55],[sx+w*ww,base]];d.wash(p2,'#F7F3EA',{o:1,amp:.3});d.ink(p2,{close:1,curve:1,w:.95,amp:.2,two:1});
    for(let k=1;k<5;k++)d.ink([[sx+w*ww*k*.18,base],[sx+w*ww*(.05+k*.1),base-w*hh*(.85-k*.12)]],{w:.4,c:PAL.ink2,amp:.15});d.hatch([[sx+w*ww*.55,base-w*hh*.55],[sx+w*ww,base],[sx+w*ww*.5,base]],{gap:1.8,op:.3,a:-50});});}
function tower(d,x,y,w,h,o){o=o||{};const tiers=o.tiers||6,p=[];for(let i=0;i<tiers;i++){const t0=i/tiers,ww=w*(1-t0*.85);p.push(R(x-ww/2,y-h*(i+1)/tiers,ww,h/tiers));}
  p.forEach((q,i)=>{d.wash(q,o.c||'#B7C4D0',{o:1,amp:.25});d.ink(q,{close:1,w:.7,amp:.15});d.hatch([[q[0][0]+(q[1][0]-q[0][0])*.6,q[0][1]],q[1],q[2],[q[0][0]+(q[1][0]-q[0][0])*.6,q[2][1]]],{gap:1.8,op:.3,a:-80});});
  d.ink([[x,y-h],[x,y-h-h*.12]],{w:.9,amp:.05});}
function globe(d,cx,cy,r,o){o=o||{};d.wash(E(cx,cy,r,r,28),o.c||PAL.sea,{o:1,amp:.5,glaze:[r*.12,r*.12]});
  if(o.land)o.land.forEach(p=>{const q=p.map(([u,v])=>[cx+u*r,cy+v*r]);d.wash(q,o.lc||PAL.grass,{o:1,amp:.6});d.ink(q,{close:1,curve:1,w:.55,amp:.3,c:PAL.ink2});});
  if(o.grid!==false){for(let i=-2;i<=2;i++){const yy=cy+i*r*.36,ww=Math.sqrt(Math.max(0,1-Math.pow(i*.36,2)))*r;d.ink(E(cx,yy,ww,ww*.12,18,0,Math.PI),{w:.35,c:'#FFFFFF',op:.7,amp:.1});}
   for(let i=-2;i<=2;i++)d.ink(E(cx,cy,Math.abs(i)*r*.33+.1,r,18,-Math.PI/2,Math.PI/2).map(([u,v])=>[i<0?2*cx-u:u,v]),{w:.35,c:'#FFFFFF',op:.7,amp:.1});}
  d.hatch(E(cx+r*.35,cy+r*.3,r*.75,r*.78,18,-.6,2.2).concat([[cx+r*.1,cy+r*.1]]),{gap:2.2,op:.25,a:-40});d.ink(E(cx,cy,r,r,28),{close:1,curve:1,w:1,amp:.25,two:1});}
function planet(d,cx,cy,r,c,o){o=o||{};d.wash(E(cx,cy,r,r,Math.max(10,r*1.5)),c,{o:1,amp:Math.min(.6,r*.05),glaze:[r*.15,r*.15]});if(o.bands)for(let i=-2;i<=2;i++)d.ink(E(cx,cy+i*r*.3,Math.sqrt(1-Math.pow(i*.3,2))*r*.98,r*.06,12),{close:1,curve:1,w:.4,c:o.bands,amp:.1,op:.7});
  if(o.ring)d.ink(E(cx,cy,r*1.9,r*.45,24),{close:1,curve:1,w:.9,amp:.15,c:o.ring});d.ink(E(cx,cy,r,r,Math.max(10,r*1.5)),{close:1,curve:1,w:.8,amp:Math.min(.3,r*.03)});
  d.hatch(E(cx+r*.3,cy+r*.3,r*.8,r*.8,14,-.4,2.0).concat([[cx,cy]]),{gap:Math.max(1.2,r*.12),op:.25,a:-40});}
function boat(d,x,y,s,o){s=s||1;o=o||{};const h=[[x-16*s,y-4*s],[x+16*s,y-4*s],[x+11*s,y+3*s],[x-12*s,y+3*s]];d.wash(h,o.c||'#7A5A3E',{o:1,amp:.3});d.ink(h,{close:1,w:.8,amp:.2});d.line(x,y-4*s,x,y-30*s,{w:.9});
  const sl=o.sq?[[x-12*s,y-28*s],[x+12*s,y-28*s],[x+13*s,y-9*s],[x-13*s,y-9*s]]:[[x+1*s,y-28*s],[x+15*s,y-8*s],[x+1*s,y-8*s]];d.wash(sl,o.sail||'#F2E8D0',{o:1,amp:.4});d.ink(sl,{close:1,curve:!o.sq,w:.75,amp:.25});
  if(o.oars)for(let i=0;i<5;i++)d.line(x-10*s+i*5*s,y-1*s,x-13*s+i*5*s,y+7*s,{w:.5});}
function arrowLabel(d,a,b,t,o){d.arrow(a,b,o);if(t)d.label((a[0]+b[0])/2+(o&&o.lx||0),(a[1]+b[1])/2+(o&&o.ly||-4),t,{s:o&&o.s||9});}
function sloFlag(d,x,y,w){const h=w*.5;d.line(x,y,x,GY,{w:1.4});[['#FFFFFF',0],['#1F4E9C',1],['#D9322C',2]].forEach(([c,i])=>d.wash([[x+2,y+i*h/3],[x+w,y+i*h/3-1],[x+w+1,y+(i+1)*h/3],[x+3,y+(i+1)*h/3+1]],c,{o:1,amp:.4}));d.ink([[x+2,y],[x+w,y-1],[x+w+2,y+h],[x+3,y+h+1]],{close:1,w:.9,amp:.3});
  const sx=x+w*.16,sy=y+h*.1,sw=w*.22,sh=[[sx,sy],[sx+sw,sy],[sx+sw,sy+sw*1.1],[sx+sw/2,sy+sw*1.45],[sx,sy+sw*1.1]];d.wash(sh,'#1F4E9C',{o:1,amp:.2});d.ink(sh,{close:1,w:1,amp:.1,c:'#D9322C'});
  d.ink([[sx+sw*.1,sy+sw],[sx+sw*.3,sy+sw*.55],[sx+sw*.4,sy+sw*.75],[sx+sw*.5,sy+sw*.35],[sx+sw*.6,sy+sw*.75],[sx+sw*.7,sy+sw*.55],[sx+sw*.9,sy+sw]],{w:1.1,c:'#FFFFFF',amp:.1});[[.3,.18],[.5,.14],[.7,.18]].forEach(([u,v])=>d.dots([[sx+sw*u,sy+sw*v,1.3]],{c:'#F2C94C'}));}
