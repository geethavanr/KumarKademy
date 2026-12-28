// All five arcade games start, draw and can be played; lives are spent the right way.
const path=require('path'),fs=require('fs');const {chromium,devices}=require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch();const p=await (await b.newContext({...devices['iPhone 13']})).newPage();const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
await p.goto(u);await p.evaluate(()=>localStorage.setItem('kk-play','900'));await p.goto(u+'#arcade');await p.reload();await p.waitForTimeout(400);
const lives=()=>p.evaluate(()=>livesNow());
const tapAt=async(a,c)=>{const r=await p.locator('.screen').boundingBox();await p.mouse.click(r.x+a*r.width/320,r.y+c*r.height/400)};
for(const k of await p.evaluate(()=>Object.keys(GAMES))){
  const name=await p.evaluate(k=>GAMES[k].name,k);await p.click(`button:text-is("${name}")`);
  await p.evaluate(()=>{play=900});const before=await lives();await p.locator('.screen').scrollIntoViewIfNeeded();await tapAt(160,200);await p.waitForTimeout(1500);
  if(k==='memory'){for(let i=0;i<12;i++){await tapAt(59+(i%3)*101,87+Math.floor(i/3)*86);await p.waitForTimeout(i%2?1000:100)}}
  if(k==='mole'){for(let i=0;i<9;i++)await tapAt(62+(i%3)*98,122+Math.floor(i/3)*100)}
  if(k==='snake'){await tapAt(300,200);await p.waitForTimeout(3500);await p.locator('.screen').screenshot({path:path.join(out,'arcade-snake-turn.png')})}
  if(await lives()!==before-1)bad.push(k+' should use one life, used '+(before-await lives()));
  await p.locator('.screen').screenshot({path:path.join(out,`arcade-${k}.png`)});
}
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
