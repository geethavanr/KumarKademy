const { chromium } = require('playwright');
(async()=>{const d=require('path').join(__dirname,'out')+'/';const b=await chromium.launch();const p=await b.newPage({reducedMotion:'reduce',viewport:{width:400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));
const w=()=>p.waitForTimeout(500);await p.goto('file://'+require('path').join(__dirname,'..','site')+'/index.html#home');await w();await p.screenshot({path:d+'td0.png'});
await p.click('.adventure');await w();console.log(await p.evaluate(()=>location.hash),await p.textContent('.advbar span'));
await p.click('.advbar button');await w();console.log(await p.evaluate(()=>location.hash),await p.textContent('.advbar span'));await p.screenshot({path:d+'td1.png'});
await p.click('.advbar button');await w();
for(let k=0;k<40;k++){const h=await p.evaluate(()=>location.hash);if(h==='#today-done')break;
 const btns=p.locator('#view section.card button:not([disabled])');const n=await btns.count();for(let j=0;j<n;j++){try{await btns.nth(j).click({timeout:700})}catch(x){}}await p.waitForTimeout(900)}
console.log(await p.evaluate(()=>location.hash),await p.textContent('h1'));await p.click('text=Back home');await w();console.log(await p.textContent('.adventure b'),e);await b.close()})();
