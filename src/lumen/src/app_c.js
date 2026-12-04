
/* ================= COMPASS TAB ================= */
function learnedStats(){const L=store.log;if(L.length<12)return null;const acc=a=>a.length?a.reduce((s,x)=>s+x.ok,0)/a.length:null,out={};
  const by=Object.keys(TYPES).map(t=>({t,a:acc(L.filter(x=>x.ty===t)),n:L.filter(x=>x.ty===t).length})).filter(x=>x.n>=4).sort((a,b)=>b.a-a.a);
  if(by.length>=2){out.best=by[0];out.weak=by[by.length-1];}
  const [sc,st]=store.cal.s;out.cert=st>=3?sc/st:null;
  const tb=[['Mornings',x=>{const hh=new Date(x.t).getHours();return hh>=5&&hh<12;}],['Afternoons',x=>{const hh=new Date(x.t).getHours();return hh>=12&&hh<18;}],['Evenings',x=>{const hh=new Date(x.t).getHours();return hh>=18||hh<5;}]].map(([n,f])=>({n,a:acc(L.filter(f)),c:L.filter(f).length})).filter(x=>x.c>=6).sort((a,b)=>b.a-a.a);
  out.time=tb.length>=2?tb[0]:null;
  const hi=L.filter(x=>x.md>=4),lo=L.filter(x=>x.md&&x.md<=2);out.mood=hi.length>=5&&lo.length>=5?{hi:acc(hi),lo:acc(lo)}:null;
  const ms=L.map(x=>x.ms).filter(Boolean).sort((a,b)=>a-b);out.speed=ms.length?ms[Math.floor(ms.length/2)]/1000:null;out.acc=acc(L);out.n=L.length;
  return out;}
const SETS=[
 ['Session',[['seg','len','Session length','Questions in a daily mix, before your mood adjusts it.',[['short','Quick · 6'],['std','Standard · 10'],['long','Long · 15']]],
   ['seg','challenge','Challenge','The accuracy Lumen aims for. About 85% is the research sweet spot.',[['gentle','Gentle'],['bal','Balanced'],['tough','Tough']]],['focus']]],
 ['Support',[['seg','hints','Hints','Beginners learn more with help; experts learn more without it.',[['on','Always'],['auto','When new'],['off','Never']]],
   ['seg','fb','Explanations','What you see after each answer.',[['brief','Short'],['full','Full']]],
   ['seg','aloud','Read aloud','Uses your device’s voice.',[['off','Off'],['tap','Tap to hear'],['auto','Read to me']]]]],
 ['Question formats',[['types']]],
 ['Display',[['sw','big','Larger text','Bigger questions and explanations.'],['sw','serif','Story fonts','Serif headlines for key ideas.'],['sw','calm','Calm motion','Keep animation to a minimum.']]],
 ['Compass',[['sw','checkin','Daily check-in','Ask how I feel and adapt the session.'],['sw','stretch','Stretch training','Add a few questions in my weakest direction.']]]];
function exportData(){saveNow();const d=new Date(Date.now()),stamp=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const blob=new Blob([JSON.stringify({app:'lumen',v:2,at:Date.now(),store})],{type:'application/json'}),name='Lumen backup '+stamp+'.json';
  try{const f=new File([blob],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Lumen backup'}).catch(()=>{});return;}}catch(e){}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1500);toast('Backup saved');}
function importData(file){const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result),s=o&&o.app==='lumen'?o.store:o;
    if(!s||typeof s!=='object'||!('kc' in s)||!('tree' in s))throw 0;
    saveNow();try{localStorage.setItem(KEY+'_before_import',localStorage.getItem(KEY)||'');}catch(e){}
    localStorage.setItem(KEY,JSON.stringify(s));loadStore();saveNow();applyDisplay();refreshAll();try{renderCompass();}catch(e){}toast('Backup restored');}
  catch(e){toast('That file is not a Lumen backup');}};r.readAsText(file);}
function resetAll(){try{saveNow();localStorage.setItem(KEY+'_before_reset',localStorage.getItem(KEY)||'');localStorage.removeItem(KEY);localStorage.removeItem(KEY+'_backup');localStorage.removeItem('lumen_v1');}catch(e){}
  loadStore();applyDisplay();goTab('home');refreshAll();openOnb();toast('Everything reset');}
function settingChanged(){save();applyDisplay();refreshHome();}
function renderSettings(){
  const box=$('#setBox');box.innerHTML='';const S=store.set;
  SETS.forEach(([title,rows])=>{const g=h('div','setg');g.innerHTML='<div class="setr" style="padding:12px 0 4px;font-size:13px;font-weight:700;color:var(--ink3);text-transform:uppercase;letter-spacing:.06em">'+title+'</div>';
    rows.forEach(r=>{
      if(r[0]==='seg'){const row=h('div','setr','<div class="sl"><b>'+r[2]+'</b><span>'+r[3]+'</span></div>');const sg=h('div','segc');
        r[4].forEach(([v,l])=>{const b=h('button',S[r[1]]===v?'on':'',l);b.onclick=()=>{S[r[1]]=v;sg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));settingChanged();};sg.appendChild(b);});row.appendChild(sg);g.appendChild(row);}
      else if(r[0]==='sw'){const b=h('button','setr swr','<span class="sl"><b>'+r[2]+'</b><span>'+r[3]+'</span></span><span class="sw'+(S[r[1]]?' on':'')+'"></span>');b.setAttribute('role','switch');b.setAttribute('aria-checked',!!S[r[1]]);
        b.onclick=()=>{S[r[1]]=!S[r[1]];b.querySelector('.sw').classList.toggle('on',S[r[1]]);b.setAttribute('aria-checked',S[r[1]]);settingChanged();};g.appendChild(b);}
      else if(r[0]==='focus'){const row=h('div','setr','<div class="sl"><b>Focus subjects</b><span>Pick favourites to see them more often. None selected = everything.</span></div>');const fc=h('div','fchips');fc.style.margin='0';fc.style.padding='0';fc.style.flexWrap='wrap';
        SUBJECTS.forEach(sub=>{const b=h('button','fchip'+(S.focus.includes(sub)?' on':''),'<i style="background:'+SUBJ[sub]+'"></i>'+esc(sub));b.onclick=()=>{const i=S.focus.indexOf(sub);i>=0?S.focus.splice(i,1):S.focus.push(sub);b.classList.toggle('on');settingChanged();};fc.appendChild(b);});row.appendChild(fc);g.appendChild(row);}
      else if(r[0]==='types'){Object.keys(TYPES).forEach(t=>{const b=h('button','setr swr','<span class="sl"><b>'+TYPES[t].label+'</b><span>'+TYPES[t].instr+'</span></span><span class="sw'+(S.types[t]?' on':'')+'"></span>');b.setAttribute('role','switch');
        b.onclick=()=>{const on=Object.values(S.types).filter(Boolean).length;if(S.types[t]&&on<=3){toast('Keep at least 3 formats for variety');return;}S.types[t]=S.types[t]?0:1;b.querySelector('.sw').classList.toggle('on',!!S.types[t]);settingChanged();};g.appendChild(b);});}
    });box.appendChild(g);});
  const ga=h('div','setg');ga.innerHTML='<div class="setr" style="padding:12px 0 4px;font-size:13px;font-weight:700;color:var(--ink3);text-transform:uppercase;letter-spacing:.06em">Appearance</div>';
  const ra=h('div','setr','<div class="sl"><b>Theme</b><span>Automatic follows your iPhone’s light or dark mode.</span></div>'),sa=h('div','segc');const tp=themePref();sa.id='themeSeg';
  [['auto','Automatic'],['light','Light'],['dark','Dark']].forEach(([v,l])=>{const b=h('button',tp===v?'on':'',l);b.dataset.th=v;b.onclick=()=>{setTheme(v);sa.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));};sa.appendChild(b);});
  ra.appendChild(sa);ga.appendChild(ra);box.appendChild(ga);
  const gd=h('div','setg');gd.innerHTML='<div class="setr" style="padding:12px 0 4px;font-size:13px;font-weight:700;color:var(--ink3);text-transform:uppercase;letter-spacing:.06em">Your data</div>'+
    '<div class="setr"><div class="sl"><b>Saved on this iPhone</b><span>Progress saves as you go, with a second safety copy. Export a backup file now and then, in case the app is ever deleted.</span></div></div>';
  const row=h('div','setr datab');const ex=h('button','btn ghost','Export backup'),im=h('button','btn ghost','Import backup'),inp=h('input');inp.type='file';inp.accept='application/json,.json';inp.style.display='none';
  ex.id='dExport';im.id='dImport';inp.id='dFile';ex.onclick=exportData;im.onclick=()=>inp.click();inp.onchange=()=>{if(inp.files[0])importData(inp.files[0]);inp.value='';};
  row.append(ex,im,inp);gd.appendChild(row);
  const rr=h('div','setr datab');const rb=h('button','btn ghost danger','Reset everything');rb.id='dReset';let arm=0;
  rb.onclick=()=>{if(!arm){arm=1;rb.textContent='Tap again to erase all progress';rb.classList.add('armed');setTimeout(()=>{arm=0;rb.textContent='Reset everything';rb.classList.remove('armed');},4000);return;}resetAll();};
  rr.appendChild(rb);gd.appendChild(rr);box.appendChild(gd);
}

/* ================= ONBOARDING (compass quiz) ================= */
let ob=null;
const GOALS=[['broad','A wide general knowledge','Know a little about a lot of things.'],['deep','Go deep','Really master a few subjects.'],['trivia','Sharp, quick recall','Quizzes, trivia, fast answers.'],['think','Understand ideas','How things connect and why.']];
const OBSTEPS=['intro','modes','prior','goal','pace','support','result'];
function openOnb(retake){
  const pr=store.prof||{};
  ob={step:0,retake:!!retake,modes:Object.assign({see:1,hear:1,read:1,do:1},pr.modes||{}),prior:Object.assign({},pr.prior||{}),goal:pr.goal||'broad',set:Object.assign({},store.set)};
  SUBJECTS.forEach(s=>{if(ob.prior[s]==null)ob.prior[s]=0;});
  $('#onbDots').innerHTML=OBSTEPS.map(()=>'<i></i>').join('');
  $('#onb').classList.add('show');renderOnb();
}
function obSeg(opts,val,on){const sg=h('div','segc');opts.forEach(([v,l])=>{const b=h('button',val===v?'on':'',l);b.onclick=()=>{on(v);sg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));};sg.appendChild(b);});return sg;}
function renderOnb(){
  const st=OBSTEPS[ob.step],sc=$('#onbScroll');sc.innerHTML='';sc.scrollTop=0;
  $('#onbDots').querySelectorAll('i').forEach((d,i)=>d.classList.toggle('on',i===ob.step));
  $('#onbBack').style.visibility=ob.step?'':'hidden';$('#onbSkip').style.visibility=st==='result'?'hidden':'';
  $('#onbNext').textContent=st==='intro'?'Let’s begin':st==='result'?'Start learning':'Continue';
  const head=(k,q,p)=>{sc.innerHTML='<div class="onbk">'+k+'</div><div class="onbq">'+q+'</div><p class="onbp">'+p+'</p>';};
  if(st==='intro'){head('Knowledge Compass','Let’s find <mark class="hl">how you like to learn</mark>.','Six quick questions. Your answers shape every session: what you see, how hard it is, how it’s explained. Then the Compass keeps learning from how you actually do.');
    sc.insertAdjacentHTML('beforeend','<div class="notecard"><b class="t">One honest note</b>Nobody is <i>only</i> a visual or a listening learner. Research finds that matching lessons to a “style” doesn’t improve learning, but <b>enjoying</b> how you learn keeps you going, and <b>training every direction</b> makes you stronger. Lumen does both.</div>');}
  else if(st==='modes'){head('1 of 5 · Channels','How do you like to take in something new?','There are no wrong answers. This is about comfort, not ability.');
    CHK.forEach(k=>{const row=h('div','setg');row.innerHTML='<div class="setr"><div class="sl"><b>'+CHN[k].full+' it</b><span>'+CHN[k].d+'</span></div></div>';row.firstChild.appendChild(obSeg([[0,'Rarely'],[1,'Sometimes'],[2,'Love it']],ob.modes[k],v=>ob.modes[k]=v));sc.appendChild(row);});}
  else if(st==='prior'){head('2 of 5 · What you know','Where are you starting from?','Beginners get more support and easier first questions; experts get less hand-holding.');
    const g=h('div','setg');SUBJECTS.forEach(s=>{const r=h('div','setr','<div class="sl"><b><span class="pdot" style="display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px;background:'+SUBJ[s]+'"></span>'+s+'</b></div>');r.appendChild(obSeg([[0,'New to it'],[1,'Some'],[2,'Strong']],ob.prior[s],v=>ob.prior[s]=v));g.appendChild(r);});sc.appendChild(g);}
  else if(st==='goal'){head('3 of 5 · Goal','What do you want from Lumen?','This changes which themes come up and how sessions are built.');
    const l=h('div','list');GOALS.forEach(([v,t,d],i)=>{const b=h('button','row','<span class="ri" style="background:'+(ob.goal===v?'var(--accent)':'var(--surface2)')+';color:'+(ob.goal===v?'var(--on-accent)':'var(--ink2)')+'">'+(ob.goal===v?'✓':i+1)+'</span><span class="rt"><b>'+t+'</b><span>'+d+'</span></span>');b.onclick=()=>{ob.goal=v;renderOnb();};l.appendChild(b);});sc.appendChild(l);}
  else if(st==='pace'){head('4 of 5 · Pace','How much, and how hard?','Learning works best when it is hard but doable: around 85% right.');
    const g=h('div','setg');const r1=h('div','setr','<div class="sl"><b>Session length</b><span>You can change this any time.</span></div>');r1.appendChild(obSeg([['short','Quick · 6'],['std','Standard · 10'],['long','Long · 15']],ob.set.len,v=>ob.set.len=v));
    const r2=h('div','setr','<div class="sl"><b>Challenge</b><span>Gentle aims for 90% right, tough for 78%.</span></div>');r2.appendChild(obSeg([['gentle','Gentle'],['bal','Balanced'],['tough','Tough']],ob.set.challenge,v=>ob.set.challenge=v));
    g.append(r1,r2);sc.appendChild(g);}
  else if(st==='support'){head('5 of 5 · Support','When you’re stuck…','Pick what feels right; the Compass will adjust as you get better.');
    const g=h('div','setg');[['hints','Hints',[['on','Always'],['auto','When new'],['off','Never']]],['fb','Explanations',[['brief','Short'],['full','Full']]],['aloud','Read aloud',[['off','Off'],['tap','Tap to hear'],['auto','Read to me']]]].forEach(([k,l,o])=>{const r=h('div','setr','<div class="sl"><b>'+l+'</b></div>');r.appendChild(obSeg(o,ob.set[k],v=>ob.set[k]=v));g.appendChild(r);});
    const sw=h('button','setr swr','<span class="sl"><b>Stretch training</b><span>A few questions in my weakest direction, to grow it.</span></span><span class="sw'+(ob.set.stretch?' on':'')+'"></span>');sw.onclick=()=>{ob.set.stretch=!ob.set.stretch;sw.querySelector('.sw').classList.toggle('on',ob.set.stretch);};g.appendChild(sw);sc.appendChild(g);}
  else if(st==='result'){commitOnb(false);
    head('Your starting point','<span style="color:var(--accent)">'+profileName()+'</span>','This is only where Lumen starts. From now on your compass is drawn from what you actually remember, and it fills in as your tree grows.');
    sc.insertAdjacentHTML('beforeend','<div class="cbox2" style="margin-bottom:14px">'+compassSVG()+'</div><div class="sect" style="margin-top:6px">How Lumen will teach you</div><div class="list">'+
      ['<b>'+LEN[store.set.len]+' questions</b> a day, adjusted by your daily check-in','Aiming for <b>'+{gentle:'90%',bal:'85%',tough:'78%'}[store.set.challenge]+' right</b>, so it stays challenging','Key ideas in <b>big highlighted words</b>, explained in plain language',store.set.hints==='off'?'No hints: you like to struggle productively':'Hints '+(store.set.hints==='on'?'always available':'while a theme is new'),store.set.stretch?'Your weakest compass side keeps getting <b>regular practice</b>':'Stretch training off']
      .map((t,i)=>'<div class="row"><span class="ri" style="background:var(--accent-soft);color:var(--accent)">'+(i+1)+'</span><span class="rt"><span style="font-size:15px;color:var(--ink)">'+t+'</span></span></div>').join('')+'</div>');
    }
}
function commitOnb(){store.prof={modes:ob.modes,prior:ob.prior,goal:ob.goal,done:true,at:Date.now()};
  Object.assign(store.set,{len:ob.set.len,challenge:ob.set.challenge,hints:ob.set.hints,fb:ob.set.fb,aloud:ob.set.aloud,stretch:ob.set.stretch});save();}
function closeOnb(){$('#onb').classList.remove('show');applyDisplay();refreshAll();}
$('#onbNext').onclick=()=>{if(OBSTEPS[ob.step]==='result'){closeOnb();toast('Compass set. Have a great session.');return;}ob.step++;renderOnb();};
$('#onbBack').onclick=()=>{if(ob.step>0){ob.step--;renderOnb();}};
$('#onbSkip').onclick=()=>{if(!store.prof||!ob.retake)commitOnb();closeOnb();};

/* ================= METHOD ================= */
const METHOD=[
 ['About 20 new facts a day','New items create reviews on the following days, so learning many at once piles up work. Anki’s default limit is 20 new cards a day, which settles near 200 reviews a day; about 20 new prompts fits a ten-minute daily review.','Anki Manual (Deck options: new cards/day); Matuschak, 2020'],
 ['Why more today adds little','Extra repetition in one sitting helps for about a week, then the advantage shrinks sharply. Spreading the same practice across days lasts longer.','Rohrer, Taylor, Pashler, Wixted & Cepeda, 2005; Rohrer & Taylor, 2006'],
 ['One correct recall, then come back','Recalling a fact once in each of three spaced sessions gave more than double the later recall of three correct recalls in one session; a high bar on day one does not keep its edge.','Rawson & Dunlosky, 2011; Vaughn, Dunlosky & Rawson, 2016; Rawson et al., 2018'],
 ['Hearing hard names said right','Words you say aloud are remembered better than words read silently (the production effect), and hearing yourself say them adds to it. So Lumen plays the right pronunciation for you to say back.','MacLeod, Gopie, Hourihan, Neary & Ozubko, 2010; Forrin & MacLeod, 2018'],
 ['Pictures that move only when change is the lesson','Animation beats still pictures on average, most of all when the change itself is what you must learn. Otherwise Lumen shows a short series of still panels.','Höffler & Leutner, 2007; Tversky, Morrison & Bétrancourt, 2002'],
 ['Why every fact has a story','Narrative texts are understood and remembered better than expository ones, across more than 33,000 participants.','Mar, Li, Nguyen & Ta, 2021'],
 ['No decorative pictures','Interesting but irrelevant details hurt learning, so every drawing shows the fact itself: the gap in Mendeleev’s table, the minarets added over time.','Rey, 2012; Sundararajan & Adesope, 2020'],
 ['Explaining pictures, simply drawn','Representational and interpretational illustrations improve learning, and simplified diagrams work best for facts.','Carney & Levin, 2002; Butcher, 2006'],
 ['Lines that draw themselves','Watching a drawing being made helps learners follow it: the dynamic drawing principle. Each picture inks itself in, then the colour washes arrive.','Fiorella & Mayer, 2016'],
 ['The watercolour look','Washes with darker edges and soft glazes, modelled on how real watercolour pigment settles.','Curtis et al., SIGGRAPH 1997'],
 ['Slow, believable movement','Easing in and out, arcs and “moving holds” from classic animation; walkers keep a real cadence of about 100 steps a minute.','Thomas & Johnston, 1981; Tudor-Locke et al., 2018'],
 ['You turn the page','Stories split into panels you advance yourself, so you set the pace.','Mayer & Chandler, 2001 (segmenting)'],
 ['Guess before you learn','Each question asks for your answer before showing anything. Even wrong guesses make the correct answer easier to learn, and curiosity boosts memory.','Kornell, Hays & Bjork, 2009 · Gruber et al., 2014, Neuron'],
 ['Answer from memory, not from the page','Every card is a question, including flip cards you answer in your head. Testing yourself beats rereading in meta-analyses.','Roediger & Karpicke, 2006 · Rowland, 2014 · Adesope et al., 2017'],
 ['Questions that flip','Each theme becomes many questions: forwards, backwards (“here’s the answer, what was the question?”), matching and timelines. Practising with varied questions helps knowledge transfer to new situations.','Butler, 2010, J. Exp. Psych.: Learning, Memory & Cognition'],
 ['The 85% sweet spot','Sessions pick each next question so you get roughly 85% right. A computational study found about 15% errors gives the fastest learning; it also matches the “flow” zone between boredom and anxiety.','Wilson, Shenhav, Straccia & Cohen, 2019, Nature Communications · Csikszentmihalyi, 1975'],
 ['A model of what you know','Lumen keeps a skill estimate for every theme and updates it after each answer, like chess ratings. This method is widely used in adaptive learning systems.','Pelánek, 2016, Computers & Education'],
 ['One fact, many questions','Behind the scenes, every question is linked to the single fact, pairing or timeline it tests. Lumen tracks how strong each one is for you, never asks the same fact twice in a session, and brings weak ones back first.','Koedinger, Corbett & Perfetti, 2012, Cognitive Science (KLI framework) · Corbett & Anderson, 1995 (knowledge tracing)'],
 ['Forgiving spelling, never guessing for you','After each finished word, a “Did you mean” chip offers the closest name from the library. It weighs the four common slips (one letter added, dropped, changed or swapped), keys next to each other, sound-alike letters, a correct start, and the word’s rhythm (vowels and syllables), so “pizza so” still finds Picasso. A close slip on a typed answer counts as right, and the right spelling is shown.','Damerau, 1964, Comm. ACM · Brill & Moore, 2000, ACL · Winkler, 1990 (Jaro–Winkler) · Philips, 2000 (Double Metaphone)'],
 ['Here is the answer, find the question','You rebuild the question in your own words. Lumen checks the key ideas (synonyms and spelling forgiven), gives the verdict at once, and marks which ideas you found. Feedback right after a test stops a wrong answer from sticking.','Butler & Roediger, 2008, Memory & Cognition · Pashler et al., 2005, JEP:LMC'],
 ['Theme flows','A new topic opens in depth, but part of it is kept back and returns as “threads” in later sessions, mixed in with other topics. Mixing topics beat studying them in blocks on later tests.','Rohrer & Taylor, 2007, Instructional Science · Taylor & Rohrer, 2010, ACP'],
 ['A streak that rewards pacing','The flame asks for one session a day, not long binges, and changes colour every 50 days. Habit research behind app streaks found consistency builds the habit and pacing beats bingeing.','Duolingo streak research, 2023–24'],
 ['A memory for every fact','Each fact has its own forgetting curve: a stability (days until recall falls to 90%), a difficulty, and the chance you recall it right now. Recalling a nearly forgotten fact raises its stability most. When recall drops below 90%, the fact comes back first. How sure you were sets the grade: guessing counts as Hard, certain as Easy.','FSRS (Ye, open-spaced-repetition, 2022–24; used in Anki) · power-law forgetting, Wixted & Ebbesen 1991'],
 ['Relearn until it sticks','A missed fact returns at the end of the session, then on later days in a different format, until it has been recalled correctly three times across sessions.','Rawson & Dunlosky 2011; Rawson, Dunlosky & Sciartelli 2013 (successive relearning)'],
 ['Streak shields','Every 7 days in a row earns a shield (up to 2). A missed day uses one, so one bad day does not erase months of habit.','Duolingo streak research (Streak Freeze)'],
 ['Come back just before you forget','Each theme has a memory “half-life” that grows when you succeed and shrinks when you struggle. Reviews are scheduled when recall drops below 50%.','Settles & Meeder, 2016, ACL (Duolingo) · Cepeda et al., 2008'],
 ['Rate how sure you are','Confidence buttons train self-awareness. Confident mistakes are flagged: they are surprisingly easy to correct once you see the answer.','Butterfield & Metcalfe, 2001 · Kruger & Dunning, 1999'],
 ['Big key words, words plus pictures','Explanations lead with one highlighted key fact in large type, then a short plain explanation. Signalling what matters and pairing words with visuals improves learning.','Mayer, Multimedia Learning (signalling, coherence, multimedia principles) · Paivio, dual coding'],
 ['Help for beginners, less for experts','Hints and fuller explanations appear while a theme is new and fade as you improve. Support that helps novices can slow experts down.','Kalyuga, Ayres, Chandler & Sweller, 2003, Educational Psychologist'],
 ['Your mood matters','The daily check-in changes length, difficulty and formats. Emotions like boredom and anxiety depend on how in control you feel and how much you value the task.','Pekrun, 2006, Educational Psychology Review'],
 ['What about learning styles?','Matching teaching to a “visual” or “auditory” style has not been shown to improve learning. The Compass uses your preferences for motivation, measures what works for you, and trains every channel.','Pashler, McDaniel, Rohrer & Bjork, 2008 · Rogowsky, Calhoun & Tallal, 2015'],
 ['Grow, don’t rank','There are no leaderboards. Your tree shows growth over time. Focusing on mastery rather than comparison supports motivation and deeper learning, and choices support autonomy.','Ames, 1992 · Ryan & Deci, 2000, American Psychologist. The tree is grown with Leonardo’s branching rule (Eloy, 2011, Physical Review Letters).'],
 ['Easy first, then a ceiling','Sessions start with general, easier questions and climb. Like test “basal and ceiling” rules, your level in a subject is only fixed after enough answers, days and misses near the top.','von Davier et al., 2019 · Stafford et al., 2019 (CAT stopping rules) · Lord, 1980'],
 ['How sure Lumen is about you','Each subject has a level and an uncertainty that shrinks as you practise and grows again after time away, like the Glicko chess rating.','Glickman, 1995'],
 ['Your Maximum','Your Maximum is set only when at least three subjects agree, over several days and sessions. Past the general-knowledge line you are “Beyond the Map”. The goal is wider knowledge, not university depth.','Design rule built on the stopping rules above'],
 ['Surprise basics','After your Maximum, easy questions still appear now and then. Surprise helps memory, and a missed basic brings back a few more, gently.','Pupillo et al., 2023 · Sinclair & Barense, 2018'],
 ['Short why when right, fuller help when wrong','Right answers get a one-line reason with key words. Wrong answers get a structured explanation, a picture where useful, and a “why” question. Missed facts come back in other formats after hours, then days.','Shute, 2008 · Dunlosky et al., 2013 (elaborative interrogation)'],
 ['Are you changing direction?','The Compass compares your recent sessions with your usual side. A change-detection method (CUSUM) decides whether you are steady, exploring or shifting.','Page, 1954'],
 ['Colours that mean something','Pink-red marks only things to watch out for, orange marks the reason, blue marks context and grey marks side notes, after safety-sign colour order. Wrong answers are amber, not red, because red may hurt test performance (evidence is mixed).','ANSI Z535 · Elliot et al., 2007 · Gnambs, 2020'],
 ['Motion with a purpose','Animations last about 0.15–0.5 s and use springy presses so every tap feels answered. Calm mode and the system “reduce motion” setting turn them off.','Material Design motion guidelines'],
 ['Short daily sessions','About 6–10 minutes a day is the goal. Spaced practice beats cramming, and sleep after learning helps memories settle.','Cepeda et al., 2008 · Dunlosky et al., 2013']];
function buildMethod(){const m=$('#methodBody');m.innerHTML='';
  METHOD.forEach(([t,d,s],i)=>{const a=h('div','acc');
    a.innerHTML='<button class="acc-h" aria-expanded="false"><span class="n">'+(i+1)+'</span><b>'+t+'</b><svg class="pl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button><div class="acc-b"><div><p>'+d+'</p><p class="src">Research: '+s+'</p></div></div>';
    const hb=a.querySelector('.acc-h');hb.onclick=()=>{const o=a.classList.toggle('open');hb.setAttribute('aria-expanded',o);};m.appendChild(a);});
  const src=uniq([].concat(...THEMES.map(T=>T.src.map(x=>x.split(':')[0])))).sort();
  const a=h('div','acc');a.innerHTML='<button class="acc-h" aria-expanded="false"><span class="n">✓</span><b>Where the facts come from</b><svg class="pl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button><div class="acc-b"><div><p>Every fact was checked against encyclopaedias, official institutions, museums, standards bodies and university references. Anything that could not be verified was left out.</p><p class="src">'+src.map(esc).join(' · ')+'</p></div></div>';
  const hb=a.querySelector('.acc-h');hb.onclick=()=>{const o=a.classList.toggle('open');hb.setAttribute('aria-expanded',o);};m.appendChild(a);}
