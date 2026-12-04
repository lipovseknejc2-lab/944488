/* ================= STREAK FLAME (v0.7) =================
   A daily streak, drawn as an ink-and-wash flame that gets hotter every 50 days.
   The colours follow real fire, cool to hot: amber → orange → red → crimson
   → magenta → violet → blue → cyan → white-hot (hotter flames burn blue, then white).
   After white-hot (400 days) the cycle starts again one “ring” higher: each lap adds
   a halo ring around the flame, and every lap adds rising sparks, so 4,000+ days
   still looks different from 400.
   Why a streak, and why gentle: Duolingo’s streak research found consistency is
   what builds the habit, and that people who binge quit more than people who pace
   themselves; milestone moments raised day-7 retention. So the streak only asks
   for one session a day, and Lumen’s daily budget still says when to stop.       */
const FLAME=[
 {n:'Ember',     o:'#F59F00',m:'#FFC078',c:'#FFF3BF'},
 {n:'Orange',    o:'#F76707',m:'#FFA94D',c:'#FFE8CC'},
 {n:'Red',       o:'#E03131',m:'#FF8787',c:'#FFE3E3'},
 {n:'Crimson',   o:'#C2255C',m:'#F06595',c:'#FFDEEB'},
 {n:'Magenta',   o:'#AE3EC9',m:'#DA77F2',c:'#F8F0FC'},
 {n:'Violet',    o:'#7048E8',m:'#9775FA',c:'#F3F0FF'},
 {n:'Blue fire', o:'#1C7ED6',m:'#4DABF7',c:'#E7F5FF'},
 {n:'Cyan',      o:'#0C8599',m:'#3BC9DB',c:'#E3FAFC'},
 {n:'White-hot', o:'#748FFC',m:'#DBE4FF',c:'#FFFFFF'}];
const ROMAN=['','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
function flameTier(n){const t=Math.floor(Math.max(0,n)/50),lap=Math.floor(t/FLAME.length),P=FLAME[t%FLAME.length];
  return {t,lap,P,name:P.n+(lap?' '+(ROMAN[lap]||('×'+(lap+1))):''),next:(t+1)*50,from:t*50};}
/* Streak shields (v0.8): Duolingo found that a “streak freeze” keeps people going
   after one bad day without rewarding skipping. Every 7 days in a row earns a
   shield (hold up to 2); a missed day uses one automatically.                    */
function dayGap(){if(!store.lastDay)return Infinity;return Math.round((parseDay(todayStr())-parseDay(store.lastDay))/DAY);}
function curStreak(){const s=store.streak||0,g=dayGap();if(g<=1)return s;if(g-1<=(store.shields||0))return s;return 0;}
function streakCommit(){const g=dayGap();let used=0;
  if(g===0)return {used:0};
  if(g===1)store.streak=(store.streak||0)+1;
  else if(g!==Infinity&&g-1<=(store.shields||0)){used=g-1;store.shields-=used;store.streak=(store.streak||0)+1;}
  else store.streak=1;
  if(store.streak%7===0)store.shields=Math.min(2,(store.shields||0)+1);
  store.bestStreak=Math.max(store.bestStreak||0,store.streak);return {used};}
/* the flame: outer body, inner tongue, core, ink rim; tongues and halo grow with tier */
function flameSVG(n,sz,big){const F=flameTier(n),P=F.P,id='fl'+(flameSVG.k=(flameSVG.k||0)+1),dead=n<=0;
  const tongues=Math.min(4,1+Math.floor(F.t/2)),rings=Math.min(5,F.lap),sparks=big?Math.min(9,F.t):Math.min(3,Math.floor(F.t/3));
  const col=dead?{o:'#ADB5BD',m:'#CED4DA',c:'#F1F3F5'}:P;
  // main body: a teardrop that leans and splits into side tongues
  const body='M50 8C54 26 74 36 74 62a24 24 0 0 1-48 0c0-13 7-21 13-26 0 10 5 16 11 17C46 38 44 22 50 8z';
  let side='';for(let i=1;i<tongues;i++){const s=i%2?1:-1,x=50+s*(17+(i>2?7:0)),y=84-(i>2?2:0),sc=i>2?.62:.8;
    side+='<path transform="translate('+x+' '+y+') scale('+sc+') rotate('+(s*14)+')" d="M0-40C4-24 15-16 15 0a15 15 0 0 1-30 0c0-12 9-20 15-40z" fill="'+col.o+'" stroke="#3A2A20" stroke-opacity=".4" stroke-width="1.6"/>'+
     '<path transform="translate('+x+' '+y+') scale('+(sc*.55)+') rotate('+(s*14)+')" d="M0-40C4-24 15-16 15 0a15 15 0 0 1-30 0c0-12 9-20 15-40z" fill="'+col.m+'"/>';}
  let halo='';for(let i=0;i<rings;i++)halo+='<ellipse cx="50" cy="60" rx="'+(40+i*6)+'" ry="'+(44+i*6)+'" fill="none" stroke="'+col.m+'" stroke-width="1.6" stroke-dasharray="'+(3+i)+' '+(4+i)+'" opacity="'+(.75-i*.1)+'"/>';
  let sp='';for(let i=0;i<sparks;i++){const a=i*2.39996,r=18+((i*37)%22),x=50+Math.cos(a)*r*.9,y=28-((i*13)%20)+Math.sin(a)*6;sp+='<circle class="spk" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(1.2+(i%3)*.5)+'" fill="'+col.m+'" style="animation-delay:'+(i*.37).toFixed(2)+'s"/>';}
  return '<svg class="flame'+(dead?' out':'')+(big?' big':'')+'" viewBox="'+(big||rings?'-8 -8 116 116':'16 4 68 92')+'" width="'+sz+'" height="'+sz+'" aria-hidden="true">'+
   '<defs><radialGradient id="'+id+'g" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="'+col.c+'"/><stop offset=".55" stop-color="'+col.m+'"/><stop offset="1" stop-color="'+col.o+'"/></radialGradient>'+
   '<filter id="'+id+'w" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2"/></filter></defs>'+
   (big&&!dead?'<circle cx="50" cy="62" r="44" fill="'+col.m+'" opacity=".16"/>':'')+halo+
   '<g class="fbody" filter="url(#'+id+'w)">'+side+
   '<path d="'+body+'" fill="url(#'+id+'g)"/>'+
   '<path d="M50 40c3 9 13 14 13 27a13 13 0 0 1-26 0c0-7 4-11 7-13 0 5 3 8 6 8-2-7-3-14 0-22z" fill="'+col.m+'" opacity=".9"/>'+
   '<path d="M50 60c2 4 6 7 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12z" fill="'+col.c+'"/>'+
   '<path d="'+body+'" fill="none" stroke="#3A2A20" stroke-opacity=".55" stroke-width="1.6" stroke-linejoin="round"/></g>'+sp+'</svg>';}
function streakPill(){const n=curStreak(),el=$('#hFlame');if(el)el.innerHTML=flameSVG(n,26,false);const p=$('#streakPill');if(p)p.style.setProperty('--fc',n?flameTier(n).P.o:'var(--ink3)');}
function streakDlg(){const n=curStreak(),F=flameTier(n),best=Math.max(store.bestStreak||0,n),into=n-F.from,pct=Math.round(into/50*100);
  const ladder=FLAME.map((P,i)=>'<span class="fstep'+(i===F.t%FLAME.length?' on':'')+(i<F.t%FLAME.length||F.lap?' past':'')+'" title="'+P.n+'"><i style="background:linear-gradient(180deg,'+P.m+','+P.o+')"></i><b>'+(F.lap*FLAME.length+i)*50+'</b></span>').join('');
  $('#tdlgBody').innerHTML='<div class="sflame">'+flameSVG(n,150,true)+'</div>'+
   '<div class="dlgk" style="text-align:center;color:'+(n?F.P.o:'var(--ink3)')+'">'+(n?F.name+' flame':'No flame yet')+'</div>'+
   '<h3 class="serif" style="font-size:30px;text-align:center;margin:4px 0 2px">'+plural(n,'day')+'</h3>'+
   '<p style="text-align:center;color:var(--ink2);margin:0 0 14px">'+(n?'One session a day keeps it burning. Best: '+plural(best,'day')+'.':'Finish one session today to light it.')+'</p>'+
   '<div class="fprog"><div class="fbar"><i style="width:'+pct+'%;background:linear-gradient(90deg,'+F.P.o+','+flameTier(F.next).P.o+')"></i></div><div class="fnx"><span>'+into+'/50</span><span>'+(50-into)+' days to <b style="color:'+flameTier(F.next).P.o+'">'+flameTier(F.next).name+'</b></span></div></div>'+
   '<div class="fladder">'+ladder+'</div>'+
   '<div class="shields"><span class="sh2">'+[0,1].map(i=>'<svg viewBox="0 0 24 24" class="'+(i<(store.shields||0)?'on':'')+'"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/></svg>').join('')+'</span><span><b>'+(store.shields||0)+' of 2 shields.</b> Every 7 days in a row earns one; a missed day uses it automatically.</span></div>'+
   '<p class="fnote">Every 50 days the flame burns hotter and changes colour, like real fire going from orange to blue to white. After white-hot, it starts a new lap with a halo ring.</p>'+
   '<button class="btn" id="tdClose" style="margin-top:12px">Close</button>';
  $('#tdlg').classList.add('show');$('#tdClose').onclick=()=>$('#tdlg').classList.remove('show');}
