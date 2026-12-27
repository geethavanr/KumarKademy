const path=require('path'),fs=require('fs');const { chromium } = require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:900}});const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
const check=(ok,w)=>{if(!ok)bad.push(w)},go=async h=>{await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(400)},shot=n=>p.screenshot({path:path.join(out,n+'.png')});
await p.goto(u+'#home');await p.evaluate(()=>localStorage.setItem('kk-done','{"0-0":2}'));await p.reload();
const pickRole=async r=>{await p.evaluate(()=>location.hash='grown');await p.waitForTimeout(300);await p.selectOption('#role',r);await p.waitForTimeout(300)};
const pass=async()=>{const n=(await p.textContent('#view form, #view .card')).match(/What is (\d+) × (\d+)/);await p.fill('#view form input',String(n[1]*n[2]));await p.press('#view form input','Enter');await p.waitForTimeout(900)};
for(const r of ['parent','teacher']){await pickRole(r);await pass();check((await p.textContent('#view h1')).startsWith(r==='parent'?'For parents':'Lessons and answers'),r+' view');if(r==='teacher'){await p.click('summary >> nth=1');await shot(r)}else await shot(r)}
await pickRole('student');check(await p.locator('.hero').count()===1,'student home');
await pickRole('admin');await pass();
check((await p.textContent('#view')).includes('Everything is unlocked'),'not in preview');
await go('cafe');check(await p.locator('.friend .figure').count()===2,'friends');await shot('cafe');
await p.click('.friend');await p.click('text=High five');await p.setViewportSize({width:1280,height:900});await shot('cafe-wide');await p.setViewportSize({width:400,height:900});
check(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,'overflow');
await go('helper');await shot('helpers');for(const k of ['Cat','Dog','Robot','Girl']){await go('home');await go('helper');await p.click(`.pick button:has-text("${k}")`);await shot('dress-'+k)}
await go('preview');await p.click('text=Leave admin');await p.waitForTimeout(900);
const after=await p.evaluate(()=>[localStorage.getItem('kk-done'),localStorage.getItem('kk-pal'),localStorage.getItem('kk-backup')]);
check(after[0]==='{"0-0":2}'&&!after[2]&&!/Biscuit/.test(after[1]||''),'progress not restored: '+after);
console.log('problems:',bad,'errors:',errors);await b.close()})();
