/* ===================================================================
   VENDANGE III · more wine, more rivals, a world that moves
   - farming: conventional, organic conversion, biodynamic; per-plot green harvest,
     leaf thinning and cover crops, all changing yield and the wine
   - Le Classement: every January the hundred houses and you are ranked
   - the Domaine page shows what is happening and what is coming
   =================================================================== */
const FARM={conv:{n:'Conventional',d:'Synthetic sprays when needed. Full yields.',y:1,q:0,cost:0},organic:{n:'Organic',d:'Copper, sulphur, compost, ploughing. Three years of conversion, then the Agriculture Biologique seal.',y:.9,q:.6,cost:110},bio:{n:'Biodynamic',d:'Organic, plus preparations, composts and the lunar calendar. Needs organic. Two more years for the seal.',y:.85,q:1.1,cost:190}};
const PRAC={green:{n:'Green harvest',d:'Cut a quarter of the bunches in July. Fewer grapes, more concentration.',y:.75,q:.8,b:.4,cost:.06},leaf:{n:'Leaf thinning',d:'Open the fruit zone to air and light: less rot, riper skins.',y:.97,q:.4,b:.3,cost:.04,rot:.5},cover:{n:'Cover crop',d:'Grass and flowers between the rows: living soil, a little competition.',y:.95,q:.3,b:0,cost:.02,health:1}};
function farmInit(){S.vd.farm=S.vd.farm||{mode:'conv',since:S.month};for(const p of S.wine.plots)p.prac=p.prac||{}}
function farmMode(){farmInit();return S.vd.farm.mode}
ACT.vfarm=d=>{farmInit();const F=S.vd.farm;if(d.v===F.mode)return;if(d.v==='bio'&&F.mode!=='organic'&&!S.seals.organic){toast('Biodynamic farming starts from organic','bad');return}F.mode=d.v;F.since=S.month;if(d.v==='conv'){S.seals.organic=0;S.seals.carbon=0}chron(`The vines go ${FARM[d.v].n.toLowerCase()}`,'farm'+d.v+S.month);blip('ok');refresh()};
ACT.vprac=d=>{const [pid,k]=d.v.split('|');const p=S.wine.plots.find(x=>x.id===pid);if(!p)return;p.prac=p.prac||{};p.prac[k]=p.prac[k]?0:1;blip('tap');refresh()};
function plotQ(p){const F=FARM[farmMode()];let q=F.q*(S.vd.farm.mode==='conv'?0:Math.min(1,(S.month-S.vd.farm.since)/24));for(const [k,P] of Object.entries(PRAC))if(p.prac&&p.prac[k])q+=P.q;return q}
function plotY(p){let y=FARM[farmMode()].y;for(const [k,P] of Object.entries(PRAC))if(p.prac&&p.prac[k])y*=P.y;return y}
{const _pk=plotKg;plotKg=function(p,d,y){return Math.round(_pk(p,d,y)*plotY(p))}}
{const _ba=brixAt;brixAt=function(v,d,y){let b=_ba(v,d,y);if(S&&S.vd&&S.wine){const p=S.wine.plots.find(x=>(x.mix||[{v:x.v}]).some(m=>m.v===v));if(p&&p.prac)for(const [k,P] of Object.entries(PRAC))if(p.prac[k])b+=P.b;if(S.vd.hot===y)b+=1.2}return+b.toFixed(1)}}
/* farming costs every month, conversion turns into seals */
function farmMonth(L){farmInit();const F=S.vd.farm;const vines=S.wine.plots.reduce((a,p)=>a+p.vines,0);let c=vines*FARM[F.mode].cost/1000;for(const p of S.wine.plots)for(const [k,P] of Object.entries(PRAC))if(p.prac&&p.prac[k])c+=p.vines*P.cost/12;c=Math.round(c);if(c>0){S.money-=c;L.lines.push(`Farming the vines (${FARM[F.mode].n.toLowerCase()}${S.wine.plots.some(p=>Object.values(p.prac||{}).some(Boolean))?', with extra vineyard work':''}): ${fmt$(c)}.`)}
 if(F.mode==='organic'&&!S.seals.organic&&S.month-F.since>=36){S.seals.organic=1;L.lines.push('Three years of organic farming: your wines can carry the Agriculture Biologique seal.');chron('Certified organic','organic');if(S.vd)visAdd(2,'Certified organic')}
 if(F.mode==='bio'&&S.seals.organic&&!S.seals.carbon&&S.month-F.since>=24){S.seals.carbon=1;L.lines.push('Two years of biodynamic farming: your wines can carry the Biodynamie seal.');chron('Certified biodynamic','bio');if(S.vd)visAdd(3,'Certified biodynamic')}
 for(const p of S.wine.plots){if(p.prac&&p.prac.cover)p.health=Math.min(1,(p.health||1)+.02);if(F.mode!=='conv')p.health=Math.min(1,(p.health||1)+.01)}}
{const _sm=salesMonth;salesMonth=function(L){_sm(L);try{if(S.vd&&S.wine)farmMonth(L)}catch(e){console.warn(e)}}}
/* the vineyard's work goes into the wine: a snapshot at pressing, like the sugar */
function estatePQ(c){let q=0,n=0;for(const b of c.blend){const p=S.wine.plots.find(x=>(x.mix||[{v:x.v}]).some(m=>m.v===b.v));if(p){q+=plotQ(p)*b.pct;n+=b.pct}}return n?q/n:0}
{const _sl=startLot;startLot=function(cid,L){const c=S.wine.cuvees.find(x=>x.id===cid);if(c&&S.vd)c._pq=+estatePQ(c).toFixed(2);const r=_sl(cid,L);if(c)delete c._pq;return r}}
{const _wj=wineJudge;wineJudge=function(c,p,cap){const J=_wj(c,p,cap);if(!S||!S.vd||!c||!c._pq||!p||!p._src)return J;const es=(p._src||[]).filter(s=>s==='estate'||s==='island').length/Math.max(1,(p._src||[]).length);if(es>0&&J.pts<99)J.pts=Math.min(99,Math.round(J.pts+c._pq*es));return J}}
function farmHTML(){farmInit();const F=S.vd.farm;const prog=F.mode==='organic'?Math.min(1,(S.month-F.since)/36):F.mode==='bio'?Math.min(1,(S.month-F.since)/24):0;
 return`<div class="card flat nogroup vfarmc"><div class="row" style="align-items:flex-start;gap:16px"><div class="sp"><div class="kick">How you farm</div><div class="h3" style="margin:4px 0">${FARM[F.mode].n}</div><p class="small mut" style="margin:0">${esc(FARM[F.mode].d)}${F.mode!=='conv'?` ${Math.round(prog*100)}% of the way to the seal.`:''}</p>${F.mode!=='conv'?`<div class="vq"><i style="width:${Math.round(prog*100)}%"></i></div>`:''}</div>
 <div class="chips">${Object.entries(FARM).map(([k,X])=>`<button class="chip ${F.mode===k?'on':''}" data-act="vfarm" data-v="${k}" title="${esc(X.d)}">${X.n}${X.y<1?` · yield ${Math.round(X.y*100)}%`:''}</button>`).join('')}</div></div></div>`}
function pracHTML(p){p.prac=p.prac||{};return`<div class="kick" style="margin:10px 0 6px">Vineyard work on this plot</div><div class="chips">${Object.entries(PRAC).map(([k,P])=>`<button class="chip ${p.prac[k]?'on':''}" data-act="vprac" data-v="${p.id}|${k}" title="${esc(P.d)}">${P.n}${P.y<1?` · ${Math.round((1-P.y)*100)}% fewer grapes`:''}</button>`).join('')}</div>`}
{const _vh=vignobleHTML;vignobleHTML=function(){let h=_vh();h=h.replace('<div class="vplots">',farmHTML()+'<div class="vplots">');for(const p of S.wine.plots){const mk=`data-act="vuproot" data-v="${p.id}">Pull out</button></div></div>`;h=h.replace(mk,mk.replace('</div></div>','</div>'+pracHTML(p)+'</div>'))}return h}}
/* ===================================================================
   Le Classement: the hundred houses and you, ranked every January
   =================================================================== */
const CLASSN=[[1,'Premier Grand Cru Classé'],[6,'Grand Cru Classé'],[16,'Premier Cru'],[36,'Cru Bourgeois'],[61,'Vin de qualité'],[999,'Not classified']];
const classOf=r=>(CLASSN.find(([n])=>r<=n)||CLASSN[CLASSN.length-1])[1];
function houseScore(){const R=houseRep();const best=S.products.filter(P=>P.pts&&P.made>0).map(P=>P.pts).sort((a,b)=>b-a);const top=best.slice(0,3);const avg=top.length?top.reduce((a,b)=>a+b,0)/top.length:70;return +(avg*.55+(R.v||0)*.15+visOf()*.22+Math.min(10,(S.badges||[]).length*.8)+Math.min(6,(S.trophies||[]).length*1.2)).toFixed(2)}
function classement(y){S.vd.cls=S.vd.cls||{};if(S.vd.cls[y])return S.vd.cls[y];const H=vHouses();const RW=vWines(y);const r=srng(hashS('cls'+y+S.wine.seed));
 const rows=H.map(h=>{const ws=RW.filter(w=>w.house===h.name).map(w=>w.pts).sort((a,b)=>b-a).slice(0,3);const avg=ws.length?ws.reduce((a,b)=>a+b,0)/ws.length:h.q;const sp=(S.vd.specials||[]).filter(s=>s.house===h.name&&s.y===y).length;return{n:h.name,reg:h.reg,s:+(avg*.55+h.q*.15+(h.tier||1)*4.2+sp*1.5+(r()*3-1.5)).toFixed(2)}});
 rows.push({n:S.house,reg:'home',s:houseScore(),you:1});rows.sort((a,b)=>b.s-a.s);rows.forEach((x,i)=>x.rank=i+1);const prev=S.vd.cls[y-1];if(prev){for(const x of rows){const o=prev.rows.find(z=>z.n===x.n);x.mv=o?o.rank-x.rank:0}}
 S.vd.cls[y]={y,rows:rows.map(({n,reg,s,rank,mv,you})=>({n,reg,s,rank,mv,you}))};const keys=Object.keys(S.vd.cls).map(Number).sort((a,b)=>a-b);while(keys.length>6)delete S.vd.cls[keys.shift()];return S.vd.cls[y]}
{const _ay=awardsYear;awardsYear=function(L,y){_ay(L,y);try{const C=classement(y);const me=C.rows.find(x=>x.you);const prev=S.vd.cls[y-1]&&S.vd.cls[y-1].rows.find(x=>x.you);L.lines.push(`Le Classement, Year ${y}: ${S.house} is number ${me.rank} of ${C.rows.length}${prev?` (${me.rank<prev.rank?'up '+(prev.rank-me.rank):me.rank>prev.rank?'down '+(me.rank-prev.rank):'unchanged'})`:''}: ${classOf(me.rank)}.`);if(prev&&me.rank<prev.rank){S.prestige+=(prev.rank-me.rank)*4;visAdd(Math.min(6,(prev.rank-me.rank)*.3),'Up in Le Classement')}if(me.rank<=16)chron(`${classOf(me.rank)} in Le Classement`,'cls'+classOf(me.rank))}catch(e){console.warn(e)}}}
function classHTML(){const y=yearOf(S.month);const yy=y-1>=1?y-1:y;const C=S.vd.cls&&(S.vd.cls[yy]||S.vd.cls[y])||classement(yy);const me=C.rows.find(x=>x.you);const now=houseScore();
 const arrow=mv=>mv>0?`<span class="up">▲ ${mv}</span>`:mv<0?`<span class="dn">▼ ${-mv}</span>`:'<span class="mut">·</span>';
 let h=`<div class="card flat nogroup vclh"><div class="vclme"><span class="kick">Your place · Year ${C.y}</span><b>${me.rank}</b><span>of ${C.rows.length}</span></div><div class="sp"><div class="h3" style="margin:0 0 4px">${classOf(me.rank)}</div><p class="small mut" style="margin:0">Every January the trade ranks every house: its three best wines of the year, its name and recognition, its prizes and the special editions it launched. Climb it and the press, the juries and the buyers take you more seriously. Your score today: <b>${now}</b>${C.rows[15]?`; the Premier Cru line is at about ${C.rows[15].s}`:''}.</p></div></div>`;
 const show=C.rows.filter(x=>x.rank<=25||Math.abs(x.rank-me.rank)<=3);let last=0;
 h+=`<div class="card flat vcls">${show.map(x=>{const gap=x.rank-last>1?'<div class="vclgap">· · ·</div>':'';last=x.rank;const cl=classOf(x.rank);const head=[1,2,7,17,37,62].includes(x.rank)?`<div class="vclcat">${cl}</div>`:'';return gap+head+`<div class="vclr ${x.you?'you':''}"><span class="vclrk">${x.rank}</span><b class="sp">${esc(x.n)}</b><span class="mut small">${REG[x.reg]?esc(REG[x.reg].n):x.you?esc(S.island):''}</span><span class="mono">${x.s.toFixed(1)}</span><span class="vclmv">${arrow(x.mv||0)}</span></div>`}).join('')}</div>`;return h}
addTabs('aura',Object.assign([['classement','Le Classement',()=>classHTML()]],{base:'perception'}));
/* ===================================================================
   The Domaine page: what is happening, what is coming
   =================================================================== */
function comingUp(){const out=[];const doy=dayOfYear(),y=yearOf(S.month),now=(S.month-1)*30+(S.vd.day||1);
 for(const p of S.wine.plots)if(p.age>=36&&p.hy!==y&&p.hd>=doy)out.push({d:p.hd-doy,t:`Vendange in ${p.name}`,k:'vine'});
 for(const X of (typeof SHOWS!=='undefined'?SHOWS:[])){const dt=daysTo(X);if(dt<=120)out.push({d:dt,t:X.n+(showEntry(X).e.length?` · ${showEntry(X).e.length} of your wines entered`:''),k:'show'})}
 for(const e of (S.vd.events||[]))if(!e.done){const T=TASTINGS.find(x=>x.id===e.t);if(T)out.push({d:e.at-(S.month*30+(S.vd.day||1)),t:T.n+' · '+T.city,k:'tasting'})}
 for(const l of S.wine.lots)if(l.stage!=='ready'&&l.left!=null&&l.left<=2)out.push({d:l.left*30,t:`${l.name} ready to bottle`,k:'cellar'});
 for(const M of MAGS)if(M.tier&&M.sch&&M.kind!=='awards'){const mo=(S.month-1)%12+1;let k=0;for(let i=0;i<12;i++){if(M.sch.includes((mo-1+i)%12+1)){k=i;break}}out.push({d:k*30+(30-(S.vd.day||1)),t:`${M.n}, next issue`,k:'press'})}
 const o2=out.filter(x=>x.d>=0).sort((a,b)=>a.d-b.d);let np=0;return o2.filter(x=>x.k!=='press'||np++<2).slice(0,7)}
function domaineNow(){const F=(S.vd.feed||[]).slice(0,5);const C=comingUp();const ico={vine:'❦',show:'✦',tasting:'◇',cellar:'▥',press:'¶'};
 return`<div class="vnow"><div class="card flat vnowc"><div class="kick">Coming up</div>${C.map(x=>`<div class="vnr"><span class="vni">${ico[x.k]||'·'}</span><span class="sp">${esc(x.t)}</span><span class="mono small">${x.d<=0?'today':x.d===1?'tomorrow':'in '+x.d+' days'}</span></div>`).join('')||'<p class="small mut">A quiet season.</p>'}</div>
 <div class="card flat vnowc"><div class="kick">The trade this month</div>${F.map(f=>`<div class="vnr"><span class="vni">·</span><span class="sp"><b>${esc(f.h)}</b> ${esc(f.t)}</span></div>`).join('')||'<p class="small mut">Nothing yet. Let the days run.</p>'}<button class="btn xs ghost" data-act="tab" data-k="aura" data-v="trade" style="margin-top:8px">The trade</button></div></div>`}
{const _i=SCREENS.island;SCREENS.island=()=>{let h=_i();try{const at=h.indexOf('<div class="sec"');const add=domaineNow();if(at>0)h=h.slice(0,at)+add+h.slice(at);else h+=add}catch(e){}return h}}
{const _go=ACT.tab;ACT.tab=d=>{if(d.k==='aura'&&view!=='aura'){tabs.aura=d.v;go('aura');return}_go(d)}}

ACT.wcave=()=>{CAT='sparkle';ACT.catalog()};
