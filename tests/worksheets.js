const path=require('path'),fs=require('fs');const { chromium } = require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:900}});const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
await p.goto(u+'#worksheets');await p.waitForTimeout(400);
for(const v of await p.locator('.skill option').evaluateAll(o=>o.map(x=>x.value))){await p.selectOption('.skill',v);if(await p.locator('.sheet').first().locator('li').count()<3)bad.push('few questions '+v)}
await p.selectOption('.skill','x-2-0');await p.emulateMedia({media:'print'});await p.pdf({path:path.join(out,'worksheet.pdf'),format:'Letter'});
if(await p.locator('header').isVisible())bad.push('header prints');console.log('problems:',bad.slice(0,8),'errors:',errors);await b.close()})();
