/* ================= KNOWLEDGE TREE (illustrated, procedural) =================
   One seeded tree "genome" is grown continuously by a growth value g:
   - every branch has a birth point and grows in with an eased ramp
   - branch thickness follows Leonardo's rule (cross-section area of a mother
     branch = sum of its daughters; Eloy 2011, Phys. Rev. Lett.), so the trunk
     widens naturally as the crown expands
   - wood is drawn as tapered, shaded limbs; foliage as layered clumps
     (shadow → mid → highlight, light from the top-left) for an illustrated 3D look
   - health (recent accuracy) decides which clumps keep their leaves;
     struggling turns them yellow, then bare; recovery brings blossoms        */
/* v0.7: a much longer road. A strong session adds about 6–9 growth, a weak one 2–3,
   so the ancient tree takes months of steady, accurate work, not a weekend. */
const STAGES=[[0,'Sapling'],[25,'Young sapling'],[70,'Young tree'],[160,'Growing tree'],[300,'Strong tree'],[500,'Great tree'],[800,'Old tree'],[1200,'Ancient tree']];
const TGV=g=>330*(1-Math.exp(-g/520)); // visual growth: keeps adding wood and branches all the way to ~1,200
function leafFrac(hp){return clamp((hp-.35)/.5,0,1);}
function stageOf(g){let i=0;STAGES.forEach((s,j)=>{if(g>=s[0])i=j;});return i;}
const easeIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, easeOut=t=>1-Math.pow(1-t,3);
const GENOME=(function(){
  const R=rng(424242),N=[],MAXD=5,GAP=[0,6,14,26,44,70];
  function add(p,d,ang,lenF,t,birth){
    const n={i:N.length,p,d,ang,lenF,t,birth,kids:[],r:R(),r2:R(),r3:R(),r4:R()};N.push(n);if(p)p.kids.push(n);
    if(d<MAXD){
      const k=d===0?3:d===1?3:(R()<.28?3:2);
      const offs=d===0?[-.62,.58,-.04]:k===3?[-.6,.06,.56]:[-.52,.5];
      for(let j=0;j<k;j++){
        let off=offs[j]*(.78+R()*.45)+(R()-.5)*.12, na=ang+off;
        na=na*.86+(-Math.PI/2)*.14;                                  // phototropism: lean back toward the light
        const tt=d===0?[.58,.74,1][j]:(j===k-1&&k===2?1:.5+R()*.48);
        const lf=d===0?(j===2?.82:.9):(.78+R()*.3)*(off>-.15&&off<.15?.85:1);
        const b=d===0?[2,9,22][j]:birth+GAP[d+1]*(.55+R()*.9)+j*3;
        add(n,d+1,na,lf,tt,b);}
    }
    return n;}
  add(null,0,-Math.PI/2+.035,1,0,0);
  return N;
})();
const BL=[0,46,33,24,17,12.5];
function bez(G,t){const u=1-t;return [u*u*G.x0+2*u*t*G.cx+t*t*G.x1,u*u*G.y0+2*u*t*G.cy+t*t*G.y1];}
const TCACHE=new Map();
function computeTree(st){
  const key=st.g.toFixed(2)+'|'+st.hp.toFixed(3)+'|'+(st.bloom||0).toFixed(2);
  if(TCACHE.has(key))return TCACHE.get(key);
  const g=TGV(st.g),S=.2+.8*(1-Math.exp(-g/300)),lf=leafFrac(st.hp),bl=clamp((st.bloom||0)/3,0,1),Gs=[];
  GENOME.forEach(n=>{
    const ramp=n.d===0?1:easeOut(clamp((g-n.birth)/(24+12*n.d),0,1));
    if(ramp<=.001||(n.p&&!Gs[n.p.i])){Gs[n.i]=null;return;}
    let x0=160,y0=286;if(n.p)[x0,y0]=bez(Gs[n.p.i],n.t);
    const age=clamp((g-n.birth)/420,0,1),L=n.d===0?22+52*(1-Math.exp(-g/190))+14*clamp((g-200)/500,0,1):BL[n.d]*n.lenF*S*ramp*(1+(n.d<=2?.38:.18)*age);
    const droop=n.d>=2?L*.1*Math.abs(Math.cos(n.ang)):0,bend=(n.r-.5)*L*.32;
    const x1=x0+Math.cos(n.ang)*L,y1=y0+Math.sin(n.ang)*L+droop;
    Gs[n.i]={n,x0,y0,x1,y1,cx:(x0+x1)/2-Math.sin(n.ang)*bend,cy:(y0+y1)/2+Math.cos(n.ang)*bend,L,ramp,d:n.d};});
  // Leonardo's rule: area flows from tips to trunk
  const A=new Array(GENOME.length).fill(0);
  for(let i=GENOME.length-1;i>=0;i--){const G=Gs[i];if(!G)continue;let s=0;G.n.kids.forEach(k=>{if(Gs[k.i])s+=A[k.i];});A[i]=s+G.ramp*.9;}
  const c=.62+.5*S;
  Gs.forEach(G=>{if(!G)return;const a=A[G.n.i];G.w0=Math.max(.7,c*Math.sqrt(a))*(G.d===0?1.25:1);
    let mk=0;G.n.kids.forEach(k=>{if(Gs[k.i]&&k.t>.95)mk=Math.max(mk,A[k.i]);});
    G.w1=Math.max(.55,c*Math.sqrt(Math.max(mk,a*.3))*(G.d===0?1.1:1));});
  // foliage
  const clumps=[],leaves=[];let count=0;
  Gs.forEach(G=>{if(!G)return;const n=G.n,visKids=n.kids.filter(k=>Gs[k.i]&&Gs[k.i].ramp>.35).length;
    const thr=n.r3*.93,vis=clamp((lf-thr)/.12,0,1),sick=clamp(1-(lf-thr)/.32,0,1)*.85+(1-lf)*.25;
    if(n.d===0&&visKids&&g<34){ // the sapling's three leaves stay on while the first shoots come in, then give way to the crown
      const fade=clamp(1-(g-18)/16,0,1),sz=(7+9*S)*.9;
      if(fade>0&&vis>0)[[0,-.95,1],[-.82,-.35,.86],[.82,-.35,.86]].forEach(([dx,dy,f])=>{leaves.push({x:G.x1+dx*sz*.62,y:G.y1+dy*sz*.62,a:n.ang,sz:sz*f*(.4+.6*fade),sick,n});});
      count+=Math.round(3*vis*fade);}
    if(n.d<=1&&!visKids){ // seedling: three round leaves on the trunk tip, one or two on young side shoots
      const sz=(7+9*S)*(.4+.6*G.ramp)*(.5+.5*vis);
      if(vis>0){if(n.d===0){const fade=clamp(1-(g-26)/40,0,1); // the sapling's three leaves give way to the crown
          if(fade>0)[[0,-.95,1],[-.82,-.35,.86],[.82,-.35,.86]].forEach(([dx,dy,f])=>{leaves.push({x:G.x1+dx*sz*.62,y:G.y1+dy*sz*.62,a:n.ang,sz:sz*f*(.55+.45*fade),sick,n});});count+=Math.round(3*vis*fade);}
        else{leaves.push({x:G.x1,y:G.y1,a:n.ang,sz,sick,n});count+=Math.round(2*vis);}}
      return;}
    if(n.d===5||(n.d===4&&n.r2<.5)||(n.d>=2&&!visKids)){
      const r=(7+(5-n.d)*1.6+3.6*n.r2)*(.62+.38*S)*(.45+.55*G.ramp);
      const out=2.2*S,cx=G.x1+Math.cos(n.ang)*out,cy=G.y1+Math.sin(n.ang)*out-1;
      if(vis>0){clumps.push({x:cx,y:cy,r:r*(.4+.6*vis),sick,n,bl:n.r2<bl*.72});count+=Math.round(vis*(3+r*1.25));}
    }});
  // crown lighting: one light from the top-left shades the whole crown like a sphere
  if(clumps.length){const mx=clumps.reduce((a,k)=>a+k.x,0)/clumps.length,my=clumps.reduce((a,k)=>a+k.y,0)/clumps.length;
    const rc=Math.max(8,...clumps.map(k=>Math.hypot(k.x-mx,k.y-my)));
    clumps.forEach(k=>{k.lt=clamp(((mx-k.x)*.5+(my-k.y)*.86)/rc,-1,1);});}
  // bounding box
  let minX=160,maxX=160,minY=286;
  Gs.forEach(G=>{if(!G)return;minX=Math.min(minX,G.x1-G.w0);maxX=Math.max(maxX,G.x1+G.w0);minY=Math.min(minY,G.y1);});
  clumps.forEach(k=>{minX=Math.min(minX,k.x-k.r*1.3);maxX=Math.max(maxX,k.x+k.r*1.3);minY=Math.min(minY,k.y-k.r*1.25);});
  leaves.forEach(l=>{minY=Math.min(minY,l.y-l.sz);minX=Math.min(minX,l.x-l.sz);maxX=Math.max(maxX,l.x+l.sz);});
  const out={Gs,clumps,leaves,count,minX,maxX,minY,S,lf};
  if(TCACHE.size>400)TCACHE.clear();TCACHE.set(key,out);return out;
}
function leafCount(t){return computeTree(t).count;}
function camera(T,fit){
  if(fit==='dots'){ // tree tab: zoom in so the tree fills the frame and every topic dot can sit on it
    const half=Math.max(160-T.minX,T.maxX-160)+8;let h=Math.max((296-T.minY)*1.12,46),w=Math.max(h*320/300,half*2);h=w*300/320;return {x:160-w/2,y:298-h,w,h};}
  const half=Math.max(160-T.minX,T.maxX-160)+(fit?6:14);
  let h=Math.max((296-T.minY)*(fit?1.1:1.2),fit?52:120),w=Math.max(h*320/300,half*2);h=w*300/320;
  return {x:160-w/2,y:298-h,w,h};}
const hsl=(h,s,l)=>'hsl('+h.toFixed(0)+' '+s.toFixed(0)+'% '+l.toFixed(0)+'%)';
const BARK={b:'#8A6649',s:'#634634',h:'#B8946F'},INK='#3A2A20';
function limb(G){
  const {x0,y0,cx,cy,x1,y1,w0,w1}=G,wm=(w0+w1)/2;
  const nrm=(dx,dy)=>{const l=Math.hypot(dx,dy)||1;return [-dy/l,dx/l];};
  const [ax,ay]=nrm(cx-x0,cy-y0),[bx,by]=nrm(x1-cx,y1-cy),[mx,my]=nrm(x1-x0,y1-y0);
  const P=(x,y,nx,ny,k)=>(x+nx*k).toFixed(1)+' '+(y+ny*k).toFixed(1);
  const sd=mx>0?1:-1; // shadow on the right-facing side (light from top-left)
  const band=(k0,k1)=>'M'+P(x0,y0,ax,ay,sd*w0*k0)+'Q'+P(cx,cy,mx,my,sd*wm*k0)+' '+P(x1,y1,bx,by,sd*w1*k0)+'L'+P(x1,y1,bx,by,sd*w1*k1)+'Q'+P(cx,cy,mx,my,sd*wm*k1)+' '+P(x0,y0,ax,ay,sd*w0*k1)+'Z';
  const iw=Math.max(.32,Math.min(1.1,w0*.075));let hx='';
  if(w0>3.2){const n=Math.min(5,Math.floor(w0/2.2));for(let i=1;i<=n;i++){const t=i/(n+1),u=1-t,px=u*u*x0+2*u*t*cx+t*t*x1,py=u*u*y0+2*u*t*cy+t*t*y1,ww=w0+(w1-w0)*t,o=((i*37)%10/10-.5)*ww*.5;
    hx+='M'+(px+mx*o).toFixed(1)+' '+(py+my*o).toFixed(1)+'l'+((x1-x0)*.035).toFixed(2)+' '+((y1-y0)*.035).toFixed(2);}}
  return '<path d="'+band(-.5,.5)+'" fill="'+BARK.b+'"/><path d="'+band(.1,.5)+'" fill="'+BARK.s+'" opacity=".75"/>'+(w0>2.2?'<path d="'+band(-.36,-.16)+'" fill="'+BARK.h+'" opacity=".55"/>':'')+
    '<circle cx="'+x1.toFixed(1)+'" cy="'+y1.toFixed(1)+'" r="'+(w1/2).toFixed(2)+'" fill="'+BARK.b+'"/>'+
    '<path d="'+band(-.5,.5)+'" fill="none" stroke="'+INK+'" stroke-width="'+iw.toFixed(2)+'" stroke-linejoin="round" opacity=".8"/>'+(hx?'<path d="'+hx+'" stroke="'+INK+'" stroke-width="'+(iw*.7).toFixed(2)+'" stroke-linecap="round" opacity=".45" fill="none"/>':'');}
function puffs(k,layer){const r=k.r,n=k.n,a=n.r4*6.28,sk=k.sick,lt=k.lt||0,hue=126-86*sk+lt*4,sat=44-6*sk;let s='';
  const C=(x,y,rr,l,op)=>'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+rr.toFixed(1)+'" fill="'+hsl(hue,sat,l)+'"'+(op?' opacity="'+op+'"':'')+'/>';
  if(layer===0){s+=C(k.x+1.2,k.y+1.6,r*1.12,21+5*lt+10*sk)+C(k.x+Math.cos(a)*r*.7+1,k.y+Math.sin(a)*r*.4+1.4,r*.82,20+5*lt+10*sk);}
  else if(layer===-1){const O=(x,y,rr)=>'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+rr.toFixed(1)+'"/>';s+=O(k.x+1.2,k.y+1.6,r*1.12)+O(k.x+Math.cos(a)*r*.7+1,k.y+Math.sin(a)*r*.4+1.4,r*.82)+O(k.x-.5,k.y-.6,r*.9);}
  else if(layer===1){s+=C(k.x-.5,k.y-.6,r*.9,31+8*lt+12*sk)+C(k.x+Math.cos(a+2)*r*.52,k.y+Math.sin(a+2)*r*.34-.6,r*.64,32+8*lt+12*sk);}
  else if(lt>.05){const f=clamp((lt-.05)/.9,0,1);s+=C(k.x-r*.26,k.y-r*.3,r*(.42+.2*f),38+10*f+10*sk,.7);
}
  return s;}
const LEAFP='M0 0C-.34-.24-.38-.74 0-1C.38-.74.34-.24 0 0Z',LEAFH='M0 0C.34-.24.38-.74 0-1Z';
/* v0.7: leaves are drawn as round green dots only (no leaf-shaped leaves) */
function leafDot(l){const hue=124-80*l.sick,r=Math.max(1.6,l.sz*.42);
  return '<circle cx="'+l.x.toFixed(1)+'" cy="'+(l.y-r*.3).toFixed(1)+'" r="'+r.toFixed(2)+'" fill="'+hsl(hue,48,44+10*l.sick)+'" stroke="'+INK+'" stroke-width=".7" stroke-opacity=".55"/>'+
   '<circle cx="'+(l.x-r*.3).toFixed(1)+'" cy="'+(l.y-r*.62).toFixed(1)+'" r="'+(r*.38).toFixed(2)+'" fill="#fff" opacity=".16"/>';}
function leafPair(l){const deg=l.a*180/Math.PI+90,hue=124-80*l.sick;let s='';
  [-48,42].forEach((o,i)=>{s+='<g transform="translate('+l.x.toFixed(1)+' '+l.y.toFixed(1)+') rotate('+(deg+o).toFixed(0)+') scale('+(l.sz*(i?.92:1)).toFixed(2)+')"><path d="'+LEAFP+'" fill="'+hsl(hue,52,44+10*l.sick)+'" stroke="'+INK+'" stroke-width=".06" stroke-opacity=".7"/><path d="'+LEAFH+'" fill="'+hsl(hue,50,32+10*l.sick)+'"/><path d="M0 0L0-.92" stroke="'+hsl(hue,40,62)+'" stroke-width=".05" stroke-linecap="round"/></g>';});
  return s;}
function flower(x,y,s,c){let o='<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+s.toFixed(2)+')">';
  for(let i=0;i<5;i++){const a=i*72*Math.PI/180-1.57;o+='<circle cx="'+(Math.cos(a)*1.45).toFixed(2)+'" cy="'+(Math.sin(a)*1.45).toFixed(2)+'" r="1.25" fill="'+c+'"/>';}
  return o+'<circle r=".8" fill="#FFD43B"/></g>';}
function groundSVG(cam,T){
  const y=286,cw=Math.max(18,(T.maxX-T.minX)*.46);
  return '<ellipse cx="'+(cam.x+cam.w*.18).toFixed(1)+'" cy="'+(y+cam.h*.05).toFixed(1)+'" rx="'+(cam.w*.55).toFixed(1)+'" ry="'+(cam.h*.13).toFixed(1)+'" fill="var(--good)" opacity=".10"/>'+
    '<ellipse cx="'+(cam.x+cam.w*.9).toFixed(1)+'" cy="'+(y+cam.h*.06).toFixed(1)+'" rx="'+(cam.w*.5).toFixed(1)+'" ry="'+(cam.h*.11).toFixed(1)+'" fill="var(--good)" opacity=".08"/>'+
    '<path d="M'+(cam.x-10).toFixed(1)+' '+(y+1)+'Q160 '+(y-cam.h*.02).toFixed(1)+' '+(cam.x+cam.w+10).toFixed(1)+' '+(y+1)+'V'+(cam.y+cam.h+10).toFixed(1)+'H'+(cam.x-10).toFixed(1)+'Z" fill="var(--grass)"/>'+
    '<ellipse cx="'+(160+cw*.1).toFixed(1)+'" cy="'+(y+.8).toFixed(1)+'" rx="'+cw.toFixed(1)+'" ry="'+Math.max(1.4,cw*.12).toFixed(1)+'" fill="#000" opacity=".13"/>'+
    '<path d="M'+(cam.x-10).toFixed(1)+' '+(y+1)+'Q160 '+(y-cam.h*.02).toFixed(1)+' '+(cam.x+cam.w+10).toFixed(1)+' '+(y+1)+'" fill="none" stroke="'+INK+'" stroke-width="'+(cam.w/320*.8).toFixed(2)+'" opacity=".45" filter="url(#tink)"/>'+tufts(cam,y);}
function tufts(cam,y){const z=cam.w/320;let s='<g stroke="'+INK+'" stroke-linecap="round" fill="none" opacity=".5" stroke-width="'+(.7*z).toFixed(2)+'">';
  for(let i=0;i<9;i++){const x=cam.x+cam.w*((i*.137+.05)%1),yy=y+cam.h*.012+((i*7)%5)*z*.6,h=(3+(i%3))*z;if(Math.abs(x-160)<14*z)continue;
    s+='<path d="M'+(x-1.4*z).toFixed(1)+' '+yy.toFixed(1)+'q'+(-.4*z).toFixed(2)+' '+(-h*.6).toFixed(2)+' '+(-1.2*z).toFixed(2)+' '+(-h).toFixed(2)+'M'+x.toFixed(1)+' '+yy.toFixed(1)+'v'+(-h*1.15).toFixed(2)+'M'+(x+1.4*z).toFixed(1)+' '+yy.toFixed(1)+'q'+(.4*z).toFixed(2)+' '+(-h*.6).toFixed(2)+' '+(1.3*z).toFixed(2)+' '+(-h*.9).toFixed(2)+'"/>';}
  return s+'</g>';}
function sceneSVG(st){
  const T=computeTree(st),G=T.Gs[0];let s='';
  let rim='';T.clumps.forEach(k=>{rim+=puffs(k,-1);});
  if(rim)s+='<g fill="none" stroke="'+INK+'" stroke-width=".9" opacity=".55" filter="url(#tink)">'+rim+'</g>';
  s+='<g filter="url(#twash)">';
  T.clumps.forEach(k=>{if(k.n.d<=3)s+=puffs(k,0);});
  T.clumps.forEach(k=>{if(k.n.d>3)s+=puffs(k,0);});
  s+='</g>';
  // root flare + trunk bark
  const wT=G.w0,x=160,y=286;
  s+='<path d="M'+(x-wT*1.05).toFixed(1)+' '+(y+1)+'C'+(x-wT*.6).toFixed(1)+' '+(y+.5)+' '+(x-wT*.5).toFixed(1)+' '+(y-wT*.35).toFixed(1)+' '+(x-wT*.48).toFixed(1)+' '+(y-wT*.9).toFixed(1)+'L'+(x+wT*.5).toFixed(1)+' '+(y-wT*.9).toFixed(1)+'C'+(x+wT*.52).toFixed(1)+' '+(y-wT*.35).toFixed(1)+' '+(x+wT*.65).toFixed(1)+' '+(y+.5)+' '+(x+wT*1.1).toFixed(1)+' '+(y+1)+'Z" fill="'+BARK.b+'"/>';
  T.Gs.forEach(Gi=>{if(Gi)s+=limb(Gi);});
  s+='<g filter="url(#twash)">';T.clumps.forEach(k=>{s+=puffs(k,1);});T.clumps.forEach(k=>{s+=puffs(k,2);});s+='</g>';
  T.leaves.forEach(l=>{s+=leafDot(l);});
  if(stageOf(st.g)>=3&&T.Gs.length>4){const tips=T.Gs.filter(G=>G&&G.d>=1&&G.w1>.8&&G.x1>165).sort((a,b)=>(b.x1-a.x1)-(b.y1-a.y1)*.3);const G=tips[0];
    if(G){const bx=G.x1,by=G.y1-.4,k=Math.max(1.6,(T.maxX-T.minX)/110);s+='<g class="tbird" transform="translate('+bx.toFixed(1)+' '+by.toFixed(1)+') scale('+k.toFixed(2)+')"><path d="M-3.2-2.2C-2.6-4.4 1.6-4.6 2.6-2.4 3.6-2.6 4.6-2.2 5.2-1.8 4.4-1.4 3.6-1.2 3-.6 2.2 1 -1.4 1.2-3.2-.4-4.6-.4-5.6-.2-6.4.2-5.6-.8-4.4-1.6-3.2-2.2Z" fill="#5C6F8A" stroke="'+INK+'" stroke-width=".35"/><path d="M-1-2.6C0-1.4 1.2-1.2 2-1.6" stroke="'+INK+'" stroke-width=".3" fill="none"/><circle cx="3" cy="-2.9" r=".42" fill="'+INK+'"/><path d="M5.1-2 6.3-2.2 5.2-1.6Z" fill="#E8A33D"/><path d="M-.6.6v1.2M.8.6v1.2" stroke="'+INK+'" stroke-width=".3"/><path d="M-2.2-1.2C-1-.6.4-.4 1.4-.9" stroke="#F2C9A0" stroke-width=".9" fill="none" opacity=".8"/></g>';}}
  T.clumps.forEach(k=>{if(!k.bl)return;const r=k.r,a=k.n.r4*6.28;
    s+=flower(k.x+Math.cos(a)*r*.45,k.y+Math.sin(a)*r*.4,r*.13,'#F783AC')+flower(k.x+Math.cos(a+2.4)*r*.55,k.y+Math.sin(a+2.4)*r*.45-1,r*.11,'#FCC2D7')+(r>6?flower(k.x-r*.2,k.y-r*.5,r*.1,'#FAA2C1'):'');});
  return s;}
/* Topic dots (v0.7.1): every dot sits ON the tree, never in the air.
   Each subject owns a main limb (its branch), so a subject's topics gather on the
   same part of the crown. Spots come from the foliage clumps, the round leaves and
   points along the branches. If the tree is small the view zooms in, and if there
   are more topics than room, the dots get smaller rather than leaving the tree. */
function treeSpots(T){const sp=[],root=n=>{let m=n;while(m&&m.d>2)m=m.p;return m;};
  T.clumps.forEach(k=>{const r=k.r;[[0,0],[.5,-.35],[-.5,-.3],[.42,.38],[-.4,.4],[0,-.62]].forEach(([dx,dy],i)=>sp.push({x:k.x+dx*r,y:k.y+dy*r,n:root(k.n),w:i?1:2}));});
  T.leaves.forEach(l=>{const r=l.sz*.42;[[0,0,2],[-.45,-.2,1.6],[.45,-.2,1.6],[0,.42,1.4],[0,-.5,1.4]].forEach(([dx,dy,w])=>sp.push({x:l.x+dx*r,y:l.y-r*.3+dy*r,n:root(l.n),w}));});
  T.Gs.forEach(G=>{if(!G)return;const ts=G.d===0?[.62,.82]:[.5,1];ts.forEach(t=>{const u=1-t;sp.push({x:u*u*G.x0+2*u*t*G.cx+t*t*G.x1,y:u*u*G.y0+2*u*t*G.cy+t*t*G.y1,n:root(G.n),w:G.d===0?.3:.6});});});
  return sp;}
function dotsSVG(st,cam){
  const played=Object.keys(store.th).filter(id=>TH[id]&&!TH[id].basic&&store.th[id].n).sort((a,b)=>SUBJECTS.indexOf(TH[a].sub)-SUBJECTS.indexOf(TH[b].sub)||(store.th[a].first||0)-(store.th[b].first||0));
  if(!played.length)return '';
  const T=computeTree(st),z=cam.w/320,spots=treeSpots(T);
  // limbs, left to right; subjects map onto them in a fixed order so a subject keeps its branch as the tree grows
  const limbs=uniq(spots.map(s=>s.n)).filter(Boolean).map(n=>{const ps=spots.filter(s=>s.n===n);return {n,x:ps.reduce((a,s)=>a+s.x,0)/ps.length};}).sort((a,b)=>a.x-b.x);
  const limbOf=sub=>limbs.length?limbs[clamp(Math.floor(Math.max(0,SUBJECTS.indexOf(sub))/SUBJECTS.length*limbs.length),0,limbs.length-1)].n:null;
  let place=null,k=1;
  for(;k>=.4;k*=.88){const used=[],minD=19*z*k;let ok=true;
    for(const id of played){const L=limbOf(TH[id].sub),far=c=>used.every(u=>Math.hypot(u.x-c.x,u.y-c.y)>=minD);
      let best=null,bs=-1;
      [spots.filter(s=>s.n===L),spots].some(pool=>{pool.forEach(c=>{if(!far(c))return;const d=used.length?Math.min(...used.map(u=>Math.hypot(u.x-c.x,u.y-c.y))):0;const sc=c.w*10+Math.min(d,minD*2.2)/z-(c.y-T.minY)*.02/z;if(sc>bs){bs=sc;best=c;}});return !!best;});
      if(!best){ok=false;break;}used.push(Object.assign({id},best));}
    if(ok){place=used;break;}}
  if(!place){k=.4;place=played.map((id,i)=>Object.assign({id},spots[Math.floor((i+.5)/played.length*spots.length)]));} // crowded: still on the tree, overlapping
  let s='';const sc=z*Math.max(.45,Math.min(1,k));
  place.forEach(p=>{const id=p.id,stt=store.th[id],t=tier(stt),due=isDue(stt,id),col=SUBJ[TH[id].sub];
    s+='<g class="tdot" data-th="'+id+'" role="button" aria-label="'+esc(TH[id].title)+', '+TIER[t][0]+'"><circle r="'+(Math.max(14*z,20*sc)).toFixed(1)+'" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" fill="transparent"/>'+
      '<g transform="translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+') scale('+sc.toFixed(3)+')"><g class="dc"><circle r="9.6" fill="#000" opacity=".16" cy="1.4"/>'+(t==='mastered'?'<circle r="12" fill="#FFD43B" opacity=".5"/>':'')+
      '<circle r="8" fill="'+(due?'#fff':col)+'" stroke="'+(due?col:'#fff')+'" stroke-width="'+(due?3:2.4)+'"'+(due?' stroke-dasharray="3 2.4"':'')+'/>'+
      (t==='mastered'?'<path d="M0-4.2 1.2-1.3 4.2-1.2 1.9.8 2.6 3.8 0 2.1-2.6 3.8-1.9.8-4.2-1.2-1.2-1.3Z" fill="#fff"/>':'')+'</g></g></g>';});
  return s;}
const TDEFS='<defs><filter id="twash" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" xChannelSelector="R" yChannelSelector="G"/></filter>'+
 '<filter id="tink" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale=".9" xChannelSelector="R" yChannelSelector="G"/></filter>'+
 '<filter id="tgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="3" seed="11"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .27  0 0 0 0 .2  0 0 0 .9 0"/></filter></defs>';
function treeSVG(st,o){
  o=o||{};const from=o.prev||st,fit=o.zoom==='fit'?true:o.dots?'dots':false;
  const camT=camera(computeTree(st),fit),camF=camera(computeTree(from),fit);
  const cam=o.prev?{x:Math.min(camT.x,camF.x),y:Math.min(camT.y,camF.y),w:Math.max(camT.w,camF.w),h:Math.max(camT.h,camF.h)}:camT;
  const vb=cam.x.toFixed(1)+' '+cam.y.toFixed(1)+' '+cam.w.toFixed(1)+' '+cam.h.toFixed(1);
  return '<svg class="tsvg" viewBox="'+vb+'" role="img" aria-label="Knowledge tree: '+STAGES[stageOf(st.g)][1]+', '+leafCount(st)+' leaves"'+(o.prev?' data-from=\''+JSON.stringify(from)+'\' data-to=\''+JSON.stringify(st)+'\' data-fit="'+(fit?1:0)+'"':'')+'>'+
    TDEFS+'<g class="ground">'+groundSVG(cam,computeTree(o.prev?from:st))+'</g><g class="tsway"><g class="scene">'+sceneSVG(from)+'</g><g class="fx"></g></g>'+'<rect class="tgrain" x="'+(cam.x-20).toFixed(1)+'" y="'+(cam.y-20).toFixed(1)+'" width="'+(cam.w+40).toFixed(1)+'" height="'+(cam.h+40).toFixed(1)+'" filter="url(#tgrain)" opacity=".16" style="mix-blend-mode:multiply;pointer-events:none"/>'+(o.dots?'<g class="dots">'+dotsSVG(st,cam)+'</g>':'')+'</svg>';}
/* growth animation: every frame is a real tree at an in-between growth
   value, so branches extend, the trunk thickens and clumps swell smoothly.
   Easing in and out (slow in / slow out) and follow-through from the classic
   animation principles; falling leaves are particles with gravity and drift. */
function animateTree(box){
  const svg=box.querySelector('svg');if(!svg||!svg.dataset.from)return;
  const A=JSON.parse(svg.dataset.from),B=JSON.parse(svg.dataset.to),fit=svg.dataset.fit==='1',scene=svg.querySelector('.scene'),gr=svg.querySelector('.ground'),fx=svg.querySelector('.fx');
  const TA=computeTree(A),TB=computeTree(B),camA=camera(TA,fit),camB=camera(TB,fit);
  const calm=store.set.calm||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const lost=TA.clumps.filter(k=>!TB.clumps.some(q=>q.n===k.n)).concat(TA.leaves.filter(l=>!TB.leaves.some(q=>q.n===l.n)).map(l=>({x:l.x,y:l.y,r:l.sz*.6,sick:l.sick})));
  const thin=TA.count-TB.count;
  const setFrame=st=>{const T=computeTree(st);scene.innerHTML=sceneSVG(st);};
  const dropLeaves=()=>{let n=0,s='';const R=rng(99);const src=lost.length?lost:(thin>4?TB.clumps.slice(0,12):[]);
    src.slice(0,26).forEach(k=>{for(let j=0;j<(lost.length?2:1);j++){if(n++>34)return;const x=k.x+(R()-.5)*k.r,y=k.y+(R()-.5)*k.r*.6,hue=60-30*R();
      s+='<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')"><circle class="fleaf" r="'+(1.8+R()*1.4).toFixed(1)+'" fill="'+hsl(hue,62,50)+'" stroke="'+INK+'" stroke-width=".4" stroke-opacity=".5" style="--dy:'+(288-y).toFixed(1)+'px;--dx:'+((R()-.5)*30).toFixed(1)+'px;--rot:'+(180+R()*360|0)+'deg;animation-delay:'+(R()*700|0)+'ms;animation-duration:'+(1500+R()*900|0)+'ms"/></g>';}});
    fx.innerHTML=s;};
  if(calm){setFrame(B);svg.setAttribute('viewBox',[camB.x,camB.y,camB.w,camB.h].map(v=>v.toFixed(1)).join(' '));gr.innerHTML=groundSVG(camB,TB);return;}
  svg.classList.add('anim');
  const dur=2000,t0=performance.now()+450;let dropped=false;
  function frame(now){const p=clamp((now-t0)/dur,0,1),e=easeIO(p);
    if(!dropped&&p>.05&&B.hp<A.hp){dropped=true;dropLeaves();}
    const st={g:A.g+(B.g-A.g)*e,hp:A.hp+(B.hp-A.hp)*e,bloom:(A.bloom||0)+((B.bloom||0)-(A.bloom||0))*e};
    setFrame(st);
    const cm={x:camA.x+(camB.x-camA.x)*e,y:camA.y+(camB.y-camA.y)*e,w:camA.w+(camB.w-camA.w)*e,h:camA.h+(camB.h-camA.h)*e};
    svg.setAttribute('viewBox',cm.x.toFixed(1)+' '+cm.y.toFixed(1)+' '+cm.w.toFixed(1)+' '+cm.h.toFixed(1));gr.innerHTML=groundSVG(cm,computeTree(st));
    if(p<1&&svg.isConnected)requestAnimationFrame(frame);else svg.classList.remove('anim');}
  requestAnimationFrame(frame);
}
