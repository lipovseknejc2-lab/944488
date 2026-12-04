/* ================= STORIES: learner-paced picture stories =================
   Each fact can have a short story in 2–3 panels. The learner taps through
   (segmenting principle, Mayer & Chandler 2001); a series of states is shown
   rather than one long animation (Tversky et al. 2002), and motion is used
   where the change itself is the lesson (Höffler & Leutner 2007).         */
const SCENES=[],SCX={},FACTSC={};
function SC(id,o){o.id=id;SCENES.push(o);SCX[id]=o;(o.f||[]).forEach(k=>{(FACTSC[k]=FACTSC[k]||[]).push(o);});}
function sceneForFact(th,fi){const l=FACTSC[th+':'+fi];return l?l[0]:autoScene(th,fi);}
function heroFor(th){const s=SCENES.find(x=>(x.f||[]).some(k=>k.split(':')[0]===th));return s||autoScene(th,0);}
let ARTN=0;
function panelSVG(sc,i,o){o=o||{};const P=sc.panels[i],seed=hstr(sc.id+':'+i),uid='s'+(++ARTN)+'_';const d=new Pen(seed,{uid,exact:!!(sc.exact||P.exact)});P.draw(d);
  const acts=(P.act||[]).map((A,k)=>{const o=Object.assign({h:40,y:GY,ph:k*.37},A,{uid:uid+'a'+k,seed:hstr(sc.id+i+'a'+k)});if(!sc.keep&&!A.f&&o.h<48){const m=1.7;o.h*=m;if(o.seat!=null)o.seat=o.y-(o.y-o.seat)*m;}return o;});
  const g=(A,k)=>'<g class="act" data-k="'+k+'">'+actorSVG(A,A.t0||0,A.uid)+'</g>';
  const back=acts.map((A,k)=>A.back?g(A,k):'').join(''),front=acts.map((A,k)=>A.back?'':g(A,k)).join('');
  return{svg:d.svg({alt:plainCap(P.cap),actors:front,back,par:o.par}),acts:acts.map((A,k)=>({A,k}))};}
function plainCap(t){return String(t||'').replace(/[*_~!]/g,'');}
function artPaint(host,sc,i,o){const r=panelSVG(sc,i,o);host.innerHTML=r.svg;try{if(!(sc.panels[i].fit===false||sc.fit===false))artFit(host,r.acts);}catch(e){}host.classList.remove('play');void host.offsetWidth;
  const still=artStill();if(!still){host.classList.add('play');clearTimeout(host._pt);host._pt=setTimeout(()=>host.classList.remove('play'),3600);}
  const gs=host.querySelectorAll('.act');const now=(performance.now()-ARTRT.t0)/1000;
  r.acts.forEach(({A,k})=>{const gEl=[...gs].find(x=>x.dataset.k==k);if(gEl&&!still)ARTRT.live.push({g:gEl,A,uid:A.uid,t0:now-(A.t0||0)});});artWake();}
function storyHTML(sc,o){o=o||{};return '<div class="story'+(o.cls?' '+o.cls:'')+'" data-sc="'+sc.id+'">'+(o.head?'<div class="shead"><span class="sk">'+o.head+'</span><span class="stt">'+esc(sc.title)+'</span></div>':'')+
  '<div class="art" role="img"></div><p class="scap"></p><div class="snav"><button class="sbtn sprev" aria-label="Previous picture">'+ARW.l+'</button><div class="sdots">'+sc.panels.map(()=>'<i></i>').join('')+'</div><button class="sbtn snext"><span>Next</span>'+ARW.r+'</button></div></div>';}
const ARW={l:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',r:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
function storyMount(root){artDefs();(root||document).querySelectorAll('.story:not([data-on])').forEach(el=>{el.dataset.on=1;const sc=SCX[el.dataset.sc];if(!sc)return;let i=0;const art=el.querySelector('.art'),cap=el.querySelector('.scap'),nx=el.querySelector('.snext'),pv=el.querySelector('.sprev'),dots=[...el.querySelectorAll('.sdots i')];
  const n=sc.panels.length;
  const show=(k,dir)=>{i=(k+n)%n;art.classList.remove('slideL','slideR');void art.offsetWidth;if(dir)art.classList.add(dir>0?'slideL':'slideR');artPaint(art,sc,i);
    cap.innerHTML=(sc.panels[i].t?'<span class="sst">'+esc(sc.panels[i].t)+'</span>':'')+md(sc.panels[i].cap);cap.classList.remove('in');void cap.offsetWidth;cap.classList.add('in');
    dots.forEach((d,j)=>d.classList.toggle('on',j===i));pv.disabled=i===0;nx.querySelector('span').textContent=i===n-1?(n>1?'Again':'Replay'):'Next';nx.classList.toggle('again',i===n-1);};
  nx.onclick=()=>show(i===n-1?0:i+1,1);pv.onclick=()=>{if(i>0)show(i-1,-1);};
  let sx=null;art.addEventListener('pointerdown',e=>{sx=e.clientX;});art.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40){if(dx<0&&i<n-1)show(i+1,1);else if(dx>0&&i>0)show(i-1,-1);}else if(i<n-1)show(i+1,1);});
  if(n===1)el.classList.add('single');show(0);});}
function heroHTML(sc,cls){return '<div class="art hero'+(cls?' '+cls:'')+'" data-hero="'+sc.id+'" role="img"></div>';}
function heroMount(root){artDefs();(root||document).querySelectorAll('.art.hero:not([data-on])').forEach(el=>{el.dataset.on=1;const sc=SCX[el.dataset.hero];if(sc)artPaint(el,sc,sc.hero||0,{par:el.classList.contains('band')?'xMidYMid slice':undefined});});}

/* ---------- framing: the subject fills the picture, with breathing room ----------
   Measures what was actually drawn (ink lines and figures, ignoring full-width
   horizon and ground lines) and zooms the camera so the subject sits in the frame
   with more space above than below, never past the painted edges. */
function artFit(host,acts){const svg=host.querySelector('svg.asvg');if(!svg||!svg.getBBox)return;
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,n=0;const add=(a,b,c,d)=>{x0=Math.min(x0,a);y0=Math.min(y0,b);x1=Math.max(x1,c);y1=Math.max(y1,d);n++;};
  svg.querySelectorAll('.il path,.tl text').forEach(p=>{let b;try{b=p.getBBox();}catch(e){return;}if(!b||b.width>AW*.82||b.height>AH*.9||(b.width<.5&&b.height<.5))return;add(b.x,b.y,b.x+b.width,b.y+b.height);});
  svg.querySelectorAll('.act').forEach(g=>{let b;try{b=g.getBBox();}catch(e){return;}if(b&&b.width>0)add(b.x,b.y,b.x+b.width,b.y+b.height);});
  (acts||[]).forEach(({A})=>{if(A.x0!=null&&A.x1!=null){x0=Math.min(x0,Math.min(A.x0,A.x1)-12);x1=Math.max(x1,Math.max(A.x0,A.x1)+12);}});
  const cw=host.clientWidth,ch=host.clientHeight,R=AW/AH,Rc=(cw>20&&ch>20)?cw/ch:R;
  if(n<2){if(Math.abs(Rc-R)<.04)return;x0=0;y0=0;x1=AW;y1=AH;}
  x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(AW,x1);y1=Math.min(AH,y1);
  const bw=x1-x0,bh=y1-y0;let w=Math.max(bw*1.18,bh*1.28*Rc,AW/1.55);w=Math.min(w,AW);let h=w/Rc;if(h>AH){h=AH;w=h*Rc;}
  if(w>=AW*.93&&Math.abs(Rc-R)<.04)return;
  let vx=x0+bw/2-w/2,vy=y0-(h-bh)*.56;vx=Math.max(0,Math.min(AW-w,vx));vy=Math.max(0,Math.min(AH-h,vy));
  svg.setAttribute('viewBox',vx.toFixed(1)+' '+vy.toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1));svg.setAttribute('preserveAspectRatio','xMidYMid slice');}

/* ---------- a picture for every fact ----------
   Hand-made scenes cover the facts with the richest stories. Every other fact gets
   a composed picture: the subject's own setting, a centrepiece that carries the key
   answer, small props read from the fact itself, and a figure dressed for the field. */
const SUBSET={
 Geography:{bg:d=>{sky(d,{clouds:[[60,30,.8]]});hills(d,GY-16,'#A9BE8A',{h:12});ground(d,GY,{n:8});},fig:{cl:'modern',col:'#3B6EA8'},card:'sign'},
 History:{bg:d=>{d.flat(R(0,0,AW,AH),'#EFE4CC');columns(d,14,GY,64,110,3,{flutes:1});ground(d,GY,{c:'#CDBB92',tufts:false});},fig:{cl:'robe',col:'#8C5A3C'},card:'scroll'},
 Politics:{bg:d=>{d.flat(R(0,0,AW,AH),'#ECE6DA');const dm=E(250,96,56,40,24,Math.PI,TAU);d.wash(dm.concat([[306,96]]),'#D8CFBE',{o:1});d.ink(dm,{w:1});columns(d,194,GY,112,76,5,{flutes:1});ground(d,GY,{c:'#BFB49C',tufts:false});},fig:{cl:'suit',col:'#3D4452'},card:'scroll'},
 Philosophy:{bg:d=>{sky(d);d.flat(R(0,70,AW,GY-70),'#E8DCC4');columns(d,8,GY,304,96,7,{flutes:1});d.wash(R(4,60,312,12),PAL.stone,{o:1});ground(d,GY,{c:'#D7C79F',tufts:false});},fig:{cl:'toga',col:'#D9CBB0',beard:'#6A5440'},card:'scroll'},
 'Art history':{bg:d=>{d.flat(R(0,0,AW,GY),'#E7DCC8');ground(d,GY,{c:'#9C7A56',tufts:false});[[20,40,54,40,'#A9B7C2'],[250,46,52,38,'#9FB88E']].forEach(([x,y,w,h,c])=>{d.wash(R(x,y,w,h),c,{o:.7});d.ink(R(x-3,y-3,w+6,h+6),{close:1,w:1.4,c:'#9C7A3A'});});},fig:{cl:'coat',col:'#5A3A2A'},card:'frame'},
 Architecture:{bg:d=>{d.flat(R(0,0,AW,AH),'#E8EEF3');for(let i=0;i<=16;i++)d.line(i*20,0,i*20,AH,{w:.3,c:'#9FB6C8',tex:false});for(let k=0;k<=10;k++)d.line(0,k*20,AW,k*20,{w:.3,c:'#9FB6C8',tex:false});ground(d,GY,{c:'#C9C2AE',tufts:false});},fig:{cl:'work',col:'#3A4A6A'},card:'plan',exact:1},
 Mathematics:{bg:d=>{d.flat(R(0,0,AW,AH),'#F4EFE3');for(let i=0;i<=32;i++)d.line(i*10,0,i*10,AH,{w:.25,c:'#C8D4E4',tex:false});for(let k=0;k<=20;k++)d.line(0,k*10,AW,k*10,{w:.25,c:'#C8D4E4',tex:false});},fig:null,card:'board',exact:1},
 Physics:{bg:d=>{d.flat(R(0,0,AW,GY),'#E6E9EE');ground(d,GY,{c:'#9AA0A8',tufts:false});table(d,200,GY-38,100);d.wash(E(226,GY-50,8,12,12),'#BAD2F2',{o:1});d.ink(E(226,GY-50,8,12,12),{close:1,curve:1,w:.8});},fig:{cl:'coat',col:'#F2F0EA'},card:'board'},
 Chemistry:{bg:d=>{d.flat(R(0,0,AW,GY),'#EEF1EA');ground(d,GY,{c:'#9AA0A8',tufts:false});table(d,190,GY-38,110);[[206,'#7FC8A9'],[232,'#E8A33D'],[258,'#C4554C']].forEach(([x,c])=>{const f=[[x-4,GY-62],[x+4,GY-62],[x+4,GY-54],[x+11,GY-40],[x-11,GY-40],[x-4,GY-54]];d.wash(f.slice(2),c,{o:.8});d.ink(f,{close:1,w:.8});});},fig:{cl:'coat',col:'#F2F0EA'},card:'tile'},
 Biology:{bg:d=>{d.flat(R(0,0,AW,AH),'#EEF4EA');for(let i=0;i<6;i++){const x=20+i*56,y=GY-6;d.ink([[x,y],[x+4,y-30],[x+10,y-44]],{w:1.2,c:'#5A7A3A'});d.wash(E(x+10,y-46,8,5,10),PAL.green,{o:.8});}ground(d,GY,{c:'#A9BE8A',n:6});},fig:{cl:'coat',col:'#F2F0EA'},card:'specimen'},
 Astronomy:{bg:d=>{sky(d,{night:1,stars:60});},fig:null,card:'chart',night:1},
 Economics:{bg:d=>{sky(d);ground(d,GY,{c:'#D9CBA6',n:3});table(d,190,GY-40,110);[[206,'#C98B4A'],[232,'#E8A33D'],[258,'#6F9558'],[282,'#C4554C']].forEach(([x,c])=>{d.wash(E(x,GY-46,9,6,10),c,{o:1});d.ink(E(x,GY-46,9,6,10),{close:1,curve:1,w:.6});});},fig:{cl:'modern',col:'#6A8A3A'},card:'tag'},
 'Money & life':{bg:d=>{d.flat(R(0,0,AW,GY),'#F1EADB');ground(d,GY,{c:'#B9A887',tufts:false});table(d,180,GY-38,126);stack(d,206,GY-42,5,{});coin(d,240,GY-46,8,{c:'#D9B44A'});coin(d,258,GY-46,7,{c:'#C8CCD2'});},fig:{cl:'modern',col:'#3B6EA8'},card:'note',exact:1},
 Literature:{bg:d=>{d.flat(R(0,0,AW,GY),'#EDE2CC');for(let r=0;r<3;r++){d.ink([[0,40+r*40],[AW,40+r*40]],{w:1.2,c:PAL.wood});for(let i=0;i<36;i++){const x=4+i*9,hh=22+(i*7)%12;d.wash(R(x,40+r*40-hh,7,hh),['#8C3B3B','#3B5B8C','#6A7A3A','#A0783C','#5A3A6A'][i%5],{o:.85,rim:false,amp:.2});}}ground(d,GY,{c:'#9C7A56',tufts:false});},fig:{cl:'coat',col:'#3A4A6A'},card:'book'},
 Music:{bg:d=>{d.flat(R(0,0,AW,GY),'#2E2A33');d.wash(E(160,GY,190,70,30,Math.PI,TAU),'#F4D58A',{o:.18,rim:false});ground(d,GY,{c:'#6A4A34',tufts:false});},fig:{cl:'suit',col:'#2A2A2A'},card:'score',night:1},
 Technology:{bg:d=>{d.flat(R(0,0,AW,AH),'#E9EDF2');for(let i=0;i<12;i++){const y=20+i*15;d.ink([[0,y],[40+(i*37)%80,y],[60+(i*37)%80,y+10],[AW,y+10]],{w:.4,c:'#9FB6C8',exact:1});}ground(d,GY,{c:'#B8BEC6',tufts:false});},fig:{cl:'modern',col:'#3B6EA8'},card:'screen',exact:1},
 Mixed:{bg:d=>{sky(d);ground(d,GY,{n:6});},fig:{cl:'modern'},card:'sign'}};
/* small props the fact text itself asks for */
const MOTIF=[
 [/\b(mountain|summit|peak|volcano|alps|andes|himalaya)/i,d=>mountain(d,60,GY,120,80,{snow:.25})],
 [/\b(river|lake|sea|ocean|water|harbour|bay)/i,d=>water(d,GY-4,GY+6,{n:4})],
 [/\b(ship|boat|voyage|sail|navy)/i,d=>boat(d,70,GY-2,1.2,{c:'#5A4A3E'})],
 [/\b(king|queen|emperor|empress|sultan|pharaoh|tsar|crown)/i,d=>{const c=[[30,40],[36,28],[42,36],[48,24],[54,36],[60,28],[66,40]];d.wash(c,'#E1B12C',{o:1});d.ink(c,{close:1,w:.9});}],
 [/\b(war|battle|army|soldier|invasion|siege)/i,d=>{d.ink([[24,70],[64,30]],{w:1.6});d.ink([[64,70],[24,30]],{w:1.6});}],
 [/\b(planet|moon|star|galaxy|sun)\b/i,d=>planet(d,44,40,10,'#E8CF9A')],
 [/\b(coin|euro|money|price|bank|€|\$)/i,d=>{coin(d,40,46,10,{c:'#D9B44A'});coin(d,58,52,8,{c:'#C8CCD2'});}],
 [/\b(book|novel|poem|wrote|play|epic)\b/i,d=>{const b=[[24,60],[44,54],[64,60],[64,34],[44,28],[24,34]];d.wash(b,'#F4EEDC',{o:1});d.ink(b,{close:1,w:.9});d.line(44,28,44,54,{w:.8});}],
 [/\b(church|cathedral|mosque|temple|basilica)/i,d=>gothicWindow(d,30,80,26,46)],
 [/\b(cell|blood|heart|gene|dna|organ)/i,d=>{d.wash(E(44,46,16,12,16),'#E9A49A',{o:.9});d.ink(E(44,46,16,12,16),{close:1,curve:1,w:.8});d.wash(E(44,46,5,4,10),'#B5525A',{o:1});}],
 [/\b(atom|electron|proton|nucleus|radioactiv)/i,d=>{d.ink(E(44,46,18,7,20),{close:1,curve:1,w:.7});d.ink(E(44,46,7,18,20),{close:1,curve:1,w:.7});d.wash(E(44,46,3,3,8),PAL.red,{o:1});}],
];
function factOf(th,fi){const T=(typeof TH!=='undefined'&&TH[th])||null;return T&&T.facts?T.facts[fi]:null;}
function autoCard(d,kind,x,y,w,txt,night){const h=w*.56,s=Math.max(9,Math.min(22,w*1.6/Math.max(4,txt.length)));
  if(kind==='scroll'){scroll(d,x-w/2,y-h/2,w,h,{lines:0});}
  else if(kind==='sign'){d.line(x,y+h/2,x,GY,{w:2.2,c:PAL.wood});const p=[[x-w/2,y-h/2],[x+w/2-10,y-h/2],[x+w/2,y],[x+w/2-10,y+h/2],[x-w/2,y+h/2]];d.wash(p,'#C9A26A',{o:1});d.ink(p,{close:1,w:1.1});}
  else if(kind==='frame'){d.wash(R(x-w/2,y-h/2,w,h),'#F4EEDC',{o:1});d.ink(R(x-w/2-5,y-h/2-5,w+10,h+10),{close:1,w:2.2,c:'#9C7A3A'});d.ink(R(x-w/2,y-h/2,w,h),{close:1,w:.8,c:'#9C7A3A'});}
  else if(kind==='board'){d.wash(R(x-w/2,y-h/2,w,h),'#2F3B36',{o:1});d.ink(R(x-w/2-4,y-h/2-4,w+8,h+8),{close:1,w:2.4,c:PAL.wood});d.label(x,y+s*.35,txt,{s,cls:'b',c:'#F4F1E8'});return;}
  else if(kind==='chart'){d.ink(E(x,y,w/2,h/2,40),{close:1,curve:1,w:.8,c:'#8EA6D8'});d.dots([[x-w/4,y-6,1.2],[x+w/5,y+8,1],[x+w/3,y-10,1.4]],{c:'#FFFFFF'});d.label(x,y+s*.35,txt,{s,cls:'b',c:'#FFE066'});return;}
  else if(kind==='tile'){d.wash(R(x-h/2,y-h/2,h,h),'#DDEBFF',{o:1});d.ink(R(x-h/2,y-h/2,h,h),{close:1,w:1.1});}
  else if(kind==='score'){d.wash(R(x-w/2,y-h/2,w,h),'#F7F1E1',{o:1});d.ink(R(x-w/2,y-h/2,w,h),{close:1,w:.9});for(let k=0;k<5;k++)d.line(x-w/2+6,y-h/2+8+k*4,x+w/2-6,y-h/2+8+k*4,{w:.4,tex:false});}
  else if(kind==='screen'){d.wash(R(x-w/2,y-h/2,w,h),'#1F2A38',{o:1});d.ink(R(x-w/2,y-h/2,w,h),{close:1,w:1.4});d.line(x,y+h/2,x,y+h/2+10,{w:2});d.line(x-16,y+h/2+10,x+16,y+h/2+10,{w:2});d.label(x,y+s*.35,txt,{s,cls:'b',c:'#7FE0B0'});return;}
  else if(kind==='note'){d.wash(R(x-w/2,y-h/2,w,h),'#CFE3C0',{o:1});d.ink(R(x-w/2,y-h/2,w,h),{close:1,w:1});d.ink(E(x-w/2+12,y,6,6,12),{close:1,curve:1,w:.6});}
  else if(kind==='book'){const p=[[x-w/2,y-h/2+4],[x,y-h/2],[x+w/2,y-h/2+4],[x+w/2,y+h/2],[x,y+h/2-4],[x-w/2,y+h/2]];d.wash(p,'#F4EEDC',{o:1});d.ink(p,{close:1,w:1});d.line(x,y-h/2,x,y+h/2-4,{w:.8});}
  else if(kind==='tag'){const p=[[x-w/2,y-h/2],[x+w/2-12,y-h/2],[x+w/2,y],[x+w/2-12,y+h/2],[x-w/2,y+h/2]];d.wash(p,'#FFF1C9',{o:1});d.ink(p,{close:1,w:1});d.ink(E(x+w/2-12,y,3,3,8),{close:1,curve:1,w:.6});}
  else if(kind==='specimen'){d.wash(R(x-w/2,y-h/2,w,h),'#FFFFFF',{o:1});d.ink(R(x-w/2,y-h/2,w,h),{close:1,w:.9});d.line(x-w/2,y+h/2-10,x+w/2,y+h/2-10,{w:.5});}
  else if(kind==='plan'){d.wash(R(x-w/2,y-h/2,w,h),'#2F5D8A',{o:1});d.ink(R(x-w/2,y-h/2,w,h),{close:1,w:1});d.label(x,y+s*.35,txt,{s,cls:'b',c:'#FFFFFF'});return;}
  d.label(x,y+s*.35,txt,{s,cls:'b',c:night?'#FFE066':PAL.ink});}
function autoScene(th,fi){const T=(typeof TH!=='undefined'&&TH[th]);const F=factOf(th,fi);if(!T||!F)return null;const id='auto:'+th+':'+fi;if(SCX[id])return SCX[id];
  const set=SUBSET[T.sub]||SUBSET.Mixed,k=String(F.k||'').replace(/\*/g,'');const tx=plainCap(F.t||'');const motifs=MOTIF.filter(([re])=>re.test(tx)).slice(0,2);
  const sc={id,title:F.ask||T.title,exact:set.exact,auto:1,f:[th+':'+fi],panels:[{t:T.title,cap:F.t,draw:d=>{set.bg(d);motifs.forEach(([,m],i)=>{if(i===0)m(d);});
    const w=Math.min(170,Math.max(84,k.length*10+40));autoCard(d,set.card,set.fig?196:160,set.fig?82:96,w,k.length>22?k.slice(0,21)+'…':k,set.night);},
    act:set.fig?[Object.assign({x:96,h:42,a:'point',ang:70,face:1},set.fig)]:[]}]};
  SCX[id]=sc;return sc;}
