// Restaurant actions move the drawings (SVG transforms, which work on iPhones) and finish cleanly.
const path=require('path'),fs=require('fs');const {chromium,devices}=require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),bad=[],errors=[];
const p=await (await b.newContext(devices['iPhone 13'])).newPage();p.on('pageerror',e=>errors.push(e.message));
const u='file://'+path.join(__dirname,'..','site','index.html');await p.goto(u+'#cafe');
await p.evaluate(()=>{gradeLessons(1).forEach(id=>done[id]=3);localStorage.setItem('kk-done',JSON.stringify(done));crew[1]={kind:'dog',name:'Rex'};keepCrew();pal.kind='cat';pal.name='Mimi';save()});
await p.reload();await p.waitForTimeout(500);
const shot=async n=>p.locator('.resto').screenshot({path:path.join(out,'act-'+n+'.png')});
await shot('room');
const moving=()=>p.evaluate(async()=>{const seen=new Set();for(let i=0;i<8;i++){seen.add(document.querySelector('.walker .mover').getAttribute('transform')+document.querySelector('.walker .mover').innerHTML);await new Promise(r=>setTimeout(r,110))}return seen.size});
for(const k of ['Wave','Dance','Jump']){await p.click(`.acts button[aria-label="${k}"]`);if(await moving()<3)bad.push('still '+k);await shot(k.toLowerCase());await p.waitForTimeout(2200)}
await p.click('.resto svg',{position:{x:300,y:200}});if(await moving()<3)bad.push('still walking');await p.waitForTimeout(1500);
await p.click('.friend');await p.waitForTimeout(3500);
for(const [k,n] of [['High five','five'],['Share a milkshake','shake'],['Add a cherry','cherry'],['Dance together','together']]){await p.click(`text=${k}`);await p.waitForTimeout(2100);await shot(n);await p.waitForTimeout(2000)}
if(await p.evaluate(()=>document.querySelector('.fx').innerHTML!==''))bad.push('effects left over');
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
