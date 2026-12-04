/* ================= ART ENGINE =================
   Hand-drawn illustration, generated in code.
   - Ink: every edge is its own stroke with a little overshoot and wobble, the
     way a pen drawing is made; strokes draw themselves in order (Fiorella &
     Mayer 2016, dynamic drawing).
   - Wash: watercolour fills with displaced edges and darker rims, after
     Curtis et al. 1997 (SIGGRAPH, computer-generated watercolour).
   - Figures: rigged bodies with real proportions (~7.5 heads) and motion
     timed from gait data (~95 steps/min), with slow-in/slow-out and arcs
     (Thomas & Johnston 1981).
   Every picture is built to explain one fact (Carney & Levin 2002), not to
   decorate it (Rey 2012, seductive details).                            */
const AW=320,AH=200;
const PAL={ink:'#2A2420',ink2:'#6B6056',paper:'#FBF6EA',sky:'#C6DCEB',sky2:'#EEF3F2',dusk:'#F2C9A0',sea:'#6E9CC0',sea2:'#3F6E99',grass:'#A7BE78',grass2:'#7E9A57',earth:'#CDAF82',sand:'#E7D3A8',stone:'#E6D9C0',stone2:'#CBB896',marble:'#F3EEE2',skin:'#E5BC98',skin2:'#B98361',red:'#C4554C',gold:'#DDAA48',iron:'#8E5B45',snow:'#FAFBFC',night:'#1C2640',night2:'#2E3D63',green:'#6F9558',blue:'#4573AE',cloth:'#DCCDB0',dark:'#4B4139',wood:'#9C6E48',ochre:'#D49A4E',plum:'#7A4E7E',teal:'#3F8C8C',hi:'#3B5BDB',warn:'#D9480F'};
function artRng(seed){let s=(seed>>>0)||7;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function hstr(t){let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return h>>>0;}
const f1=n=>(Math.round(n*10)/10);
function crPath(p,close){if(!p.length)return'';let d='M'+f1(p[0][0])+' '+f1(p[0][1]);const n=p.length;if(n<3&&!close){return d+(n>1?'L'+f1(p[1][0])+' '+f1(p[1][1]):'');}
  const g=i=>close?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];const m=close?n:n-1;
  for(let i=0;i<m;i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+='C'+f1(b[0]+(c[0]-a[0])/6)+' '+f1(b[1]+(c[1]-a[1])/6)+' '+f1(c[0]-(e[0]-b[0])/6)+' '+f1(c[1]-(e[1]-b[1])/6)+' '+f1(c[0])+' '+f1(c[1]);}
  return d+(close?'Z':'');}
const polyD=p=>'M'+p.map(q=>f1(q[0])+' '+f1(q[1])).join('L')+'Z';
/* shape helpers -> point lists */
const R=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
function E(cx,cy,rx,ry,n,a0,a1){n=n||Math.max(10,Math.round((rx+ry)/2.2));a0=a0||0;a1=a1==null?Math.PI*2:a1;const o=[],full=a1-a0>=Math.PI*2-1e-6;const N=full?n:n+1;for(let i=0;i<N;i++){const a=a0+(a1-a0)*i/n;o.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]);}return o;}
const lerp=(a,b,t)=>a+(b-a)*t,lp=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)];
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const TAU=Math.PI*2,D2R=Math.PI/180;
function Pen(seed,o){o=o||{};this.r=artRng(seed);this.z=[];this.tp=[];this.wa={push:v=>this.z.push(['w',v])};this.ha={push:v=>this.z.push(['h',v])};this.ik={push:v=>this.z.push(['i',v])};this.cl=[];this.k=o.k0||0;this.uid=o.uid||('a'+(seed%1e6));this.nc=0;this.still=!!o.still;this.exact=!!o.exact;}
const PP=Pen.prototype;
PP.j=function(a){return(this.r()-.5)*2*a;};
PP.wob=function(pts,amp,close,step){step=step||12;const o=[],n=pts.length,m=close?n:n-1;for(let i=0;i<m;i++){const a=pts[i],b=pts[(i+1)%n],L=Math.hypot(b[0]-a[0],b[1]-a[1]),s=Math.max(1,Math.round(L/step));for(let k=0;k<s;k++){const t=k/s;o.push([a[0]+(b[0]-a[0])*t+this.j(amp),a[1]+(b[1]-a[1])*t+this.j(amp)]);}}if(!close)o.push([pts[n-1][0]+this.j(amp*.5),pts[n-1][1]+this.j(amp*.5)]);return o;};
/* one ink stroke along an open polyline */
PP._stroke=function(pts,o){const ex=(this.exact&&!o.loose)||o.exact,st=pts.length===2&&!o.loose;const w=(o.w||1.2)*(ex?.95+this.r()*.1:.85+this.r()*.3),c=o.c||PAL.ink;let amp=o.amp==null?.55:o.amp;
  /* geometry stays true: straight edges get almost no wobble, exact scenes none; the hand-made feel comes from a faint second "texture" pass instead */
  if(ex){amp=Math.min(amp,.06);o=Object.assign({},o,{over:o.over==null?.45:Math.min(o.over,.45),tex:o.tex!==false});}else if(st){amp*=.35;o=Object.assign({},o,{tex:o.tex!==false&&w>.7});}
  let p=pts;if(o.over!==false&&p.length>=2){const ov=o.over||1.6,a=p[0],b=p[1],y=p[p.length-1],z=p[p.length-2],L1=Math.hypot(b[0]-a[0],b[1]-a[1])||1,L2=Math.hypot(y[0]-z[0],y[1]-z[1])||1,e1=ov*(.4+this.r()),e2=ov*(.4+this.r());p=[[a[0]-(b[0]-a[0])/L1*e1,a[1]-(b[1]-a[1])/L1*e1]].concat(p.slice(1,-1),[[y[0]+(y[0]-z[0])/L2*e2,y[1]+(y[1]-z[1])/L2*e2]]);if(pts.length===2)p=[p[0],p[p.length-1]];}
  const d=crPath(o.smooth===false?p:this.wob(p,amp,false,o.step),false);
  this.ik.push('<path class="dr" pathLength="1" d="'+d+'" stroke="'+c+'" stroke-width="'+f1(w)+'"'+(o.op?' opacity="'+o.op+'"':'')+' style="--i:'+(this.k++)+'"/>');
  if(o.tex&&!o.two){const d3=crPath(p.map(q=>[q[0]+this.j(.35),q[1]+this.j(.35)]),false);this.ik.push('<path class="dr" pathLength="1" d="'+d3+'" stroke="'+c+'" stroke-width="'+f1(w*.38)+'" opacity=".32" style="--i:'+(this.k-1)+'"/>');}
  if(o.two){const d2=crPath(this.wob(p,amp*1.6,false,o.step),false);this.ik.push('<path class="dr" pathLength="1" d="'+d2+'" stroke="'+c+'" stroke-width="'+f1(w*.45)+'" opacity=".45" style="--i:'+(this.k-1)+'"/>');}};
/* ink: polyline (open) or polygon edges (close: each edge its own stroke) */
PP.ink=function(pts,o){o=o||{};if(o.close&&!o.curve){const n=pts.length;for(let i=0;i<n;i++)this._stroke([pts[i],pts[(i+1)%n]],o);return this;}
  if(o.close&&o.curve){this._stroke(pts.concat([pts[0],pts[1]]).slice(0,pts.length+1),Object.assign({over:.8},o));return this;}
  if(o.curve===false){for(let i=0;i<pts.length-1;i++)this._stroke([pts[i],pts[i+1]],o);return this;}
  this._stroke(pts,o);return this;};
PP.line=function(x1,y1,x2,y2,o){this._stroke([[x1,y1],[x2,y2]],o||{});return this;};
/* watercolour wash: wobbly fill with a darker rim (edge darkening) */
PP.wash=function(pts,c,o){o=o||{};const p=this.wob(pts,o.amp==null?1:o.amp,true,o.step||10);
  this.wa.push('<path d="'+crPath(p,true)+'" fill="'+c+'" fill-opacity="'+(o.o==null?.88:o.o)+'"'+(o.rim===false?'':' stroke="'+c+'" stroke-opacity=".55" stroke-width="'+(o.rw||1.3)+'"')+'/>');
  if(o.glaze){const q=this.wob(pts,1.6,true,10).map(([x,y])=>[x+o.glaze[0],y+o.glaze[1]]);this.wa.push('<path d="'+crPath(q,true)+'" fill="'+c+'" fill-opacity=".22"/>');}return this;};
PP.flat=function(pts,c,o){o=o||{};this.wa.push('<path d="'+(o.curve?crPath(pts,true):polyD(pts))+'" fill="'+c+'"'+(o.op?' fill-opacity="'+o.op+'"':'')+'/>');return this;};
/* hatching clipped to a polygon; cross adds a second direction */
PP.hatch=function(poly,o){o=o||{};const id=this.uid+'h'+(this.nc++),ang=(o.a==null?-50:o.a)*D2R,gap=o.gap||3.2;
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;poly.forEach(([x,y])=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);});
  const cx=(x0+x1)/2,cy=(y0+y1)/2,Rr=Math.hypot(x1-x0,y1-y0)/2+4,ux=Math.cos(ang),uy=Math.sin(ang),vx=-uy,vy=ux;let d='';
  const dirs=o.cross?[[ux,uy,vx,vy],[vx,vy,-ux,-uy]]:[[ux,uy,vx,vy]];
  dirs.forEach(([ax,ay,bx,by])=>{for(let s=-Rr;s<=Rr;s+=gap*(.8+this.r()*.4)){const j=this.j(.6);d+='M'+f1(cx+bx*s-ax*Rr+j)+' '+f1(cy+by*s-ay*Rr)+'L'+f1(cx+bx*s+ax*Rr)+' '+f1(cy+by*s+ay*Rr+j);}});
  this.cl.push('<clipPath id="'+id+'"><path d="'+(o.curve?crPath(poly,true):polyD(poly))+'"/></clipPath>');
  this.ha.push('<g clip-path="url(#'+id+')"><path d="'+d+'" stroke="'+(o.c||PAL.ink)+'" stroke-width="'+(o.w||.55)+'" opacity="'+(o.op||.55)+'"/></g>');return this;};
PP.dots=function(list,o){o=o||{};let s='';list.forEach(([x,y,r])=>{s+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+f1(r||o.r||.8)+'"/>';});this.z.push(['h','<g fill="'+(o.c||PAL.ink)+'"'+(o.op?' opacity="'+o.op+'"':'')+'>'+s+'</g>']);return this;};
PP.label=function(x,y,t,o){o=o||{};this.tp.push('<text class="al'+(o.cls?' '+o.cls:'')+'" x="'+f1(x)+'" y="'+f1(y)+'" text-anchor="'+(o.a||'middle')+'"'+((o.s||o.c)?' style="'+(o.s?'font-size:'+o.s+'px;':'')+(o.c?'fill:'+o.c:'')+'"':'')+(o.rot?' transform="rotate('+o.rot+' '+f1(x)+' '+f1(y)+')"':'')+'>'+esc(t)+'</text>');return this;};
PP.arrow=function(a,b,o){o=o||{};const bend=o.bend||0,mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,cp=[mx-dy/L*bend,my+dx/L*bend];const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push([(1-t)*(1-t)*a[0]+2*(1-t)*t*cp[0]+t*t*b[0],(1-t)*(1-t)*a[1]+2*(1-t)*t*cp[1]+t*t*b[1]]);}
  const c=o.c||PAL.ink,w=o.w||1.3;this._stroke(pts,{c,w,over:.3,amp:.3});const e=pts[8],f=pts[6],ang=Math.atan2(e[1]-f[1],e[0]-f[0]),hl=o.hl||6;
  [-.5,.5].forEach(s=>this._stroke([[e[0]-Math.cos(ang+s)*hl,e[1]-Math.sin(ang+s)*hl],e],{c,w,over:.2,amp:.2}));return this;};
PP.raw=function(svg,layer){(layer==='wash'?this.wa:layer==='hatch'?this.ha:this.tp).push(svg);return this;};
/* assemble: items stay in painting order; consecutive items of one kind share a group */
PP.mark=function(){this.z.push(['m','']);return this;};
PP._body=function(back,still){let out='',cur=null,buf='';const open={w:still?'<g>':'<g class="wl" filter="url(#artWc)">',h:'<g class="hl">',i:'<g class="il" fill="none" stroke-linecap="round" stroke-linejoin="round">'};
  const flush=()=>{if(cur&&cur!=='m')out+=open[cur]+buf+'</g>';buf='';};let placed=!back;
  this.z.forEach(([k,v],n)=>{if(k==='m'){flush();cur=null;if(!placed){out+=back;placed=true;}return;}if(k!==cur){flush();cur=k;}buf+=still&&k==='i'?v.replace(/ class="dr" pathLength="1"/g,'').replace(/ style="--i:\d+"/g,''):v;});flush();if(!placed)out=back+out;return out;};
PP.svg=function(o){o=o||{};const bg=o.bg||PAL.paper;
  return '<svg class="asvg" viewBox="0 0 '+AW+' '+AH+'" preserveAspectRatio="'+(o.par||'xMidYMid meet')+'" role="img" aria-label="'+esc(o.alt||'Illustration')+'" style="--st:'+Math.max(4,Math.min(26,1500/Math.max(1,this.k)))+'ms">'+
   '<defs>'+this.cl.join('')+'</defs><rect width="'+AW+'" height="'+AH+'" fill="'+bg+'"/>'+this._body(o.back||'')+'<g class="tl">'+this.tp.join('')+'</g>'+
   (o.actors||'')+(o.grain===false?'':'<rect class="grain" width="'+AW+'" height="'+AH+'" filter="url(#artPaper)"/>')+'</svg>';};
PP.frag=function(){return '<defs>'+this.cl.join('')+'</defs>'+this._body('',true)+this.tp.join('');};
function artDefs(){if(document.getElementById('artDefs'))return;const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.id='artDefs';s.setAttribute('width','0');s.setAttribute('height','0');s.setAttribute('aria-hidden','true');s.style.position='absolute';
  s.innerHTML='<defs><filter id="artWc" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation=".35"/></filter>'+
   '<filter id="artPaper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .26  0 0 0 0 .2  1.1 0 0 0 -.52"/></filter></defs>';
  document.body.appendChild(s);}

/* ================= FIGURES =================
   Proportions after the classic ~7.5-head canon. Angles in degrees:
   0 = limb hanging straight down, positive = swung toward the facing side. */
const CLOTH={toga:{c:'#EFE6D2',long:.62,arm:'skin',leg:'skin',drape:1},chiton:{c:'#D9C9A6',long:.44,arm:'skin',leg:'skin'},robe:{c:'#7C3B3B',long:.7,arm:'cloth',leg:'skin'},
  coat:{c:'#46536B',long:.5,arm:'cloth',leg:'#E9E2D2',boots:1},suit:{c:'#3D4452',long:.32,arm:'cloth',leg:'#3D4452'},work:{c:'#6E8AA6',long:.3,arm:'cloth',leg:'#5B4B3A'},
  dress:{c:'#A3586A',long:.74,arm:'cloth',leg:'skin'},space:{c:'#F2F1EC',long:.32,arm:'cloth',leg:'#F2F1EC',bulk:1.55},tunic:{c:'#8C6E4A',long:.42,arm:'cloth',leg:'#6A5A48'},
  modern:{c:'#C9744E',long:.3,arm:'cloth',leg:'#4F5E78'}};
function figJoints(F){const H=F.h,s=F.face||1,P=F.pose||{};const hip0=P.hip||[0,0],kn=P.knee||[0,0],sh=P.sh||[4,-4],el=P.el||[10,8],lean=(P.lean||0)*D2R,br=P.br||0;
  const tl=H*.245,sl=H*.235,ua=H*.17,fa=H*.15;
  const hip=F.seat!=null?[F.x,F.seat]:[F.x,F.y-H*.49+(P.bob||0)*H+(P.dy||0)];
  const legs=[0,1].map(i=>{const a=hip0[i]*D2R,k=[hip[0]+Math.sin(a)*tl*s,hip[1]+Math.cos(a)*tl],b=a-kn[i]*D2R,an=[k[0]+Math.sin(b)*sl*s,k[1]+Math.cos(b)*sl];return{k,an,toe:[an[0]+H*.065*s,an[1]+H*.012]};});
  const tor=H*.29*(1+br*.006),neck=[hip[0]+Math.sin(lean)*tor*s,hip[1]-Math.cos(lean)*tor],hl=lean+(P.head||0)*D2R,
   head=[neck[0]+Math.sin(hl)*H*.07*s,neck[1]-Math.cos(hl)*H*.07],shp=[neck[0]-Math.sin(lean)*-H*.0,neck[1]+H*.035+br*.15];
  const arms=[0,1].map(i=>{const a=(sh[i]||0)*D2R,e=[shp[0]+Math.sin(a)*ua*s,shp[1]+Math.cos(a)*ua],b=a+(el[i]||0)*D2R,hd=[e[0]+Math.sin(b)*fa*s,e[1]+Math.cos(b)*fa];return{e,hd};});
  return{H,s,hip,legs,neck,head,shp,arms,lean,hl};}
function capsule(A,B,wa,wb){const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  return[[A[0]+nx*wa,A[1]+ny*wa],[B[0]+nx*wb,B[1]+ny*wb],[B[0]+dx/L*wb*.6,B[1]+dy/L*wb*.6],[B[0]-nx*wb,B[1]-ny*wb],[A[0]-nx*wa,A[1]-ny*wa],[A[0]-dx/L*wa*.6,A[1]-dy/L*wa*.6]];}
function aLimb(d,A,B,wa,wb,c,o){const p=capsule(A,B,wa,wb);d.wash(p,c,{amp:.2,step:6,o:1,rw:.6});d.ink([p[0],p[1]],{w:.7,amp:.12,over:.4});d.ink([p[3],p[4]],{w:.7,amp:.12,over:.4});}
function drawFig(d,F){const J=figJoints(F),H=J.H,s=J.s,C=CLOTH[F.cl||'tunic'],bulk=C.bulk||1,col=F.col||C.c,skin=F.skin||PAL.skin,shade=F.far||PAL.skin2;
  const legC=i=>C.leg==='skin'?(i?skin:shade):C.leg,armC=i=>C.arm==='skin'?(i?skin:shade):(i?col:mix(col,'#000',.18));
  const lw=H*.036*bulk,aw=H*.026*bulk;
  const drawLeg=i=>{const L=J.legs[i];aLimb(d,J.hip,L.k,lw*1.05,lw*.82,legC(i));aLimb(d,L.k,L.an,lw*.82,lw*.55,legC(i));
    const shoe=[[L.an[0]-H*.022*s,L.an[1]-H*.01],[L.toe[0],L.toe[1]-H*.012],[L.toe[0]+H*.008*s,L.toe[1]+H*.006],[L.an[0]-H*.026*s,L.an[1]+H*.016]];
    d.wash(shoe,F.cl==='space'?'#D8D6CF':C.boots?'#2E2824':'#6A4A33',{amp:.2,step:5,o:1});d.ink(shoe,{close:1,curve:1,w:.7,amp:.15});};
  const drawArm=i=>{const A=J.arms[i];aLimb(d,J.shp,A.e,aw,aw*.85,armC(i));aLimb(d,A.e,A.hd,aw*.85,aw*.62,C.arm==='skin'?armC(i):armC(i));
    d.wash(E(A.hd[0],A.hd[1],H*.024,H*.026,8),i?skin:shade,{amp:.2,step:4,o:1});d.ink(E(A.hd[0],A.hd[1],H*.024,H*.026,8),{close:1,curve:1,w:.6,amp:.1});
    if(F.hold&&i===1)F.hold(d,A.hd,J);};
  drawArm(0);drawLeg(0);drawLeg(1);
  /* torso + garment, in side profile: local frame at the hip (u = up the spine, f = forward) */
  const ux=Math.sin(J.lean)*s,uy=-Math.cos(J.lean),fx=Math.cos(J.lean)*s,fy=Math.sin(J.lean)*s*s,tor=Math.hypot(J.neck[0]-J.hip[0],J.neck[1]-J.hip[1]);
  const at=(t,w)=>[J.hip[0]+ux*tor*t+fx*w*H*bulk,J.hip[1]+uy*tor*t+fy*w*H*bulk];
  const kx=(J.legs[0].k[0]+J.legs[1].k[0])/2-J.hip[0],sway=kx*.3,L=C.long,hem=t=>[J.hip[0]+sway+fx*t*H,J.hip[1]+H*(L-.04)];
  let g=[at(1,-.035),at(.92,-.052),at(.55,-.05),at(.1,-.058),at(-.02,-.05)];
  if(L>=.36){g.push([hem(-.06-L*.07)[0],hem(0)[1]],[hem(.07+L*.06)[0],hem(0)[1]+H*.006]);}else{g.push(at(-.14,-.05),at(-.14,.055));}
  g=g.concat([at(.1,.052),at(.45,.045),at(.72,.062),at(.9,.05),at(1,.03)]);
  d.wash(g,col,{amp:.3,step:6,o:.98,rw:.9});d.ink(g,{close:1,curve:1,w:.85,amp:.2});
  if(C.drape){d.ink([at(.95,-.03),at(.5,.02),at(.05,.05)],{w:.55,amp:.3,c:PAL.ink2});d.ink([at(-.05,.0),[hem(.0)[0],hem(0)[1]-H*.03]],{w:.5,c:PAL.ink2,amp:.3});d.ink([at(-.1,-.03),[hem(-.05)[0],hem(0)[1]-H*.02]],{w:.45,c:PAL.ink2,amp:.3});}
  else if(F.cl==='suit'||F.cl==='coat'){d.ink([at(.95,.03),at(.55,.035)],{w:.55,c:PAL.ink2});d.ink([at(.05,-.05),at(.05,.05)],{w:.5,c:PAL.ink2});}
  else if(F.cl==='robe'||F.cl==='tunic'||F.cl==='chiton'){d.ink([at(.12,-.055),at(.12,.05)],{w:1.4,c:'#3A2E22',amp:.1});}
  if(F.cl==='space'){const bp=[at(.95,-.04),at(.95,-.1),at(.2,-.1),at(.2,-.045)];d.wash(bp,'#DEDBD2',{amp:.2});d.ink(bp,{close:1,w:.7,amp:.15});}
  /* head */
  const hr=H*.06*(F.cl==='space'?1.45:1),hc=J.head;
  if(F.cl==='space'){const hel=E(hc[0],hc[1],hr,hr*1.02,16);d.wash(hel,'#F4F3EE',{amp:.2,o:1});d.ink(hel,{close:1,curve:1,w:.85,amp:.15});const vis=E(hc[0]+hr*.25*s,hc[1]+hr*.05,hr*.62,hr*.55,12);d.wash(vis,'#D59A3A',{amp:.15,o:1});d.ink(vis,{close:1,curve:1,w:.6,amp:.1});}
  else{d.wash(E(hc[0],hc[1]+H*.004,H*.03,H*.025,8).map(([x,y])=>[x,y+H*.035]),shade,{amp:.1,o:.9,rim:false});
   const fh=E(hc[0],hc[1],hr*.86,hr,14).map(([x,y])=>[x+(x-hc[0]>0===s>0?hr*.04*s:0),y]);d.wash(fh,skin,{amp:.2,step:5,o:1});d.ink(fh,{close:1,curve:1,w:.8,amp:.15});
   const nose=[hc[0]+hr*.82*s,hc[1]+hr*.05],np=[[nose[0],nose[1]-hr*.18],[nose[0]+hr*.2*s,nose[1]+hr*.12],[nose[0]-hr*.02*s,nose[1]+hr*.22]];d.ink(np,{w:.6,amp:.05,over:.2});
   d.dots([[hc[0]+hr*.45*s,hc[1]-hr*.12,hr*.07]]);
   const hairC=F.hair||'#4A3B2E';if(F.hairStyle!=='bald'){const hp=[[hc[0]-hr*.95*s,hc[1]+hr*.25],[hc[0]-hr*1.0*s,hc[1]-hr*.45],[hc[0]-hr*.4*s,hc[1]-hr*1.1],[hc[0]+hr*.55*s,hc[1]-hr*1.02],[hc[0]+hr*.9*s,hc[1]-hr*.5],[hc[0]+hr*.4*s,hc[1]-hr*.6],[hc[0]-hr*.2*s,hc[1]-hr*.3],[hc[0]-hr*.45*s,hc[1]+hr*.1]];
    if(F.hairStyle==='long')hp.splice(1,0,[hc[0]-hr*1.05*s,hc[1]+hr*1.1],[hc[0]-hr*.6*s,hc[1]+hr*1.15]);d.wash(hp,hairC,{amp:.2,step:5,o:1});d.ink(hp,{close:1,curve:1,w:.65,amp:.15});}
   if(F.beard){const bd=[[hc[0]-hr*.5*s,hc[1]+hr*.2],[hc[0]+hr*.75*s,hc[1]+hr*.45],[hc[0]+hr*.55*s,hc[1]+hr*1.25],[hc[0]+hr*.05*s,hc[1]+hr*1.45],[hc[0]-hr*.45*s,hc[1]+hr*.9]];d.wash(bd,F.beard,{amp:.2,step:5,o:1});d.ink(bd,{close:1,curve:1,w:.6,amp:.15});}
   if(F.hat)HATS[F.hat](d,hc,hr,s);}
  drawArm(1);
  return J;}
const HATS={
  mitre:(d,c,r,s)=>{const y=c[1]-r*.7,p=[[c[0]-r*.8,y],[c[0]-r*.6,y-r*1.2],[c[0],y-r*1.7],[c[0]+r*.6,y-r*1.2],[c[0]+r*.8,y]];d.wash(p,'#F4F1EA',{amp:.15,o:1});d.ink(p,{close:1,w:.65,amp:.1});d.line(c[0],y,c[0],y-r*1.6,{w:.9,c:PAL.gold});},
  crown:(d,c,r,s)=>{const y=c[1]-r*.75,p=[[c[0]-r*.85,y],[c[0]-r*.85,y-r*.55],[c[0]-r*.45,y-r*.25],[c[0],y-r*.7],[c[0]+r*.45,y-r*.25],[c[0]+r*.85,y-r*.55],[c[0]+r*.85,y]];d.wash(p,PAL.gold,{amp:.15,o:1});d.ink(p,{close:1,w:.65,amp:.1});},
  laurel:(d,c,r,s)=>{for(let i=-4;i<=4;i++){const a=-Math.PI/2+i*.28,x=c[0]+Math.cos(a)*r*.95,y=c[1]+Math.sin(a)*r*.95;d.wash(E(x,y,r*.22,r*.11,6).map(([u,v])=>{const q=a+Math.PI/2;return[x+(u-x)*Math.cos(q)-(v-y)*Math.sin(q),y+(u-x)*Math.sin(q)+(v-y)*Math.cos(q)];}),PAL.green,{amp:.1,o:1,rim:false});}},
  cap:(d,c,r,s)=>{const p=[[c[0]-r*.95,c[1]-r*.25],[c[0]-r*.7,c[1]-r*.95],[c[0]+r*.6,c[1]-r*.95],[c[0]+r*.95,c[1]-r*.3],[c[0]+r*1.5*s,c[1]-r*.2]];d.wash(p,'#3E4A5C',{amp:.15,o:1});d.ink(p,{close:1,curve:1,w:.65,amp:.1});},
  tricorne:(d,c,r,s)=>{const p=[[c[0]-r*1.35,c[1]-r*.45],[c[0]-r*.6,c[1]-r*1.25],[c[0]+r*.6,c[1]-r*1.25],[c[0]+r*1.35,c[1]-r*.45],[c[0],c[1]-r*.7]];d.wash(p,'#2D2A28',{amp:.15,o:1});d.ink(p,{close:1,curve:1,w:.65,amp:.1});},
  top:(d,c,r,s)=>{const p=R(c[0]-r*.7,c[1]-r*2,r*1.4,r*1.3);d.wash(p,'#262322',{amp:.1,o:1});d.ink(p,{close:1,w:.6,amp:.1});d.line(c[0]-r*1.1,c[1]-r*.7,c[0]+r*1.1,c[1]-r*.7,{w:1.4});}};
function mix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');}

/* ================= MOTION =================
   Each act returns a pose for time t (seconds). Walking uses a gait cycle
   (hip ±20°, knee peaking ~55° in swing, arms opposite, a small vertical bob),
   at about 95 steps a minute (Tudor-Locke et al. 2018: ~100 steps/min is
   ordinary walking). Idle figures breathe (~14 breaths/min) and sway a little,
   because a figure that is totally still looks dead ("moving hold").      */
const bump=(p,c,w)=>{let d=Math.abs(p-c);d=Math.min(d,1-d);return d>w?0:.5+.5*Math.cos(Math.PI*d/w);};
function gait(p,amp){amp=amp==null?1:amp;const L=q=>({h:amp*(8+20*Math.cos(TAU*q)),k:amp*(6+54*bump(q,.7,.2)+12*bump(q,.08,.08))});const a=L(p),b=L((p+.5)%1);
  return{hip:[b.h,a.h],knee:[b.k,a.k],sh:[amp*16*Math.cos(TAU*p),amp*16*Math.cos(TAU*(p+.5))],el:[12+amp*10*Math.max(0,Math.cos(TAU*p)),12+amp*10*Math.max(0,Math.cos(TAU*(p+.5)))],bob:-amp*.011*Math.cos(TAU*2*p)};}
function idlePose(t,ph){const b=Math.sin(t*TAU/4.3+ph),w=Math.sin(t*TAU/7.7+ph*1.7);return{br:b,sh:[3+b*1.1,-2-b*1.1],el:[9,7+b],head:w*2.2,hip:[1+w*.6,-1-w*.6],knee:[2,1],lean:w*.6};}
function poseMix(a,b,t){const o={};for(const k in a){const x=a[k],y=b[k]==null?x:b[k];o[k]=Array.isArray(x)?x.map((v,i)=>lerp(v,(y||[])[i]==null?v:y[i],t)):lerp(x,y,t);}for(const k in b)if(o[k]==null)o[k]=b[k];return o;}
const ACTS={
  idle:(A,t)=>({pose:Object.assign(idlePose(t,A.ph||0),A.pose||{})}),
  walk:(A,t)=>{const H=A.h,spm=A.spm||95,f=spm/120,v=2*.3*H*f,D=Math.abs(A.x1-A.x0),T1=D/v,pz=A.pause==null?2.2:A.pause,cyc=2*(T1+pz),tt=(t+(A.ph||0)*3)%cyc;
    let x,face,amp,p;if(tt<T1){x=lerp(A.x0,A.x1,tt/T1);face=A.x1>A.x0?1:-1;amp=Math.min(sm(tt/.7),sm((T1-tt)/.7));}
    else if(tt<T1+pz){x=A.x1;face=A.x1>A.x0?1:-1;amp=0;}else if(tt<2*T1+pz){const u=tt-T1-pz;x=lerp(A.x1,A.x0,u/T1);face=A.x1>A.x0?-1:1;amp=Math.min(sm(u/.7),sm((T1-u)/.7));}else{x=A.x0;face=A.x1>A.x0?-1:1;amp=0;}
    p=(t*f)%1;const g=gait(p,amp),id=idlePose(t,A.ph||0);const pose=poseMix(id,g,Math.min(1,amp*1.4));pose.lean=(A.lean||0)+amp*3;const y=A.slope?A.y+(x-A.x0)*A.slope:A.y;return{x,face:A.oneway?(A.x1>A.x0?1:-1):face,y,pose};},
  stroll:(A,t)=>{const r=ACTS.walk(Object.assign({spm:84},A),t);return r;},
  hop:(A,t)=>{const per=A.per||1.9,n=Math.floor(t/per),p=(t%per)/per,H=A.h,D=Math.abs(A.x1-A.x0),step=.5*H,hops=Math.max(1,Math.floor(D/step)),cyc=hops*2,k=n%cyc,dir=k<hops?1:-1,i=k<hops?k:k-hops,x0=dir>0?A.x0+i*step:A.x1-i*step,x=x0+dir*step*ease(p),air=Math.sin(Math.PI*p),
    land=1-air;return{x,face:dir,y:A.y,pose:{dy:-air*H*.16,hip:[18+land*14,-6+land*10],knee:[land*40+8,land*36+6],sh:[20+air*10,8-air*6],el:[30,26],lean:6+land*6,head:-2}};},
  point:(A,t)=>{const per=A.per||7,p=(t%per)/per,u=p<.25?ease(p/.25):p<.7?1:p<.9?1-ease((p-.7)/.2):0;const id=idlePose(t,A.ph||0);id.sh=[3,lerp(-2,A.ang||110,u)];id.el=[9,lerp(7,6,u)];id.head=lerp(id.head,A.look||-6,u);return{pose:Object.assign(id,A.pose||{})};},
  talk:(A,t)=>{const id=idlePose(t,A.ph||0),g=.5+.5*Math.sin(t*TAU/3.1+(A.ph||0));id.sh=[3,30+g*28];id.el=[9,40-g*20];id.head+=g*2;return{pose:Object.assign(id,A.pose||{})};},
  paint:(A,t)=>{const id=idlePose(t,A.ph||0),c=Math.sin(t*TAU/1.6),c2=Math.cos(t*TAU/1.6);id.sh=[10,158+c*8];id.el=[20,8+c2*12];id.head=-30;id.lean=-8;return{pose:Object.assign(id,A.pose||{})};},
  write:(A,t)=>{const id=idlePose(t,A.ph||0),c=Math.sin(t*TAU/.9);id.sh=[28,48+c*3];id.el=[46,52+c*6];id.head=12;id.lean=12;id.hip=[88,88];id.knee=[88,88];return{pose:Object.assign(id,A.pose||{})};},
  sit:(A,t)=>{const id=idlePose(t,A.ph||0);id.hip=[86,90];id.knee=[86,92];id.sh=[14,22];id.el=[40,46];return{pose:Object.assign(id,A.pose||{})};},
  cheer:(A,t)=>{const id=idlePose(t,A.ph||0),w=Math.sin(t*TAU/1.3+(A.ph||0)*3);id.sh=[150+w*12,165-w*10];id.el=[10+w*8,12-w*8];id.head=-10;id.dy=-Math.max(0,w)*A.h*.02;return{pose:id};},
  look:(A,t)=>{const id=idlePose(t,A.ph||0);id.head=-26+Math.sin(t*TAU/6)*4;id.lean=-4;id.sh=[6,-4];return{pose:Object.assign(id,A.pose||{})};},
  pull:(A,t)=>{const p=(t%(A.per||2.4))/(A.per||2.4),u=Math.sin(TAU*p);return{pose:{sh:[70+u*25,80+u*25],el:[40-u*25,30-u*25],lean:-10+u*8,hip:[10,-14],knee:[10,4],head:-4}};}};
function actorFrame(A,t){const fn=ACTS[A.a||'idle'],r=fn(A,t)||{};const F=Object.assign({},A,{x:r.x==null?A.x:r.x,y:r.y==null?A.y:r.y,face:r.face||A.face||1,pose:r.pose||{}});return F;}

/* ================= RUNTIME ================= */
const ARTRT={live:[],raf:0,last:0,t0:performance.now()};
function artStill(){return (typeof store!=='undefined'&&store.set&&store.set.calm)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);}
function actorSVG(A,t,uid){const d=new Pen(A.seed||hstr(uid),{uid});if(A.f)A.f(d,t,A);else drawFig(d,actorFrame(A,t));return d.frag();}
function artLoop(ts){ARTRT.raf=0;if(document.hidden){ARTRT.raf=requestAnimationFrame(artLoop);return;}
  if(ts-ARTRT.last>=33){ARTRT.last=ts;const t=(ts-ARTRT.t0)/1000;ARTRT.live=ARTRT.live.filter(e=>e.g.isConnected);
    ARTRT.live.forEach(e=>{const r=e.g.ownerSVGElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.width===0)return;e.g.innerHTML=actorSVG(e.A,t-e.t0+(e.A.t0||0),e.uid);});}
  if(ARTRT.live.length)ARTRT.raf=requestAnimationFrame(artLoop);}
function artWake(){if(!ARTRT.raf&&ARTRT.live.length)ARTRT.raf=requestAnimationFrame(artLoop);}
