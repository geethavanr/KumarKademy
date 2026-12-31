const { chromium } = require('playwright');
(async()=>{const path=require('path'),d=path.join(__dirname,'out')+'/';require('fs').mkdirSync(d,{recursive:true});const b=await chromium.launch(),errs=[];
for(const [name,w,h,dpr] of [['phone',390,844,3],['tablet',820,1180,2],['desktop',1280,900,1]]){
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:dpr});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','site','index.html'));await p.evaluate(()=>{localStorage.clear();localStorage.setItem('kk-setup','1');localStorage.setItem('kk-grade','8');localStorage.setItem('kk-pal',JSON.stringify({kind:'boy',name:'Gee',skin:'#8c5238',hairstyle:'puffs',hair:'#e66aa6',glasses:'square',outfit:'hoodie',shirt:'#3fa34d'}))});
await p.goto('file://'+path.join(__dirname,'..','site','index.html')+'#street');await p.reload();await p.waitForSelector('.street[data-ready]');await p.waitForTimeout(500);
await p.screenshot({path:d+`street-${name}.png`});
const walk=async(key,n)=>{for(let i=0;i<n;i++){await p.keyboard.press(key);await p.waitForTimeout(230)}};
const seen=[];for(const k of ['ArrowLeft','ArrowDown','ArrowRight','ArrowUp']){await walk(k,1);seen.push((await p.evaluate(()=>stState())).face)}
const to=async(key,axis,v)=>{for(let i=0;i<30;i++){if((await p.evaluate(()=>stState()))[axis]===v)return;await walk(key,1)}};
await to('ArrowDown','y',9);await to('ArrowRight','x',13);await p.keyboard.press('ArrowUp');await p.waitForTimeout(300);     // Kai is two tiles up
let s=await p.evaluate(()=>stState());await p.keyboard.press('e');await p.waitForTimeout(500);const talked=await p.evaluate(()=>stState().talking);await p.screenshot({path:d+`street-talk-${name}.png`});
for(let i=0;i<8;i++){await p.click('.st-box').catch(()=>{});await p.waitForTimeout(60);if(!await p.evaluate(()=>stState().talking))break}
await to('ArrowRight','x',17);await p.keyboard.press('ArrowUp');await p.waitForTimeout(300);await p.click('.st-talk');for(let i=0;i<8;i++){if(!await p.evaluate(()=>stState().talking))break;await p.click('.st-talk')}
const end=await p.evaluate(()=>stState());
console.log(name,JSON.stringify({faces:seen.join(),atKai:[s.x,s.y,s.face],talked,met:end.met,goal:await p.textContent('.st-goal'),wide:await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),devicePxPerPixel:await p.evaluate(()=>+(parseFloat(document.querySelector('.st-frame canvas').style.width)*devicePixelRatio/document.querySelector('.st-frame canvas').width).toFixed(3))}));
await p.close()}
console.log('errors',errs);await b.close()})();
