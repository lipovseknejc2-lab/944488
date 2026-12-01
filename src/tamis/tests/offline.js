/* served over http, then with the network off */
const http=require('http'),fs=require('fs'),path=require('path');const {pw}=require('./lib');
const root=path.resolve(__dirname,'../../../tamis'),T={'.html':'text/html','.js':'text/javascript','.png':'image/png','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const full=path.join(root,path.normalize(f).replace(/^\/tamis/,''));fs.readFile(full,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(full)]||'text/plain'});r.end(d)})});
srv.listen(0,async()=>{const url=`http://localhost:${srv.address().port}/tamis/`;const b=await pw.chromium.launch(),c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage();const errs=[],ext=[];p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>{if(!r.url().startsWith(url.replace('/tamis/',''))&&!r.url().startsWith('data:'))ext.push(r.url())});
 await p.goto(url);const reg=await p.evaluate(async()=>{await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;return true});await p.waitForTimeout(800);
 await c.setOffline(true);await p.reload();await p.waitForTimeout(1000);const title=await p.title(),has=await p.evaluate(()=>typeof boot==='function'&&!!document.querySelector('#onb,#splash'));
 const man=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest')));const icons=man.icons.every(i=>fs.existsSync(path.join(root,i.src)));
 const ok=reg&&title==='Tamis'&&has&&icons&&!errs.length&&!ext.length;console.log(ok?'offline: passed':'offline: FAILED '+JSON.stringify({title,has,icons,errs,ext}));await b.close();srv.close();process.exit(ok?0:1)});
