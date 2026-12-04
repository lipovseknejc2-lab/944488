let locked=false;
const builders={
 mcq(q,root,ch){let sel=null;const w=h('div','opts'),btns=[];
  q.options.forEach((t,i)=>{const b=h('button','opt','<span class="key">'+'ABCDE'[i]+'</span><span class="tx">'+esc(t)+'</span>');
   b.onclick=()=>{if(locked)return;sel=i;btns.forEach((x,j)=>x.classList.toggle('sel',j===i));ch();};btns.push(b);w.appendChild(b);});
  root.appendChild(w);
  return {valid:()=>sel!=null,grade:()=>({correct:sel===q.answer,answerText:q.options[q.answer],picked:sel!=null?q.options[sel]:null}),
   reveal(){btns.forEach((b,j)=>{b.classList.remove('sel','gone');if(j===q.answer){b.classList.add('right');b.insertAdjacentHTML('beforeend',MK_OK);}else if(j===sel){b.classList.add('wrong');b.insertAdjacentHTML('beforeend',MK_NO);}});},
   hint(){const w=[...q.options.keys()].filter(i=>i!==q.answer&&i!==sel&&!btns[i].classList.contains('gone'));if(w.length<2)return false;btns[pick(w)].classList.add('gone');return 'One wrong answer is crossed out.';}};
 },
 tf(q,root,ch){let sel=null;const w=h('div','tf'),vals=[true,false],btns=[];
  vals.forEach((v,i)=>{const b=h('button','opt','<span class="key">'+(v?'✓':'✕')+'</span><span>'+(v?'True':'False')+'</span>');
   b.onclick=()=>{if(locked)return;sel=v;btns.forEach((x,j)=>x.classList.toggle('sel',j===i));ch();};btns.push(b);w.appendChild(b);});
  root.appendChild(w);
  return {valid:()=>sel!=null,grade:()=>({correct:sel===q.answer,answerText:q.answer?'True':'False'}),
   reveal(){btns.forEach((b,j)=>{b.classList.remove('sel');const v=vals[j];if(v===q.answer)b.classList.add('right');else if(v===sel)b.classList.add('wrong');});}};
 },
 multi(q,root,ch){const sel=new Set(),w=h('div','opts'),btns=[];
  q.options.forEach((t,i)=>{const b=h('button','opt sq','<span class="key"></span><span class="tx">'+esc(t)+'</span>');
   b.onclick=()=>{if(locked)return;sel.has(i)?sel.delete(i):sel.add(i);b.classList.toggle('sel',sel.has(i));b.querySelector('.key').textContent=sel.has(i)?'✓':'';ch();};btns.push(b);w.appendChild(b);});
  root.appendChild(w);
  return {valid:()=>sel.size>0,
   grade(){const ok=q.answer.length===sel.size&&q.answer.every(i=>sel.has(i));const hits=q.answer.filter(i=>sel.has(i)).length;
     return {correct:ok,answerText:q.answer.map(i=>q.options[i]).join(', '),extra:ok?'':'You got '+hits+' of '+q.answer.length+' right'+(sel.size-hits>0?', plus '+(sel.size-hits)+' wrong pick'+(sel.size-hits>1?'s':''):'')+'.'};},
   reveal(){btns.forEach((b,i)=>{const isA=q.answer.includes(i),picked=sel.has(i);b.classList.remove('sel');
     if(isA&&picked){b.classList.add('right');b.insertAdjacentHTML('beforeend',MK_OK);}
     else if(!isA&&picked){b.classList.add('wrong');b.insertAdjacentHTML('beforeend',MK_NO);}
     else if(isA){b.classList.add('missed');b.querySelector('.key').textContent='✓';}b.classList.remove('hinted');});},
   hint(){const c=q.answer.filter(i=>!sel.has(i));if(!c.length)return false;btns[c[0]].classList.add('hinted');return 'The dashed option is right. There are '+q.answer.length+' right answers in total.';}};
 },
 match(q,root,ch){
  const n=q.left.length, order=shuffledNotIdentity(n), PC=['#3B5BDB','#E8590C','#0CA678','#AE3EC9'];
  const L2R=new Array(n).fill(null), R2L=new Array(n).fill(null); let sel=null, graded=false;
  const box=h('div','match'), lc=h('div','mcol'), rc=h('div','mcol');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'); svg.setAttribute('class','lines');
  const Ls=q.left.map((t,i)=>{const b=h('button','mi l',esc(t));b.onclick=()=>tap('l',i);lc.appendChild(b);return b;});
  const Rs=[]; order.forEach(ri=>{const b=h('button','mi r',esc(q.right[ri]));b.onclick=()=>tap('r',ri);rc.appendChild(b);Rs[ri]=b;});
  box.append(lc,rc,svg); root.appendChild(box);
  let lastDrawn=new Set();
  function tap(side,i){ if(locked)return;
    const paired= side==='l'?L2R[i]!=null:R2L[i]!=null;
    if(paired){ if(side==='l'){R2L[L2R[i]]=null;L2R[i]=null;}else{L2R[R2L[i]]=null;R2L[i]=null;} sel={side,i}; }
    else if(sel&&sel.side!==side){ const l=side==='l'?i:sel.i, r=side==='r'?i:sel.i; L2R[l]=r;R2L[r]=l;sel=null; }
    else if(sel&&sel.side===side&&sel.i===i) sel=null;
    else sel={side,i};
    paint(); ch();
  }
  function paint(){
    Ls.forEach((b,i)=>{b.classList.toggle('selm',!!sel&&sel.side==='l'&&sel.i===i);b.classList.toggle('pd',L2R[i]!=null&&!graded);b.style.setProperty('--pc',PC[i]);});
    Rs.forEach((b,i)=>{b.classList.toggle('selm',!!sel&&sel.side==='r'&&sel.i===i);b.classList.toggle('pd',R2L[i]!=null&&!graded);b.style.setProperty('--pc',R2L[i]!=null?PC[R2L[i]]:'');});
    draw();
  }
  function pt(b,side){return {x:side==='l'?b.offsetLeft+b.offsetWidth:b.offsetLeft,y:b.offsetTop+b.offsetHeight/2};}
  function line(l,r,color,dashed,animate){
    const a=pt(Ls[l],'l'),c=pt(Rs[r],'r'),dx=(c.x-a.x)*.55;
    const p=document.createElementNS('http://www.w3.org/2000/svg','path');
    p.setAttribute('d','M'+a.x+' '+a.y+' C'+(a.x+dx)+' '+a.y+','+(c.x-dx)+' '+c.y+','+c.x+' '+c.y);
    p.setAttribute('fill','none');p.setAttribute('stroke',color);p.setAttribute('stroke-width','3');p.setAttribute('stroke-linecap','round');
    if(dashed)p.setAttribute('stroke-dasharray','5 6');
    svg.appendChild(p);
    if(animate&&!dashed){const len=p.getTotalLength();p.style.setProperty('--len',len);p.classList.add('draw');}
    [a,c].forEach(o=>{const d=document.createElementNS('http://www.w3.org/2000/svg','circle');d.setAttribute('cx',o.x);d.setAttribute('cy',o.y);d.setAttribute('r','4.5');d.setAttribute('fill',color);svg.appendChild(d);});
  }
  function draw(){
    svg.setAttribute('width',box.offsetWidth);svg.setAttribute('height',box.offsetHeight);svg.innerHTML='';
    const now=new Set();
    L2R.forEach((r,l)=>{if(r==null)return;const key=l+'-'+r;now.add(key);
      const color=graded?(r===l?'var(--good)':'var(--bad)'):PC[l];line(l,r,color,false,!lastDrawn.has(key)&&!graded);});
    if(graded) L2R.forEach((r,l)=>{if(r!==l)line(l,l,'var(--good)',true,false);});
    lastDrawn=now;
  }
  box._redraw=draw;
  if(window.ResizeObserver){new ResizeObserver(()=>draw()).observe(box);}
  return {valid:()=>L2R.every(v=>v!=null),
   grade(){const ok=L2R.every((r,l)=>r===l);const n2=L2R.filter((r,l)=>r===l).length;
     return {correct:ok,answerText:q.left.map((t,i)=>t+' → '+q.right[i]).join('<br>'),onBoard:true,extra:ok?'':n2+' of '+n+' pairs correct. The dashed green lines above show the right matches.'};},
   reveal(){graded=true;Ls.forEach((b,i)=>{b.classList.add(L2R[i]===i?'ok':'no');});Rs.forEach((b,i)=>{b.classList.add(R2L[i]===i?'ok':'no');});paint();}};
 },
 order(q,root,ch){
  let arr=shuffledNotIdentity(q.items.length); const ul=h('ul','olist'); const nodes=[];
  q.items.forEach((t,i)=>{const li=h('li','oi','<span class="on"></span><span class="ot">'+esc(t)+'</span><span class="arr"><button aria-label="Move up"><svg viewBox="0 0 24 24"><path d="M6 14l6-6 6 6"/></svg></button><button aria-label="Move down"><svg viewBox="0 0 24 24"><path d="M6 10l6 6 6-6"/></svg></button></span>');
    const [up,dn]=li.querySelectorAll('.arr button'); up.onclick=()=>move(i,-1); dn.onclick=()=>move(i,1); nodes[i]=li;});
  function sync(){arr.forEach((oi,pos)=>{const li=nodes[oi];li.querySelector('.on').textContent=pos+1;const [u,d]=li.querySelectorAll('.arr button');u.disabled=pos===0;d.disabled=pos===arr.length-1;});}
  function place(){arr.forEach(oi=>ul.appendChild(nodes[oi]));sync();}
  function move(oi,dir){ if(locked)return; const p=arr.indexOf(oi),t=p+dir; if(t<0||t>=arr.length)return;
    const before=new Map(nodes.map(n=>[n,n.offsetTop]));
    [arr[p],arr[t]]=[arr[t],arr[p]]; place();
    nodes.forEach(n=>{const d=before.get(n)-n.offsetTop;if(!d)return;n.style.transition='none';n.style.transform='translateY('+d+'px)';});
    ul.offsetHeight; // reflow
    nodes.forEach(n=>{n.style.transition='transform .28s var(--ease)';n.style.transform='';});
    ch();
  }
  place(); root.appendChild(ul);
  return {valid:()=>true,
   grade(){const ok=arr.every((v,i)=>v===i);return {correct:ok,answerText:q.items.map((t,i)=>(i+1)+'. '+t+' <span style="color:var(--ink2)">('+q.notes[i]+')</span>').join('<br>'),
     onBoard:true,extra:ok?'':arr.filter((v,i)=>v===i).length+' of '+arr.length+' in the right place. The list above shows the correct position of each.'};},
   reveal(){arr.forEach((oi,pos)=>{const li=nodes[oi];li.classList.add(oi===pos?'ok':'no');li.querySelector('.arr').remove();
     li.querySelector('.ot').insertAdjacentHTML('beforeend','<small>'+esc(q.notes[oi])+(oi===pos?'':' · should be #'+(oi+1))+'</small>');});}};
 },
 slider(q,root,ch){
  let touched=false; const wrap=h('div','est');
  const fmt=v=>(q.year?String(+v):(+v).toLocaleString('en-US',{maximumFractionDigits:2}))+(q.unit||'');
  wrap.innerHTML='<div class="val untouched">'+fmt(q.start)+'</div><div class="hint">Drag to set your estimate</div><div class="rwrap"><div class="tmark"><span></span></div><input type="range" min="'+q.min+'" max="'+q.max+'" step="'+q.step+'" value="'+q.start+'" aria-label="Estimate"></div><div class="rlab"><span>'+fmt(q.min)+'</span><span>'+fmt(q.max)+'</span></div>';
  root.appendChild(wrap);
  const r=wrap.querySelector('input'),val=wrap.querySelector('.val');
  const pct=v=>(v-q.min)/(q.max-q.min)*100;
  const upd=()=>{val.textContent=fmt(r.value);r.style.setProperty('--p',pct(+r.value)+'%');};
  r.addEventListener('input',()=>{if(locked){r.value=r._lock;upd();return;}touched=true;val.classList.remove('untouched');wrap.querySelector('.hint').textContent='Your estimate';upd();ch();});
  upd();
  return {valid:()=>touched,
   grade(){const v=+r.value,off=+Math.abs(v-q.answer).toFixed(3);return {val:v,correct:off<=q.tol+1e-9,answerText:fmt(q.answer),extra:'You said '+fmt(v)+(off===0?', exactly right.':', off by '+fmt(off)+'. '+(q.tol?'Answers within ±'+fmt(q.tol)+' count as correct.':'Only the exact answer counts.'))};},
   hint(){const span=(q.max-q.min)/4, u=.2+Math.random()*.6, dec=String(q.step).includes('.')?String(q.step).split('.')[1].length:0;
     let lo=clamp(q.answer-span*u,q.min,q.max-span), hi=lo+span; lo=+lo.toFixed(dec); hi=+hi.toFixed(dec); if(dec===0&&span>=20){lo=Math.floor(lo/10)*10;hi=Math.ceil(hi/10)*10;}
     return 'It’s between '+fmt(lo)+' and '+fmt(hi)+'.';},
   reveal(){r._lock=r.value;r.disabled=true;const m=wrap.querySelector('.tmark');
     m.style.left='calc(17px + (100% - 34px) * '+pct(q.answer)/100+')';m.querySelector('span').textContent='Answer '+fmt(q.answer);
     requestAnimationFrame(()=>m.classList.add('show'));val.style.color=Math.abs(r.value-q.answer)<=q.tol?'var(--good)':'var(--bad)';}};
 },
 text(q,root,ch){
  const inp=h('input','tin');inp.type='text';inp.placeholder=q.placeholder||'Type your answer';inp.autocomplete='off';inp.setAttribute('autocapitalize','off');inp.setAttribute('autocorrect','off');inp.spellcheck=false;inp.setAttribute('enterkeyhint','done');
  inp.addEventListener('input',ch); inp.addEventListener('keydown',e=>{if(e.key==='Enter')inp.blur();});
  root.appendChild(inp); spellAttach(inp,root); root.appendChild(h('p','tnote','Capital letters and accents don’t matter. Small spelling slips are forgiven.'));
  const judge=()=>{const v=norm(inp.value);if(q.accept.some(a=>norm(a)===v))return {ok:true};const sp=spellAccept(inp.value,q.accept);return sp?{ok:true,fix:sp.x}:{ok:false};};
  return {valid:()=>inp.value.trim().length>0,
   grade(){const j=judge();return {correct:j.ok,answerText:q.display,picked:inp.value.trim()||null,spellFix:j.fix?q.display:null};},
   reveal(){inp.readOnly=true;inp.blur();const j=judge();inp.classList.add(j.ok?'ok':'no');},
   hint(){const d=q.display.replace(/\s*\(.*\)/,'');return 'It starts with “'+d[0]+'” and has '+d.replace(/ /g,'').length+' characters.';}};
 }
,
 recall(q,root,ch){let shown=false;
  const box=h('div','rc');box.innerHTML='<div class="rcf"><svg viewBox="0 0 24 24"><path d="M12 3a7 7 0 0 0-4 12.7V18h8v-2.3A7 7 0 0 0 12 3zM9.5 21h5"/></svg><span>'+(q.ask?'Say the question in your head, then reveal.':'Say your answer in your head, then reveal.')+'</span></div>';
  root.appendChild(box);
  return {valid:()=>shown,isRecall:true,
   show(){shown=true;box.innerHTML='<div class="rca"><div class="n">'+(q.ask?'The question was':'Answer')+'</div><div class="k'+(q.k.length>22?' words':'')+'">'+esc(q.k)+'</div><div class="t">'+md(q.t)+'</div></div>';ch();},
   grade(ok){return {correct:!!ok,answerText:q.k,self:true};},reveal(){}};
 }
};
builders.why=builders.mcq; // "why" questions use the multiple-choice layout
