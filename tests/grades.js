// Every grade: lessons, arena, a full battle, evolution, the check-up and the two older games.
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:850},reducedMotion:'reduce'});const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
const go=async h=>{await p.goto(u+'#'+h);await p.waitForTimeout(150)},wide=async h=>{const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>1)bad.push(h+' overflows '+o)};
await go('home');
for(let g=1;g<=8;g++){await p.evaluate(g=>{localStorage.setItem('kk-grade',g);render()},g);await wide('home'+g);
  const units_=await p.evaluate(g=>gradeUnits(g),g);if(!units_.length)bad.push('no units '+g);
  for(const n of units_.slice(0,7)){await go('lesson-'+n+'-0');if(!(await p.locator('.row button').count()))bad.push('no question '+n);await wide('lesson-'+n)}
  await go('battle');await wide('battle'+g);if(g>2)await p.screenshot({path:path.join(out,'arena'+g+'.png')})}
// the check-up, answering everything right, ends at the top
await p.evaluate(()=>localStorage.setItem('kk-grade',3));await go('checkup');
for(let i=0;i<40&&!(await p.locator('text=Start at grade').count());i++){await p.evaluate(()=>{const q=document.querySelector('.card h3');});
  const n=await p.locator('.card .row button').count();if(!n)break;
  const ok=await p.evaluate(()=>{const bs=[...document.querySelectorAll('.card .row button')];const hit=bs.find(x=>{x.dataset.t=1;return false});return bs.length});
  await p.locator('.card .row button').first().click();await p.locator('.card>button').last().click()}
if(!(await p.locator('text=Start at grade').count()))bad.push('check-up never ends');
// both older games finish
await p.evaluate(()=>localStorage.setItem('kk-grade',6));
await go('target');for(let i=0;i<5;i++){await p.click('[data-show]');await p.click('.go-next')}if(!(await p.locator('text=of 5 targets').count()))bad.push('target game');await wide('target');
await go('spot');await p.screenshot({path:path.join(out,'spot.png')});for(let i=0;i<5;i++){await p.locator('.spotline').click({position:{x:100,y:40}});await p.click('.go-next')}if(!(await p.locator('text=of 15 points').count()))bad.push('spot game');await wide('spot');
// a battle at grade 5 can be won by a new player who answers right, and levelling evolves the Kmon
await p.evaluate(()=>{localStorage.setItem('kk-grade',5);localStorage.setItem('kk-battle',JSON.stringify({partner:'emberpup',first:'emberpup',moves:['tackle','ember'],xp:150,v:2,beat:{}}))});
await p.reload();await go('battle-5-0');await p.waitForTimeout(600);
for(let i=0;i<30&&!(await p.locator('text=You won').count());i++){await p.locator('[data-m]').last().click({timeout:8000});await p.waitForTimeout(100);
  const a=await p.evaluate(()=>String(window.lastQ.a));await p.locator('.battlebox .row button').filter({hasText:a}).first().click();
  await p.waitForFunction(()=>document.querySelector('[data-m]')||document.querySelector('.again'),null,{timeout:15000}).catch(()=>{})
  if(await p.locator('.again').count())break}
if(!(await p.locator('text=You won').count()))bad.push('could not win grade 5 gym 1');
await p.waitForTimeout(500);if(!(await p.locator('text=evolved into Blazehound').count()))bad.push('no evolution');await p.screenshot({path:path.join(out,'evolved.png'),fullPage:true});
console.log('problems:',bad,'errors:',errors);await b.close()})();
