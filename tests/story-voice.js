const { chromium } = require('playwright');
(async()=>{const d=require('path').join(__dirname,'out')+'/';const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));
for(let n=0;n<6;n++){await p.goto('file://'+require('path').join(__dirname,'..','site')+'/index.html#story-'+n);await p.waitForTimeout(200);await p.click('text=Read to me');const seen=new Set();for(let k=0;k<70;k++){const t=await p.evaluate(()=>[...document.querySelectorAll('.story span')].findIndex(x=>x.classList.contains('now')));if(t>=0)seen.add(t);await p.waitForTimeout(170)}
console.log(n,seen.size,await p.locator('.story span').count(),(await p.textContent('.meaning p')).slice(0,30))}
await p.click('.story span.new');await p.waitForTimeout(300);console.log(await p.evaluate(()=>[player.src.length>100,player.paused,player.error]),e);await b.close()})();
