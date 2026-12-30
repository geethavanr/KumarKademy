const path=require('path'),fs=require('fs');const { chromium } = require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:850}});const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
const check=(ok,w)=>{if(!ok)bad.push(w)},wait=()=>p.waitForTimeout(400),h1=()=>p.textContent('#view h1');
await p.goto(u);await p.evaluate(()=>localStorage.setItem('kk-setup','1'));await p.reload();await wait();check((await h1()).includes('Hi'),'start page');check(await p.locator('#dock a').count()===5,'bottom bar');check(await p.locator('#backbtn').isHidden(),'back on start');await p.screenshot({path:path.join(out,'start.png')});
await p.click('.big-tiles >> text=Learn');await wait();await p.click('#grownbtn');await wait();await p.click('#view >> text=About');await wait();check((await h1()).includes('About'),'about');await p.screenshot({path:path.join(out,'about.png')});
await p.click('#backbtn');await p.click('#backbtn');await wait();check(await p.locator('.hero').count()===1,'back to lessons');await p.screenshot({path:path.join(out,'home.png')});
await p.goBack();await wait();check((await h1()).includes('Hi'),'browser back');
await p.goto(u+'#shop');await wait();check((await h1()).includes('restaurant'),'shop address');await p.screenshot({path:path.join(out,'shop-icons.png')});
// no listed emoji is left on screen
for(const h of ['start','home','games','shop','helper','code','problems','facts','read','words','report','watch','login','lesson-0-0','memory','parent']){await p.evaluate(h=>location.hash=h,h);await wait();const left=await p.evaluate(()=>{const c=document.body.cloneNode(true);c.querySelectorAll('script,style,option').forEach(x=>x.remove());return c.textContent.match(emojiRe)});check(!left,h+' still has '+left);
 check(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,h+' overflows')}
console.log('problems:',bad,'errors:',errors);await b.close()})();
