/* ================= DAILY LEARNING BUDGET (v0.6) =================
   You cannot usefully learn 1,000 things in a day.
   • ~20 NEW facts a day (Anki’s default new-card limit: new items create reviews
     on the following days; 20 new/day grows to ≈200 reviews/day) – Matuschak
     estimates ~20 new prompts fits a ~10-minute daily review budget.
   • Adaptive 12–30: raised when first tries on new facts go well, lowered when not.
   • Criterion: a new fact counts as “learned today” after one correct recall.
     Extra same-day repeats are overlearning: big gain at 1 week that fades fast
     (Rohrer et al. 2005; Rohrer & Taylor 2006). Spacing the next recalls across
     days (successive relearning, Rawson & Dunlosky 2011) is what lasts.
   • After the budget: CONSOLIDATE – 5-question rounds, no new facts, harder
     formats (recall, why, type-it) on what you met. Past ≈150 answers: REST –
     4-question light rounds, with an honest note that more now adds little.
   • A “learning day” is counted when ≥ 60% of the day’s budget was learned.   */
const BUDGET={base:20,min:12,max:30,qCap:90,restCap:150,dayFrac:.6};
function dayRec(td){store.days=store.days||{};td=td||todayStr();return store.days[td]||(store.days[td]={nw:{},q:0,ok:0,s:0,fn:0,fok:0});}
function dayBudgetN(){const ds=store.days||{},keys=Object.keys(ds).filter(k=>k!==todayStr()).slice(-7);let n=0,ok=0;
  keys.forEach(k=>{n+=ds[k].fn||0;ok+=ds[k].fok||0;});if(n<12)return BUDGET.base;const a=ok/n;
  const f=a>=.9?1.5:a>=.82?1.25:a>=.7?1:a>=.6?.8:.6;return clamp(Math.round(BUDGET.base*f),BUDGET.min,BUDGET.max);}
function dueBacklog(){let n=0;for(const k in store.kc){if(kcDue(k))n++;}return n;}
function dayBudget(){const D=dayRec(),B=Math.max(BUDGET.min-6,dayBudgetN()-Math.floor(dueBacklog()/3)),learned=Object.values(D.nw).filter(v=>v).length,met=Object.keys(D.nw).length;
  let mode='learn';if(learned>=B||met>=Math.round(B*1.35)||D.q>=BUDGET.qCap)mode='consolidate';if(D.q>=BUDGET.restCap)mode='rest';
  return {B,learned,met,rem:Math.max(0,B-learned),q:D.q,sess:D.s,mode,pct:Math.min(1,learned/B)};}
function dayLog(kc,ok,isNew){const D=dayRec();D.q++;if(ok)D.ok++;if(isNew&&!(kc in D.nw)){D.fn++;if(ok)D.fok++;}
  if(isNew||kc in D.nw)D.nw[kc]=D.nw[kc]||(ok?1:0);}
function learnDays(){const ds=store.days||{};let n=0;Object.values(ds).forEach(d=>{const l=Object.values(d.nw||{}).filter(v=>v).length;if(l>=Math.round((d.B||BUDGET.base)*BUDGET.dayFrac))n++;});return n;}
function dayClose(){const D=dayRec(),DB=dayBudget();D.s++;D.B=DB.B;
  const ks=Object.keys(store.days).sort((a,b)=>new Date(a)-new Date(b));if(ks.length>60)ks.slice(0,ks.length-60).forEach(k=>delete store.days[k]);}
const HARD={recall:1.6,why:1.8,text:1.4,order:1,slider:.8};
/* wrap the planner: the budget limits NEW facts, never reviews */
PLAN_STAGES.push(function budgetStage(plan,opt){const DB=dayBudget();plan.DB=DB;
  if(opt.kcs)return plan;
  const seen=kc=>!!(store.kc[kc]&&store.kc[kc].n)||(kc in dayRec().nw);
  const enabled=Object.keys(store.set.types).filter(t=>store.set.types[t]);
  if(DB.mode!=='learn'){
    let p2=opt.theme?plan.pool.filter(q=>seen(q.kc)):ALLQ.filter(q=>seen(q.kc)&&enabled.includes(q.type));
    if(uniq(p2.map(q=>q.kc)).length>=3){plan.pool=p2;plan.themes=uniq(p2.map(q=>q.th));}
    else if(opt.theme){const nk=uniq(plan.pool.map(q=>q.kc)).slice(0,3);plan.pool=plan.pool.filter(q=>nk.includes(q.kc));} // a taste of a new topic
    plan.N=Math.min(DB.mode==='rest'?4:5,uniq(plan.pool.map(q=>q.kc)).length);plan.P.hard=DB.mode==='consolidate'?1:.5;plan.fresh=0;
  }else{
    const kcs=uniq(plan.pool.map(q=>q.kc)),nk=kcs.filter(k=>!seen(k));
    if(nk.length>DB.rem){const keep=new Set(nk.slice(0,DB.rem));plan.pool=plan.pool.filter(q=>seen(q.kc)||keep.has(q.kc));
      const n2=uniq(plan.pool.map(q=>q.kc)).length;if(n2<plan.N)plan.N=n2;plan.fresh=Math.min(plan.fresh,DB.rem);}
  }
  return plan;});
PRIO_STAGES.push(function hardStage(q,P,p){if(P&&P.hard){p+=(HARD[q.type]||0)*P.hard;if(q.type==='tf'||q.type==='mcq')p-=.6*P.hard;}return p;});
function dayCardHTML(){const DB=dayBudget(),r=26,C=2*Math.PI*r,L=learnDays();
  const msg=DB.mode==='learn'?(DB.learned?'<b>'+DB.rem+' new</b> left for today, then review only.':'Up to <b>'+DB.B+' new facts</b> today. More than that mostly fades by next week.')
   :DB.mode==='consolidate'?'<b>New material is done for today.</b> Rounds are now short and harder, on what you met, so it sticks.'
   :'<b>You’ve done the useful work today.</b> More now adds little; tomorrow’s recall will count for more.';
  return '<div class="daycard m-'+DB.mode+'"><svg class="dring" viewBox="0 0 64 64"><circle cx="32" cy="32" r="'+r+'" class="dr0"/><circle cx="32" cy="32" r="'+r+'" class="dr1" style="stroke-dasharray:'+C.toFixed(1)+';stroke-dashoffset:'+(C*(1-DB.pct)).toFixed(1)+'"/>'+
   '<text x="32" y="30" class="drn">'+DB.learned+'</text><text x="32" y="43" class="drd">of '+DB.B+'</text></svg>'+
   '<div class="dtx"><div class="dk">Today’s learning'+(DB.mode!=='learn'?' · <span>'+(DB.mode==='rest'?'rest':'consolidate')+'</span>':'')+'</div><p>'+msg+'</p><div class="dl">'+plural(L,'learning day')+' so far'+dueLine()+'</div>'+flowLine()+'</div></div>';}
function dueLine(){let now=0;Object.keys(store.kc).forEach(k=>{if(kcDue(k))now++;});const f=dueForecast(2);const tm=Math.max(0,f[1]);
  return now||tm?' · <b>'+now+'</b> fading now'+(tm?', '+tm+' tomorrow':''):'';}
function flowLine(){const F=Object.entries(store.flows||{}).filter(([id,f])=>!f.done&&TH[id]);if(!F.length)return '';
  return '<div class="flows">'+F.slice(0,3).map(([id,f])=>'<span class="fl" style="--c:'+SUBJ[TH[id].sub]+'"><i style="width:'+Math.round((f.total-f.kcs.length)/f.total*100)+'%"></i>'+esc(TH[id].title)+' · '+(f.total-f.kcs.length)+'/'+f.total+'</span>').join('')+'</div>';}
/* compass: learning rhythm (last 14 days) and subject map */
function rhythmCard(){const ds=store.days||{},B=dayBudget().B,now=Date.now();let bars='',lds=0,tot=0;const W=300,bw=W/14;
  for(let i=13;i>=0;i--){const d=new Date(now-i*DAY),k=todayStr(d),r=ds[k],l=r?Object.values(r.nw||{}).filter(v=>v).length:0,bb=(r&&r.B)||B,ok=l>=Math.round(bb*BUDGET.dayFrac);tot+=l;if(ok)lds++;
    const h=Math.min(1.4,l/bb)*54,x=(13-i)*bw;bars+='<rect x="'+(x+3).toFixed(1)+'" y="'+(80-h).toFixed(1)+'" width="'+(bw-6).toFixed(1)+'" height="'+Math.max(h,1.5).toFixed(1)+'" rx="3" fill="'+(ok?'var(--good)':l?'var(--accent)':'var(--line)')+'" opacity="'+(ok?1:.6)+'"/>'+
      '<text x="'+(x+bw/2).toFixed(1)+'" y="96" class="rlab">'+(i===0?'today':'MTWTFSS'[(d.getDay()+6)%7])+'</text>';}
  const by=80-54;
  return '<div class="card rhythm"><svg viewBox="0 0 300 100" class="rsvg"><line x1="0" x2="300" y1="'+by+'" y2="'+by+'" stroke="var(--ink3)" stroke-dasharray="3 3" stroke-width="1"/><text x="298" y="'+(by-4)+'" class="rlab" style="text-anchor:end">daily budget</text>'+bars+'</svg>'+
   '<p class="insight" style="margin:6px 0 0"><b>'+plural(lds,'learning day')+'</b> in the last two weeks · '+plural(tot,'new fact')+' learned. A day counts when you learn at least 60% of that day’s budget. Steady days beat one long day: facts recalled again across several days last far longer than ones repeated in one sitting.</p></div>';}
function subjMap(){let s='<div class="card smap">';SUBJECTS.forEach(sub=>{const ab=store.ab[sub]||{},n=ab.n||0,f=Math.min(1,n/10);
  s+='<div class="sm"><i style="--c:'+SUBJ[sub]+';--f:'+(f*100).toFixed(0)+'%"></i><span>'+esc(sub)+'</span><b>'+(n>=10?'mapped':n?n+'/10':'–')+'</b></div>';});
  return s+'</div><p class="insight" style="margin:8px 4px 0">Each subject needs about ten answers before Lumen trusts its estimate of your level there. New this version: Music and Technology.</p>';}
