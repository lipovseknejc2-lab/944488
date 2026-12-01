/* ============ RATINGS AND TAMIS KNOTS: stitched marks that a dish earns from real ratings ============ */
const KNOTS=[null,{n:'One knot',min:3,avg:4,d:'Worth making again.'},{n:'Two knots',min:7,avg:4.3,d:'A dish people ask for.'},{n:'Three knots',min:15,avg:4.6,d:'A kitchen classic.'}];
const rkey=r=>r.rk||r.id;
const myRid=()=>{if(!S.me.rid){S.me.rid=uid('c')+uid('').slice(-4);save()}return S.me.rid};
const ownWork=r=>S.mine.includes(r)&&!r.shared;
/* one rating per person; nobody's mark counts their own dish */
function stats(r){const e=(S.ratings||{})[rkey(r)]||{},all=Object.values(e.o||{}).map(x=>x.n);if(e.me&&!ownWork(r))all.push(e.me.n);const count=all.length,avg=count?all.reduce((a,b)=>a+b,0)/count:0;return{count,avg,mine:e.me?e.me.n:0}}
const knotsFor=(count,avg)=>count>=KNOTS[3].min&&avg>=KNOTS[3].avg?3:count>=KNOTS[2].min&&avg>=KNOTS[2].avg?2:count>=KNOTS[1].min&&avg>=KNOTS[1].avg?1:0;
const knotsOf=r=>{const s=stats(r);return knotsFor(s.count,s.avg)};
/* the mark: a French knot of copper thread in a mint hoop, with two loose ends */
function knot1(x,earned){const t=earned?'#e8744a':'currentColor',h=earned?'#1f6b55':'currentColor';
 return`<g transform="translate(${x} 0)" opacity="${earned?1:.28}"><path d="M12 29Q9 36 4 37M20 29Q23 35 29 35" fill="none" stroke="${t}" stroke-width="2.6" stroke-linecap="round"/><circle cx="16" cy="17" r="14" fill="${earned?'#fff6e6':'none'}" stroke="${h}" stroke-width="2.4"/><circle cx="16" cy="17" r="10.6" fill="none" stroke="${h}" stroke-width="1" stroke-dasharray="2.2 2.4"/><path d="M16 17C16 15 19 15.400 19 17.600C19 20.800 13.400 21 12.600 17.400C11.800 13 17 10.600 20.400 13.200C24.400 16.600 22 23.800 16 24C10.400 24.200 7.400 19.200 8.600 14.600" fill="none" stroke="${t}" stroke-width="3" stroke-linecap="round"/></g>`}
const knotMark=(n,size=22,all=false)=>{const c=all?3:n;return c?`<svg class="kmark" width="${size*(c*34-2)/40}" height="${size}" viewBox="0 0 ${c*34-2} 40" role="img" aria-label="${n?KNOTS[n].n+' awarded':'No knots yet'}">${Array.from({length:c},(_,i)=>knot1(i*34,i<n)).join('')}</svg>`:''};
const SPOON='M12 2.4C14.9 2.4 16.9 4.9 16.9 7.9C16.9 10.9 14.9 12.8 13 13.1C12.9 13.8 13.2 16.2 13.4 19.9C13.5 21.2 12.9 21.9 12 21.9S10.5 21.2 10.6 19.9C10.8 16.2 11.1 13.8 11 13.1C9.1 12.8 7.1 10.9 7.1 7.9C7.1 4.9 9.1 2.4 12 2.4Z';
const spoonSVG=cls=>`<svg viewBox="0 0 24 24"${cls?` class="${cls}"`:''} aria-hidden="true"><g transform="rotate(40 12 12)"><path d="${SPOON}"/><path class="shine" d="M10 6.2C10.4 5.2 11.1 4.6 12 4.5"/></g></svg>`;
const rateBtns=(id,mine)=>`<div class="ratebtns" role="radiogroup" aria-label="Your rating">${[1,2,3,4,5].map(i=>`<button role="radio" aria-checked="${mine===i}" class="${i<=mine?'on':''}" data-a="rate" data-x="${escH(id)}" data-y="${i}" aria-label="${i} of 5 spoons">${spoonSVG()}</button>`).join('')}</div><div class="sub sm center">${['Tap a spoon to rate it','Not for me','It was fine','Good','Very good','I would cook it for anyone'][mine]}</div>`;
function rateCard(r){const s=stats(r),k=knotsFor(s.count,s.avg),next=KNOTS[k+1],mine=ownWork(r),friend=r.shared||mine;
 return`<div class="card rate" data-r="${escH(r.id)}" data-key="rate"><div class="row between"><button class="row kbtn" data-a="knots" aria-label="About Tamis Knots">${knotMark(k,30,true)}</button><div style="text-align:right"><b class="big">${s.count?s.avg.toFixed(1):'–'}</b><div class="sub sm">${s.count} ${s.count===1?'rating':'ratings'}</div></div></div>
 <p class="sub sm mt2">${k?`<b>${KNOTS[k].n}.</b> ${KNOTS[k].d} `:''}${next?`${next.n} needs ${next.min} ratings averaging ${next.avg}.`:''}</p>
 ${mine?`<p class="sub sm mt">This is your own dish, so only other cooks’ ratings count.</p>`:rateBtns(r.id,s.mine)}
 ${friend?`<div class="row mt wrap" style="justify-content:center">${mine?`<button class="btn sm" data-a="recfile" data-x="${escH(r.id)}">${ic('share')}Send it to be rated</button>`:s.mine?`<button class="btn sm" data-a="sendrating" data-x="${escH(r.id)}">${ic('share')}Send my rating to ${escH(r.by)}</button>`:''}<button class="btn sm ghost" data-a="pastelink">${ic('link')}Add a rating sent to me</button></div>`:''}</div>`}
function redrawRate(id){const r=recipe(id);if(!r)return;for(const el of $$('.rate')){if(el.dataset.r!==id)continue;if(el.classList.contains('short'))el.innerHTML=`<div class="lab center">How was it?</div>${rateBtns(id,stats(r).mine)}`;else repaint(el,rateCard(r).replace(/^<div[^>]*>/,'').replace(/<\/div>$/,''))}}
const rateShort=r=>ownWork(r)?'':`<div class="card rate short" data-r="${escH(r.id)}"><div class="lab center">How was it?</div>${rateBtns(r.id,stats(r).mine)}</div>`;
function putRating(r,fn){S.ratings=S.ratings||{};const key=rkey(r),before=knotsOf(r),e=S.ratings[key]=S.ratings[key]||{o:{}};fn(e);save();const after=knotsOf(r);redrawRate(r.id);if(after>before)setTimeout(()=>knotSheet(r,after),350)}
ACT.rate=(id,n)=>{const r=recipe(id);if(!r)return;putRating(r,e=>{e.me={n:+n,at:NOW()}});buzz&&buzz(8)};
ACT.sendrating=id=>{const r=recipe(id),s=stats(r);if(!r||!s.mine)return;shareOut('My rating',`I rated ${r.title} ${s.mine} of 5 spoons.`,linkFor({t:'rating',r:{k:rkey(r),n:s.mine,rid:myRid(),by:S.me.name}}))};
function takeRating(o){const k=String(o&&o.k||'').slice(0,40),n=Math.round(num(o&&o.n)),rid=String(o&&o.rid||'').replace(/[^\w-]/g,'').slice(0,40),by=String(o&&o.by||'A cook').slice(0,30),r=allRecipes().find(x=>rkey(x)===k);
 if(!r){toast('That rating is for a dish you do not have');return true}if(!(n>=1&&n<=5)||!rid){toast('That rating could not be read');return true}if(rid===S.me.rid){toast('That is your own rating, already counted');return true}
 const had=!!(((S.ratings||{})[k]||{}).o||{})[rid];putRating(r,e=>{e.o=e.o||{};e.o[rid]={n,by,at:NOW()}});go('recipe',r.id);toast(had?`${by}’s rating updated`:`${by} gave it ${n} of 5`);return true}
function knotSheet(r,n){sheet(KNOTS[n].n,`<div class="center knotwin"><div class="medal">${knotMark(n,92)}<i></i></div><h2 class="serif" style="font-size:26px">${escH(r.title)}</h2><p class="sub">${KNOTS[n].d}</p></div>`)}
ACT.knots=()=>sheet('Tamis Knots',`<p class="sub">Tamis’s own mark for dishes people love. It comes only from real ratings: yours and the ones cooks send you.</p><div class="card list mt">${[1,2,3].map(i=>`<div class="li">${knotMark(i,34)}<span class="grow"><span class="t" style="display:block">${KNOTS[i].n}</span><span class="sub sm">${KNOTS[i].min} ratings or more, averaging ${KNOTS[i].avg}</span></span></div>`).join('')}</div><p class="sub sm mt">Tamis keeps everything on this phone, so ratings travel as links. One per person.</p>`);

/* ---- now and then a knotted dish comes round again, in its season first ---- */
const seasonNow=()=>{const d=new Date(NOW()),m=d.getMonth()+1,l=[m>=3&&m<=5?'spring':m>=6&&m<=8?'summer':m>=9&&m<=11?'autumn':'winter'];if(m===12)l.push('christmas','newyear');if(m===3||m===4)l.push('easter');return l};
function knotSpot(){const l=allRecipes().filter(r=>knotsOf(r));if(!l.length)return'';const now=seasonNow(),inS=l.filter(r=>(r.occ||[]).some(o=>now.includes(o))),pool=inS.length?inS:l,day=Math.floor(NOW()/864e5);if(!inS.length&&day%3)return'';const r=pool[day%pool.length];
 return`<button class="card tile stitched spotaward press mt" data-a="go" data-x="recipe" data-y="${escH(r.id)}">${knotMark(knotsOf(r),34)}<span class="grow"><span class="eyebrow">${inS.length?'In season now':'Back on the table'}</span><b class="serif">${escH(r.title)}</b></span>${ic('chevr')}</button>`}

/* ============ FILTERS ============ */
const FDEF={occ:'',fl:'',knots:false,country:false,media:false,sort:''};
Object.assign(F,FDEF);
const SORTS=[['','As shelved'],['rated','Best rated'],['quick','Quickest hands on'],['az','A to Z']];
const hasMedia=r=>!!(r.cover||r.steps.some(s=>s.media));
const extraOk=r=>(!F.occ||(r.occ||[]).includes(F.occ))&&(!F.fl||(r.fl||[]).includes(F.fl))&&(!F.knots||knotsOf(r)>0)&&(!F.country||!!r.country)&&(!F.media||hasMedia(r));
const sortRecipes=l=>F.sort==='az'?[...l].sort((a,b)=>a.title.localeCompare(b.title)):F.sort==='quick'?[...l].sort((a,b)=>a.active-b.active):F.sort==='rated'?[...l].sort((a,b)=>knotsOf(b)-knotsOf(a)||stats(b).avg-stats(a).avg||stats(b).count-stats(a).count):l;
const nExtra=()=>Object.keys(FDEF).filter(k=>F[k]).length;
function filterBody(){const pick=(k,list)=>`<div class="chips">${list.map(([v,n])=>`<button class="chip sm ${F[k]===v?'on':''}" data-a="fx" data-x="${k}" data-y="${v}" aria-pressed="${F[k]===v}">${escH(n)}</button>`).join('')}</div>`;
 return`<div class="lab">When is it for</div>${pick('occ',OCCASIONS)}<div class="lab mt">What it tastes of</div>${pick('fl',FLAVOURS.map(f=>[f[0],f[1]]))}<div class="lab mt">Only show</div><div class="chips">${[['knots','With Knots'],['country','National dishes'],['media','With photos or clips']].map(([k,n])=>`<button class="chip sm ${F[k]?'on':''}" data-a="fxt" data-x="${k}" aria-pressed="${F[k]}">${n}</button>`).join('')}</div><div class="lab mt">Order</div>${pick('sort',SORTS)}<button class="btn primary full" data-a="sclose">Show ${found().length} ${found().length===1?'recipe':'recipes'}</button><button class="btn ghost full" data-a="fxclear">Clear these</button>`}
const filterRedraw=()=>{sheet('Filters',filterBody());const x=$('#results');if(x){x.innerHTML=results();hydrate(x)}const b=$('#fbtn');if(b){b.classList.toggle('on',!!nExtra());b.querySelector('i').textContent=nExtra()||''}};
ACT.filters=()=>sheet('Filters',filterBody());
ACT.fx=(k,v)=>{F[k]=F[k]===v?'':v;filterRedraw()};ACT.fxt=k=>{F[k]=!F[k];filterRedraw()};ACT.fxclear=()=>{Object.assign(F,FDEF);filterRedraw()};ACT.sclose=()=>closeSheet();
ACT.focc=o=>{Object.assign(F,{q:'',topic:'',level:0,veg:false,quick:false,box:'all'},FDEF,{occ:o});go('cook',null,{tab:true})};

/* ============ SEARCH EVERYTHING ============ */
let sq='';
function searchAll(q){q=q.trim().toLowerCase();if(!q)return null;const has=(...s)=>q.split(/\s+/).every(w=>s.join(' ').toLowerCase().includes(w));
 const row=(a,x,y,icon,c,t,s)=>({a,x,y,icon,c,t,s});
 return[['Recipes',allRecipes().filter(r=>has(r.title,r.desc,r.country||'',topic(r.topic).n,r.ing.map(i=>i[2]).join(' '),(r.fl||[]).map(flName).join(' '),(r.occ||[]).map(occName).join(' '),r.by)).map(r=>row('go','recipe',r.id,'cook','c-accent',r.title,`${topic(r.topic).n} · ${r.total}${knotsOf(r)?' · '+KNOTS[knotsOf(r)].n:''}`))],
  ['Techniques',TECHS.filter(t=>has(t.n,t.d,t.g,t.how.join(' '))).map(t=>row('go','tech',t.id,'knife','c-green',t.n,t.g))],
  ['Lessons',LESSONS.filter(l=>has(l.t,l.body,topic(l.topic).n)).map(l=>row('go','lesson',l.id,'learn','c-blue',l.t,topic(l.topic).n))],
  ['Flavours',FLAVOURS.filter(f=>has(f[1],f[2])).map(f=>row('go','flavour',f[0],'spark','c-yellow',f[1],f[2]))],
  ['Cooks',SAMPLES.filter(c=>has(c.name,c.handle,c.bio)).map(c=>row('go','profile',c.id,'people','c-violet',c.name,c.bio))],
  ['At the table',feed().filter(p=>has(p.text||'',person(p.by).name)).map(p=>row('tab','social','','social','c-blue',(p.text||'').slice(0,70),person(p.by).name+(p.sample?' · sample':'')))],
  ['Your trackers',S.trackers.filter(t=>has(t.name||'',t.kind||'')).map(t=>row('go','track1',t.id,'jar','c-green',t.name,t.done?'Finished':'Going now'))]].filter(g=>g[1].length)}
function searchBody(){const g=searchAll(sq);
 if(!g)return`<div class="lab mt">Try</div><div class="chips">${['Roulade','Sourdough','Christmas','Slovenia','Julienne','Smoky','Fermentation','Eggs'].map(w=>`<button class="chip sm" data-a="sword" data-x="${w}">${w}</button>`).join('')}</div>`;
 if(!g.length)return empty('read','Nothing found','Try one word, or the name of an ingredient.');
 return g.map(([n,l])=>`<section><div class="sh"><h2>${n}</h2><span class="sub sm">${l.length}</span></div><div class="card list">${l.slice(0,8).map(x=>li(x)).join('')}</div>${l.length>8?`<p class="sub sm center mt2">${l.length-8} more. Add a word to narrow it.</p>`:''}</section>`).join('')}
VIEWS.search={tab:'today',html(){return head('Everything in Tamis','Search')+`<label class="field" style="margin-top:0"><input class="in" id="sq" type="search" placeholder="Dish, ingredient, cut, cook…" aria-label="Search everything" value="${escH(sq)}" autocomplete="off"></label><div id="sres">${searchBody()}</div>`},
 after(){const i=$('#sq');i.oninput=()=>{sq=i.value;$('#sres').innerHTML=searchBody()};if(!sq)setTimeout(()=>i.isConnected&&i.focus({preventScroll:true}),350)}};
ACT.sword=w=>{sq=w;$('#sq').value=w;$('#sres').innerHTML=searchBody()};
