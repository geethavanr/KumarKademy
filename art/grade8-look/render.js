const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),d=__dirname;
(async()=>{const b=await chromium.launch(),p=await b.newPage();
for(const [n,w,h,clear] of [['portrait',420,500,true],['behind',640,960,true]]){await p.setViewportSize({width:w,height:h});await p.setContent('<body style="margin:0">'+fs.readFileSync(path.join(d,n+'.svg'),'utf8'));await p.screenshot({path:path.join(d,n+'.png'),omitBackground:clear})}
await b.close()})();
/* the street needs a real web server so the picture can be loaded as a texture */
(async()=>{const http=require('http'),root=path.join(d,'..','..');const s=http.createServer((q,r)=>{try{const f=path.join(root,q.url);if(f.endsWith('.html'))r.setHeader('content-type','text/html; charset=utf-8');if(f.endsWith('.js'))r.setHeader('content-type','text/javascript');r.end(fs.readFileSync(f))}catch(e){r.statusCode=404;r.end()}}).listen(8791);
const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:640}});p.on('pageerror',e=>console.log(e.message));await p.goto('http://localhost:8791/art/grade8-look/street.html');await p.waitForFunction(()=>window.done,null,{timeout:60000});
await p.screenshot({path:path.join(d,'street.png')});await b.close();s.close()})();
