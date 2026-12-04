/* ================= “HERE IS THE ANSWER — FIND THE QUESTION” (v0.7) =================
   Rebuilt from a bare self-rated card into a real format:
   • the ANSWER is shown big, on its own card, so the format is obvious at a glance;
   • you type the question in your own words – key words are enough;
   • a keyword engine compares the IDEAS, not the wording: stop-words are dropped,
     words are stemmed (painted → paint), synonyms count (biggest = largest,
     wrote = author), and spelling is forgiving (the same typing engine);
   • dots fill as you hit key ideas, without saying which words they are;
   • “Choose instead” offers three questions if you are stuck (counts as a hint);
   • the verdict comes at once, then the real question with the key ideas you
     found marked, and a short background read (Butler & Roediger 2008: feedback
     right after a test stops errors from sticking).
   Only generated where the answer is distinctive (a name, a place, a work): no
   numbers, no yes/no, and only when the question has at least two key ideas.   */
/* text helpers (QSTOP, QSYN, qkeys, qscore, jeoOK) live in app_a.js: they run while the library is generated */
function jeoDistractors(q){const T=TH[q.th],own=norm(q.qtext),pool=[];
  T.facts.forEach((f,i)=>{if(i!==q.f&&norm(f.ask)!==own)pool.push({a:f.ask,w:3});});
  THEMES.forEach(T2=>{if(T2.id===T.id)return;const w=T2.sub===T.sub?2:1;T2.facts.forEach(f=>pool.push({a:f.ask,w}));});
  const out=[];for(let tries=0;out.length<2&&tries<400;tries++){const tot=pool.reduce((s,x)=>s+x.w,0);let r=Math.random()*tot,x=pool[0];for(const p of pool){r-=p.w;if(r<=0){x=p;break;}}
    if(!out.includes(x.a)&&norm(x.a)!==own)out.push(x.a);}
  return out;}
builders.jeo=function(q,root,ch){const keys=qkeys(q.qtext,q.k);let mode='type',pick=null,opts=null;
  const card=h('div','jeo');card.innerHTML='<div class="jl">Answer</div><div class="ja'+(q.k.length>22?' long':'')+'">'+esc(q.k)+'</div><div class="jq">Find the question <span class="jarr">→</span></div>';root.appendChild(card);
  const wrap=h('div','jin');const inp=h('textarea','tin jt');inp.rows=2;inp.placeholder='Type the question: key words are enough';inp.autocomplete='off';inp.setAttribute('autocapitalize','sentences');inp.setAttribute('autocorrect','off');inp.spellcheck=false;inp.setAttribute('enterkeyhint','done');
  wrap.appendChild(inp);const dots=h('div','kdots');dots.innerHTML='<span class="kl">Key ideas</span>'+keys.map(()=>'<i></i>').join('')+'<span class="kn"></span>';wrap.appendChild(dots);root.appendChild(wrap);
  spellAttach(inp,wrap);
  const alt=h('button','chooseb','Stuck? Choose the question instead');root.appendChild(alt);const ob=h('div','opts jopts');root.appendChild(ob);
  const upd=()=>{const s=qscore(inp.value,keys);dots.querySelectorAll('i').forEach((d,i)=>d.classList.toggle('f',i<s.m));dots.querySelector('.kn').textContent=s.ok?'enough to check':s.m?s.m+' of '+keys.length:'';dots.classList.toggle('ready',s.ok);ch();};
  inp.addEventListener('input',upd);inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();inp.blur();}});
  alt.onclick=()=>{if(inp.readOnly)return;mode='choose';try{S.hinted=true;}catch(_){}alt.remove();wrap.classList.add('dim');inp.readOnly=true;
    opts=[q.qtext].concat(jeoDistractors(q)).sort(()=>Math.random()-.5);
    opts.forEach((o,i)=>{const b=h('button','opt','<span class="ol">'+'ABC'[i]+'</span><span>'+esc(o)+'</span>');b.onclick=()=>{if(locked)return;pick=i;ob.querySelectorAll('.opt').forEach((x,j)=>x.classList.toggle('sel',j===i));ch();};ob.appendChild(b);});ch();};
  return {valid:()=>mode==='choose'?pick!=null:inp.value.trim().length>2,
   grade(){if(mode==='choose'){const ok=opts[pick]===q.qtext;return {correct:ok,answerText:q.qtext,picked:opts[pick],chose:true};}
     const s=qscore(inp.value,keys);q._hit=s.hit;return {correct:s.ok,answerText:q.qtext,picked:inp.value.trim(),typedQ:true,keyHit:s.m+' of '+s.n};},
   reveal(){inp.readOnly=true;inp.blur();
     if(mode==='choose'){ob.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(opts[j]===q.qtext)b.classList.add('right');else if(j===pick)b.classList.add('wrong');});return;}
     const s=qscore(inp.value,keys);inp.classList.add(s.ok?'ok':'no');
     // show the real question with each key idea marked: found (green) / missed (amber)
     let html=esc(q.qtext);keys.forEach((k,i)=>{const re=new RegExp('(^|[^\\p{L}])('+k.w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\p{L}*)','iu');
       const plainAsk=norm(q.qtext);if(!plainAsk.includes(k.w))return;html=html.replace(re,(m,a,b)=>a+'<mark class="'+(s.hit[i]?'kh':'km')+'">'+b+'</mark>');});
     const rv=h('div','jrev','<div class="jl">The question</div><p>'+html+'</p><div class="jkey"><span><i class="kh"></i>you found</span><span><i class="km"></i>missed</span></div>');root.appendChild(rv);},
   hint(){const k=keys[0];return k?'One key idea starts with “'+k.w.slice(0,2)+'…”.':'';}};
};
