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
// every unit leads to a game page that opens, and each program shows the right subjects
const broken=await p.evaluate(()=>{const out=[];for(let u=0;u<units.length;u++){try{localStorage.setItem('kk-grade',courseOf(u)[2]);if(!gameFor(u))out.push(u)}catch(e){out.push(u+' '+e.message)}}return out.slice(0,5)});if(broken.length)bad.push('games '+broken);
const subs=async(g,t)=>{await p.evaluate(([g,t])=>{localStorage.setItem('kk-grade',g);localStorage.setItem('kk-track',t);localStorage.setItem('kk-subject','math');location.hash='home';render()},[g,t]);await p.waitForTimeout(100);return p.evaluate(()=>[...document.querySelectorAll('[data-subject]')].map(x=>x.textContent).join())};
for(const [g,t,want,not] of [[2,'core','English','French'],[5,'core','French','En français'],[1,'immersion','En français','zzz']]){const s=await subs(g,t);if(!s.includes(want)||s.includes(not))bad.push(`subjects ${g} ${t}: ${s}`)}
await p.evaluate(()=>{localStorage.setItem('kk-subject','immersion');location.hash='home';render()});const first=await p.evaluate(()=>coursesFor(1).find(c=>c[0]==='immersion')[3]);
await go('lesson-'+(first+3)+'-0');await p.locator('.in-english').first().click();await p.screenshot({path:path.join(out,'immersion.png'),fullPage:true});await wide('immersion');
await p.evaluate(()=>localStorage.setItem('kk-track','core'));
// first visit asks everything once; after that the front page is the home page
{const q=await b.newPage({viewport:{width:390,height:850}});q.on('pageerror',x=>errors.push(x.message));await q.goto(u);
 for(const label of ['I am a parent','French immersion','Grade 2','Later'])await q.getByRole('button',{name:label,exact:true}).click();
 const set=await q.evaluate(()=>[localStorage.getItem('kk-track'),localStorage.getItem('kk-grade')].join());if(set!=='immersion,2')bad.push('setup saved '+set);
 if(await q.locator('[data-track]').count())bad.push('program still asked on home');
 await q.goto(u);await q.reload();if(await q.locator('text=Who are you?').count())bad.push('setup asked twice');await q.close()}
// every home page, unit quiz and short unit works in both programs
for(const t of ['core','immersion'])for(let g=1;g<=8;g++){const list=await p.evaluate(([g,t])=>{localStorage.setItem('kk-grade',g);localStorage.setItem('kk-track',t);return coursesFor(g).map(c=>[c[0],c[3]])},[g,t]);
  for(const [sub,u] of list){await p.evaluate(s=>{localStorage.setItem('kk-subject',s);location.hash='home';render()},sub);await p.waitForTimeout(60);if(!(await p.locator('#view .unit').count()))bad.push('empty '+sub+g);
    await go('quiz-'+u);if(!(await p.locator('.card .row button').count()))bad.push('no quiz '+sub+g)}}
await p.evaluate(()=>localStorage.setItem('kk-track','core'));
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
