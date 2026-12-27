const path=require('path'),fs=require('fs');const { chromium } = require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:900}});const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
const check=(ok,w)=>{if(!ok)bad.push(w)},go=async h=>{await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(300)};
await p.goto(u+'#home');await p.waitForTimeout(300);
check(await p.locator('.hero .who > svg').count()===0,'helper shown on first open');
await p.screenshot({path:path.join(out,'no-helper.png')});
for(const h of ['code','balloons','games','cafe','arcade','today-done','lesson-0-0']){await go(h)}
await go('code');check((await p.textContent('.grid')).includes('🔵'),'no dot');
await go('home');await p.click('text=Set up your helper');check(await p.locator('.pick [aria-pressed=true]').count()===0,'one preselected');
await p.click('.pick button:has-text("Dog")');await p.fill('#pname','Rex');await p.click('text=Done');await p.waitForTimeout(300);
check((await p.textContent('.hero h2')).includes('Rex')&&await p.locator('.hero .who > svg').count()===1,'helper missing after setup');
await go('helper');await p.click('text=Remove my helper');await go('home');check(await p.locator('.hero .who > svg').count()===0,'not removed');
console.log('problems:',bad,'errors:',errors);await b.close()})();
