const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:700},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'creator.html'));await p.waitForTimeout(500);await p.screenshot({path:path.join(__dirname,'step1.png'),fullPage:true});
console.log(await p.evaluate(()=>[...document.images].every(i=>i.naturalWidth>0)&&document.documentElement.scrollWidth<=innerWidth),errs);await b.close()})();
