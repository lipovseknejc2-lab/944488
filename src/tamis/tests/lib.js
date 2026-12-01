const path=require('path');
let pw;try{pw=require('playwright')}catch(e){pw=require('/home/claude/.npm-global/lib/node_modules/playwright')}
const URL_='file://'+path.resolve(__dirname,'../../../tamis/index.html');
async function open({dark=false,w=390,h=844,seed=true,url=URL_}={}){const browser=await pw.chromium.launch();const ctx=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:w<900,colorScheme:dark?'dark':'light',acceptDownloads:true});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n')[1]));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
 await p.goto(url);if(seed){await p.evaluate(SEED);await p.waitForTimeout(150);const s=await p.$('#splash');if(s)await p.evaluate(()=>document.querySelector('#splash')?.remove())}
 return{browser,ctx,p,errs}}
const SEED=`(()=>{document.querySelector('#splash')?.remove();document.querySelector('#onb')?.remove();S=DEF();S.me={name:'Nejc',handle:'nejc',level:'Home cook',fig:{h:1,c:2},bio:'Learning slowly.',created:Date.now()};S.t0=Date.now();seedChats();
 S.trackers=[{id:'tr1',tpl:'starter_scratch',name:'Bubbles',created:Date.now()-4*864e5,stage:6,next:Date.now()+36e5,log:[{at:Date.now()-2*864e5,t:'Day 4',rise:40,stage:4},{at:Date.now()-864e5,t:'Day 4 evening',rise:95,stage:5}],done:false,paused:false},
 {id:'tr2',tpl:'lacto',name:'Red kraut',created:Date.now()-3*864e5,stage:2,next:Date.now()-1000,log:[{at:Date.now()-864e5,t:'pH 4.9',ph:4.9}],done:false,paused:false,lacto:{g:1200,p:2.2}}];
 S.mine=[{id:'umine',title:'Garden soup',topic:'green',level:1,active:20,total:'40 min',serves:2,unit:'servings',desc:'Green and quick.',ing:[[300,'g','peas'],[500,'ml','stock']],steps:[{t:'Simmer [1] with [0].',s:'simmer',m:600},{t:'Blend and season.',s:'season'}],tech:[],src:[],w:[],veg:true,safe:'',by:'Nejc'}];
 S.shop=[{id:'s1',t:'500 g flour',from:'Focaccia',done:false},{id:'s2',t:'Salt',done:true}];S.posts=[{id:'post1',by:'me',at:Date.now()-1000,text:'First loaf out of the oven.',w:[{k:'recipe',id:'sourdough'},{k:'poll',q:'More?',opts:['Yes','Later']},{k:'check',t:'List',items:['a','b']},{k:'timer',n:'Rest',s:60},{k:'baker',f:500,h:72},{k:'starter',n:'Bubbles',day:5,stage:'Feed',rise:90}]}];
 S.cooked=[{r:'dal',at:Date.now()-3600e3,note:'Lovely'}];S.patches={first:Date.now()};S.timers=[{id:'t1',name:'Proof',total:900,end:Date.now()+9e5,done:false,left:0}];
 _dirty=true;saveNow();applyTheme();navBuild();stack=[];go('today',null,{tab:true})})()`;
module.exports={open,SEED,URL_,pw};
