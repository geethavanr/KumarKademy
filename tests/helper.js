const { chromium } = require('playwright');
(async()=>{const d=require('path').join(__dirname,'out')+'/';const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:1000}});const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+require('path').join(__dirname,'..','site')+'/index.html#helper');await p.waitForTimeout(300);await p.click('.pick button:has-text("Dog")');await p.click('.shoptabs >> text=Colours');
for(const [t,l] of [['Colours','White fur'],['Colours','Black ears'],['Shape','Spots'],['Colours','Black marking colour'],['Colours','Blue eyes']]){await p.click(`.shoptabs >> text=${t}`);await p.click(l==='Spots'?'.paints button:text-is("Spots")':`[aria-label="${l}"]`)}
await p.screenshot({path:d+'pt.png',fullPage:true});await p.fill('#pname','Biscuit');await p.click('text=Done');await p.waitForTimeout(300);
console.log(await p.textContent('.hero h2'),await p.evaluate(()=>localStorage.getItem('kk-pal')));
await p.evaluate(()=>{const o={};gradeLessons(1).forEach(id=>o[id]=3);localStorage.setItem('kk-done',JSON.stringify(o))});await p.reload();await p.evaluate(()=>location.hash='cafe');await p.waitForTimeout(300);
console.log(await p.evaluate(()=>{const c=friendCode(),r=readCode(c);return [c,JSON.stringify(r[0])]}));
await p.evaluate(()=>{localStorage.setItem('kk-play','60')});await p.reload();await p.evaluate(()=>location.hash='arcade');await p.waitForTimeout(600);await p.click('.screen');await p.waitForTimeout(700);await p.screenshot({path:d+'pt2.png'});console.log(e);await b.close()})();
