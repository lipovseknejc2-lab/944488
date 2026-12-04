/* ================= MEMORY ENGINE: one forgetting curve per fact (v0.8) =================
   Until v0.7 Lumen tracked forgetting per TOPIC, so one shaky fact hid among five solid
   ones. Now every fact (knowledge component) carries its own memory state, using the
   DSR model of FSRS, the open-source scheduler that Anki adopted:
     D  difficulty   1–10, how hard this fact is FOR YOU
     S  stability    days until recall falls to 90%
     R  retrievability, the chance you recall it now: R(t) = (1 + 19/81 · t/S)^−0.5
        (a power curve: a mix of fast- and slow-fading memories fits real data
        better than one exponential)
   After every answer S and D are updated from the grade and from R at that moment:
   recalling something that was nearly forgotten raises stability most (the
   spacing effect, in one formula). Grades come from your answer and how sure you
   were:  wrong → Again · right but guessing or hinted → Hard · fairly sure → Good ·
   certain → Easy. Default FSRS-4.5 weights (Ye 2022–24, open-spaced-repetition).
   A fact is DUE when R drops below 90% (FSRS’s default desired retention).
   Same-day repeats only nudge stability (FSRS-5 short-term rule): cramming the
   same fact twice in an hour is not the same as recalling it tomorrow.          */
const FW=[0.40255,1.18385,3.173,15.69105,7.1949,0.5345,1.4604,0.0046,1.54575,0.1192,1.01925,1.9395,0.11,0.29605,2.2698,0.2315,2.9898,0.51655,0.6621];
const FSF=19/81,FSC=-0.5,DRET=0.9;
function fsR(t,S){return Math.pow(1+FSF*Math.max(0,t)/Math.max(.05,S),FSC);}
function fsInterval(S,r){r=r||DRET;return S/FSF*(Math.pow(r,1/FSC)-1);}          // = S when r = 0.9
function fsD0(G){return clamp(FW[4]-Math.exp(FW[5]*(G-1))+1,1,10);}
function fsGrade(ok,conf,hinted,self){if(self!=null)return self===2?3:self===1?2:1;if(!ok)return 1;if(hinted||conf==='g')return 2;return conf==='s'?4:3;}
/* one step of the model; m may be null (first time the fact is met) */
function fsStep(m,G,now){if(now==null)now=Date.now();
  if(!m||!m.S)return {S:Math.max(.1,FW[G-1]),D:fsD0(G),last:now,reps:1,lapses:G===1?1:0};
  const t=(now-m.last)/DAY,o=Object.assign({},m);o.reps=(m.reps||0)+1;
  const dD=-FW[6]*(G-3),D1=m.D+dD*(10-m.D)/9;o.D=clamp(FW[7]*fsD0(4)+(1-FW[7])*D1,1,10);
  if(t<.5){o.S=Math.max(.05,m.S*Math.exp(FW[17]*(G-3+FW[18])));if(G===1)o.lapses=(m.lapses||0)+1;o.last=now;return o;} // same day
  const R=fsR(t,m.S);
  if(G===1){const Sf=FW[11]*Math.pow(m.D,-FW[12])*(Math.pow(m.S+1,FW[13])-1)*Math.exp(FW[14]*(1-R));o.S=Math.max(.05,Math.min(Sf,m.S));o.lapses=(m.lapses||0)+1;}
  else{const a=1+(11-m.D)*Math.pow(m.S,-FW[9])*(Math.exp(FW[10]*(1-R))-1)*(G===2?FW[15]:1)*(G===4?FW[16]:1)*Math.exp(FW[8]);o.S=Math.min(36500,m.S*a);}
  o.last=now;return o;}
/* read-outs used across the app */
function kcMem(kc,src){const k=(src&&src[kc])||store.kc[kc];return k&&k.m?k.m:null;}
function kcR(kc,now,src){const m=kcMem(kc,src);return m?fsR(((now||Date.now())-m.last)/DAY,m.S):null;}
function kcDue(kc,now){const r=kcR(kc,now);return r!=null&&r<DRET;}
function kcNext(kc){const m=kcMem(kc);return m?m.last+fsInterval(m.S)*DAY:null;}
/* topic-level summary from its facts: how many are strong, fading, due */
function themeMem(id,now){now=now||Date.now();const kcs=LIB.kcOfTheme(id);let met=0,due=0,strong=0,sumR=0,next=Infinity;
  kcs.forEach(k=>{const m=kcMem(k);if(!m)return;met++;const r=fsR((now-m.last)/DAY,m.S);sumR+=r;if(r<DRET)due++;if(m.S>=21)strong++;next=Math.min(next,m.last+fsInterval(m.S)*DAY);});
  return {kcs:kcs.length,met,due,strong,meanR:met?sumR/met:null,next:met?next:null};}
/* a forecast of the coming days, for the day card and the tests */
function dueForecast(days){days=days||7;const now=Date.now(),out=Array(days).fill(0);
  Object.keys(store.kc).forEach(k=>{const n=kcNext(k);if(n==null)return;const d=Math.floor((n-now)/DAY);out[clamp(d,0,days-1)]+=d<days?1:0;});return out;}
