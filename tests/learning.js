const path=require('path'),fs=require('fs');const { chromium } = require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch();const p=await b.newPage({reducedMotion:'reduce',viewport:{width:400,height:900}});const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
const go=async h=>{await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(300)};const check=(ok,w)=>{if(!ok)bad.push(w)};
await p.goto(u);
// a wrong answer shows help, two show the answer
await go('lesson-1-0');const a=await p.evaluate(()=>{const m=document.querySelector('#view h3').textContent.match(/(\d+) \+ (\d+)/);return +m[1]+ +m[2]});
const wrong=p.locator('#view .card .row button').filter({hasNotText:new RegExp('^'+a+'$')});await wrong.nth(0).click();check(await p.locator('.nline').count()===1,'no number line');
await wrong.nth(1).click();check((await p.textContent('.hint p')).includes(String(a)),'answer not shown');await p.screenshot({path:path.join(out,'hint.png')});
// story problems
await go('problems');await p.click('text=Putting together');for(let i=0;i<5;i++){const t=await p.textContent('.problem'),n=t.match(/\d+/g).map(Number);await p.click(`#view .row button:text-is("${n[0]+n[1]}")`);await p.click('text=Next story')}
check((await p.textContent('#view')).includes('5 of 5'),'round not finished');
// quick facts
await go('facts');await p.click('text=Doubles');for(let i=0;i<4;i++){const n=+(await p.textContent('.fact')).split(' ')[0];await p.click(`#view .row button:text-is("${n*2}")`)}
check((await p.textContent('.sub')).trim().endsWith(' 4'),'score');await p.screenshot({path:path.join(out,'facts.png')});
// every path can be solved
await go('code');for(let level=0;level<6;level++){const moves=await p.evaluate(level=>{const rows=MAPS[level].split('/');let s,g;rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='S')s=[x,y];if(c==='G')g=[x,y]}));const q=[[s,[]]],seen=new Set([s+'']);while(q.length){const [at,path]=q.shift();if(at+''===g+'')return path;for(const [d,[,dx,dy]] of Object.entries(ARROWS)){const n=[at[0]+dx,at[1]+dy];if(n[0]<0||n[1]<0||n[0]>4||n[1]>4||rows[n[1]][n[0]]==='#'||seen.has(n+''))continue;seen.add(n+'');q.push([n,[...path,d]])}}return null},level);
 check(moves&&moves.length<=20,'path '+level+' unsolvable');if(!moves)break;for(const m of moves)await p.click(`[aria-label="Add ${m}"]`);if(level===2)await p.screenshot({path:path.join(out,'code.png')});await p.click('button:has-text("Go")');await p.click(level<5?'text=Next path':'text=You finished every path',{timeout:15000})}
// story questions
await go('story-0');await p.evaluate(()=>quizStory(0,document.querySelector('#view .row:last-child')));for(const t of ['Max','He is muddy']){await p.click(`#view .card button:text-is("${t}")`);await p.click('#view .card >> text=Next')}
check((await p.textContent('#view')).includes('understood it all'),'story questions');
// nothing spills off the side
for(const w of [360,820,1440]){await p.setViewportSize({width:w,height:900});for(const h of ['games','problems','facts','code','lesson-0-1']){await go(h);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);check(o<=1,h+' overflows at '+w)}}
console.log('problems:',bad,'errors:',errors);await b.close()})();
