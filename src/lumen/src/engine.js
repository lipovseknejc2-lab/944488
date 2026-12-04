
/* ================= ENGINE v0.4: ability, Maximum, compass directions =================
   Ability: one estimate per subject on Lumen's 0–10 difficulty scale, with an
   uncertainty (sd) that shrinks with every answer and grows slowly while you are
   away (Glickman's rating deviation, Glicko 1995/1999). P(correct) is logistic in
   (ability − difficulty), as in item response theory (Lord 1980).
   Maximum: the point where your general knowledge stops. It is only "found" when
   several independent checks agree (adaptive-testing stopping rules: standard
   error and change-in-ability, Stafford et al. 2019; the ceiling/discontinue
   rule of psychometric tests: repeated misses above the level), across several
   days and sessions, and when at least three subjects land in the same band.   */
const GK=7, KA=1.15, BLVL=[1.2,3.2,5,6.8];
function pAb(mu,b){return 1/(1+Math.exp(-KA*(mu-b)));}
function abState(sub,src){src=src||store.ab;const p=store.prof&&store.prof.prior?store.prof.prior[sub]:null;
  return src[sub]||{mu:p==null?3.6:[2.6,4.2,5.6][p],sd:2.2,n:0,last:0,days:[],sess:0,hist:[],miss:[]};}
function abNow(st,now){if(!st.last)return st;const d=Math.max(0,((now||Date.now())-st.last)/DAY);return Object.assign({},st,{sd:Math.min(2.4,Math.sqrt(st.sd*st.sd+.004*d))});}
function abUpdate(st,b,ok){const p=pAb(st.mu,b),I=KA*KA*p*(1-p),v=1/(1/(st.sd*st.sd)+I);
  st.mu=clamp(st.mu+v*KA*((ok?1:0)-p),0,11);st.sd=Math.max(.18,Math.sqrt(v));st.n++;
  if(!ok){st.miss=(st.miss||[]).concat(+b.toFixed(2)).slice(-24);}}
function stableOK(st){const h=st.hist||[];if(h.length<3)return false;const t=Date.now()-2*DAY;let old=null;h.forEach(x=>{if(x[0]<=t)old=x;});return !!old&&Math.abs(old[1]-st.mu)<=.35;}
function subMax(sub){const st=abNow(abState(sub));
  const ok={answers:st.n>=30,days:(st.days||[]).length>=3,sessions:(st.sess||0)>=4,precise:st.sd<=.45,stable:stableOK(st),ceiling:(st.miss||[]).filter(b=>b>=st.mu-.25).length>=3};
  const met=Object.values(ok).filter(Boolean).length;return {sub,mu:st.mu,sd:st.sd,n:st.n,ok,found:met===6,prog:met/6};}
function maximum(){const subs=SUBJECTS.map(subMax),found=subs.filter(s=>s.found).sort((a,b)=>a.mu-b.mu);let best=[];
  for(let i=0;i<found.length;i++){let j=i;while(j+1<found.length&&found[j+1].mu-found[i].mu<=2)j++;if(j-i+1>best.length)best=found.slice(i,j+1);}
  let M=null;if(best.length>=3){let sw=0,sm=0;best.forEach(s=>{const w=1/(s.sd*s.sd);sw+=w;sm+=w*s.mu;});M=sm/sw;}
  return {subs,found,cluster:best,M,ready:M!=null};}
function horizonName(M){if(M==null)return null;
  if(M>=8.5)return ['Polymath','Far beyond the map of general knowledge'];
  if(M>=GK)return ['Polymath','Beyond the Map: past general knowledge'];
  if(M>=6.2)return ['Scholar','At the edge of general knowledge'];
  if(M>=5)return ['Sharp generalist','Deep into general knowledge'];
  if(M>=3.5)return ['Well-informed','Solid general knowledge'];
  return ['Explorer','Building the foundations'];}

/* ---------- Compass: 16 ways of meeting material ----------
   Four main lines (Recall · Picture · Reason · Connect) with three
   in-between directions each. Every answer is filed under one direction.
   Lumen scores each direction by what it MEASURES: accuracy, and above all
   whether facts met that way are still remembered days later. Stated
   preferences only nudge (learning-style matching is not supported by
   evidence: Pashler et al. 2008). The 16 scores are your hidden style.     */
const MODES=[
 ['Recall','Pulling answers from memory','who recalls cold'],['Type it','Writing the answer yourself','who writes it out'],['Numbers','Estimating amounts and sizes','with a feel for numbers'],['Dates','Placing events in time','with a head for dates'],
 ['Picture','Timelines and pictures of order','who sees timelines'],['Sequence','Putting things in the right order','who thinks in sequences'],['Before / after','Comparing when things happened','who compares eras'],['Cause','Why things happen','who asks why'],
 ['Reason','Weighing several options at once','who weighs options'],['Judge','Spotting true and false claims','who spots false claims'],['Choose','Picking the one right answer','who picks precisely'],['Name it','Names, places and people','with a memory for names'],
 ['Connect','Linking pairs of ideas','who links ideas'],['Flip','Questions turned around','who thinks in reverse'],['Rebuild','From the answer back to the question','who rebuilds questions'],['Listen','Hearing questions read aloud','who learns by ear']];
const AXN=[['The Rememberer','Recall'],['The Mapmaker','Picture'],['The Reasoner','Reason'],['The Connector','Connect']];
function modeOf(q,au){if(au)return 15;
  switch(q.type){case'recall':return q.ask?14:0;case'text':return 1;case'slider':return q.year?3:2;case'order':return q.dyn==='tl'?4:5;
    case'why':return 7;case'multi':return 8;case'match':return 12;case'tf':return q.dyn==='before'?6:q.rev?13:9;case'mcq':return q.rev?13:q.dyn==='opts'?11:10;}
  return 10;}
const CHMODES={see:[2,3,4,5,6],hear:[15],read:[8,9,10,11],do:[0,1,7,14]};
function mdStat(i,src){src=src||store.md;return src[i]||{n:0,c:0,rt:0,rh:0};}
function modeScores(src){src=src||store.md;let N=0,C=0,RT=0,RH=0;for(let i=0;i<16;i++){const s=mdStat(i,src);N+=s.n;C+=s.c;RT+=s.rt;RH+=s.rh;}
  const aAll=(C+1)/(N+2),rAll=(RH+1)/(RT+2),pm=profileModes(),pref=Array(16).fill(1);
  Object.entries(CHMODES).forEach(([ch,ms])=>ms.forEach(i=>pref[i]=pm[ch]==null?1:pm[ch]));
  return MODES.map((m,i)=>{const s=mdStat(i,src),a=(s.c+aAll*4)/(s.n+4),r=(s.rh+rAll*4)/(s.rt+4);
    return clamp(.5+1.6*(a-aAll)+2*(r-rAll)+.06*(pref[i]-1),.08,.98);});}
function compassPos(sc){sc=sc||modeScores();const m=sc.reduce((a,b)=>a+b,0)/16;let vx=0,vy=0;
  sc.forEach((v,i)=>{const t=i*Math.PI/8;vx+=(v-m)*Math.sin(t);vy+=(v-m)*Math.cos(t);});
  return {a:Math.atan2(vx,vy),m:Math.hypot(vx,vy)};}
function answersTotal(){let n=0;for(let i=0;i<16;i++)n+=mdStat(i).n;return n;}
function learnerType(){const sc=modeScores(),p=compassPos(sc),n=answersTotal();
  if(n<12)return {name:'Still mapping you',sub:'Answer a few sessions and your directions appear.',ax:-1,mode:-1,p};
  if(p.m<.05)return {name:'The All-rounder',sub:'Every direction works about equally well for you.',ax:-1,mode:-1,p};
  const deg=((p.a*180/Math.PI)+360)%360,ax=Math.round(deg/90)%4;let bm=-1,bv=-1;
  for(let k=-3;k<=3;k++){if(!k)continue;const i=(ax*4+k+16)%16;if(mdStat(i).n>=3&&sc[i]>bv){bv=sc[i];bm=i;}}
  return {name:AXN[ax][0],sub:bm>=0?'Subtype: '+MODES[bm][0]+'. You do best '+MODES[bm][1].charAt(0).toLowerCase()+MODES[bm][1].slice(1)+'.':'Your strongest side is '+AXN[ax][1].toLowerCase()+'.',ax,mode:bm,p};}
/* Drift: is your path steady or changing? Circular statistics on the session
   dots plus a two-sided CUSUM on their angle (Page 1954, Biometrika).        */
function drift(){const D=store.cdots||[];if(D.length<4)return {state:'new',label:'Still mapping',text:'A few more sessions and Lumen can tell whether your path is steady or changing.'};
  const mean=(a)=>{let x=0,y=0;a.forEach(d=>{x+=Math.sin(d.a);y+=Math.cos(d.a);});return {a:Math.atan2(x,y),R:Math.hypot(x,y)/a.length};};
  const all=mean(D),rec=mean(D.slice(-5));let sp=0,sn=0,hit=0;
  D.forEach(d=>{const x=Math.sin(d.a-all.a);sp=Math.max(0,sp+x-.25);sn=Math.max(0,sn-x-.25);if(sp>1.2||sn>1.2)hit=1;});
  const near=Math.round((((rec.a*180/Math.PI)+360)%360)/22.5)%16;
  if(hit&&Math.abs(Math.sin((rec.a-all.a)/2))>.2)return {state:'shift',label:'Shifting toward '+MODES[near][0],text:'Your last sessions point somewhere new. Lumen is following you and adjusting your mix.'};
  if(rec.R<.4)return {state:'explore',label:'Exploring',text:'Your recent sessions point in different directions. Lumen keeps the mix wide.'};
  return {state:'steady',label:'Steady path',text:'Your sessions keep pointing the same way. Lumen leans into it, and still trains the other sides.'};}

/* ---------- question difficulty and hidden-style weights ---------- */
function predict(q,thSrc,kcSrc,abSrc){const st=thState(q.th,thSrc),k=(kcSrc&&kcSrc[q.kc])||store.kc[q.kc];const s=k&&k.n?.5*st.s+.5*k.s:st.s;
  const pOld=sig(5*(s-q.d)+1.2+fmtSkill(q.type)),ab=abNow(abState(TH[q.th].sub,abSrc));
  const pa=pAb(ab.mu,q.b);let p=.6*pa+.4*pOld+(k&&k.n&&k.s<.4?-.08:0);
  const m=k&&k.m;if(m){const R=fsR((Date.now()-m.last)/DAY,m.S),ease=q.type==='recall'||q.type==='text'?0:.35; // recognition is easier than recall
    p=.65*p+.35*(R+(1-R)*ease);}
  return clamp(p,.02,.99);}
function styleWeight(q,P){const i=modeOf(q),sc=(P&&P.ms)||modeScores(),st=mdStat(i);let w=1.3*(sc[i]-.5);
  if(st.n<3)w+=.35; // explore: the compass needs evidence from every direction
  if(store.set.stretch&&P&&P.weakAx!=null&&Math.floor(((i+2)%16)/4)===P.weakAx)w+=.3; // keep training the weakest side
  const goal=(store.prof&&store.prof.goal)||'broad';
  if(goal==='trivia'&&/mcq|tf|text|slider/.test(q.type))w+=.2;if(goal==='think'&&/order|match|multi|why/.test(q.type))w+=.25;
  return w+((P&&P.typeAdj[q.type])||0);}
function weakAxis(sc){sc=sc||modeScores();const a=[0,1,2,3].map(x=>{let s=0;for(let k=-2;k<=1;k++)s+=sc[(x*4+k+16)%16];return s;});return a.indexOf(Math.min(...a));}
function themeOpen(T){if(T.basic)return false;if(T.lvl<=1)return true;const ab=abState(T.sub);if(ab.mu>=BLVL[T.lvl]-1.6)return true;
  return THEMES.some(U=>U.sub===T.sub&&!U.basic&&U.lvl===T.lvl-1&&store.th[U.id]&&mastery(store.th[U.id])>=.45);}

/* ---------- session plan ---------- */
const LEN={short:6,std:10,long:15};
/* The planner is a small pipeline: planBase picks themes and the pool, then each
   registered stage refines the plan in order (daily budget, …). Priority works the
   same way. Stages register themselves; nothing is monkey-patched.               */
const PLAN_STAGES=[],PRIO_STAGES=[];
function planSession(opt){opt=opt||{};let plan=planBase(opt);for(const f of PLAN_STAGES)plan=f(plan,opt)||plan;return plan;}
function qPriority(q,P){let p=qPrioBase(q,P);for(const f of PRIO_STAGES)p=f(q,P,p);return p;}
function planBase(opt){
  opt=opt||{};const P=dayParams(),now=Date.now(),S0=store.set,goal=(store.prof&&store.prof.goal)||'broad',MX=maximum();
  P.ms=modeScores();P.weakAx=weakAxis(P.ms);
  const enabled=Object.keys(S0.types).filter(t=>S0.types[t]);
  const phase=MX.ready?'widen':'calibrate';
  let themes,pool;
  if(opt.kcs){const set=new Set(opt.kcs);pool=ALLQ.filter(q=>set.has(q.kc)&&enabled.includes(q.type));themes=uniq(pool.map(q=>q.th));}
  else if(opt.theme){themes=[opt.theme];pool=LIB.query({themes,types:enabled});}
  else{
    const rqTh={};Object.entries(store.rq||{}).forEach(([kc,r])=>{if(r.due<=now){const th=kc.split(':')[0];rqTh[th]=(rqTh[th]||0)+1;}});
    const subN={};SUBJECTS.forEach(s=>subN[s]=(store.ab[s]||{}).n||0);
    const sc=THEMES.filter(T=>!T.basic&&themeOpen(T)).map(T=>{const st=thState(T.id),ab=abState(T.sub);let p=0;
      if(isDue(st,T.id))p+=P.reviewBias+(1-recallP(st,now))+.25*Math.min(4,themeMem(T.id,now).due);else if(!st.n)p+=P.newBias+(goal==='broad'?.5:0);else p+=.6*(1-mastery(st));
      if(rqTh[T.id])p+=1.6+.3*rqTh[T.id];
      if(S0.focus.length&&S0.focus.includes(T.sub))p+=1.6;
      if(subN[T.sub]<10)p+=.7; // breadth: every subject needs evidence for its Maximum
      const tb=BLVL[T.lvl];
      if(phase==='widen'){if(tb>=MX.M-1.2&&tb<=MX.M+1.8)p+=1;if(!st.n)p+=.6;}
      else p-=.35*Math.max(0,tb-ab.mu-.5); // calibrating: climb gently
      if(goal==='deep'&&st.n)p+=.8;if(T.sub==='Mixed'&&store.sessions>0)p-=.6;
      if(store.flows&&store.flows[T.id]&&!store.flows[T.id].done)p-=.8; // already flowing: comes back as threads instead
      return {id:T.id,sub:T.sub,p:p+Math.random()*.9};}).sort((a,b)=>b.p-a.p);
    const N0=Math.round(LEN[S0.len]*P.lenMult),K=clamp(Math.round(N0/2.5),3,goal==='deep'?3:6);
    themes=[];const subs=new Set();
    if(!store.sessions&&!Object.keys(store.th).length)themes.push('mix-start');
    // diversity: at least three different subjects, so several Maximums can be compared
    sc.forEach(x=>{if(themes.length<K&&!themes.includes(x.id)&&(!subs.has(x.sub)||subs.size>=3)){themes.push(x.id);subs.add(x.sub);}});
    /* THEME FLOWS (v0.7): a theme opened in depth leaves threads behind: its unseen facts
       return 1–2 at a time in later sessions, mixed in among other topics (interleaving,
       Rohrer & Taylor 2007; spacing, Cepeda et al. 2006). */
    const flows=Object.entries(store.flows||{}).filter(([id,f])=>!f.done&&f.next<=now&&TH[id]&&f.kcs.length).sort((a,b)=>a[1].next-b[1].next).slice(0,2);
    flows.forEach(([id])=>{if(!themes.includes(id))themes.push(id);});
    P.flowKc=new Set(flows.flatMap(([id,f])=>f.kcs.slice(0,2)));
    pool=LIB.query({themes,types:enabled});
    // anchors: basics, used as surprise questions after the Maximum (or when a basic slipped)
    const need=Object.values(store.anc||{}).reduce((a,b)=>a+b,0);
    const basics=LIB.query({themes:THEMES.filter(T=>T.basic).map(T=>T.id),types:enabled});
    pool=pool.concat(basics.filter(q=>phase==='widen'||need>0||abState(TH[q.th].sub).mu<2.8||(store.anc||{})[TH[q.th].sub]));
  }
  const N=opt.kcs?Math.min(10,uniq(pool.map(q=>q.kc)).length):opt.theme?Math.min(10,uniq(pool.map(q=>q.kc)).length):Math.min(uniq(pool.map(q=>q.kc)).length,Math.max(4,Math.round(LEN[S0.len]*P.lenMult)));
  const need=Object.values(store.anc||{}).reduce((a,b)=>a+b,0);
  const anchors=opt.theme||opt.kcs?0:phase==='widen'?(N>=8?1:0)+(need>0?1:0):(need>0?1:0);
  // calibration starts easy (≈85% right) and probes upward as evidence builds (basal → ceiling)
  const nAvg=SUBJECTS.reduce((a,s)=>a+((store.ab[s]||{}).n||0),0)/SUBJECTS.length;
  const calT=clamp(.86-.16*Math.min(1,nAvg/30),.68,.9);
  const due=themes.filter(id=>isDue(thState(id),id)).length,fresh=themes.filter(id=>!thState(id).n).length;
  return {themes,pool,N,P,due,fresh,theme:opt.theme||null,phase,M:MX.M,anchors,calT,kcs:opt.kcs||null};
}
function qPrioBase(q,P){const qh=store.qh[q.id],now=Date.now();let p=styleWeight(q,P);
  if(P.flowKc&&P.flowKc.has(q.kc))p+=2.4;
  const R=kcR(q.kc,now);if(R!=null&&R<DRET)p+=1.4+6*(DRET-R);
  const kc=store.kc[q.kc];p+=kc&&kc.n?(1-clamp(kc.s,0,1))*.9:.5;
  if(!qh)p+=.8;else{if(qh.lastOk===0)p+=1.2;else if(now-qh.last<2*DAY)p-=2.2;else p-=.4*Math.min(qh.n,4);}
  const r=(store.rq||{})[q.kc];if(r){if(q.type===r.lt)p-=1.5; // come back in a different form
    if(r.due<=now){p+=3;if(q.type===r.lt)p-=1;if(r.step>=1&&q.type==='why')p+=1.4;}}
  return p;}
