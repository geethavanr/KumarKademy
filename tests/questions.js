// Every lesson question has one right answer among different choices, and nothing crashes.
const path=require('path');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','site','index.html')+'#home');
const bad=await p.evaluate(()=>{const out=[];units.forEach((u,n)=>u[1].forEach(l=>{for(let i=0;i<1200;i++){const q=l[6]([undefined,0,1,2][i%4]),t=q.c.map(String);
  if(!t.includes(String(q.a))||new Set(t).size!==t.length||t.length<2||t.some(x=>/undefined|NaN/.test(x)||x.startsWith('-'))||/undefined|NaN/.test(q.q)){out.push(n+' '+l[0]+': '+q.q+' '+q.a+' | '+t);break}hint(q)}}));
  Object.values(KINDS_).forEach(k=>{for(let i=0;i<3000;i++){const q=k.make([undefined,0,1,2][i%4]);if(!(q.a>=0)){out.push(k.name+': '+q.text);break}}});return out});
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
