
/* ================= ADAPTIVE QUIZ ENGINE ================= */
let S=null,cur=null;
const quiz=$('#quiz'),qscroll=$('#qscroll'),qaction=$('#qaction'),sheet=$('#sheet');
const CONF=[['g','Guessing',1],['f','Fairly sure',2],['s','Certain',3]];
function startQuiz(opt){
  const plan=planSession(opt);
  if(!plan.pool.length||!plan.N){toast('Turn on more question formats in Compass');return;}
  const th={};uniq(plan.themes.concat(plan.pool.map(q=>q.th))).forEach(id=>th[id]=Object.assign({},thState(id)));
  S={plan,N:plan.N,step:0,asked:[],fams:new Set(),retryQ:[],inRetry:false,retryPos:0,first:{},xp:0,t0:Date.now(),done:false,th,tc:{},
     tree:Object.assign({},store.tree),kc:{},kcs:new Set(),right:0,answered:0,log:[],qh:{},seenTh:new Set(),prevTh:null,hearN:0,
     ab:{},md:{},rq:{},anc:Object.assign({},store.anc||{}),anchorsUsed:0,missedKC:[],
     newTh:new Set(plan.themes.filter(id=>!thState(id).n&&!TH[id].basic))};
  quiz.classList.add('open');next();
}
/* Picking the next question.
   Calibrating: start easy (≈85% right) and probe upward as evidence grows,
   like the basal → ceiling procedure of psychometric tests.
   After the Maximum: hold the learner near the edge (target accuracy), widen
   into new topics, repair missed facts in new forms, and slip in one easy
   "basics" question right after a hard one. No label ever says which is which. */
function choose(){
  const P=S.plan.P,base=S.plan.phase==='calibrate'?S.plan.calT:P.target,run=(S.right+base*2)/(S.answered+2),tgt=clamp(base+(base-run)*.8,.55,.97);
  const last=S.asked[S.asked.length-1];
  const wantAnchor=S.anchorsUsed<S.plan.anchors&&((last&&!last.anchor&&last.pred<.62&&S.step>=2)||S.step===S.N-2);
  const cand=S.plan.pool.filter(q=>!S.fams.has(q.fam)&&!S.kcs.has(q.kc));
  if(wantAnchor){const an=cand.filter(q=>q.anchor);if(an.length){const need=S.anc;an.sort((a,b)=>((need[TH[b.th].sub]||0)-(need[TH[a.th].sub]||0))||Math.random()-.5);return an[0];}}
  let best=null,bs=-1e9;
  const abM=Object.assign({},store.ab,S.ab);
  const capOf=id=>Math.max(2,Math.ceil(TH[id].facts.length*.6));
  cand.forEach(q=>{if(q.anchor&&S.plan.phase==='widen'&&!(S.anc[TH[q.th].sub]>0))return;
    if(S.newTh.has(q.th)&&S.plan.themes.length>1&&S.asked.filter(a=>a.th===q.th).length>=capOf(q.th))return; // keep the rest for later threads
    const p=predict(q,S.th,S.kc,abM);let sc=qPriority(q,P)-6*Math.abs(p-tgt)+Math.random()*.9;
    if(S.plan.phase==='widen'&&S.plan.M!=null&&q.b>=S.plan.M-.5&&q.b<=S.plan.M+1.5&&!q.anchor)sc+=.6;
    if(q.th===S.prevTh&&S.plan.themes.length>1)sc-=1.5;
    sc-=S.asked.filter(a=>a.th===q.th).length*.35;
    const recent=S.asked.slice(-3);sc-=recent.filter(a=>a.type===q.type).length*1.1;if(last&&last.type===q.type)sc-=1;
    const used=S.asked.filter(a=>a.type===q.type).length;sc-=Math.max(0,used-Math.ceil(S.N/5))*.8;
    if(sc>bs){bs=sc;best=q;}});
  return best;
}
function next(){
  if(!S.inRetry&&S.step<S.N){const q0=choose();
    if(q0){S.fams.add(q0.fam);S.kcs.add(q0.kc);if(q0.anchor)S.anchorsUsed++;const q=inst(q0);q.pred=predict(q0,S.th,S.kc,Object.assign({},store.ab,S.ab));S.asked.push(q);S.cq=q;render(q,false);return;}
    S.N=S.step;}
  S.inRetry=true;
  if(S.retryPos<S.retryQ.length){S.cq=S.retryQ[S.retryPos];render(S.cq,true);return;}
  results();
}
function progress(){const tot=S.N+S.retryQ.length,done=S.step+S.retryPos;
  $('#pfill').style.width=(done/Math.max(1,tot)*100)+'%';
  $('#qcount').textContent=S.inRetry?('Retry '+(S.retryPos+1)+'/'+S.retryQ.length):((S.step+1)+'/'+S.N);}
function hintsOn(q){const h0=store.set.hints;if(h0==='off')return false;if(h0==='on')return true;return S.th[q.th].s<.5||S.plan.P.moreHints;}
function render(q,retry){
  locked=false;S.hinted=false;S.au=false;S.qt0=Date.now();progress();
  const T=TH[q.th],st=S.th[q.th],col=SUBJ[T.sub],firstInSession=!S.seenTh.has(q.th);S.seenTh.add(q.th);
  const inner=h('div','qinner enter'+(q.rev&&!retry?' flipin':''));inner.style.setProperty('--sc',col);
  let hook='';
  if(firstInSession&&!retry){
    const hsc=(!st.n&&!T.basic)?SCENES.find(x=>(x.f||[]).some(k=>k.split(':')[0]===T.id)&&!(x.f||[]).includes(T.id+':'+q.f)):null;
    if(!st.n&&!T.basic)hook=(hsc?heroHTML(hsc,'band'):'')+'<div class="hook"><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.4 4.1 1.2 6L12 16.4 6.6 19.4l1.2-6L3.4 9.3l6-.7z"/></svg><span><b>New topic: '+esc(T.title)+'.</b> '+md(T.lead)+'</span></div>';
    else if(isDue(st,q.th))hook='<div class="hook"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4"/></svg><span><b>Review time.</b> Last seen '+agoText(st.last)+'. Recalling it now, just as it fades, makes it last longer.</span></div>';
  }
  const stretch=false;
  inner.innerHTML='<div class="chips"><span class="chip" style="background:color-mix(in srgb,'+col+' 14%,transparent);color:'+col+'">'+esc(T.sub)+'</span><span class="chip mode">'+MODES[modeOf(q)][0]+'</span>'+
    (q.rev&&!q.ask?'<span class="chip flip">↺ Flipped</span>':'')+((th0=>th0?'<span class="chip thread">Thread · '+esc(T.title)+' '+th0.n+'/'+th0.t+'</span>':'')(retry?null:threadOf(q)))+(retry?'<span class="chip amber">Second try</span>':'')+'</div>'+hook+
    (q.ask?'<h2 class="prompt jeoh">Here is the answer. What was the question?</h2>'
      :'<h2 class="prompt">'+esc(q.prompt)+'</h2><p class="instr">'+TYPES[q.type].instr+'</p>');
  const aloud=store.set.aloud;
  if(aloud!=='off'||(stretch&&TYPES[q.type].ch==='hear')){const sp=h('button','hintbtn','<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/></svg>Listen');sp.style.marginRight='8px';
    sp.style.background='var(--accent-soft)';sp.style.color='var(--accent)';sp.onclick=()=>{S.au=true;speak(q.type==='recall'&&q.ask?'The answer is: '+q.prompt+'. What was the question?':q.prompt);};inner.appendChild(sp);}
  const hintSlot=h('span');inner.appendChild(hintSlot);
  const root=h('div');inner.appendChild(root);
  qscroll.innerHTML='';qscroll.appendChild(inner);heroMount(inner);qscroll.scrollTop=0;qscroll.style.paddingBottom='';
  cur=builders[q.ask?'jeo':q.type](q,root,updAction);
  // read aloud automatically: "Read to me", or every 3rd question when stretching the hearing direction
  const hearStretch=store.set.stretch&&weakestChannel()==='hear'&&(++S.hearN%3===0);
  if(aloud==='auto'||hearStretch){S.au=true;setTimeout(()=>speak(q.type==='recall'&&q.ask?'The answer is: '+q.prompt+'. What was the question?':q.prompt),350);}
  if(cur.hint&&!retry&&hintsOn(q)){const hb=h('button','hintbtn','<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>Hint');
    hb.onclick=()=>{if(locked)return;const msg=cur.hint();if(!msg){hb.disabled=true;return;}S.hinted=true;hb.disabled=true;hb.insertAdjacentHTML('afterend','<p class="hintnote">'+esc(msg)+'</p>');};hintSlot.appendChild(hb);}
  buildAction(q);
}
function buildAction(q){
  if(q.type==='recall'&&!q.ask){qaction.innerHTML='<button class="btn" id="revealBtn">Reveal answer</button>';
    $('#revealBtn').onclick=()=>{cur.show();qaction.innerHTML='<div class="al"><span>Did you get it?</span><span>Be honest, it helps</span></div><div class="conf">'+
      [['0','Missed it'],['1','Partly'],['2','Got it']].map(([v,l])=>'<button class="cbtn" data-v="'+v+'"><span class="dots">'+[0,1,2].map(i=>'<i class="'+(i<=+v?'f':'')+'"></i>').join('')+'</span>'+l+'</button>').join('')+'</div>';
      qaction.querySelectorAll('.cbtn').forEach(b=>b.onclick=()=>submit(b.dataset.v==='2'?'f':b.dataset.v==='1'?'g':'f',+b.dataset.v));
      setTimeout(revealRecall,40);};return;}
  qaction.innerHTML='<div class="al"><span>How sure are you?</span><span id="alh">Answer first</span></div><div class="conf"></div>';
  const c=qaction.querySelector('.conf');
  CONF.forEach(([k,l,n])=>{const b=h('button','cbtn','<span class="dots">'+[1,2,3].map(i=>'<i class="'+(i<=n?'f':'')+'"></i>').join('')+'</span>'+l);b.disabled=true;b.onclick=()=>submit(k);c.appendChild(b);});
  updAction();
}
function revealRecall(){const r=qscroll.querySelector('.rca');if(!r)return;const top=r.offsetTop-12;if(top>qscroll.scrollTop)qscroll.scrollTo({top,behavior:'smooth'});}
function updAction(){const ok=cur&&cur.valid();qaction.querySelectorAll('.cbtn').forEach(b=>{if(!b.dataset.v)b.disabled=!ok||locked;});
  const a=$('#alh');if(a)a.textContent=ok?'Tap to check':'Answer first';}
function submit(conf,self){
  if(locked)return;if(!cur.isRecall&&!cur.valid())return;locked=true;
  qaction.querySelectorAll('.cbtn').forEach(b=>b.disabled=true);
  if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
  const q=S.cq,retry=S.inRetry,g=cur.isRecall?cur.grade(self===2):cur.grade();cur.reveal();
  const ok=g.correct,ci=todayCI();let gain=0,grow=0;const before=leafCount(S.tree);
  if(!retry){
    S.answered++;if(ok)S.right++;
    const st=S.th[q.th];st.s=clamp(st.s+.12*((ok?1:0)-q.pred),0,1.15);st.n++;if(ok)st.c++;
    const tc=S.tc[q.th]||(S.tc[q.th]=[0,0]);tc[1]++;if(ok)tc[0]++;
    const isNewKc=!S.kc[q.kc]&&!(store.kc[q.kc]&&store.kc[q.kc].n);try{dayLog(q.kc,ok,isNewKc);}catch(e){}
    const kc=S.kc[q.kc]||(S.kc[q.kc]=Object.assign({s:null,n:0},store.kc[q.kc]||{}));if(kc.s==null)kc.s=st.s;kc.s=clamp(kc.s+.2*((ok?1:0)-q.pred),0,1.15);kc.n++;kc.last=Date.now();
    kc.m=fsStep(kc.m,fsGrade(ok,conf,S.hinted,self),Date.now());
    S.tree.hp=S.tree.hp*.975+(ok?.025:0); // v0.7: leaves follow a long average, so one bad quiz thins, a few bad quizzes strip
    if(ok){grow=(.35+q.d*1.1)*(S.hinted?.5:1)*(conf==='g'?.5:1);S.tree.g+=grow;}
    gain=ok?Math.round((10+(conf==='s'?5:0))*(S.hinted?.5:1)):0;
    S.first[q.id]={c:ok,conf,q,g};
    const sub=TH[q.th].sub,ab=S.ab[sub]||(S.ab[sub]=JSON.parse(JSON.stringify(abNow(abState(sub)))));abUpdate(ab,q.b,ok);
    const mo=modeOf(q,S.au),md0=S.md[mo]||(S.md[mo]={n:0,c:0,rt:0,rh:0});md0.n++;if(ok)md0.c++;
    const today=todayStr();if(kc.lday&&kc.lday!==today&&kc.lm!=null){const r0=S.md[kc.lm]||(S.md[kc.lm]={n:0,c:0,rt:0,rh:0});r0.rt++;if(ok)r0.rh++;}
    kc.lm=mo;kc.lday=today;
    repairUpdate(q,ok);
    if(q.anchor){if(!ok)S.anc[sub]=(S.anc[sub]||0)+2;else if(S.anc[sub])S.anc[sub]--;}
    if(!ok)S.missedKC.push(q.kc);
    S.log.push({t:Date.now(),th:q.th,ty:q.type,ok:ok?1:0,cf:conf,ms:Date.now()-S.qt0,md:ci?ci.m:0,d:+q.d.toFixed(2),b:q.b,mo,res:+((ok?1:0)-q.pred).toFixed(2),au:S.au?1:0,hn:S.hinted?1:0});
    S.qh[q.id]={ok};
    if(!ok||conf==='g')S.retryQ.push(q);
    S.step++;
  }else{const kr=S.kc[q.kc];if(kr)kr.m=fsStep(kr.m,fsGrade(ok,conf,true,self),Date.now());
    gain=ok?5:0;if(ok){grow=.15;S.tree.g+=grow;S.tree.hp=S.tree.hp*.99+.01;}S.retryPos++;repairUpdate(q,ok,true);}
  S.prevTh=q.th;S.xp+=gain;
  S.lastGrow=grow;showSheet(q,g,conf,gain,retry,leafCount(S.tree)-before,self);
}
const OKT=['Correct!','Nailed it','Exactly right','Spot on'],NOT=['Not quite','Good try','Almost'];
/* Feedback (Shute 2008): when right, short confirmation plus one line of why;
   when wrong, elaborated and structured: the answer, a "watch out" if you were
   sure, the explanation, a small picture where it helps, and a why-question to
   think about (elaborative interrogation, Dunlosky et al. 2013). Red is kept for
   the one line that must be fixed; a wrong answer itself is shown in warm amber. */
function repairUpdate(q,ok,retry){const now=Date.now(),r=S.rq[q.kc]||(store.rq&&store.rq[q.kc]?Object.assign({},store.rq[q.kc]):null);
  if(!ok){S.rq[q.kc]={step:0,due:now+(retry?20:6)*3600e3,lt:q.type,miss:((r&&r.miss)||0)+1};return;}
  if(!r)return;if(retry){S.rq[q.kc]=Object.assign({},r,{lt:q.type});return;}
  const st=r.step+1;S.rq[q.kc]=st>=3?{done:1}:{step:st,due:now+[1,2,4][st]*DAY,lt:q.type,miss:r.miss||0};}
function picBlock(q,g){const T=TH[q.th];
  if(q.type==='slider'&&g.val!=null){const lo=q.min,hi=q.max,X=v=>16+(v-lo)/(hi-lo)*268,u=X(g.val),a=X(q.answer);
    return '<div class="pic"><div class="pk">Picture it</div><svg viewBox="0 0 300 64" class="nline"><line x1="16" y1="34" x2="284" y2="34"/><rect class="tol" x="'+X(q.answer-q.tol).toFixed(1)+'" y="28" width="'+Math.max(3,X(q.answer+q.tol)-X(q.answer-q.tol)).toFixed(1)+'" height="12" rx="6"/>'+
      '<line class="gap" x1="'+u.toFixed(1)+'" y1="34" x2="'+a.toFixed(1)+'" y2="34"/><circle class="you" cx="'+u.toFixed(1)+'" cy="34" r="6"/><circle class="ans" cx="'+a.toFixed(1)+'" cy="34" r="7"/>'+
      '<text x="'+u.toFixed(1)+'" y="18" text-anchor="middle" class="tyou">You</text><text x="'+a.toFixed(1)+'" y="60" text-anchor="middle" class="tans">'+esc(String(q.answer))+esc(q.unit||'')+'</text></svg></div>';}
  if(T.tl&&(q.year||q.dyn==='tl'||q.dyn==='before'||/^\d{3,4}$/.test(String(teachOf(q,g).k||'').replace(/[^\d]/g,'').slice(0,4)))){
    const ev=T.tl.slice().sort((a,b)=>a[1]-b[1]),lo=ev[0][1],hi=ev[ev.length-1][1],X=v=>20+(hi===lo?.5:(v-lo)/(hi-lo))*260;
    return '<div class="pic"><div class="pk">On the timeline</div><svg viewBox="0 0 300 '+(40+ev.length*0)+'" class="tline"><line x1="14" y1="20" x2="286" y2="20"/>'+ev.map((e,i)=>'<circle cx="'+X(e[1]).toFixed(1)+'" cy="20" r="5" style="--d:'+(i*70)+'ms"/><text x="'+X(e[1]).toFixed(1)+'" y="'+(i%2?38:10)+'" text-anchor="middle">'+esc(e[2])+'</text>').join('')+'</svg></div>';}
  return '';}
/* Quick read (v0.7): a short background note on the theme, so every answer
   leaves something extra behind. It rotates through the theme’s other facts,
   which then come back later as questions (see theme flows). */
function quickRead(q,tch,brief){if(brief)return '';const T=TH[q.th];if(!T||T.basic)return '';
  const pool=T.facts.map((f,i)=>i).filter(i=>i!==q.f);if(!pool.length)return '';const seed=(q.id+todayStr()).split('').reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);const f=T.facts[pool[seed%pool.length]];
  return '<div class="blk qread"><div class="bk">Quick read · '+esc(T.title)+'</div><p>'+md(f.t)+'</p></div>';}
function showSheet(q,g,conf,gain,retry,dLeaf,self){
  const ok=g.correct,title=self!=null?(self===2?'Remembered':self===1?'Partly there':'Now you know'):(ok?pick(OKT):pick(NOT));
  const T=TH[q.th],f=q.f!=null?T.facts[q.f]:null,tch=teachOf(q,g),brief=store.set.fb==='brief';
  const firstSentence=t=>{const m=(t||'').match(/^.+?[.!?](\s|$)/);return m?m[0]:t;};
  const chip=dLeaf>0?'<span class="leafchip up">+'+plural(dLeaf,'leaf','leaves')+'</span>':dLeaf<0?'<span class="leafchip down">−'+plural(-dLeaf,'leaf','leaves')+'</span>':(ok?'<span class="leafchip up">Tree +'+(Math.round(S.lastGrow*10)/10||0.1)+'</span>':'');
  const good=ok||self===2;
  let html='<div class="sh '+(good?'ok':'no')+'"><span class="badge">'+(good?ICON.check:ICON.x)+'</span><h3>'+title+'</h3>'+chip+'</div>';
  if(good){ // short and sweet
    html+='<div class="fb-short">'+(tch.k?'<div class="lk">'+esc(tch.k)+'</div>':'')+(g.spellFix?'<p class="spfix">Counted as right. Spelled: <b>'+esc(g.spellFix)+'</b> (you typed “'+esc(g.picked)+'”)</p>':'')+(g.typedQ?'<p class="spfix">You found '+esc(g.keyHit)+' key ideas.</p>':'')+(tch.t?'<p>'+md(firstSentence(tch.t))+'</p>':'')+'</div>';
    html+=quickRead(q,tch,brief);
    const scg=q.f!=null?sceneForFact(q.th,q.f):null;if(scg)html+='<button class="storyopen" id="storyBtn" data-sc="'+scg.id+'">See the story behind it</button>';
    if(conf==='g'&&self==null)html+='<p class="meta">Right, but you were guessing. It will come back once at the end so it sticks.</p>';
  }else{ // longer, structured
    html+='<div class="fb-long">';
    html+='<div class="blk ans"><div class="bk">'+(q.ask?'The question':'The answer')+'</div><div class="lk">'+(tch.k?esc(tch.k):g.answerText)+'</div>'+(g.extra?'<p class="ex">'+esc(g.extra)+'</p>':'')+'</div>';
    if(g.picked&&self==null&&q.type!=='text'&&!q.ask)html+='<div class="blk watch"><div class="bk">Watch out</div><p>'+md('You chose **'+g.picked+'**. !!The answer is '+(q.right||g.answerText)+'.!!')+'</p></div>';
    else if(conf==='s'&&self==null)html+='<div class="blk watch"><div class="bk">Watch out</div><p>'+md('You were !!certain!!, so this is the mistake you will fix fastest (the hypercorrection effect).')+'</p></div>';
    if(g.typedQ)html+='<div class="blk watch"><div class="bk">Your question</div><p>“'+esc(g.picked)+'”: '+esc(g.keyHit)+' key ideas. The marks above show which ones you missed.</p></div>';
    if(tch.t)html+='<div class="blk why"><div class="bk">Why'+(('speechSynthesis' in window)?' <button class="spk" id="spkBtn" aria-label="Read aloud">'+SPK+'</button>':'')+'</div><p>'+md(brief?firstSentence(tch.t):tch.t)+'</p></div>';
    const scn=q.f!=null?sceneForFact(q.th,q.f):null;
    if(scn)html+='<div class="blk storyb"><div class="bk">The story behind it</div>'+storyHTML(scn,{})+'</div>';
    else if(!brief)html+=picBlock(q,g);
    if(!brief&&f&&f.why&&q.type!=='why')html+='<div class="blk think"><div class="bk">Think about it</div><p class="tq">'+esc(f.why.q)+'</p><button class="reveal" id="thinkBtn">Show the reason</button><p class="ta" hidden>'+md('**'+f.why.a+'**.')+'</p></div>';
    html+='<p class="meta">'+(retry?'It will come back in a later session, asked a different way.':self!=null?'It will come back at the end of this session.':'It comes back at the end, and again in later sessions in new forms, until it sticks.')+'</p></div>';
  }
  $('#sbody').innerHTML=html;$('#sbody').scrollTop=0;sheet.classList.remove('mini');$('#grabT').textContent='Hide explanation';
  sheet.classList.toggle('good',good);
  const sp=$('#spkBtn');if(sp)sp.onclick=()=>speak((tch.k?tch.k+'. ':'')+plain(tch.t||''));
  storyMount($('#sbody'));const sbn=$('#storyBtn');if(sbn)sbn.onclick=()=>{const w=h('div');w.innerHTML=storyHTML(SCX[sbn.dataset.sc],{});sbn.replaceWith(w.firstChild);storyMount($('#sbody'));setTimeout(revealBoard,60);};
  const tb=$('#thinkBtn');if(tb)tb.onclick=()=>{tb.hidden=true;const a=tb.nextElementSibling;a.hidden=false;a.classList.add('pop');};
  if(store.set.aloud==='auto'&&(tch.k||tch.t))setTimeout(()=>speak((good?'Correct. ':'The answer: ')+(tch.k?tch.k+'. ':'')+plain(good?firstSentence(tch.t||''):tch.t||'')),300);
  $('#shMini').innerHTML='<span class="badge mb '+(good?'ok':'no')+'">'+(good?ICON.check:ICON.x).replace('<svg','<svg width="16" height="16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"')+'</span>'+title+(gain?' <span class="xp" style="margin-left:auto">+'+gain+' XP</span>':'');
  if(good&&!store.set.calm)burst();
  sheet.classList.add('show');setTimeout(revealBoard,40);setTimeout(()=>$('#contBtn').focus({preventScroll:true}),350);
}
function burst(){const box=qscroll.querySelector('.opt.right,.tf .right,.rca,.sl-wrap')||qscroll;const r=box.getBoundingClientRect(),q=qscroll.getBoundingClientRect(),k=q.height/qscroll.clientHeight;
  const b=h('div','burst');b.style.left=((r.left-q.left)/k+r.width/k/2)+'px';b.style.top=((r.top-q.top)/k+qscroll.scrollTop+Math.min(r.height/k/2,40))+'px';
  for(let i=0;i<10;i++){const sp=h('i');sp.style.setProperty('--a',(i*36)+'deg');sp.style.setProperty('--r',(34+Math.random()*22)+'px');b.appendChild(sp);}
  qscroll.querySelector('.qinner').appendChild(b);setTimeout(()=>b.remove(),900);}
function revealBoard(){const cover=sheet.offsetHeight-qaction.offsetHeight;qscroll.style.paddingBottom=(cover+28)+'px';qscroll.offsetHeight;
  const root=qscroll.querySelector('.qinner > div:last-child');if(!root)return;
  const k=qscroll.getBoundingClientRect().height/qscroll.clientHeight;
  const bottom=(root.getBoundingClientRect().bottom-qscroll.getBoundingClientRect().top)/k+qscroll.scrollTop;
  const target=bottom-(qscroll.clientHeight-cover)+16;if(target>qscroll.scrollTop)qscroll.scrollTo({top:target,behavior:'smooth'});}
$('#grab').onclick=()=>{const m=sheet.classList.toggle('mini');$('#grabT').textContent=m?'Show explanation':'Hide explanation';setTimeout(revealBoard,340);};
$('#contBtn').onclick=()=>{try{speechSynthesis.cancel();}catch(e){}sheet.classList.remove('show');next();};

/* ================= RESULTS + COMMIT ================= */
function flowsCommit(now){const F=store.flows||(store.flows={}),seen=k=>store.kc[k]&&store.kc[k].n;
  Object.keys(S.tc).forEach(id=>{const T=TH[id];if(!T||T.basic)return;const all=T.facts.map((f,i)=>id+':f'+i),un=all.filter(k=>!seen(k));
    if(!F[id]&&S.newTh.has(id)&&un.length)F[id]={start:now,kcs:un.sort(()=>Math.random()-.5),total:all.length,next:now+3*3600e3};
    else if(F[id]&&!F[id].done){F[id].kcs=F[id].kcs.filter(k=>!seen(k));F[id].next=now+3*3600e3;if(!F[id].kcs.length)F[id].done=now;}});
  Object.keys(F).forEach(id=>{if(F[id].done&&now-F[id].done>14*DAY)delete F[id];});}
function threadOf(q){const P=S.plan.P,F=store.flows||{};if(!P.flowKc||!P.flowKc.has(q.kc)||!F[q.th])return null;const f=F[q.th];return {n:f.total-f.kcs.length+1,t:f.total};}
function commit(){
  const now=Date.now(),prevTree=Object.assign({},store.tree),newlyMastered=[];
  Object.keys(S.tc).forEach(id=>{const st=S.th[id],[c,t]=S.tc[id],a=c/t,wasM=tier(thState(id))==='mastered';
    st.h=!st.last?(a>=.8?2:a>=.5?1:.5):(a>=.8?Math.min(90,st.h*2.2):a>=.5?st.h*1.2:Math.max(.5,st.h*.5));
    if(!st.first)st.first=now;st.last=now;store.th[id]=st;if(!wasM&&tier(st)==='mastered')newlyMastered.push(id);});
  Object.entries(S.qh).forEach(([id,v])=>{const o=store.qh[id]||{n:0,c:0};o.n++;if(v.ok)o.c++;o.last=now;o.lastOk=v.ok?1:0;store.qh[id]=o;});
  Object.entries(S.kc).forEach(([k,v])=>store.kc[k]=v);
  flowsCommit(now);
  const td0=todayStr(),mx0=maximum();
  Object.entries(S.ab).forEach(([sub,a])=>{a.sess=(a.sess||0)+1;a.days=uniq((a.days||[]).concat(td0)).slice(-30);a.last=now;a.hist=(a.hist||[]).concat([[now,+a.mu.toFixed(3)]]).slice(-60);store.ab[sub]=a;});
  Object.entries(S.md).forEach(([i,d])=>{const o=mdStat(+i);store.md[+i]={n:o.n+d.n,c:o.c+d.c,rt:o.rt+d.rt,rh:o.rh+d.rh};});
  Object.entries(S.rq).forEach(([k,r])=>{if(r.done)delete store.rq[k];else store.rq[k]=r;});
  store.anc=S.anc;
  // session dot on the compass: which directions went better than expected this time
  let vx=0,vy=0,cnt=0;S.log.forEach(x=>{const w=x.res+.25,t=x.mo*Math.PI/8;vx+=w*Math.sin(t);vy+=w*Math.cos(t);cnt++;});
  if(cnt){store.cdots=(store.cdots||[]).concat({a:+Math.atan2(vx,vy).toFixed(3),m:+(Math.hypot(vx,vy)/cnt).toFixed(3),t:now,n:cnt}).slice(-60);}
  const mx1=maximum();let maxNews=null;
  if(mx1.ready&&!store.maxi){store.maxi={M:mx1.M,at:now};maxNews='found';}
  else if(mx1.ready&&store.maxi&&!store.maxi.beyond&&mx1.M>=GK){store.maxi.beyond=now;maxNews='beyond';}
  if(mx1.ready&&store.maxi)store.maxi.M=mx1.M;
  store.log.push(...S.log);if(store.log.length>400)store.log=store.log.slice(-400);
  /* v0.7 session factor: growth counts fully only when most answers were right */
  {const f0=Object.values(S.first),acc=f0.length?f0.filter(x=>x.c).length/f0.length:0,dg=S.tree.g-prevTree.g,fac=acc>=.85?1.25:acc>=.7?1:acc>=.5?.6:.3;
   S.tree.g=prevTree.g+dg*fac;if(f0.length>=4&&acc<.6)S.tree.hp=Math.max(0,S.tree.hp-.03*(.6-acc)/.6*2);S.growFac=fac;}
  const nt=Object.assign({},S.tree,{bloom:Math.max(0,(prevTree.bloom||0)-1),low:!!prevTree.low});let bloomNow=false;
  if(leafFrac(nt.hp)<.5)nt.low=true;
  if(prevTree.low&&leafFrac(nt.hp)>=.75){nt.bloom=3;nt.low=false;bloomNow=true;}
  if(newlyMastered.length){nt.bloom=Math.max(nt.bloom,2);bloomNow=true;}
  store.tree=nt;
  const f=Object.values(S.first),right=f.filter(x=>x.c).length,pct=f.length?Math.round(right/f.length*100):0;
  f.forEach(x=>{store.cal[x.conf][1]++;if(x.c)store.cal[x.conf][0]++;});
  const td=todayStr(),y=new Date(Date.now());y.setDate(y.getDate()-1);
  const sk0=store.lastDay===td?store.streak:-1,SC=streakCommit();if(SC.used)S.shieldUsed=SC.used;
  if(store.streak!==sk0&&store.streak%50===0)S.flameUp=store.streak;
  try{dayClose();}catch(e){}
  store.lastDay=td;store.xp+=S.xp;store.sessions++;store.best=store.best==null?pct:Math.max(store.best,pct);
  save();return {prevTree,bloomNow,newlyMastered,pct,right,n:f.length,maxNews,M:mx1.M};
}
function results(){
  S.done=true;locked=true;$('#pfill').style.width='100%';$('#qcount').textContent='Done';
  const thBefore={};Object.keys(S.tc).forEach(id=>{const st0=thState(id);thBefore[id]=st0.n?mastery(st0):null;});
  const R=commit(),secs=Math.round((Date.now()-S.t0)/1000),time=Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0');
  refreshAll();
  const headline=R.pct>=90?'Outstanding':R.pct>=75?'Strong work':R.pct>=50?'Good progress':'Great start';
  const cal={g:[0,0],f:[0,0],s:[0,0]};Object.values(S.first).forEach(x=>{cal[x.conf][1]++;if(x.c)cal[x.conf][0]++;});
  const lab={g:'Guessing',f:'Fairly sure',s:'Certain'};
  let calHtml='';['g','f','s'].forEach(k=>{const [c,t]=cal[k],p=t?Math.round(c/t*100):0;calHtml+='<div class="crow"><span>'+lab[k]+'</span><div class="bar"><i data-w="'+p+'"></i></div><span class="r">'+(t?c+'/'+t+' right':'–')+'</span></div>';});
  const [sc,st]=cal.s,[gc,gt]=cal.g;let ins;
  if(st&&sc/st<.75)ins='When you felt <b>Certain</b>, you were right '+Math.round(sc/st*100)+'% of the time. Slow down on the “sure things”.';
  else if(gt&&gc/gt>=.6)ins='Your <b>guesses</b> were right '+Math.round(gc/gt*100)+'% of the time. You know more than you think.';
  else if(st)ins='Your <b>Certain</b> answers were right '+Math.round(sc/st*100)+'% of the time. Well calibrated.';
  else ins='Try choosing <b>Certain</b> when you really know it. Honest ratings make this check useful.';
  let thHtml='<div class="list">';Object.keys(S.tc).filter(id=>!TH[id].basic).forEach(id=>{const m0=thBefore[id],m1=mastery(store.th[id]),d=Math.round((m1-(m0||0))*100),[c,t]=S.tc[id];
    thHtml+='<div class="row"><span class="ri" style="background:color-mix(in srgb,'+SUBJ[TH[id].sub]+' 15%,transparent);color:'+SUBJ[TH[id].sub]+'">'+Math.round(m1*100)+'</span><span class="rt"><b>'+esc(TH[id].title)+'</b><span>'+c+'/'+t+' right · '+(m0==null?'first session':'mastery '+(d>=0?'+':'')+d)+' · review '+nextReview(store.th[id],id)+'</span></span></div>';});thHtml+='</div>';
  const missed=Object.values(S.first).filter(x=>!x.c);let rev='';
  missed.forEach((x,i)=>{const tc=teachOf(x.q,x.g);rev+='<div class="acc"><button class="acc-h"><span class="n" style="background:var(--bad-soft);color:var(--bad)">'+(i+1)+'</span><b>'+esc(x.q.type==='recall'&&x.q.ask?'Answer: '+x.q.prompt:x.q.prompt)+'</b><svg class="pl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button><div class="acc-b"><div>'+(tc.k?'<p class="serif" style="font-size:24px;font-weight:700;color:var(--accent);margin:0 0 6px">'+esc(tc.k)+'</p>':'')+'<p>'+md(tc.t||x.g.answerText)+'</p></div></div></div>';});
  const C=2*Math.PI*70,lf1=leafCount(store.tree),lf0=leafCount(R.prevTree);
  qscroll.innerHTML='<div class="qinner enter"><div class="res-top"><div class="ring"><svg viewBox="0 0 168 168"><circle class="tr" cx="84" cy="84" r="70"/><circle class="fg" id="ringfg" cx="84" cy="84" r="70" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'"/></svg><div class="c"><div><b>'+R.pct+'%</b><span>first try</span></div></div></div>'+
   '<h2>'+headline+'</h2><p>'+R.right+' of '+R.n+' right on the first try.</p></div>'+
   '<div class="trio"><div class="stat"><div class="k">Leaves</div><div class="v" style="color:'+(lf1>=lf0?'var(--good)':'var(--amber)')+'">'+(lf1-lf0>=0?'+':'')+(lf1-lf0)+'</div></div><div class="stat"><div class="k">Time</div><div class="v">'+time+'</div></div><div class="stat"><div class="k">Streak</div><div class="v vfl">'+flameSVG(store.streak,24,false)+store.streak+'</div></div></div>'+
   (R.maxNews?'<div class="maxnews"><div class="k">'+(R.maxNews==='found'?'Maximum found':'Beyond the Map')+'</div><h3 class="serif">'+horizonName(R.M)[0]+'</h3><p>'+(R.maxNews==='found'?'Over many days and several subjects, Lumen found where your general knowledge ends. From now on it widens your map with new knowledge.':'Your Maximum has passed the edge of general knowledge. You now know things most people never learn.')+'</p></div>':'')+
   '<div class="sect">Topics this session</div>'+thHtml+
   '<div class="sect">Confidence check</div><div class="card">'+calHtml+'<p class="insight">'+ins+'</p></div>'+
   (missed.length?'<div class="sect">Learn what you missed</div>'+rev:'<div class="sect">Review</div><div class="card"><p class="empty" style="padding:8px">Nothing missed on the first try. Impressive.</p></div>')+'</div>';
  qscroll.scrollTop=0;qscroll.style.paddingBottom='';
  qscroll.querySelectorAll('.acc').forEach(a=>{const hb=a.querySelector('.acc-h');hb.onclick=()=>a.classList.toggle('open');});
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const fg=$('#ringfg');if(fg)fg.style.strokeDashoffset=C*(1-R.pct/100);qscroll.querySelectorAll('.bar i').forEach(i=>i.style.width=i.dataset.w+'%');}));
  const mk=uniq(S.missedKC);
  qaction.innerHTML=(mk.length?'<button class="btn ghost" id="missBtn" style="margin-bottom:10px">Practise the '+plural(mk.length,'missed fact')+' again</button>':'')+'<div style="display:flex;gap:10px"><button class="btn ghost" id="treeBtn" style="flex:1">My tree</button><button class="btn" id="doneBtn" style="flex:1.4">Done</button></div>';
  $('#doneBtn').onclick=closeQuiz;if($('#missBtn'))$('#missBtn').onclick=()=>{$('#grow').classList.remove('show');sheet.classList.remove('show');startQuiz({kcs:mk});};$('#treeBtn').onclick=()=>{closeQuiz();goTab('tree');};
  setTimeout(()=>showGrowth(R),650);
  if(S.shieldUsed)setTimeout(()=>toast('A streak shield covered the missed day'+(S.shieldUsed>1?'s':'')),2600);
  if(S.flameUp)setTimeout(()=>toast(S.flameUp+' days! Your flame burns '+flameTier(S.flameUp).name.toLowerCase()),1400);
}
function showGrowth(R){
  const prev=R.prevTree,now=store.tree,l0=leafCount(prev),l1=leafCount(now),s0=stageOf(prev.g),s1=stageOf(now.g),dg=now.g-prev.g;
  let title,sub;
  if(s1>s0){title='A new stage!';sub='Your sapling has become a <b>'+STAGES[s1][1].toLowerCase()+'</b>.';}
  else if(R.bloomNow&&R.newlyMastered.length){title='It’s blossoming';sub='You mastered <b>'+esc(TH[R.newlyMastered[0]].title)+'</b>. Blossoms mark it on your tree.';}
  else if(R.bloomNow){title='It’s blossoming';sub='After a hard patch, your leaves are back, and blushing. Recovery is real learning.';}
  else if(l1<l0-2){title='A few leaves fell';sub='This one was tough. The wood you grew stays. Lumen will ease the next session.';}
  else{title='Your tree grew';sub='Every right answer adds to the branches. Healthy leaves show you’re learning at the right difficulty.';}
  $('#gcard').innerHTML='<div class="grab" style="pointer-events:none"><i></i></div><h2>'+title+'</h2><p class="gsub">'+sub+'</p><div class="treebox" id="gTree">'+treeSVG(now,{prev})+'</div>'+
    '<div class="gchips"><span style="color:var(--good)">+'+(Math.round(dg*10)/10)+' growth</span><span style="color:'+(l1>=l0?'var(--good)':'var(--amber)')+'">'+(l1>=l0?'+':'−')+plural(Math.abs(l1-l0),'leaf','leaves')+'</span><span>'+STAGES[s1][1]+'</span></div>'+
    '<button class="btn" id="gDone" style="margin-top:12px">Continue</button>';
  $('#grow').classList.add('show');animateTree($('#gTree'));
  $('#gDone').onclick=()=>$('#grow').classList.remove('show');
}
$('#grow').addEventListener('click',e=>{if(e.target.id==='grow')$('#grow').classList.remove('show');});
function closeQuiz(){try{speechSynthesis.cancel();}catch(e){}quiz.classList.remove('open');sheet.classList.remove('show');S=null;refreshAll();}
$('#closeQ').onclick=()=>{if(!S||S.done)return closeQuiz();if(S.answered===0)return closeQuiz();$('#dlg').classList.add('show');};
$('#dlgStay').onclick=()=>$('#dlg').classList.remove('show');
$('#dlgLeave').onclick=()=>{$('#dlg').classList.remove('show');closeQuiz();};
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')$('#dlg').classList.remove('show');});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#dlg').classList.remove('show');$('#tdlg').classList.remove('show');$('#grow').classList.remove('show');}});

/* ================= DEMO DATA (simulator only) ================= */
function loadDemo(){
  const now=Date.now(),R=Math.random;
  if(!store.prof)store.prof={modes:{see:2,hear:0,read:1,do:1},prior:{},goal:'broad',done:true,at:now};
  shuffle(THEMES).slice(0,11).forEach((T,i)=>{const n=6+Math.floor(R()*14),s=.35+R()*.6;
    store.th[T.id]={s,n,c:Math.round(n*(.5+s*.45)),last:now-R()*6*DAY,h:[.8,1.5,3,6,12][i%5],first:now-(20-i)*DAY};
    // per-fact memory for the demo: most facts met, with a spread of stabilities and ages
    LIB.kcOfTheme(T.id).forEach(k=>{if(R()<.2)return;const S=[.6,2,5,12,30,60][Math.floor(R()*6)];store.kc[k]={s:s,n:1+Math.floor(R()*4),last:now-R()*9*DAY,m:{S,D:3+R()*5,last:now-R()*S*2.2*DAY,reps:2,lapses:R()<.3?1:0}};});});
  store.streak=12;store.shields=1;
  const types=Object.keys(TYPES);store.log=[];
  for(let i=0;i<140;i++){const ty=pick(types),base={match:.9,order:.85,slider:.7,mcq:.88,tf:.9,multi:.75,text:.62,recall:.7}[ty];
    store.log.push({t:now-R()*14*DAY,th:pick(THEMES).id,ty,ok:R()<base?1:0,cf:pick(['g','f','s']),ms:3000+R()*12000,md:1+Math.floor(R()*5),d:.3,au:R()<.1?1:0,hn:0});}
  // compass + ability demo: several subjects already located near the same level
  store.md=[];for(let i=0;i<16;i++){const n=4+Math.floor(R()*30),a=[.82,.7,.66,.78,.9,.8,.74,.62,.7,.88,.84,.8,.9,.76,.68,.5][i];store.md[i]={n,c:Math.round(n*a),rt:Math.round(n*.4),rh:Math.round(n*.4*(a-.08))};}
  [['Geography',6.1],['History',5.7],['Physics',6.4],['Art history',5.9],['Mathematics',4.8],['Economics',3.9],['Biology',4.4]].forEach(([sub,mu],i)=>{const loc=i<4;
    store.ab[sub]={mu,sd:loc?.38:.7,n:loc?38:18,last:now-DAY,days:loc?[1,2,3,4].map(k=>'d'+k):['d1','d2'],sess:loc?6:3,hist:[[now-4*DAY,mu-.1],[now-3*DAY,mu+.05],[now-DAY,mu]],miss:loc?[mu+.3,mu+.8,mu+1.1,mu-.1]:[mu+1]};});
  store.cdots=[];for(let i=0;i<16;i++)store.cdots.push({a:(1.3+(i>10?.9:0)+(R()-.5)*.6),m:.08+R()*.14,t:now-(16-i)*DAY,n:10});
  store.rq={};ALLQ.slice(0,5).forEach(q=>store.rq[q.kc]={step:0,due:now-3600e3,lt:q.type,miss:1});
  store.cal={g:[9,20],f:[30,40],s:[33,36]};store.tree={g:340,hp:.62,bloom:0,low:true};store.sessions=14;store.streak=12;store.lastDay=todayStr();store.xp=1650;
  save();refreshAll();toast('Demo progress loaded. Play one strong session to see it blossom');
}

/* ================= INIT ================= */
function refreshAll(){refreshHome();if(curTab==='tree')renderTree();if(curTab==='compass')renderCompass();}
applyDisplay();buildMethod();refreshAll();renderTree();
if(!store.prof&&!/[?&]skip/.test(location.search))openOnb();
if(framed){buildPanel();layout();window.addEventListener('resize',layout);tick();setInterval(tick,20000);}
window.__fl=(n)=>flameSVG(n,120,true)+"<b>"+flameTier(n).name+"</b>";window.__lumen={E:{fsR,fsStep,fsInterval,fsGrade,abUpdate,pAb,kcDue,kcR,PLAN_STAGES,PRIO_STAGES,themeMem,dueForecast,curStreak,streakCommit,choose:()=>choose()},autoAnswer:(right,conf)=>{cur={valid:()=>true,isRecall:false,grade:()=>({correct:right,answerText:"x",picked:null}),reveal(){}};locked=false;submit(conf);sheet.classList.remove("show");next();},closeQuiz:()=>closeQuiz(),skipDay:()=>{WB.off=(WB.off||0)+1;wbSave();refreshAll();},streakDlg,flameTier,spellSuggest,spellAccept,lexBuild,qkeys,qscore,jeoOK,teachOf,sceneFor:sceneForFact,paint:artPaint,heroFor,LIB,startQuiz,SCENES,SCX,FACTSC,treeSVG,animateTree,computeTree,inst,cq:()=>S&&S.cq,S:()=>S,store:()=>store,ALLQ,THEMES,planSession,leafCount,maximum,modeScores,learnerType,drift,abState,compassSVG};
})();
