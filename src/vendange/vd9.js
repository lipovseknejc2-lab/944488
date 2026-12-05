/* ===================================================================
   VENDANGE III · the house plan
   Seven rooms across the top, an index of chapters down the side.
   Vignoble · Le chai · Cuverie · Maison · Marché · Renommée, from the Domaine.
   =================================================================== */
DESKUI.SECTIONS.splice(0,DESKUI.SECTIONS.length,'island','vigne','floor','winery','atelier','market','aura');
Object.assign(DESKUI.NAMES,{island:'Domaine',vigne:'Vignoble',floor:'Le chai',winery:'Cuverie',atelier:'Maison',market:'Marché',aura:'Renommée'});
IC.vigne='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M12 3v4M12 7c-3 0-5 2-5 5M12 7c3 0 5 2 5 5"/><circle cx="9" cy="14" r="1.6"/><circle cx="12" cy="16.5" r="1.6"/><circle cx="15" cy="14" r="1.6"/><circle cx="12" cy="12.5" r="1.6"/><circle cx="10.5" cy="19" r="1.6"/><circle cx="13.5" cy="19" r="1.6"/></svg>';
IC.floor='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><ellipse cx="7" cy="9" rx="4" ry="5"/><ellipse cx="17" cy="9" rx="4" ry="5"/><path d="M3 9h8M13 9h8M3 19h18M5 14v5M19 14v5"/></svg>';
IC.winery='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M7 3h10l-1 7a4 4 0 0 1-8 0z"/><path d="M12 14v6M8 21h8"/><path d="M8.2 7h7.6"/></svg>';
{const d=document.querySelector('#dock');if(d&&!d.querySelector('[data-go="vigne"]')){const b=document.createElement('button');b.dataset.go='vigne';b.setAttribute('aria-label','Vignoble');const isl=d.querySelector('[data-go="island"]');isl.after(b);const fl=d.querySelector('[data-go="floor"]');if(fl)b.after(fl)}const lab=d&&d.querySelector('[data-go="lab"]');if(lab)lab.remove()}
/* the content of a tab of any page, without its page head */
const RAWS={};function tabBody(scr,t){const keep=tabs[scr];tabs[scr]=t;let h='';try{h=(RAWS[scr]||SCREENS[scr])()}finally{tabs[scr]=keep}const at=h.indexOf('<div class="tabs">');if(at<0)return h;const close=h.indexOf('</div>',at);return h.slice(close+6)}
/* Vignoble: the vines, the calendar, the grape market */
tabs.vigne=tabs.vigne||'parcels';
SCREENS.vigne=()=>{const t=['parcels','calendar','grapes'].includes(tabs.vigne)?tabs.vigne:'parcels';const head=`<div class="kick">Vignoble</div><div class="h1">${{parcels:'The vines.',calendar:'The year in the vines.',grapes:'Grapes and must.'}[t]}</div><div class="tabs">${[['parcels','Les parcelles'],['calendar','Calendar'],['grapes','Grape market']].map(([k,n])=>`<button class="${t===k?'on':''}" data-act="tab" data-k="vigne" data-v="${k}">${n}</button>`).join('')}</div>`;
 if(t==='parcels')return head+`<div class="stag">${vignobleHTML()}</div>`;if(t==='calendar')return head+tabBody('winery','domaine');return head+tabBody('winery','market').replace('<div class="stag">','<div class="stag">'+grapeBuyHTML())};
/* every page gets an index: chapters down the side, in groups */
const PLAN={
 winery:{kick:'Cuverie',h1:'Make the wine.',groups:[['Make',['cuvees','lab','sparkling']],['Cellar',['cellar','somm','auto']],['Archive',['library','table']]],hide:['vignoble','domaine','market','works','chai','world'],names:{cuvees:'Cuvées',cellar:'In the cellar',sparkling:'Bubbles',library:'Vintages',lab:'Le laboratoire',table:'The table',somm:'Sommeliers',auto:'Automation'}},
 atelier:{kick:'Maison',h1:'Dress the house.',groups:[['Design',['bottles','boxes','maison']],['Brand',['brand','social','web']]],hide:[],names:{maison:'Identity & glass',brand:'House mark',social:'Glimpse',web:'Website',boxes:'Gift boxes',bottles:'Bottles'}},
 market:{kick:'Marché',h1:'Who pours it.',groups:[['Sell',['products','channels','clubs','shops','auctions']],['Keep',['library','archive']]],hide:['books','comps','awards'],names:{products:'Bottles for sale',channels:'Channels',clubs:'Restaurants & clubs',shops:'Boutiques',auctions:'Auctions',library:'Library',archive:'Archive'}},
 aura:{kick:'Renommée',h1:'What the world says.',groups:[['Your name',['recog','classement','perception','seals']],['Press & prizes',['press','shows','honours']],['The world',['trade','world','patrons','resorts']]],hide:['map','lustre'],names:{classement:'Le Classement',recog:'Recognition',perception:'Perception',seals:'Seals',press:'Press',shows:'Award houses',honours:'Honours',trade:'The trade',world:'World of wine',patrons:'Patrons',resorts:'Hotels & palaces'}},
 vigne:{groups:[['',['parcels','calendar','grapes']]],hide:[]},
 floor:{groups:[['',['plan','chai','visitors']]],hide:[]}};
for(const [scr,P] of Object.entries(PLAN)){const _f=SCREENS[scr];if(!_f)continue;RAWS[scr]=_f;const order=P.groups.flatMap(g=>g[1]);
 SCREENS[scr]=()=>{if(P.hide.includes(tabs[scr])||(tabs[scr]&&!order.includes(tabs[scr])&&scr!=='floor'))tabs[scr]=order[0];if(!tabs[scr])tabs[scr]=order[0];let h=_f();
  const at=h.indexOf('<div class="tabs">');if(at<0)return h;const close=h.indexOf('</div>',at);const inner=h.slice(at+18,close);const btns={};inner.replace(/<button[^>]*data-v="([^"]+)"[^>]*>[\s\S]*?<\/button>/g,(m,v)=>{if(!btns[v])btns[v]=m;return m});
  let idx='';for(const [g,ks] of P.groups){const items=ks.filter(k=>btns[k]);if(!items.length)continue;if(g)idx+=`<span class="tgrp">${g}</span>`;for(const k of items){let b=btns[k];if(P.names&&P.names[k])b=b.replace(/>([\s\S]*?)<\/button>$/,`>${P.names[k]}</button>`);idx+=b}}
  for(const [v,b] of Object.entries(btns))if(!order.includes(v)&&!P.hide.includes(v))idx+=b;
  let head=h.slice(0,at);if(P.h1)head=head.replace(/<div class="kick"[^>]*>[\s\S]*?<\/div>/,`<div class="kick">${P.kick}</div>`).replace(/<div class="h1"[^>]*>[\s\S]*?<\/div>/,`<div class="h1">${P.h1}</div>`);
  return head+`<div class="tabs vindex">${idx}</div>`+h.slice(close+6)}}
/* the old Winery tabs that moved keep working when something sends you there */
{const _go=go;go=function(v){if(v==='winery'&&['vignoble','domaine','market'].includes(tabs.winery)){tabs.vigne={vignoble:'parcels',domaine:'calendar',market:'grapes'}[tabs.winery];tabs.winery='cuvees';v='vigne'}if(v==='winery'&&tabs.winery==='chai'){tabs.floor='chai';tabs.winery='cuvees';v='floor'}if(v==='winery'&&tabs.winery==='works'){tabs.floor='plan';tabs.winery='cuvees';v='floor'}if(v==='lab'){tabs.winery='lab';v='winery'}return _go(v)}}
{const _tab=ACT.tab;ACT.tab=d=>{if(d.k==='winery'&&['vignoble','domaine','market'].includes(d.v)){tabs.vigne={vignoble:'parcels',domaine:'calendar',market:'grapes'}[d.v];go('vigne');return}if(d.k==='winery'&&d.v==='chai'){tabs.floor='chai';go('floor');return}if(d.k==='vigne'){tabs.vigne=['parcels','calendar','grapes'].includes(d.v)?d.v:({domaine:'calendar',vignoble:'parcels',market:'grapes'}[d.v]||'parcels');blip('tap');if(view!=='vigne')go('vigne');else render(false);return}_tab(d)}}
ACT.vgosomm=()=>{closeSheet();tabs.winery='somm';go('winery')};
/* the house name and season in the top bar */
{const _tb=topbar;topbar=function(){_tb();const t=$('#top');if(t&&!t.querySelector('.vsect')){const s=document.createElement('span');s.className='vsect';t.insertBefore(s,t.firstChild.nextSibling)}const s=t&&t.querySelector('.vsect');if(s&&S)s.textContent=DESKUI.NAMES[view]||''}}
/* keyboard 1-7 follow the new order (the desk listens to DESKUI.SECTIONS) */
