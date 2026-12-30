// Battle Arena: open from grade 1, pick a partner, attacks do damage, a win moves up the ladder, the legendary ends it.
const path=require('path'),fs=require('fs');const {chromium,devices}=require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),bad=[],errors=[];
const p=await (await b.newContext({...devices['iPhone 13'],reducedMotion:'reduce'})).newPage();p.on('pageerror',e=>errors.push(e.message));
const u='file://'+path.join(__dirname,'..','site','index.html');await p.goto(u+'#battle');await p.waitForTimeout(400);
await p.click('[data-pick="bubblet"]');await p.waitForTimeout(200);
if(await p.locator('[data-fight="1-0"]').isDisabled())bad.push('first battle locked');
if(!await p.locator('[data-fight="1-8"]').isDisabled())bad.push('champion open too soon');
if(await p.locator('[data-fight="2-0"]').count())bad.push('grade 2 open too soon');
await p.screenshot({path:path.join(out,'battle-lobby.png'),fullPage:true});
async function play(fight,win){
  await p.goto(u+'#battle');await p.goto(u+'#battle-'+fight);await p.waitForTimeout(500);
  for(let t=0;t<200&&!await p.locator('button.again').count();t++){
    await p.locator('[data-m="1"]').click();await p.waitForTimeout(100);
    const answer=await p.evaluate(()=>window.lastQ.a),choices=p.locator('.card .row button').filter({hasNotText:'Hear it'});
    const all=await choices.allTextContents();await choices.nth(all.findIndex(x=>(x===String(answer))===win)).click();
    await p.locator(win?'.card > button:has-text("Use")':'.card > button:has-text("Keep going")').dispatchEvent('click');
    await p.waitForFunction(()=>document.querySelector('[data-m]')||document.querySelector('button.again'),null,{timeout:5000}).catch(async e=>{console.log(fight,win,t,errors,await p.textContent('.battlebox'),await p.evaluate(()=>location.hash));process.exit(1)});}
  const text=await p.textContent('#view');if(!(win?/You won|champion/:/Good try/).test(text))bad.push('no end '+fight+' win='+win)}
await play('1-0',false);
for(let n=0;n<9;n++){await p.evaluate(()=>{battler.xp=Math.max(battler.xp,xpFor(46));keepBattle()});await play('1-'+n,true)}
await p.waitForFunction(()=>document.getElementById('grad').open,null,{timeout:6000}).catch(()=>bad.push('no graduation'));
if(!/badges and beat the champion/.test(await p.textContent('#grad')))bad.push('graduation words');
await p.screenshot({path:path.join(out,'battle-graduation.png')});await p.evaluate(()=>document.getElementById('grad').close());
await p.screenshot({path:path.join(out,'battle-won.png'),fullPage:true});
const st=await p.evaluate(()=>battler);if(st.beat[1]!==9)bad.push('ladder '+JSON.stringify(st.beat));
// beaten creatures are friends who can battle for you
await p.goto(u+'#home');await p.goto(u+'#battle');await p.waitForTimeout(200);
if(await p.evaluate(()=>team().length)<10)bad.push('team');if(await p.locator('[data-team]').count())bad.push('Kmons listed on the arena');
const before=await p.evaluate(()=>battler.xp);await p.evaluate(()=>choosePartner('solaris'));
if(await p.evaluate(b=>battler.xps.bubblet!==b,before))bad.push('level not kept');if(await p.evaluate(()=>battler.partner!=='solaris'||battler.moves.length!==4))bad.push('switching friend');
await p.screenshot({path:path.join(out,'battle-friends.png'),fullPage:true});
await play('1-0',true);
await p.goto(u+'#home');await p.goto(u+'#battle');await p.evaluate(()=>choosePartner('bubblet'));
// a new move: learn until four, then one has to be forgotten
await p.evaluate(()=>{battler.moves=['tackle','splash','wave','roar'];battler.xp=xpFor(bLevel()+1)-1;battler.skipped=[];keepBattle()});
await play('1-0',true);await p.click('[data-forget="0"]');
if(await p.evaluate(()=>battler.moves.length!==4||battler.moves[0]==='tackle'))bad.push('forgetting a move');
if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))bad.push('sideways scroll');
await p.goto(u+'#quest');await p.waitForTimeout(200);if(!(await p.textContent('#view')).includes('Gyms'))bad.push('old quest link');
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
