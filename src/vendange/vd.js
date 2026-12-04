/* ===================================================================
   VENDANGE · a wine domaine in France
   Built on the Saltglass engine (every wine, press, award, design and
   marketing system), turned into a wine-only game set in France: harder
   competition, flavour compounds, a barrel programme, special methods,
   a vineyard and cellar calendar, cellars, vintage charts, en primeur.
   =================================================================== */
const VD_SAVE='vendange-save-v1';
/* ---------- wine only: no distillery, no still house ---------- */
['floor','lab'].forEach(k=>{const i=DESKUI.SECTIONS.indexOf(k);if(i>=0)DESKUI.SECTIONS.splice(i,1)});DESKUI.NAMES.island='Domaine';
for(const id of ['proof','highball']){const i=MAGS.findIndex(M=>M.id===id);if(i>=0)MAGS.splice(i,1)}
{const i=AWD.findIndex(a=>a.k==='spirit');if(i>=0)AWD.splice(i,1)}
/* ---------- France ---------- */
const HOME={bordeaux:{n:'Bordeaux',v:'Saint-Julien',d:'Gravel banks by the Gironde. Cabernet and Merlot, châteaux and classed growths. The most crowded market in wine.',money:150000,terr:['gravel','clay'],grapes:['cabernet','merlot','cabfranc','sauvignon','semillon']},
 burgundy:{n:'Bourgogne',v:'Meursault',d:'Tiny walled vineyards, Pinot Noir and Chardonnay. Every slope has a name and a price.',money:130000,terr:['limestone','clay'],grapes:['pinotnoir','chardonnay','gamay']},
 champagne:{n:'Champagne',v:'Aÿ',d:'Chalk, cold and patience. Bubbles that take years in the dark.',money:160000,terr:['chalk','limestone'],grapes:['chardonnay','pinotnoir','meunier'],spark:1},
 loire:{n:'Loire',v:'Vouvray',d:'The garden of France. Chenin, Sauvignon, Cabernet Franc, tuffeau caves.',money:110000,terr:['tuffeau','flint'],grapes:['chenin','sauvignon','cabfranc']},
 rhone:{n:'Rhône',v:'Tain-l\'Hermitage',d:'Granite slopes in the north, galets in the south. Syrah, Grenache, Viognier.',money:120000,terr:['granite','galets'],grapes:['syrah','grenache','viognier']},
 alsace:{n:'Alsace',v:'Riquewihr',d:'Half-timbered villages under the Vosges. Riesling, Gewurztraminer, Pinot Gris.',money:115000,terr:['granite','limestone'],grapes:['riesling','gewurz','pinotgris','muscat']}};
const TERR_FR={limestone:{n:'Limestone slope',d:'Calcaire under thin soil: finesse, tension, a salty finish.',mods:{salt:.6,citrus:.4},acid:.8,fit:['chardonnay','pinotnoir','riesling','sauvignon','chenin','cabfranc']},
 clay:{n:'Clay and limestone',d:'Argilo-calcaire: power, dark fruit, a long life.',mods:{fruit:.4,earth:.5},acid:.2,fit:['merlot','pinotnoir','chardonnay','cabfranc','grenache']},
 gravel:{n:'Gravel bank',d:'Graves: warm stones, drainage, Cabernet\'s favourite.',mods:{earth:.4,spice:.3},acid:.1,fit:['cabernet','merlot','cabfranc','sauvignon','semillon']},
 chalk:{n:'Chalk',d:'Craie: pure, cold, mineral. The heart of Champagne.',mods:{salt:.8,citrus:.5},acid:1,fit:['chardonnay','pinotnoir','meunier']},
 tuffeau:{n:'Tuffeau',d:'Soft yellow limestone: Chenin with honey and acid.',mods:{floral:.4,citrus:.4},acid:.7,fit:['chenin','cabfranc','sauvignon']},
 flint:{n:'Silex',d:'Flint over clay: smoke and gunflint in the glass.',mods:{smoke:.5,salt:.4},acid:.6,fit:['sauvignon','chenin','chardonnay']},
 granite:{n:'Granite terrace',d:'Steep granite: perfume, pepper, violets.',mods:{floral:.6,spice:.5},acid:.4,fit:['syrah','viognier','riesling','gamay','gewurz']},
 galets:{n:'Galets roulés',d:'Round river stones that keep the sun\'s heat all night.',mods:{fruit:.6,spice:.4},acid:-.2,fit:['grenache','syrah','viognier']}};
Object.keys(TERR).forEach(k=>delete TERR[k]);Object.assign(TERR,TERR_FR);
Object.assign(TERRNOTE,{limestone:['wet stone',.9],clay:['old-vine depth',.6],gravel:['graphite',.8],chalk:['chalk',1.1],tuffeau:['honey',.5],flint:['gunflint',1],granite:['violet',.6],galets:['garrigue',.8]});
function vdHome(){return(S&&S.vd&&HOME[S.vd.home])?S.vd.home:'burgundy'}
function vdApplyHome(){const k=vdHome(),H=HOME[k],R=REG[k];Object.assign(REG.island,{n:'Your domaine',c:'France',hemi:'N',q:R.q,pm:R.pm,vars:[...new Set(H.grapes.concat(R.vars))],mods:R.mods,acid:R.acid,d:`Your own vines in ${H.n}.`,ice:R.ice,noble:R.noble})}
/* ---------- the creator ---------- */
{const _cr=creator;creator=function(){_cr();CR.home=CR.home||'burgundy';CR.picks=['wine'];CR.island=HOME[CR.home].v}}
crRender=function(){const el=$('#creator');if(!el)return;const s=CR.step;let b='';
 if(s===0)b=`<div class="vdsplash"><div class="vdmark">${vdMark(120)}</div><div class="disp vdtitle">VENDANGE</div><div class="kick" style="margin-top:12px">A wine domaine in France</div><p class="notebox" style="margin:34px auto 0;max-width:460px;font-size:21px">Hundreds of houses, some three centuries old, and every critic already has a favourite. Nobody is waiting for you. Make a wine they cannot ignore.</p></div>`;
 if(s===1)b=`<div class="kick">I · The domaine</div><div class="h1" style="margin:10px 0 22px">Name your<br>domaine.</div><input class="field" id="crH" maxlength="24" placeholder="Domaine…" value="${esc(CR.house)}"><div class="chips" style="margin-top:10px">${['Domaine Aubert','Château Lescure','Clos des Merles','Maison Vasseur','Domaine de la Brume','Clos Sainte-Agathe'].map(n=>`<button class="chip" data-act="crh" data-v="${n}">${n}</button>`).join('')}</div><div class="kick" style="margin:26px 0 8px">The village</div><input class="field" id="crI" maxlength="24" value="${esc(CR.island)}">`;
 if(s===2)b=`<div class="kick">II · The region</div><div class="h1" style="margin:10px 0 12px">Where are<br>your vines?</div><p class="mut" style="margin:0 0 18px;max-width:620px">Your region decides your grapes, your soils, your neighbours and your rivals. You can buy grapes from anywhere, but your own vines grow here.</p><div class="vdreg">${Object.entries(HOME).map(([k,H])=>`<button class="opt vdr ${CR.home===k?'on':''}" data-act="crhome" data-v="${k}"><div class="sp"><b style="font-size:19px">${H.n}</b><div class="small mut" style="margin:4px 0">${esc(H.d)}</div><div class="small brass">${H.grapes.map(v=>VAR[v].n).join(' · ')} · ${H.terr.map(t=>TERR[t].n).join(', ')}</div><div class="small" style="margin-top:4px">Start with ${fmt$(H.money)}${H.spark?' and a sparkling licence':''}</div></div></button>`).join('')}</div>`;
 if(s===3)b=`<div class="kick">III · The mark</div><div class="h1" style="margin:10px 0 22px">Choose a<br>starting mark.</div><div class="vdmarks">${Array.from({length:MARK_KINDS.length},(_,i)=>i).map(i=>`<button data-act="crl" data-v="${i}" class="${CR.logo===i?'on':''}">${canvasSVG(markKind(i,CR.house||'Domaine',VDPAL))}</button>`).join('')}</div>`;
 el.innerHTML=`<div class="bd">${b}</div><div class="ft">${s?`<button class="btn ghost" data-act="crback">Back</button>`:''}<button class="btn brass sp" data-act="crnext">${s===0?'Begin':s===3?'Open the domaine':'Next'}</button></div>`;
 const h=$('#crH');if(h)h.oninput=()=>{CR.house=h.value};const i=$('#crI');if(i)i.oninput=()=>{CR.island=i.value}};
const VDPAL=['#1a0c10','#f3ead9','#c7a15a','#7a2433'];
ACT.crhome=d=>{CR.home=d.v;CR.island=HOME[d.v].v;CR.picks=HOME[d.v].spark?['wine','sparkling']:['wine'];blip('tap');crRender()};
ACT.crback=()=>{if(CR.step>0){CR.step--;crRender()}};
{const _cn=ACT.crnext;ACT.crnext=()=>{if(CR.step===1){CR.house=(CR.house||'').trim()||'Domaine Aubert';CR.island=(CR.island||'').trim()||HOME[CR.home].v}if(CR.step===3){CR.picks=HOME[CR.home].spark?['wine','sparkling']:['wine'];if(CR.logo==null)CR.logo=0}
 const fin=CR.step===3;const home=CR.home,logo=CR.logo,village=CR.island;if(fin){CR.step=3}_cn();if(fin&&S){S.vd={home,tasting:0,cellar:'cave',crew:0,hand:0,care:{},primeur:[],v:1};S.money=HOME[home].money;S.brand.pal=VDPAL.slice();const L=markKind(logo||0,S.house,VDPAL);S.brand.logo={w:200,h:200,bg:L.bg,els:L.els};S.island=village;vdApplyHome();
  S.wine.cuvees.forEach(c=>{c.blend=c.style==='sparkling'?c.blend:bl([[HOME[home].grapes[c.style==='white'?HOME[home].grapes.findIndex(v=>VAR[v].c==='w'):0]||'chardonnay',100]])});
  for(const t of HOME[home].terr){S.wine.plots.push({id:uid('V'),terr:t,v:HOME[home].grapes.find(v=>TERR[t].fit.includes(v))||HOME[home].grapes[0],age:60,health:1,planted:S.month})}
  S.wine.land=Math.max(S.wine.land||0,6);saveNow();render(true)}}}
/* ---------- your vines: one harvest a year, in September ---------- */
vineMonth=function(L){const W=S.wine;const mo=(S.month-1)%12+1;let spoil=0;for(const v in W.stock){if(W.stock[v]>0)spoil+=W.stock[v]*VAR[v].kg*.5;W.stock[v]=0}if(spoil>50){S.money+=Math.round(spoil);L.lines.push(`Unpressed estate grapes went to the cooperative for ${fmt$(spoil)}.`)}
 const y=yearOf(S.month);const care=vdCare(y);
 for(const p of W.plots){p.age++;const late=['cabernet','grenache','syrah','chenin'].includes(p.v)?10:9;if(p.age>=36&&mo===late){const base=plotYield(p);const f=care.yieldF*(care.frost?.5:1)*(care.mildew?.7:1);const kg=Math.round(base*f);W.stock[p.v]=(W.stock[p.v]||0)+kg;L.lines.push(`Vendange on the ${TERR[p.terr].n.toLowerCase()}: ${fmtN(kg)} kg of ${VAR[p.v].n}${care.frost?' (the spring frost took half)':''}${care.mildew?' (mildew took its share)':''}. Press them this month.`);chron(`First vendange: ${VAR[p.v].n}`,'wharvest')}}
 for(const p of W.parcels){p.age++;if(harvestOpen(p.reg,S.month)&&!harvestOpen(p.reg,S.month-1)){const kg=Math.round(3200*vintQ(p.reg,y));W.stock[p.v]=(W.stock[p.v]||0)+kg;L.lines.push(`Harvest in ${REG[p.reg].n}: ${fmtN(kg)} kg of your own ${VAR[p.v].n}.`)}}};
/* ---------- the vineyard calendar: the work of a year ---------- */
const VTASK=[{k:'prune',n:'Pruning (la taille)',m:[1,2],cost:450,d:'Cut each vine back to a few buds. Skip it and the vines overcrop: more grapes, thinner wine.'},
 {k:'frost',n:'Frost watch',m:[4],cost:700,d:'Candles and wind machines on April nights. One frost without them can take half the crop.'},
 {k:'spray',n:'Treatments against mildew',m:[5,6,7],cost:300,d:'Copper and sulphur through the wet months. Skipped in a wet year, mildew comes.'},
 {k:'leaf',n:'Leaf removal (effeuillage)',m:[6],cost:350,d:'Open the canopy to the sun: riper fruit, less green pepper, more petrol in Riesling. In a heatwave, sunburn.'},
 {k:'green',n:'Green harvest',m:[7],cost:400,d:'Cut a third of the bunches before véraison: less wine, much more concentration.'},
 {k:'soil',n:'Ploughing and compost',m:[11,12],cost:300,d:'Living soil, deeper roots: steadier vines and a truer taste of the place.'}];
function vdCareY(y){S.vd.care[y]=S.vd.care[y]||{};return S.vd.care[y]}
function vdCare(y){const C=(S.vd&&S.vd.care&&S.vd.care[y])||{};const n=(S.wine.plots||[]).length||1;let q=.5,yieldF=1;if(C.prune)q+=.1;else{yieldF*=1.2;q-=.12}if(C.green){yieldF*=.7;q+=.16}if(C.leaf)q+=.06;if((C.spray||0)>=2)q+=.04;if(C.soil)q+=.06;
 const wx=vintWx('island',y);const frost=!C.frost&&srng(hashS(S.house+'frost'+y))()<.22;const mildew=wx.rain>.6&&(C.spray||0)<2;if(mildew)q-=.15;if(C.leaf&&wx.heat>.55)q-=.08;return{q:clamp(q,0,1),yieldF,frost,mildew,C}}
function vdTasksNow(){const mo=(S.month-1)%12+1;const C=vdCareY(yearOf(S.month));return VTASK.filter(t=>t.m.includes(mo)).map(t=>({t,done:t.k==='spray'?(C.sprayM||[]).includes(mo):!!C[t.k]}))}
ACT.vtask=d=>{const t=VTASK.find(x=>x.k===d.v);if(!t)return;const n=Math.max(1,S.wine.plots.length);const cost=t.cost*n;if(S.money<cost){toast('Not enough money','bad');return}S.money-=cost;const C=vdCareY(yearOf(S.month));const mo=(S.month-1)%12+1;if(t.k==='spray'){C.sprayM=(C.sprayM||[]).concat(mo);C.spray=(C.spray||0)+1}else C[t.k]=1;blip('ok');toast(`${t.n}: done on ${n} plot${n>1?'s':''}.`,'gold');refresh()};
ACT.vcrew=()=>{S.vd.crew=!S.vd.crew;blip('tap');refresh()};
function crewMonth(L){if(!S.vd.crew||!S.wine.plots.length)return;const C=vdCareY(yearOf(S.month));const mo=(S.month-1)%12+1;let cost=900;for(const {t,done} of vdTasksNow()){if(done)continue;if(t.k==='green'&&!S.vd.crewGreen)continue;if(t.k==='leaf'&&!S.vd.crewLeaf)continue;cost+=t.cost*S.wine.plots.length;if(t.k==='spray'){C.sprayM=(C.sprayM||[]).concat(mo);C.spray=(C.spray||0)+1}else C[t.k]=1}S.money-=cost;L.lines.push(`Vineyard crew: this month's work done for ${fmt$(cost)}.`)}
/* estate wines carry the year's care */
{const _wj=wineJudge;wineJudge=function(c,p,cap){const J=_wj(c,p,cap);if(c.blend.some(b=>b.src==='estate')||(p._src||[]).includes('island')){const care=vdCare(c._vint||yearOf(S.month));const b=(care.q-.5)*9;J.total=clamp(J.total+b,0,100);J.pts=Math.round(50+J.total/2);J.word=ptsWord(J.pts);J.care=+care.q.toFixed(2)}return J}}

/* ---------- a crowded France: harder to be noticed ---------- */
NEED.splice(0,NEED.length,0,84,88,91,94,97);SNEED.splice(0,SNEED.length,0,0,7,22,48,90);
{const _pm=pressMonth;pressMonth=function(L){const Pr=(worldInit(),S.press);const b=Pr.stand||0;_pm(L);const g=(Pr.stand||0)-b;if(g>0)Pr.stand=+(b+g*.65).toFixed(2)}}
{const _su=segUtil;segUtil=function(P,seg){return _su(P,seg)*.8}}
const FR_REG=['bordeaux','burgundy','champagne','loire','rhone','alsace'];
vHouses=(function(){let C=null;return function(){if(C&&C.seed===S.wine.seed)return C.list;wInit();const r=srng(S.wine.seed+991);const R=()=>r();const pk=a=>a[Math.floor(R()*a.length)];
 const others=RKEYS.filter(k=>k!=='island'&&!FR_REG.includes(k));const tiers=[].concat(Array(9).fill(5),Array(16).fill(4),Array(26).fill(3),Array(26).fill(2),Array(23).fill(1));const used=new Set();const list=[];
 tiers.forEach((t,i)=>{const fr=R()<.62;let reg=fr?FR_REG[Math.floor(R()*FR_REG.length)]:others[Math.floor(R()*others.length)];if(t===5&&i<6)reg=['burgundy','champagne','bordeaux','burgundy','bordeaux','rhone'][i];const N=NAMEP[REG[reg].c]||NAMEP.France;
  let name='';for(let k=0;k<30;k++){const w=pk(N.w);const pre=pk(N.pre);name=(pre?pre+' ':'')+w+(N.suf?pk(N.suf):'');if(!used.has(name))break;name+=' '+pk(['Père & Fils','Frères','Aîné','Héritiers'])}used.add(name);
  const sp=reg==='champagne'?'sparkling':reg==='tokaj'||reg==='niagara'?'sweet':null;const phil=sp==='sparkling'?'bubbles':pk(t>=4?['classic','classic','reductive','opulent','modern']:t===1?['modern','opulent','modern']:['classic','modern','natural','opulent','reductive']);
  list.push({id:'H'+i,name,reg,tier:t,phil,spec:sp,maker:pk(N.f)+' '+pk(N.l),since:1650+Math.floor(R()*330)+(t<=2?120:0),q:[0,74,84,89.5,93.5,96.2][t]+R()*2,seed:Math.floor(R()*1e9)})});
 C={seed:S.wine.seed,list};return list}})();
Object.assign(NAMEP.France,{pre:['Château','Domaine','Clos','Maison','Domaine du','Château de'],w:NAMEP.France.w.concat(['Lafleur-Ardent','Grand-Puy','la Vougeraie','Montrachet-Haut','Pichon-Lys','des Lambrays','la Conseillante','Haut-Bailly','Saint-Ours','Bonnes-Mares','la Gaffelière','Cos-Rivière','Corton-Vieil','Vosne-Lys','Romanée-Belle','Clos-Vougeot Ancien'])});

/* ===================== flavour compounds: the chemistry under the notes ===================== */
`walnut|nut|3|x;curry leaf|spice|3|w;maple syrup|nut|3|x;fino sherry|nut|3|w;baked apple|orchard|3|x;box hedge|herbal|1|w;peach skin|stone|1|;rotten egg|flaw|2|f;coffee|oak|3|x;candied cherry|red|3|x;smoky clove|smoke|3|w;wildflower honey|nut|3|x`.split(';').forEach(s=>{const [n,f,L,k]=s.split('|');ARO[n]={f,L:+L,k:k||''}});
const CMP=[{k:'iaa',n:'Isoamyl acetate',cls:'Ester',note:'banana',alt:'pear drop',fade:.5},{k:'eh',n:'Ethyl hexanoate',cls:'Ester',note:'green apple',fade:.6},
 {k:'3mh',n:'3-Mercaptohexanol',cls:'Thiol',note:'grapefruit',alt:'passionfruit',fade:.5},{k:'4mmp',n:'4-MMP',cls:'Thiol',note:'box hedge',alt:'blackcurrant leaf',fade:.4},
 {k:'lin',n:'Linalool',cls:'Terpene',note:'orange blossom',alt:'lavender',fade:1.4},{k:'ger',n:'Geraniol',cls:'Terpene',note:'rose',fade:1.4},{k:'rot',n:'Rotundone',cls:'Sesquiterpene',note:'black pepper',fade:3},
 {k:'ibmp',n:'IBMP',cls:'Pyrazine',note:'green bell pepper',fade:4},{k:'dam',n:'β-Damascenone',cls:'Norisoprenoid',note:'baked apple',alt:'wildflower honey',grow:1},{k:'tdn',n:'TDN',cls:'Norisoprenoid',note:'petrol',grow:1.4},{k:'ion',n:'β-Ionone',cls:'Norisoprenoid',note:'violet',fade:2},
 {k:'wl',n:'Whisky lactone',cls:'Oak lactone',note:'coconut',fade:2.5},{k:'van',n:'Vanillin',cls:'Oak phenol',note:'vanilla',fade:2.5},{k:'gua',n:'Guaiacol',cls:'Oak phenol',note:'smoke',fade:3},{k:'fur',n:'Furfural',cls:'Toast',note:'toast',alt:'salted caramel',fade:2},{k:'eug',n:'Eugenol',cls:'Oak phenol',note:'clove',fade:3},
 {k:'dia',n:'Diacetyl',cls:'Ketone',note:'butter',fade:1.2},{k:'sot',n:'Sotolon',cls:'Lactone',note:'curry leaf',alt:'walnut',grow:1.2},{k:'ald',n:'Acetaldehyde',cls:'Aldehyde',note:'fino sherry',alt:'bruised apple',grow:.6},{k:'gnl',n:'γ-Nonalactone',cls:'Lactone',note:'peach skin',alt:'apricot',grow:.5},
 {k:'dms',n:'Dimethyl sulphide',cls:'Sulphur',note:'truffle',alt:'black olive',grow:1.5},{k:'h2s',n:'Thiols of reduction',cls:'Sulphur',note:'struck match',alt:'rotten egg',fade:1},
 {k:'4ep',n:'4-Ethylphenol',cls:'Brettanomyces',note:'barnyard',alt:'smoky clove',grow:.8},{k:'ea',n:'Ethyl acetate',cls:'Volatile acidity',note:'nail polish',grow:.6}];
const GR={sauvignon:{'3mh':1.6,'4mmp':1.5,ibmp:1.2},colombard:{'3mh':1.3},chenin:{'3mh':.8,dam:.5},riesling:{tdn:1.4,lin:.7,dam:.6},gewurz:{ger:1.8,lin:1},muscat:{lin:2,ger:1.2},torrontes:{lin:1.5,ger:1},viognier:{lin:.8,gnl:.8},albarino:{lin:.6},syrah:{rot:1.6,ion:.8},gruner:{rot:1.2},cabernet:{ibmp:1.3},cabfranc:{ibmp:1.5},malbec:{ion:1.2},nebbiolo:{ion:.8,dam:.6},pinotnoir:{ion:.5,dam:.5},merlot:{ibmp:.5},chardonnay:{dam:.4},semillon:{gnl:.6},grenache:{dam:.5},blaufrank:{rot:.7}};
const FOREST={allier:{n:'Allier',d:'Tight grain: fine, sweet oak, vanilla.',wl:.6,van:1.1,eug:.8,tan:.8},troncais:{n:'Tronçais',d:'The finest grain in France. Discreet, silky.',wl:.5,van:1,eug:.7,tan:.6},vosges:{n:'Vosges',d:'Cool forest: spicy, firm.',wl:.6,van:.8,eug:1.1,tan:1},limousin:{n:'Limousin',d:'Wide grain: lots of tannin. Cognac\'s oak.',wl:.4,van:.7,eug:1,tan:1.6},american:{n:'American',d:'Quercus alba: coconut and dill, loud.',wl:2.2,van:1.2,eug:.6,tan:.9},hungarian:{n:'Hungarian',d:'Zemplén oak: spice, a little sweetness.',wl:.8,van:.9,eug:1.2,tan:1.1}};
const TOAST={light:{n:'Light',van:.6,gua:.2,fur:.4,wl:1.2},medium:{n:'Medium',van:1.2,gua:.6,fur:1,wl:1},mplus:{n:'Medium plus',van:1.3,gua:1,fur:1.4,wl:.8},heavy:{n:'Heavy',van:.9,gua:1.8,fur:1.3,wl:.6}};
const OAKV=['newoak','barrique','american','foudre','acacia'];
function compounds(p,c,srcs,A){const L={};const tot=c.blend.reduce((a,b)=>a+b.pct,0)||1;const set=(k,v)=>{L[k]=(L[k]||0)+v};
 c.blend.forEach(b=>{const w=b.pct/tot,G=GR[b.v]||{};for(const k in G)set(k,G[k]*w*1.3)});
 const T=c.temp||16,H=c.harvest,hot=(p.wx&&p.wx.heat)||0,cool=T<=14;const care=c.blend.some(b=>b.src==='estate')?vdCare(c._vint||yearOf(S.month)):null;
 set('iaa',(cool?1.4:T<=18?.7:.25)+(c.carb?1.6:0)+(c.yeast==='aromatic'?.9:0));set('eh',cool?1.1:.5);
 if(L['3mh'])L['3mh']*=(1+Math.min(1.2,(c.skin||0)*.25))*(c.yeast==='aromatic'?1.7:1);if(L['4mmp'])L['4mmp']*=(c.yeast==='aromatic'?1.4:1)*(H==='early'?1.3:1);
 if(L.ibmp)L.ibmp*=(H==='early'?1.8:H==='ripe'?.9:.4)*(hot<-.3?1.6:hot>.4?.6:1)*(care&&care.C.leaf?.55:1);if(L.tdn)L.tdn*=(1+Math.max(0,hot))*(care&&care.C.leaf?1.4:1);if(L.rot)L.rot*=hot<-.2?1.6:hot>.4?.6:1;
 set('dam',.5+(H==='late'||H==='noble'?.7:0)+(c.meth&&c.meth.appass?.8:0));
 if(OAKV.includes(c.vessel)&&(c.months||0)>0){const F=FOREST[c.forest||(c.vessel==='american'?'american':'allier')]||FOREST.allier,Ts=TOAST[c.toast||'medium'];const nw=(c.newpct!=null?c.newpct:c.vessel==='newoak'||c.vessel==='american'?100:c.vessel==='barrique'?30:10)/100;const big=c.vessel==='foudre'?.25:c.bsize==='puncheon'?.6:c.bsize==='piece'?.95:1;const tm=Math.min(1.6,(c.months||0)/12);const k=nw*big*tm;
  set('wl',F.wl*Ts.wl*k*1.6);set('van',F.van*Ts.van*k*1.7);set('gua',Ts.gua*k*1.4);set('fur',Ts.fur*k*1.3);set('eug',F.eug*k*1.3);p.tan=+(p.tan+F.tan*k*.8).toFixed(2)}
 if((c.mlf||0)>0)set('dia',(c.mlf/100)*1.6*(c.lees>=4?.5:1));
 const ox=(c.meth&&c.meth.voile?3:0)+((c._miss||0)*.6)+(c.vessel==='amphora'?.3:0)+(c.meth&&c.meth.microox?.4:0);set('ald',ox);set('sot',(c.meth&&c.meth.voile?2.6:0)+(H==='noble'?.9:0)+(c.meth&&c.meth.mutage?.5:0));set('gnl',(H==='noble'?1.2:0)+(c.meth&&c.meth.appass?.7:0)+(c.meth&&c.meth.paille?.9:0));
 const red=(c.lees||0)>=5&&!OAKV.includes(c.vessel)||c.yeast==='burgundy';set('h2s',red?1.2+(c.lees||0)*.08:.2);if(c.meth&&c.meth.microox)L.h2s*=.4;set('dms',.15);
 if(c.yeast==='wild'&&c.so2==='low'&&(c.months||0)>10&&p.red>.4)set('4ep',.8+(c.months-10)/14);set('ea',(T>=28?(T-27)*.35:0)+((c._miss||0)*.5)+(c.so2==='low'?.2:0));
 /* time: fresh compounds fade, aged ones grow */
 const aw=Math.max(8,p.aw||30);for(const C of CMP){if(!L[C.k])continue;if(C.fade)L[C.k]*=Math.exp(-A/(aw*C.fade));if(C.grow)L[C.k]*=1+Math.min(2.5,A/(aw*(1/C.grow)))*.8}
 if(L.dms)L.dms*=1+Math.min(3,A/30);if(L.h2s&&A>18)L.h2s*=.6;
 return Object.fromEntries(Object.entries(L).map(([k,v])=>[k,+v.toFixed(2)]))}
/* the hook into the flavour engine: compounds above threshold become notes, methods change the wine */
function deepHook(p,c,srcs,A,add,tw){if(!c||!c.blend)return;const M=c.meth||{};
 if(M.appass){p.abv=+(p.abv+2).toFixed(1);p.body=+(p.body+1.4).toFixed(2);p.aw=Math.round(p.aw*1.3);add('raisin',.8);add('fig',.7);add('chocolate',.5);add('kirsch',.5)}
 if(M.paille){p.sugar=(p.sugar||0)+90;add('dried apricot',.8);add('honey',.7);add('candied citrus',.6)}
 if(M.cryo){p.sugar=(p.sugar||0)+45;p.acid=+(p.acid+.6).toFixed(2);add('ripe tropical fruit',.5)}
 if(M.saignee&&c.style==='red'){p.body=+(p.body+.6).toFixed(2);p.tan=+(p.tan+.8).toFixed(2);add('black cherry',.4)}
 if(M.extmac&&c.style==='red'){p.aw=Math.round(p.aw*1.2);p.harsh=Math.max(0,(p.harsh||0)-.6);add('dried rose',.4);add('tobacco',.3)}
 if(M.microox){p.tan=+(p.tan*.85).toFixed(2);p.aw=Math.round(p.aw*.8);p.harsh=Math.max(0,(p.harsh||0)-.8)}
 if(M.mutage){p.sugar=(p.sugar||0)+95;p.abv=16.5;p.aw=Math.round(p.aw*2);add('prune',.7);add('coffee',.6);add('raisin',.6)}
 const L=compounds(p,c,srcs,A);p.cmp=L;
 for(const C of CMP){const v=L[C.k]||0;if(v<1)continue;const w=Math.min(1.5,.35+Math.log2(v)*.45);const n=C.alt&&v>2.2?C.alt:C.note;if(C.k==='h2s'&&v>2.4){add('rotten egg',(v-2.4)*.8);continue}if(C.k==='4ep'&&v>2)add('barnyard',.4);add(n,w)}}
{const _wd=wineDef;wineDef=function(c,p){const M=c.meth||{};if(M.voile&&c.style!=='red')return{n:'Vin jaune · sous voile',d:'Aged for years under a veil of yeast, never topped up: walnut, curry, sherry. The Jura way.'};if(M.mutage)return{n:'Vin doux naturel',d:'Fermentation stopped with grape spirit: sweet, strong, made to last decades.'};if(M.paille)return{n:'Vin de paille',d:'Grapes dried on straw mats for months: honey and dried fruit.'};if(M.appass&&c.style==='red')return{n:'Appassimento red',d:'Grapes dried before pressing: big, raisined, velvety.'};if(M.cryo)return{n:'Cryoextraction',d:'Grapes frozen in the winery and pressed: sweetness without noble rot.'};return _wd(c,p)}}
const METH=[{k:'appass',n:'Appassimento',at:'harvest',d:'Dry the grapes for weeks before pressing. More alcohol, body and raisin.',for:['red','white']},{k:'paille',n:'Vin de paille',at:'harvest',d:'Dry white grapes on straw for months. A sweet, honeyed wine.',for:['sweet','white']},{k:'cryo',n:'Cryoextraction',at:'harvest',d:'Freeze the grapes and press them frozen: concentrated sweetness.',for:['sweet']},
 {k:'saignee',n:'Saignée',at:'skins',d:'Bleed off some juice early: the red that stays is deeper.',for:['red']},{k:'extmac',n:'Extended maceration',at:'skins',d:'Leave the new wine on its skins for weeks after fermentation: silkier tannin, longer life.',for:['red']},
 {k:'microox',n:'Micro-oxygenation',at:'elevage',d:'A slow stream of oxygen: softer tannin, earlier drinking, less reduction.',for:['red','white','orange']},{k:'voile',n:'Sous voile',at:'elevage',d:'Never top up the barrel; let a veil of yeast grow. Needs two years or more.',for:['white','orange']},{k:'mutage',n:'Mutage',at:'elevage',d:'Stop the fermentation with spirit to keep the sugar. A fortified sweet wine.',for:['red','sweet','white']}];
function cmpHTML(p){const L=p&&p.cmp;if(!L)return'';const rows=CMP.filter(C=>(L[C.k]||0)>=.15).sort((a,b)=>(L[b.k]||0)-(L[a.k]||0)).slice(0,12);if(!rows.length)return'';
 return`<div class="cmp">${rows.map(C=>{const v=L[C.k];const pct=Math.min(100,Math.log2(1+v)/Math.log2(5)*100);const on=v>=1;const n=C.alt&&v>2.2?C.alt:C.note;return`<div class="cmpr ${on?'on':''}"><span class="cmpn"><b>${esc(C.n)}</b><em>${esc(C.cls)}</em></span><span class="cmpb"><i style="width:${pct}%"></i><u style="left:${Math.log2(2)/Math.log2(5)*100}%"></u></span><span class="cmpv">${on?aroChip(n,1,8):'<span class="small mut">below threshold</span>'}</span></div>`}).join('')}<p class="small mut" style="margin:6px 0 0">The line marks the sensory threshold: below it a compound is there, but nobody can smell it.</p></div>`}

/* ===================== the studio: barrels and methods ===================== */
{const _wt=wsTools;wsTools=function(){let h=_wt();if(!WS)return h;const c=WS.c,m=WS.mode;c.meth=c.meth||{};
 const meth=METH.filter(x=>x.at===m&&x.for.includes(c.style==='rose'?'red':c.style));if(meth.length)h+=`<div class="card flat vdcard"><div class="kick" style="margin-bottom:8px">Special methods</div>${meth.map(x=>`<div class="autorow"><div class="sp"><b>${x.n}</b><span class="small mut">${esc(x.d)}</span></div><button class="btn xs ${c.meth[x.k]?'brass':'ghost'}" data-act="vmeth" data-v="${x.k}">${c.meth[x.k]?'On':'Off'}</button></div>`).join('')}</div>`;
 if(m==='elevage'&&OAKV.includes(c.vessel)){const np=c.newpct!=null?c.newpct:c.vessel==='newoak'||c.vessel==='american'?100:c.vessel==='barrique'?30:10;h+=`<div class="card flat vdcard"><div class="kick" style="margin-bottom:8px">The barrel programme</div>
  <div class="small mut" style="margin-bottom:6px">Forest</div><div class="chips" style="margin-bottom:8px">${Object.entries(FOREST).map(([k,F])=>`<button class="chip ${(c.forest||(c.vessel==='american'?'american':'allier'))===k?'on':''}" data-act="vbar" data-v="forest|${k}" title="${esc(F.d)}">${F.n}</button>`).join('')}</div>
  <div class="small mut" style="margin-bottom:6px">Toast</div><div class="chips" style="margin-bottom:8px">${Object.entries(TOAST).map(([k,T])=>`<button class="chip ${(c.toast||'medium')===k?'on':''}" data-act="vbar" data-v="toast|${k}">${T.n}</button>`).join('')}</div>
  <div class="small mut" style="margin-bottom:6px">New oak</div><div class="chips" style="margin-bottom:8px">${[0,25,50,75,100].map(n=>`<button class="chip ${np===n?'on':''}" data-act="vbar" data-v="newpct|${n}">${n}%</button>`).join('')}</div>
  <div class="small mut" style="margin-bottom:6px">Barrel size</div><div class="chips" style="margin-bottom:8px">${[['barrique','Barrique 225 L'],['piece','Pièce 228 L'],['puncheon','Puncheon 500 L']].map(([k,n])=>`<button class="chip ${(c.bsize||'barrique')===k?'on':''}" data-act="vbar" data-v="bsize|${k}">${n}</button>`).join('')}</div>
  <p class="small mut" style="margin:4px 0 0">${esc((FOREST[c.forest||'allier']||FOREST.allier).d)} New barrels cost about ${fmt$(1100)} each and give the most oak; old ones give texture without taste. Smaller barrels work faster.</p></div>`}
 if(['ferment','elevage','harvest','skins'].includes(m)){const P=winePredict(c,0);if(P.p.cmp)h+=`<div class="card flat vdcard"><div class="kick" style="margin-bottom:8px">Flavour compounds · young</div>${cmpHTML(P.p)}</div>`}return h}}
ACT.vmeth=d=>{const c=WS.c;c.meth=c.meth||{};c.meth[d.v]=c.meth[d.v]?0:1;if(d.v==='voile'&&c.meth.voile&&(c.months||0)<24){c.months=30;toast('Sous voile needs two years or more: set to 30 months')}blip('tap');wsRender(true)};
ACT.vbar=d=>{const [k,v]=d.v.split('|');WS.c[k]=k==='newpct'?+v:v;blip('tap');wsRender(true)};
{const _lp=lotPlan;lotPlan=function(c,L){const P=_lp(c,L);if(OAKV.includes(c.vessel)&&c.newpct!=null){const n=Math.ceil(L/(c.bsize==='puncheon'?500:225))*c.newpct/100;const pr=c.forest==='american'?600:c.forest==='hungarian'?800:1100;P.cost+=Math.round(n*pr*(c.bsize==='puncheon'?1.7:1))-(c.vessel==='newoak'?L*4:0)}if(c.meth&&c.meth.appass)P.cost+=Math.round(L*1.2);if(c.meth&&c.meth.mutage)P.cost+=Math.round(L*2);return P}}

/* ===================== the cellar's work: topping up the barrels ===================== */
function barrelLots(){return S.wine.lots.filter(l=>l.stage==='elevage'&&OAKV.includes(l.cuv.vessel)&&!(l.cuv.meth&&l.cuv.meth.voile))}
function cellarMonth(L){const B=barrelLots();if(!B.length)return;const mo=S.month;if(S.vd.hand){const cost=600+B.length*120;S.money-=cost;B.forEach(l=>l.topped=mo);L.lines.push(`Cellar hand: ${B.length} barrel lot${B.length>1?'s':''} topped up and racked, ${fmt$(cost)}.`);return}
 for(const l of B){if(l.topped===mo-1||l.topped===mo)continue;l.cuv._miss=(l.cuv._miss||0)+1;if(l.cuv._miss===2)L.lines.push(`The barrels of ${l.name} have not been topped up for two months: air is getting in. Top them up in the cellar.`)}}
ACT.vtop=()=>{const B=barrelLots();const cost=B.length*90;if(S.money<cost)return;S.money-=cost;B.forEach(l=>l.topped=S.month);blip('ok');toast(`${B.length} barrel lot${B.length>1?'s':''} topped up.`,'gold');refresh()};ACT.vhand=()=>{S.vd.hand=!S.vd.hand;refresh()};

/* ===================== cellars: where the bottles rest ===================== */
const CELLARS={cave:{n:'A small cave',cap:3000,cost:0,bonus:0,cork:1,d:'Under the house: cool most of the year.'},vault:{n:'Vaulted cellar',cap:15000,cost:60000,bonus:.8,cork:.8,d:'Stone vaults at a steady 13°C.'},galleries:{n:'Chalk galleries',cap:60000,cost:220000,bonus:1.5,cork:.6,d:'Kilometres of tunnels cut in chalk: 11°C, 80% humidity, perfect.'},grand:{n:'The grand chai',cap:200000,cost:650000,bonus:2,cork:.5,d:'A cathedral of a cellar, with a library of every vintage.'}};
const CORD=['cave','vault','galleries','grand'];
const heldBottles=()=>S.products.filter(P=>P.hold).reduce((a,P)=>a+P.stock,0);
{const _wj=wineJudge;wineJudge=function(c,p,cap){const J=_wj(c,p,cap);const ph=p.phase&&p.phase.k;if(S&&S.vd&&(ph==='peak'||ph==='mature')&&(p._A||0)>(c.months||0)+6){const b=CELLARS[S.vd.cellar||'cave'].bonus;if(b){J.total=clamp(J.total+b*2,0,100);J.pts=Math.round(50+J.total/2);J.word=ptsWord(J.pts)}}return J}}
ACT.vcellar=d=>{const C=CELLARS[d.v];if(S.money<C.cost){toast('Not enough money','bad');return}S.money-=C.cost;S.vd.cellar=d.v;blip('big');chron(`${C.n} built`,'vc'+d.v);toast(`${C.n}: room for ${fmtN(C.cap)} bottles.`,'gold');refresh()};
{const _ph=ACT.phold;ACT.phold=d=>{const P=S.products.find(x=>x.id===d.v);if(P&&!P.hold){const cap=CELLARS[S.vd.cellar||'cave'].cap;if(heldBottles()+P.stock>cap){toast(`The cellar holds ${fmtN(cap)} bottles. Build a bigger cellar in the Winery.`,'bad');return}}_ph(d)}}
/* the tasting room is the domaine's cellar door */
ACT.vtasting=()=>{if(S.money<45000){toast('Not enough money','bad');return}S.money-=45000;S.vd.tasting=1;S.floor.items.push({m:'cellardoor',x:0,y:0,id:uid('M')});blip('big');chron('The tasting room opens','vtast');toast('The tasting room is open: visitors buy at the door, and pairing dinners can begin.','gold');refresh()};

/* ===================== en primeur: selling wine still in the barrel ===================== */
function primeurOffer(l){const pts=l.J.pts;const bottles=Math.floor(l.L/.75);const H=houseRep().v;const n=Math.floor(bottles*clamp(.15+(pts-86)*.03+H/400,.05,.6));const price=Math.round(10*Math.exp((pts-80)/5.6)*(.7+H/250));return{n,price,ok:pts>=86&&n>=24}}
ACT.vprim=d=>{const l=S.wine.lots.find(x=>x.id===d.v);if(!l||l.primeur)return;const O=primeurOffer(l);if(!O.ok){toast('Merchants only buy en primeur from wines of 86 points or more','bad');return}l.primeur={n:O.n,price:O.price,m:S.month};S.money+=O.n*O.price;S.vd.primeur=(S.vd.primeur||[]).concat({name:l.name,n:O.n,price:O.price,m:S.month}).slice(-40);blip('big');toast(`${fmtN(O.n)} bottles of ${l.name} sold en primeur at ${fmt$(O.price)}: ${fmt$(O.n*O.price)} now, delivered when it is bottled.`,'gold');ACT.wlot({v:l.id})};
{const _wl=ACT.wlot;ACT.wlot=d=>{_wl(d);const l=S.wine.lots.find(x=>x.id===d.v);const bd=$('#sheet .bd');if(!l||!bd)return;const O=primeurOffer(l);
 bd.insertAdjacentHTML('beforeend',`${l.prof&&l.prof.cmp?`<div class="card flat" style="margin-top:14px"><div class="kick" style="margin-bottom:8px">Flavour compounds now</div>${cmpHTML(l.prof)}</div>`:''}<div class="card flat" style="margin-top:14px"><div class="kick">En primeur</div>${l.primeur?`<p class="small" style="margin:6px 0 0">${fmtN(l.primeur.n)} bottles sold in the barrel at ${fmt$(l.primeur.price)}. They leave the cellar when it is bottled.</p>`:`<p class="small mut" style="margin:6px 0 8px">Merchants taste barrel samples and buy before bottling. Cash now, at a price set by the score and your house. The bottles are delivered when you bottle it.</p>${O.ok?`<button class="btn sm brass" data-act="vprim" data-v="${l.id}">Sell ${fmtN(O.n)} bottles at ${fmt$(O.price)}: ${fmt$(O.n*O.price)}</button>`:`<span class="small mut">Needs 86 points or more.</span>`}`}</div>`)}}
{const _bw=bottleWine;bottleWine=function(lid,o){const l=S.wine.lots.find(x=>x.id===lid);const pr=l&&l.primeur;const r=_bw(lid,o);if(r.ok&&r.P&&pr&&!pr.done){const n=Math.min(r.P.stock,pr.n);r.P.stock-=n;r.P.sold=(r.P.sold||0)+n;pr.done=1;setTimeout(()=>toast(`${fmtN(n)} bottles delivered to the en primeur buyers.`),300)}return r}}

/* ===================== the month ===================== */
{const _wm=wineMonth;wineMonth=function(L){const up=_wm(L);try{crewMonth(L);cellarMonth(L)}catch(e){console.warn(e)}return up}}
{const _sa=startApp;startApp=function(){try{if(S){S.vd=S.vd||{home:'burgundy',tasting:0,cellar:'cave',crew:0,hand:0,care:{},primeur:[],v:1};vdApplyHome();if(S.vd.tasting&&!S.floor.items.some(i=>i.m==='cellardoor'))S.floor.items.push({m:'cellardoor',x:0,y:0,id:uid('M')})}}catch(e){console.warn(e)}_sa()}}

/* ===================== the domaine page ===================== */
function domaineHTML(){wInit();const y=yearOf(S.month),mo=(S.month-1)%12+1;const T=vdTasksNow();const care=vdCare(y);const H=HOME[vdHome()];const B=barrelLots();const C=CELLARS[S.vd.cellar||'cave'];const held=heldBottles();
 let h=`<div class="card flat nogroup vdhero"><div class="row" style="gap:20px;align-items:flex-start"><div class="sp"><div class="kick">${esc(S.house)} · ${esc(S.island)}, ${esc(H.n)}</div><div class="h2" style="margin:4px 0 6px">${MONTHS[mo-1]}, Year ${y}</div><p class="small mut" style="margin:0">${esc(vdSeason(mo))}</p></div><div class="vdcare"><b>${Math.round(care.q*100)}</b><span>vineyard care this year</span></div></div></div>`;
 h+=`<div class="sec"><h2 class="h2">In the vines</h2><span class="kick">${S.wine.plots.length} plot${S.wine.plots.length===1?'':'s'} · ${S.vd.crew?'the crew works':'you work'}</span></div><div class="card flat"><div class="vcal">${MONTHS.map((n,i)=>`<div class="${i+1===mo?'now':''}"><span>${n.slice(0,3)}</span>${VTASK.filter(t=>t.m.includes(i+1)).map(t=>`<i title="${esc(t.n)}" class="${(t.k==='spray'?((vdCareY(y).sprayM||[]).includes(i+1)):vdCareY(y)[t.k])?'done':''}">${t.n.split(' ')[0]}</i>`).join('')}${i+1===(['cabernet','grenache','syrah','chenin'].includes((S.wine.plots[0]||{}).v)?10:9)?'<i class="hv">Vendange</i>':''}</div>`).join('')}</div>
  ${T.length?T.map(({t,done})=>`<div class="autorow"><div class="sp"><b>${t.n}</b><span class="small mut">${esc(t.d)}</span></div>${done?'<span class="tag g">Done</span>':`<button class="btn xs brass" data-act="vtask" data-v="${t.k}" ${S.wine.plots.length?'':'disabled'}>Do it · ${fmt$(t.cost*Math.max(1,S.wine.plots.length))}</button>`}</div>`).join(''):`<p class="small mut" style="margin:8px 0 0">No work in the vines this month.</p>`}
  <div class="autorow"><div class="sp"><b>The vineyard crew</b><span class="small mut">Does every month's work by itself: ${fmt$(900)} a month plus the work. Green harvest and leaf removal only if you ask.</span>${S.vd.crew?`<div class="chips" style="margin-top:6px"><button class="chip ${S.vd.crewGreen?'on':''}" data-act="vcrewx" data-v="crewGreen">Green harvest too</button><button class="chip ${S.vd.crewLeaf?'on':''}" data-act="vcrewx" data-v="crewLeaf">Leaf removal too</button></div>`:''}</div><button class="btn xs ${S.vd.crew?'brass':'ghost'}" data-act="vcrew">${S.vd.crew?'Hired':'Hire'}</button></div>
  ${care.frost&&mo>=4?'<div class="warn small" style="margin-top:8px">A frost came in April: this year\'s harvest will be half.</div>':''}${care.mildew&&mo>=6?'<div class="warn small">Mildew in the vines this wet year.</div>':''}</div>`;
 h+=`<div class="sec"><h2 class="h2">In the cellar</h2><span class="kick">${B.length} lot${B.length===1?'':'s'} in barrel</span></div><div class="card flat">${B.length?`<div class="autorow"><div class="sp"><b>Topping up the barrels (ouillage)</b><span class="small mut">Wine evaporates through the oak. Top up every month, or air gets in: bruised apple, then nail polish. ${B.filter(l=>l.topped!==S.month).length} lot${B.length>1?'s':''} still to do this month.</span></div>${B.every(l=>l.topped===S.month)?'<span class="tag g">Done</span>':`<button class="btn xs brass" data-act="vtop">Top up · ${fmt$(B.length*90)}</button>`}</div>`:'<p class="small mut" style="margin:0">No wine in barrel right now.</p>'}
  <div class="autorow"><div class="sp"><b>A cellar hand</b><span class="small mut">Tops up and racks every barrel each month.</span></div><button class="btn xs ${S.vd.hand?'brass':'ghost'}" data-act="vhand">${S.vd.hand?'Hired':'Hire'}</button></div>
  <div class="autorow"><div class="sp"><b>The tasting room</b><span class="small mut">Your cellar door: visitors buy here, and the pairing dinners need it.</span></div>${S.vd.tasting?'<span class="tag g">Open</span>':`<button class="btn xs brass" data-act="vtasting">Build · ${fmt$(45000)}</button>`}</div></div>`;
 h+=`<div class="sec"><h2 class="h2">Where the bottles rest</h2><span class="kick">${fmtN(held)} of ${fmtN(C.cap)} held back</span></div><div class="vcellars">${CORD.map(k=>{const X=CELLARS[k];const cur=S.vd.cellar===k,owned=CORD.indexOf(k)<=CORD.indexOf(S.vd.cellar||'cave');return`<div class="card flat vcel ${cur?'on':''}"><div class="kick">${fmtN(X.cap)} bottles</div><div class="h3" style="margin:4px 0">${X.n}</div><p class="small mut" style="margin:0 0 8px">${esc(X.d)}${X.bonus?` Wines at their peak score up to +${X.bonus} more.`:''}</p>${cur?'<span class="tag b">Yours</span>':owned?'':`<button class="btn xs brass" data-act="vcellar" data-v="${k}">Build · ${fmt$(X.cost)}</button>`}</div>`}).join('')}</div>`;
 if(typeof planHTML==='function')h+=`<div class="sec"><h2 class="h2">Plans</h2><span class="kick">production that runs itself</span></div>`+planHTML();
 return h}
const vdSeason=mo=>['The vines sleep. Pruning time, and the new wines settle in the cellar.','Late pruning, cold mornings. Taste the barrels.','Sap rises. The vines weep from their cuts.','Bud break, and the danger of frost on clear nights.','Flowers on the vines. Treatments begin.','Flowering, then fruit set. Open the canopy.','Green harvest: cut bunches so the rest can be great.','Véraison: the grapes change colour. Holidays end.','Vendange in most of France. Every hand is needed.','Late picking, and the first fermentations bubble.','Pressing finished. New wine goes into barrel.','Ploughing and compost. The year is written into the barrels.'][mo-1];
ACT.vcrewx=d=>{S.vd[d.v]=!S.vd[d.v];refresh()};
addTabs('winery',Object.assign([['domaine','Domaine',()=>domaineHTML()]],{base:'cellar'}));
/* your vines share the vintages of their region */
{const _vq=vintQ;vintQ=function(rk,y){return _vq(rk==='island'&&S&&S.vd?vdHome():rk,y)}}
{const _vw=vintWx;vintWx=function(rk,y){return _vw(rk==='island'&&S&&S.vd?vdHome():rk,y)}}
/* the product sheet and the lab show the chemistry */
{const _p=ACT.product;ACT.product=d=>{_p(d);const P=S.products.find(x=>x.id===d.v);const bd=$('#sheet .bd .pdeep');if(!P||!bd||!P.wine||!P.wine.c)return;const N=wineNow(P);if(N&&N.p.cmp)bd.insertAdjacentHTML('beforeend',`<div class="card flat"><div class="kick" style="margin-bottom:8px">Flavour compounds in the bottle now</div>${cmpHTML(N.p)}</div>`)}}
{const _lh=labHTML;labHTML=function(){let h=_lh();for(const T of (S.wine.trials||[])){if(!T.p)continue;const P=winePredict(T.c,T.A,T.srcs);if(P.p.cmp)h=h.replace(`<button class="btn sm brass" data-act="wtrialup" data-v="${T.id}">`,`<details class="vdcmp"><summary class="kick">Lab analysis: compounds</summary>${cmpHTML(P.p)}</details><button class="btn sm brass" data-act="wtrialup" data-v="${T.id}">`)}return h}}
/* a mark for the splash */
function vdMark(sz){return`<svg viewBox="0 0 120 120" width="${sz}" height="${sz}"><circle cx="60" cy="60" r="56" fill="none" stroke="#c7a15a" stroke-width="1.5"/><circle cx="60" cy="60" r="50" fill="none" stroke="#c7a15a" stroke-opacity=".4"/><path d="M42 30h36q2 26-18 34q-20-8-18-34z" fill="#7a2433" stroke="#c7a15a" stroke-width="1.5"/><path d="M60 64v22M48 88h24" stroke="#c7a15a" stroke-width="2" stroke-linecap="round"/><path d="M60 26q8-10 18-8q-6 8-18 8z" fill="#6b8a4a"/></svg>`}

/* ===================== the home page and the ladder, for a domaine ===================== */
TIERS.splice(0,TIERS.length,[0,'Vigneron'],[120,'Domaine'],[450,'Cru Bourgeois'],[1300,'Premier Cru'],[3200,'Grand Cru'],[8400,'Grand Cru Classé'],[22000,'Monument']);
GOALS.splice(0,GOALS.length,
 {t:'Write a cuvée with a point of view',d:'Winery → Cuvées. Change at least four choices from the defaults.',ok:()=>S.wine.cuvees.some(c=>craftOf(c).n>=4),r:1500},
 {t:'Do the year\'s first work in the vines',d:'Winery → Domaine. Prune, protect from frost, treat.',ok:()=>Object.values(S.vd.care||{}).some(C=>C.prune||C.frost||C.spray),r:1000},
 {t:'Make a trial batch',d:'Winery → The lab. Taste what your recipe really becomes.',ok:()=>(S.wine.trials||[]).length>0,r:1500},
 {t:'Press your first wine',d:'Winery → Cellar. Press it now, or plan the harvest.',ok:()=>S.wine.lots.length>0||(S.wine.queue||[]).length>0,r:2500},
 {t:'Design your first bottle',d:'Atelier → Bottles. A wine bottle, a label, a capsule.',ok:()=>S.designs.length>0,r:1500},
 {t:'Bottle and price a wine',d:'When a wine is ready, bottle it.',ok:()=>S.products.some(p=>p.made>0),r:3000},
 {t:'Open a way to sell',d:'Build the tasting room, or publish your website.',ok:()=>S.vd.tasting||S.site.pub,r:3000},
 {t:'Get a first review',d:'Even the local paper counts. It needs 84 points.',ok:()=>(S.press.book||[]).length>0,r:4000},
 {t:'Sell a wine en primeur',d:'Merchants buy wines of 86 points still in the barrel.',ok:()=>(S.vd.primeur||[]).length>0,r:5000},
 {t:'Release a wine of 92 points',d:'Craft, care, patience.',ok:()=>S.products.some(p=>p.wine&&p.pts>=92&&p.made>0),r:12000},
 {t:'Win a trophy',d:'Beat the best of a category in the world.',ok:()=>(S.trophies||[]).length>0,r:30000});
islandSVG=function(){const mo=(S.month-1)%12+1;return photoSVG('vineyard',hashS(S.house)+mo,{w:1600,h:340,dawn:mo>=8&&mo<=10||mo<=2,mood:mo>=11||mo<=2?'cool':'warm'})};
{const _nt=newTrend;newTrend=function(L){_nt(L);if(S.trend){S.trend.spirit=S.wine&&S.wine.lic.sparkling&&Math.random()<.35?'sparkling':'wine'}}}
/* the world's best stop at 98 (a 99 is rare): Wine of the Year is very hard, never impossible */
vWines=(function(orig){const f=function(y){const L=orig(y);if(!L._vd){L.forEach(w=>{if(w.pts>98)w.pts=98+(hashS(w.id)%7===0?1:0)});L.sort((a,b)=>b.pts-a.pts);L._vd=1}return L};return f})(vWines);
