// Battle Arena: locked until grade 2 is done; then a win with right answers and a loss with wrong ones.
const path=require('path'),fs=require('fs');const {chromium,devices}=require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),bad=[],errors=[];
const p=await (await b.newContext({...devices['iPhone 13'],reducedMotion:'reduce'})).newPage({reducedMotion:'reduce'});p.on('pageerror',e=>errors.push(e.message));
const u='file://'+path.join(__dirname,'..','site','index.html');await p.goto(u+'#battle');await p.waitForTimeout(300);
if(!(await p.textContent('#view')).includes('Locked'))bad.push('not locked');
await p.evaluate(()=>{[1,2].forEach(g=>gradeLessons(g).forEach(id=>done[id]=3));localStorage.setItem('kk-done',JSON.stringify(done))});await p.reload();await p.waitForTimeout(300);
for(const win of [true,false]){if(!win){await p.click('text=Battle again');await p.waitForTimeout(300)}else await p.screenshot({path:path.join(out,'battle.png'),fullPage:true});
  for(let t=0;t<8&&!await p.locator('text=Battle again').count();t++){
    await p.click('[data-m="2"]');await p.waitForTimeout(150);
    // the right choice is found by asking the page's own record of the last answer
    const choices=p.locator('.card .row button').filter({hasNotText:'Hear it'});
    const answer=await p.evaluate(()=>window.lastQ.a);
    const all=await choices.allTextContents();const i=all.findIndex(x=>(x===String(answer))===win);
    await choices.nth(i).click();if(!t&&win)await p.screenshot({path:path.join(out,'battle-question.png'),fullPage:true});
    await p.click(`.card > button:has-text("${win?'Cast':"'s turn"}")`);if(!t&&win){await p.waitForTimeout(350);await p.screenshot({path:path.join(out,'battle-hit.png')})}
    await p.waitForTimeout(1600)}
  const text=await p.textContent('#view');if(!text.includes(win?'You win!':'Good try!'))bad.push('no end for win='+win)}
if(await p.evaluate(()=>quest.wins!==1))bad.push('wins');
await p.goto(u+'#quest');await p.waitForTimeout(300);if(!await p.locator('a[href="#battle"].solid').count())bad.push('no way in');
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
