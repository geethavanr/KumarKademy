// A whole region played start to finish with right answers: starter, eight gyms, champion, legendaries, tower.
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),bad=[],errors=[],log=[];p.on('pageerror',e=>errors.push(e.message));
const push_=log.push.bind(log);log.push=x=>{console.log(x);return push_(x)};const go=async h=>{await p.goto(u+'#home');await p.goto(u+'#'+h);await p.waitForTimeout(150)};
let turns=0;async function finish(){turns=0;for(let i=0;i<500;i++){if(await p.locator('.battlebox .go-next[href], .battlebox button.again').count())return (await p.textContent('.battlebox h2'));if(await p.locator('[data-m]').count()){turns++;await p.locator('[data-m]').last().click();const a=await p.evaluate(()=>String(window.lastQ.a));await p.locator('.battlebox .row button').filter({hasText:a}).first().click()}await p.waitForTimeout(90)}return 'stuck '+JSON.stringify(await p.evaluate(()=>[location.hash,(document.querySelector('.battlebox')||{}).innerText]))}
for(const g of (process.env.G||'1,4').split(',').map(Number)){
  await go('home');await p.evaluate(g=>{localStorage.clear();localStorage.setItem('kk-grade',g)},g);await p.reload();
  await go('battle');await p.locator('[data-pick]').first().click();await p.waitForTimeout(150);
  for(let n=0;n<9;n++){
    /* a child who has trained to two levels under the leader, and learns moves on the way */
    await p.evaluate(n=>{const L=GYM_LEVEL[n]-2;battler.xp=Math.max(battler.xp,xpFor(Math.max(5,L)));keepBattle()},n);
    await go(`battle-${g}-${n}`);const r=await finish();log.push(g+':'+n+' '+r+' ('+turns+' questions) '+await p.evaluate(()=>[bLevel(),squad().length,movesOf(battler.partner).join('/')].join(' ')));if(!/won|champion/i.test(r))bad.push('grade '+g+' gym '+(n+1)+': '+r);
    await p.evaluate(()=>{const d=document.getElementById('grad');if(d&&d.open)d.close()});
    if(n===0){await go('world');if(!await p.locator('[data-bike]').count())bad.push('no bike after gym 1')}}
  await go('world');await p.screenshot({path:path.join(out,`p-world${g}.png`),fullPage:true});
  if(!await p.locator('a[href="#tower"]').count())bad.push('no tower '+g);
  const id=await p.evaluate(g=>REGION[g].legends[0],g);await go(`wild-${g}-${id}`);log.push('legend '+await finish());
  await go('tower');log.push('tower '+await finish());
  await go('kteam');await p.screenshot({path:path.join(out,`p-team${g}.png`),fullPage:true});await go('battle');await p.screenshot({path:path.join(out,`p-gyms${g}.png`),fullPage:true});
}
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
