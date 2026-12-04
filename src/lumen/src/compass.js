
/* ================= KNOWLEDGE COMPASS v0.4 =================
   No needle. An outer ring with four main lines and twelve in-between
   directions, and an inner circle where a coloured region shows which side
   you are on. Dots between the rings are your sessions: few at the sapling
   stage, more as you learn. A trail joins the latest ones, so you can see
   whether your path is steady or turning.                                     */
const CX=160,R_OUT=146,R_BAND=118,R_IN=96;
const pol=(r,deg)=>[CX+r*Math.sin(deg*Math.PI/180),CX-r*Math.cos(deg*Math.PI/180)];
const P2=(p)=>p[0].toFixed(1)+' '+p[1].toFixed(1);
function blobPath(sc,rmin,rmax){const pts=sc.map((v,i)=>pol(rmin+(rmax-rmin)*v,i*22.5));
  // closed Catmull-Rom → cubic Bézier: a smooth organic region
  let d='M'+P2(pts[0]);for(let i=0;i<16;i++){const p0=pts[(i+15)%16],p1=pts[i],p2=pts[(i+1)%16],p3=pts[(i+2)%16];
    const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+='C'+P2(c1)+' '+P2(c2)+' '+P2(p2);}
  return d+'Z';}
function arcPath(r,a0,a1){const p0=pol(r,a0),p1=pol(r,a1);return 'M'+P2(p0)+'A'+r+' '+r+' 0 '+(a1-a0>180?1:0)+' 1 '+P2(p1);}
function compassSVG(o){o=o||{};const sc=modeScores(),pos=compassPos(sc),n=answersTotal(),deg=pos.a*180/Math.PI,conf=clamp(n/60,0,1),
  show=n>=6,uid='c'+Math.floor(Math.random()*1e6);
  // with little data the region stays a modest circle; it takes shape as evidence grows
  const vis=sc.map(v=>.5+(v-.5)*(.25+.75*conf));
  let s='<svg class="csvg" viewBox="0 0 320 320" role="img" aria-label="Knowledge Compass"><defs>'+
    '<radialGradient id="'+uid+'g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="var(--accent)" stop-opacity=".55"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".14"/></radialGradient>'+
    '<linearGradient id="'+uid+'a" x1="0" x2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity="0"/><stop offset=".5" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>';
  /* v0.7.1 cleaner dial: no tick marks, grid or trail lines. What stays is what
     carries meaning: the four directions, the lake (your shape), the arc (your side),
     the direction dots and the session dots, which grow the further a session pulled. */
  s=s.replace('</defs>','<radialGradient id="'+uid+'d" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
    '<filter id="'+uid+'b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs>');
  s+='<g class="cdial"><circle cx="160" cy="160" r="'+((R_OUT+R_BAND)/2)+'" class="c-band" stroke-width="'+(R_OUT-R_BAND)+'"/>';
  if(show&&pos.m>.03){const w=30+18*(1-conf);s+='<path class="c-arc" d="'+arcPath((R_OUT+R_BAND)/2,deg-w,deg+w)+'" stroke="url(#'+uid+'a)" stroke-width="'+(R_OUT-R_BAND-6)+'" pathLength="100"/>';}
  sc.forEach((v,i)=>{if(i%4===0)return;const st=mdStat(i);if(st.n<3)return;const p=pol((R_OUT+R_BAND)/2,i*22.5);
    s+='<circle class="c-mode" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(2+4.4*v).toFixed(1)+'" style="--d:'+(i*30)+'ms;opacity:'+(.35+.65*v).toFixed(2)+'"/>';});
  AXN.forEach((x,i)=>{const p=pol((R_OUT+R_BAND)/2,i*90);s+='<text x="'+p[0].toFixed(1)+'" y="'+(p[1]+3.6).toFixed(1)+'" class="c-ax" text-anchor="middle">'+x[1].toUpperCase()+'</text>';});
  s+='</g><circle cx="160" cy="160" r="'+R_IN+'" class="c-in"/>';
  // the lake: a soft glow, the body, a deeper centre and a light sheen, gently breathing
  const lake=blobPath(vis,14,R_IN-8);
  s+='<g class="c-lake"><path d="'+lake+'" class="c-glow" filter="url(#'+uid+'b)"/>'+
     '<path class="c-blob" d="'+lake+'" fill="url(#'+uid+'g)"/>'+
     '<path class="c-deep" d="'+blobPath(vis.map(v=>.25+.75*v),8,(R_IN-8)*.56)+'"/>'+
     '<path class="c-sheen" d="'+lake+'" fill="url(#'+uid+'d)"/></g>';
  const D=(store.cdots||[]).slice(-40),R0=R_IN+5,R1=R_BAND-5;
  if(D.length){D.forEach((d,i)=>{const f=clamp(d.m*2.2,0,1),p=pol(R0+(R1-R0)*f,d.a*180/Math.PI),age=(D.length-1-i)/Math.max(1,D.length-1),last=i===D.length-1;
      s+='<circle class="c-dot'+(last?' last':'')+'" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(last?5.2:(2+3.6*f)).toFixed(1)+'" style="opacity:'+(last?1:(.3+.6*(1-age))).toFixed(2)+';--d:'+(300+i*35)+'ms"/>';});}
  s+='<circle cx="160" cy="160" r="3.4" class="c-core"/>';
  // tap targets: one wedge per direction on the ring band (≥44 pt each on a phone)
  if(o.tap)for(let i=0;i<16;i++){const a0=i*22.5-11.25,a1=a0+22.5;s+='<path class="c-hit" data-mode="'+i+'" role="button" aria-label="'+MODES[i][0]+'" d="M'+P2(pol(R_IN,a0))+'L'+P2(pol(R_OUT+6,a0))+'A'+(R_OUT+6)+' '+(R_OUT+6)+' 0 0 1 '+P2(pol(R_OUT+6,a1))+'L'+P2(pol(R_IN,a1))+'A'+R_IN+' '+R_IN+' 0 0 0 '+P2(pol(R_IN,a0))+'Z"/>';}
  return s+'</svg>';}
function compassMini(){const sc=modeScores(),pos=compassPos(sc),n=answersTotal(),conf=clamp(n/60,0,1),vis=sc.map(v=>.5+(v-.5)*(.25+.75*conf)),deg=pos.a*180/Math.PI;
  let s='<svg viewBox="0 0 320 320"><circle cx="160" cy="160" r="146" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width="10"/><circle cx="160" cy="160" r="96" fill="none" stroke="currentColor" stroke-opacity=".16" stroke-width="6"/>';
  if(n>=6&&pos.m>.03)s+='<path d="'+arcPath(132,deg-34,deg+34)+'" fill="none" stroke="currentColor" stroke-width="24" stroke-linecap="round"/>';
  return s+'<path d="'+blobPath(vis,14,88)+'" fill="currentColor" fill-opacity=".35"/></svg>';}
function profileDesc(){const L=learnerType(),dr=drift();return esc(L.sub)+' '+esc(dr.text);}

/* ---------- Maximum: the horizon of your general knowledge ---------- */
function horizonSVG(MX){const X=v=>18+v/10*284;let s='<svg class="hsvg" viewBox="0 0 320 128">';
  s+='<defs><linearGradient id="hzg" x1="0" x2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".05"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".22"/></linearGradient>'+
    '<pattern id="hzp" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#9775FA" stroke-opacity=".35" stroke-width="2"/></pattern></defs>';
  s+='<rect x="'+X(0)+'" y="24" width="'+(X(GK)-X(0))+'" height="64" rx="10" fill="url(#hzg)"/><rect x="'+X(GK)+'" y="24" width="'+(X(10)-X(GK))+'" height="64" rx="10" fill="url(#hzp)"/>';
  s+='<line x1="'+X(GK)+'" y1="16" x2="'+X(GK)+'" y2="96" class="hz-gk"/><text x="'+(X(GK)-4)+'" y="14" text-anchor="end" class="hz-l">General knowledge</text><text x="'+(X(GK)+4)+'" y="14" class="hz-l pur">Beyond the Map</text>';
  [0,2,4,6,8,10].forEach(v=>s+='<text x="'+X(v)+'" y="112" text-anchor="middle" class="hz-t">'+v+'</text>');
  const subs=MX.subs.filter(x=>x.n>0).sort((a,b)=>a.mu-b.mu);
  subs.forEach((x,i)=>{const y=38+(i%4)*13,c=SUBJ[x.sub]||'var(--ink3)';
    s+='<line x1="'+X(Math.max(0,x.mu-x.sd))+'" y1="'+y+'" x2="'+X(Math.min(10,x.mu+x.sd))+'" y2="'+y+'" stroke="'+c+'" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>'+
      '<circle class="hz-dot" cx="'+X(x.mu).toFixed(1)+'" cy="'+y+'" r="'+(x.found?5.5:4)+'" fill="'+(x.found?c:'var(--surface)')+'" stroke="'+c+'" stroke-width="2" style="--d:'+(i*60)+'ms"><title>'+esc(x.sub)+'</title></circle>';});
  if(MX.ready)s+='<line x1="'+X(MX.M).toFixed(1)+'" y1="18" x2="'+X(MX.M).toFixed(1)+'" y2="96" class="hz-max"/><text x="'+X(MX.M).toFixed(1)+'" y="124" text-anchor="middle" class="hz-ml">Your Maximum</text>';
  else if(subs.length){const m=subs.reduce((a,x)=>a+x.mu,0)/subs.length;s+='<rect class="hz-search" x="'+(X(m)-26).toFixed(1)+'" y="24" width="52" height="64" rx="10"/>';}
  return s+'</svg>';}
function maxCard(){const MX=maximum(),hn=horizonName(MX.M);let s='<div class="mxcard">';
  if(MX.ready){s+='<div class="k">Your Maximum</div><h3 class="serif">'+hn[0]+'</h3><p class="mxsub">'+hn[1]+'. Found where '+MX.cluster.length+' subjects agree: '+MX.cluster.map(x=>'<b style="color:'+SUBJ[x.sub]+'">'+esc(x.sub)+'</b>').join(', ')+'.</p>';}
  else{s+='<div class="k">Finding your Maximum</div><h3 class="serif">Searching…</h3><p class="mxsub">Your Maximum is where your general knowledge stops and brand-new knowledge begins. Lumen needs <b>many days</b>, <b>several sessions</b> and <b>three subjects that agree</b> before it decides. '+(MX.found.length?MX.found.length+' of 3 subjects located.':'No subject located yet.')+'</p>';}
  s+=horizonSVG(MX);
  const top=MX.subs.filter(x=>x.n>0).sort((a,b)=>b.prog-a.prog||b.n-a.n).slice(0,6);
  if(top.length){s+='<div class="mxlist">';top.forEach(x=>{const lab=x.found?'Located':Object.entries(x.ok).filter(([k,v])=>!v).map(([k])=>({answers:'more answers',days:'more days',sessions:'more sessions',precise:'more certainty',stable:'a steady estimate',ceiling:'a clear ceiling'}[k]))[0];
    s+='<div class="mxrow"><span class="mxsw" style="background:'+SUBJ[x.sub]+'"></span><span class="nm">'+esc(x.sub)+'</span><div class="bar"><i data-w="'+Math.round(x.prog*100)+'" style="background:'+SUBJ[x.sub]+'"></i></div><span class="st">'+(x.found?'<b>Located</b>':'needs '+lab)+'</span></div>';});s+='</div>';}
  else s+='<p class="empty" style="padding:6px 0 0">Play a session and your first markers appear.</p>';
  return s+'</div>';}

/* ---------- Compass tab ---------- */
function renderCompass(){
  const ci=todayCI(),P=dayParams(),S0=store.set,ls=learnedStats(),L=learnerType(),dr=drift(),n=answersTotal(),sc=modeScores();
  const found=MODES.filter((m,i)=>mdStat(i).n>=3).length;
  let s='<div class="cbox2">'+compassSVG({tap:true})+'<div class="ctype"><div class="k">You are</div><h2 class="serif">'+esc(L.name)+'</h2><p>'+esc(L.sub)+'</p>'+
    '<span class="drift '+dr.state+'"><i></i>'+esc(dr.label)+'</span></div>'+
    '<p class="cnote">'+esc(dr.text)+' <b>'+found+' of 16</b> directions discovered · '+plural((store.cdots||[]).length,'session dot')+'. Tap the ring to explore a direction.</p></div>';
  s+='<div class="sect">Your Maximum</div>'+maxCard();
  s+='<div class="sect">Your directions</div><div class="dgrid">';
  [0,1,2,3].forEach(ax=>{let v=0;for(let k=-2;k<=1;k++)v+=sc[(ax*4+k+16)%16];v/=4;
    s+='<button class="dcell" data-mode="'+ax*4+'"><span class="dn">'+AXN[ax][1]+'</span><span class="dv"><i style="--w:'+Math.round(v*100)+'%"></i></span><span class="dl">'+(n<12?'mapping…':v>.56?'strong':v<.44?'training':'balanced')+'</span></button>';});
  s+='</div><p class="insight" style="margin:8px 4px 0">Lumen builds a private style from all 16 directions and uses it to pick your questions. It never hides the weaker sides: they get regular practice too.</p>';
  s+='<div class="sect">Today</div>';
  if(!S0.checkin)s+='<div class="card"><p class="empty" style="padding:8px">Daily check-in is off. Turn it on below to let your mood shape sessions.</p></div>';
  else if(ci)s+='<div class="card"><div class="cisum"><span style="color:var(--accent)">'+faceSVG(ci.m-1).replace('<svg','<svg width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"')+'</span><span class="rt"><b>'+MOODS[ci.m-1][0]+' · '+MOT[ci.v-1].toLowerCase()+'</b><span>Length ×'+P.lenMult+' · target '+Math.round(P.target*100)+'% · '+(P.newBias<1?'more review':P.newBias>1?'more new topics':'balanced topics')+'</span></span></div></div>';
  else s+='<div class="card"><p class="empty" style="padding:8px">No check-in yet today. Answer it on the Today tab.</p></div>';
  s+='<div class="sect">Learning rhythm</div>'+rhythmCard()+'<div class="sect">Your map of subjects</div>'+subjMap();
  s+='<div class="sect">What Lumen has learned</div>';
  if(!ls)s+='<div class="card"><p class="empty" style="padding:8px">After about 12 answers, Lumen starts noticing patterns: best time of day, how mood and confidence affect you.</p></div>';
  else{s+='<div class="learned">'+
    '<div class="stat"><div class="k">Sticks best</div><div class="v">'+bestStick()+'</div></div>'+
    '<div class="stat"><div class="k">When certain</div><div class="v">'+(ls.cert!=null?'Right '+Math.round(ls.cert*100)+'%':'Not enough yet')+'</div></div>'+
    '<div class="stat"><div class="k">Best time</div><div class="v">'+(ls.time?ls.time.n+' · '+Math.round(ls.time.a*100)+'%':'Not enough yet')+'</div></div>'+
    '<div class="stat"><div class="k">Mood effect</div><div class="v">'+(ls.mood?'Good days '+Math.round(ls.mood.hi*100)+'% · low '+Math.round(ls.mood.lo*100)+'%':'Needs more check-ins')+'</div></div>'+
    '<div class="stat"><div class="k">Fixing</div><div class="v">'+plural(Object.keys(store.rq||{}).length,'fact')+' coming back</div></div>'+
    '<div class="stat"><div class="k">Typical answer</div><div class="v">'+(ls.speed?ls.speed.toFixed(1)+' s · '+ls.n+' answers':'–')+'</div></div></div>';}
  s+='<div class="sect">Confidence check</div><div class="card">';const lab={g:'Guessing',f:'Fairly sure',s:'Certain'};let any=false;
  ['g','f','s'].forEach(k=>{const [cc,t]=store.cal[k];if(t)any=true;const p=t?Math.round(cc/t*100):0;s+='<div class="crow"><span>'+lab[k]+'</span><div class="bar"><i data-w="'+p+'"></i></div><span class="r">'+(t?p+'% right':'–')+'</span></div>';});
  s+=any?'<p class="insight" style="margin-top:8px">Well calibrated means “Certain” is close to 100% and “Guessing” is much lower.</p>':'<p class="empty" style="padding:10px 0 0">Finish a session to see how well your confidence matches your accuracy.</p>';
  s+='</div><div class="sect">Customise everything</div><div id="setBox"></div><button class="btn ghost" id="cpRetake" style="margin-top:12px">Retake the starting quiz</button>';
  s+='<div class="sect">Honest science</div><div class="notecard"><b class="t">Is this a “learning style”?</b>Not in the popular sense. Matching lessons to a self-reported style has <b>not</b> been shown to help (Pashler et al., 2008; Rogowsky et al., 2015). Your compass is different: it is built from what you <b>actually remember days later</b> in each direction, it only <i>leans</i> your mix, and it keeps training every side, because varied practice helps everyone.</div>';
  $('#compBody').innerHTML=s;
  renderSettings();
  $('#cpRetake').onclick=()=>openOnb(true);
  $('#compBody').querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>modeDlg(+b.dataset.mode)));
  requestAnimationFrame(()=>requestAnimationFrame(()=>{$('#compBody').classList.add('on');$('#compBody').querySelectorAll('.bar i').forEach(i=>i.style.width=i.dataset.w+'%');}));
}
function bestStick(){let b=-1,bv=-1;for(let i=0;i<16;i++){const s=mdStat(i);if(s.rt>=4){const v=(s.rh+1)/(s.rt+2);if(v>bv){bv=v;b=i;}}}return b<0?'Needs a few days':MODES[b][0]+' · '+Math.round(bv*100)+'%';}
function modeDlg(i){const st=mdStat(i),sc=modeScores()[i],ax=i%4===0;
  $('#tdlgBody').innerHTML='<div class="dlgk">'+(ax?'Main direction':'Between '+AXN[Math.floor(i/4)][1]+' and '+AXN[(Math.floor(i/4)+1)%4][1])+'</div><h3 class="serif" style="font-size:26px;margin:8px 0 2px">'+MODES[i][0]+'</h3>'+
    '<p style="text-align:left;margin:6px 0 10px">'+MODES[i][1]+'.</p><div class="mstats"><div><b>'+st.n+'</b><span>answers</span></div><div><b>'+(st.n?Math.round(st.c/st.n*100)+'%':'–')+'</b><span>right</span></div><div><b>'+(st.rt?Math.round(st.rh/st.rt*100)+'%':'–')+'</b><span>still known days later</span></div></div>'+
    '<p style="text-align:left;font-size:14px;color:var(--ink2)">'+(st.n<3?'Not discovered yet. Lumen will mix in a few of these to learn how they work for you.':sc>.56?'This direction works well for you, so it appears a little more often.':sc<.44?'This one is harder for you right now. It keeps coming back in small doses, because practising it pays off.':'Balanced: it appears at its usual rate.')+'</p><button class="btn" id="tdClose">Got it</button>';
  $('#tdlg').classList.add('show');$('#tdClose').onclick=()=>$('#tdlg').classList.remove('show');}
