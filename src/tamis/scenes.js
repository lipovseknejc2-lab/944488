/* ============ STEP SCENES ============
   Close views of what the hands are doing, drawn on a 200x150 stage. Every scene is a pure function of
   time, so motion is exact and can be frozen. Hands are built once per grip and only ever moved and
   turned, never stretched. Everything rests on something and stays inside the stage; arms enter from the edge. */
const INK='var(--sc-ink)',SKIN='var(--sc-skin)',CARD='var(--sc-card)';
const f2=n=>Math.round(n*100)/100;
const P=(d,c='ink',w=2.2,extra='')=>`<path d="${d}" style="stroke:var(--sc-${c})" stroke-width="${w}" ${extra}/>`;
const Fp=(d,c,o=1)=>`<path d="${d}" style="fill:var(--sc-${c});stroke:none" opacity="${o}"/>`;
const S2=(d,fill,w=2,extra='')=>`<path d="${d}" style="fill:${fill};stroke:${INK}" stroke-width="${w}" ${extra}/>`;
const N=(d,fill,o=1)=>`<path d="${d}" style="fill:${fill};stroke:none" opacity="${o}"/>`;
const Ln=(d,col,w=2,o=1)=>`<path d="${d}" style="stroke:${col}" stroke-width="${w}" opacity="${o}"/>`;
const E=(cx,cy,rx,ry,c='ink',w=2.2,extra='')=>`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" style="stroke:var(--sc-${c})" stroke-width="${w}" ${extra}/>`;
const O=(cx,cy,rx,ry,fill,w=2,extra='')=>`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" style="fill:${fill};stroke:${w?INK:'none'}" stroke-width="${w}" ${extra}/>`;
const TX=(x,y,s,size=11,c='ink')=>`<text x="${x}" y="${y}" style="fill:var(--sc-${c});stroke:none;font:650 ${size}px var(--sans);font-variant-numeric:tabular-nums" text-anchor="middle">${escH(s)}</text>`;
const G=(tr,body,extra='')=>`<g transform="${tr}" ${extra}>${body}</g>`;
const at=(x,y,body,rot=0,flip=1)=>G(`translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${flip} 1)`,body);
const cyc=(t,p)=>(t%p)/p,clamp01=k=>k<0?0:k>1?1:k,eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,wave=(t,s=1,ph=0)=>Math.sin(t*s+ph);
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const lerpC=(a,b,k)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*clamp01(k)).toString(16).padStart(2,'0')).join('')};
const shade=(cx,y,rx,o=.12)=>`<ellipse cx="${f1(cx)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(rx*.09+1.5)}" style="fill:${INK};stroke:none" opacity="${o}"/>`;

/* ---- the hands ---- */
const skin=(d)=>`<path d="${d}" style="fill:${SKIN};stroke:${INK}" stroke-width="1.5"/>`;
const crease=(d)=>`<path d="${d}" style="stroke:${INK}" stroke-width=".9" opacity=".45" fill="none"/>`;
/* forearm from the wrist at (x,y) heading in direction deg, long enough to leave the stage; chef's cuff */
function arm(x,y,deg,w=17){const a=deg*Math.PI/180,u=[Math.cos(a),Math.sin(a)],n=[-u[1],u[0]],p=(d,s)=>`${f1(x+u[0]*d+n[0]*s)} ${f1(y+u[1]*d+n[1]*s)}`,h=w/2;
 return skin(`M${p(-6,-h+1)}C${p(4,-h)} ${p(14,-h-1)} ${p(24,-h-2)}L${p(24,h+2)}C${p(14,h+1)} ${p(4,h)} ${p(-6,h-1)}Z`)+
 `<path d="M${p(23,-h-4)}L${p(190,-h-9)}L${p(190,h+9)}L${p(23,h+4)}Z" style="fill:var(--sc-sleeve);stroke:${INK}" stroke-width="1.6"/>`+
 `<path d="M${p(23,-h-4)}L${p(31,-h-4.4)}L${p(31,h+4.4)}L${p(23,h+4)}Z" style="fill:var(--sc-accent);stroke:${INK}" stroke-width="1.3"/>`}
/* each grip is one drawn silhouette, with the fingers told apart by a few creases */
const hp=(d,w=1.6)=>`<path d="${d}" style="fill:${SKIN};stroke:${INK}" stroke-width="${w}"/>`;
const nail=(x,y,r,rx=2.5,ry=1.5)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" style="fill:#fff;fill-opacity:.5;stroke:${INK}" stroke-width=".7"/>`;
/* a fist round a handle that runs from (0,0) towards +x, thumb along the top */
const handGrip=()=>arm(29,-8,-28)+
 hp('M33 -15C25 -19 13 -18 6 -14C0 -11 -3.4 -5 -2.6 1C-2.4 6.6 .4 10.8 4.4 11C7 11.2 8.6 9.6 9 7.8C9.8 11 12.4 12.6 15.2 12C17.6 11.6 18.6 9.8 18.6 8C19.6 10.8 22 11.8 24.4 11C26.4 10.2 27.2 8.4 27 6.6C28.6 8.8 31.4 8.8 33 7C34.8 4.8 35.6 2 35.4 -2Z')+
 crease('M9 7.8C8 3 8.600000000000001 -2 11 -6M18.6 8C17.4 3 18 -2 20.4 -7M27 6.6C25.8 2.4 26.2 -2 28.2 -6')+
 hp('M31 -15.6C23 -19.6 12 -16 4 -11C.6 -8.6 .4 -4.2 4 -3.8C8 -3.4 11.6 -7.4 18 -8.4C22 -9 26 -7.6 30 -6',1.5)+nail(5.4,-7.2,-30);
/* the guiding claw: fingertips at (0,0) tucked under, knuckles forward, arm to the upper left */
const handClaw=()=>arm(-29,-21,205)+
 hp('M-34 -29C-26 -33.6 -14 -34 -7 -30C0 -29 5.4 -23.6 5.4 -17C5.4 -11 3.6 -5 1.4 -.6C0 2 -3.6 1.8 -4.2 -.8L-5 -5.6C-5.6 -2.4 -7 -.4 -9.4 -.4C-12 -.4 -13 -2.8 -12.4 -6C-13.4 -3.6 -15.4 -2.6 -17.4 -3.6C-19.8 -4.8 -19.6 -8 -18.4 -11C-22.6 -9.4 -28 -10.6 -32 -14.6Z')+
 crease('M-5 -5.6C-4.4 -11 -5.6 -18 -9.6 -22M-12.4 -6C-12 -11 -13.2 -17 -17 -21M-18.4 -11C-19 -15 -21.4 -18 -24.6 -19.6M-9 -27C-3 -26 .4 -21 0 -15')+
 nail(-1.8,-2.4,100,2.2,1.4);
/* the heel of the hand pushing: the heel touches (0,0), fingers rest forward to the left */
const handHeel=()=>arm(10,-11,-30)+
 hp('M14 -18.6C5 -23.6 -9 -23.6 -18 -19C-25.4 -15 -30.4 -9.6 -32.4 -3.8C-34 .6 -29.4 3.4 -25.8 1C-23.4 -3 -20.4 -6.6 -16 -8C-12 -8.8 -9.4 -4.6 -5.4 -1C-.4 2.8 7.8 1.4 11.2 -2.8L15.4 -8.4Z')+
 crease('M-30.4 -6.4C-24.4 -13.6 -17 -16.6 -7 -16.4M-28 -1.6C-23 -8.4 -17 -11.6 -9 -11.4M8 -5C5 -1.4 0 -.6 -4 -2.6')+
 hp('M7 -12.6C2 -8 -3.6 -3.4 -10.4 -2C-13.8 -1.4 -14.2 -5.2 -11 -6.2C-6 -8 -2.4 -11 .6 -14.4',1.4)+nail(-10.4,-4,-14);
/* thumb and forefinger holding a pinch of something at (0,0); the thumb rolls a little to let it go */
const handPinch=(rub=0)=>arm(23,-31,-42)+
 hp('M8 -33C-1 -36 -11 -30 -13.4 -22C-14.6 -17.4 -10 -15.6 -7.8 -19C-6.6 -22 -4.6 -24 -2 -25')+hp('M3 -28C-5 -29 -11.6 -22 -11.4 -15C-11 -11 -6.6 -11 -5.6 -14.4C-5 -17 -3.4 -19 -1 -20',1.4)+
 hp('M27 -40C18 -45 7 -40 2 -31.6C-4 -23 -8.6 -13 -5.4 -4.6C-3.6 .2 1.4 .6 1.6 -2.8C0 -8 1.6 -14.6 6.2 -19.6C9 -21.4 10.8 -20 10.4 -17L9 -12.4C12 -17 17 -22 22 -22.6L30 -28Z')+
 crease('M4 -30C0 -23 -2.4 -17 -2.6 -11M22 -33C20 -28 16 -24 11 -21')+
 G(`translate(${f2(Math.cos(rub)*.9)} ${f2(Math.sin(rub)*.9)})`,hp('M19 -27C13 -22 8.6 -14.6 3.2 -3.6C1.6 -.4 4.6 1.4 7 -.8C11 -5.6 15 -14 23 -19.6',1.4)+nail(5.2,-2.8,-58,2.3,1.3));

/* ---- food ---- */
const FOODS={
 dough:{c:'#f3dca4',in:'#f9ebc4',rind:'#e2bd72',h:26,w:84},bread:{c:'#c98a45',in:'#f6e2b4',rind:'#a86a2e',h:34,w:92},pasta:{c:'#f2cd6a',in:'#f9dd92',rind:'#dcae45',h:22,w:76},
 chicken:{c:'#f2c6ad',in:'#f8ded0',rind:'#dd9f84',h:26,w:86},beef:{c:'#a93a43',in:'#c9545a',rind:'#7c2a33',h:28,w:82},steak:{c:'#7d4632',in:'#c4565c',rind:'#532c1f',h:28,w:82},pork:{c:'#e8a7a0',in:'#f2c4bd',rind:'#c97f79',h:26,w:84},
 fish:{c:'#f28d66',in:'#f7ab8c',rind:'#c9d5d8',h:20,w:90},carrot:{c:'#f0862d',in:'#f9a650',rind:'#c9661a',h:19,w:96},onion:{c:'#e9d3a6',in:'#faf3de',rind:'#c79c5a',h:34,w:72},cabbage:{c:'#b9d99a',in:'#e6f2cf',rind:'#86b266',h:40,w:76},
 greens:{c:'#5d9b58',in:'#9cc888',rind:'#3f7a40',h:20,w:80},tomato:{c:'#e0483d',in:'#f27b66',rind:'#a92f29',h:30,w:60},chilli:{c:'#d8362f',in:'#f08a6a',rind:'#9c231f',h:14,w:86},potato:{c:'#d9b579',in:'#f7e7b4',rind:'#a98348',h:27,w:70},
 mushroom:{c:'#c9ad8c',in:'#efe3d0',rind:'#9b7c5a',h:28,w:62},lemon:{c:'#f6d23a',in:'#fbeb92',rind:'#d6ac12',h:28,w:58},cucumber:{c:'#4f8f4a',in:'#d7ecc0',rind:'#35692f',h:18,w:94},beetroot:{c:'#8e2457',in:'#b8386f',rind:'#5f1439',h:30,w:64},
 cheese:{c:'#f7ecc9',in:'#fbf4de',rind:'#ddc88e',h:28,w:76},herbs:{c:'#4c9454',in:'#86c06f',rind:'#2f6b39',h:13,w:70},garlic:{c:'#f1e8d8',in:'#faf6ec',rind:'#cbb894',h:18,w:52},fruit:{c:'#7b3f86',in:'#e8a65f',rind:'#53285d',h:28,w:60},
 apple:{c:'#d9483b',in:'#f9ecbd',rind:'#a82f26',h:32,w:62},roulade:{c:'#9c5a34',in:'#d98a72',rind:'#6f3b1f',h:30,w:88},sponge:{c:'#e2ad57',in:'#f7dc96',rind:'#b9802f',h:30,w:88},butter:{c:'#f8de7a',in:'#fdeea8',rind:'#dfbd45',h:20,w:60},chocolate:{c:'#5b3222',in:'#7b4a33',rind:'#3b1e12',h:18,w:66}};
const fk=k=>FOODS[k]||FOODS.carrot;
/* the height of a food along its length, 0..1 */
function profile(kind,u){const s=Math.sin(Math.PI*clamp01(u*.92+.04));
 switch(kind){case'carrot':return .42+.58*clamp01(u*1.5)-.0;case'cucumber':case'chilli':return Math.min(1,.3+s*1.2)*(kind==='chilli'?.55+.45*u:1);case'chicken':return Math.pow(s,.55)*(.72+.28*Math.sin(u*2.6));case'fish':return Math.pow(s,.4)*(.55+.45*u);
  case'beef':case'steak':case'pork':return Math.pow(s,.28)*(.9+.1*Math.sin(u*9));case'roulade':case'sponge':case'butter':case'chocolate':return u<.03||u>.97?.7:1;case'cheese':return .94;case'bread':case'dough':case'pasta':return Math.pow(s,.5);
  case'herbs':case'greens':return Math.pow(s,.3)*(.75+.25*Math.abs(Math.sin(u*17)));default:return Math.sqrt(Math.max(.02,1-Math.pow(u*2-1,2)))}}
/* the pale inside of each food, drawn where the knife has just passed */
function cutFace(kind,x,base,h,rx){const f=fk(kind),cy=base-h/2,ry=h/2;let o=O(x,cy,rx,ry,f.in,1.6);
 if(kind==='carrot')o+=O(x,cy,rx*.45,ry*.45,'#f7bd6a',0);
 else if(kind==='onion'||kind==='beetroot')o+=[.72,.46,.22].map(k=>`<ellipse cx="${f1(x)}" cy="${f1(cy)}" rx="${f1(rx*k)}" ry="${f1(ry*k)}" style="fill:none;stroke:${f.rind}" stroke-width=".9"/>`).join('');
 else if(kind==='roulade'||kind==='sponge')o+=Ln(`M${x} ${cy}c${rx*.35} ${-ry*.1} ${rx*.2} ${ry*.35} ${-rx*.1} ${ry*.3}c${-rx*.55} ${-ry*.1} ${-rx*.4} ${-ry*.75} ${rx*.15} ${-ry*.65}c${rx*.65} ${ry*.15} ${rx*.55} ${ry*1.05} ${-rx*.2} ${ry*1.05}`,kind==='sponge'?'#c0362f':'#4f7a35',2.4);
 else if(kind==='cucumber'||kind==='tomato'||kind==='chilli'||kind==='lemon'||kind==='fruit')o+=[...Array(5)].map((_,i)=>`<circle cx="${f1(x+Math.cos(i*1.26)*rx*.45)}" cy="${f1(cy+Math.sin(i*1.26)*ry*.45)}" r="1.1" style="fill:${kind==='lemon'?'#e8c53a':'#f6e7a6'};stroke:none"/>`).join('');
 else if(kind==='steak')o=O(x,cy,rx,ry,'#8a5138',1.6)+O(x,cy,rx*.72,ry*.74,'#d98b82',0)+O(x,cy,rx*.45,ry*.46,'#c4474f',0);
 else if(kind==='beef'||kind==='pork')o+=Ln(`M${x-rx*.5} ${cy-ry*.3}q${rx*.5} ${ry*.2} ${rx} ${-ry*.1}M${x-rx*.4} ${cy+ry*.35}q${rx*.4} ${-ry*.2} ${rx*.8} 0`,'#f6dcd4',1);
 else if(kind==='cabbage')o+=Ln(`M${x-rx*.6} ${cy+ry*.5}Q${x} ${cy-ry*.2} ${x+rx*.5} ${cy-ry*.5}M${x} ${cy+ry*.7}V${cy-ry*.6}`,f.rind,.9);
 else if(kind==='bread')o+=[...Array(7)].map((_,i)=>O(x+(rnd(i)-.5)*rx,cy+(rnd(i+9)-.5)*ry*1.2,1.4,1.1,'#e8cd95',0)).join('');
 return o}
/* a food lying from x0 to x1 on a surface at base; used whole or as the part not yet cut */
function logPath(kind,x0,x1,base,H,from=0,to=1){const n=22,pt=[];for(let i=0;i<=n;i++){const u=from+(to-from)*i/n;pt.push(`${f1(x0+(x1-x0)*u)} ${f1(base-H*profile(kind,u))}`)}
 return`M${f1(x0+(x1-x0)*from)} ${base}L${pt.join('L')}L${f1(x0+(x1-x0)*to)} ${base}Z`}
function foodLog(kind,x0,x1,base,H,to=1){const f=fk(kind),d=logPath(kind,x0,x1,base,H,0,to),W=x1-x0;let deco='';
 if(kind==='carrot')deco=Ln([.2,.4,.62].filter(u=>u<to-.04).map(u=>`M${f1(x0+W*u)} ${f1(base-H*profile(kind,u)+3)}q3 3 1 6`).join(''),f.rind,1.2)+Ln(`M${x0} ${base-H*.3}c-10 -8 -16 -4 -19 -12M${x0} ${base-H*.3}c-8 -2 -12 4 -20 1M${x0} ${base-H*.3}c-8 -12 -6 -14 -9 -20`,'#4c9454',2.4);
 else if(kind==='chicken'||kind==='pork')deco=Ln(`M${x0+W*.18} ${base-H*.45}c${W*.2} ${-H*.2} ${W*.4} ${-H*.1} ${W*.55} ${H*.12}`,f.rind,1.1,.8);
 else if(kind==='beef'||kind==='steak')deco=Ln(`M${x0+5} ${base-H*.82}C${x0+W*.3} ${base-H*1.04} ${x0+W*.6} ${base-H*.86} ${x0+W*Math.min(.9,to-.04)} ${base-H*.92}`,kind==='steak'?'#c79067':'#f4e4cf',3)+Ln(`M${x0+W*.2} ${base-H*.5}q8 -4 14 2t13 -1M${x0+W*.16} ${base-H*.24}q9 3 15 -2`,'#f4d9ce',1,.8);
 else if(kind==='fish')deco=Ln([.2,.34,.48,.62,.76].filter(u=>u<to-.05).map(u=>`M${f1(x0+W*u)} ${f1(base-H*profile(kind,u)+3)}q${-6} ${H*.35} 2 ${H*.62}`).join(''),'#fbd3c2',1.6)+Ln(`M${x0+4} ${base-2}H${x0+W*to-4}`,'#9fb2b8',3);
 else if(kind==='bread'||kind==='dough')deco=kind==='bread'?Ln([.22,.45,.68].filter(u=>u<to-.12).map(u=>`M${f1(x0+W*u)} ${f1(base-H*profile(kind,u)+4)}l9 7`).join(''),'#f2dcab',3):[...Array(9)].map((_,i)=>rnd(i)<to-.05?`<circle cx="${f1(x0+8+rnd(i)*(W-16))}" cy="${f1(base-6-rnd(i+3)*H*.55)}" r=".9" style="fill:#fff;stroke:none" opacity=".8"/>`:'').join('');
 else if(kind==='onion'||kind==='cabbage'||kind==='garlic')deco=[.3,.52,.74].filter(u=>u<to).map(u=>Ln(`M${x0+2} ${base-3}Q${x0+W*u*.6} ${base-H*1.1} ${x0+W*u} ${base-H*profile(kind,u)+1}`,f.rind,1,.8)).join('');
 else if(kind==='herbs'||kind==='greens')deco=[...Array(14)].map((_,i)=>{const u=(i+.5)/14;if(u>to-.03)return'';const x=x0+W*u,y=base-H*profile(kind,u)*(.5+rnd(i)*.4);return Ln(`M${x} ${base-2}Q${x-3} ${(base+y)/2} ${x} ${y}`,f.rind,1)+O(x,y,3.6,2.4,f.in,0)}).join('');
 else if(kind==='roulade')deco=Ln([.18,.42,.66].filter(u=>u<to-.04).map(u=>`M${f1(x0+W*u)} ${base-H}q-4 ${H/2} 0 ${H}`).join(''),'#f4ead2',1.6);
 return`<path d="${d}" style="fill:${f.c};stroke:${INK}" stroke-width="1.8"/>`+deco}
/* a food as one piece on a surface, sized to a width */
function item(kind,cx,base,w){const f=fk(kind),H=f.h*w/f.w;
 if(kind==='chicken')return shade(cx,base,w*.5)+S2(`M${cx-w*.44} ${base-H*.2}C${cx-w*.46} ${base-H*1.35} ${cx+w*.2} ${base-H*1.55} ${cx+w*.34} ${base-H*.8}C${cx+w*.42} ${base-H*.3} ${cx+w*.26} ${base} ${cx} ${base}S${cx-w*.43} ${base+1} ${cx-w*.44} ${base-H*.2}Z`,f.c)+
  S2(`M${cx+w*.08} ${base-H*.28}C${cx+w*.2} ${base-H*.9} ${cx+w*.4} ${base-H*.72} ${cx+w*.46} ${base-H*.98}C${cx+w*.54} ${base-H*.9} ${cx+w*.5} ${base-H*.62} ${cx+w*.38} ${base-H*.42}C${cx+w*.34} ${base-H*.14} ${cx+w*.14} ${base-H*.08} ${cx+w*.08} ${base-H*.28}Z`,f.c,1.6)+O(cx+w*.485,base-H*1.02,3.4,3,'#f6ead8',1.4)+Ln(`M${cx-w*.26} ${base-H*.72}q${w*.18} ${-H*.3} ${w*.36} ${-H*.08}`,f.rind,1.2);
 return shade(cx,base,w*.52)+foodLog(kind,cx-w/2,cx+w/2,base,H)}
const loose=(kind,x,y,i,s=1)=>{const f=fk(kind),r=rnd(i)*60-30;
 if(kind==='cabbage'||kind==='greens'||kind==='herbs')return Ln(`M${f1(x-6*s)} ${f1(y)}q${3*s} ${-5*s} ${6*s} 0t${6*s} ${-1*s}`,i%3?f.c:f.in,3*s);
 if(kind==='chilli')return at(x,y,S2(`M${-8*s} ${-2*s}C${-2*s} ${-6*s} ${8*s} ${-2*s} ${10*s} ${3*s}C${3*s} ${4*s} ${-6*s} ${3*s} ${-8*s} ${-2*s}Z`,f.c,1.1)+Ln(`M${-8*s} ${-2*s}l${-4*s} ${-2*s}`,'#4c9454',2*s),r*2);
 if(kind==='lemon')return at(x,y,S2(`M${-9*s} ${-3*s}A${9*s} ${9*s} 0 0 0 ${9*s} ${-3*s}Z`,f.c,1.1)+N(`M${-6.4*s} ${-2.6*s}A${6.4*s} ${6.4*s} 0 0 0 ${6.4*s} ${-2.6*s}Z`,f.in)+Ln(`M0 ${-2.6*s}V${2.6*s}M0 ${-2.6*s}L${-4*s} ${1*s}M0 ${-2.6*s}L${4*s} ${1*s}`,'#fffbe0',.8),r*2.4);
 if(kind==='fruit')return O(x,y,7.4*s,8*s,f.c,1.2)+Ln(`M${f1(x)} ${f1(y-8*s)}q${-2*s} ${6*s} 0 ${12*s}`,f.rind,1)+O(x-2.6*s,y-3*s,1.6*s,2.2*s,'#c79ccf',0);
 if(kind==='carrot'||kind==='cucumber'||kind==='beetroot')return O(x,y,6*s,5.4*s,f.c,1.1)+O(x,y,2.6*s,2.3*s,f.in,0);
 if(kind==='apple')return at(x,y,S2(`M${-9*s} ${-3*s}Q0 ${9*s} ${9*s} ${-3*s}Q0 ${1*s} ${-9*s} ${-3*s}Z`,f.in,1.1)+Ln(`M${-8.4*s} ${-1.6*s}Q0 ${9.6*s} ${8.4*s} ${-1.6*s}`,f.c,2.2*s),r*2.4);
 if(kind==='garlic')return at(x,y,S2(`M0 ${-5*s}C${5*s} ${-2*s} ${5*s} ${4*s} 0 ${4*s}S${-4*s} ${0} 0 ${-5*s}Z`,f.c,1),r);
 return at(x,y,S2(`M${-6*s} ${3*s}Q${-7*s} ${-6*s} 0 ${-5*s}T${6*s} ${3*s}Z`,f.c,1.1),r)};

/* ---- kitchen things ---- */
const board=(y=118,x0=20,x1=180)=>shade((x0+x1)/2,y+16,(x1-x0)/2,.14)+`<path d="M${x0+5} ${y}H${x1-5}Q${x1} ${y} ${x1} ${y+4}V${y+9}Q${x1} ${y+13} ${x1-5} ${y+13}H${x0+5}Q${x0} ${y+13} ${x0} ${y+9}V${y+4}Q${x0} ${y} ${x0+5} ${y}Z" style="fill:var(--sc-wood);stroke:${INK}" stroke-width="2"/>`+Ln(`M${x0+10} ${y+5}H${x0+52}M${x0+66} ${y+9}H${x0+104}M${x1-48} ${y+4}H${x1-14}`,INK,.8,.28)+O(x1-9,y+6.5,2.4,2.4,'var(--sc-card)',1.2);
const bowlBack=(cx,y,w,h)=>O(cx,y,w,w*.16,'var(--sc-glass)',1.8);
const bowlFront=(cx,y,w,h,fill='var(--sc-glass)')=>`<path d="M${cx-w} ${y}C${cx-w+3} ${y+h*.72} ${cx-w*.55} ${y+h} ${cx} ${y+h}S${cx+w-3} ${y+h*.72} ${cx+w} ${y}C${cx+w*.6} ${y+w*.2} ${cx-w*.6} ${y+w*.2} ${cx-w} ${y}Z" style="fill:${fill};stroke:${INK}" stroke-width="2.2"/>`+Ln(`M${cx-w+9} ${y+w*.22}C${cx-w+13} ${y+h*.52} ${cx-w*.62} ${y+h*.72} ${cx-w*.42} ${y+h*.8}`,'#fff',2.4,.55);
const pot=(cx,y,w,h,inside='')=>shade(cx,y+h+3,w*1.1)+`<path d="M${cx-w} ${y}V${y+h-8}Q${cx-w} ${y+h} ${cx-w+9} ${y+h}H${cx+w-9}Q${cx+w} ${y+h} ${cx+w} ${y+h-8}V${y}" style="fill:var(--sc-steel);stroke:${INK}" stroke-width="2.2"/>`+inside+O(cx,y,w,5,'none',2)+Ln(`M${cx-w} ${y+12}h-10q-4 0 -4 4M${cx+w} ${y+12}h10q4 0 4 4`,INK,3.2)+Ln(`M${cx-w+7} ${y+14}V${y+h-12}`,'#fff',2.6,.5);
const hob=(t,cx,y,n=5,s=1)=>Ln(`M${cx-n*9} ${y+3}H${cx+n*9}`,INK,2.6)+[...Array(n)].map((_,i)=>{const x=cx-(n-1)*8+i*16,h=(8+wave(t,11,i*1.9)*1.6+wave(t,7,i*3)*1)*s;return N(`M${x-4.6} ${y+1}C${x-5} ${y-h*.4} ${x-1} ${y-h*.55} ${x} ${y-h}C${x+1} ${y-h*.55} ${x+5.4} ${y-h*.4} ${x+4.6} ${y+1}Z`,'#4f9fe6',.9)+N(`M${x-2.2} ${y+1}C${x-2.4} ${y-h*.2} ${x} ${y-h*.3} ${x} ${y-h*.55}C${x+.4} ${y-h*.3} ${x+2.6} ${y-h*.2} ${x+2.2} ${y+1}Z`,'#bfe0ff')}).join('');
const steam=(t,x,y,n=3,gap=18)=>[...Array(n)].map((_,i)=>{const k=cyc(t+i*.83,2.6),yy=y-k*24,sw=wave(t,1.6,i)*2;return Ln(`M${f1(x+i*gap+sw)} ${f1(yy)}c-5 -5 5 -8 ${f1(-sw)} -14`,'var(--sc-muted)',2,f2(Math.sin(k*Math.PI)*.6))}).join('');
const bubble=(x,y,r,o=1,col='#ffffff')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${col};fill-opacity:.28;stroke:${col}" stroke-width="1" opacity="${f2(o)}"/><circle cx="${f1(x-r*.35)}" cy="${f1(y-r*.35)}" r="${f1(r*.25)}" style="fill:#fff;stroke:none" opacity="${f2(o)}"/>`;
const knifeBlade=(x,y)=>S2(`M${x-24} ${y-14}Q${x-9} ${y+2} ${x+11} ${y+3}L${x+12} ${y-12}Q${x-6} ${y-18} ${x-24} ${y-14}Z`,'var(--sc-steel)',1.7)+Ln(`M${x-18} ${y-11}Q${x-7} ${y-1} ${x+9} ${y}`,'#fff',1.4,.95)+Ln(`M${x-7} ${y-12}Q${x+1} ${y-13.6} ${x+9} ${y-10}`,INK,.7,.35);
const handle=(len=34,col='#2f4a45')=>`<path d="M-1 -4H${len-4}Q${len+1} -3 ${len} 1.4Q${len-1} 5 ${len-5} 5H-1Z" style="fill:${col};stroke:${INK}" stroke-width="1.6"/>`+[8,20].map(x=>O(x,.6,1.4,1.4,'var(--sc-steel)',0)).join('');

/* ---- jars: one shape per kind of ferment, so each looks like itself ---- */
const JARS={
 kraut:{shape:'mason',liq:'#dfe6b4',pieces:'cabbage',n:46,bub:1,lid:'#2f8f6a',weight:'leaf'},
 kimchi:{shape:'wide',liq:'#e2653a',pieces:'cabbage',n:34,bub:.9,lid:'#3b4b57',weight:'glass',tint:['#e8693c','#f29a55','#cfe0a6','#c9402f']},
 hotsauce:{shape:'tall',liq:'#ee8a63',pieces:'chilli',n:14,bub:1,lid:'#2f4a45',weight:'glass'},
 lemons:{shape:'clip',liq:'#f6e27c',pieces:'lemon',n:15,bub:.15,lid:'#d99a1b',weight:'none',salt:true},
 plums:{shape:'mason',liq:'#c46a8d',pieces:'fruit',n:13,bub:.55,lid:'#6d4a86',weight:'glass'},
 pickle:{shape:'tall',liq:'#d3df9a',pieces:'cucumber',n:15,bub:.8,lid:'#2f8f6a',weight:'leaf'},
 yogurt:{shape:'wide',liq:'#fbfaf3',milk:true,lid:'#e8693c',bub:0},
 starter:{shape:'tall',liq:'#ecdcb6',starter:true,lid:'#e8693c',bub:.7},
 brine:{shape:'mason',liq:'#d9e2c4',pieces:'carrot',n:22,bub:.8,lid:'#2f8f6a',weight:'glass'}};
const SHAPE={mason:{d:'M70 38V46C60 50 56 58 56 68V122C56 130 62 135 70 135H130C138 135 144 130 144 122V68C144 58 140 50 130 46V38Z',x0:58,x1:142,top:52,lid:[66,26,68,13]},
 wide:{d:'M60 46V52C54 55 52 60 52 68V122C52 130 58 135 66 135H134C142 135 148 130 148 122V68C148 60 146 55 140 52V46Z',x0:54,x1:146,top:60,lid:[56,34,88,13]},
 tall:{d:'M76 30V42C68 46 64 54 64 64V124C64 131 69 135 76 135H124C131 135 136 131 136 124V64C136 54 132 46 124 42V30Z',x0:66,x1:134,top:50,lid:[72,19,56,12]},
 clip:{d:'M66 40V50C60 54 58 60 58 68V124C58 131 63 135 70 135H130C137 135 142 131 142 124V68C142 60 140 54 134 50V40Z',x0:60,x1:140,top:54,lid:[62,29,76,12]}};
function jarScene(t,o){const J=JARS[o.food]||JARS.brine,Sh=SHAPE[J.shape],id='jc'+(++_uid),{x0,x1}=Sh,W=x1-x0,surf=Sh.top+12+wave(t,1.1)*.4;let body='';
 if(J.milk){body=N(`M${x0-4} ${surf+4}H${x1+4}V140H${x0-4}Z`,J.liq)+O(100,surf+4,W/2,4,'#fffdf6',0)+Ln(`M${x0+10} ${surf+22}q12 3 20 0M${x1-34} ${surf+46}q10 -3 18 0`,'#e8e4d2',1.4)}
 else if(J.starter){const k=eio(clamp01(cyc(t,9)/.86)),top=112-k*34;body=N(`M${x0-4} ${top}C${x0+14} ${top-5*k-1} ${x1-18} ${top-7*k-1} ${x1+4} ${top+1}V140H${x0-4}Z`,J.liq)+
   [...Array(22)].map((_,i)=>{const bx=x0+5+rnd(i)*(W-10),by=top+5+rnd(i+40)*(128-top),r=(1+rnd(i+7)*3.2)*(.45+.55*k)*(1+wave(t,1.3,i)*.1);return by<131?O(bx,by,r,r*.88,'#d9c393',0)+O(bx-r*.25,by-r*.3,r*.45,r*.35,'#f7ebcb',0):''}).join('')+
   Ln(`M${x0-1} 112H${x1+1}`,'var(--sc-accent)',2.6)}
 else{body=N(`M${x0-4} ${surf}Q${x0+W*.3} ${surf-2-wave(t,1.7)} ${x0+W*.55} ${surf}T${x1+4} ${surf}V140H${x0-4}Z`,J.liq,.66);
  const rows=J.pieces==='cabbage'?7:4;
  for(let i=0;i<J.n;i++){const col=i%Math.ceil(J.n/rows),row=Math.floor(i/Math.ceil(J.n/rows)),per=Math.ceil(J.n/rows),px=x0+7+(col+.5)*(W-14)/per+(rnd(i)-.5)*9,py=128-row*(128-surf-12)/rows-rnd(i+5)*6+wave(t,.9,i*2.1)*.7;
   body+=J.tint?Ln(`M${f1(px-7)} ${f1(py)}q${3+rnd(i)*3} ${-6+rnd(i+1)*3} ${8} 0t${6} -1`,J.tint[i%J.tint.length],3.4):at(px,py,loose(J.pieces,0,0,i,J.pieces==='cabbage'?.9:J.pieces==='fruit'?.95:1),wave(t,.7,i)*2)}
  body+=N(`M${x0-4} ${surf}H${x1+4}V140H${x0-4}Z`,J.liq,.2);
  if(J.salt)body+=[...Array(46)].map((_,i)=>`<rect x="${f1(x0+3+rnd(i)*(W-6))}" y="${f1(124+rnd(i+3)*9)}" width="2" height="2" style="fill:#fff;stroke:none"/>`).join('');
  /* gas rises from between the pieces, speeding up, then pops at the surface */
  const nb=Math.round(14*J.bub);for(let i=0;i<nb;i++){const per=2.4+rnd(i)*2.6,k=cyc(t+rnd(i+11)*per,per),bx=x0+6+rnd(i+2)*(W-12),start=129-rnd(i+8)*18,y=start-(start-surf)*k*k,wob=wave(t,6+i%3,i)*1.6*k;
   body+=k<.92?bubble(bx+wob,y,1+rnd(i+4)*1.7+k*.9,.95):`<circle cx="${f1(bx)}" cy="${f1(surf)}" r="${f1(2+(k-.92)*55)}" style="fill:none;stroke:#fff" stroke-width="1" opacity="${f2(1-(k-.92)/.08)}"/>`}
  body+=[...Array(Math.round(5*J.bub))].map((_,i)=>bubble(x0+8+rnd(i+30)*(W-16),surf-.5,1.6+rnd(i)*1.4,.55+.4*Math.abs(wave(t,1.4,i*2)))).join('');
  if(J.weight==='glass')body+=`<path d="M${x0+8} ${surf+3}H${x1-8}V${surf+11}Q100 ${surf+15} ${x0+8} ${surf+11}Z" style="fill:#ffffff;fill-opacity:.42;stroke:${INK}" stroke-width="1.3"/>`;
  if(J.weight==='leaf')body+=S2(`M${x0+3} ${surf+10}C${x0+20} ${surf+1} ${x1-26} ${surf} ${x1-3} ${surf+8}C${x1-24} ${surf+16} ${x0+22} ${surf+16} ${x0+3} ${surf+10}Z`,'#cfe3a4',1.4)+Ln(`M${x0+8} ${surf+10}Q100 ${surf+6} ${x1-10} ${surf+8}`,'#8fb766',1.2)}
 const [lx,ly,lw,lh]=Sh.lid;
 return shade(100,138,W*.62,.16)+`<clipPath id="${id}"><path d="${Sh.d}"/></clipPath><path d="${Sh.d}" style="fill:var(--sc-glass);stroke:none"/><g clip-path="url(#${id})">${body}</g><path d="${Sh.d}" style="fill:none;stroke:${INK}" stroke-width="2.4"/>`+
  Ln(`M${x0+7} ${Sh.top+18}V118`,'#fff',3.6,.55)+Ln(`M${x0+13} ${Sh.top+20}v18`,'#fff',1.6,.5)+
  `<rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" rx="3.5" style="fill:${J.lid};stroke:${INK}" stroke-width="2"/>`+Ln([...Array(Math.floor((lw-8)/7))].map((_,i)=>`M${lx+6+i*7} ${ly+3.5}v${lh-7}`).join(''),'#fff',1.2,.4)+
  (J.shape==='clip'?Ln(`M${lx} ${ly+8}q-9 6 -3 22M${lx+lw} ${ly+8}q9 6 3 22`,INK,1.8):'')+
  (J.starter?TX(170,115,'start',9.5,'muted'):'')}
/* yogurt cloth: a hanging bundle dripping whey */
function clothScene(t){const sw=wave(t,1.2)*1.2,k=cyc(t,1.7);
 return Ln('M40 18H160',INK,4)+at(100+sw*.3,18,Ln('M0 0V18',INK,2)+S2('M-4 16C-30 26 -36 52 -24 70C-14 82 14 82 24 70C36 52 30 26 4 16Z','#f6f1e4',2)+Ln('M-8 18C-18 34 -20 56 -12 72M6 18C16 36 18 56 10 73M0 20V74','#d6cdb6',1.2)+S2('M-9 12L9 12L5 20H-5Z','var(--sc-accent)',1.4),sw)+
 (k<.7?N(`M${100+sw} ${f1(94+k*k*46)}c3 4 3 7 0 7s-3 -3 0 -7Z`,'#d9d27a'):'')+shade(100,139,44)+bowlBack(100,112,40)+N('M66 122C84 119 116 125 134 121C126 132 112 135 100 135S74 132 66 122Z','#e6df92',.8)+bowlFront(100,112,40,24)}

/* ---- the oven: whatever you are baking, it rises and browns inside ---- */
function ovenScene(t,o){const k=eio(clamp01(cyc(t,9)/.86)),food=o.food||'bread',glow=.55+wave(t,2.6)*.12;let inner='';
 if(food==='chicken'){const c=lerpC('#f2c6ad','#c97a2c',k);inner=S2('M52 108H148L142 118H58Z','var(--sc-steel)',1.8)+G('',item('chicken',100,108,72).replace(new RegExp(FOODS.chicken.c,'g'),c))+Ln('M70 94q10 -8 22 -5','#fff',2,.25+k*.35)+[0,1,2].map(i=>loose('onion',66+i*34,106,i,.8)).join('')}
 else if(food==='pizza'){inner=O(100,106,50,11,lerpC('#f3dca4','#d99a4a',k),2)+O(100,104,40,8,lerpC('#e8776a','#c43e2b',k),0)+[...Array(7)].map((_,i)=>O(70+i*10,103+wave(i,2.1)*3,5.4+k*1.2,2.2,lerpC('#fffdf2','#f3d787',k),0)).join('')+[0,1,2].map(i=>O(80+i*20,101,3,1.4,'#4c9454',0)).join('')}
 else if(food==='sponge'||food==='fruit'||food==='apple'||food==='chocolate'){const rise=k*9,c=lerpC(food==='chocolate'?'#7b4a33':'#f6dfa2',food==='chocolate'?'#4a2718':'#d89a44',k);inner=S2(`M58 108V${100}H142V108Q142 114 136 114H64Q58 114 58 108Z`,'var(--sc-steel)',1.8)+S2(`M62 101C70 ${101-rise-4} 130 ${101-rise-4} 138 101Z`,c,1.8)}
 else if(food==='carrot'||food==='potato'||food==='greens'||food==='onion'||food==='tomato'||food==='beetroot'||food==='mushroom'){inner=S2('M46 106H154L150 116H50Z','var(--sc-steel)',1.8)+[...Array(13)].map((_,i)=>loose(['carrot','potato','onion','mushroom'][food==='carrot'?i%2?0:1:food==='potato'?1:food==='onion'?2:food==='mushroom'?3:i%4],56+i*7.4,102-(i%2)*5,i,1)).join('')+Ln([...Array(8)].map((_,i)=>`M${58+i*12} ${99-(i%2)*4}l4 2`).join(''),'#7a4a1e',2.4,f2(k*.8))}
 else if(food==='cheese'){inner=S2('M52 96V108Q52 116 62 116H138Q148 116 148 108V96Z','#e8693c',1.8)+N(`M54 97C70 ${90-k*3} 130 ${90-k*3} 146 97Z`,lerpC('#fbeec0','#e8b24a',k))+[...Array(9)].map((_,i)=>O(62+i*9.4,94-wave(i,1.7)*1.4,3*k,1.6*k,'#b9772a',0)).join('')}
 else if(food==='beef'||food==='steak'||food==='pork'||food==='roulade'||food==='fish'){const raw=fk(food).c,c=food==='fish'?lerpC(raw,'#eaa27a',k):lerpC(raw,'#6d3a24',k);inner=S2('M50 106H150L145 117H55Z','var(--sc-steel)',1.8)+shade(100,106,36)+foodLog(food,64,136,106,food==='fish'?16:26).replace(new RegExp(raw,'g'),c)}
 else{const H=22+k*14,c=lerpC('#f3dca4','#b9752f',k);inner=S2('M54 110H146L143 116H57Z','var(--sc-steel)',1.6)+S2(`M64 110C62 ${110-H*.9} 78 ${110-H} 100 ${110-H}S138 ${110-H*.9} 136 110Z`,c,2)+S2(`M82 ${110-H*.82}Q100 ${110-H*1.08-k*2} 122 ${110-H*.72}Q104 ${110-H*.86+k*3} 82 ${110-H*.82}Z`,lerpC('#faeccb','#e9c27a',k),1.4)}
 return shade(100,140,76,.16)+`<rect x="26" y="12" width="148" height="126" rx="12" style="fill:var(--sc-steel);stroke:${INK}" stroke-width="2.4"/>`+O(46,26,5.4,5.4,CARD,1.8)+Ln('M46 26l3 -3.4',INK,1.8)+O(64,26,5.4,5.4,CARD,1.8)+Ln('M64 26h4.6',INK,1.8)+
  `<rect x="112" y="18" width="48" height="16" rx="5" style="fill:#16302c;stroke:${INK}" stroke-width="1.6"/><text x="136" y="30" text-anchor="middle" style="fill:#ffc078;stroke:none;font:650 11px var(--sans)">${o.temp?o.temp+' °C':'oven'}</text>`+
  `<rect x="38" y="42" width="124" height="86" rx="9" style="fill:#2a1d17;stroke:${INK}" stroke-width="2.2"/>`+`<rect x="40" y="44" width="120" height="82" rx="7" style="fill:#ff9d45;stroke:none" opacity="${f2(.16+glow*.2)}"/>`+
  Ln('M52 52q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0','#ff7b3a',2.6,f2(glow+.2))+Ln('M42 118H158M42 72h6M152 72h6','#c9a58c',1.6,.8)+inner+
  Ln('M46 54l16 -8M46 66l30 -17','#fff',2.4,.16)+Ln('M52 134H148',INK,3.6)}

/* ---- what is on the stove ---- */
const panScene=(t,o)=>{const food=o.food||'steak',per=7,k=cyc(t,per),flip=clamp01((k-.55)/.17),turning=flip>0&&flip<1,h=Math.sin(flip*Math.PI)*34,over=flip>=1,f=fk(food),
  raw={beef:'#b8444c',steak:'#b8444c',chicken:'#f2c6ad',fish:'#f28d66',pork:'#e8a7a0',roulade:'#b8605a',cheese:'#f7ecc9'}[food],seared={beef:'#7a4128',steak:'#7a4128',chicken:'#cf8a3c',fish:'#d98a52',pork:'#b97a48',roulade:'#7a4128',cheese:'#e2ad57'}[food];
 let inside='';
 if(raw){const flipped=flip>.5,col=flipped?seared:raw,w=food==='fish'?66:60,H=food==='fish'?13:17;
  inside=G(`translate(96 ${f1(104-h-H/2)}) rotate(${f1(flip*180)}) translate(-96 ${f1(-(104-h-H/2))})`,foodLog(food,96-w/2,96+w/2,104-h,H).replace(new RegExp(f.c,'g'),col)+(flipped?Ln(`M${96-18} ${104-h-2}l8 -4M${96-2} ${104-h-2}l8 -4M${96+14} ${104-h-2}l8 -4`,'#3d1f10',2.6):''))}
 else inside=[...Array(11)].map((_,i)=>{const toss=Math.max(0,Math.sin(t*4+i*1.3))*7;return at(62+i*7,102-toss-(i%3)*2,loose(food,0,0,i,.9),wave(t,3,i)*18)}).join('');
 return hob(t,96,134,6,1.1)+shade(96,128,66)+S2('M38 104H154C152 118 142 124 130 124H62C50 124 40 118 38 104Z','#3a4a52',2.2)+O(96,104,58,6,'#51636c',1.8)+
  S2('M152 108L192 96C198 95 199 102 194 104L152 118Z','#2f4a45',1.8)+inside+
  (turning?'':[...Array(9)].map((_,i)=>{const q=cyc(t*1.9+i*.17,1);return`<circle cx="${f1(60+i*9+wave(i,5)*3)}" cy="${f1(103-q*(10+rnd(i)*8))}" r="${f1(1.4*(1-q)+.5)}" style="fill:#f6c453;stroke:none" opacity="${f2(1-q)}"/>`}).join(''))+steam(t,66,82,3,28)};

/* what to put in a bowl or pot */
const CONTENT={dough:'#f3dca4',flour:'#f8efd8',milk:'#fbfaf3',water:'#9fd4ee',oil:'#efc94c',sauce:'#c9472f',cream:'#fbefc9',egg:'#f6c93f',chocolate:'#6b3d29',stock:'#d9a441',green:'#8fbf6a',grain:'#ead9a8',sponge:'#f7dc96',butter:'#f8de7a'};
const liquidOf=k=>CONTENT[k]||{tomato:'#d8493a',cheese:'#fbfaf3',chicken:'#d9a441',beef:'#8a4a2c',carrot:'#e8913f',greens:'#8fbf6a',herbs:'#8fbf6a',fish:'#e8d9a0',bread:'#f3dca4',pasta:'#f2cd6a',fruit:'#a9567c',lemon:'#f6e27c',onion:'#e3c37e',mushroom:'#c4a27a'}[k]||'#f1dba0';

const SCENES={
 weigh(t,o){const g=o.grams||500,k=Math.min(1,cyc(t,4.4)/.7),v=Math.round(g*eio(k)),h=24*eio(k),col=liquidOf(o.food||'flour'),liquid=['water','milk','oil','stock','cream'].includes(o.food);
  return shade(100,138,62)+S2('M62 108H138L146 132Q146 136 141 136H59Q54 136 54 132Z','var(--sc-steel)',2)+`<rect x="76" y="116" width="48" height="15" rx="4" style="fill:#16302c;stroke:${INK}" stroke-width="1.4"/><text x="100" y="127" text-anchor="middle" style="fill:#c9f5df;stroke:none;font:650 11px var(--sans);font-variant-numeric:tabular-nums">${v} ${escH(o.unit||'g')}</text>`+O(100,108,40,4,'var(--sc-steel)',1.6)+
  bowlBack(100,72,42)+(h>1?N(liquid?`M${100-34} ${104-h}H${100+34}C${100+28} 106 ${100+16} 108 100 108S${100-28} 106 ${100-34} ${104-h}Z`:`M${f1(100-h*1.4)} 104C${f1(100-h*.5)} ${f1(105-h*1.25)} ${f1(100+h*.5)} ${f1(105-h*1.25)} ${f1(100+h*1.4)} 104Z`,col,.95):'')+bowlFront(100,72,42,36)+
  (k<1?(liquid?Ln(`M78 36C90 44 96 58 99 ${f1(104-h)}`,col,4,.9):[...Array(12)].map((_,i)=>{const q=cyc(t*1.9+i/12,1);return`<circle cx="${f1(101+(rnd(i)-.5)*8*(q+.3))}" cy="${f1(52+q*q*(48-h))}" r="${f1(1.2+rnd(i+2))}" style="fill:${col};stroke:${INK}" stroke-width=".4"/>`}).join(''))+at(78,46,S2('M-18 -14H10L14 -8V10Q14 14 10 14H-18Q-22 14 -22 10V-10Q-22 -14 -18 -14Z',CARD,1.8)+N('M-20 -4H12V8H-20Z',col,.7)+at(-14,0,handGrip(),0,-1),24):Ln('M150 60l7 8l15 -17','var(--sc-green)',3.4))},
 pour(t,o){const col=liquidOf(o.food||'water'),k=cyc(t,6),fill=eio(clamp01(k/.85)),tilt=38+wave(t,1.1)*2.4,lvl=116-fill*20,wob=wave(t,11)*1.1;
  return shade(122,134,50)+bowlBack(122,92,46)+N(`M80 ${lvl}C104 ${f1(lvl+3+wob)} 142 ${f1(lvl+3-wob)} 164 ${lvl}C158 120 142 128 122 128S86 120 80 ${lvl}Z`,col,.9)+bowlFront(122,92,46,38)+
  Ln(`M92 ${f1(60+wob*.2)}C${f1(106+wob*.4)} 64 ${f1(110+wob)} 74 ${f1(113+wob)} ${f1(lvl+2)}`,col,4.6)+O(113,lvl+2,5+cyc(t,.55)*9,1.6,'none',0,`style="fill:none;stroke:#fff" stroke-width="1.2" opacity="${f2(1-cyc(t,.55))}"`)+
  at(68,52,S2('M-24 -22H22L30 -28L26 14Q24 26 10 26H-12Q-24 26 -24 14Z','var(--sc-glass)',2)+N('M-22 -6L25 -14L23 12Q22 23 10 23H-12Q-22 23 -22 13Z',col,.85)+Ln('M-18 -16V12','#fff',2.4,.6)+Ln('M-24 -12c-14 -2 -16 26 -1 24',INK,3.4)+at(-31,-2,handGrip(),178,1),tilt)},
 whisk(t,o){const a=t*8.5,tipx=100+Math.cos(a)*24,tipy=112+Math.sin(a)*3.6,gx=122+Math.cos(a)*9,gy=62+Math.sin(a)*2.4,deg=Math.atan2(tipy-gy,tipx-gx)*180/Math.PI,len=Math.hypot(tipx-gx,tipy-gy),col=liquidOf(o.food||'egg');
  return shade(100,138,66)+bowlBack(100,86,62)+N(`M46 100C66 94 134 94 154 100C144 118 126 130 100 130S56 118 46 100Z`,col,.9)+Ln(`M${f1(100-Math.cos(a)*30)} ${f1(108-Math.sin(a)*5)}q20 6 40 -2`,'#fff',2,.45)+
  at(gx,gy,Ln(`M0 0H${f1(len-32)}`,INK,5.6)+Ln(`M0 0H${f1(len-32)}`,'var(--sc-steel)',3.2)+[-15,-9,0,9,15].map(w=>`<path d="M${f1(len-32)} 0C${f1(len-22)} ${w*1.3} ${f1(len+3)} ${w*1.1} ${f1(len+3)} 0" style="fill:none;stroke:${INK}" stroke-width="1.5"/>`).join('')+O(len-32,0,3.4,3.4,'var(--sc-steel)',1.4),deg)+
  [0,1,2,3,4].map(i=>{const k=cyc(t*1.3+i*.2,1);return bubble(68+i*16,104-k*6,1+k*2,1-k)}).join('')+bowlFront(100,86,62,46)+at(gx,gy,G(`scale(1 -1)`,handle(24,'#2f4a45')+handGrip()),deg+180)},
 stir(t,o){const a=t*3,x=96+Math.cos(a)*24,y=100+Math.sin(a)*4,gx=124+Math.cos(a)*11,gy=46+Math.sin(a)*2.4,deg=Math.atan2(y-gy,x-gx)*180/Math.PI,len=Math.hypot(x-gx,y-gy),col=liquidOf(o.food||'sauce');
  return hob(t,100,140,5)+pot(100,74,48,58,O(100,86,46,6,col,0)+N(`M54 86H146V124Q146 130 138 130H62Q54 130 54 124Z`,col,.55))+
  at(gx,gy,`<path d="M0 -2.4H${f1(len-10)}V2.4H0Z" style="fill:var(--sc-wood);stroke:${INK}" stroke-width="1.5"/>`,deg)+O(x,Math.min(y,88),9,3.6,'var(--sc-wood)',1.6)+Ln(`M${f1(x-18)} ${f1(87+Math.sin(a)*3)}q8 4 16 2`,'#fff',1.8,.55)+
  at(gx,gy,G('scale(1 -1)',handGrip()),deg+180)+steam(t,64,64,3,26)},
 mix(t,o){const a=t*2.8,x=100+Math.cos(a)*28,y=108+Math.sin(a)*5,gx=132+Math.cos(a)*14,gy=56+Math.sin(a)*3,deg=Math.atan2(y-gy,x-gx)*180/Math.PI,len=Math.hypot(x-gx,y-gy),col=liquidOf(o.food||'dough');
  return shade(100,138,68)+bowlBack(100,90,64)+N('M48 104C66 88 90 100 104 94S142 94 152 104C142 122 124 132 100 132S58 122 48 104Z',col)+[...Array(14)].map((_,i)=>O(62+rnd(i)*76,100+rnd(i+4)*16,1.6+rnd(i+9),1.2,'#fff',0,'opacity=".7"')).join('')+Ln(`M${f1(x-26)} ${f1(y-2)}q12 8 26 2`,INK,1.2,.35)+
  at(gx,gy,`<path d="M0 -2.6H${f1(len-8)}V2.6H0Z" style="fill:var(--sc-wood);stroke:${INK}" stroke-width="1.5"/>`,deg)+O(x,y,9,5,'var(--sc-wood)',1.6)+bowlFront(100,90,64,44)+at(gx,gy,G('scale(1 -1)',handGrip()),deg+180)},
 simmer(t,o){const col=liquidOf(o.food||'stock'),kind=['carrot','potato','onion','mushroom','chicken','beef','greens','pasta','tomato','fish','apple'].includes(o.food)?o.food:null;
  return hob(t*.7,100,140,5,.75)+pot(100,66,50,66,O(100,80,48,6,col,0)+N('M52 80H148V124Q148 130 140 130H60Q52 130 52 124Z',col,.72)+(kind?[...Array(7)].map((_,i)=>loose(kind==='chicken'||kind==='beef'?'garlic':kind,62+i*13,96+(i%3)*9+wave(t,1.4,i)*2.4,i,1)).join(''):'')+
   [...Array(8)].map((_,i)=>{const k=cyc(t*.55+rnd(i),1);return bubble(60+i*11.4,124-k*k*44,1+k*2.2,Math.min(1,(1-k)*3))}).join(''))+steam(t*.7,70,56,3,28)},
 boil(t,o){const col=liquidOf(o.food==='pasta'?'water':o.food||'water'),surf=`M52 74${[...Array(8)].map((_,i)=>`Q${58+i*12} ${f1(74+wave(t,9,i*2)*4)} ${64+i*12} 74`).join('')}`;
  return hob(t*1.4,100,140,6,1.25)+pot(100,62,50,70,N(`${surf}V124Q148 130 140 130H60Q52 130 52 124Z`,col,.75)+(o.food==='pasta'?[...Array(8)].map((_,i)=>Ln(`M${60+i*10} ${f1(100+wave(t,3,i)*8)}q8 -10 14 2t12 -2`,'#f2cd6a',2.6)).join(''):'')+[...Array(18)].map((_,i)=>{const k=cyc(t*1.5+rnd(i),1);return bubble(58+rnd(i+3)*84,126-k*50,1.4+k*3,1)}).join('')+Ln(surf,'#fff',1.8,.8))+steam(t*1.6,66,50,4,22)},
 blanch(t,o){const kind=['greens','carrot','tomato','herbs','onion','potato'].includes(o.food)?o.food:'greens',k=cyc(t,6),u=eio(clamp01((k-.42)/.28)),x=54+u*92,y=k<.42?100+wave(t,5)*2:100-Math.sin(u*Math.PI)*56+u*4;
  return hob(t,54,136,3,1)+pot(54,74,32,54,N('M22 90H86V122Q86 128 78 128H30Q22 128 22 122Z','var(--sc-liquid)',.45)+[0,1,2,3,4].map(i=>{const q=cyc(t*1.6+i*.2,1);return bubble(30+i*12,124-q*32,1.4+q*2,1-q*.5)}).join(''))+
  pot(146,74,32,54,N('M114 90H178V122Q178 128 170 128H122Q114 128 114 122Z','var(--sc-liquid)',.28)+[0,1,2].map(i=>`<rect x="${122+i*18}" y="${f1(86+wave(t,2,i)*1.6)}" width="11" height="11" rx="2.5" style="fill:#fff;fill-opacity:.6;stroke:var(--sc-liquid)" stroke-width="1.4" transform="rotate(${i*14-12} ${127+i*18} 92)"/>`).join(''))+
  [0,1,2,3].map(i=>loose(kind,x-12+i*8,y-(i%2)*5,i,.9)).join('')+(k>.34&&k<.78?at(x,y+3,O(0,3,18,5,'none',1.8)+Ln('M-14 5Q0 14 14 5',INK,1)+Ln('M16 2L46 -22','var(--sc-steel)',4)+at(44,-20,handGrip(),-40)):'')+TX(54,148,'30 seconds',9.5,'muted')+TX(146,148,'into ice',9.5,'muted')+steam(t,38,60,2,26)},
 chop(t,o){const kind=FOODS[o.food]?o.food:'carrot',f=fk(kind),H=Math.max(20,f.h),x0=36,x1=x0+Math.min(92,f.w),base=118,N_=7,per=.72,total=N_*per+1.2,tt=t%total,i=Math.min(N_,Math.floor(tt/per)),u=i<N_?(tt-i*per)/per:0,
   span=x1-x0,step=Math.min(9.5,span*.085),cut=k=>x1-step*(k+1);
  /* one cut: lift, drop through, the slice tips away */
  const down=i>=N_?0:u<.45?eio(u/.45):1,lift=i>=N_?26:u<.45?(1-down)*(H+8):u<.75?0:eio((u-.75)/.25)*(H+8),fallen=Math.min(N_,i+(u>.45?1:0)),cx=i<N_?cut(i):cut(N_-1),to=((fallen?cut(fallen-1):x1)-x0)/span;
  let slices='';for(let k=0;k<fallen;k++){const fresh=k===fallen-1&&i<N_&&u>.45,q=fresh?eio(clamp01((u-.45)/.4)):1,hh=H*profile(kind,(cut(k)+step/2-x0)/span),sx=cut(k)+step*.5,ex=Math.min(172,x1+9+(N_-1-k)*0+k*5.6),px=sx+(ex-sx)*q,ry=hh/2,tilt=62*q;
   slices=G(`translate(${f1(px)} ${base}) rotate(${f1(tilt)}) translate(0 ${f1(-0)})`,cutFace(kind,step*.35,0,Math.max(9,hh*.96),3+step*.28*q+q*1.6))+slices}
  const bx=cx-2,by=base-lift;
  return board(118,18,184)+shade((x0+x1)/2,118,span*.52)+(to>.02?foodLog(kind,x0,x1,base,H,to)+cutFace(kind,x0+span*to,base,H*profile(kind,to),4.4):'')+slices+
   at(Math.max(x0+14,x0+span*to-9),base-H*profile(kind,clamp01(to-.12))+2+(lift<4?1:0),handClaw(),0,1)+knifeBlade(bx,by)+at(bx+12,by-7,handle(32)+handGrip(),-13)},
 slice(t,o){return SCENES.chop(t*.62,o)},
 knead(t,o){const kind=o.food==='pasta'?'pasta':'dough',f=fk(kind),per=2.6,k=cyc(t,per),push=k<.5?eio(k/.5):0,back=k>=.5?eio((k-.5)/.38):0,p=k<.5?push:1-back,
   w=64+p*34,h=40-p*17,cx=100-p*7,top=118-h,x0=cx-w/2,x1=cx+w/2,
   d=`M${f1(x0)} 118C${f1(x0-3)} ${f1(118-h*.62)} ${f1(x0+w*.2)} ${f1(top-3+p*6)} ${f1(cx-2)} ${f1(top+p*5)}C${f1(cx+w*.26)} ${f1(top-3-p*2)} ${f1(x1+3)} ${f1(118-h*.7)} ${f1(x1)} 118Z`;
  /* the far edge is picked up and folded back over while the hand returns */
  const fold=k>=.5?Math.sin(clamp01((k-.5)/.38)*Math.PI):0,hx=118-push*34+(k>=.5?-34+back*34:0)+(k>=.5?0:0),hy=top+9+p*2-(k>=.5?Math.sin(clamp01((k-.5)/.45)*Math.PI)*16:0);
  return board(118,18,182)+[...Array(26)].map((_,i)=>`<circle cx="${f1(32+rnd(i)*136)}" cy="${f1(119+rnd(i+5)*3)}" r="${f1(.6+rnd(i+2))}" style="fill:#fff;stroke:none"/>`).join('')+shade(cx,118,w*.56,.18)+
  `<path d="${d}" style="fill:${f.c};stroke:${INK}" stroke-width="2.2"/>`+Ln(`M${f1(x0+8)} ${f1(118-h*.34)}C${f1(x0+w*.2)} ${f1(118-h*.74)} ${f1(cx)} ${f1(118-h*.8)} ${f1(cx+w*.18)} ${f1(118-h*.66)}`,f.rind,1.8)+Ln(`M${f1(cx-w*.12)} ${f1(118-h*.2)}q${f1(w*.16)} -5 ${f1(w*.3)} 1`,f.rind,1.3)+N(`M${f1(x0+10)} ${f1(118-h*.46)}q10 -10 24 -10q-12 5 -18 13Z`,'#fff',.45)+
  (fold>.05?S2(`M${f1(x0+4)} ${f1(118-h*.45)}Q${f1(x0+6+fold*16)} ${f1(top-fold*16)} ${f1(cx-6)} ${f1(top+4-fold*5)}Q${f1(x0+16+fold*10)} ${f1(top+10-fold*6)} ${f1(x0+4)} ${f1(118-h*.45)}Z`,f.in,1.8):'')+
  at(hx,hy,handHeel(),p*-9)+TX(100,148,k<.5?'push away with the heel':'fold back, quarter turn',10.5,'muted')},
 fold(t,o){const per=3.4,k=cyc(t,per),up=eio(clamp01(k/.34)),over=eio(clamp01((k-.34)/.34)),back=eio(clamp01((k-.76)/.24)),f=fk('dough'),
   px=54+over*44,py=104-up*40+over*30,hx=k<.76?px:98-back*44,hy=k<.76?py:94-Math.sin(back*Math.PI)*20+back*10,flap=k<.76?up*(1-over*.35):0;
  return shade(100,140,76)+bowlBack(100,84,70)+S2('M46 108C52 92 74 90 98 92S146 94 156 108C146 124 126 132 100 132S56 124 46 108Z',f.c,2)+Ln('M62 104q14 -9 34 -6M108 100q16 1 30 8',f.rind,1.5)+
  (flap>.03?S2(`M52 108C${f1((52+px)/2-14)} ${f1((108+py)/2-8*up)} ${f1(px-16)} ${f1(py-3)} ${f1(px)} ${f1(py-2)}S${f1(px+22)} ${f1(py+4)} ${f1(px+18)} ${f1(py+10)}C${f1(px+14)} ${f1((py+112)/2+6)} 104 104 108 112C90 118 62 116 52 108Z`,f.c,2):(over>=1?S2('M60 104C72 90 100 90 112 100C100 108 78 112 60 104Z',f.in,1.8):''))+
  bowlFront(100,84,70,52,'var(--sc-glass)')+at(hx-2,hy-1,handClaw(),k<.34?-6:over*22,1)+TX(100,149,'lift, fold over, turn the bowl',10,'muted')},
 sear(t,o){return panScene(t,o)},
 bake(t,o){return ovenScene(t,o)},
 rest(t,o){const a=t*.9,food=o.food||'dough',covered=['dough','bread','pasta','sponge','flour'].includes(food);
  return board(118,18,182)+(covered?shade(80,118,46)+S2('M36 118C38 90 56 80 80 80S122 90 124 118Z',fk('dough').c,2)+S2(`M30 118C32 88 54 74 80 74S128 88 130 118C122 113 118 118 110 114S96 118 88 114S72 118 64 114S46 118 40 114Z`,'#f4efe2',2)+Ln('M54 112C54 96 62 84 74 79M100 111C102 96 96 84 86 79','#cfd9d3',1.4)+Ln('M40 100H120M36 108H124','var(--sc-accent)',1.6,.55)
    :item(food,80,118,78))+
  O(150,52,28,28,CARD,2.4)+[...Array(12)].map((_,i)=>{const q=i*Math.PI/6;return Ln(`M${f1(150+Math.sin(q)*22)} ${f1(52-Math.cos(q)*22)}L${f1(150+Math.sin(q)*25)} ${f1(52-Math.cos(q)*25)}`,INK,1.3,.5)}).join('')+Ln(`M150 52V34`,INK,2.6)+Ln(`M150 52L${f1(150+Math.sin(a)*19)} ${f1(52-Math.cos(a)*19)}`,'var(--sc-accent)',2.2)+O(150,52,2.4,2.4,INK,0)},
 jar(t,o){const k=o.food;return k==='cheese'?clothScene(t):jarScene(t,o)},
 temp(t,o){const target=o.temp||63,k=eio(Math.min(1,cyc(t,5.5)/.7)),v=Math.round(20+(target-20)*k),done=k>=1,dip=eio(clamp01(cyc(t,5.5)/.14)),food=FOODS[o.food]?o.food:'chicken',milk=food==='cheese'||o.food==='milk';
  const probe=at(0,-(1-dip)*22,Ln('M92 104L124 62','var(--sc-steel)',4.4)+Ln('M92 104L124 62',INK,1.1)+at(134,48,`<rect x="-19" y="-15" width="38" height="27" rx="7" style="fill:${CARD};stroke:${INK}" stroke-width="2"/><rect x="-14" y="-10" width="28" height="17" rx="3" style="fill:#16302c;stroke:none"/><text x="0" y="2.6" text-anchor="middle" style="fill:${done?'#9ef0c0':'#ffc078'};stroke:none;font:650 11px var(--sans)">${v}°</text>`)+at(149,44,handGrip(),-18));
  return (milk?hob(t*.6,94,140,5,.8)+pot(94,78,48,54,N('M48 92H140V124Q140 130 132 130H56Q48 130 48 124Z','#fbfaf3',.96))+steam(t,60,72,2,22):board(118,18,182)+item(food,86,118,96))+probe+TX(milk?44:52,milk?28:34,done?'ready':'the thickest part',10.5,done?'green':'muted')},
 strain(t,o){const col=liquidOf(o.food||'stock'),milk=o.food==='cheese'||o.food==='milk';
  return shade(100,140,58)+bowlBack(100,102,52)+N('M56 120C80 117 122 123 144 120C136 131 120 135 100 135S66 132 56 120Z',milk?'#e8e29a':col,.85)+bowlFront(100,102,52,34)+
  S2('M54 54C60 84 80 96 100 96S140 84 146 54Z','var(--sc-glass)',2)+(milk?N('M60 58C76 66 124 66 140 58C134 78 120 90 100 90S66 78 60 58Z','#fbfaf3'):N('M72 62C84 56 118 56 128 64C118 78 108 82 100 82S80 76 72 62Z',o.food==='pasta'?'#f2cd6a':col,.9))+
  Ln([...Array(7)].map((_,i)=>`M${62+i*12.6} 58Q${70+i*10} 80 ${84+i*5.4} 93`).join('')+'M58 68Q100 84 142 68M68 82Q100 96 132 82','var(--sc-muted)',.8,.6)+O(100,54,47,8,'none',2.2)+Ln('M146 54H172','var(--sc-steel)',5)+Ln('M146 54H172',INK,1.2)+at(158,54,handGrip(),2)+
  [...Array(5)].map((_,i)=>{const q=cyc(t*1.5+i*.2,1);return N(`M${88+i*6} ${f1(97+q*q*22)}c3 4 3 6 0 6s-3 -2 0 -6Z`,milk?'#e8e29a':col)}).join('')},
 season(t,o){const food=FOODS[o.food]?o.food:'beef',sway=wave(t,1.9)*20,hx=96+sway,hy=52+wave(t,3.8)*2,rub=t*13,rot=wave(t,1.9,1.2)*5;
  let salt='';for(let i=0;i<34;i++){const per=.85,age=cyc(t+i*per/34,per)*per,born=t-age,bx=96+wave(born,1.9)*20+(rnd(i)-.5)*5,vx=(rnd(i+7)-.5)*30,y=54+age*28+age*age*80,x=bx+vx*age;if(y<104)salt+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(1.4+rnd(i+2))}" height="${f1(1.4+rnd(i+2))}" rx=".5" style="fill:#fff;stroke:${INK}" stroke-width=".6" transform="rotate(${f1(age*300+i*40)} ${f1(x+1)} ${f1(y+1)})"/>`}
  return board(118,18,182)+item(food,98,118,100)+[...Array(30)].map((_,i)=>{const u=rnd(i+20),x=56+u*84;return`<rect x="${f1(x)}" y="${f1(117-Math.max(8,fk(food).h*100/fk(food).w*profile(food,clamp01((x-48)/100))*.7)+rnd(i)*7)}" width="1.6" height="1.6" style="fill:#fff;stroke:none"/>`}).join('')+salt+at(hx,hy,handPinch(rub),rot)},
 plate(t,o){const k=cyc(t,7),a=eio(Math.min(1,k/.28)),b=eio(clamp01((k-.3)/.28)),c=eio(clamp01((k-.64)/.2)),food=FOODS[o.food]?o.food:'chicken',sc=liquidOf(food==='fish'?'green':food==='chicken'?'stock':'sauce');
  return shade(100,128,78)+O(100,86,76,46,CARD,2.4)+O(100,86,58,34,'none',1)+`<path d="M62 96C80 112 112 110 134 90" style="stroke:${sc};fill:none" stroke-width="8" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f2(1-a)}" opacity="${a>0?1:0}"/>`+
  G(`translate(0 ${f1((1-b)*-44)})`,b>.01?item(food,96,92,52):'',`opacity="${f2(Math.min(1,b*2))}"`)+
  [0,1,2].map(i=>{const q=eio(clamp01((c-i*.2)/.6)),x=[92,114,76][i],y=[64,76,80][i];return q>0?at(x,y-(1-q)*30,N('M0 0C6 -9 13 -6 14 -1C8 3 3 3 0 0Z','#4c9454')+Ln('M1 0L10 -2','#a9d89a',1),i*55-30):''}).join('')+(c>.01&&c<.99?at(98+wave(t,5)*2,44+c*10,handPinch(t*9),-8):'')+TX(100,147,'odd numbers, clean rim',10,'muted')},
 chill(t){return shade(100,142,56)+`<rect x="50" y="10" width="100" height="130" rx="12" style="fill:var(--sc-steel);stroke:${INK}" stroke-width="2.4"/><rect x="58" y="52" width="84" height="80" rx="5" style="fill:${CARD};stroke:${INK}" stroke-width="1.6"/>`+Ln('M50 46H150',INK,2)+Ln('M138 20V38M138 60V88',INK,3.4)+Ln('M60 112H140',INK,1.6,.6)+bowlBack(98,90,24)+bowlFront(98,90,24,20)+N('M78 94C86 84 110 84 118 94Z','#f3dca4')+
  [...Array(7)].map((_,i)=>{const q=cyc(t*.3+i*.143,1),x=66+(i*37)%68,y=58+q*48;return Ln(`M${x-4} ${f1(y)}h8M${x} ${f1(y-4)}v8M${x-3} ${f1(y-3)}l6 6M${x+3} ${f1(y-3)}l-6 6`,'var(--sc-liquid)',1.2,f2(Math.sin(q*Math.PI)))}).join('')+TX(94,32,'4 °C or colder',10,'ink')},
 peel(t,o){const kind=['carrot','potato','cucumber','beetroot','lemon','fruit','tomato','onion'].includes(o.food)?o.food:'carrot',f=fk(kind),H=Math.max(22,Math.min(32,f.h)),k=cyc(t,2.2),q=eio(clamp01(k/.72)),x=60+q*72,on=u=>118-H*profile(kind,clamp01(u)),y=on((x-50)/96)+1;
  return board(118,18,182)+shade(98,118,50)+foodLog(kind,50,146,118,H)+(k<.8?Ln(`M${[0,.25,.5,.75,1].map(i=>{const px=60+(x-60)*i;return`${f1(px)} ${f1(on((px-50)/96)+2)}`}).join('L')}`,f.in,3.6)+Ln(`M${f1(x-4)} ${f1(y)}c-6 -5 -16 -3 -18 5s6 12 12 7`,f.rind,3.4):'')+
  at(x,y,Ln('M-2 3L8 -5M6 -7L10 1',INK,2.2)+at(8,-4,handle(26,'var(--sc-accent)')+handGrip(),-22))+at(51,on(.03)+3,handClaw(),-6)},
 roll(t,o){const roulade=o.food==='roulade'||o.food==='sponge';
  if(roulade){const sponge=o.food==='sponge',per=5,k=eio(clamp01(cyc(t,per)/.82)),sx=40,len=112,rolled=k*(len-24),r=7+k*13,rx=sx+rolled+r*.4,col=sponge?'#e2ad57':'#a93a43',fill=sponge?'#c0362f':'#4f7a35';
   return board(118,18,182)+`<rect x="${f1(rx)}" y="110" width="${f1(Math.max(0,sx+len-rx))}" height="8" rx="2" style="fill:${col};stroke:${INK}" stroke-width="1.8"/>`+Ln(`M${f1(rx+3)} 109H${sx+len-6}`,fill,3,.95)+(sponge?'':[...Array(8)].map((_,i)=>{const x=sx+14+i*12;return x>rx+4?O(x,108,2.6,1.8,'#f4e4cf',0):''}).join(''))+
    shade(rx,118,r+4,.2)+O(rx,118-r,r,r,col,2)+`<g transform="rotate(${f1(k*540)} ${f1(rx)} ${f1(118-r)})"><path d="M${f1(rx)} ${f1(118-r)}c${f1(r*.3)} 0 ${f1(r*.3)} ${f1(r*.45)} 0 ${f1(r*.45)}c${f1(-r*.6)} 0 ${f1(-r*.65)} ${f1(-r*.85)} 0 ${f1(-r*.9)}c${f1(r*.85)} 0 ${f1(r*.9)} ${f1(r*1.5)} ${f1(-r*.15)} ${f1(r*1.5)}" style="fill:none;stroke:${fill}" stroke-width="2.6"/></g>`+
    at(rx+2,118-r*2+3,handHeel(),-6)+TX(100,148,'roll tight, seam underneath',10.5,'muted')}
  const k=wave(t,2.1),x=100+k*28,spread=1-Math.abs(k)*.06;
  return board(118,18,182)+shade(100,118,62)+S2(`M${f1(100-62*spread)} 118C${f1(100-58*spread)} 111 ${f1(70)} 109 100 109S${f1(100+58*spread)} 111 ${f1(100+62*spread)} 118Z`,fk(o.food==='pasta'?'pasta':'dough').c,2)+
   O(x,95,14,14,'var(--sc-wood)',2.2)+`<g transform="rotate(${f1(k*150)} ${f1(x)} 95)">${Ln(`M${f1(x-9)} 95h18M${f1(x)} 86v18`,INK,1,.35)}</g>`+O(x,95,3.6,3.6,'var(--sc-accent)',1.6)+at(x+1,81,handHeel(),k*-6)}};
const SCENE_NAMES={weigh:'Weighing',pour:'Pouring',whisk:'Whisking',stir:'Stirring',mix:'Mixing',simmer:'Simmering',boil:'Boiling',blanch:'Blanch and shock',chop:'Cutting',slice:'Slicing',knead:'Kneading',fold:'Folding',sear:'Searing',bake:'Baking',rest:'Resting',jar:'Fermenting',temp:'Checking temperature',strain:'Straining',season:'Seasoning',plate:'Plating',chill:'Chilling',peel:'Peeling',roll:'Rolling'};
const sceneBody=(name,t,o)=>(SCENES[name]||SCENES.rest)(t,o||{});
const sceneSVG=(name,t,o={})=>`<svg class="scene" viewBox="0 0 200 152" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${SCENE_NAMES[name]||'Cooking'}">${sceneBody(name,t,o)}</svg>`;

/* ---- which food a step is about: the step's own words first, then the dish ---- */
const FOODWORDS=[['roulade',/roulade|rouladen/],['sponge',/sponge|swiss roll|potica|cake batter/],['chicken',/chicken|poultry|turkey|duck/],['fish',/salmon|fish|trout|cod|fillet of|tuna|prawn|shrimp/],['steak',/steak|sear(ed)? beef/],['beef',/beef|veal|lamb|mince|meat\b/],['pork',/pork|sausage|bacon|ham\b|schnitzel/],
 ['cucumber',/cucumber|gherkin/],['carrot',/carrot|julienne|brunoise|parsnip|root veg/],['cabbage',/cabbage|kraut|napa|kimchi/],['onion',/onion|shallot|leek/],['garlic',/garlic/],['chilli',/chill?i|jalape|pepper\b|paprika pods/],['tomato',/tomato|concass/],['potato',/potato/],['mushroom',/mushroom|porcini/],['beetroot',/beet/],
 ['lemon',/lemon|lime|citrus/],['apple',/apple/],['fruit',/plum|berry|berries|fruit|peach/],['herbs',/parsley|basil|herb|chive|coriander|dill|mint\b|chiffonade/],['greens',/greens|spinach|kale|bean|asparagus|broccoli|salad|courgette|zucchini|aubergine|eggplant/],
 ['chocolate',/chocolate|cocoa/],['butter',/butter\b/],['pasta',/pasta|noodle|spaghetti|tagliatelle/],['bread',/loaf|bread|crust|focaccia|bun\b/],['dough',/dough|knead|flour|batter|starter/],['cheese',/cheese|curd|paneer|ricotta|mozzarella|labneh|whey/],['milk',/milk|yog(h)?urt|cream\b|culture/],
 ['egg',/\begg|yolk|omelette|meringue/],['oil',/\boil\b/],['stock',/stock|broth|soup|dashi|bones/],['sauce',/sauce|veloute|béchamel|bechamel|roux|gravy/],['grain',/rice|grain|quinoa|barley|lentil|dal\b|bean/],['water',/water|brine/]];
const firstFood=text=>{let best=null,at_=1e9;for(const[k,re]of FOODWORDS){const m=re.exec(text);if(m&&m.index<at_){best=k;at_=m.index}}return best};
const anyFood=text=>{for(const[k,re]of FOODWORDS)if(re.test(text))return k;return null};
function jarKind(r){const s=((r&&r.title)||'')+' '+((r&&r.id)||'');const t=s.toLowerCase();return /kimchi/.test(t)?'kimchi':/kraut/.test(t)?'kraut':/hot ?sauce|chill/.test(t)?'hotsauce':/lemon/.test(t)?'lemons':/plum|fruit|berr/.test(t)?'plums':/yog/.test(t)?'yogurt':/labneh|cheese|ricotta|paneer|curd/.test(t)?'cheese':/pickle|cucumber|gherkin/.test(t)?'pickle':/starter|sourdough/.test(t)?'starter':'brine'}
const TECHFOOD={julienne:'carrot',batonnet:'potato',brunoise:'carrot',smalldice:'onion',meddice:'potato',largedice:'beetroot',paysanne:'carrot',chiffonade:'herbs',concasse:'tomato',claw:'cucumber',peel:'carrot',blanch:'greens',knead:'dough',folds:'dough',roll:'dough',whisk:'egg',strain:'stock',sear:'steak',doneness:'chicken',season:'beef',plating:'chicken'};
function trackJar(t){return t.tpl.startsWith('starter')?'starter':t.tpl==='hotsauce'?'hotsauce':t.tpl==='labneh'?'cheese':t.tpl==='yogurt'?'yogurt':t.tpl==='lemons'?'lemons':jarKind({title:t.name,id:t.tpl})}
function sceneOpts(r,st,k=1){const sName=st.s,o={},title=((r&&r.title)||'').toLowerCase();
 const text=String(st.t||'').replace(/\[(\d+)\]/g,(m,i)=>r&&r.ing[+i]?r.ing[+i][2]:'').toLowerCase();
 if(sName==='jar'){o.food=jarKind(r);if(o.food==='brine'){const f=anyFood(text+' '+title);if(f==='carrot')o.food='brine'}return o}
 const main=anyFood(title)||anyFood(((r&&r.ing)||[]).slice(0,3).map(i=>i[2]).join(' ').toLowerCase());
 let food=firstFood(text);
 if(['chop','slice','peel','season','temp','sear','plate','rest','bake','roll'].includes(sName)){const solid=food&&FOODS[food]&&!['butter'].includes(food)?food:null;food=solid||(FOODS[main]?main:null)||(sName==='season'&&/salad|vinaigrette/.test(title)?'greens':null)}
 if(sName==='bake'){if(/pizza/.test(title))food='pizza';else if(/bread|loaf|sourdough|focaccia/.test(title))food='bread';else if(/chicken/.test(title))food='chicken';else if(/potica|cake|roll|sponge|pie|tart|crumble/.test(title)&&!/roulade|beef|chicken/.test(title))food='sponge';else if(/gratin|moussaka|lasagn|mac and/.test(title))food='cheese'}
 if(sName==='roll'&&/roulade|rouladen|swiss|potica|štruklji|struklji/.test(title))o.food=/swiss|potica|štruklji|struklji|sponge|cake/.test(title)?'sponge':'roulade';else o.food=food||main||undefined;
 if(sName==='weigh'){const m=/\[(\d+)\]/.exec(st.t||''),i=m&&r&&r.ing[+m[1]];if(i){o.grams=Math.round(i[0]*k);o.unit=i[1]||''}o.food=food||'flour'}
 if(st.temp&&(sName==='bake'||sName==='temp'))o.temp=st.temp;
 return o}
