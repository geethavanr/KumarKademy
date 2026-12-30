// Houses: an unlocked one can be entered and left, a locked one says nobody's home; water needs a water Kmon.
const path=require('path');const {chromium}=require('playwright');
(async()=>{const u='file://'+path.join(__dirname,'..','site','index.html'),b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}}),bad=[],errors=[],shots=process.env.SHOTS;p.on('pageerror',e=>errors.push(e.message));
await p.goto(u);const reset=friends=>p.evaluate(friends=>{localStorage.clear();for(const [k,v] of [['kk-role','student'],['kk-grade','1'],['kk-program','english'],['kk-setup','1']])localStorage.setItem(k,v);localStorage.setItem('kk-battle',JSON.stringify({partner:'emberpup',first:'emberpup',moves:['tackle','ember'],xp:400,beat:{1:8},friends,party:['emberpup',...friends],beaten:[...Array(16).keys()].map(i=>'1-'+i),v:2,helped:1,mapv:2,story:{1:8}}))},friends);
const shot=async n=>{if(shots)await p.screenshot({path:shots+'/'+n+'.png'})};
/* stand next to a tile of one kind and step into it */
const visit=async(kind,pick)=>{const ok=await p.evaluate(([kind,pick])=>{const M=buildMap(1);for(let y=M.rows.length-1;y>=0;y--)for(let x=0;x<M.rows[y].length;x++){if(M.rows[y][x]!==(kind==='B'?'D':kind))continue;if(kind==='B'&&(x+M.info[y].n)%2!==pick)continue;
    if(kind==='w'){for(const [dx,dy] of [[0,1],[-1,0],[1,0],[0,-1]]){if(',.g'.includes((M.rows[y+dy]||[])[x+dx]||'T')){battler.pos={1:[x+dx,y+dy]};battler.mapv=2;keepBattle();return [-dx,-dy]}}continue}
    battler.pos={1:[x,y+1]};battler.mapv=2;keepBattle();return [0,-1]}return null},[kind,pick]);
  if(!ok){bad.push('no '+kind+' tile to visit');return false}await p.goto(u+'#home');await p.goto(u+'#world');await p.waitForTimeout(300);await p.locator(`[data-d="${ok[0]},${ok[1]}"]`).click();await p.waitForTimeout(500);
  if(kind!=='w'){await shot('doorstep');const go=p.locator('.wbox button');if(!await go.count()){bad.push('no button at the '+kind+' door');return false}await go.click();await p.waitForTimeout(400)}return true};
await reset([]);await p.reload();
if(await visit('B',0)){await shot('door');await p.waitForTimeout(1200);await shot('room');if(!await p.locator('.wdoor.in button').count())bad.push('open house did not let you in');else{await p.click('.wdoor button');await p.waitForTimeout(600);if(await p.locator('.wdoor').count())bad.push('could not leave the house')}}
if(await visit('B',1)){await shot('locked');if(!/Nobody.s home|not home|No answer/.test(await p.locator('.wdoor p').textContent()))bad.push('locked house said nothing');await p.click('.wdoor button');await p.waitForTimeout(600)}
if(await visit('H')){await p.waitForTimeout(1200);await shot('home');if(!await p.locator('.wdoor.in').count())bad.push('home did not open');else await p.click('.wdoor button')}
if(await visit('w')){if(!/water Kmon/.test(await p.locator('.wbox').textContent()))bad.push('water did not stop a child with no water Kmon')}
await reset(['bubblet']);await p.reload();
if(await visit('w')){await p.waitForTimeout(500);await shot('water');if(!await p.evaluate(()=>{const [x,y]=battler.pos[1];return buildMap(1).rows[y][x]==='w'}))bad.push('water Kmon could not carry you')}
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();
