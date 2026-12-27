const path=require('path');const { chromium } = require('playwright');
(async()=>{const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch();const p=await b.newPage();const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
// stand-in voice that records what was asked to be read
await p.addInitScript(()=>{window.said=[];const s={getVoices:()=>[],cancel(){},speak(u){said.push(u.text);setTimeout(()=>u.onend&&u.onend(),100)}};Object.defineProperty(window,'speechSynthesis',{value:s})});
await p.goto(u+'#watch');await p.waitForTimeout(2500);await p.click('text=Taking away');
for(let i=0;i<40;i++){await p.waitForTimeout(300);const t=await p.textContent('.eq');if(t.includes('+'))bad.push('adding showed up in taking away: '+t)}
const eq=await p.textContent('.eq'),m=eq.match(/(\d+) − (\d+) = (\d+)/);if(!m||m[1]-m[2]!=m[3])bad.push('wrong sum '+eq);
const said=await p.evaluate(()=>said);if(!said.some(t=>/take away/i.test(t)))bad.push('no voice');
console.log(eq,said.slice(-3),'problems:',[...new Set(bad)],'errors:',errors);await b.close()})();
