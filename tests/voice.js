// Every sentence the site says has a recording, and the device's robotic voice is never used.
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
(async()=>{const root=path.join(__dirname,'..'),u='file://'+path.join(root,'site','index.html');
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage();const errors=[],bad=[];p.on('pageerror',e=>errors.push(e.message));
await p.addInitScript(()=>{window.robot=0;const s={getVoices:()=>[],cancel(){},speak(){robot++}};Object.defineProperty(window,'speechSynthesis',{value:s});
  addEventListener('DOMContentLoaded',()=>{window.said=[];const real=speak;window.speak=t=>{said.push(...sentences(t));return real(t)}})});
await p.goto(u);
const missing=async()=>p.evaluate(async()=>{const m=[];for(const s of [...new Set(said)])if(!await clip(s))m.push(s);return m});
let count=0;const seen=new Set();
// wander through every screen that talks, tapping at random
for(const h of ['game','balloons','eggs','train','shapes','coins','spell','rhyme','code','problems','watch','quiz-0','quiz-14','lesson-0-0','lesson-14-0','story-0','words','helper','cafe']){
  await p.goto(u+'#'+h);await p.waitForTimeout(300);
  for(let i=0;i<25;i++){const btn=p.locator('#view button:visible');const n=await btn.count();if(!n)break;
    await btn.nth(Math.floor(Math.random()*n)).click({timeout:700,force:true}).catch(()=>{});await p.waitForTimeout(60);
    if(!(await p.evaluate(()=>location.hash)).startsWith('#'+h))await p.goto(u+'#'+h)}
  const m=await missing();m.forEach(x=>bad.push(h+': '+x));(await p.evaluate(()=>said)).forEach(x=>seen.add(x));
}
// one line really plays
await p.goto(u+'#home');await p.mouse.click(5,5);await p.evaluate(()=>{speak('Count them all.')});await p.waitForTimeout(900);
const playing=await p.evaluate(()=>player.src.startsWith('data:audio/mpeg')&&player.currentTime>0);
const robot=await p.evaluate(()=>robot);
const ok=!bad.length&&!errors.length&&playing&&!robot;
console.log(seen.size,'sentences heard, missing:',bad,'playing:',playing,'robot voice calls:',robot,'errors:',errors);await b.close();process.exit(ok?0:1)})();
