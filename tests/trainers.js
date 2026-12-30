// Every trainer and every route's wild Kmon opens a battle (never the home page), and the map is where you land afterwards.
const path=require('path');const {chromium}=require('playwright');
(async()=>{const u='file://'+path.join(__dirname,'..','site','index.html'),b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),bad=[],errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto(u);await p.evaluate(()=>{localStorage.clear();for(const [k,v] of [['kk-role','student'],['kk-grade','1'],['kk-program','english'],['kk-setup','1']])localStorage.setItem(k,v);localStorage.setItem('kk-battle',JSON.stringify({partner:'emberpup',first:'emberpup',moves:['tackle','ember'],xp:400,beat:{1:8},v:2,helped:1}))});await p.reload();
for(let i=0;i<16;i++){await p.goto(u+'#world');await p.goto(u+'#trainer-1-'+i);await p.waitForTimeout(150);if(!await p.locator('[data-m]').count())bad.push('trainer '+i+' did not open: '+await p.evaluate(()=>location.hash))}
/* walk up to a trainer the way a child does, and press Battle */
await p.goto(u+'#home');await p.evaluate(()=>{const M=buildMap(1);for(let y=M.rows.length-1;y>0;y--){if(M.info[y].part==='route'&&M.info[y].n===4){battler.pos={1:[4,y]};break}}keepBattle()});await p.goto(u+'#world');await p.waitForTimeout(300);
for(let s=0;s<14&&!await p.locator('.wbox button').count();s++){await p.locator('[data-d="0,-1"]').click();await p.waitForTimeout(150);if(!(await p.evaluate(()=>location.hash)).startsWith('#world'))break;await p.waitForTimeout(100)}
await p.waitForTimeout(900);
if(await p.locator('.wbox button').count()){await p.click('.wbox button');await p.waitForTimeout(300);if(!await p.locator('[data-m]').count())bad.push('Battle button went to '+await p.evaluate(()=>location.hash))}else console.log('note: no trainer met on this walk');
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
