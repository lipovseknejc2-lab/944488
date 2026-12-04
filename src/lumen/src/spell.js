/* ================= TYPING ENGINE: "Did you mean…?" (v0.7) =================
   How real systems do it, and what Lumen borrows:
   • Damerau (1964): over 80% of misspellings are ONE insertion, deletion,
     substitution or swap of neighbours → weighted Damerau–Levenshtein distance.
   • Noisy channel (Norvig; Jurafsky & Martin): candidate = known word that
     maximises P(word)·P(typo|word) → we only ever suggest words from the
     library's own lexicon (names, places, works, terms), ranked by error cost.
   • Touch keyboards (Apple, Gboard) model WHERE fingers land: a slip onto a
     neighbouring key is cheap → QWERTY-neighbour substitutions cost less.
   • Jaro–Winkler (Jaro 1989, Winkler 1990, US Census): names are usually right
     at the start → common prefixes count extra.
   • Sound-alike keys (Soundex, Metaphone, Double Metaphone – Philips 1990/2000):
     “Picaso”, “Pikasso”, “pizza so” share a consonant skeleton.
   • RHYTHM: the vowel sequence and syllable count (pi-ca-sso ≈ pi-zza-so,
     i-a-o, 3 beats). Different letters, same rhythm → still recognised.
   A suggestion appears when a word is finished (space, punctuation, pause or
   Done). It never decides for you: you tap it or keep your own spelling.     */
const KROWS=['qwertyuiop','asdfghjkl','zxcvbnm'],KPOS={};KROWS.forEach((r,i)=>[...r].forEach((c,j)=>KPOS[c]=[i,j+i*.5]));
function keyNear(a,b){const p=KPOS[a],q=KPOS[b];return !!(p&&q&&Math.abs(p[0]-q[0])<=1&&Math.abs(p[1]-q[1])<=1.01);}
const SOUND=[['c','k'],['c','s'],['s','z'],['k','q'],['f','v'],['i','y'],['j','g'],['x','s'],['w','v'],['b','p'],['d','t']];
const SOUNDP=new Set(SOUND.flatMap(([a,b])=>[a+b,b+a]));const VOW=new Set('aeiouy');
function subCost(a,b){if(a===b)return 0;if(VOW.has(a)&&VOW.has(b))return .55;if(SOUNDP.has(a+b))return .45;if(keyNear(a,b))return .6;return 1;}
/* weighted optimal-string-alignment (restricted Damerau–Levenshtein) */
function wdl(a,b){const n=a.length,m=b.length;if(!n)return m;if(!m)return n;let d=[];for(let i=0;i<=n;i++){d[i]=[i];}for(let j=1;j<=m;j++)d[0][j]=j;
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){const ai=a[i-1],bj=b[j-1];
    const del=d[i-1][j]+(i>1&&a[i-2]===ai?.4:1),ins=d[i][j-1]+(j>1&&b[j-2]===bj?.4:1);let v=Math.min(del,ins,d[i-1][j-1]+subCost(ai,bj));
    if(i>1&&j>1&&ai===b[j-2]&&a[i-2]===bj)v=Math.min(v,d[i-2][j-2]+.6);d[i][j]=v;}
  return d[n][m];}
function jaroW(a,b){if(a===b)return 1;const la=a.length,lb=b.length;if(!la||!lb)return 0;const w=Math.max(0,Math.floor(Math.max(la,lb)/2)-1),ma=new Array(la).fill(false),mb=new Array(lb).fill(false);let m=0;
  for(let i=0;i<la;i++){for(let j=Math.max(0,i-w);j<Math.min(lb,i+w+1);j++){if(!mb[j]&&a[i]===b[j]){ma[i]=mb[j]=true;m++;break;}}}if(!m)return 0;
  let t=0,k=0;for(let i=0;i<la;i++)if(ma[i]){while(!mb[k])k++;if(a[i]!==b[k])t++;k++;}const J=(m/la+m/lb+(m-t/2)/m)/3;let l=0;while(l<4&&a[l]&&a[l]===b[l])l++;return J+l*.1*(1-J);}
function lev(a,b){const n=a.length,m=b.length;let p=[...Array(m+1).keys()];for(let i=1;i<=n;i++){const c=[i];for(let j=1;j<=m;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[m];}
/* rhythm: vowel nuclei in order (y counts as a vowel between consonants) */
function vowelSeq(s){const g=s.replace(/[^a-z]/g,'').match(/[aeiou]+|(?<=[^aeiou])y(?=[^aeiou]|$)/g)||[];return g.map(v=>v[0]==='y'?'i':v[0]).join('');}
/* consonant skeleton – a small Metaphone-style key */
function phonKey(s){s=s.replace(/[^a-z]/g,'');if(!s)return '';const f=s[0];
  s=s.replace(/^kn|^gn|^pn|^wr|^ps/,m=>m[1]).replace(/ph/g,'f').replace(/ck/g,'k').replace(/sch/g,'sk').replace(/tch/g,'ch').replace(/[cs]h/g,'x').replace(/th/g,'0').replace(/dg(?=[eiy])/g,'j')
   .replace(/c(?=[eiy])/g,'s').replace(/[cq]/g,'k').replace(/x/g,m=>m).replace(/z/g,'s').replace(/gh(?![aeiou])/g,'').replace(/(?<=[aeiou])[wh](?![aeiou])/g,'').replace(/v/g,'f').replace(/(.)\1+/g,'$1');
  const body=s.slice(1).replace(/[aeiouy]/g,'');return ((VOW.has(f)?'a':s[0])+body).replace(/(.)\1+/g,'$1');}
const SKIPW=new Set(('a an the and or of in on at to is was were be by for with from as it its this that who what which when where why how did does do has have had he she they his her their i you we my your our not no yes '+
 'first last most more less than then there here one two three four five six seven eight nine ten hundred thousand million year years century old new big small great large long short high low day days').split(' '));
let LEX=null;
function lexBuild(){if(LEX)return LEX;const seen=new Map();const add=(w,src)=>{if(!w)return;w=String(w).replace(/\*\*/g,'').replace(/\s*\(.*?\)\s*/g,' ').replace(/['’]s\b/g,'').trim();if(w.length<3||w.length>36||/^[\d\s.,:%≈~+−-]+$/.test(w))return;
   const n=norm(w);if(n.length<3||SKIPW.has(n))return;const k=n.replace(/ /g,'');if(seen.has(k)){const o=seen.get(k);if(o.w===o.w.toLowerCase()&&w!==w.toLowerCase())o.w=w;return;}seen.set(k,{w,n,k,v:vowelSeq(k),p:phonKey(k),src});
   if(n.includes(' '))n.split(' ').forEach(p=>{if(p.length>=5&&!SKIPW.has(p)&&/^[A-ZÀ-Ž]/.test(w.split(/\s+/)[n.split(' ').indexOf(p)]||''))add(w.split(/\s+/)[n.split(' ').indexOf(p)],src);});};
  THEMES.forEach(T=>{add(T.title,'t');T.facts.forEach(f=>{add(f.k,'k');(String(f.t).match(/\*\*([^*]{3,36})\*\*/g)||[]).forEach(b=>{if(/^\*\*[A-ZÀ-Ž]/.test(b))add(b,'b');});});
   T.qs.forEach(q=>{if(q.accept)q.accept.forEach(a=>add(a,'a'));if(q.display)add(q.display,'a');if(q.options&&q.type!=='tf')q.options.forEach(o=>{if(String(o).length<=30)add(o,'o');});});});
  try{PRON.forEach(p=>p.m.split('|').forEach(m=>add(m,'p')));}catch(e){}
  LEX=[...seen.values()];
  /* ordinary words: everything written in the app (questions, explanations, options) plus a core list.
     A correctly spelled ordinary word is never “corrected” into a name (painter ≠ Pointed). */
  const add2=s=>norm(String(s||'').replace(/\*\*/g,'')).split(' ').forEach(w=>{if(w.length>1)KNOWN.add(w);});
  THEMES.forEach(T=>{add2(T.title);add2(T.lead);T.facts.forEach(f=>{add2(f.ask);add2(f.t);if(f.why){add2(f.why.q);add2(f.why.a);}});T.qs.forEach(q=>{add2(q.prompt);(q.options||[]).forEach(add2);});});
  const names=new Set(LEX.map(c=>c.k));[...KNOWN].forEach(w=>{if(names.has(w)&&/^[A-Z]/.test((LEX.find(c=>c.k===w)||{}).w||''))KNOWN.delete(w);});
  CORE.forEach(w=>KNOWN.add(w));
  return LEX;}
const KNOWN=new Set();
const CORE=('about above across act add after again against age ago agree air all almost alone along already also always am among amount and animal another answer any anyone anything appear area arm army around arrive art as ask at away baby back bad bag ball bank base be bear beat beautiful became because become bed been before began begin behind believe below best better between big bird bit black blood blue board boat body bone book born both bottom box boy bring brother brown build built burn business but buy by call came can capital car care carry case cat catch caught cause center century certain chair chance change character child children choose church circle city class clean clear climb close cloud coast cold colour color come common company complete contain continue control cook cool copy corn corner correct cost could count country course cover cow create cross crowd cry current cut dance dark day dead deal death decide deep describe desert design develop did die different difficult dinner direction discover distance do doctor does dog done door down draw dream dress drink drive drop dry during each ear early earth east easy eat edge effect egg eight either else end enemy energy enough enter equal even evening event ever every example except eye face fact fall family famous far farm fast father fear feel feet few field fight figure fill final find fine finger finish fire first fish five floor flow flower fly follow food foot for force forest form found four free fresh friend from front fruit full game garden gave general get girl give glass go god gold gone good got government great green ground group grow guess gun had hair half hand happen happy hard has hat have he head hear heard heart heat heavy held help her here high hill him his history hit hold hole home hope horse hot hour house how huge human hundred hunt idea if important in inch include inside instead interest into iron is island it its job join just keep kept key kill kind king knew know land language large last late laugh law lay lead learn least leave left leg less let letter level lie life light like line list listen little live long look lost lot loud love low machine made main make man many map mark market master matter may me mean meet member men middle might mile milk million mind minute miss modern moment money month moon more morning most mother mountain mouth move much music must my name nation natural near need never new news next night nine no noise none north nose not note nothing notice now number object ocean of off offer office often oil old on once one only open or order other our out over own page paint painter painting paper part party pass past path pay people perhaps period person picture piece place plain plan plane planet plant play please poem point poor popular power present president pretty print problem produce product pull push put queen question quick quiet quite race rain raise ran rather reach read ready real reason receive record red region remember rest result return rich ride right ring rise river road rock room round row rule run safe said sail same sand save saw say school science sea season seat second see seed seem seen sell send sense sent sentence serve set seven several shall shape share sharp she ship shoe shop short should shoulder show side sign silver simple since sing single sister sit six size skin sky sleep slow small smell smile snow so soft soil soldier some son song soon sound south space speak special speed spell spend spot spread spring square stand star start state station stay step stick still stone stood stop store story straight strange street strong student study subject such sudden suffix sugar suggest summer sun supply support sure surface surprise swim symbol system table take talk tall teach team tell temperature ten term test than thank that the their them then there these they thick thin thing think third this those though thought thousand three through throw tie time tiny to today together told tone too took tool top total touch toward town track trade train travel tree triangle trip trouble true try tube turn twenty two type under unit until up us use usual valley value very village visit voice vowel wait walk wall want war warm was wash watch water wave way we wear weather week weight well went were west what wheel when where which while white who whole whose why wide wife wild will win wind window wing winter wire wish with without woman women wonder wood word work world would write written wrong wrote yard year yellow yes yet you young your '+
 'famous largest biggest smallest longest tallest highest deepest oldest fastest painted invented discovered composed founded ruled born died fought novel novels symphony empire ancient walls telephone gravity renaissance prince famous during flows through believe').split(' ');
function spellScore(a,c){const b=c.k;if(a===b)return 1;const L=Math.max(a.length,b.length);const d=wdl(a,b),e=Math.max(0,1-d/L),j=jaroW(a,b);
  const va=vowelSeq(a),vb=c.v,r=va===vb?1:Math.max(0,1-.6*lev(va,vb)/Math.max(1,va.length,vb.length)),pa=phonKey(a),p=jaroW(pa,c.p),f=(a[0]===b[0]||phonKey(a[0])===phonKey(b[0]))?1:0;
  return {s:.3*e+.25*j+.2*r+.15*p+.1*f,d,e,j,r,p};}
/* best lexicon entry for one typed chunk (letters only) */
function spellBest(chunk,lex){const a=norm(chunk).replace(/ /g,'');if(a.length<3)return null;lex=lex||lexBuild();let best=null,b2=null;
  for(const c of lex){if(c.k===a)return {exact:c};const ratio=c.k.length/a.length;if(ratio<.6||ratio>1.7)continue;if(jaroW(a,c.k)<.68&&jaroW(phonKey(a),c.p)<.8)continue;const S=spellScore(a,c);
    if(!best||S.s>best.S.s){b2=best;best={c,S};}else if(!b2||S.s>b2.S.s)b2={c,S};}
  if(!best)return null;const {S}=best;
  const ok=S.s>=.78&&(S.r>=.66||S.e>=.7)&&S.d<=Math.max(1.2,a.length*.45);
  return ok?{c:best.c,S,alt:b2&&b2.S.s>=S.s-.03&&b2.S.s>=.78?b2.c:null}:null;}
/* look at the last 1–3 finished words, so “pizza so” can become “Picasso” */
function spellSuggest(text,lex){const m=[...text.matchAll(/[\p{L}\p{M}'’-]+/gu)];if(!m.length)return null;let best=null;
  if(!LEX)lexBuild();
  for(let k=Math.min(3,m.length);k>=1;k--){const win=m.slice(m.length-k),chunk=win.map(x=>x[0]).join(' ');if(win.every(x=>SKIPW.has(norm(x[0]))||KNOWN.has(norm(x[0]))))continue;
    const r=spellBest(chunk,lex);if(r&&r.exact){if(k>=1)return null;continue;}
    if(r&&(!best||r.S.s>best.r.S.s+.02))best={r,start:win[0].index,end:win[win.length-1].index+win[win.length-1][0].length,typed:chunk};}
  if(!best)return null;if(norm(best.typed).replace(/ /g,'')===best.r.c.k)return null;return best;}
/* forgiving grading: right answer, wrong spelling – counted, with the spelling shown */
function spellAccept(typed,accept){const a=norm(typed).replace(/ /g,'');if(!a)return null;const lex=lexBuild();
  const other=lex.find(c=>c.k===a&&!accept.some(x=>norm(x).replace(/ /g,'')===a));if(other)return null; // a different real name is not a typo
  let best=null;accept.forEach(x=>{const k=norm(x).replace(/ /g,''),c={k,v:vowelSeq(k),p:phonKey(k)},S=spellScore(a,c),L=k.length,tol=L<=4?.6:L<=7?1.1:L<=12?2.1:3;
    if((S.d<=tol||(S.s>=.86&&S.r===1&&S.d<=tol+1))&&(!best||S.d<best.d))best={x,d:S.d};});return best;}
/* the suggestion chip under an input */
function spellAttach(inp,host,opt){opt=opt||{};const box=h('div','sugg');box.setAttribute('aria-live','polite');host.appendChild(box);let t=0,dismissed=new Set(),cur=null;
  const hide=()=>{box.classList.remove('on');cur=null;};
  const check=()=>{if(inp.readOnly)return hide();const v=inp.value,s=spellSuggest(v,opt.lex&&opt.lex());if(!s||dismissed.has(norm(s.typed))){hide();return;}cur=s;
    const alt=s.r.alt?'<button class="sgo alt" data-w="'+esc(s.r.alt.w)+'">'+esc(s.r.alt.w)+'</button>':'';
    box.innerHTML='<span class="sgq">Did you mean</span><button class="sgo" data-w="'+esc(s.r.c.w)+'">'+esc(s.r.c.w)+'</button>'+alt+'<button class="sgk">Keep “'+esc(s.typed)+'”</button>';box.classList.add('on');
    box.querySelectorAll('.sgo').forEach(b=>b.onclick=e=>{e.preventDefault();const w=b.dataset.w,v2=inp.value;inp.value=v2.slice(0,cur.start)+w+v2.slice(cur.end);inp.dispatchEvent(new Event('input'));hide();
      if(opt.onUse)opt.onUse(w);try{if(navigator.vibrate)navigator.vibrate(8);}catch(_){} });
    box.querySelector('.sgk').onclick=e=>{e.preventDefault();dismissed.add(norm(cur.typed));hide();};};
  inp.addEventListener('input',e=>{clearTimeout(t);const v=inp.value;if(/[\s,.;:!?]$/.test(v))check();else{hide();t=setTimeout(check,700);}});
  inp.addEventListener('blur',()=>{clearTimeout(t);setTimeout(check,30);});
  return {check,hide,box};}
