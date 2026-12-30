// The Kmon world: map walking, wild battle and catching, Kdex, team, a friend battle, and the admin view.
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),bad=[],errors=[];p.on('pageerror',e=>errors.push(e.message));
const go=async h=>{await p.goto(u+'#home');await p.goto(u+'#'+h);await p.waitForTimeout(250)},wide=async h=>{if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))bad.push(h+' overflow')};
const shot=n=>p.screenshot({path:path.join(out,n+'.png'),fullPage:true});
await p.goto(u+'#home');await p.evaluate(()=>{localStorage.setItem('kk-grade',3);localStorage.setItem('kk-battle',JSON.stringify({partner:'emberpup',first:'emberpup',moves:['tackle','ember'],xp:400,v:2,kept:1,beat:{3:2}}))});await p.reload();
await go('battle');await wide('battle');await shot('w-arena');
await go('world');await wide('world');if(await p.locator('[data-starter]').count()!==3)bad.push('no new starters');await p.click('[data-starter="cinderow"]');await p.waitForTimeout(200);if(!(await p.textContent('#view')).includes('Fraction Falls'))bad.push('story missing');await shot('w-map');const before=await p.evaluate(()=>document.querySelector('.hero-on').getAttribute('transform'));
await p.click('[data-d="1,0"]');await p.waitForTimeout(400);if(before===await p.evaluate(()=>document.querySelector('.hero-on').getAttribute('transform')))bad.push('did not walk');
async function finish(){for(let i=0;i<80;i++){if(await p.locator('.battlebox .go-next[href]').count())return true;if(await p.locator('[data-m]').count()){await p.locator('[data-m]').last().click();const a=await p.evaluate(()=>String(window.lastQ.a));await p.locator('.battlebox .row button').filter({hasText:a}).first().click()}await p.waitForTimeout(250)}return false}
await go('wild-3-voltail');if(!await finish())bad.push('wild battle never ended');if(!await p.evaluate(()=>team().includes('voltail')))bad.push('not caught '+(await p.textContent('.battlebox')).slice(0,200)+JSON.stringify(await p.evaluate(()=>[location.hash,bLevel(),battler.partner])));
await p.evaluate(()=>{['3-0','3-1'].forEach(k=>battler.beaten=[...(battler.beaten||[]),k]);keepBattle()});await go('kteam');await wide('kteam');await p.click('[data-hatch]');if(!await p.evaluate(()=>REGION[3].eggs.some(e=>team().includes(e))))bad.push('egg did not hatch');if(await p.locator('.kcard').count()<3)bad.push('team list');await shot('w-team');
await go('kdex');await wide('kdex');await p.evaluate(()=>document.querySelector('.howto').open=true);await p.locator('summary:has-text("Type chart")').click();if(!(await p.locator('.howto table').isVisible()))bad.push('type chart');await p.locator('[data-k="voltail"][data-s="0"]').click();await wide('kdex detail');await shot('w-kdex');
await go('versus');await p.fill('input[name=code]','KM1-bubblet.40_sproutle.12');await p.click('text=Add friend');const sum=await p.textContent('.card b >> nth=-1').catch(()=>'');
const q=await p.locator('p:has-text("Grown-up check")').textContent();const [,x,y]=q.match(/(\d+) × (\d+)/);await p.fill('input[inputmode=numeric]',String(x*y));await p.click('text=Allow');await p.waitForTimeout(200);
if(!await p.locator('text=capped at level 20').count())bad.push('no level cap');await shot('w-friends');
await go('versus-0');await p.waitForTimeout(400);if(!await p.locator('.duel').count())bad.push('friend battle missing');await shot('w-duel');if(!await finish())bad.push('friend battle never ended');
// every Kmon draws in every form, names are unique, and each region's Kdex holds 40 to 50
bad.push(...await p.evaluate(()=>{const o=[];for(const id in BEASTS)for(const s of [0,1,2])try{if(/undefined|NaN/.test(beast(id,s)))o.push('art '+id+s)}catch(e){o.push(id+' '+e.message)}
  const names=[];for(let g=1;g<=8;g++){const R=REGION[g],ids=[...R.starters,...R.wild,...R.legends,R.myth,R.champ],n=ids.reduce((a,id)=>a+1+(EVOS[id]?EVOS[id].length:0),0);if(n<40||n>50)o.push('grade '+g+' has '+n);ids.forEach(id=>names.push(BEASTS[id].name,...(EVOS[id]||[])))}
  const two=names.filter((n,i)=>names.indexOf(n)!==i);if(two.length)o.push('same name '+two);return o.slice(0,6)}));
await p.evaluate(()=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#fff;z-index:999;display:flex;flex-wrap:wrap;align-content:flex-start';const R=REGION[3],ids=[...R.starters,...R.wild,...R.legends,R.myth,R.champ,...REGION[8].starters,...REGION[8].wild.slice(0,8),...REGION[8].legends];d.innerHTML=ids.map(id=>beastIcon(id,'',0)).join('');d.querySelectorAll('svg').forEach(s=>s.style.cssText='width:130px;height:130px');d.id='sheet';document.body.append(d)});
await p.setViewportSize({width:1040,height:540});await p.screenshot({path:path.join(out,'w-dex.png')});
await p.evaluate(()=>{const ids=['voltail','cinderow','infernyx','guppet','kiln','spectree'];document.getElementById('sheet').innerHTML=ids.map(id=>[0,1,2].map(s=>beastIcon(id,'',s)).join('')).join('');document.querySelectorAll('#sheet svg').forEach(s=>s.style.cssText='width:170px;height:170px')});await p.screenshot({path:path.join(out,'w-evo.png')});
// the shop: a treat raises a stat, and the champion can climb the tower
await p.evaluate(()=>document.getElementById('sheet').remove());await p.setViewportSize({width:390,height:844});
await p.evaluate(()=>{purse.coins=40;keepPurse();battler.genes={...battler.genes,[battler.partner]:[20,20,20,20,20]};keepBattle()});await go('cafe');await p.click('.shop-tabs [data-t="1"]');await wide('cafe');const g0=await p.evaluate(()=>genesOf(battler.partner).slice());await p.screenshot({path:path.join(out,'w-care.png')});
await p.click('[data-care="shake"]');await p.waitForTimeout(600);const g1=await p.evaluate(()=>[genesOf(battler.partner),purse.coins]);if(!(g1[0][0]>g0[0]||g0[0]===31)||g1[1]!==25)bad.push('treat '+JSON.stringify([g0,g1]));
await p.evaluate(()=>{battler.beat[3]=9;keepBattle()});await go('home');await wide('home');await p.screenshot({path:path.join(out,'w-home.png')});await go('tower');await p.waitForTimeout(400);if(!await p.locator('.duel').count())bad.push('no tower');
// admin sees everything
await p.setViewportSize({width:390,height:844});await p.evaluate(()=>localStorage.setItem('kk-role','admin'));await p.reload();await go('games');
if(!await p.evaluate(()=>team().length===Object.keys(BEASTS).length&&bLevel()===100))bad.push('admin kmons');
if(await p.locator('.big-tiles a').count()<11)bad.push('admin games '+await p.locator('.big-tiles a').count());
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
