// Every grade 1 subject shows on the home page, its lessons open, its questions are sound and its game can be won.
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900}});const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
await p.goto(u+'#home');
bad.push(...await p.evaluate(()=>{const out=[];units.forEach((unit,n)=>{if(n<21)return;if(unit[1].length!==3)out.push('unit size '+unit[0]);unit[1].forEach(l=>{for(let i=0;i<200;i++){const q=l[6]();if(q.c.length!==3||new Set(q.c).size!==3||!q.c.includes(q.a)){out.push('bad question '+l[0]+': '+q.q);break}}})});return out}));
for(const s of await p.evaluate(()=>COURSES.filter(c=>c[2]===1).map(c=>c[0]))){
  await p.goto(u+'#home');if(!await p.locator(`[data-subject="${s}"]`).isVisible())await p.click('.pickwhat');await p.click(`[data-subject="${s}"]`);await p.waitForTimeout(250);
  const n=await p.locator('#view .unit').count();if(!n)bad.push('no units for '+s);
  if(s==='science')await p.screenshot({path:path.join(out,'subject-home.png')})}
for(const [k,route] of await p.evaluate(()=>Object.entries(SUBJECT_GAMES).map(([k,c])=>[k,c.route]))){
  await p.goto(u+'#'+route);await p.waitForTimeout(900);await p.click('.picks button[data-right]');await p.waitForTimeout(1300);
  if(!await p.locator('button:text-is("Play again")').count())bad.push('game not won '+k);
  if(k==='science')await p.screenshot({path:path.join(out,'subject-game.png')})}
await p.goto(u+'#lesson-31-0');await p.waitForTimeout(400);await p.screenshot({path:path.join(out,'subject-lesson.png')});
if(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)>1)bad.push('overflow');
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
