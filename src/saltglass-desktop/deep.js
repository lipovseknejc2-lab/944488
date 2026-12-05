/* ===================================================================
   SALTGLASS DESKTOP · DEEP
   Layered flavour that lives and changes with time, vintage weather,
   character (classic to wild), faults, wine definitions and colour.
   =================================================================== */
/* --- sound: no background noise on the desktop, only the short tones --- */
ambient=function(){};
/* --- new grapes and a new region, for the red-and-white cuvée of Dolenjska --- */
VAR.zametovka={n:'Žametovka',c:'r',v:{fruit:2.6,citrus:1.2,herbal:.4},acid:8,tan:2.2,body:3,ripe:4.5,thiol:0,terp:.1,skin:.4,kg:1.2,aro:['redcurrant','sour cherry','raspberry'],d:'Old Slovenian red. Light, tangy and juicy: the backbone of Cviček.'};
VAR.kraljevina={n:'Kraljevina',c:'w',v:{fruit:1.8,citrus:1.6,floral:.6},acid:7,tan:0,body:3.5,ripe:5,thiol:.1,terp:.2,skin:.3,kg:1.3,aro:['green apple','meadow flowers','almond'],d:'A local white of Dolenjska. Fresh, gentle, made for blending.'};
VKEYS.push('zametovka','kraljevina');
REG.dolenjska={n:'Dolenjska',c:'Slovenia',hemi:'N',q:.97,pm:.8,vars:['zametovka','kraljevina','welsch','blaufrank'],mods:{citrus:.4,fruit:.2},acid:1,d:'Lower Carniola. Home of Cviček: red and white grapes together in one light, tangy cuvée.'};
RKEYS.push('dolenjska');
CLASSIC.push(['zametovka','dolenjska','red'],['blaufrank','stajerska','red'],['kraljevina','dolenjska','white']);
WSTD.blend={fruit:3.2,citrus:2.4,floral:1,herbal:.8,earth:.6};

/* --- the aroma library: family, layer (1 fresh, 2 making, 3 time) and kind (x exceptional, w wild, f fault) --- */
const AFAM={tropical:{n:'Tropical',c:'#f4a63c'},orchard:{n:'Orchard',c:'#cbd86c'},citrus:{n:'Citrus',c:'#f2d84a'},stone:{n:'Stone fruit',c:'#f5ab7c'},red:{n:'Red fruit',c:'#f0697c'},black:{n:'Dark fruit',c:'#b886e0'},dried:{n:'Dried fruit',c:'#d9925e'},floral:{n:'Floral',c:'#f2a0c8'},herbal:{n:'Green & herbal',c:'#8fd29a'},spice:{n:'Spice',c:'#e88a4e'},pastry:{n:'Bakery & dairy',c:'#ecd09a'},nut:{n:'Nut & honey',c:'#e0b85a'},oak:{n:'Wood',c:'#cfa274'},earth:{n:'Earth & forest',c:'#bc9c76'},animal:{n:'Leather & game',c:'#c08a7a'},mineral:{n:'Mineral',c:'#9fd0e2'},smoke:{n:'Smoke & tar',c:'#b4b4c8'},flaw:{n:'Faults',c:'#ff6b5e'}};
const ARO={};
`ripe mango|tropical|1|x;passionfruit|tropical|1|x;guava|tropical|1|x;pineapple|tropical|1|x;candied pineapple|tropical|2|x;lychee|tropical|1|x;banana|tropical|2|x;bubblegum|tropical|2|w;papaya|tropical|1|x;coconut|tropical|2|x;green melon|tropical|1|;ripe tropical fruit|tropical|1|;sun-baked fruit|tropical|1|;
green apple|orchard|1|x;yellow apple|orchard|1|;red apple|orchard|1|;cider apple|orchard|2|;pear|orchard|1|;pear drop|orchard|2|x;quince|orchard|1|x;bruised apple|orchard|3|;
lime|citrus|1|;lime zest|citrus|1|;lemon|citrus|1|;lemon zest|citrus|1|;lemon curd|citrus|2|x;grapefruit|citrus|1|;yuzu|citrus|1|x;bergamot|citrus|1|x;blood orange|citrus|1|x;bitter orange|citrus|2|;lime marmalade|citrus|3|x;marmalade|citrus|3|;candied citrus|citrus|3|;kumquat|citrus|1|x;bright citrus pith|citrus|1|;
white peach|stone|1|x;peach|stone|1|;apricot|stone|1|x;dried apricot|dried|3|x;nectarine|stone|1|;yellow plum|stone|1|;honeyed peach|stone|3|;
wild strawberry|red|1|x;strawberry jam|red|1|;raspberry|red|1|;red cherry|red|1|;sour cherry|red|1|;cranberry|red|1|;redcurrant|red|1|;pomegranate|red|1|x;kirsch|red|2|x;cherry sweets|red|2|;fresh berries|red|1|;rose hip|red|1|;dried cherry|dried|3|;
blackcurrant|black|1|x;blackberry|black|1|;blackberry jam|black|1|;black cherry|black|1|;plum|black|1|;blueberry|black|1|x;mulberry|black|1|x;black olive|black|1|w;jammy fruit|black|1|;prune|dried|3|;fig|dried|3|x;dried fig|dried|3|;raisin|dried|3|;fruitcake|dried|3|;
rose|floral|1|;violet|floral|1|;elderflower|floral|1|;orange blossom|floral|1|;acacia|floral|1|;honeysuckle|floral|1|;white blossom|floral|1|;jasmine|floral|1|;chamomile|floral|1|;lavender|floral|1|;meadow flowers|floral|1|;Turkish delight|floral|1|x;wisteria|floral|1|;lifted perfume|floral|2|;dried rose|floral|3|;rose petal jam|floral|2|x;fresh grapes|floral|1|;
cut grass|herbal|1|w;blackcurrant leaf|herbal|1|w;tomato leaf|herbal|1|w;green bell pepper|herbal|1|w;fennel|herbal|1|;mint|herbal|1|;eucalyptus|herbal|1|w;garrigue|herbal|1|w;bay leaf|herbal|1|;hay|herbal|3|w;green tea|herbal|1|;black tea|herbal|2|x;crushed stems|herbal|2|w;dill|herbal|2|;dried herbs|herbal|3|;gooseberry|herbal|1|x;green bean|herbal|1|;wild herbs|herbal|1|;
black pepper|spice|1|;white pepper|spice|1|;clove|spice|2|;cinnamon|spice|2|;liquorice|spice|3|;saffron|spice|3|x;ginger|spice|1|;candied ginger|spice|3|x;nutmeg|spice|2|;star anise|spice|2|;
brioche|pastry|2|x;toast|pastry|2|;buttered toast|pastry|2|;sourdough|pastry|2|;butter|pastry|2|;cream|pastry|2|;yogurt|pastry|2|;vanilla|pastry|2|;banana bread|pastry|2|;salted caramel|pastry|3|x;
honey|nut|3|;honeyed notes|nut|3|;honeycomb|nut|3|;marzipan|nut|2|x;almond|nut|1|;toasted almond|nut|2|;hazelnut|nut|3|;nutty|nut|3|;molasses|nut|2|x;
cedar|oak|2|w;cigar box|oak|3|w;tobacco|oak|3|w;sweet tobacco|oak|3|w;old wood|oak|3|;mocha|oak|2|;cocoa|oak|3|;chocolate|oak|3|x;espresso|oak|3|x;
forest floor|earth|3|w;mushroom|earth|3|;truffle|earth|3|x;wet clay|earth|2|w;wet leaves|earth|3|w;beeswax|earth|3|w;wet wool|earth|3|w;lanolin|earth|1|w;old books|earth|3|w;incense|earth|3|w;sun-baked earth|earth|1|;
leather|animal|3|w;saddle leather|animal|3|w;game|animal|3|w;smoked bacon|animal|3|x;barnyard|animal|3|w;
wet stone|mineral|1|w;chalk|mineral|1|w;slate|mineral|1|w;flint|mineral|1|w;gunflint|mineral|2|w;crushed rock|mineral|1|w;sea spray|mineral|1|w;iodine|mineral|1|w;saline|mineral|1|;oyster shell|mineral|1|w;volcanic ash|mineral|1|w;iron|mineral|1|w;schist|mineral|1|w;sea salt|mineral|1|;
struck match|smoke|2|w;smoke|smoke|1|;tar|smoke|3|w;campfire|smoke|2|w;graphite|smoke|3|w;pencil shavings|smoke|3|w;petrol|smoke|3|w;rubber|smoke|2|w;
nail polish|flaw|2|f;vinegar|flaw|2|f;mousy|flaw|2|f;cooked fruit|flaw|2|f;wet cardboard|flaw|2|f;
old-vine depth|earth|1|;natural texture|earth|2|;wild complexity|earth|2|;foot-trodden texture|earth|2|;tea|herbal|2|;sweet spice|spice|2|`.split(/;\s*/).forEach(s=>{const [n,f,L,k]=s.split('|');if(n)ARO[n.trim()]={f,L:+L,k:k||''}});
function aroOf(n){if(ARO[n])return ARO[n];const s=String(n).toLowerCase();const f=/mango|pineapple|banana|coconut|guava|passion|tropic/.test(s)?'tropical':/apple|pear|quince/.test(s)?'orchard':/lemon|lime|orange|grapefruit|yuzu|citrus|zest/.test(s)?'citrus':/cherry|berr|currant|plum/.test(s)?'red':/blossom|flower|rose|violet|jasmine|floral|petal/.test(s)?'floral':/grass|herb|leaf|mint|tea|agave|juniper/.test(s)?'herbal':/pepper|clove|cinnamon|spice|nutmeg|chili|cardamom/.test(s)?'spice':/vanilla|toffee|caramel|butter|brioche|toast|bread/.test(s)?'pastry':/honey|nut|almond|hazel|sugar|syrup/.test(s)?'nut':/oak|wood|cedar|tobacco|cask/.test(s)?'oak':/smoke|peat|tar|char/.test(s)?'smoke':/salt|sea|stone|chalk|mineral|brine/.test(s)?'mineral':/earth|leather|mushroom|forest/.test(s)?'earth':'stone';return{f,L:2,k:''}}

/* --- what each grape brings: fresh notes, notes of time, and notes that need a condition --- */
const SIG={chardonnay:{p:['green apple','lemon curd','white peach'],t:['hazelnut','honeyed notes'],c:{oak:'buttered toast',cool:'wet stone',reduct:'gunflint'}},
 sauvignon:{p:['gooseberry','cut grass','blackcurrant leaf'],t:['hay'],c:{cool:'tomato leaf',warm:'guava',skin:'passionfruit'}},
 riesling:{p:['lime zest','green apple','white blossom'],t:['petrol','honey','beeswax'],c:{cool:'slate',late:'apricot'}},
 rebula:{p:['quince','chamomile','yellow plum'],t:['beeswax','dried apricot'],c:{skin:'black tea'}},
 pinotgris:{p:['pear','yellow apple','almond'],t:['honey'],c:{skin:'rose hip'}},
 gewurz:{p:['lychee','rose','Turkish delight'],t:['candied ginger'],c:{late:'rose petal jam'}},
 chenin:{p:['quince','yellow apple','chamomile'],t:['wet wool','beeswax','honeycomb'],c:{late:'pineapple'}},
 viognier:{p:['apricot','honeysuckle','white peach'],t:['ginger'],c:{}},
 albarino:{p:['white peach','sea spray','lime'],t:['almond'],c:{}},
 gruner:{p:['white pepper','lime','green bean'],t:['honey'],c:{}},
 malvasia:{p:['apricot','acacia','sea salt'],t:['dried herbs'],c:{skin:'black tea'}},
 furmint:{p:['quince','smoke','lime'],t:['marzipan','saffron'],c:{}},
 semillon:{p:['lemon','lanolin','beeswax'],t:['toast','honey'],c:{}},
 muscat:{p:['fresh grapes','orange blossom','lychee'],t:['raisin'],c:{}},
 welsch:{p:['green apple','almond','meadow flowers'],t:['hay'],c:{}},
 torrontes:{p:['rose','peach','orange blossom'],t:[],c:{}},
 glera:{p:['pear','green apple','wisteria'],t:[],c:{}},
 colombard:{p:['passionfruit','lime','green melon'],t:[],c:{}},
 kraljevina:{p:['green apple','meadow flowers','almond'],t:['hay'],c:{}},
 cabernet:{p:['blackcurrant','black cherry','mint'],t:['cedar','pencil shavings','cigar box','tobacco'],c:{cool:'green bell pepper'}},
 merlot:{p:['plum','black cherry','chocolate'],t:['truffle','fruitcake'],c:{}},
 pinotnoir:{p:['wild strawberry','red cherry','rose'],t:['forest floor','truffle','mushroom'],c:{whole:'crushed stems'}},
 meunier:{p:['red apple','red cherry'],t:['brioche'],c:{}},
 syrah:{p:['blackberry','violet','black olive'],t:['smoked bacon','leather','tar'],c:{cool:'black pepper'}},
 grenache:{p:['raspberry','strawberry jam','white pepper'],t:['garrigue','leather'],c:{}},
 tempranillo:{p:['red cherry','plum','tomato leaf'],t:['tobacco','leather'],c:{}},
 nebbiolo:{p:['rose','sour cherry','violet'],t:['tar','truffle','dried rose'],c:{}},
 sangiovese:{p:['sour cherry','tomato leaf','plum'],t:['leather','espresso'],c:{}},
 malbec:{p:['plum','violet','blueberry'],t:['cocoa','leather'],c:{}},
 zinfandel:{p:['blackberry jam','raisin','black pepper'],t:['sweet tobacco'],c:{}},
 cabfranc:{p:['raspberry','green bell pepper','violet'],t:['graphite','cedar'],c:{}},
 gamay:{p:['cranberry','red cherry','violet'],t:['mushroom'],c:{}},
 refosk:{p:['blackberry','sour cherry','iron'],t:['game','leather'],c:{}},
 touriga:{p:['violet','blueberry','bergamot'],t:['cocoa','fig'],c:{}},
 pinotage:{p:['mulberry','smoke','plum'],t:['rubber','tar'],c:{}},
 blaufrank:{p:['blackberry','black pepper','sour cherry'],t:['graphite','forest floor'],c:{}},
 zametovka:{p:['redcurrant','sour cherry','raspberry'],t:['dried herbs'],c:{}}};
/* what a place puts in the glass */
const TNOTE={champagne:['chalk',.8],burgundy:['wet stone',.6],bordeaux:['graphite',.4],loire:['chalk',.6],rhone:['garrigue',.6],alsace:['flint',.5],mosel:['slate',1],brda:['flint',.4],kras:['iron',.8],stajerska:['meadow flowers',.4],collio:['saline',.5],piedmont:['tar',.4],tuscany:['dried herbs',.5],veneto:['almond',.4],rioja:['sun-baked earth',.5],riasbaixas:['sea spray',.8],douro:['schist',.6],wachau:['crushed rock',.6],tokaj:['volcanic ash',.7],napa:['mocha',.4],sonoma:['fresh berries',.4],willamette:['forest floor',.4],niagara:['bright citrus pith',.5],mendoza:['violet',.5],marlborough:['cut grass',.6],barossa:['eucalyptus',.6],stellenbosch:['crushed rock',.4],dolenjska:['meadow flowers',.4],island:['sea spray',.5]};
const TERRNOTE={sea:['sea spray',1],volcanic:['volcanic ash',1],highland:['wild herbs',.9]};

/* --- vintage weather: how each year felt in each region. Fixed once it happens --- */
function vintWx(rk,year){wInit();const key='wx'+rk+year;S.wine.wx=S.wine.wx||{};if(!S.wine.wx[key]){const r=srng(S.wine.seed+hashS(key));const q=vintQ(rk,year);let heat=+(r()*2-1).toFixed(2),rain=+r().toFixed(2);if(rk==='island'){heat=+(Math.abs(heat)*.6+.3).toFixed(2);rain=+(rain*.8).toFixed(2)}if(q>=1.04){heat=clamp(heat*.4+.25,-.2,.6);rain=Math.min(rain,.4)}if(q<.92)rain=Math.max(rain,.65);S.wine.wx[key]={heat,rain}}const W=S.wine.wx[key];
 const word=W.rain>.72?(W.heat>.2?'Warm and stormy':'Cool and wet'):W.heat>.55?'A heatwave year':W.heat>.2?'Warm and sunny':W.heat<-.5?'A cold, late year':W.heat<-.15?'Cool and slow':'Even and calm';
 const d=W.rain>.72?'Rot pressure at harvest. Careful sorting saves the wine; in the right places, noble rot comes.':W.heat>.55?'Ripe, rich fruit and high alcohol. Acid is low.':W.heat>.2?'Generous ripeness with fresh acid.':W.heat<-.5?'Lean, sharp, green edges. Great for bubbles.':W.heat<-.15?'Long hang time: perfume and bright acid.':'Balanced, classic flavour.';return Object.assign({word,d},W)}

/* --- life of a note: fresh notes fade, making notes settle, time notes grow --- */
function aroLife(n,A,aw){const a=aroOf(n);if(a.k==='f')return 1;const fam=a.f;
 if(a.L===1){const h=Math.max(4,aw*.22);if(A<=h)return 1;const tau=aw*({tropical:.5,floral:.7,citrus:.8,herbal:.9,orchard:.85,stone:.9,red:1.1,black:1.3,mineral:2.4}[fam]||1);return Math.exp(-(A-h)/tau)}
 if(a.L===2){if(fam==='oak'||fam==='pastry'){return A<aw?1:Math.exp(-(A-aw)/(aw*2))}return A<aw*.8?1:Math.exp(-(A-aw*.8)/(aw*1.6))}
 const g=clamp((A-aw*.18)/(aw*.85),0,1);const s=g*g*(3-2*g);return A>aw*2.2?s*Math.exp(-(A-aw*2.2)/(aw*1.5)):s}

/* --- the deep profile, built on the base engine --- */
function deepen(p,c,srcs,A){A=A||0;const aw=Math.max(8,p.aw||30);const st=c.style;const tw=Object.assign({},p.tw||{});const add=(n,w)=>{if(w>0)tw[n]=(tw[n]||0)+w};
 const tot=c.blend.reduce((a,b)=>a+b.pct,0)||1;const H=c.harvest,days=c.skin||0,oak=['newoak','american','barrique'].includes(c.vessel);
 const year=c._vint||yearOf(S.month);let heat=0,rain=0,wsum=0;
 c.blend.forEach((b,i)=>{const w=b.pct/tot,s=srcs[i]||{reg:'island'};const R=REG[s.reg]||REG.island;const X=SIG[b.v];
  const cool=(c.temp<=15)||(R.acid||0)>=.5||H==='early',warm=H==='late'||(R.ripe||0)>=1||s.reg==='island';
  if(X){X.p.forEach((n,k)=>add(n,w*(1.1-k*.22)));X.t.forEach((n,k)=>add(n,w*(.9-k*.15)*clamp(aw/34,.4,1.6)*(oak||c.vessel==='foudre'||c.vessel==='amphora'?1.15:1)));
   const C=X.c||{};if(C.cool&&cool)add(C.cool,w*.9);if(C.warm&&warm)add(C.warm,w*.9);if(C.skin&&days>=2&&VAR[b.v].c==='w')add(C.skin,w*Math.min(1.3,days/10));if(C.late&&H!=='ripe'&&H!=='early')add(C.late,w);if(C.oak&&oak)add(C.oak,w);if(C.whole&&(c.cluster||0)>=30)add(C.whole,w*.8);if(C.reduct&&(c.yeast==='burgundy'||(c.lees>=4&&c.vessel!=='steel')))add(C.reduct,w*.9)}
  const T=s.terr&&TERRNOTE[s.terr]?TERRNOTE[s.terr]:TNOTE[s.reg];if(T)add(T[0],w*T[1]);
  const wx=vintWx(s.reg||'island',year);heat+=wx.heat*w;rain+=wx.rain*w;wsum+=w});
 /* the year */
 if(wsum){p.acid=+clamp(p.acid-heat*.7,1,12).toFixed(2);p.abv=+clamp(p.abv+heat*.5,5,16.8).toFixed(1);if(heat>.45){add('sun-baked fruit',heat);add(p.red>.5?'jammy fruit':'ripe tropical fruit',heat*.6)}if(heat<-.35){add(p.red>.5?'redcurrant':'bright citrus pith',-heat);if(p.red>.5)add('green bell pepper',-heat*.4)}
  if(rain>.72){const sv=sortOf(c);const rot=(rain-.72)*3*(1-sv*.3);if(H==='noble'||H==='late'){add('saffron',rot*.6);add('honey',rot*.5)}else{p.harsh=clamp((p.harsh||0)+rot*1.2,0,10);if(rot>.35)add('wet cardboard',rot*.6)}}}
 p.wx={heat:+heat.toFixed(2),rain:+rain.toFixed(2)};
 if(typeof deepHook==='function')deepHook(p,c,srcs,A,add,tw);
 /* faults: the price of pushing too far */
 const T=c.temp,M=c.months||0,low=c.so2==='low',wild=c.yeast==='wild';
 if(T>=29&&(low||wild))add('nail polish',(T-28)*.35+(low?.3:0));
 if(T>=31)add('cooked fruit',(T-30)*.5);
 if(low&&wild&&M>14&&p.red>.4)add(M>24?'barnyard':'game',.5+(M-14)/30);
 if(low&&c.fine==='unfined'&&(st==='orange'||c.carb))add('mousy',.45);
 if(low&&(c.vessel==='amphora'||c.vessel==='foudre'||c.vessel==='barrique')&&M>26&&p.red<.5)add('bruised apple',.7);
 if(st==='sparkling'&&c.sp&&c.sp.method==='ancestral'&&low)add('cider apple',.4);
 /* the barnyard edge: a touch is complexity, a lot is a fault */
 const by=tw.barnyard||0;if(by>.9){tw.vinegar=(tw.vinegar||0)+(by-.9)*.6}
 /* real wines are not predictions: each lot has its own small surprises */
 if(c._seed){const r=srng(c._seed);const top=Object.entries(tw).filter(([n])=>aroOf(n).k!=='f').sort((a,b)=>b[1]-a[1])[0];const fam=top?aroOf(top[0]).f:'stone';const pool=SURP[fam]||SURP.stone;if(r()<.45){const n=pool[Math.floor(r()*pool.length)];tw[n]=(tw[n]||0)+.45+r()*.5;p.surprise=n}if(r()<.18){const n2=SURPW[Math.floor(r()*SURPW.length)];tw[n2]=(tw[n2]||0)+.35+r()*.4;p.surprise2=n2}p.luck=+(r()*2-1).toFixed(2)}
 /* time works on every note */
 const life={};const lay={1:[],2:[],3:[]};let fault=0;
 for(const [n,w0] of Object.entries(tw)){const a=aroOf(n);const v=w0*aroLife(n,A,aw);if(v<.1)continue;life[n]=+v.toFixed(3);if(a.k==='f'){fault+=v;lay[2].push([n,v])}else lay[a.L].push([n,v])}
 for(const k in lay)lay[k].sort((a,b)=>b[1]-a[1]);
 p.layers={1:lay[1].slice(0,8),2:lay[2].slice(0,8),3:lay[3].slice(0,8)};p.life=life;p.fault=+fault.toFixed(2);
 const all=Object.entries(life).sort((a,b)=>b[1]-a[1]);p.tags=all.slice(0,12).map(x=>x[0]);p.tw=tw;
 /* character: how far from the beaten path */
 const top=all.slice(0,10);const tw2=top.reduce((a,x)=>a+x[1],0)||1;const wildShare=top.filter(x=>aroOf(x[0]).k==='w').reduce((a,x)=>a+x[1],0)/tw2;const exShare=top.filter(x=>aroOf(x[0]).k==='x').reduce((a,x)=>a+x[1],0)/tw2;
 const lead=c.blend.slice().sort((a,b)=>b.pct-a.pct)[0];const leadR=srcs[c.blend.indexOf(lead)]&&srcs[c.blend.indexOf(lead)].reg;
 let ex=wildShare*55+exShare*22;const why=[];const bump=(v,t)=>{ex+=v;why.push(t)};
 if(c.carb&&!(lead&&lead.v==='gamay'))bump(12,'carbonic on '+VAR[lead.v].n);
 if(st==='white'&&days>=3)bump(9,'skin-contact white');if(st==='orange')bump(days>60?12:7,'orange wine');
 if(c.vessel==='amphora')bump(7,'amphora');if(c.vessel==='rumcask')bump(14,'rum cask');if(c.vessel==='acacia')bump(4,'acacia wood');
 if(wild)bump(6,'wild yeast');if(low)bump(8,'low sulphur');if(c.fine==='unfined')bump(3,'unfiltered');
 if(c.yeast==='aromatic'&&p.red>.5)bump(9,'aromatic yeast on a red');
 const wsh=1-p.red;if(st==='red'&&wsh>=.08&&!c.blend.some(b=>b.v==='zametovka'))bump(wsh*28,'red and white together');
 if(st==='sparkling'&&c.sp&&c.sp.method==='ancestral')bump(8,'pét-nat');
 if((H==='ice'||H==='noble')&&lead&&!['riesling','furmint','semillon','welsch','chenin','gewurz','muscat'].includes(lead.v))bump(10,'sweet from an unusual grape');
 if((c.cluster||0)>=60)bump(4,'whole bunches');if(T<=11||T>=30)bump(6,'extreme ferment');
 if(lead&&leadR&&!CLASSIC.some(([v,r])=>v===lead.v&&r===leadR)&&leadR!=='island')bump(4,VAR[lead.v].n+' from '+REG[leadR].n);
 if(srcs.some(s=>s.reg==='island'))bump(5,'island grapes');
 p.exp=Math.round(clamp(ex,0,100));p.expWhy=why;
 /* coherence: do the notes belong together? */
 const fams=top.map(x=>[aroOf(x[0]).f,x[1],x[0]]);let Sx=0,Wx=0,clash=null,clashV=0;for(let i=0;i<fams.length;i++)for(let j=i+1;j<fams.length;j++){const [fa,wa,na]=fams[i],[fb,wb,nb]=fams[j];if(fa===fb||fa==='flaw'||fb==='flaw')continue;const a=affOf(fa,fb),w=Math.min(wa,wb);Sx+=a*w;Wx+=w;if(a<0&&a*w<clashV){clashV=a*w;clash=[na,nb]}}
 const distinct=new Set(fams.map(f=>f[0])).size;let coh=55+(Wx?Sx/Wx:0)*48-(distinct>=8?8:0)-fault*26;if(distinct<=2)coh-=6;
 p.coh=Math.round(clamp(coh,0,100));p.clash=clash;
 const ph=wPhase(A,aw);p.phase=ph;return p}
const AFF={};[['tropical','citrus'],['tropical','floral'],['tropical','stone'],['citrus','mineral'],['citrus','floral'],['orchard','pastry'],['orchard','nut'],['orchard','citrus'],['stone','floral'],['stone','nut'],['red','floral'],['red','spice'],['red','earth'],['black','spice'],['black','oak'],['black','earth'],['black','animal'],['dried','nut'],['dried','spice'],['dried','oak'],['pastry','nut'],['oak','spice'],['earth','animal'],['earth','mineral'],['smoke','mineral'],['smoke','black'],['herbal','citrus'],['herbal','mineral'],['spice','oak'],['animal','smoke'],['floral','mineral'],['red','herbal'],['nut','oak'],['orchard','mineral'],['stone','mineral'],['pastry','citrus'],['dried','earth'],['nut','mineral']].forEach(([a,b])=>{AFF[a+'|'+b]=AFF[b+'|'+a]=1});
[['tropical','earth'],['tropical','animal'],['tropical','smoke'],['floral','animal'],['floral','smoke'],['citrus','animal'],['pastry','animal'],['orchard','animal'],['herbal','pastry'],['black','tropical'],['tropical','oak'],['stone','smoke'],['dried','mineral']].forEach(([a,b])=>{AFF[a+'|'+b]=AFF[b+'|'+a]=-1.2});
const affOf=(a,b)=>AFF[a+'|'+b]||0;
function wPhase(A,aw){if(A<aw*.15)return{k:'fresh',n:'Fresh',d:'Young and bright: primary fruit in full voice.'};if(A<aw*.35)return{k:'opening',n:'Opening',d:'Still young. The making notes knit in; time notes begin.'};if(A<=aw*1.3)return{k:'peak',n:'At its peak',d:'Every layer in balance. The best moment to drink or sell.'};if(A<=aw*1.9)return{k:'mature',n:'Mature',d:'Fruit fading, time notes leading. Loved by collectors.'};return{k:'fading',n:'Fading',d:'Past its best. The fruit has gone.'}}
{const _wp=wineProfile;wineProfile=function(c,srcs,A){const p=_wp(c,srcs,A);try{deepen(p,c,srcs,A)}catch(e){console.warn('deepen',e)}return p}}

/* --- the judges read the layers too --- */
{const _wj=wineJudge;wineJudge=function(c,p,cap){const J=_wj(c,p,cap);if(p.exp==null)return J;let adj=0;
 const L=p.layers||{1:[],2:[],3:[]};const sum=k=>(L[k]||[]).reduce((a,x)=>a+x[1],0);const nL=[1,2,3].filter(k=>sum(k)>=.6).length;const fam=new Set(p.tags.slice(0,10).map(t=>aroOf(t).f)).size;
 adj+=(nL-1)*2.2+clamp(fam-3,0,4)*.7;
 if(p.exp>30)adj+=(p.exp/100)*(p.coh-58)*.34;else adj+=(p.coh-60)*.07;
 adj-=p.fault*15;if(adj>0&&J.total>=(cap||70))adj*=.5;
 if(c.style==='red'&&(1-p.red)>=.2){const tA=6,tB=7.3;adj+=clamp((Math.abs(p.acid-tA)-Math.abs(p.acid-tB))*9*.25,0,6);if(J.msgs.some(m=>/^Thin for a red/.test(m[1])))adj+=3;J.msgs=J.msgs.filter(m=>!/^Thin for a red|^Tart and sharp/.test(m[1])||p.acid>9.2)}
 J.total=clamp(J.total+adj,0,100);J.pts=Math.round(50+J.total/2);J.word=ptsWord(J.pts);J.cats.layers=clamp(30+nL*18+fam*4,0,100);J.cats.coherence=p.coh;
 J.exp=p.exp;J.coh=p.coh;J.kind=p.exp<25?'Classic':p.exp<50?'Modern':p.exp<75?'Experimental':'Wild';
 J.verdict=p.exp>=50?(p.coh>=68?'Daring, and it works.':p.coh>=50?'Daring. Interesting, not yet seamless.':'Daring, but the flavours fight.'):(p.coh>=70?(J.pts>=90?'Classic and polished.':'Classic and clean.'):p.coh>=50?'Honest and simple.':'Muddled.');
 if(p.fault>.3){const f=p.tags.filter(t=>aroOf(t).k==='f');J.msgs.unshift(['finesse',`A fault: ${f.join(', ')||'off notes'}. ${f.includes('nail polish')||f.includes('vinegar')?'Ferment cooler, keep normal sulphur and a clean yeast.':f.includes('mousy')?'Natural wines need care: some sulphur or fining.':f.includes('cooked fruit')?'Too hot in the tank. A cold room helps.':f.includes('wet cardboard')?'Rot in a wet year. Sort harder at the table.':'Shorter ageing or normal sulphur.'}`])}
 if(p.exp>=50&&p.coh<50&&p.clash)J.msgs.unshift(['complexity',`Wild, but ${p.clash[0]} and ${p.clash[1]} pull against each other. Keep the idea, change one step.`]);
 if(p.phase&&p.phase.k==='fading')J.msgs.push(['age','Fading. Sell it soon, or open it at the house.']);
 return J}}

/* --- colour: what's in the glass follows the grapes, the skins and the years --- */
function wineHue(c,p){const st=c.style,A=p._A||0;const red=p.red||0;let ext;
 if(st==='red')ext=clamp(.25+p.X*.9,0,1);else if(st==='rose')ext=clamp(.05+p.X*1.6,0,.42);else if(st==='sparkling')ext=c.sp&&c.sp.type==='rose'?.16:.03;else ext=c.crush==='press'?.03:.06+clamp((c.skin||0)/40,0,.2);
 const pig=clamp(red*ext,0,1);
 const goldK=clamp((st==='orange'?.35+p.X*.6:(c.skin||0)/30)+(['newoak','american','barrique','acacia'].includes(c.vessel)?.25:0)+(p.tert||0)*.22+(p.sugar>60?.35:0)+(A/120)*.4,0,1);
 let base=goldK<.5?mixC('#f4efc6','#e8c862',goldK*2):mixC('#e8c862','#c0702a',(goldK-.5)*2);
 let col;if(pig<.06)col=mixC(base,'#f2c0a8',pig/.06*.55);else if(pig<.18)col=mixC('#f6c2ae','#ea7a80',(pig-.06)/.12);else if(pig<.4)col=mixC('#ea7a80','#b3263e',(pig-.18)/.22);else col=mixC('#b3263e','#4a0a1e',clamp((pig-.4)/.5,0,1));
 if(pig>=.18){const ag=clamp(A/140,0,.65);col=mixC(col,'#8e3e22',ag)}
 return col}
function hueName(c,p){const st=c.style,red=p.red||0,A=p._A||0;const col=wineHue(c,p);const pig=red*(st==='red'?clamp(.25+p.X*.9,0,1):st==='rose'?clamp(.05+p.X*1.6,0,.42):.04);
 if(pig>=.4)return A>90?'Brick garnet':A>40?'Garnet':pig>.6?'Deep purple-ruby':'Ruby';if(pig>=.18)return A>60?'Tawny ruby':'Bright cherry red';if(pig>=.06)return'Pink';if(red>.3&&st!=='orange')return pig>.03?'Onion skin':'Pale copper';
 if(st==='orange'||(c.skin||0)>=4)return p.X>.7?'Deep amber':'Amber';if(p.sugar>60)return'Old gold';return A>60||p.tert>1.2?'Gold':['newoak','american'].includes(c.vessel)?'Straw gold':'Pale lemon'}
wineColor=function(c,p){const col=wineHue(c,p);return c.style==='sparkling'?col+'*':col};

/* --- what the wine is: its definition follows the mix and the method --- */
function sweetWord(p,c){const g=p.sugar||0;if(c&&c.style==='sparkling'){const D=(DOSAGE[c.sp.dosage]||DOSAGE.brut);return D.n}return g<=2?'Bone dry':g<=4?'Dry':g<=12?'Off-dry':g<=45?'Medium sweet':g<=100?'Sweet':'Luscious'}
function wineDef(c,p){const st=c.style,red=p.red||0,wsh=1-red,days=c.skin||0,vars=c.blend.map(b=>b.v);const S1=s=>s;
 if(st==='sparkling'){const sp=c.sp||{};const M=(METHOD[sp.method]||{}).n||'Sparkling';const ty={bdb:'Blanc de Blancs',bdn:'Blanc de Noirs',rose:'Rosé',blend:''}[sp.type]||'';const prem=sp.tirage>=60&&(sp.reserve||0)>=20?'Prestige cuvée':sp.tirage>=36?'Long-aged':'';
  return{n:[prem,ty,sp.method==='ancestral'?'Pét-nat':sp.method==='charmat'?'Tank sparkling':'Traditional method'].filter(Boolean).join(' · '),d:`${M}. ${sp.vintage?'A single year.':'A blend of years.'}`}}
 if(st==='red'){if(vars.includes('zametovka')&&wsh>=.2)return{n:'Cviček-style cuvée',d:`Red and white grapes together, the Dolenjska way: ${Math.round(red*100)}% red, ${Math.round(wsh*100)}% white. Light, tangy, low in alcohol.`};
  if(wsh>=.3)return{n:'Red & white cuvée',d:`A true field blend: ${Math.round(red*100)}% red grapes, ${Math.round(wsh*100)}% white. Lighter colour, brighter acid.`};
  if(wsh>=.05)return{n:'Red, lifted with white',d:`${Math.round(wsh*100)}% white grapes fermented with the red, as in Côte-Rôtie: perfume and a brighter colour.`};
  if(c.carb)return{n:'Carbonic red',d:'Whole berries fermented inside their skins. Juicy, light, made to drink young.'};
  if(days<5)return{n:'Light red · clairet',d:'Only a few days on the skins: pale, fresh and fruity.'};
  if(['newoak','american'].includes(c.vessel)&&c.months>=18)return{n:'Oak-aged reserve red',d:'A long rest in new wood.'};return{n:'Red wine',d:'Red grapes, fermented on their skins.'}}
 if(st==='rose')return days>=3?{n:'Clairet · deep rosé',d:'Long on the skins for a rosé: deep pink, almost a light red.'}:red<.5?{n:'Blended rosé',d:'White and red grapes together.'}:{n:'Rosé',d:'Red grapes, a short time on the skins.'};
 if(st==='orange')return c.vessel==='amphora'?{n:'Amphora orange wine',d:`White grapes on their skins for ${days} days in clay, the old Georgian way.`}:days>=60?{n:'Long-macerated amber wine',d:`${days} days on the skins. Tannic, deep and savoury.`}:{n:'Orange wine',d:`White grapes fermented on their skins for ${days} days.`};
 if(st==='sweet')return{n:{ice:'Ice wine',noble:'Noble rot wine',late:'Late harvest'}[c.harvest]||'Sweet wine',d:HARVEST[c.harvest].d};
 if(red>=.7)return{n:'Blanc de noirs',d:'A white wine pressed from red grapes, gently, before the skins give colour.'};
 if(red>=.25)return{n:'Ramato · copper white',d:'Red and white grapes pressed together: a pale copper glow.'};
 if(days>=4)return{n:'Orange wine',d:'Enough days on the skins to make it amber. Try the Orange option.'};
 if(days>=1)return{n:'Skin-kissed white',d:'A day or two on the skins: more perfume, a little grip.'};
 if(['newoak','barrique','acacia'].includes(c.vessel)&&c.months>=6)return{n:'Barrel-aged white',d:'Fermented or aged in wood: richer and rounder.'};return{n:'White wine',d:'Pressed straight away, fermented clean.'}}

/* --- how a wine will change: a curve and the notes that come and go --- */
function wineTimeline(c,srcs){const pts=[],events=[];let prev=null;const ages=[0,3,6,9,12,18,24,30,36,48,60,72,90,108,132,160,200];
 for(const A of ages){const P=winePredict(c,A,srcs);pts.push([A,P.J.pts,P.p.phase]);const top=new Set(P.p.tags.slice(0,6));if(prev){for(const t of top)if(!prev.has(t))events.push([A,'+',t]);for(const t of prev)if(!top.has(t))events.push([A,'-',t])}prev=top}
 return{pts,events}}
function timelineSVG(T,o={}){const W=o.w||560,Hh=o.h||150,pad=26;const xs=A=>pad+Math.sqrt(A/200)*(W-pad*2),min=Math.min(...T.pts.map(p=>p[1]))-2,max=Math.max(...T.pts.map(p=>p[1]))+2,ys=v=>Hh-pad-(v-min)/(max-min||1)*(Hh-pad*2);
 const best=T.pts.reduce((a,b)=>b[1]>a[1]?b:a);let d='';T.pts.forEach((p,i)=>{d+=(i?'L':'M')+xs(p[0]).toFixed(1)+' '+ys(p[1]).toFixed(1)});
 const bands=[];let cur=null;T.pts.forEach(p=>{if(!cur||cur.k!==p[2].k){cur={k:p[2].k,n:p[2].n,a:p[0]};bands.push(cur)}cur.b=p[0]});
 const bc={fresh:'#93bfae',opening:'#c9d46a',peak:'#c9a35f',mature:'#c08a7a',fading:'#6c7a76'};
 return`<svg viewBox="0 0 ${W} ${Hh}" class="wtl" xmlns="http://www.w3.org/2000/svg">${bands.map((b,i)=>{const x1=xs(b.a),x2=i<bands.length-1?xs(bands[i+1].a):W-pad;return`<rect x="${x1}" y="${pad-8}" width="${Math.max(2,x2-x1)}" height="${Hh-pad*2+8}" fill="${bc[b.k]}" opacity=".08"/><text x="${x1+4}" y="${pad-12}" font-family="DM Mono" font-size="8.5" letter-spacing="1" fill="${bc[b.k]}">${b.n.toUpperCase()}</text>`}).join('')}
 <path d="${d}" fill="none" stroke="#c9a35f" stroke-width="2.2" stroke-linejoin="round"/>${T.pts.map(p=>`<circle cx="${xs(p[0])}" cy="${ys(p[1])}" r="${p===best?4.5:2.2}" fill="${p===best?'#f6f0e4':'#c9a35f'}"/>`).join('')}
 <text x="${xs(best[0])}" y="${ys(best[1])-9}" text-anchor="middle" font-family="DM Mono" font-size="10" fill="#f6f0e4">${best[1]}</text>
 ${[0,12,36,72,132,200].map(A=>`<text x="${xs(A)}" y="${Hh-6}" text-anchor="middle" font-family="DM Mono" font-size="8.5" fill="#8c9d96">${A===0?'Now':A<12?A+'m':Math.round(A/12)+'y'}</text>`).join('')}</svg>`}
const ageTxt=A=>A<12?`${A} months`:A%12?`${(A/12).toFixed(1)} years`:`${A/12} year${A===12?'':'s'}`;

/* --- the notes, drawn: exceptional ones bold in their colour, wild ones bold italic with a mark --- */
function aroChip(n,v,i){const a=aroOf(n),F=AFAM[a.f]||AFAM.stone;const sz=(14.5-Math.min(i,10)*.4+Math.min(v||1,1.6)*1.2).toFixed(1);
 if(a.k==='f')return`<span class="aro af" style="font-size:${sz}px" title="A fault">${esc(n)}</span>`;
 if(a.k==='w')return`<span class="aro aw" style="font-size:${sz}px;color:${F.c};border-color:${F.c}66" title="Wild: ${F.n.toLowerCase()}">${esc(n)}</span>`;
 if(a.k==='x')return`<span class="aro ax" style="font-size:${sz}px;color:${F.c};background:${F.c}1f;border-color:${F.c}55" title="Exceptional: ${F.n.toLowerCase()}">${esc(n)}</span>`;
 return`<span class="aro" style="font-size:${sz}px">${esc(n)}</span>`}
function layersHTML(p){const L=p.layers;if(!L)return tagsHTML(p.tags);const row=(k,t,d)=>{const r=L[k]||[];return`<div class="alay"><div class="alh"><b>${t}</b><span>${d}</span></div><div class="alt">${r.length?r.map((x,i)=>aroChip(x[0],x[1],i)).join(''):`<span class="mut small">${k==3?'Nothing yet. Time brings these.':k==2?'Clean and simple: no yeast, wood or lees notes yet.':'Nothing yet'}</span>`}</div></div>`};
 return row(1,'Fresh','from the grapes and the place')+row(2,'Making','yeast, skins, wood, lees')+row(3,'Time','grows with age')}
const aroLegend=()=>`<div class="aleg"><span class="aro ax" style="color:#f4a63c;border-color:#f4a63c55;background:#f4a63c1f">exceptional</span><span class="aro aw" style="color:#9fd0e2;border-color:#9fd0e266">wild</span><span class="aro">classic</span><span class="aro af">fault</span></div>`;
function charHTML(p,J){const k=J.kind||'Classic';return`<div class="wchar"><div class="wcax"><span>Classic</span><div class="wcbar"><i style="left:${p.exp}%"></i></div><span>Wild</span></div><div class="wcax"><span>Clashing</span><div class="wcbar coh"><i style="left:${p.coh}%"></i></div><span>Seamless</span></div>
 <div class="row" style="gap:10px;margin-top:10px;align-items:baseline"><b class="h3" style="margin:0">${k}</b><span class="small ${p.exp>=50&&p.coh<50?'warn':'mut'}">${esc(J.verdict||'')}</span></div>${p.expWhy&&p.expWhy.length?`<div class="small mut" style="margin-top:4px">Off the beaten path: ${esc(p.expWhy.slice(0,5).join(', '))}.</div>`:''}</div>`}

/* ===================== the studio: options for each kind of wine ===================== */
const WOPT={red:[['classic','Classic red','Red grapes fermented on their skins.'],['rose','Rosé','A short time on the skins: pink.'],['cvicek','Red & white cuvée','Red and white grapes in one tank, like Cviček from Dolenjska.'],['light','Light & carbonic','Whole berries, a few days: juicy and young.']],
 white:[['classic','Classic white','Pressed straight away, fermented clean.'],['orange','Orange','White grapes macerated on their skins: amber, tannic, savoury.'],['bdn','Blanc de noirs','A white pressed gently from red grapes.'],['sweet','Sweet','Late harvest, ice wine or noble rot.']],
 sparkling:[['blend','Classic blend','Chardonnay, Pinot Noir and Meunier.'],['bdb','Blanc de Blancs','White grapes only: chalk, citrus, finesse.'],['bdn','Blanc de Noirs','Red grapes pressed white: body and red apple.'],['rose','Rosé','A little red wine for colour and wild strawberry.']]};
function wOptOf(c){if(c.style==='sparkling')return(c.sp&&c.sp.type)||'blend';const tot=c.blend.reduce((a,b)=>a+b.pct,0)||1;const red=c.blend.filter(b=>VAR[b.v]&&VAR[b.v].c==='r').reduce((a,b)=>a+b.pct,0)/tot;
 if(c.style==='rose')return'rose';if(c.style==='red')return c.opt==='cvicek'||red<.8?'cvicek':c.carb?'light':'classic';if(c.style==='orange')return'orange';if(c.style==='sweet')return'sweet';return red>=.7?'bdn':'classic'}
const bl=a=>a.map(([v,pct])=>({v,pct,src:'auto'}));
ACT.wbase=d=>{if(d.v==='sparkling'&&!S.wine.lic.sparkling)return;wApplyOpt(d.v,d.v==='sparkling'?'blend':'classic')};
ACT.wopt=d=>{const c=WS.c;const base=c.style==='sparkling'?'sparkling':['red','rose'].includes(c.style)?'red':'white';wApplyOpt(base,d.v)};
function wApplyOpt(base,k){const keep=WS.c;const reds=keep.blend.filter(b=>VAR[b.v].c==='r'),whites=keep.blend.filter(b=>VAR[b.v].c==='w');let n;
 if(base==='sparkling'){n=keep.style==='sparkling'?JSON.parse(JSON.stringify(keep)):newCuvee('sparkling');n.sp.type=k;n.blend=k==='bdb'?bl([['chardonnay',100]]):k==='bdn'?bl([['pinotnoir',70],['meunier',30]]):newCuvee('sparkling').blend}
 else if(base==='red'){n=newCuvee(k==='rose'?'rose':'red');if(reds.length&&(k==='classic'||k==='rose'))n.blend=reds;
  if(k==='cvicek'){n.blend=bl([['zametovka',55],['kraljevina',25],['welsch',10],['blaufrank',10]]);n.skin=8;n.temp=20;n.vessel='steel';n.months=3;n.mlf=0;n.opt='cvicek'}
  if(k==='light'){n.blend=reds.length?reds:bl([['gamay',100]]);n.carb=1;n.skin=7;n.vessel='steel';n.months=2;n.mlf=50}}
 else{n=newCuvee(k==='orange'?'orange':k==='sweet'?'sweet':'white');if(whites.length&&k!=='bdn')n.blend=whites;if(k==='bdn'){n.blend=bl([['pinotnoir',100]]);n.crush='press';n.skin=0}}
 n.id=keep.id;n.name=keep.name;WS.c=n;blip('tap');wsRender(true)}
let _tlC={k:'',h:''};
function wsTimeline(c,srcs){const key=JSON.stringify(c)+S.month+JSON.stringify(srcs);if(_tlC.k===key)return _tlC.h;const T=wineTimeline(c,srcs);
 const ev=T.events.filter(e=>e[0]>0);const arr=ev.filter(e=>e[1]==='+').slice(0,6),gone=ev.filter(e=>e[1]==='-').slice(0,6);
 const h=`${timelineSVG(T,{w:720,h:160})}<div class="wtlev"><div><span class="kick">Arrives</span>${arr.length?arr.map(e=>`<span class="wtle">${aroChip(e[2],1,4)}<small>${ageTxt(e[0])}</small></span>`).join(''):'<span class="small mut">Nothing new: it stays as it is.</span>'}</div><div><span class="kick">Fades</span>${gone.length?gone.map(e=>`<span class="wtle">${aroChip(e[2],1,6)}<small>${ageTxt(e[0])}</small></span>`).join(''):'<span class="small mut">Holds its fruit.</span>'}</div></div>`;
 _tlC={k:key,h};return h}

/* ===================== wine keeps living in the bottle ===================== */
{const _bw=bottleWine;bottleWine=function(lid,o){const l=S.wine.lots.find(x=>x.id===lid);const snap=l?{c:JSON.parse(JSON.stringify(l.cuv)),srcs:JSON.parse(JSON.stringify(l.srcs)),A0:l.A,q:l.prof.q,cap:wineCap(l.cuv,l.prof),vint:l.vint,p:l.prof}:null;const r=_bw(lid,o);
 if(r.ok&&r.P&&snap){const W=r.P.wine;snap.c._vint=snap.c._vint||snap.vint;Object.assign(W,{c:snap.c,srcs:snap.srcs,A0:snap.A0,bm:S.month,q:snap.q,cap:snap.cap,exp:snap.p.exp,coh:snap.p.coh,def:wineDef(snap.c,snap.p).n,hue:hueName(snap.c,snap.p),phase:snap.p.phase&&snap.p.phase.k,sweet:sweetWord(snap.p,snap.c),aw:snap.p.aw});atlasAdd(snap.p,r.P.name)}return r}}
{const _sl=startLot;startLot=function(cid,L){const r=_sl(cid,L);if(r.ok&&r.lot){r.lot.cuv._vint=r.lot.vint;const pr=winePredict(r.lot.cuv,0,r.lot.srcs);r.lot.prof=pr.p;r.lot.J=pr.J}return r}}
function wineNow(P){const W=P.wine;if(!W||!W.c)return null;const A=W.A0+Math.max(0,S.month-W.bm);const p=wineProfile(W.c,W.srcs,A);p.q=W.q;p._src=W.srcs.map(s=>s.reg);p._A=A;const J=wineJudge(W.c,p,W.cap);return{p,J,A}}
function bottlesMonth(L){for(const P of S.products){if(!P.wine||!P.wine.c||P.stock<=0)continue;const N=wineNow(P);if(!N)continue;const W=P.wine,was=W.phase;
  P.pts=N.J.pts;P.prof=N.p;P.age=N.A;P.liq=wineColor(W.c,N.p);W.exp=N.p.exp;W.coh=N.p.coh;W.phase=N.p.phase.k;W.hue=hueName(W.c,N.p);if((S.month-W.bm)%6===0)P.notes=wineNotes(W.c,N.p,hashS(P.id)+S.month);
  if(was!==W.phase){if(W.phase==='peak')L.lines.push(`${P.name} has reached its peak: ${P.pts} points. The best moment to sell or show it.`);if(W.phase==='mature')L.lines.push(`${P.name} is mature now. Collectors will want it; the fruit is starting to fade.`);if(W.phase==='fading')L.lines.push(`${P.name} is past its best. Sell the last bottles soon.`)}}}
{const _wm=wineMonth;wineMonth=function(L){const up=_wm(L);try{bottlesMonth(L);for(const l of S.wine.lots)atlasAdd(l.prof,l.name)}catch(e){console.warn(e)}return up}}
/* experimental wines win the adventurous, seamless classics win the serious */
{const _su=segUtil;segUtil=function(P,seg){let u=_su(P,seg);const W=P.wine;if(W&&W.exp!=null){const ex=W.exp/100,co=(W.coh-55)/45;
  if(seg==='party')u*=1+ex*.5*(co>0?1:.4);if(seg==='tourist')u*=1+ex*.25;if(seg==='conn')u*=1+co*.25+(ex>.5&&co>.3?.2:0);if(seg==='lux')u*=1-ex*.3+(W.exp<25?.1:0);if(seg==='coll')u*=W.phase==='mature'?1.4:W.phase==='peak'?1.15:1;
  if(W.phase==='fading')u*=seg==='bargain'?1:.45;if(W.phase==='fresh'&&P.prof&&P.prof.tan>6)u*=seg==='conn'?.7:.85}
 if(P.badges&&P.badges.length)u*=1+Math.min(3,P.badges.length)*(seg==='conn'||seg==='coll'||seg==='lux'?.12:.05);
 if(P.back){const b=backScore(P);u*=seg==='conn'?1+b/600:seg==='tourist'?1+b/800:1}return u}}

/* ===================== the aroma atlas: every exceptional and wild note you have made ===================== */
function atlasAdd(p,by){if(!p||!p.tags)return;S.atlas=S.atlas||{};for(const t of p.tags){const a=aroOf(t);if((a.k==='x'||a.k==='w')&&!S.atlas[t]){S.atlas[t]={m:S.month,by};const n=Object.keys(S.atlas).length;if(n===10||n===25||n===50||n===80)setTimeout(()=>toast(`Aroma atlas: ${n} rare notes found`,'gold'),600)}}}
function atlasHTML(){S.atlas=S.atlas||{};const fams={};for(const [n,a] of Object.entries(ARO)){if(a.k!=='x'&&a.k!=='w')continue;(fams[a.f]=fams[a.f]||[]).push(n)}const got=Object.keys(S.atlas).length,all=Object.values(fams).reduce((a,x)=>a+x.length,0);
 return`<div class="card flat nogroup"><div class="row"><div class="sp"><div class="kick">Aroma atlas</div><div class="h3" style="margin:4px 0">${got} of ${all} rare notes</div><p class="small mut" style="margin:0">Exceptional notes taste of something real: mango, quince, wild strawberry. Wild notes smell of things nobody eats: petrol, wet stone, pencil shavings, leather. You only find them by experimenting.</p></div>${aroLegend()}</div>
 <div class="atlas">${Object.entries(fams).map(([f,L])=>`<div class="atf"><div class="kick" style="color:${AFAM[f].c}">${AFAM[f].n} · ${L.filter(n=>S.atlas[n]).length}/${L.length}</div><div class="alt">${L.map(n=>S.atlas[n]?aroChip(n,1,6).replace('class="aro','title="'+esc('Found in '+S.atlas[n].by+', '+monthLabel(S.atlas[n].m))+'" class="aro'):`<span class="aro alock">?</span>`).join('')}</div></div>`).join('')}</div></div>`}

/* ===================== why it sells, or doesn't ===================== */
{const _sm=salesMonth;salesMonth=function(L){const r=_sm(L);try{for(const P of S.products){P.hist=(P.hist||[]).concat([(L.soldBy&&L.soldBy[P.id])||0]).slice(-6)}}catch(e){}return r}}
function sellWhy(P){const out=[];const add=(lv,t,fix,go)=>out.push({lv,t,fix,go});const ch=P.ch||{};const door=hasM('cellardoor');const deals=(S.deals||[]).some(d=>d.pid===P.id)||(S.rdeals||[]).some(d=>d.pid===P.id);
 if(P.stock<=0&&P.mode!=='order')add(2,'Out of stock.','Bottle more',P.wine?'winery':'lab');
 const open=(ch.door&&door)||(ch.online&&S.site.pub)||(ch.shops&&S.shops.length);
 if(!open&&!deals)add(2,'Nowhere to buy it: no open channel carries it.','Open a cellar door, the website or a boutique','market');
 else{if(ch.online&&!S.site.pub)add(1,'Listed online, but your website is not live.','Publish the website','atelier');if(ch.door&&!door)add(0,'Set for the cellar door, but there is no cellar door yet.','Build one on the floor','floor')}
 const ref=refPrice(P),r=P.price/Math.max(1,ref);
 if(r>1.3)add(r>1.7?2:1,`Priced ${Math.round((r-1)*100)}% above what buyers expect (${fmt$(ref)}).`,'Lower the price','price');else if(r<.6)add(1,'So cheap it tells buyers it is ordinary. Luxury buyers walk past.','Raise the price','price');
 try{const pos=posOf(P);if(pos.k==='over'&&r<=1.3)add(1,'Connoisseurs think it is overpriced for the quality.','Make it better, or reprice','price')}catch(e){}
 if(P.pts&&P.pts<80)add(1,`At ${P.pts} points, few people go looking for it.`,'Make it better',P.wine?'winery':'lab');
 const sh=shelfOf(P);if(sh<45)add(1,`A plain bottle: shelf appeal ${sh}.`,'Redesign the bottle','atelier');
 if((P.mis||[]).length)add(1,'The label makes claims it cannot back up.','Fix the seals','atelier');
 if(S.per&&S.per.aw<18)add(1,'Few people know your house yet.','Post, advertise and enter competitions','aura');
 if(trendMult(P)<1&&S.trend&&S.trend.spirit!==P.spirit)add(0,'Not what is in vogue this season.','Make what is in fashion','island');
 const same=S.products.filter(x=>x!==P&&x.spirit===P.spirit&&x.stock>0).length;if(same>=3)add(0,`Competes with ${same} of your own ${SPIRITS[P.spirit].n.toLowerCase()} bottles.`,'Archive one','market');
 if(P.wine){const ph=P.wine.phase;if(ph==='fading')add(2,'Past its best: the fruit has faded.','Sell it off fast, or archive it','price');if(ph==='fresh'&&P.prof&&P.prof.tan>6)add(1,'Too young: closed and tannic. Hold it back a while.','Wait','');if(P.wine.exp>=50&&P.wine.coh<50)add(1,'Too strange for most: its flavours clash.','Rework the cuvée','winery')}
 if(!P.back)add(0,'No back label: buyers can\'t see how sweet it is, or what it goes with.','Design the back label','back');
 return out.sort((a,b)=>b.lv-a.lv)}
function sellState(P){const w=sellWhy(P);const h=P.hist||[];const last=h[h.length-1]||0,prev=h.length>1?h[h.length-2]:null;
 if(w.some(x=>x.lv>=2))return{k:'stop',n:'Not selling',w,last};if(w.filter(x=>x.lv>=1).length>=2||(prev!=null&&prev>8&&last<prev*.5))return{k:'slow',n:prev!=null&&last<prev*.5&&prev>8?'Sales falling':'Slow',w,last};return{k:'ok',n:last?`Selling · ${last}/mo`:'Ready',w,last}}
const sellPill=P=>{const s=sellState(P);const n=s.w.filter(x=>x.lv>=1).length;return`<span class="sellst ${s.k}">${s.k==='ok'?'●':'!'} ${esc(s.n)}${s.k!=='ok'&&n?` · ${n}`:''}</span>`};
function whyHTML(P){const s=sellState(P);const h=P.hist||[];const mx=Math.max(1,...h);return`<div class="card flat whybox ${s.k}"><div class="row"><div class="sp"><div class="kick">How it sells</div><div class="h3" style="margin:4px 0">${esc(s.n)}</div></div><div class="spark">${h.map(v=>`<i style="height:${4+v/mx*30}px" title="${v}"></i>`).join('')||'<span class="small mut">No sales yet</span>'}</div></div>
 ${s.w.length?s.w.map(x=>`<div class="whyrow l${x.lv}"><span class="dot"></span><span class="sp small">${esc(x.t)}</span>${x.fix?`<button class="btn xs ghost" data-act="sfix" data-v="${x.go}|${P.id}">${esc(x.fix)}</button>`:''}</div>`).join(''):'<p class="small mut" style="margin:6px 0 0">Nothing holds it back.</p>'}</div>`}
ACT.sfix=d=>{const [g,pid]=d.v.split('|');if(g==='price'){toast('Set the price just above, in this sheet','gold');const el=$('#sheet .bd input[type=range]');if(el)el.scrollIntoView({block:'center',behavior:'smooth'});return}if(g==='back'){openBack(pid);return}if(!g)return;closeSheet();tabs.market=tabs.market;go(g)};

/* ===================== annual awards and the badges they leave ===================== */
const AWD=[{k:'woty',n:'Wine of the Year',c:'#c9a35f',f:P=>!!P.wine,s:P=>P.pts,t:91},{k:'red',n:'Red of the Year',c:'#b3263e',f:P=>P.wine&&P.wine.style==='red',s:P=>P.pts,t:89},{k:'white',n:'White of the Year',c:'#e8c862',f:P=>P.wine&&P.wine.style==='white',s:P=>P.pts,t:89},
 {k:'spark',n:'Sparkling of the Year',c:'#f3e6b0',f:P=>P.spirit==='sparkling',s:P=>P.pts,t:89},{k:'pink',n:'Rosé & Orange of the Year',c:'#ea7a80',f:P=>P.wine&&['rose','orange'].includes(P.wine.style),s:P=>P.pts,t:87},{k:'sweet',n:'Sweet Wine of the Year',c:'#d9a43a',f:P=>P.wine&&P.wine.style==='sweet',s:P=>P.pts,t:89},
 {k:'daring',n:'Most Daring Wine',c:'#9fd0e2',f:P=>P.wine&&P.wine.exp>=50,s:P=>P.pts+(P.wine.coh-55)/3+P.wine.exp/10,t:90},{k:'aged',n:'Best Aged Release',c:'#c08a7a',f:P=>(P.age||0)>=48,s:P=>P.pts+Math.min(6,P.age/24),t:92},
 {k:'spirit',n:'Spirit of the Year',c:'#c98a3a',f:P=>!P.wine,s:P=>P.pts,t:91},{k:'value',n:'Best Value',c:'#93bfae',f:P=>P.pts>=85,s:P=>P.pts+(1-P.price/Math.max(1,refPrice(P)))*20,t:92},
 {k:'design',n:'Best Bottle Design',c:'#d99bb5',f:()=>true,s:P=>shelfOf(P)/1.05+8,t:86},{k:'box',n:'Gift Box of the Year',c:'#e0b85a',f:P=>!!P.box,s:P=>40+boxLux(P.box)*1.3+shelfOf(P)/5,t:86}];
const AWBY=Object.fromEntries(AWD.map(a=>[a.k,a]));AWBY.house={k:'house',n:'House of the Year',c:'#f6f0e4'};AWBY.bar={k:'bar',n:'Cocktail of the Year',c:'#e2765a'};AWBY.maker={k:'maker',n:'Winemaker of the Year',c:'#b886e0'};
function awardsYear(L,y){S.badges=S.badges||[];S.awardsY=S.awardsY||{};if(S.awardsY[y])return;const res=[];const ps=S.products.filter(P=>P.made>0&&P.pts);const r=srng(hashS(S.house+y));
 for(const A of AWD){const pool=ps.filter(P=>{try{return A.f(P)}catch(e){return false}});const thr=A.t+Math.min(4,y*.4)+(r()*3-1.5);const rv=pick(RIVALS).n;if(!pool.length){res.push({k:A.k,win:0,who:rv});continue}
  const best=pool.map(P=>[P,A.s(P)]).sort((a,b)=>b[1]-a[1])[0];const win=best[1]>=thr;res.push({k:A.k,win,who:win?best[0].name:rv,pid:best[0].id,sc:Math.round(best[1]),thr:Math.round(thr)});if(win)giveBadge(A.k,y,best[0],L)}
 const ck=(S.cocktails||[]).slice().sort((a,b)=>(b.sc||0)-(a.sc||0))[0];if(ck&&(ck.sc||0)>=88+r()*4){res.push({k:'bar',win:1,who:ck.name});giveBadge('bar',y,{id:null,name:ck.name},L)}else res.push({k:'bar',win:0,who:pick(RIVALS).n});
 const wins=res.filter(x=>x.win).length;if(res.filter(x=>x.win&&['woty','red','white','spark','pink','sweet','daring'].includes(x.k)).length>=3){giveBadge('maker',y,{id:null,name:S.house},L);res.push({k:'maker',win:1,who:S.house})}
 if(wins>=4||tierOf(S.prestige)>=4&&wins>=2){giveBadge('house',y,{id:null,name:S.house},L);res.push({k:'house',win:1,who:S.house})}
 S.awardsY[y]=res;L.lines.push(wins?`The Year ${y} awards: ${S.house} won ${wins} ${wins===1?'award':'awards'}.`:`The Year ${y} awards went to others this time.`);S.awardsUnread=1}
function giveBadge(k,y,P,L){const A=AWBY[k];const B={id:uid('B'),k,y,pid:P.id,name:P.name,n:A.n};S.badges.push(B);const pr=S.products.find(x=>x.id===P.id);if(pr){pr.badges=(pr.badges||[]).concat(B.id);pr.medals.push({m:A.n,y,n:'Annual awards'})}
 S.prestige+=k==='house'?120:k==='woty'||k==='maker'?80:40;S.followers+=k==='house'?6000:1800;addHeat(k==='house'?30:12);chron(`${A.n}, Year ${y}: ${P.name}`,'aw'+k+y)}
{const _nm=nextMonth;nextMonth=function(){const L=_nm();try{if(S.month>12&&(S.month-1)%12===0)awardsYear(L,yearOf(S.month)-1)}catch(e){console.error(e)}return L}}
function badgeSVG(B,sz=72){const A=AWBY[B.k]||{c:'#c9a35f',n:B.n};const id='bg'+(++_sid);const t=String(A.n).toUpperCase();
 return`<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" class="badge" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="r${id}" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff8e6"/><stop offset=".45" stop-color="${A.c}"/><stop offset="1" stop-color="${mixC(A.c,'#000000',.45)}"/></radialGradient><path id="p${id}" d="M18 50a32 32 0 1 1 64 0"/></defs>
 <path d="M34 78l-8 20 12-6 6 10 6-22zM66 78l8 20-12-6-6 10-6-22z" fill="${mixC(A.c,'#000000',.25)}"/><circle cx="50" cy="50" r="44" fill="url(#r${id})"/><circle cx="50" cy="50" r="38" fill="none" stroke="#0b1716" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="1.5 2.5"/><circle cx="50" cy="50" r="27" fill="#0b1716" fill-opacity=".82"/>
 <text font-family="DM Mono" font-size="${t.length>22?5.4:6.4}" letter-spacing=".8" fill="#0b1716"><textPath href="#p${id}" startOffset="50%" text-anchor="middle">${esc(t)}</textPath></text>
 <text x="50" y="49" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic" font-size="17" fill="${A.c}">Y${B.y}</text><text x="50" y="62" text-anchor="middle" font-family="DM Mono" font-size="5" letter-spacing="1.2" fill="#f6f0e4" opacity=".85">${esc(String(B.name||'').toUpperCase().slice(0,16))}</text></svg>`}
function honoursHTML(){S.badges=S.badges||[];const ys=Object.keys(S.awardsY||{}).map(Number).sort((a,b)=>b-a);S.awardsUnread=0;
 let h=`<p class="mut small nogroup">Each new year, the world's judges name the best of the year before: wine, red, white, sparkling, rosé and orange, sweet, the most daring wine, aged releases, spirits, value, design, gift boxes and cocktails. Win, and you keep a badge for ever. Put badges on your back labels, where they don't crowd the front.</p>`;
 h+=`<div class="card flat nogroup"><div class="row"><div class="sp"><div class="kick">The cabinet</div><div class="h3" style="margin:4px 0">${S.badges.length} ${S.badges.length===1?'badge':'badges'}</div></div><span class="small mut">Next awards: January of Year ${yearOf(S.month)+1}</span></div>${S.badges.length?`<div class="cabinet">${S.badges.slice().reverse().map(B=>`<div class="cab">${badgeSVG(B,92)}<div class="small"><b>${esc(B.n)}</b><div class="mut">${esc(B.name)} · Y${B.y}</div></div></div>`).join('')}</div>`:'<div class="empty">No badges yet. Make something the judges cannot ignore.</div>'}</div>`;
 h+=`<div class="sec"><h2 class="h2">The years</h2><span class="kick">${ys.length} ${ys.length===1?'ceremony':'ceremonies'}</span></div>`;
 h+=ys.length?ys.map(y=>`<div class="card flat"><div class="kick" style="margin-bottom:8px">Year ${y}</div>${S.awardsY[y].map(x=>`<div class="kv"><span>${esc((AWBY[x.k]||{}).n||x.k)}</span><span>${x.win?`<span class="tag b">Won</span> ${esc(x.who)}`:`<span class="mut">${esc(x.who)}</span>${x.sc?` <span class="small mut">· yours ${x.sc}, needed ${x.thr}</span>`:''}`}</span></div>`).join('')}</div>`).join(''):`<div class="empty">The first ceremony is in January of Year 2.</div>`;
 h+=`<div class="sec"><h2 class="h2">Aroma atlas</h2></div>`+atlasHTML();return h}

/* ===================== the back label ===================== */
const BTPL={classic:{n:'Classic',bg:'#f4ecd8',fg:'#1d1a14',ac:'#8a5a24',f:'Cormorant Garamond,serif'},modern:{n:'Modern',bg:'#0f1c1b',fg:'#f6f0e4',ac:'#c9a35f',f:'DM Mono,monospace'},minimal:{n:'Minimal',bg:'#ffffff',fg:'#111111',ac:'#111111',f:'Inter,sans-serif'},story:{n:'Story',bg:'#efe4cc',fg:'#2b2216',ac:'#7a3e22',f:'Bodoni Moda,serif'}};
const BSHOW=[['sweet','How sweet'],['notes','Tasting notes'],['grapes','Grapes'],['origin','Origin & vintage'],['pair','Goes with'],['serve','Serving'],['cellar','Drink window'],['story','A few words'],['abv','Alcohol & volume'],['badges','Badges'],['code','Barcode']];
function backInit(P){if(!P.back)P.back={tpl:'classic',bg:null,show:{sweet:1,notes:1,grapes:1,origin:1,pair:1,serve:1,cellar:1,story:0,abv:1,badges:1,code:1},badges:(P.badges||[]).slice(0,3),story:''};return P.back}
function backScore(P){const b=P.back;if(!b)return 0;const s=b.show;let v=0;for(const [k] of BSHOW)if(s[k])v+=7;v+=Math.min(3,(b.badges||[]).length)*6;if(b.story&&b.story.length>30&&s.story)v+=8;const n=BSHOW.filter(([k])=>s[k]).length;if(n>9)v-=6;return clamp(Math.round(v),0,100)}
function pairFor(P){if(!P.wine){const tg=(P.notes&&P.notes.nose)||'';return['Neat, slightly chilled','In a Daiquiri or an Old Fashioned']}const p=P.prof||{};const f={};(p.tags||[]).slice(0,8).forEach((t,i)=>{const a=aroOf(t).f;f[a]=(f[a]||0)+(8-i)});const top=Object.entries(f).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 const M={tropical:'Thai green curry, ceviche',citrus:'Oysters, grilled fish',mineral:'Oysters, sushi',orchard:'Roast chicken, soft cheese',stone:'Spiced crab, pork belly',red:'Duck, charcuterie',black:'Grilled lamb, aged beef',floral:'Moroccan tagine, lychee desserts',herbal:'Goat cheese, green salads',spice:'Barbecue, spiced dishes',pastry:'Lobster in butter, risotto',nut:'Aged cheese, roast poultry',oak:'Steak, mushrooms',earth:'Mushroom risotto, game',animal:'Venison, slow-cooked meat',smoke:'Smoked meats',dried:'Blue cheese, tarte tatin'};
 const out=[...new Set(top.slice(0,2).map(k=>M[k]).filter(Boolean))];if((p.sugar||0)>45)out.unshift('Blue cheese, fruit tarts');return out.slice(0,2)}
function serveFor(P){const st=P.wine?P.wine.style:'';return P.spirit==='sparkling'?'6–8°C, in a tulip glass':st==='white'?'8–11°C':st==='rose'?'8–10°C':st==='orange'?'12–14°C':st==='sweet'?'8–10°C, a small glass':st==='red'?((P.prof&&P.prof.tan>5)?'16–18°C. Decant for an hour':'14–16°C'):'Room temperature, neat or on one large ice cube'}
function drinkWindow(P){const W=P.wine;if(!W||!W.aw)return null;const born=W.bm-(W.A0||0);const a=yearOf(born+Math.round(W.aw*.35)),b=yearOf(born+Math.round(W.aw*1.3));return a===b?`Year ${a}`:`Years ${a} to ${b}`}
function backSVG(P,o={}){const b=backInit(P),T=BTPL[b.tpl]||BTPL.classic;const bg=b.bg||T.bg,fg=T.fg,ac=T.ac,F=T.f;const cw=/Mono/.test(F)?.6:/Inter/.test(F)?.53:.44;const s=b.show;const W=240,lines=[];let y=30;const tx=(t,o2={})=>{const fs=o2.fs||8.6;const fw=(String(t).replace(/&[a-z]+;/g,'x').length)*fs*((o2.f||F).includes('Mono')?.62:/Inter/.test(o2.f||F)?.53:.46)+(o2.ls||0)*String(t).length;const el=`<text x="${o2.x||W/2}" y="${y}" text-anchor="${o2.a||'middle'}" font-family="${o2.f||F}" font-size="${fs}" ${fw>W-44?`textLength="${W-44}" lengthAdjust="spacingAndGlyphs"`:''} ${o2.it?'font-style="italic"':''} ${o2.b?'font-weight="700"':''} letter-spacing="${o2.ls||0}" fill="${o2.c||fg}" ${o2.op?`opacity="${o2.op}"`:''}>${t}</text>`;y+=o2.gap||fs*1.45;return el};
 let g='';g+=tx(esc(S.house.toUpperCase()),{fs:7,ls:2.4,f:'DM Mono',c:ac,gap:15});g+=tx(esc(P.name),{fs:17,it:1,gap:14});
 const def=P.wine?(P.wine.def||WSTYLE[P.wine.style].n):SPIRITS[P.spirit].n;g+=tx(esc(def)+(P.wine&&P.wine.vint?` · Y${P.wine.vint}`:''),{fs:7.6,op:.75,gap:16});
 if(s.sweet&&P.wine){const p=P.prof||{};const g2=p.sugar||0;const pos=g2<=4?0:g2<=12?1:g2<=45?2:g2<=100?3:4;const lab=['DRY','OFF-DRY','MEDIUM','SWEET','LUSCIOUS'];g+=`<g transform="translate(30 ${y})">${lab.map((l,i)=>`<rect x="${i*37}" y="0" width="34" height="5" rx="2.5" fill="${i===pos?ac:fg}" opacity="${i===pos?1:.15}"/><text x="${i*37+17}" y="14" text-anchor="middle" font-family="DM Mono" font-size="4.8" letter-spacing=".6" fill="${fg}" opacity="${i===pos?1:.55}">${l}</text>`).join('')}</g>`;y+=26}
 if(s.notes){const tg=(P.prof&&P.prof.tags||[]).slice(0,6);if(tg.length){g+=tx('IN THE GLASS',{fs:6,ls:2,f:'DM Mono',c:ac,gap:11});const sp=tg.map(t=>{const a=aroOf(t);const c=a.k==='x'||a.k==='w'?mixC((AFAM[a.f]||AFAM.stone).c,fg,.35):fg;return`<tspan fill="${c}" ${a.k?'font-weight="700"':''} ${a.k==='w'?'font-style="italic"':''}>${esc(t)}</tspan>`});const h1=sp.slice(0,3).join(', '),h2=sp.slice(3).join(', ');const nl=x=>x.replace(/<[^>]+>/g,'').length*9.4*cw*1.08;g+=`<text x="${W/2}" y="${y}" text-anchor="middle" font-family="${F}" font-size="9.4" ${nl(h1)>W-44?`textLength="${W-44}" lengthAdjust="spacingAndGlyphs"`:''}>${h1}</text>`;y+=12;if(h2){g+=`<text x="${W/2}" y="${y}" text-anchor="middle" font-family="${F}" font-size="9.4" ${nl(h2)>W-44?`textLength="${W-44}" lengthAdjust="spacingAndGlyphs"`:''}>${h2}</text>`;y+=12}y+=4}
  else if(P.notes){g+=tx(esc(String(P.notes.nose).slice(0,60)),{fs:8,it:1})}}
 const fit=(t,fs,max)=>{const w=String(t).length*fs*cw;return w>max?`textLength="${max}" lengthAdjust="spacingAndGlyphs"`:''};
 const kv=(k,v)=>{const lw=k.length*5.6*.62+k.length*1.4+10;g+=`<text x="26" y="${y}" font-family="DM Mono" font-size="5.6" letter-spacing="1.4" fill="${ac}">${k}</text><text x="${W-26}" y="${y}" text-anchor="end" font-family="${F}" font-size="8.4" fill="${fg}" ${fit(v,8.4,W-52-lw)}>${esc(v)}</text>`;y+=12.5};
 if(s.grapes&&P.wine&&P.wine.c){const c=P.wine.c,tot=c.blend.reduce((a,x)=>a+x.pct,0)||1;kv('GRAPES',c.blend.map(x=>`${VAR[x.v].n.split(' ')[0]} ${Math.round(x.pct/tot*100)}%`).join(' · ').slice(0,44))}
 if(s.origin)kv('ORIGIN',P.wine?(P.wine.regs||[]).map(r=>(REG[r]||{}).n).filter(Boolean).join(', ').slice(0,40)||S.island:S.island);
 if(s.pair)kv('GOES WITH',pairFor(P).join(' · ').slice(0,70));if(s.serve)kv('SERVE',serveFor(P).slice(0,44));
 if(s.cellar){const d=drinkWindow(P);if(d)kv('DRINK',d)}
 if(s.story&&b.story){y+=2;const words=String(b.story).split(/\s+/);let line='';const out=[];for(const w of words){if((line+' '+w).length>46){out.push(line);line=w}else line=(line?line+' ':'')+w}if(line)out.push(line);out.slice(0,4).forEach(l=>{g+=tx(esc(l),{fs:8.2,it:1,gap:11})});y+=3}
 const bd=(s.badges?(b.badges||[]).map(id=>(S.badges||[]).find(x=>x.id===id)).filter(Boolean):[]).slice(0,14);const meds=s.badges?(P.medals||[]).filter(m=>m.n!=='Annual awards').slice(0,Math.max(0,16-bd.length)):[];
 if(bd.length||meds.length){const n=bd.length+meds.length,room=W-44;/* badges fit themselves: they shrink, then overlap like coins on a table */let w=Math.max(24,Math.min(34,(room-(n-1)*6)/n));let st=w+6;if(n*w+(n-1)*6>room)st=n>1?(room-w)/(n-1):0;const x0=W/2-(st*(n-1)+w)/2;g+=`<g transform="translate(0 ${y})">${bd.map((B,i)=>`<g transform="translate(${x0+i*st} 0)">${inner2(badgeSVG(B,w)).replace('<svg','<g').replace('</svg>','</g>')}</g>`).join('')}${meds.map((m,i)=>{const x=x0+(bd.length+i)*st+w/2;const c=/Gold|Double|Best/.test(m.m)?'#d9b25a':/Silver/.test(m.m)?'#c8ccd0':'#c08a5a';return`<circle cx="${x}" cy="${w/2}" r="${w/2-1}" fill="${c}" stroke="${bg}" stroke-width="1.4"/><circle cx="${x}" cy="${w/2}" r="${w/2-5}" fill="none" stroke="#0b1716" stroke-opacity=".35" stroke-dasharray="1 2"/><text x="${x}" y="${w/2+2}" text-anchor="middle" font-family="DM Mono" font-size="5" fill="#0b1716">${esc(String(m.m).toUpperCase().slice(0,10))}</text><text x="${x}" y="${w/2+9}" text-anchor="middle" font-family="DM Mono" font-size="4" fill="#0b1716">Y${m.y}</text>`}).join('')}</g>`;y+=w+8}
 const H=Math.max(y+(s.abv||s.code?40:14),220);let foot='';if(s.abv)foot+=`<text x="26" y="${H-26}" font-family="DM Mono" font-size="6.4" letter-spacing="1" fill="${fg}">${(P.prof&&P.prof.abv)||(P.f&&P.f.abv)||40}% VOL · ${P.wine&&FORMATS[P.wine.fmt||'std']?Math.round(FORMATS[P.wine.fmt||'std'].L*1000):700} ML</text><text x="26" y="${H-16}" font-family="DM Mono" font-size="5" letter-spacing="1" fill="${fg}" opacity=".7" textLength="${W-26-90}" lengthAdjust="spacingAndGlyphs">${P.wine?'GROWN AND BOTTLED':'DISTILLED AND BOTTLED'} BY ${esc(S.house.toUpperCase())}, ${esc(S.island.toUpperCase())}</text>`;
 if(s.code){const r=srng(hashS(P.id));foot+=`<g transform="translate(${W-74} ${H-40})">${Array.from({length:26},(_,i)=>`<rect x="${i*1.9}" y="0" width="${r()>.5?1.2:.6}" height="20" fill="${fg}"/>`).join('')}<text x="24" y="28" text-anchor="middle" font-family="DM Mono" font-size="4.6" fill="${fg}">${String(hashS(P.id)).slice(0,12)}</text></g>`}
 return`<svg viewBox="0 0 ${W} ${H}" class="backsvg" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" rx="6" fill="${bg}"/><rect x="8" y="8" width="${W-16}" height="${H-16}" rx="3" fill="none" stroke="${ac}" stroke-opacity=".45" stroke-width=".8"/>${g}${foot}</svg>`}
let BK=null;
function openBack(pid){const P=S.products.find(x=>x.id===pid);if(!P)return;backInit(P);BK={pid};closeSheet();const el=document.createElement('div');el.className='studio bstudio';el.id='bstudio';$('#app').appendChild(el);bkRender();blip('glass')}
function bkRender(){const el=$('#bstudio');const P=BK&&S.products.find(x=>x.id===BK.pid);if(!el||!P)return;const b=P.back;const tk=el.querySelector('.tools');const st=tk?tk.scrollTop:0;const D=designById(P.design);
 const mine=(S.badges||[]).filter(B=>B.pid===P.id||['house','maker','bar'].includes(B.k));
 el.innerHTML=`<div class="shd"><button class="x" data-act="bkclose" aria-label="Close">✕</button><div class="sp"><div class="kick">Back label</div><div class="h3">${esc(P.name)}</div></div><button class="btn xs brass" data-act="bkclose">Done</button></div>
 <div class="stage bkstage"><div class="bkpair"><div class="bkb">${D?bottleThumb(D,P.liq):''}<div class="kick" style="text-align:center;margin-top:8px">Front</div></div><div class="bkl">${backSVG(P)}<div class="kick" style="text-align:center;margin-top:8px">Back</div></div></div></div>
 <div class="tools"><div class="card flat" style="margin-bottom:14px"><div class="row"><div class="sp"><div class="kick">Buyer trust</div><div class="small mut">Clear facts help connoisseurs and visitors decide. Too much clutter hurts.</div></div><b class="pts" style="font-size:34px">${backScore(P)}</b></div></div>
 <div class="kick" style="margin-bottom:8px">Style</div><div class="chips" style="margin-bottom:12px">${Object.entries(BTPL).map(([k,T])=>`<button class="chip ${b.tpl===k?'on':''}" data-act="bktpl" data-v="${k}">${T.n}</button>`).join('')}</div>
 <div class="kick" style="margin-bottom:8px">Paper</div><div class="chips" style="margin-bottom:12px">${[null,...S.brand.pal,'#f4ecd8','#ffffff','#1c2a28','#2b1a22'].map(c=>`<button class="chip sw ${b.bg===c?'on':''}" data-act="bkbg" data-v="${c||''}" title="${c?c:'Template paper'}"><i style="background:${c||BTPL[b.tpl].bg}"></i></button>`).join('')}</div>
 <div class="kick" style="margin-bottom:8px">On the label</div><div class="chips" style="margin-bottom:12px">${BSHOW.filter(([k])=>P.wine||!['sweet','grapes','cellar'].includes(k)).map(([k,n])=>`<button class="chip ${b.show[k]?'on':''}" data-act="bkshow" data-v="${k}">${n}</button>`).join('')}</div>
 <div class="kick" style="margin-bottom:8px">Badges <span class="mut">· tap to add · they shrink and overlap to fit</span></div>${mine.length?`<div class="bkbadges">${mine.map(B=>`<button class="bkbd ${b.badges.includes(B.id)?'on':''}" data-act="bkbadge" data-v="${B.id}">${badgeSVG(B,58)}<span class="small">${esc(B.n)} · Y${B.y}</span></button>`).join('')}</div>`:`<p class="small mut">No badges for this bottle yet. Competition medals show on their own; the annual awards add badges.</p>`}
 <div class="kick" style="margin:12px 0 8px">A few words</div><textarea class="field" id="bkStory" maxlength="200" rows="3" placeholder="Where it grew, who picked it, why it tastes this way.">${esc(b.story||'')}</textarea></div>`;
 const t2=el.querySelector('.tools');t2.scrollTop=st;const ta=$('#bkStory');ta.oninput=()=>{b.story=ta.value;b.show.story=ta.value.trim()?1:b.show.story;const l=el.querySelector('.bkl');l.innerHTML=backSVG(P)+'<div class="kick" style="text-align:center;margin-top:8px">Back</div>'}}
ACT.bkclose=()=>{$('#bstudio')?.remove();const pid=BK&&BK.pid;BK=null;save();if(pid)ACT.product({v:pid})};
ACT.bktpl=d=>{const P=S.products.find(x=>x.id===BK.pid);P.back.tpl=d.v;P.back.bg=null;blip('tap');bkRender()};ACT.bkbg=d=>{const P=S.products.find(x=>x.id===BK.pid);P.back.bg=d.v||null;bkRender()};
ACT.bkshow=d=>{const P=S.products.find(x=>x.id===BK.pid);P.back.show[d.v]=P.back.show[d.v]?0:1;blip('tap');bkRender()};
ACT.bkbadge=d=>{const P=S.products.find(x=>x.id===BK.pid);const a=P.back.badges,i=a.indexOf(d.v);if(i>=0)a.splice(i,1);else if(a.length<14)a.push(d.v);else{toast('Fourteen badges is a full label');return}blip('tap');bkRender()};

/* ===================== the product sheet and the market show it all ===================== */
{const _p=ACT.product;ACT.product=d=>{_p(d);const P=S.products.find(x=>x.id===d.v);const bd=$('#sheet .bd');if(!P||!bd)return;let h='';
 if(P.wine&&P.wine.c){const N=wineNow(P);if(N){const p=N.p;h+=`<div class="card flat pwine"><div class="row" style="gap:16px;align-items:flex-start"><div class="sp"><div class="kick">In the bottle now · ${ageTxt(N.A)}</div><div class="h3" style="margin:4px 0">${esc(P.wine.def||'')}</div><div class="chips"><span class="tag ${p.phase.k==='peak'?'b':p.phase.k==='fading'?'c':''}">${p.phase.n}</span><span class="tag">${sweetWord(p,P.wine.c)}</span><span class="tag">${esc(P.wine.hue||'')}</span><span class="tag">${N.J.kind}</span></div><p class="small mut" style="margin:6px 0 0">${esc(p.phase.d)}</p></div></div><div style="margin-top:10px">${layersHTML(p)}</div><div style="margin-top:10px">${wsTimeline(P.wine.c,P.wine.srcs).replace(/<div class="wtlev">[\s\S]*$/,'')}</div></div>`}}
 h+=whyHTML(P);
 h+=`<div class="card flat pback"><div class="row" style="gap:14px"><div class="pbk">${P.back?backSVG(P):`<div class="empty small" style="margin:0">No back label</div>`}</div><div class="sp"><div class="kick">Back label</div><p class="small mut" style="margin:4px 0 10px">Sweetness, notes, pairings, the drink window and your badges, on the back where they don't crowd the front.</p><button class="btn sm brass" data-act="bkopen" data-v="${P.id}">${P.back?'Edit the back label':'Design the back label'}</button>${P.back?`<div class="small mut" style="margin-top:8px">Buyer trust ${backScore(P)}</div>`:''}</div></div></div>`;
 if(P.badges&&P.badges.length)h+=`<div class="card flat"><div class="kick" style="margin-bottom:8px">Badges</div><div class="cabinet">${P.badges.map(id=>(S.badges||[]).find(b=>b.id===id)).filter(Boolean).map(B=>`<div class="cab">${badgeSVG(B,64)}<div class="small"><b>${esc(B.n)}</b><div class="mut">Y${B.y}</div></div></div>`).join('')}</div></div>`;
 bd.insertAdjacentHTML('beforeend',`<div class="pdeep">${h}</div>`)}}
ACT.bkopen=d=>openBack(d.v);
function marketHealth(){const ps=S.products.filter(P=>P.made>0||P.stock>0);if(!ps.length)return'';const st=ps.map(P=>[P,sellState(P)]);const bad=st.filter(x=>x[1].k!=='ok');
 return`<div class="card flat nogroup mhealth"><div class="row"><div class="sp"><div class="kick">How your bottles sell</div><div class="h3" style="margin:4px 0">${bad.length?`${bad.length} of ${ps.length} need attention`:'Everything is moving'}</div></div><div class="chips">${['ok','slow','stop'].map(k=>`<span class="sellst ${k}">${st.filter(x=>x[1].k===k).length} ${k==='ok'?'fine':k==='slow'?'slow':'stuck'}</span>`).join('')}</div></div>
 ${bad.slice(0,5).map(([P,s])=>`<button class="whyrow l${s.k==='stop'?2:1} wide" data-act="product" data-v="${P.id}"><span class="dot"></span><b>${esc(P.name)}</b><span class="sp small mut">${esc(s.w[0]?s.w[0].t:'')}</span><span class="small brass">Open →</span></button>`).join('')}</div>`}
AFTER.push(()=>{try{const v=$('#views .view:last-child');if(!v||!S)return;if(view==="market"&&(tabs.market||'products')==='products'&&!v.querySelector('.mhealth')){const tb=v.querySelector('.stag')||v;const first=tb.querySelector('.list');if(first)first.insertAdjacentHTML('beforebegin',marketHealth())}
 v.querySelectorAll('button.item[data-act="product"]').forEach(b=>{if(b.querySelector('.sellst'))return;const P=S.products.find(x=>x.id===b.dataset.v);if(P){const m=b.querySelector('.m');(m||b).insertAdjacentHTML('beforeend',sellPill(P))}})}catch(e){console.warn(e)}});
addTabs('aura',Object.assign([['honours',()=>'Honours'+(S.awardsUnread?' ●':''),()=>honoursHTML()]],{base:'perception'}));

/* ===================== bottle designs: made for a drink, and a neck collar ===================== */
const FORK=()=>[...SPKEYS.filter(k=>!['wine','sparkling'].includes(k)),'wine','sparkling'];
function dSorted(sp){return S.designs.slice().sort((a,b)=>((b.for||[]).includes(sp)?1:0)-((a.for||[]).includes(sp)?1:0))}
const forTag=(D,sp)=>(D.for||[]).includes(sp)?' ✓':'';
{const _et=edTools;edTools=function(){let h=_et();if(!ED||ED.kind!=='bottle'||ED.mode!=='shape')return h;const C=ED.C;C.for=C.for||[];const K=C.collar||{};
 h+=`<div class="kick" style="margin:16px 0 8px">Made for</div><div class="chips">${FORK().map(k=>`<button class="chip ${C.for.includes(k)?'on':''}" data-act="edfor" data-v="${k}">${SPIRITS[k].n}</button>`).join('')}</div><p class="mut small" style="margin:6px 0 0">Bottling shows the designs made for each drink first.</p>
 <div class="kick" style="margin:16px 0 8px">Neck collar</div><div class="chips">${[['','None'],['plain','Plain band'],['year','With the year'],['house','With the house']].map(([k,n])=>`<button class="chip ${(K.k||'')===k?'on':''}" data-act="edcollar" data-v="${k}">${n}</button>`).join('')}</div>${K.k?`<div class="chips" style="margin-top:8px">${[...S.brand.pal,'foil-gold','foil-silver','#b3263e','#1c2a28'].map(c=>`<button class="chip sw ${K.c===c?'on':''}" data-act="edcollarc" data-v="${c}"><i style="background:${String(c).startsWith('foil')?(c==='foil-gold'?'#d9b25a':'#c8ccd0'):c}"></i></button>`).join('')}</div>`:''}`;return h}}
ACT.edfor=d=>{const a=ED.C.for=ED.C.for||[];const i=a.indexOf(d.v);if(i>=0)a.splice(i,1);else a.push(d.v);edRender()};
ACT.edcollar=d=>{edPush();ED.C.collar=d.v?{k:d.v,c:(ED.C.collar&&ED.C.collar.c)||S.brand.pal[2]}:null;edRender()};ACT.edcollarc=d=>{edPush();ED.C.collar.c=d.v;edRender()};
{const _bs=bottleSVG;bottleSVG=function(D,o={}){const g=_bs(D,o);const K=D&&D.collar;if(!K||!K.k||!D.shape||D.shape.length<4)return g;const p1=D.shape[1],p2=D.shape[2];const y=p1[0]+(p2[0]-p1[0])*.35,hw=p1[1]+(p2[1]-p1[1])*.35+1.5,h=Math.max(12,(p2[0]-p1[0])*.22);const foil=String(K.c).startsWith('foil');const fill=foil?`url(#${K.c})`:K.c;
 const txt=K.k==='year'?'Y'+yearOf(S.month):K.k==='house'?S.house.toUpperCase().slice(0,14):'';const tc=foil?'#0b1716':mixC(K.c,'#ffffff',.7);
 const band=`${foil?foilDefs():''}<path d="M${100-hw} ${y}Q100 ${y+3} ${100+hw} ${y}V${y+h}Q100 ${y+h+3} ${100-hw} ${y+h}Z" fill="${fill}"/><path d="M${100-hw} ${y+1.5}Q100 ${y+4.5} ${100+hw} ${y+1.5}" stroke="#fff" stroke-opacity=".3" fill="none" stroke-width=".8"/>${txt?`<text x="100" y="${y+h/2+3}" text-anchor="middle" font-family="DM Mono" font-size="${Math.min(7,h*.5)}" letter-spacing="1.4" fill="${tc}">${esc(txt)}</text>`:''}`;
 const i=g.lastIndexOf('</svg>');return g.slice(0,i)+band+g.slice(i)}}
{const _bc=bottleCostOf;bottleCostOf=function(D){return _bc(D)+(D&&D.collar&&D.collar.k?(String(D.collar.c).startsWith('foil')?.45:.2):0)}}
{const _ds=designScore;designScore=function(C,kind){const r=_ds(C,kind);if(kind==='bottle'&&C.collar&&C.collar.k){r.s=Math.min(100,r.s+4)}return r}}

/* ===================== a magazine for the daring ===================== */
MAGS.push({id:'feral',n:'Feral',d:'Natural, wild and daring wines. Flavours nobody expected.',focus:'wild',f:3,bg:'#1a1424',fg:'#f2e6ff',ac:'#9fd0e2',font:"'Bodoni Moda',serif"});MAGBY.feral=MAGS[MAGS.length-1];MAGHEAD.wild=['Wines that taste of somewhere else','Petrol, flint and other pleasures','The new wild ones','Skin, clay and nerve'];
{const _mp=magPick;magPick=function(M){if(M.focus==='wild')return S.products.filter(p=>p.wine&&p.made>0&&p.wine.exp>=45).map(p=>[p,p.pts+(p.wine.coh-55)/4+p.wine.exp/12]);return _mp(M)}}

/* ===================== the creator: choose the drinks you start with ===================== */
const START_COL={rum:'#c98a3a',agave:'#93bfae',gin:'#cfe3da',whisky:'#a8733f',arrack:'#e4c78c',liqueur:'#d99bb5',vodka:'#e8eef0',brandy:'#b8652a',absinthe:'#9bb87a',wine:'#b3263e',sparkling:'#f3e6b0'};
const startCost=k=>k==='wine'?12500:k==='sparkling'?32500:Math.round((SPIRITS[k].licence||15000)/2);
function startIcon(k){const c=START_COL[k]||'#c9a35f';const glass=k==='wine'?`<path d="M22 14h16q1 14-8 18q-9-4-8-18z" fill="${c}" opacity=".9"/><path d="M30 32v12M24 46h12" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`:k==='sparkling'?`<path d="M26 10h8l-1 22q-3 3-6 0z" fill="${c}" opacity=".85"/><circle cx="30" cy="18" r="1" fill="#0b1716"/><circle cx="29" cy="24" r=".8" fill="#0b1716"/><path d="M30 33v11M25 46h10" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`:`<path d="M27 10h6v7q5 3 5 9v18q0 2-2 2H24q-2 0-2-2V26q0-6 5-9z" fill="${c}" opacity=".85"/><rect x="26" y="6" width="8" height="5" rx="1" fill="${c}"/>`;return`<svg viewBox="0 0 60 56"><circle cx="30" cy="28" r="26" fill="none" stroke="${c}" stroke-opacity=".5"/>${glass}</svg>`}
{const _cr=creator;creator=function(){_cr();CR.picks=['rum']}}
{const _crr=crRender;crRender=function(){_crr();if(!CR||CR.step!==2)return;const el=$('#creator .bd');if(!el)return;const P=CR.picks;const extra=P.slice(1).reduce((a,k)=>a+startCost(k),0);
 el.innerHTML=`<div class="kick">II · What you make</div><div class="h1" style="margin:10px 0 10px">Choose what<br>you start with.</div><p class="mut" style="margin:0 0 18px;max-width:560px">Up to three. The first is on the house; each one after it costs its licence at half price. Wine gives you a cellar and grapes from the world's great regions.</p>
 <div class="crpick">${[...SPKEYS.filter(k=>!['wine','sparkling'].includes(k)),'wine','sparkling'].map(k=>{const i=P.indexOf(k);const SP=SPIRITS[k];return`<button class="opt crp ${i>=0?'on':''}" data-act="crs" data-v="${k}"><div class="ic">${startIcon(k)}</div><div class="sp"><b style="font-size:16px">${k==='wine'?'Wine':k==='sparkling'?'Sparkling wine':SP.n}</b><div class="small mut">${k==='wine'?'Red, white, rosé, orange and sweet. Grapes, skins, wood and time.':k==='sparkling'?'Champagne-style bubbles, tank or pét-nat. Includes still wine.':esc(SP.d)}</div><div class="small brass" style="margin-top:4px">${i===0?'First pick · free':i>0?'Pick '+(i+1)+' · '+fmt$(startCost(k)):fmt$(startCost(k))+' as an extra'}</div></div>${i>=0?`<span class="crn">${i+1}</span>`:''}</button>`}).join('')}</div>
 <p class="small mut" style="margin-top:14px">You open with <b class="brass">${fmt$(90000-extra)}</b>. Everything else can be licensed later.</p>`}}
ACT.crs=d=>{const P=CR.picks;const i=P.indexOf(d.v);if(i>=0){if(P.length>1)P.splice(i,1)}else{if(P.length>=3){toast('Three to start. Remove one first.');return}const extra=P.slice(1).reduce((a,k)=>a+startCost(k),0)+(P.length?startCost(d.v):0);if(90000-extra<20000){toast('That leaves too little to start with');return}P.push(d.v)}blip('tap');crRender()};
Object.defineProperty(SPIRITS,'undefined',{value:{n:'Wine'},enumerable:false});
{const _cn=ACT.crnext;ACT.crnext=()=>{if(!CR||CR.step!==3){_cn();return}const picks=CR.picks.slice();const sps=picks.filter(k=>k!=='wine'&&k!=='sparkling');CR.spirit=sps[0]||'rum';_cn();if(!S)return;
 S.licences=sps.slice();if(!sps.length)S.recipes=[];for(const k of sps.slice(1))S.recipes.push(Object.assign(newRecipe(k),{name:'House '+SPIRITS[k].n}));
 const extra=picks.slice(1).reduce((a,k)=>a+startCost(k),0);S.money-=extra;
 if(picks.includes('wine')||picks.includes('sparkling')){wInit();S.wine.lic.still=true;if(picks.includes('sparkling')){S.wine.lic.sparkling=true;S.wine.cave=S.wine.cave||2000}
  const c=newCuvee(picks.includes('sparkling')&&!picks.includes('wine')?'sparkling':'white');c.name=picks.includes('sparkling')&&!picks.includes('wine')?'House Brut':'House White';S.wine.cuvees.push(c);if(picks.includes('wine')&&picks.includes('sparkling')){const s=newCuvee('sparkling');s.name='House Brut';S.wine.cuvees.push(s)}}
 S.startPicks=picks;saveNow();try{rail()}catch(e){}render(true)}}

/* ===================== magazines, full screen on the desktop ===================== */
function magDesk(){const st=$('#studio');const sc=$('#magpages');if(!st||!sc||st.classList.contains('magx'))return;st.classList.add('magx');
 st.insertAdjacentHTML('beforeend',`<button class="magnav prev" data-act="magp" data-v="-1" aria-label="Previous page">←</button><button class="magnav next" data-act="magp" data-v="1" aria-label="Next page">→</button><div class="magdots">${[...sc.children].map((_,i)=>`<button data-act="magto" data-v="${i}" class="${i?'':'on'}" aria-label="Page ${i+1}"></button>`).join('')}</div><div class="maghint">← → to turn · scroll to read · Esc to close</div>`);
 const upd=()=>{const i=Math.round(sc.scrollLeft/sc.clientWidth);st.querySelectorAll('.magdots button').forEach((b,j)=>b.classList.toggle('on',j===i));st.querySelector('.magnav.prev').disabled=i===0;st.querySelector('.magnav.next').disabled=i>=sc.children.length-1};sc.addEventListener('scroll',upd,{passive:true});upd()}
ACT.magp=d=>{const sc=$('#magpages');if(sc)sc.scrollBy({left:sc.clientWidth*(+d.v),behavior:'smooth'})};ACT.magto=d=>{const sc=$('#magpages');if(sc)sc.scrollTo({left:sc.clientWidth*(+d.v),behavior:'smooth'})};
{const _rm=ACT.readmag;ACT.readmag=d=>{_rm(d);magDesk()}}
document.addEventListener('keydown',e=>{if(!$('#magpages'))return;const k=e.key;if(k==='ArrowRight'||k==='PageDown'&&e.shiftKey){e.preventDefault();e.stopImmediatePropagation();ACT.magp({v:1})}else if(k==='ArrowLeft'){e.preventDefault();e.stopImmediatePropagation();ACT.magp({v:-1})}else if(k==='Escape'){e.preventDefault();e.stopImmediatePropagation();ACT.closemag()}},true);
/* the eight (now nine) magazines read the same way */
ACT.readmag2=d=>{const [mid,no]=String(d.v).split('|');const list=S.press.issues.filter(i=>i.mag===mid);const I=no?list.find(i=>i.no===+no):list[list.length-1];if(!I)return;const M=MAGBY[mid];
 const pg=(inner,bg=M.bg,fg=M.fg)=>`<section style="flex:none;width:100%;height:100%;scroll-snap-align:start;overflow-y:auto;background:${bg};color:${fg}">${inner}</section>`;
 const head=(k,t)=>`<div style="font-family:'DM Mono';font-size:11px;letter-spacing:.26em;text-transform:uppercase;color:${M.ac}">${k}</div><div style="font-family:${M.font};font-size:52px;line-height:1.02;margin:10px 0 22px">${t}</div>`;
 const body=s=>`<p style="font-family:'Cormorant Garamond',serif;font-size:22px;line-height:1.45;margin:0 0 16px">${s}</p>`;
 const quote={cover:'The bottle everyone will be talking about this year.',feature:'A house that knows exactly what it is doing.',mention:'Worth seeking out.'};
 const pages=[pg(`<div class="magcov">${magCover(I)}</div>`),pg(head(`${esc(M.n)} · issue ${I.no}`,esc(I.head))+body(`${esc(M.d)} This issue: ${I.men.length?I.men.map(m=>esc(m.name)).join(', ')+', and the houses chasing them.':'the houses everyone is watching, led by '+esc(I.rival)+'.'}`))];
 for(const m of I.men){const P=S.products.find(p=>p.id===m.id);const D=P&&designById(P.design);const N=P&&P.wine&&P.wine.c?wineNow(P):null;
  pages.push(pg(`<div class="magart"><div class="magbot">${D?bottleThumb(D,P.liq):''}</div><div>${head(m.k==='cover'?'Cover story':m.k==='feature'?'Feature':'Spotted',esc(m.name))}${body('“'+quote[m.k]+'”')}${P?body(`${esc(S.house)}, ${esc(S.island)}. ${P.pts?P.pts+' points. ':''}${N?esc(wineDef(P.wine.c,N.p).n)+', '+esc(N.p.phase.n.toLowerCase())+'. ':''}${P.notes?esc(P.notes.nose):''}`):''}${N?`<div class="magaro">${N.p.tags.slice(0,6).map((t,i)=>aroChip(t,1,i)).join('')}</div>`:''}</div></div>`))}
 pages.push(pg(head('Also this issue',esc(I.rival))+body(`${esc(I.rival)} keeps the pressure on. Next ${M.f===1?'month':M.f===2?'issue':'quarter'}: who will be on the cover?`)));
 pages.push(pg(`<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center"><div style="font-family:${M.font};font-size:64px;letter-spacing:.12em">${esc(M.n.toUpperCase())}</div><div style="font-family:'DM Mono';font-size:11px;letter-spacing:.26em;margin-top:10px;opacity:.7">${esc(M.d)}</div>${list.length>1?`<div class="magback">${list.slice(-8).reverse().map(x=>`<button data-act="readmag2" data-v="${mid}|${x.no}" class="${x===I?'on':''}">${magCover(x)}<span>No. ${x.no}</span></button>`).join('')}</div>`:''}</div>`));
 $('#studio')?.remove();closeModal&&!$('#modal').hidden&&closeModal();const el=document.createElement('div');el.className='studio';el.id='studio';el.innerHTML=`<div class="shd" style="position:absolute;top:0;left:0;right:0;z-index:2;pointer-events:none"><button class="x" data-act="closemag" aria-label="Close" style="pointer-events:auto;background:rgba(11,23,22,.6)">✕</button><span class="sp"></span><span class="kick" id="magpg" style="background:rgba(11,23,22,.6);padding:6px 10px;border-radius:99px">1 / ${pages.length}</span></div><div id="magpages" style="flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none">${pages.join('')}</div>`;$('#app').appendChild(el);
 const sc=$('#magpages');sc.addEventListener('scroll',()=>{const i=Math.round(sc.scrollLeft/sc.clientWidth)+1;$('#magpg').textContent=`${i} / ${pages.length}`},{passive:true});blip('glass');magDesk()};

/* ===================== machines on the floor never touch ===================== */
{const _ma=machArt;machArt=function(lk,w,h){let a=_ma(lk,w,h);if(lk==='rack')a=a.replace(/rx="([\d.]+)"/g,(m,v)=>`rx="${Math.max(2,+v-2.6).toFixed(2)}"`);return`<g transform="translate(${(w*.05).toFixed(2)} ${(h*.05).toFixed(2)}) scale(.9)">${a}</g>`}}
