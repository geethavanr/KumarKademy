// Play shows only games for the child's grade, there is no arcade, and Memory match can be won.
const path=require('path');const {chromium,devices}=require('playwright');
(async()=>{const u='file://'+path.join(__dirname,'..','site','index.html');const b=await chromium.launch();const p=await (await b.newContext({...devices['iPhone 13']})).newPage();const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
await p.goto(u);
for(const g of [1,2]){await p.evaluate(g=>{localStorage.setItem('kk-grade',g);location.hash='games'},g);await p.reload();await p.waitForTimeout(400);
  const more=p.locator('button.decorate');if(await more.count())await more.click();
  const links=await p.evaluate(()=>[...document.querySelectorAll('#view a[href^="#"], main a[href^="#"]')].map(a=>a.getAttribute('href').slice(1)));
  console.log('grade',g,links.join(' '));
  if(links.includes('arcade')||links.includes('battle'))bad.push('grade '+g+' still links arcade or battle');
  if(g===2&&links.some(h=>['balloons','eggs','train','shapes','rhyme'].includes(h)))bad.push('grade 2 shows little kid games');}
  await p.evaluate(()=>{localStorage.setItem('kk-grade',1);location.hash='games'});await p.reload();await p.waitForTimeout(400);
for(const h of ['read','words','spell','rhyme','problems','facts','watch','sound']){if(await p.locator(`#view a[href="#${h}"]`).count())bad.push('Play still has '+h)}
for(const [subject,want] of [['math','facts'],['english','read'],['phonics','sound'],['science','living'],['social','helper-job'],['french','bonjour']]){await p.evaluate(s=>{localStorage.setItem('kk-subject',s);location.hash='home';render()},subject);await p.waitForTimeout(250);if(!await p.locator(`#view a[href="#${want}"]`).count())bad.push('Learn '+subject+' lacks '+want)}
// a lesson ends after five questions with a score and a way on
await p.evaluate(()=>{localStorage.setItem('kk-subject','math');location.hash='lesson-0-0'});await p.waitForTimeout(400);
for(let n=0;n<5;n++){await p.evaluate(()=>{const t=document.querySelector('#view h3');});await p.evaluate(()=>{for(const b of document.querySelectorAll('#view .card .row button')){if(document.querySelector('#view .go-next'))break;b.click()}document.querySelector('#view button.go-next').click()});await p.waitForTimeout(200)}
const end=await p.innerText('#view');if(!/of 5 right/.test(end)||!/Next lesson/.test(end)||!/Home/.test(end)||/Question \d of/.test(end))bad.push('lesson end screen');
await p.evaluate(()=>{localStorage.setItem('kk-grade',2)});
await p.evaluate(()=>location.hash='balloons');await p.waitForTimeout(300);if(await p.locator('.balloon').count())bad.push('grade 2 can open balloons by address');
await p.evaluate(()=>location.hash='memory');await p.waitForTimeout(400);
for(const v of await p.evaluate(()=>[...new Set([...document.querySelectorAll('.memory button')].map(x=>x.dataset.v))])){const c=p.locator(`.memory button[data-v="${v}"]`);await c.nth(0).click();await c.nth(1).click();await p.waitForTimeout(100)}
await p.waitForTimeout(1500);if(!/You win/.test(await p.innerText('body')))bad.push('memory did not win');
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
