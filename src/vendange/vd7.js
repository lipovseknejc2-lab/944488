/* ===================================================================
   VENDANGE III · Le chai: the cellar floor
   Buy every piece of the winery and place it on the floor: presses, tanks,
   eggs, amphorae, every kind of barrel, riddling racks, disgorging, bottling,
   brick vaults and chalk crayères. What stands on the floor is what the winery has.
   =================================================================== */
const WTYPE_N={reception:'Reception',press:'Presses',cuve:'Vats & tanks',wood:'Barrels',sparkle:'Bubbles',bottle:'Bottling',cellar:'Cellars',lab:'Lab & care',decor:'Visitors'};
const WTYPES=Object.keys(WTYPE_N);
/* new vessels: each one changes the wine its own way */
Object.assign(VESSEL,{
 cuvebeton:{n:'Concrete vat',L:4000,cost:14000,d:'A square concrete vat. Cool, neutral, a little grip.',v:{earth:.2},ox:.15,tex:.9},
 tronc:{n:'Open oak vat',L:3500,cost:16000,d:'A truncated-cone oak vat for whole bunches and gentle extraction.',v:{oak:.3,spice:.1},ox:.35,tex:.7,tan:.2},
 qvevri:{n:'Buried qvevri',L:1200,cost:9000,d:'A Georgian clay jar sunk in the floor. Skin contact for months, earth and tannin.',v:{earth:1.4},ox:.25,tex:.9,tan:.8},
 demijohn:{n:'Glass demijohns',L:54,cost:75,d:'Clear glass. Nothing in, nothing out: pure and reductive.',v:{},ox:.05,tex:.2},
 gres:{n:'Stoneware jar',L:600,cost:7000,d:'Grès from Burgundy. No taste, a faint salinity, very little air.',v:{salt:.3},ox:.1,tex:.6},
 puncheon:{n:'Puncheon 500 L',L:500,cost:2100,d:'A big barrel: slower oak, more air than steel, less than a barrique.',v:{oak:.6,spice:.2},ox:.45,tex:.6,tan:.3},
 demimuid:{n:'Demi-muid 600 L',L:600,cost:2600,d:'The Rhône\'s favourite: gentle wood, round texture.',v:{oak:.4},ox:.4,tex:.7},
 stock:{n:'Stockinger cask',L:2400,cost:19000,d:'Austrian oak, very tight grain. Barely any taste of wood, great precision.',v:{oak:.3},ox:.3,tex:.8},
 hungarian:{n:'Hungarian oak',L:225,cost:950,d:'Zemplén oak: spice, roasted nuts, firm structure.',v:{oak:1.4,spice:1.2},ox:.6,tex:.5,tan:.5},
 chestnut:{n:'Chestnut barrel',L:225,cost:750,d:'Old Italian wood: porous, tannic, a touch of earth and sweetness.',v:{oak:.8,earth:.4,sweet:.3},ox:.7,tex:.5,tan:.7},
 cherry:{n:'Cherry wood',L:225,cost:900,d:'Rare and fruity: cherry, almond, a soft spice.',v:{fruit:.8,spice:.4,oak:.5},ox:.6,tex:.5}});
for(const k of ['hungarian','chestnut','cherry','puncheon','demimuid','stock','tronc'])if(!OAKV.includes(k))OAKV.push(k);
VESSEL.foudre.d='A great oval foudre. Slow, gentle oxygen, no wood flavour.';
/* the machines (top-down plans). wn = what each one gives the winery */
const WMACH=[
 {id:'w_sorttable',n:'Hand sorting table',t:'reception',w:2,h:1,cost:9000,up:40,lk:'w:sort',wn:{eq:['sort',1]},d:'Six people, one table, every bunch checked. Fewer green berries and leaves in the wine.'},
 {id:'w_vibe',n:'Vibrating table & destemmer',t:'reception',w:2,h:1,cost:22000,up:70,lk:'w:vibe',wn:{eq:['sort',1],destem:1},d:'Shakes out the debris, then gently strips the berries from the stems. Cleaner fruit, softer tannin.'},
 {id:'w_optical',n:'Optical sorter',t:'reception',w:3,h:1,cost:48000,up:140,lk:'w:optical',wn:{eq:['sort',2]},d:'A camera fires air at every imperfect berry. Only perfect fruit reaches the press.'},
 {id:'w_cold',n:'Cold room',t:'reception',w:2,h:2,cost:22000,up:120,lk:'w:coldroom',wn:{eq:['cold',1]},d:'Cold soaks, cool ferments, and frozen grapes for ice-style wine.'},
 {id:'w_chiller',n:'Glycol chiller',t:'reception',w:1,h:1,cost:9000,up:60,lk:'w:chiller',wn:{chill:1},d:'Pipes cold glycol around the tanks. Aromatic whites and rosés stay fresh and precise.'},
 {id:'w_basket',n:'Basket press',t:'press',w:1,h:1,cost:3000,up:10,lk:'w:basket',wn:{eq:['press',0],cap:3000},d:'Wooden slats and a screw. Slow, gentle, honest. About 3 tonnes a month.'},
 {id:'w_hydro',n:'Hydraulic basket press',t:'press',w:1,h:1,cost:9000,up:30,lk:'w:hydro',wn:{eq:['press',0],cap:5500},d:'The old basket, pushed by a piston. Same gentleness, twice the grapes.'},
 {id:'w_beam',n:'Antique beam press',t:'press',w:3,h:1,cost:15000,up:20,lk:'w:beam',appeal:7,wn:{eq:['press',0],cap:2500},d:'A long oak beam and a stone weight, three hundred years old. Slow, beautiful, visitors adore it.'},
 {id:'w_pneu',n:'Pneumatic membrane press',t:'press',w:2,h:1,cost:28000,up:90,lk:'w:pneu',wn:{eq:['press',1],cap:12000},d:'A balloon presses the grapes against a drum. Clean juice, no bitterness, 12 tonnes a month.'},
 {id:'w_coquard',n:'Champagne press',t:'press',w:2,h:2,cost:65000,up:160,lk:'w:coquard',wn:{eq:['press',2],cap:16000},d:'A wide, shallow traditional press. The finest first juice, the cuvée, for sparkling.'},
 {id:'w_steel',n:'Steel tank 2,500 L',t:'cuve',w:1,h:1,cost:6000,up:20,lk:'w:steel',wn:{ves:['steel',1]},d:'Clean, cool, precise. Every wine ferments in steel first.'},
 {id:'w_steelbig',n:'Steel tank 10,000 L',t:'cuve',w:2,h:2,cost:20000,up:60,lk:'w:steelbig',wn:{ves:['steel',4]},d:'A tall tank for big lots. Four small tanks\' worth in one.'},
 {id:'w_egg',n:'Concrete egg',t:'cuve',w:1,h:1,cost:9000,up:25,lk:'w:egg',wn:{ves:['concrete',1]},d:'The egg keeps the lees moving by itself. Texture and quiet minerality.'},
 {id:'w_cvat',n:'Concrete vat',t:'cuve',w:2,h:1,cost:14000,up:30,lk:'w:cvat',wn:{ves:['cuvebeton',1]},d:'A square concrete vat, 4,000 L. Cool, neutral, a little grip.'},
 {id:'w_tronc',n:'Open oak vat',t:'cuve',w:2,h:2,cost:16000,up:35,lk:'w:tronc',appeal:2,wn:{ves:['tronc',1]},d:'A truncated-cone oak vat, 3,500 L, for whole bunches and long, gentle extraction.'},
 {id:'w_amph',n:'Clay amphorae (pair)',t:'cuve',w:1,h:1,cost:12000,up:20,lk:'w:amph',appeal:2,wn:{ves:['amphora',2]},d:'Two terracotta amphorae, 800 L each. Earthy, tannic, ancient.'},
 {id:'w_qvevri',n:'Buried qvevri',t:'cuve',w:1,h:1,cost:9000,up:15,lk:'w:qvevri',appeal:3,wn:{ves:['qvevri',1]},d:'A Georgian clay jar sunk in the floor, 1,200 L. Skin contact for months.'},
 {id:'w_gres',n:'Stoneware jar',t:'cuve',w:1,h:1,cost:7000,up:15,lk:'w:gres',wn:{ves:['gres',1]},d:'Burgundian grès, 600 L. No taste, a faint salinity, very little air.'},
 {id:'w_demi',n:'Demijohn rack',t:'cuve',w:1,h:1,cost:1500,up:5,lk:'w:demi',wn:{ves:['demijohn',20]},d:'Twenty glass demijohns, 54 L each: small, pure experiments.'},
 {id:'w_rack_used',n:'Used French barriques (4)',t:'wood',w:1,h:2,cost:3600,up:12,lk:'w:barrels:#7a4a24',wn:{ves:['barrique',4]},d:'Older barrels: oxygen and texture without the taste of wood.'},
 {id:'w_rack_new',n:'New French barriques (4)',t:'wood',w:1,h:2,cost:5200,up:14,lk:'w:barrels:#a8703c',wn:{ves:['newoak',4]},d:'Toast, vanilla, clove and structure. Use with care.'},
 {id:'w_rack_am',n:'American oak barrels (4)',t:'wood',w:1,h:2,cost:2800,up:12,lk:'w:barrels:#b88a50',wn:{ves:['american',4]},d:'Coconut, vanilla and dill. Rioja\'s old friend.'},
 {id:'w_rack_hu',n:'Hungarian oak barrels (4)',t:'wood',w:1,h:2,cost:3800,up:12,lk:'w:barrels:#8a5a30',wn:{ves:['hungarian',4]},d:'Zemplén oak: spice, roasted nuts, a firm frame.'},
 {id:'w_rack_ac',n:'Acacia barrels (4)',t:'wood',w:1,h:2,cost:4800,up:12,lk:'w:barrels:#c9b06a',wn:{ves:['acacia',4]},d:'Pale wood. Honey and white flowers for aromatic whites.'},
 {id:'w_rack_ch',n:'Chestnut barrels (4)',t:'wood',w:1,h:2,cost:3000,up:12,lk:'w:barrels:#6a3a20',wn:{ves:['chestnut',4]},d:'Porous old Italian wood: more air, more tannin, a hint of earth.'},
 {id:'w_rack_ce',n:'Cherry wood barrels (4)',t:'wood',w:1,h:2,cost:3600,up:12,lk:'w:barrels:#9a3a2a',wn:{ves:['cherry',4]},d:'Rare and fruity: cherry, almond, soft spice.'},
 {id:'w_punch',n:'Puncheons (2)',t:'wood',w:2,h:1,cost:4200,up:12,lk:'w:punch',wn:{ves:['puncheon',2]},d:'Two 500 L barrels. Slower oak, a gentler frame.'},
 {id:'w_muid',n:'Demi-muids (2)',t:'wood',w:2,h:1,cost:5200,up:14,lk:'w:muid',wn:{ves:['demimuid',2]},d:'Two 600 L casks: round texture, little wood taste.'},
 {id:'w_stock',n:'Stockinger cask',t:'wood',w:2,h:2,cost:19000,up:30,lk:'w:stock',appeal:3,wn:{ves:['stock',1]},d:'2,400 L of tight Austrian oak. Precision, almost no wood taste.'},
 {id:'w_foudre',n:'Large foudre',t:'wood',w:2,h:2,cost:28000,up:40,lk:'w:foudre',appeal:5,wn:{ves:['foudre',1]},d:'A great oval foudre, 5,000 L. Slow, gentle oxygen, no wood flavour.'},
 {id:'w_pupitre',n:'Pupitres',t:'sparkle',w:1,h:1,cost:2000,up:5,lk:'w:pupitre',appeal:2,wn:{eq:['riddle',0],cave:1500},d:'Wooden A-frames. A remueur turns each bottle by hand, a little every day.'},
 {id:'w_gyro',n:'Gyropalette',t:'sparkle',w:1,h:1,cost:30000,up:60,lk:'w:gyro',wn:{eq:['riddle',1]},d:'Riddles 504 bottles at once, in a week instead of six.'},
 {id:'w_volee',n:'Disgorging bench',t:'sparkle',w:1,h:1,cost:1500,up:5,lk:'w:volee',wn:{eq:['disgorge',0]},d:'À la volée: by hand, by ear, by feel. A little wine is lost.'},
 {id:'w_neck',n:'Frozen-neck disgorging line',t:'sparkle',w:2,h:1,cost:42000,up:90,lk:'w:neck',wn:{eq:['disgorge',1]},d:'The neck is frozen, the plug of yeast pops out clean.'},
 {id:'w_dosage',n:'Dosage station',t:'sparkle',w:1,h:1,cost:5000,up:10,lk:'w:dosage',wn:{dosage:1},d:'Weighs the liqueur d\'expédition to the gram. Sparkling wines finish more precisely.'},
 {id:'w_pressure',n:'Pressure tank',t:'sparkle',w:1,h:1,cost:18000,up:40,lk:'w:pressure',wn:{charmat:1},d:'A sealed autoclave for the tank method. Tank-method wines come out fresher and finer.'},
 {id:'w_lattes',n:'Bottles sur lattes',t:'sparkle',w:2,h:1,cost:6000,up:10,lk:'w:lattes',wn:{cave:6000},d:'Bottles stacked on thin wooden slats to rest on their lees. Room for 6,000 bottles.'},
 {id:'w_crayere',n:'Chalk crayère',t:'sparkle',w:3,h:2,cost:90000,up:60,lk:'w:crayere',appeal:8,wn:{cave:30000,vault:1},d:'A gallery cut in the chalk, 10°C all year: 30,000 bottles on their lees and the finest ageing.'},
 {id:'w_handfill',n:'Hand filler & corker',t:'bottle',w:1,h:1,cost:1500,up:5,lk:'w:handfill',wn:{eq:['bottling',0],bcap:2000},d:'A spout, a cork press and patience. 2,000 bottles a month.'},
 {id:'w_semi',n:'Semi-automatic filler',t:'bottle',w:1,h:1,cost:12000,up:30,lk:'w:semi',wn:{eq:['bottling',0],bcap:5000},d:'Six spouts and a foot pedal. 5,000 bottles a month.'},
 {id:'w_line',n:'Bottling line',t:'bottle',w:3,h:1,cost:36000,up:90,lk:'w:line',wn:{eq:['bottling',1],bcap:12000},d:'Fills, corks and capsules 2,000 bottles an hour.'},
 {id:'w_label',n:'Labelling machine',t:'bottle',w:1,h:1,cost:7000,up:15,lk:'w:label',wn:{labeller:1},d:'Labels go on straight, every time. Shops pay a little more for a perfect bottle.'},
 {id:'w_wax',n:'Wax-dipping station',t:'bottle',w:1,h:1,cost:3000,up:5,lk:'w:wax',wn:{wax:1},d:'A pot of coloured wax. Needed for wax seals on your bottles.'},
 {id:'w_bins',n:'Brick bottle bins',t:'cellar',w:1,h:1,cost:2500,up:5,lk:'w:bins',wn:{bins:1500},d:'Old brick casiers: room for 1,500 bottles held back.'},
 {id:'w_racks',n:'Steel cellar racking',t:'cellar',w:2,h:1,cost:4000,up:5,lk:'w:racks',wn:{bins:3000},d:'Racks to the ceiling: 3,000 bottles.'},
 {id:'w_climate',n:'Climate cabinet',t:'cellar',w:1,h:1,cost:6000,up:20,lk:'w:climate',wn:{bins:600,steady:1},d:'600 bottles at a perfect 12°C. Heatwaves never reach them.'},
 {id:'w_vault',n:'Brick barrel vault',t:'cellar',w:3,h:3,cost:70000,up:40,lk:'w:vault',appeal:9,wn:{bins:6000,vault:1},d:'A vaulted brick cellar for barrels: steady cold and damp, finer élevage, room for 6,000 bottles.'},
 {id:'w_oeno',n:'Oenothèque',t:'cellar',w:2,h:2,cost:30000,up:20,lk:'w:oeno',appeal:4,wn:{bins:4000,library:1},d:'The library cellar: every vintage kept. Library releases sell for 10% more.'},
 {id:'w_labbench',n:'Wine laboratory',t:'lab',w:2,h:1,cost:12000,up:40,lk:'w:lab',wn:{lab:2},d:'Microscope, analysis, sample bottles. Two more places on the lab bench and cleaner ferments.'},
 {id:'w_topper',n:'Topping-up station',t:'lab',w:1,h:1,cost:4000,up:15,lk:'w:topper',wn:{topper:1},d:'Tops up every barrel by itself: no air gets in, no cellar hand needed.'},
 {id:'w_glasswall',n:'Glass wall on the cuverie',t:'decor',w:2,h:1,cost:16000,up:10,lk:'w:glasswall',appeal:8,wn:{},d:'Visitors watch the tanks and barrels through a long glass wall.'},
 {id:'w_table',n:'Long oak tasting table',t:'decor',w:3,h:1,cost:9000,up:10,lk:'w:table',appeal:6,wn:{},d:'Twenty seats, candles, the vintages in a row.'}];
/* the visitor pieces stay, in French dress */
const DECW={cellardoor:['Cellar door shop','Sell bottles straight to visitors at the domaine.'],tastingbar:['Tasting bar','Polished oak and a view of the vines. Visitors stay and buy.'],palms:['Olive trees in pots','Green, shade, good photos.'],lounge:['Leather armchairs by the fire','Deep chairs, old rugs, slow afternoons.'],gallery:['Archive wall','Old labels, photos and tools of the trade.'],sculpture:['Vine-root sculpture','A two-hundred-year-old vine root, polished into art.']};
for(const [k,[n,d]] of Object.entries(DECW))if(MBY[k])Object.assign(MBY[k],{n,d,t:'decor',sp:'all'});
const KEEP=new Set(Object.keys(DECW));
for(let i=MACH.length-1;i>=0;i--)if(!KEEP.has(MACH[i].id))MACH.splice(i,1);
for(const M of WMACH){Object.assign(M,{sp:'all',cap:M.wn.cap||(M.wn.ves?VESSEL[M.wn.ves[0]].L*M.wn.ves[1]:M.wn.bcap||0),q:0,v:{}});MACH.push(M);MBY[M.id]=M}
Object.assign(TYPE_N,WTYPE_N);
FLOORS.splice(0,FLOORS.length,{w:8,h:9,n:'Old stone barn',cost:0},{w:10,h:11,n:'Village cuverie',cost:40000},{w:12,h:13,n:'Vaulted chai',cost:120000},{w:14,h:15,n:'Château cuverie',cost:340000},{w:16,h:16,n:'Grand chai',cost:620000},{w:18,h:18,n:'Cathedral cellar',cost:1100000});
/* ---------- drawings: every piece seen from above ---------- */
{const _ma=machArt;machArt=function(lk,W,H){if(!String(lk).startsWith('w:'))return _ma(lk,W,H);return wArt(lk.slice(2),W,H)}}
function wArt(lk,W,H){const cx=W/2,cy=H/2,m=Math.min(W,H);const [k,col]=lk.split(':');const S1='#d9c9a6',ST='#a9b2b4',DK='#140a0c',WD=col||'#7a4a24';
 const L=(d,c=S1,w=1.1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;const C=(x,y,r,f,s=S1,w=1.1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f||'none'}" stroke="${s}" stroke-width="${w}"/>`;const R=(x,y,w,h,f,s=S1,rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f||'none'}" stroke="${s}" stroke-width="1"/>`;
 let g=`<rect x="2" y="2" width="${W-4}" height="${H-4}" rx="6" fill="#241719" stroke="rgba(199,161,90,.35)" stroke-width="1"/>`;
 const barrel=(x,y,w,h,c)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="${h/2}" fill="${c}" stroke="#2a1608"/>${[.14,.3,.7,.86].map(t=>`<line x1="${(w*t).toFixed(1)}" x2="${(w*t).toFixed(1)}" y1="1" y2="${h-1}" stroke="#2a1608" stroke-width="1.6"/>`).join('')}<circle cx="${w/2}" cy="${h/2}" r="1.8" fill="#c7a15a"/></g>`;
 switch(k){
  case'sort':g+=R(6,cy-9,W-12,18,'#3a2a22')+Array.from({length:7},(_,i)=>C(14+i*((W-28)/6),cy,3.4,i%2?'#4a1c2c':'#6a8a4a','none')).join('')+L(`M6 ${cy+14}H${W-6}`,'#7f6b65',.8);break;
  case'vibe':g+=R(6,cy-10,W*.55,20,'#3a2a22')+Array.from({length:5},(_,i)=>L(`M${10+i*8} ${cy-8}l4 16`,'#7f6b65',.8)).join('')+C(W*.78,cy,12,'#4a4a4e',ST)+L(`M${W*.78-8} ${cy}h16M${W*.78} ${cy-8}v16`,ST,.8);break;
  case'optical':g+=R(6,cy-9,W-12,18,'#2a2a30',ST)+R(W/2-10,cy-14,20,28,'#111',ST,4)+C(W/2,cy,5,'#c7a15a','none')+Array.from({length:9},(_,i)=>C(16+i*((W-32)/8),cy,2.6,'#4a1c2c','none')).join('');break;
  case'coldroom':g+=R(6,6,W-12,H-12,'#1c2a32','#8ab0c4',4)+Array.from({length:6},(_,i)=>L(`M${cx} ${cy}l${(Math.cos(i*Math.PI/3)*m*.25).toFixed(1)} ${(Math.sin(i*Math.PI/3)*m*.25).toFixed(1)}`,'#bfe0ee',1.4)).join('')+C(cx,cy,3,'#bfe0ee','none');break;
  case'chiller':g+=R(8,8,W-16,H-16,'#2a3438',ST,4)+C(cx,cy,9,null,'#8ab0c4',1.2)+L(`M${cx-6} ${cy}h12M${cx} ${cy-6}v12`,'#8ab0c4');break;
  case'basket':g+=C(cx,cy,m*.36,WD,'#2a1608',1.4)+Array.from({length:12},(_,i)=>L(`M${(cx+Math.cos(i*Math.PI/6)*m*.2).toFixed(1)} ${(cy+Math.sin(i*Math.PI/6)*m*.2).toFixed(1)}L${(cx+Math.cos(i*Math.PI/6)*m*.36).toFixed(1)} ${(cy+Math.sin(i*Math.PI/6)*m*.36).toFixed(1)}`,'#2a1608',1.2)).join('')+C(cx,cy,m*.13,'#4a4a4e',ST)+L(`M${cx-m*.16} ${cy}h${m*.32}`,ST,2);break;
  case'hydro':g+=C(cx,cy,m*.36,WD,'#2a1608',1.4)+C(cx,cy,m*.2,'#3a3a40',ST)+C(cx,cy,m*.08,'#c7a15a','none')+L(`M${cx+m*.36} ${cy}h${m*.1}`,ST,2);break;
  case'beam':g+=R(6,cy-5,W-12,10,'#5a3418','#2a1608',2)+C(16,cy,10,'#7a7a74','#3a3a36')+C(W-22,cy,12,WD,'#2a1608')+L(`M${W-22} ${cy-8}v16`,'#2a1608',1.6);break;
  case'pneu':g+=R(6,cy-12,W-12,24,'#3a3c40',ST,12)+L(`M14 ${cy}H${W-14}`,ST,.6)+Array.from({length:6},(_,i)=>C(18+i*((W-36)/5),cy,2,'#c7a15a','none')).join('');break;
  case'coquard':g+=R(10,10,W-20,H-20,WD,'#2a1608',4)+Array.from({length:7},(_,i)=>L(`M${14+i*((W-28)/6)} 12V${H-12}`,'#2a1608',1.2)).join('')+R(cx-m*.3,cy-6,m*.6,12,'#4a4a4e',ST,2)+C(cx,cy,4,'#c7a15a','none');break;
  case'steel':g+=C(cx,cy,m*.38,'#5a6266',ST,1.4)+C(cx,cy,m*.26,null,ST,.7)+C(cx,cy,m*.12,'#8a9296',ST)+L(`M${cx+m*.38} ${cy}h5`,ST,1.4);break;
  case'steelbig':g+=C(cx,cy,m*.42,'#5a6266',ST,1.6)+C(cx,cy,m*.32,null,ST,.6)+C(cx,cy,m*.2,null,ST,.6)+C(cx,cy,m*.1,'#8a9296',ST)+L(`M${cx-m*.42} ${cy}h${m*.84}`,ST,.4)+L(`M${cx+m*.42} ${cy}h6`,ST,1.6);break;
  case'egg':g+=`<ellipse cx="${cx}" cy="${cy}" rx="${m*.3}" ry="${m*.38}" fill="#8e8a80" stroke="#cfc8b8"/><ellipse cx="${cx-3}" cy="${cy-5}" rx="${m*.1}" ry="${m*.14}" fill="#b4ae9e"/>`;break;
  case'cvat':g+=R(8,8,W-16,H-16,'#8e8a80','#cfc8b8',3)+R(cx-8,cy-6,16,12,'#6e6a62','#cfc8b8',2)+L(`M8 ${cy}H${cx-8}M${cx+8} ${cy}H${W-8}`,'#cfc8b8',.5);break;
  case'tronc':g+=C(cx,cy,m*.4,WD,'#2a1608',1.4)+C(cx,cy,m*.33,'#3a0f1a','#2a1608')+Array.from({length:3},(_,i)=>C(cx,cy,m*(.36+i*.015),null,'#c7a15a',.5)).join('')+`<circle cx="${cx-6}" cy="${cy-4}" r="5" fill="#5a1a2a"/><circle cx="${cx+7}" cy="${cy+5}" r="4" fill="#5a1a2a"/>`;break;
  case'amph':g+=C(cx-7,cy-6,m*.2,'#b0674a','#6a3a24')+C(cx+7,cy+6,m*.2,'#b0674a','#6a3a24')+C(cx-7,cy-6,m*.07,'#3a1a10','none')+C(cx+7,cy+6,m*.07,'#3a1a10','none');break;
  case'qvevri':g+=C(cx,cy,m*.34,'#5a4a3a','#3a2a20',1.4)+C(cx,cy,m*.22,'#b0674a','#6a3a24')+C(cx,cy,m*.1,'#3a1a10','none');break;
  case'gres':g+=C(cx,cy,m*.32,'#a89880','#6a5a48',1.2)+C(cx,cy,m*.12,'#4a3a2e','none')+L(`M${cx-m*.32} ${cy}h${m*.64}`,'#6a5a48',.6);break;
  case'demi':g+=Array.from({length:9},(_,i)=>C(10+(i%3)*10,10+Math.floor(i/3)*10,4,'rgba(170,210,190,.35)','#b7d0c4',.8)).join('');break;
  case'barrels':for(let i=0;i<4;i++)g+=barrel(6,8+i*((H-16)/4),W-12,(H-16)/4-4,WD);break;
  case'punch':for(let i=0;i<2;i++)g+=barrel(6+i*(W/2),cy-12,W/2-12,24,'#8a5a30');break;
  case'muid':for(let i=0;i<2;i++)g+=barrel(6+i*(W/2),cy-14,W/2-12,28,'#9a6a3a');break;
  case'stock':g+=`<ellipse cx="${cx}" cy="${cy}" rx="${m*.42}" ry="${m*.3}" fill="#a8703c" stroke="#2a1608" stroke-width="1.4"/>`+[.25,.75].map(t=>L(`M${(cx-m*.42+m*.84*t).toFixed(1)} ${cy-m*.28}v${m*.56}`,'#2a1608',2)).join('')+C(cx,cy,3,'#c7a15a','none');break;
  case'foudre':g+=`<ellipse cx="${cx}" cy="${cy}" rx="${m*.44}" ry="${m*.36}" fill="#7a4a24" stroke="#2a1608" stroke-width="1.6"/><ellipse cx="${cx}" cy="${cy}" rx="${m*.3}" ry="${m*.24}" fill="none" stroke="#c7a15a" stroke-width=".8"/>`+R(cx-6,cy-8,12,16,'#4a2a14','#c7a15a',2);break;
  case'pupitre':g+=R(6,8,W-12,H-16,'#6a4a2a','#2a1608',2)+Array.from({length:12},(_,i)=>C(12+(i%4)*((W-24)/3),14+Math.floor(i/4)*((H-28)/2),2.6,'#1d3a26','none')).join('');break;
  case'gyro':g+=R(7,7,W-14,H-14,'#3a3c40',ST,3)+Array.from({length:16},(_,i)=>C(12+(i%4)*((W-24)/3),12+Math.floor(i/4)*((H-24)/3),2.4,'#1d3a26','none')).join('')+L(`M${cx-10} ${cy+14}a10 10 0 0 0 20 0`,'#c7a15a',1.2);break;
  case'volee':g+=R(8,cy-7,W-16,14,'#5a3418','#2a1608',2)+`<path d="M${cx-4} ${cy-12}h8l2 6h-12z" fill="#1d3a26"/>`+C(cx,cy+12,3,'#e6e0cf','none');break;
  case'neck':g+=R(6,cy-8,W-12,16,'#3a3c40',ST,3)+Array.from({length:8},(_,i)=>C(12+i*((W-24)/7),cy,2.8,'#1d3a26','#8ab0c4',.6)).join('')+R(W/3-6,cy-12,12,24,'rgba(140,190,220,.25)','#8ab0c4',2);break;
  case'dosage':g+=R(9,9,W-18,H-18,'#3a2a22')+C(cx,cy-3,7,'rgba(230,210,140,.5)','#c7a15a')+L(`M${cx-9} ${cy+9}h18`,'#c7a15a',1.4);break;
  case'pressure':g+=C(cx,cy,m*.36,'#6a7276',ST,1.4)+C(cx,cy,m*.08,'#c7a15a','none')+L(`M${cx} ${cy-m*.36}v-4M${cx-3} ${cy-m*.36-4}h6`,ST,1.4)+C(cx+m*.2,cy-m*.2,3,'#e2765a','none');break;
  case'lattes':g+=Array.from({length:4},(_,j)=>Array.from({length:Math.floor((W-12)/7)},(_,i)=>C(9+i*7,10+j*((H-20)/3),2.6,'#1d3a26','none')).join('')+L(`M6 ${12.5+j*((H-20)/3)}H${W-6}`,'#7a5a3a',.8)).join('');break;
  case'crayere':g+=`<path d="M6 ${H-6}V${H*.4}Q${cx} 4 ${W-6} ${H*.4}V${H-6}Z" fill="#e6e0cf" stroke="#b8ae96" stroke-width="1.2"/><path d="M${W*.2} ${H-6}V${H*.5}Q${cx} ${H*.18} ${W*.8} ${H*.5}V${H-6}" fill="#2a2420"/>`+Array.from({length:10},(_,i)=>C(W*.25+i*(W*.5/9),H*.72,2.4,'#1d3a26','none')).join('');break;
  case'handfill':g+=R(10,10,W-20,H-20,'#4a3a2a')+C(cx,cy-4,4,'#1d3a26','none')+L(`M${cx} ${cy-14}v6`,ST,1.6)+C(cx,cy+8,2,'#c7a15a','none');break;
  case'semi':g+=R(7,9,W-14,H-18,'#3a3c40',ST,3)+Array.from({length:6},(_,i)=>C(12+i*((W-24)/5),cy,2.6,'#1d3a26','none')).join('');break;
  case'line':g+=R(6,cy-8,W-12,16,'#3a3c40',ST,3)+Array.from({length:14},(_,i)=>C(12+i*((W-24)/13),cy,2.4,'#1d3a26','none')).join('')+[.3,.55,.8].map(t=>R(W*t-6,cy-13,12,26,'none','#c7a15a',2)).join('');break;
  case'label':g+=R(9,9,W-18,H-18,'#3a3c40',ST,3)+C(cx,cy,8,'#1d3a26','none')+R(cx-6,cy-3,12,6,'#e6e0cf','none',1);break;
  case'wax':g+=C(cx,cy,m*.3,'#2a1a14','#7a2433',1.4)+C(cx,cy,m*.22,'#7a2433','none')+C(cx-3,cy-3,2,'#e2765a','none');break;
  case'bins':g+=R(6,6,W-12,H-12,'#7a3a24','#4a1e12',2)+Array.from({length:4},(_,i)=>R(9+(i%2)*((W-18)/2),9+Math.floor(i/2)*((H-18)/2),(W-18)/2-2,(H-18)/2-2,'#3a1a12','#8a4a2e',1)).join('');break;
  case'racks':g+=R(6,8,W-12,H-16,'#2a2a2e',ST,2)+Array.from({length:3},(_,j)=>Array.from({length:Math.floor((W-14)/7)},(_,i)=>C(10+i*7,14+j*((H-28)/2),2.6,'#0e1a10','#2a3a24',.6)).join('')).join('');break;
  case'climate':g+=R(8,6,W-16,H-12,'#1c2a32','#8ab0c4',3)+Array.from({length:6},(_,i)=>C(14+(i%3)*6,14+Math.floor(i/3)*10,2.2,'#0e1a10','none')).join('')+`<text x="${W-12}" y="${H-10}" font-family="DM Mono" font-size="6" fill="#8ab0c4" text-anchor="end">12°</text>`;break;
  case'vault':g+=R(6,6,W-12,H-12,'#5a2a1a','#8a4a2e',4)+Array.from({length:4},(_,i)=>L(`M6 ${14+i*((H-28)/3)}Q${cx} ${4+i*((H-28)/3)} ${W-6} ${14+i*((H-28)/3)}`,'#c06a44',1.2)).join('')+Array.from({length:6},(_,i)=>barrel(14+(i%3)*((W-28)/3),H*.3+Math.floor(i/3)*(H*.3),(W-28)/3-6,H*.18,'#7a4a24')).join('');break;
  case'oeno':g+=R(6,6,W-12,H-12,'#3a1a14','#8a4a2e',3)+Array.from({length:4},(_,j)=>Array.from({length:Math.floor((W-16)/6)},(_,i)=>C(10+i*6,14+j*((H-28)/3),2.2,'#0e1a10','#3a2a20',.5)).join('')).join('');break;
  case'lab':g+=R(6,cy-10,W-12,20,'#e6e0cf','#b8ae96',3)+C(18,cy,5,'none','#4a6a8a',1.2)+`<path d="M${cx} ${cy-7}l-5 12h10z" fill="rgba(122,36,51,.6)" stroke="#4a6a8a"/>`+R(W-26,cy-6,14,12,'#222','#4a6a8a',2);break;
  case'topper':g+=C(cx,cy,m*.26,'#3a3c40',ST,1.2)+L(`M${cx} ${cy-m*.26}v-6h${m*.2}`,ST,1.4)+C(cx,cy,3,'#7a2433','none');break;
  case'glasswall':g+=R(6,cy-4,W-12,8,'rgba(170,210,230,.25)','#bfe0ee',1)+Array.from({length:5},(_,i)=>L(`M${6+i*((W-12)/4)} ${cy-4}v8`,'#bfe0ee',.8)).join('');break;
  case'table':g+=R(8,cy-8,W-16,16,'#6a4424','#2a1608',2)+Array.from({length:8},(_,i)=>C(16+i*((W-32)/7),cy-13,3,'#3a2a22','none')+C(16+i*((W-32)/7),cy+13,3,'#3a2a22','none')).join('')+C(cx,cy,2,'#ffd28a','none');break;
  default:g+=C(cx,cy,m*.3,'#3a2a22')}
 return g}
/* ---------- what stands on the floor is what the winery has ---------- */
const WMB=id=>MBY[id]&&MBY[id].wn;
const fItems=f=>S.floor.items.filter(i=>{const w=WMB(i.m);return w&&f(w,i)});
const iCap=(it,v)=>Math.round(v*(1+(it.lv||0)*.1)*((it.wear||0)>60?.85:1));
function chaiSync(){if(!S||!S.wine||!S.vd||!S.vd.floor3)return;if(S.floor.vesBase)S.vd.vesBase=S.floor.vesBase;const W=S.wine;
 for(const k of ['press','sort','cold','bottling','riddle','disgorge']){const L=fItems(w=>w.eq&&w.eq[0]===k).map(i=>WMB(i.m).eq[1]);W.eq[k]=L.length?Math.max(...L):0}
 const base=S.vd.vesBase||{};for(const k in VESSEL){W.ves[k]=(base[k]||0)+fItems(w=>w.ves&&w.ves[0]===k).reduce((a,i)=>a+WMB(i.m).ves[1],0)}
 W.cave=(S.vd.caveBase||0)+fItems(w=>w.cave).reduce((a,i)=>a+WMB(i.m).cave,0);
 const any=k=>fItems(w=>w[k]).length>0;Object.assign(S.vd,{bins:fItems(w=>w.bins).reduce((a,i)=>a+WMB(i.m).bins,0),vault:any('vault'),chill:any('chill'),dosageSt:any('dosage'),charmatT:any('charmat'),labeller:any('labeller'),waxSt:any('wax'),libCellar:any('library'),labX:fItems(w=>w.lab).reduce((a,i)=>a+WMB(i.m).lab,0),steady:any('steady'),destem:any('destem')});if(any('topper'))S.vd.hand=1}
function floorPressCap(){chaiEnsure();if(!S.vd||!S.vd.floor3)return 3000;return fItems(w=>w.eq&&w.eq[0]==='press').reduce((a,i)=>a+iCap(i,WMB(i.m).cap),0)}
function floorBottCap(){chaiEnsure();if(!S.vd||!S.vd.floor3)return 2000;return fItems(w=>w.bcap).reduce((a,i)=>a+iCap(i,WMB(i.m).bcap),0)}
for(const L of WEQ.press.lv)Object.defineProperty(L,'cap',{get(){return S&&S.vd?floorPressCap():3000},configurable:true});
for(const L of WEQ.bottling.lv)Object.defineProperty(L,'cap',{get(){return S&&S.vd?floorBottCap():2000},configurable:true});
/* moving in: old saves and new games get a real floor that matches what the winery had */
function chaiEnsure(){if(!S||!S.vd||!S.wine||S._chaiBusy||document.getElementById('creator'))return;if(S.floor.v3){if(!S.vd.floor3){S.vd.floor3=1;S.vd.vesBase=S.floor.vesBase||{};S.vd.caveBase=S.floor.caveBase||0;chaiSync()}return}S._chaiBusy=1;try{chaiMigrate()}finally{delete S._chaiBusy}}
function chaiMigrate(){const W=S.wine,F=S.floor;let refund=0;F.items=F.items.filter(it=>{const ok=MBY[it.m]&&(KEEP.has(it.m)||WMB(it.m));if(!ok&&MBY[it.m])refund+=Math.round((MBY[it.m].cost||0)*.4);return ok});if(refund)S.money+=refund;
 const want=[];const add=(id,n=1)=>{for(let i=0;i<n;i++)want.push(id)};
 add(['w_basket','w_pneu','w_coquard'][W.eq.press]||'w_basket');if(W.eq.sort)add(W.eq.sort>=2?'w_optical':'w_sorttable');if(W.eq.cold)add('w_cold');add(W.eq.bottling?'w_line':'w_handfill');
 if(W.lic&&W.lic.sparkling){add(W.eq.riddle?'w_gyro':'w_pupitre');add(W.eq.disgorge?'w_neck':'w_volee')}
 const v=W.ves;const big=Math.floor((v.steel||0)/4);add('w_steelbig',big);add('w_steel',Math.max(0,(v.steel||0)-big*4));add('w_egg',v.concrete||0);add('w_amph',Math.ceil((v.amphora||0)/2));
 if(S.month<=2&&!(v.barrique>=8))v.barrique=8;const racks={barrique:'w_rack_used',newoak:'w_rack_new',american:'w_rack_am',acacia:'w_rack_ac'};for(const [k,id] of Object.entries(racks))add(id,Math.ceil((v[k]||0)/4));add('w_foudre',v.foudre||0);
 const base={};for(const id of want){let spot=findSpot(id);while(!spot&&S.floor.lv<FLOORS.length-1){S.floor.lv++;S.floor.w=FLOORS[S.floor.lv].w;S.floor.h=FLOORS[S.floor.lv].h;spot=findSpot(id)}
  if(spot)F.items.push({id:uid('i'),m:id,x:spot.x,y:spot.y,rot:spot.rot,lv:0,wear:0,sp:null});else{const w=WMB(id);if(w.ves)base[w.ves[0]]=(base[w.ves[0]]||0)+w.ves[1]}}
 /* what the old vessels held beyond the racks stays as it was */
 const placed={};for(const it of F.items){const w=WMB(it.m);if(w&&w.ves)placed[w.ves[0]]=(placed[w.ves[0]]||0)+w.ves[1]}for(const k in VESSEL){const d=(v[k]||0)-(placed[k]||0)-(base[k]||0);if(d>0)base[k]=(base[k]||0)+d}
 S.vd.vesBase=base;S.vd.caveBase=W.cave||0;S.floor.v3=1;S.floor.vesBase=base;S.floor.caveBase=S.vd.caveBase;if(W.lic&&W.lic.sparkling&&!S.vd.caveBase&&!F.items.some(i=>i.m==='w_pupitre'))S.vd.caveBase=0;S.vd.floor3=1;chaiSync()}
{const _tb=topbar;topbar=function(){try{chaiEnsure()}catch(e){console.warn(e)}_tb()}}
{const _bm=buyMachine;buyMachine=function(mid){const r=_bm(mid);if(r.ok)chaiSync();return r}}
{const _si=sellItem;sellItem=function(id){const it=S.floor.items.find(i=>i.id===id);const w=it&&WMB(it.m);if(w&&w.ves){const k=w.ves[0];const after=vesCap(k)-VESSEL[k].L*w.ves[1];const need=vesUsed(k)+S.wine.lots.filter(l=>l.stage==='ferment'&&l.cuv.vessel===k&&l.cuv.months>0).reduce((a,l)=>a+l.L,0);if(after<need)return{ok:false,why:`There is wine in it, or on its way to it: ${fmtN(need)} L for ${VESSEL[k].n.toLowerCase()}`}}if(w&&w.cave&&caveCap()-w.cave<caveUsed())return{ok:false,why:'Bottles are resting on their lees there'};
 if(w&&w.eq&&w.eq[0]==='press'&&fItems(x=>x.eq&&x.eq[0]==='press').length<=1)return{ok:false,why:'It is your only press. Buy another first.'};const r=_si(id);if(r.ok)chaiSync();return r}}
{const _ui=upgradeItem;upgradeItem=function(id){const r=_ui(id);if(r.ok)chaiSync();return r}}
{const _sa=startApp;startApp=function(){_sa();try{chaiSync()}catch(e){}}}
/* buying from the old Winery list now means placing a piece on the floor */
ACT.weq=d=>{CAT={press:'press',sort:'reception',cold:'reception',bottling:'bottle',riddle:'sparkle',disgorge:'sparkle'}[d.v]||'press';ACT.catalog()};
ACT.wves=d=>{CAT=['steel','concrete','amphora','cuvebeton','tronc','qvevri','gres','demijohn'].includes(d.v)?'cuve':'wood';ACT.catalog()};
/* the catalogue */
ACT.catalog=()=>{if(!WTYPES.includes(CAT))CAT='press';chaiEnsure();openSheet('<div class="kick">For the chai</div><div class="h2">Equipment</div>',`<div class="tabs vcat" style="margin-bottom:12px">${WTYPES.map(k=>`<button class="${CAT===k?'on':''}" data-act="cat" data-v="${k}">${WTYPE_N[k]}</button>`).join('')}</div>
 <div class="list">${MACH.filter(M=>M.t===CAT).map(M=>{const lk=M.req&&tierOf(S.prestige)<M.req;const have=S.floor.items.filter(i=>i.m===M.id).length;return`<div class="item" style="align-items:flex-start"><div class="thumb" style="width:72px;height:72px">${memo('mt'+M.id,()=>`<svg viewBox="0 0 ${M.w*TILE} ${M.h*TILE}">${machArt(M.lk,M.w*TILE,M.h*TILE)}</svg>`)}</div><div class="m"><b>${M.n}${have?` <span class="tag">${have} on the floor</span>`:''}</b><span style="white-space:normal">${M.d}</span><span>${M.w}×${M.h} tiles${wnTxt(M)}${M.appeal?' · visitors +'+M.appeal:''}</span></div><button class="btn xs ${S.money>=M.cost&&!lk?'brass':'ghost'}" data-act="buym" data-v="${M.id}" ${lk?'disabled':''}>${lk?TIERS[M.req][1]:fmt$(M.cost)}</button></div>`}).join('')}</div>`,null,ACT.catalog)};
function wnTxt(M){const w=M.wn||{};const o=[];if(w.cap)o.push(fmtN(w.cap)+' kg a month');if(w.ves)o.push(`${w.ves[1]>1?w.ves[1]+' × ':''}${fmtN(VESSEL[w.ves[0]].L)} L`);if(w.bcap)o.push(fmtN(w.bcap)+' bottles a month');if(w.cave)o.push(fmtN(w.cave)+' bottles on lees');if(w.bins)o.push(fmtN(w.bins)+' bottles held');if(w.eq&&!w.cap&&!w.bcap)o.push(WEQ[w.eq[0]].lv[w.eq[1]].n.toLowerCase());return o.length?' · '+o.join(' · '):''}
/* a piece's own sheet */
machSheet=function(id){const it=S.floor.items.find(i=>i.id===id);if(!it){closeSheet();return}const M=MBY[it.m];const f=fp(it);FSEL=id;const w=M.wn||{};
 let rows='';if(w.cap)rows+=`<div class="kv"><span>Press capacity</span><b>${fmtN(iCap(it,w.cap))} kg a month</b></div>`;if(w.bcap)rows+=`<div class="kv"><span>Bottling</span><b>${fmtN(iCap(it,w.bcap))} bottles a month</b></div>`;
 if(w.ves){const k=w.ves[0];rows+=`<div class="kv"><span>Holds</span><b>${w.ves[1]>1?w.ves[1]+' × ':''}${fmtN(VESSEL[k].L)} L</b></div><div class="kv"><span>All your ${VESSEL[k].n.toLowerCase()}</span><b>${fmtN(vesUsed(k))} / ${fmtN(vesCap(k))} L in use</b></div><div class="kv"><span>Character</span><span style="text-align:right">${esc(VESSEL[k].d)}</span></div>`}
 if(w.cave)rows+=`<div class="kv"><span>Bottles on their lees</span><b>${fmtN(w.cave)}</b></div>`;if(w.bins)rows+=`<div class="kv"><span>Bottles held back</span><b>${fmtN(w.bins)}</b></div>`;if(M.appeal)rows+=`<div class="kv"><span>Visitor appeal</span><b>+${M.appeal}</b></div>`;
 rows+=`<div class="kv"><span>Upkeep</span><b>${fmt$(M.up||0)} a month</b></div><div class="kv"><span>Wear</span><b>${Math.round(it.wear||0)}%</b></div>`;
 openSheet(`<div class="kick">${WTYPE_N[M.t]||'Visitors'}</div><div class="h2">${M.n}</div>`,`<div style="width:${Math.min(280,f.w*96)}px;margin:4px auto 14px"><svg viewBox="0 0 ${f.w*TILE} ${f.h*TILE}">${machArt(M.lk,f.w*TILE,f.h*TILE)}</svg></div><p class="mut">${M.d}</p><div class="card flat">${rows}</div>
 <div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap">${(it.lv||0)<2&&M.t!=='decor'?`<button class="btn sm brass" data-act="mup" data-v="${id}">Tune up · ${fmt$(upgradeCost(it))}</button>`:''}${(it.wear||0)>10?`<button class="btn sm ghost" data-act="mserv" data-v="${id}">Service · ${fmt$(serviceCost(it))}</button>`:''}<button class="btn sm ghost" data-act="mrot" data-v="${id}">Turn</button><span class="sp"></span><button class="btn sm ghost" data-act="msell" data-v="${id}">Sell</button></div>`)};
/* the floor itself: limestone flags instead of the old green */
{const _fs=floorSVG;floorSVG=function(){let s=_fs();return s.replace('fill="#0f2220"','fill="#2a1d1a"').replace('stroke="rgba(201,163,95,.09)"','stroke="rgba(230,214,180,.07)"').replace(/fill="#93bfae" opacity="\.35"/g,'fill="#e6cd8e" opacity=".45"').replace('</svg>',chaiFlow()+'</svg>')}}
function chaiFlow(){const order=[['press'],['cuve'],['wood'],['sparkle'],['bottle']];const grp=order.map(ts=>S.floor.items.filter(i=>MBY[i.m]&&ts.includes(MBY[i.m].t)));let g='';
 for(let i=0;i<grp.length-1;i++){const A=grp[i];let j=i+1;while(j<grp.length&&!grp[j].length)j++;if(!A.length||j>=grp.length)continue;let best=null;for(const a of A)for(const b of grp[j]){const ca=center(a),cb=center(b);const d=Math.abs(ca[0]-cb[0])+Math.abs(ca[1]-cb[1]);if(!best||d<best.d)best={d,ca,cb}}
  if(best)g+=`<path d="M${best.ca[0]*TILE} ${best.ca[1]*TILE}L${best.cb[0]*TILE} ${best.ca[1]*TILE}L${best.cb[0]*TILE} ${best.cb[1]*TILE}" fill="none" stroke="${best.d>6?'#e2765a':'#b3263e'}" stroke-width="2" stroke-dasharray="${best.d>6?'6 4':'1 5'}" stroke-linecap="round" opacity=".7" pointer-events="none"/>`}return g}
function chaiStats(){const W=S.wine;const vs=Object.keys(VESSEL).filter(k=>vesCap(k)>0&&k!=='steel');
 return`<div class="vcstats"><div><span>Press</span><b>${fmtN(pressCap())}</b><i>kg a month · ${fmtN(W.used.press||0)} used</i></div><div><span>Fermentation</span><b>${fmtN(vesFree('steel'))}</b><i>of ${fmtN(vesCap('steel'))} L steel free</i></div><div><span>Ageing</span><b>${fmtN(vs.reduce((a,k)=>a+vesFree(k),0))}</b><i>of ${fmtN(vs.reduce((a,k)=>a+vesCap(k),0))} L free</i></div><div><span>Bottling</span><b>${fmtN(bottCap())}</b><i>bottles a month</i></div><div><span>On the lees</span><b>${fmtN(caveCap())}</b><i>bottles · ${fmtN(caveUsed())} used</i></div><div><span>Held back</span><b>${fmtN(heldRoom())}</b><i>bottles of room</i></div></div>
 ${vs.length?`<div class="vcves">${vs.map(k=>`<div><b>${VESSEL[k].n}</b><i><u style="width:${Math.round(vesUsed(k)/Math.max(1,vesCap(k))*100)}%"></u></i><span>${fmtN(vesUsed(k))} / ${fmtN(vesCap(k))} L</span></div>`).join('')}</div>`:''}`}
function heldRoom(){const base=(typeof CELLARS!=='undefined'&&CELLARS[S.vd.cellar||'cave'])?CELLARS[S.vd.cellar||'cave'].cap:3000;return base+(S.vd.bins||0)}
tabs.floor=['plan','chai','visitors'].includes(tabs.floor)?tabs.floor:'plan';
SCREENS.floor=()=>{chaiEnsure();_LC={};const F=S.floor,FL=FLOORS[F.lv]||FLOORS[0],nx=FLOORS[F.lv+1];const t=['plan','chai','visitors'].includes(tabs.floor)?tabs.floor:'plan';
 const head=`<div class="kick">Le chai</div><div class="h1">${t==='plan'?FL.n+'.':t==='chai'?'What is in the barrels.':'Visitors.'}</div><div class="tabs">${[['plan','The floor'],['chai','The cellar today'],['visitors','Visitors']].map(([k,n])=>`<button class="${t===k?'on':''}" data-act="tab" data-k="floor" data-v="${k}">${n}</button>`).join('')}</div>`;
 if(t==='chai')return head+`<div class="stag">${chaiHTML()}</div>`;if(t==='visitors')return head+`<div class="stag">${visitorsHTML()}</div>`;
 return head+`<div class="stag"><p class="mut small nogroup" style="margin:0 0 12px">${F.w} × ${F.h} tiles · ${F.items.length} pieces · visitor appeal ${decorAppeal()}. Everything the winery can do stands on this floor: buy a piece and place it, and the cellar can use it the same day.</p>
 <div class="card flat nogroup vcsum">${chaiStats()}</div>
 <div class="row nogroup" style="margin:14px 0 12px;gap:8px;flex-wrap:wrap"><button class="btn sm brass" data-act="catalog">${IC.plus} Add equipment</button><button class="btn sm ghost" data-act="autoarr">Tidy up</button><span class="sp"></span>${nx?`<button class="btn sm ghost" data-act="expand">Move to the ${nx.n.toLowerCase()} · ${fmt$(nx.cost)}</button>`:''}</div>
 <div id="fltool" class="card nogroup" style="margin-bottom:10px;padding:10px 12px;min-height:96px;display:flex;flex-direction:column;justify-content:center;border-color:${FSEL?'var(--brass)':'var(--line)'}">${floorTool()}</div>
 <div class="floorwrap nogroup" id="floorwrap">${floorSVG()}</div>
 <p class="mut small nogroup" style="margin:8px 2px 0">The red line follows the wine: press, tank, barrel, bottle. <span style="color:var(--coral)">Dashed</span> means a long walk with every lot. Click a piece to pick it up, click the floor to put it down, double-click for its details.</p></div>`};
{const _aa=autoArrange;autoArrange=function(){const ord=['reception','press','cuve','wood','sparkle','bottle','cellar','lab','decor'];S.floor.items.sort((a,b)=>ord.indexOf((MBY[a.m]||{}).t)-ord.indexOf((MBY[b.m]||{}).t));return _aa()}}
ACT.autoarr=()=>{if(autoArrange()){FSEL=null;blip('ok');toast('Tidied: everything in the order the wine travels','good');save();refresh()}else toast('Not enough room to tidy. Move to a bigger chai or sell something.','bad')};
/* the old Winery equipment list now shows the floor */
wWorksHTML=function(){chaiEnsure();return`<div class="card flat nogroup vcsum">${chaiStats()}</div><div class="row nogroup" style="gap:8px;margin:12px 0"><button class="btn brass" data-act="vgofloor">Open the chai floor</button><button class="btn ghost" data-act="catalog">Buy equipment</button></div><p class="small mut nogroup">Presses, tanks, barrels, riddling racks and bottling lines are pieces you buy and place on the floor of the chai.</p>`};
ACT.vgofloor=()=>{closeSheet();tabs.floor='plan';go('floor')};
/* seals and effects that read the floor */
{const _bw=bottleWine;bottleWine=function(id,o){const l=S.wine.lots.find(x=>x.id===id);const r=_bw(id,o);try{if(r.ok&&S.vd){const P=r.P||S.products.find(p=>p.id===(o&&o.pid));if(P&&P.f){P.f.vault=!!S.vd.vault||['vault','galleries','grand'].includes(S.vd.cellar);const plots=S.wine.plots.filter(p=>l&&l.cuv&&l.cuv.blend.some(b=>(p.mix||[{v:p.v}]).some(m=>m.v===b.v)));P.f.old=!!P.f.estate&&plots.length>0&&plots.every(p=>p.age>=420);P.f.hand=S.floor.items.filter(i=>MBY[i.m]&&MBY[i.m].t==='bottle'&&(WMB(i.m)||{}).bcap).every(i=>i.m==='w_handfill')}}}catch(e){}return r}}
{const _wj=wineJudge;wineJudge=function(c,p,cap){const J=_wj(c,p,cap);if(!S||!S.vd||!c)return J;let b=0;if(S.vd.chill&&['white','rose','sparkling'].includes(c.style))b+=.6;if(S.vd.destem&&c.style==='red')b+=.4;if(S.vd.vault&&c.months>=10)b+=.6;if(c.style==='sparkling'){if(S.vd.dosageSt)b+=.5;if(S.vd.charmatT&&c.sp&&c.sp.method==='charmat')b+=1}if(S.vd.labX)b+=.3;if(b&&J.pts<99)J.pts=Math.min(99,Math.round(J.pts+b));return J}}

{const _ft=floorTool;floorTool=function(){return _ft().replace('Tap a machine to pick it up.','Click a piece to pick it up.').replace('Then tap anywhere on the floor to put it there, drag it with your finger, or use the arrows. ⟳ turns it.','Then click the floor to put it down, drag it, or use the arrows. ⟳ turns it.')}}
