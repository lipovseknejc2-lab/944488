/* ============ STEP SCENES ============
   Close views of what the hands are doing. Each scene is a pure function of time on a 200x150 stage,
   so the motion is exact, loops cleanly and can be frozen for reduced motion. */
const P=(d,c='ink',w=2.2,extra='')=>`<path d="${d}" style="stroke:var(--sc-${c})" stroke-width="${w}" ${extra}/>`;
const Fp=(d,c,o=1)=>`<path d="${d}" style="fill:var(--sc-${c});stroke:none" opacity="${o}"/>`;
const E=(cx,cy,rx,ry,c='ink',w=2.2,extra='')=>`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" style="stroke:var(--sc-${c})" stroke-width="${w}" ${extra}/>`;
const TX=(x,y,s,size=12,c='ink',extra='')=>`<text x="${x}" y="${y}" style="fill:var(--sc-${c});stroke:none;font:650 ${size}px var(--sans);font-variant-numeric:tabular-nums" text-anchor="middle" ${extra}>${escH(s)}</text>`;
const cyc=(t,p)=>(t%p)/p, eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
/* a hand seen from the side: palm, four fingers curling, thumb. Anchored at the grip point */
const hand=(x,y,rot=0,flip=1)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${flip} 1)">${Fp('M-34 -13C-20 -18 -6 -17 4 -11C9 -8 11 -3 8 1C12 5 9 10 4 10C0 14 -8 13 -12 9C-20 9 -28 8 -34 7Z','card')}${P('M-46 -14C-34 -13 -24 -17 -14 -17C-4 -17 3 -12 6 -9C9 -6 8 -3 4 -3C7 -2 9 1 7 3C5 5 3 5 1 4C4 5 4 9 1 10C-1 11 -3 10 -5 9C-6 11 -9 12 -12 9C-18 8 -26 8 -46 9')}${P('M-14 -9C-8 -8 -3 -5 -2 -1','ink',1.8)}${P('M4 -3L-4 -4M1 4L-7 2','ink',1.4,'opacity=".6"')}</g>`;
const board='M20 118H180C183 118 184 120 184 122V126C184 128 183 130 180 130H20C17 130 16 128 16 126V122C16 120 17 118 20 118Z';
const bowl=(cx,y,w,h)=>`M${cx-w} ${y}C${cx-w+4} ${y+h*.75} ${cx-w*.55} ${y+h} ${cx} ${y+h}S${cx+w-4} ${y+h*.75} ${cx+w} ${y}`;
const steam=(t,x,y,n=3,gap=18,c='muted')=>[...Array(n)].map((_,i)=>{const k=cyc(t+i*.7,2.4),yy=y-k*26;return P(`M${x+i*gap} ${f1(yy)}c-6 -6 6 -9 0 -16`,c,2,`opacity="${f1(Math.sin(k*Math.PI)*.8)}"`)}).join('');
const flames=(t,x,y,n=5,gap=14)=>[...Array(n)].map((_,i)=>{const h=8+Math.sin(t*9+i*1.9)*2.4,xx=x+i*gap;return P(`M${xx-4} ${y}C${xx-5} ${f1(y-h*.5)} ${xx} ${f1(y-h*.6)} ${xx} ${f1(y-h)}C${xx+2} ${f1(y-h*.6)} ${xx+6} ${f1(y-h*.4)} ${xx+4} ${y}`,'accent',2)}).join('');
const SCENES={
 weigh(t,o){const g=o.grams||500,k=Math.min(1,cyc(t,4)/.7),v=Math.round(g*eio(k)),h=26*eio(k);
  return P('M56 112H144L152 134H48Z')+E(100,124,7,7,'muted',1.6)+P('M66 112C66 108 68 106 72 106H128C132 106 134 108 134 112')+P(bowl(100,66,42,38))+P('M56 66H144')+
  (h>1?Fp(`M${100-h*1.3} 103C${100-h*.6} ${f1(103-h*.9)} ${100+h*.6} ${f1(103-h*.9)} ${f1(100+h*1.3)} 103Z`,'food',.9):'')+
  (k<1?[0,1,2,3,4,5].map(i=>{const q=cyc(t*2.2+i*.17,1);return`<circle cx="${f1(100+Math.sin(i*2.3)*3)}" cy="${f1(34+q*(103-h-38))}" r="1.7" style="fill:var(--sc-food);stroke:none"/>`}).join('')+`<g transform="rotate(24 100 26)">${P('M78 14H112V34H78Z')}${P('M112 14L122 20V28L112 34','ink',1.8)}</g>`:P('M150 42l6 7l13 -15','green',3.2))+
  `<rect x="76" y="116" width="48" height="15" rx="4" style="fill:var(--sc-card);stroke:var(--sc-line)"/>`+TX(100,127.5,v+(o.unit||' g'),11.5)},
 pour(t){const a=-6+Math.sin(t*1.2)*3,lvl=8+Math.min(1,cyc(t,5)/.8)*20,wob=Math.sin(t*11)*1.2;
  return P(bowl(118,82,44,40))+P('M72 82H164')+Fp(`M82 ${122-lvl}C100 ${f1(122-lvl+wob)} 136 ${f1(122-lvl-wob)} 154 ${122-lvl}C144 119 132 122 118 122S92 119 82 ${122-lvl}Z`,'liquid',.55)+
  `<g transform="rotate(${f1(a+38)} 62 44)">${P('M30 22H66L72 18V30C72 52 66 62 48 62S30 52 30 34Z')}${P('M30 30C20 30 20 50 31 50')}${Fp('M33 38C46 36 56 34 69 30C68 52 62 59 48 59C37 59 33 50 33 38Z','liquid',.5)}</g>`+
  P(`M82 49C${f1(94+wob*.4)} 52 ${f1(102+wob)} 68 ${f1(104+wob)} ${f1(122-lvl)}`,'liquid',4.6)+E(104,122-lvl,6+cyc(t,.6)*8,2,'liquid',1.4,`opacity="${f1(1-cyc(t,.6))}"`)},
 whisk(t){const a=t*9,x=100+Math.cos(a)*22,y=108+Math.sin(a)*5,hx=118+Math.cos(a)*9,hy=48+Math.sin(a)*3;
  const ang=Math.atan2(y-hy,x-hx),L=Math.hypot(x-hx,y-hy),deg=ang*180/Math.PI-90;
  return P(bowl(100,74,58,52))+P('M38 74H162')+Fp('M50 96C70 90 130 90 150 96C142 116 124 124 100 124S58 116 50 96Z','food',.55)+
  `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(deg)})">${P(`M0 0V${f1(L-30)}`,'ink',4)}${[-12,-6,0,6,12].map(w=>P(`M0 ${f1(L-30)}C${w*1.5} ${f1(L-18)} ${w} ${f1(L+6)} 0 ${f1(L+6)}`,'ink',1.5)).join('')}</g>`+hand(hx,hy,62)+
  [0,1,2,3].map(i=>{const k=cyc(t*1.4+i*.25,1);return`<circle cx="${f1(70+i*19)}" cy="${f1(100-k*8)}" r="${f1(1+k*2)}" style="stroke:var(--sc-muted)" stroke-width="1" opacity="${f1(1-k)}"/>`}).join('')},
 stir(t){const a=t*3.4,x=96+Math.cos(a)*26,hx=128+Math.cos(a)*12,hy=38+Math.sin(a)*3;
  return flames(t,70,142)+P('M52 66V118C52 124 57 128 64 128H136C143 128 148 124 148 118V66')+P('M46 66H154')+P('M148 78H172C176 78 176 86 172 86H148')+
  Fp('M55 84C80 80 120 88 145 84V118C145 122 141 125 136 125H64C59 125 55 122 55 118Z','food',.45)+
  P(`M${f1(hx)} ${f1(hy)}L${f1(x)} 106`,'ink',4.4)+E(x,111,7,5,'ink',2.4)+hand(hx,hy,56)+steam(t,66,56,3,24)},
 mix(t){const a=t*3.2,x=100+Math.cos(a)*30,y=102+Math.sin(a)*6,hx=134+Math.cos(a)*14,hy=44+Math.sin(a)*4;
  return Fp('M52 100C70 90 128 90 148 100C142 118 124 124 100 124S58 118 52 100Z','food',.7)+P(bowl(100,80,64,48))+P(`M${f1(hx)} ${f1(hy)}L${f1(x)} ${f1(y)}`,'ink',4.4)+E(x,y+3,8,5,'ink',2.4)+hand(hx,hy,52)},
 simmer(t){return flames(t*.6,76,142,4,16)+P('M52 66V118C52 124 57 128 64 128H136C143 128 148 124 148 118V66')+P('M46 66H154M32 74H52M148 74H168')+
  Fp('M55 84C80 82 120 86 145 84V118C145 122 141 125 136 125H64C59 125 55 122 55 118Z','liquid',.4)+[0,1,2,3,4,5,6].map(i=>{const k=cyc(t*.8+i*.31,1);return`<circle cx="${66+i*11.5}" cy="${f1(120-k*34)}" r="${f1(1.2+k*2)}" style="stroke:var(--sc-liquid)" stroke-width="1.4" opacity="${f1(1-k*.7)}"/>`}).join('')+steam(t*.7,70,56,3,28)},
 boil(t){return flames(t*1.4,66,142,6,13)+P('M52 60V118C52 124 57 128 64 128H136C143 128 148 124 148 118V60')+P('M46 60H154M32 68H52M148 68H168')+
  Fp(`M55 78${[...Array(9)].map((_,i)=>`Q${60+i*10} ${f1(78+Math.sin(t*9+i*2)*5)} ${65+i*10} 78`).join('')}V118C155 122 141 125 136 125H64C59 125 55 122 55 118Z`,'liquid',.45)+
  [...Array(12)].map((_,i)=>{const k=cyc(t*1.8+i*.13,1);return`<circle cx="${62+(i*41)%78}" cy="${f1(122-k*44)}" r="${f1(1.5+k*3)}" style="stroke:var(--sc-liquid)" stroke-width="1.4"/>`}).join('')+steam(t*1.6,70,50,4,20)},
 blanch(t){const k=cyc(t,5),inP=k<.5,u=eio(Math.min(1,Math.max(0,(k-.45)/.25))),x=52+u*96,y=k<.5?76+Math.sin(t*5)*2:76-Math.sin(u*Math.PI)*44;
  const pot=cx=>P(`M${cx-32} 62V112C${cx-32} 118 ${cx-28} 122 ${cx-22} 122H${cx+22}C${cx+28} 122 ${cx+32} 118 ${cx+32} 112V62`)+P(`M${cx-37} 62H${cx+37}`);
  return pot(52)+pot(148)+Fp('M23 80H81V112C81 116 78 119 74 119H30C26 119 23 116 23 112Z','liquid',.4)+Fp('M119 80H177V112C177 116 174 119 170 119H126C122 119 119 116 119 112Z','liquid',.25)+
  [0,1,2].map(i=>`<rect x="${128+i*14}" y="${f1(80+Math.sin(t*2+i)*2)}" width="9" height="9" rx="2" style="stroke:var(--sc-liquid)" stroke-width="1.6"/>`).join('')+
  E(x,y,12,12,'accent',2.6)+P(`M${f1(x-3)} ${f1(y-12)}q3 -4 6 0`,'green',2)+flames(t,34,138,4,12)+steam(t,36,52,2,26)+TX(52,144,'30 s',10,'muted')+TX(148,144,'ice',10,'muted')+(inP?'':'')},
 chop(t){const u=cyc(t,.5),lift=Math.max(0,Math.sin(u*Math.PI*2))*22,n=Math.floor(cyc(t,5)*10),edge=116-n*4.2;
  const tipx=164,tipy=117,hx=Math.max(40,edge-50),hy=104-lift;
  return Fp(board,'wood',.35)+P(board)+
  Fp(`M30 118V104C30 100 34 98 40 98H${f1(edge-4)}V118Z`,'food',.8)+P(`M${f1(edge-4)} 98H40C34 98 30 100 30 104V118`,'ink',2)+P(`M${f1(edge-4)} 98V118`,'ink',1.6)+
  [...Array(n)].map((_,i)=>P(`M${f1(118+(i%5)*9.5)} ${f1(117-Math.floor(i/5)*6.4)}v-6h5.6v6z`,'accent',1.8)).join('')+
  `<g>${Fp(`M${f1(edge-12)} ${f1(hy-6)}C${edge+10} ${f1(hy-7)} ${tipx-30} ${f1(tipy-14-lift*.3)} ${tipx} ${tipy}C${tipx-32} ${f1(tipy+1-lift*.3)} ${edge+8} ${f1(hy+12)} ${f1(edge-10)} ${f1(hy+11)}Z`,'card')}${P(`M${f1(edge-12)} ${f1(hy-6)}C${edge+10} ${f1(hy-7)} ${tipx-30} ${f1(tipy-14-lift*.3)} ${tipx} ${tipy}C${tipx-32} ${f1(tipy+1-lift*.3)} ${edge+8} ${f1(hy+12)} ${f1(edge-10)} ${f1(hy+11)}Z`)}${P(`M${f1(edge-12)} ${f1(hy)}L${f1(hx)} ${f1(hy-4)}`,'ink',8)}</g>`+hand(hx+6,hy-3,-8)},
 slice(t){return SCENES.chop(t*.5,{})},
 knead(t){const k=cyc(t,2.4),push=k<.55?eio(k/.55):1-eio((k-.55)/.45),x=62+push*40;
  const w=44+push*30,h=40-push*20,cx=108+push*14;
  return Fp(board,'wood',.3)+P(board)+Fp(`M${f1(cx-w)} 118C${f1(cx-w+2)} ${f1(118-h*1.1)} ${f1(cx-10)} ${f1(118-h*1.25)} ${f1(cx+4)} ${f1(118-h)}S${f1(cx+w)} ${f1(118-h*.45)} ${f1(cx+w)} 118Z`,'food',.85)+
  P(`M${f1(cx-w)} 118C${f1(cx-w+2)} ${f1(118-h*1.1)} ${f1(cx-10)} ${f1(118-h*1.25)} ${f1(cx+4)} ${f1(118-h)}S${f1(cx+w)} ${f1(118-h*.45)} ${f1(cx+w)} 118`)+P(`M${f1(cx-w*.3)} ${f1(118-h*.55)}q${f1(w*.3)} -6 ${f1(w*.6)} 2`,'muted',1.6)+
  hand(x+8,118-h*.9+push*4,24+push*10)+P(`M150 ${f1(70-push*6)}h18m-6 -6l6 6l-6 6`,'accent',2.2,`opacity="${k<.55?.9:.2}"`)},
 fold(t){const k=eio(Math.min(1,cyc(t,3)/.7)),a=k*Math.PI,fx=100-Math.cos(a)*46,fy=104-Math.sin(a)*44;
  return P('M34 76C36 116 56 130 100 130S164 116 166 76')+P('M28 76H172')+Fp('M54 112C60 98 80 94 100 96S142 100 148 112C138 124 120 126 100 126S62 122 54 112Z','food',.75)+P('M54 112C60 98 80 94 100 96S142 100 148 112')+
  Fp(`M100 100Q${f1((100+fx)/2)} ${f1(fy-14)} ${f1(fx)} ${f1(fy)}Q${f1((100+fx)/2+6)} ${f1(fy+8)} 100 108Z`,'food',.95)+P(`M100 100Q${f1((100+fx)/2)} ${f1(fy-14)} ${f1(fx)} ${f1(fy)}Q${f1((100+fx)/2+6)} ${f1(fy+8)} 100 108`)+hand(fx,fy,20+k*50,1)+TX(100,146,'quarter turn, repeat',10,'muted')},
 sear(t){const k=cyc(t,6),flip=k>.6&&k<.78?(k-.6)/.18:0,done=k>=.78,h=Math.sin(flip*Math.PI)*34,rot=flip*180;
  return flames(t,58,142,6,13)+P('M40 112C42 122 48 126 58 126H134C144 126 150 122 152 112Z')+P('M152 114L192 100C196 99 198 105 194 106L152 120')+
  `<g transform="translate(96 ${f1(102-h)}) rotate(${f1(rot)})">${Fp('M-34 0C-34 -9 -20 -12 0 -11S36 -8 36 0S20 9 0 9S-34 7 -34 0Z','food')}${(done||flip>.5)?P('M-24 -6l8 6M-8 -8l9 8M10 -8l9 8','accent',3):''}${P('M-34 0C-34 -9 -20 -12 0 -11S36 -8 36 0S20 9 0 9S-34 7 -34 0Z')}</g>`+
  [...Array(8)].map((_,i)=>{const q=cyc(t*2+i*.19,1);return flip?'':`<circle cx="${f1(60+i*10+Math.sin(i*5)*4)}" cy="${f1(110-q*16)}" r="1.3" style="fill:var(--sc-accent);stroke:none" opacity="${f1(1-q)}"/>`}).join('')+steam(t,68,76,3,26)},
 bake(t,o){const rise=eio(Math.min(1,cyc(t,6)/.85))*20,g=.5+Math.sin(t*3)*.15;
  return `<rect x="34" y="20" width="132" height="116" rx="10" style="stroke:var(--sc-ink)" stroke-width="2.2"/>`+P('M34 42H166')+E(56,31,4,4,'ink',1.8)+E(72,31,4,4,'ink',1.8)+TX(138,35,o.temp?o.temp+' °C':'oven',10,'muted')+
  `<rect x="46" y="52" width="108" height="74" rx="6" style="fill:var(--sc-accent);stroke:var(--sc-line)" opacity="${f1(g*.22)}"/>`+P('M46 112H154','muted',1.8)+
  Fp(`M64 112C64 ${f1(100-rise)} 80 ${f1(88-rise)} 100 ${f1(88-rise)}S136 ${f1(100-rise)} 136 112Z`,'food')+P(`M64 112C64 ${f1(100-rise)} 80 ${f1(88-rise)} 100 ${f1(88-rise)}S136 ${f1(100-rise)} 136 112Z`)+P(`M84 ${f1(98-rise)}Q100 ${f1(90-rise)} 118 ${f1(97-rise)}`,'accent',2.4)+P('M54 60q6 4 0 8t0 8M146 60q6 4 0 8t0 8','accent',1.8,`opacity="${f1(g)}"`)},
 rest(t){const a=t*.9;return E(100,70,44,44)+P('M100 70V42','ink',3)+P(`M100 70L${f1(100+Math.sin(a)*30)} ${f1(70-Math.cos(a)*30)}`,'accent',2.4)+[...Array(12)].map((_,i)=>{const q=i*Math.PI/6;return P(`M${f1(100+Math.sin(q)*37)} ${f1(70-Math.cos(q)*37)}L${f1(100+Math.sin(q)*41)} ${f1(70-Math.cos(q)*41)}`,'muted',1.6)}).join('')+P('M52 132H148')+Fp('M72 132C72 118 84 114 100 114S128 118 128 132Z','food',.8)+P('M72 132C72 118 84 114 100 114S128 118 128 132')},
 jar(t,o){const k=Math.min(1,cyc(t,8)/.85),lvl=44+k*14;
  return P('M68 36H132M74 36V46C62 52 60 60 60 72V124C60 131 66 136 74 136H126C134 136 140 131 140 124V72C140 60 138 52 126 46V36')+`<rect x="70" y="22" width="60" height="12" rx="3" style="fill:var(--sc-accent);stroke:var(--sc-ink)" stroke-width="2" opacity=".9"/>`+
  Fp(`M63 ${f1(136-lvl)}C80 ${f1(132-lvl)} 118 ${f1(140-lvl)} 137 ${f1(136-lvl)}V124C137 130 133 133 126 133H74C67 133 63 130 63 124Z`,o.veg?'liquid':'food',o.veg?.4:.75)+
  (o.veg?[...Array(14)].map((_,i)=>P(`M${68+(i*29)%58} ${f1(88+(i*17)%38)}q6 -5 12 0`,i%3?'green':'accent',3)).join('')+P('M66 80H134','muted',2.4):'')+
  [...Array(9)].map((_,i)=>{const q=cyc(t*.35+i*.23,1);return`<circle cx="${72+(i*31)%56}" cy="${f1(130-q*(lvl-8))}" r="${f1(1.2+(i%3)+q)}" style="stroke:var(--sc-ink)" stroke-width="1.2" opacity="${f1(.65*(1-q*.5))}"/>`}).join('')+P('M146 92H156','accent',2.2)+TX(170,96,'band',9.5,'muted')},
 temp(t,o){const target=o.temp||63,k=eio(Math.min(1,cyc(t,5)/.75)),v=Math.round(20+(target-20)*k),done=k>=1;
  return P('M30 124H170')+Fp('M44 124C42 96 66 86 96 86S152 96 150 124Z','food',.8)+P('M44 124C42 96 66 86 96 86S152 96 150 124')+P('M96 104L132 48','ink',3)+E(138,38,18,18,'ink',2.4)+`<circle cx="96" cy="104" r="2.4" style="fill:var(--sc-ink)"/>`+TX(138,42,v+'°',12.5,done?'green':'ink')+P('M62 70V34M62 70a8 8 0 1 0 .1 0','muted',3)+P(`M62 76V${f1(72-36*k)}`,'accent',3.4)+TX(100,144,done?'there':'probe the thickest part',10,done?'green':'muted')},
 strain(t){const w=Math.sin(t*10)*1;return P(bowl(100,100,50,34))+P('M50 100H150')+E(100,56,46,10)+P('M56 58C62 86 82 94 100 94S138 86 144 58')+P('M146 54H182','ink',3.2)+[...Array(6)].map((_,i)=>P(`M${66+i*13} ${66+(i%2)*4}Q${70+i*12} 82 ${80+i*8} 90`,'muted',.9,'opacity=".6"')).join('')+
  [...Array(5)].map((_,i)=>{const q=cyc(t*1.7+i*.2,1);return`<circle cx="${f1(88+i*6+w)}" cy="${f1(94+q*30)}" r="2" style="fill:var(--sc-liquid);stroke:none"/>`}).join('')+Fp('M66 120C84 117 116 123 134 120C126 130 114 134 100 134S74 130 66 120Z','liquid',.5)+Fp('M76 56C84 44 116 44 124 56C112 60 88 60 76 56Z','food',.9)},
 season(t){const sh=Math.sin(t*14)*3;return P('M40 124C60 134 140 134 160 124M46 124C52 116 148 116 154 124')+Fp('M68 118C68 104 82 100 100 100S132 104 132 118Z','food',.85)+P('M68 118C68 104 82 100 100 100S132 104 132 118')+
  hand(96+sh,42,24)+[...Array(16)].map((_,i)=>{const q=cyc(t*1.1+i*.071,1);return`<circle cx="${f1(100+Math.sin(i*7.3)*(6+q*22))}" cy="${f1(46+q*q*56)}" r="1.4" style="fill:var(--sc-ink);stroke:none" opacity="${f1(1-q*.4)}"/>`}).join('')},
 plate(t){const k=cyc(t,6),a=eio(Math.min(1,k/.3)),b=eio(Math.min(1,Math.max(0,(k-.3)/.3))),c=eio(Math.min(1,Math.max(0,(k-.62)/.2)));
  return E(100,84,74,52)+E(100,84,56,38,'muted',1.2)+P(`M64 96C80 108 108 106 128 88`,'liquid',6,`pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f1(1-a)}"`)+
  `<g transform="translate(${f1((1-b)*-26)} ${f1((1-b)*-40)})" opacity="${f1(b)}">${Fp('M74 82C74 70 86 66 98 68S116 78 112 86S78 94 74 82Z','food')}${P('M74 82C74 70 86 66 98 68S116 78 112 86S78 94 74 82Z')}</g>`+
  `<g opacity="${f1(c)}" transform="translate(0 ${f1((1-c)*-14)})">${P('M96 64c-2 -10 8 -14 14 -10c-2 8 -8 11 -14 10M102 70c6 -6 14 -4 14 2c-6 3 -11 2 -14 -2','green',2.4)}<circle cx="122" cy="76" r="2.6" style="fill:var(--sc-accent)"/><circle cx="80" cy="66" r="2" style="fill:var(--sc-accent)"/></g>`+TX(100,148,'odd numbers, clean rim',10,'muted')},
 chill(t){return `<rect x="52" y="14" width="96" height="124" rx="10" style="stroke:var(--sc-ink)" stroke-width="2.2"/>`+P('M52 52H148M138 26V42M138 62V82')+P('M68 112H132','muted',1.8)+P(bowl(100,88,26,22))+P('M72 88H128')+
  [...Array(6)].map((_,i)=>{const q=cyc(t*.4+i*.17,1),x=64+(i*37)%70,y=56+q*52;return P(`M${x-4} ${f1(y)}h8M${x} ${f1(y-4)}v8M${x-3} ${f1(y-3)}l6 6M${x+3} ${f1(y-3)}l-6 6`,'liquid',1.3,`opacity="${f1(Math.sin(q*Math.PI))}"`)}).join('')+TX(100,36,'4 °C or colder',10,'muted')},
 peel(t){const k=cyc(t,2),y=38+eio(Math.min(1,k/.7))*66;return P('M92 26C80 28 82 46 84 70S92 120 100 134C108 120 114 94 116 70S120 28 108 26C104 24 96 24 92 26Z')+Fp('M92 26C80 28 82 46 84 70S92 120 100 134C108 120 114 94 116 70S120 28 108 26Z','food',.8)+P('M94 26c-4 -10 -2 -14 2 -18M102 24c4 -8 8 -9 12 -10','green',2.4)+P(`M110 38C116 ${f1(48)} ${f1(122+Math.sin(t*6)*3)} ${f1(y-8)} 116 ${f1(y)}`,'accent',3.4)+P(`M114 ${f1(y)}H134`,'ink',5)+hand(138,y,180,1)},
 roll(t){const k=Math.sin(t*2.2),x=100+k*34;return Fp(board,'wood',.3)+P(board)+Fp(`M34 118C40 110 60 108 100 108S160 110 166 118Z`,'food',.9)+P('M34 118C40 110 60 108 100 108S160 110 166 118')+E(x,92,16,16,'ink',2.4)+`<g transform="rotate(${f1(k*140)} ${f1(x)} 92)">${P(`M${f1(x-9)} 92H${f1(x+9)}M${f1(x)} 83V101`,'muted',1.6)}</g>`+E(x,92,3,3,'accent',3)+hand(x-2,70,34)}};
const SCENE_NAMES={weigh:'Weighing',pour:'Pouring',whisk:'Whisking',stir:'Stirring',mix:'Mixing',simmer:'Simmering',boil:'Boiling',blanch:'Blanch and shock',chop:'Cutting',slice:'Slicing',knead:'Kneading',fold:'Folding',sear:'Searing',bake:'Baking',rest:'Resting',jar:'Fermenting',temp:'Checking temperature',strain:'Straining',season:'Seasoning',plate:'Plating',chill:'Chilling',peel:'Peeling',roll:'Rolling'};
const sceneSVG=(name,t,o={})=>`<svg class="scene" viewBox="0 0 200 150" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${SCENE_NAMES[name]||'Cooking'}">${(SCENES[name]||SCENES.rest)(t,o)}</svg>`;
