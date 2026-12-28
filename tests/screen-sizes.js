const { chromium } = require('playwright');
(async()=>{const d=require('path').join(__dirname,'out')+'/';const b=await chromium.launch();
for(const [n,w,h,t] of [['desk',1440,900,false],['tab',820,1180,true],['wide',1180,820,true],['phone',360,740,true]]){
 const p=await b.newPage({viewport:{width:w,height:h},hasTouch:t});const bad=[];p.on('pageerror',x=>bad.push(x.message));
 await p.goto('file://'+require('path').join(__dirname,'..','site')+'/index.html');await p.evaluate(()=>localStorage.setItem('kk-play','300'));
 for(const r of ['home','lesson-0-0','quiz-0','games','game','balloons','eggs','train','shapes','coins','spell','rhyme','watch','read','story-0','words','cafe','memory','report','helper']){
  await p.evaluate(r=>location.hash=r,r);await p.waitForTimeout(350);const over=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(over>1)bad.push(r+' overflows '+over);
  if(['home','lesson-0-0','memory'].includes(r)&&n!=='phone')await p.screenshot({path:`${d}dv-${n}-${r}.png`})}
 console.log(n,bad);await p.close()}
await b.close()})();
