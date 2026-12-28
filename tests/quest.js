// Sparkle Quest: every land can be played to the end, the friend and level are kept, and it fits a phone.
const path=require('path'),fs=require('fs');const {chromium,devices}=require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),bad=[],errors=[];
const p=await (await b.newContext(devices['iPhone 13'])).newPage();p.on('pageerror',e=>errors.push(e.message));
const u='file://'+path.join(__dirname,'..','site','index.html');await p.goto(u+'#home');
await p.evaluate(()=>{pal.name='Mimi';pal.kind='cat';keep();[1,2].forEach(g=>gradeLessons(g).forEach(id=>done[id]=3));localStorage.setItem('kk-done',JSON.stringify(done))});
await p.reload();await p.click('a[href="#quest"]');await p.screenshot({path:path.join(out,'quest-map.png'),fullPage:true});
for(let land=0;land<6;land++){await p.goto(u+'#quest-'+land);await p.waitForTimeout(200);if(!land)await p.screenshot({path:path.join(out,'quest-meet.png'),fullPage:true});
  for(let turn=0;turn<12&&!await p.locator('a.btn[href="#quest"]').count();turn++){
    // tap choices until the sparkle flies
    const n=await p.locator('.card .row button').count();const before=await p.evaluate(()=>quest.xp);
    for(let i=0;i<n;i++){const c=p.locator('.card .row button').nth(i);if(await c.textContent()==='🔊 Hear it')continue;await c.click();if(await p.evaluate(()=>quest.xp)>before)break}
    if(!land&&!turn){await p.waitForTimeout(300);await p.screenshot({path:path.join(out,'quest-sparkle.png')})}
    await p.waitForTimeout(2000)}
  if(!await p.locator('a.btn[href="#quest"]').count())bad.push('land '+land+' did not finish')}
const q=await p.evaluate(()=>quest);if(q.friends.length!==6||q.xp!==180)bad.push(JSON.stringify(q));
await p.goto(u+'#quest');await p.waitForTimeout(300);await p.screenshot({path:path.join(out,'quest-after.png'),fullPage:true});
if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))bad.push('sideways scroll');
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
