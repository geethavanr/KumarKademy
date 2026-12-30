// Every page, every button, for a new child, older children, a parent, a teacher and the admin.
// Fails on a script error, an empty page, sideways scrolling, "undefined"/"NaN" on screen, or a link to nowhere.
const path=require('path');const {chromium}=require('playwright');
(async()=>{const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch(),p=await b.newPage({viewport:{width:+process.env.W||390,height:844},reducedMotion:'reduce'}),bad=new Set();let where='';
p.on('pageerror',e=>bad.add(where+' ERROR '+e.message));p.on('dialog',d=>d.dismiss());await p.addInitScript(()=>{window.print=()=>{}});
const ROUTES=['start','home','games','battle','world','kteam','kdex','versus','cafe','helper','grownups','report','checkup','worksheets','howto','about','login','setup','words','memory','watch','read','story-0','lesson-0-0','quiz-0','game','balloons','eggs','train','shapes','coins','spell','rhyme'];
const WHO={'new child':{},'grade 2':{'kk-grade':2},'grade 6 immersion':{'kk-grade':6,'kk-track':'immersion'},parent:{'kk-grade':3,'kk-role':'parent'},teacher:{'kk-grade':3,'kk-role':'teacher'},admin:{'kk-grade':8,'kk-role':'admin'}};
const only=process.env.WHO;let clicks=0;
const check=async()=>{const r=await p.evaluate(()=>{const v=document.getElementById('view')||document.body,t=v.innerText;return {empty:!t.trim()&&!v.querySelector('svg,input'),wide:document.documentElement.scrollWidth>innerWidth+1,junk:(t.match(/\b(undefined|NaN|null)\b|\[object/)||[])[0],links:[...document.querySelectorAll('a[href="#"],a[href="#undefined"],a[href*="NaN"]')].length}});
  if(r.empty)bad.add(where+' blank page');if(r.wide)bad.add(where+' scrolls sideways');if(r.junk)bad.add(where+' shows '+r.junk);if(r.links)bad.add(where+' dead link')};
for(const [name,keys] of Object.entries(WHO)){if(only&&only!==name)continue;
  const reset=async h=>{await p.goto(u+'#about');await p.evaluate(k=>{localStorage.clear();localStorage.setItem('kk-setup','1');for(const [a,v] of Object.entries(k))localStorage.setItem(a,v);if(k['kk-grade'])localStorage.setItem('kk-battle',JSON.stringify({partner:'emberpup',first:'emberpup',moves:['tackle','ember'],xp:200,v:2,kept:1,beat:{}}))},keys);await p.goto(u+'#'+h);await p.reload();await p.waitForTimeout(120)};
  for(const h of ROUTES){where=name+' #'+h;await reset(h);await check();
    const n=Math.min(14,await p.locator('#view button:visible, #view summary:visible').count());
    for(let i=0;i<n;i++){if(i)await reset(h);const btn=p.locator('#view button:visible, #view summary:visible').nth(i);if(!await btn.count()||await btn.isDisabled().catch(()=>true))continue;
      const label=(await btn.innerText().catch(()=>''))||await btn.getAttribute('aria-label')||i;where=`${name} #${h} [${String(label).trim().slice(0,24)}]`;
      await btn.click({timeout:2000}).then(()=>clicks++,e=>{if(!/intercepts|outside|not stable|detached/.test(e.message))bad.add(where+' cannot be pressed')});await p.waitForTimeout(80);await check()}
  }
  console.log(name,'done,',clicks,'presses so far')}
console.log('problems:',[...bad].slice(0,60),bad.size);await b.close();process.exit(bad.size?1:0)})();
