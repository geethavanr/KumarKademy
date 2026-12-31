const { chromium } = require('playwright');
(async()=>{const path=require('path'),d=path.join(__dirname,'out')+'/';require('fs').mkdirSync(d,{recursive:true});const b=await chromium.launch(),errs=[];
for(const [name,w,h,dpr,touch] of [['phone',390,844,3,true],['tablet',820,1180,2,true],['desktop',1280,900,1,false]]){
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:dpr,hasTouch:touch,isMobile:touch});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','site','index.html'));await p.evaluate(()=>{localStorage.clear();localStorage.setItem('kk-setup','1');localStorage.setItem('kk-grade','8');localStorage.setItem('kk-pal',JSON.stringify({kind:'boy',name:'Gee',skin:'#8c5238',hairstyle:'puffs',hair:'#e66aa6',glasses:'square',outfit:'hoodie',shirt:'#3fa34d'}))});
await p.goto('file://'+path.join(__dirname,'..','site','index.html')+'#street');await p.reload();await p.waitForSelector('.street[data-ready]');await p.waitForTimeout(600);
await p.screenshot({path:d+`street-${name}.png`});
const st=()=>p.evaluate(()=>stState());
const walk=async key=>{await p.keyboard.press(key);await p.waitForTimeout(280)};
/* walks there by the shortest open path */
const go=async(x,y)=>{for(let i=0;i<60;i++){const s=await st();if(s.x===x&&s.y===y)return;
  const key=await p.evaluate(([ax,ay,x,y])=>{const q=[[ax,ay,null]],seen=new Set([ax+','+ay]);while(q.length){const [cx,cy,first]=q.shift();if(cx===x&&cy===y)return first;for(const [k,dx,dy] of [['ArrowUp',0,-1],['ArrowDown',0,1],['ArrowLeft',-1,0],['ArrowRight',1,0]]){const nx=cx+dx,ny=cy+dy;if(seen.has(nx+','+ny)||stSolid(nx,ny))continue;seen.add(nx+','+ny);q.push([nx,ny,first||k])}}return null},[s.x,s.y,x,y]);
  if(!key)throw new Error('no way to '+[x,y]+' from '+[s.x,s.y]);await walk(key)}};
const seen=[];for(const k of ['ArrowLeft','ArrowDown','ArrowRight','ArrowUp']){await walk(k);seen.push((await st()).face)}
/* in front of each shop */
for(const [shop,col] of [['ramen',3],['mart',9],['arcade',15]]){await go(col,0);await walk('ArrowUp');await p.waitForTimeout(900);await p.locator('.st-frame').screenshot({path:d+`street-${name}-${shop}.png`})}
/* the bike rack stops you */
await go(2,2);await walk('ArrowDown');const blocked=(await st()).y===2;
const finish=async()=>{for(let i=0;i<8;i++){if(!(await st()).talking)return;await p.click('.st-box');await p.waitForTimeout(80)}};
await go(8,3);await walk('ArrowLeft');const s=await st();await p.keyboard.press('e');await p.waitForTimeout(700);const talked=(await st()).talking;await p.screenshot({path:d+`street-talk-${name}.png`});await finish();
await go(9,3);await walk('ArrowRight');if(touch)await p.click('.st-talk');else await p.keyboard.press('e');await finish();
console.log(name,JSON.stringify({faces:seen.join(),atKai:[s.x,s.y,s.face],talked,blocked,met:(await st()).met,goal:await p.textContent('.st-goal'),pad:await p.isVisible('.st-pad'),padClear:await p.evaluate(()=>{scrollTo(0,0);const a=document.querySelector('.st-pad').getBoundingClientRect(),n=document.querySelector('#dock');return !a.height||!n||a.bottom<=n.getBoundingClientRect().top}),wide:await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)}));
await p.close()}
console.log('errors',errs);await b.close()})();
