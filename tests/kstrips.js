const path=require('path'),fs=require('fs');const { chromium } = require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:900}});const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
const check=(ok,w)=>{if(!ok)bad.push(w)},btn=async t=>{const tray={Ball:'Things','Speech bubble':'Things',Night:'Background','Draw with pen':'Draw',Dog:'Friends',Cat:'Friends',Girl:'Friends'}[t];if(tray)await p.click(`.trays button:text-is("${tray}")`);await p.click(`.tools button:has-text("${t}")`)},n=()=>p.evaluate(()=>strip.panels[0].items.length);
await p.goto(u+'#strips');await p.waitForTimeout(400);
await btn('Dog');await btn('Crying');await btn('Speech bubble');await p.fill('[aria-label="Words in the bubble"]','I lost my <ball>!');await btn('Ball');check(await n()===3,'items');
// drag the ball
const before=await p.evaluate(()=>strip.panels[0].items[2].x);await p.locator('.panel .item').nth(2).scrollIntoViewIfNeeded();const box=await p.locator('.panel .item').nth(2).boundingBox();
await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();await p.mouse.move(box.x+box.width/2+60,box.y+box.height/2+80,{steps:5});await p.mouse.up();
check(await p.evaluate(()=>strip.panels[0].items[2].x)>before,'drag');
check(await p.locator('.panel').count()===1,'starts with one');check(await p.evaluate(()=>strip.panels[0].bg)==='plain','starts blank');
await p.click('text=Add a panel');await p.locator('.panel').nth(1).click({position:{x:20,y:20}});await btn('Night');await btn('Cat');await btn('Sleeping');
await p.click('text=Add a panel');await p.locator('.panel').nth(2).click({position:{x:20,y:20}});await btn('Girl');await btn('Hands up');await btn('Draw with pen');
await p.locator('.panel').nth(2).scrollIntoViewIfNeeded();const q=await p.locator('.panel').nth(2).boundingBox();await p.mouse.move(q.x+30,q.y+40);await p.mouse.down();await p.mouse.move(q.x+90,q.y+60,{steps:5});await p.mouse.up();
check(await p.evaluate(()=>strip.panels[2].pen.length)===1,'pen');
await p.locator('.strip').screenshot({path:path.join(out,'strip.png')});
await p.reload();await p.waitForTimeout(400);check(await n()===3,'not saved');
check(await p.locator('.panel').count()===3,'added panels not saved');
await p.click('.tools button:text-is("Remove this panel")');await p.click('.tools button:text-is("Tap again to remove")');check(await p.locator('.panel').count()===2,'remove panel');
// parent sees weak lessons
await p.evaluate(()=>{stats['2-1']=[1,5];parentView()});check((await p.textContent('#view')).includes('1 of 5'),'weak spot');
check(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,'overflow');
console.log('problems:',bad,'errors:',errors);await b.close()})();
