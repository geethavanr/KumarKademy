// Befriending, running away back to the map, solid people, and every route still passable with them standing there.
const path=require('path');const {chromium}=require('playwright');
(async()=>{const u='file://'+path.join(__dirname,'..','site','index.html'),b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),bad=[],errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto(u);await p.evaluate(()=>{localStorage.clear();for(const [k,v] of [['kk-role','student'],['kk-grade','1'],['kk-program','english'],['kk-setup','1']])localStorage.setItem(k,v);localStorage.setItem('kk-battle',JSON.stringify({partner:'emberpup',first:'emberpup',moves:['tackle','ember'],xp:4000,beat:{1:8},v:2,helped:1}))});await p.reload();
/* walk the map from home: with every person solid, can the top still be reached? */
for(const g of [1,2,3,4,5,6,7,8]){await p.evaluate(g=>{localStorage.setItem('kk-grade',String(g));const s=JSON.parse(localStorage.getItem('kk-battle'));s.beat={[g]:8};s.pos={};s.friends=[REGION[g].starters[0]];s.party=['emberpup',REGION[g].starters[0]];localStorage.setItem('kk-battle',JSON.stringify(s))},g);await p.goto(u+'#home');await p.reload();await p.goto(u+'#world');await p.waitForTimeout(300);
  const ok=await p.evaluate(()=>{if(!window.kkMap)return 'no map';const {rows,open,at}=kkMap,q=[at],seen=new Set([String(at)]);while(q.length){const [x,y]=q.shift();if(rows[y][x]==='C')return 'ok';[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const n=[x+dx,y+dy];if(open(...n)&&!seen.has(String(n))){seen.add(String(n));q.push(n)}})}return 'the champion cannot be reached'});
  if(ok!=='ok')bad.push('grade '+g+': '+ok)}
await p.evaluate(()=>{localStorage.setItem('kk-grade','1');const s=JSON.parse(localStorage.getItem('kk-battle'));s.beat={1:8};s.friends=[];s.party=['emberpup'];localStorage.setItem('kk-battle',JSON.stringify(s))});await p.reload();
/* befriend a wild one */
await p.goto(u+'#wild-1-buzzby');await p.waitForSelector('[data-m]');
if(!await p.getByRole('button',{name:'Make friends'}).count())bad.push('no Make friends button');
if(/orb/i.test(await p.locator('main').textContent()))bad.push('the orb is still mentioned');
for(let i=0;i<14;i++){const f=p.getByRole('button',{name:'Make friends'});if(await f.count()){await f.click()}else break;await p.waitForTimeout(150);
  const a=await p.evaluate(()=>String(lastQ.a));await p.locator('.row button',{hasText:a}).filter({hasText:new RegExp('^'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')}).first().click();await p.locator('button',{hasText:'Share the treat'}).click();
  await p.waitForFunction(()=>document.querySelector('[data-m]')||/joined your Kmons|Good try/.test(document.querySelector('main').textContent),null,{timeout:20000})}
if(!/joined your Kmons/.test(await p.locator('main').textContent()))bad.push('friendship never filled');
/* running away from a map fight goes back to the map */
await p.goto(u+'#wild-1-dribble');await p.waitForSelector('[data-run]');await p.click('[data-run]');await p.waitForTimeout(1200);if(await p.evaluate(()=>location.hash)!=='#world')bad.push('run away went to '+await p.evaluate(()=>location.hash));
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
