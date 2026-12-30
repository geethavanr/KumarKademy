/* ---- the Kmon world: stats and types, a map to walk, wild Kmons, the Kdex, your team and friend battles ---- */
const PHYSICAL=['plain'];
const SHAPE_STATS={orb:[60,55,60,65,60],fish:[55,60,55,70,60],bug:[50,70,60,50,55],golem:[75,70,80,40,50],wisp:[50,45,55,80,75],biped:[65,70,60,60,55],beast:[60,75,55,55,60],serpent:[55,60,55,75,65],bird:[50,65,50,70,65],shell:[75,55,80,50,60]};
const OLD_SHAPE={emberpup:'beast',bubblet:'orb',sproutle:'biped',pebblor:'shell',flutter:'bird',zappit:'beast',inkling:'serpent',cindertail:'beast',shellby:'shell',hootle:'bird',mossby:'orb',prisma:'bird'};
/* ---- each Kmon has its own potential in each stat, 0 to 31. Luck is kind: every one has a floor, and takes the better of two rolls ---- */
const isAdmin=()=>localStorage.getItem('kk-role')==='admin';
const FLOOR={solo:18,egg:24,wild:15,legend:22,myth:25,champion:22,starter:26};
const roll=floor=>[0,1,2,3,4].map(()=>floor+Math.round(Math.max(Math.random(),Math.random())*(31-floor)));
function genesOf(id){
  if(isAdmin())return [31,31,31,31,31];
  battler.genes=battler.genes||{};
  if(!battler.genes[id]){battler.genes[id]=roll(FLOOR[id===(battler.first||battler.partner)?'starter':(BEASTS[id].kind||'wild')]);keepBattle()}
  return battler.genes[id];
}
const potential=genes=>{const n=Math.max(1,Math.min(5,Math.round(genes.reduce((a,b)=>a+b,0)/155*5)));return '★'.repeat(n)+'☆'.repeat(5-n)};
/* HP, attack, defence, special attack, special defence: all grow with every level and jump on evolving */
function statsOf(id,level,stage=stageFor(id,level),genes=[20,20,20,20,20]){
  const b=BEASTS[id],base=b.boss?[90,85,80,85,80]:SHAPE_STATS[b.shape||OLD_SHAPE[id]||'biped'].map(v=>v+(b.kind==='egg'?18:b.kind==='solo'?12:0)),up=1+stage*.12,at=i=>Math.round((10+(base[i]+genes[i]/2)*level/10)*up);
  return {level,hp:40+level*6+Math.round((base[0]-60)/2+genes[0]*level/60),atk:at(1),def:at(2),spa:at(3),spd:at(4)};
}
/* in a region's own battles your Kmons fight at most a few levels above the next leader, so nothing gets steamrolled */
const regionCap=g=>isAdmin()||champion(g)?100:GYM_LEVEL[Math.min(battler.beat[g]||0,8)]+4;
const typeMult=(a,d)=>BEATS[a]===d?1.5:BEATS[d]===a?.7:1;
function damage(power,type,attacker,defender,defType){
  const phys=PHYSICAL.includes(type),ratio=Math.max(.75,Math.min(1.3,(phys?attacker.atk:attacker.spa)/(phys?defender.def:defender.spd)));
  /* hits grow with level, as HP does */
  return Math.max(1,Math.round(power*(1+(attacker.level||1)*.09)*ratio*typeMult(type,defType)));
}
function typeChart(){
  const list=Object.keys(TYPES);
  return `<details class="info"><summary>Type chart: what is strong against what</summary><table><tr><th>Attack</th><th>Strong against</th><th>Weak against</th></tr>${list.map(t=>`<tr><td><b style="color:var(--fg)">${TYPES[t][0]}</b></td><td>${list.filter(d=>typeMult(t,d)>1).map(d=>TYPES[d][0]).join(', ')||'—'}</td><td>${list.filter(d=>typeMult(t,d)<1).map(d=>TYPES[d][0]).join(', ')||'—'}</td></tr>`).join('')}</table></details>`;
}
/* ---- who you have met, and who comes with you ---- */
const metList=()=>new Set([...(battler.seen||[]),...team()]);
function meet(id,stage=0){battler.seen=battler.seen||[];battler.forms=battler.forms||{};if(!battler.seen.includes(id)||!battler.forms[id+':'+stage]){battler.seen=[...new Set([...battler.seen,id])];battler.forms[id+':'+stage]=1;keepBattle()}}
/* a form is in the Kdex once it has been met, or once your own has grown that far */
const knows=(id,stage)=>isAdmin()||!!(battler.forms||{})[id+':'+stage]||(metList().has(id)&&stage===0)||(team().includes(id)&&stage<=myStage(id));
/* up to six; the one out front is always first */
function squad(){const have=team(),p=(battler.party||have).filter(id=>have.includes(id)&&id!==battler.partner);return [battler.partner,...p].slice(0,6)}
const movesOf=id=>id===battler.partner?battler.moves:(battler.sets||{})[id]||(id==='solaris'?['ember','flare','roar','inferno']:id==='aurorion'?['twinkle','roar','geyser','comet']:['tackle',FIRST_MOVES[BEASTS[id].type]]);
const HOWTO=['Walk the map. Tall grass hides wild Kmons.','In battle, pick a move and answer its question. Right answers hit.','To catch a wild Kmon, tire it out, then throw a Kmon orb.','Win the 8 gyms in order, then beat the champion.','Lessons, games and treats in the shop all make your Kmons stronger.'];
function kmonNav(here){el(`<nav class="kmon-nav" aria-label="Quest">${[['world','map','Map'],['battle','gyms','Gyms'],['kteam','team','Team'],['kdex','kdex','Kdex'],['versus','friends','Friends']].map(([h,e,n])=>`<a href="#${h}" ${h===here?'aria-current="page"':''}>${art(e)}${n}</a>`).join('')}</nav>`);
  el(`<details class="info howto"><summary>How to play</summary><ol>${HOWTO.map(t=>`<li>${t}</li>`).join('')}</ol>${typeChart()}</details>`);if(!battler.helped){battler.helped=1;keepBattle()}}
let restGrade=0,teamPick='';
/* a second (or third) Kmon of the same kind is kept under its own key, sharing the kind's name and art */
function alias(key){const base=key.split('~')[0];if(BEASTS[key]||!BEASTS[base])return;BEASTS[key]=BEASTS[base];KINFO[key]=KINFO[base];if(EVOS[base])EVOS[key]=EVOS[base]}
(battler.friends||[]).forEach(alias);
const newKey=id=>{if(!team().includes(id))return id;let n=2;while(team().includes(id+'~'+n))n++;const key=id+'~'+n;alias(key);return key};
/* feeding one a treat raises one stat for good */
function treat(id,stat,cost){if(!unlimited()){if(purse.coins<cost)return false;purse.coins-=cost;keepPurse()}battler.genes={...battler.genes,[id]:genesOf(id).map((v,i)=>i===stat?Math.min(31,v+3):v)};keepBattle();return true}
function kteamPage(){
  if(!battler.partner){location.hash='battle';return}
  el('<h1>My team</h1>');kmonNav('kteam');el('<p class="sub">Tap a Kmon to see it, move it or feed it. Up to six come into battle.</p>');
  const have=team(),now=squad(),detail=el('<section class="card kdetail" hidden></section>');
  const card=id=>`<button type="button" data-pick="${id}" aria-pressed="${id===teamPick}">${beastIcon(id,'',myStage(id))}<b>${kname(id,myStage(id))}</b><span>Lv ${bLevel(id)}${id===battler.partner?' · ✓ First':''}</span></button>`;
  el(`<h2>Team (${now.length} of 6)</h2>`);const a=el(`<div class="kgrid small-grid">${now.map(card).join('')}</div>`);
  const others=have.filter(id=>!now.includes(id)),regions=[...new Set(others.map(id=>BEASTS[id].grade||1))].sort();
  const from=regions.includes(restGrade)?restGrade:regions.includes(gradeNow())?gradeNow():regions[0],rest=others.length>24?others.filter(id=>(BEASTS[id].grade||1)===from):others;
  el('<h2>Resting</h2>');if(others.length>24){const tabs=el(`<div class="row chips" role="group" aria-label="Region">${regions.map(n=>`<button type="button" data-rg="${n}" aria-pressed="${n===from}">Grade ${n}</button>`).join('')}</div>`);tabs.querySelectorAll('button').forEach(x=>x.onclick=()=>{restGrade=+x.dataset.rg;render()})}
  const b=el(rest.length?`<div class="kgrid small-grid">${rest.map(card).join('')}</div>`:'<p class="sub">Win gyms and catch wild Kmons to fill this up.</p>');
  eggShelf(gradeNow());
  const save=p=>{battler.party=p;keepBattle();sfx('tap');render()};
  const show=id=>{teamPick=id;const st=myStage(id),lv=bLevel(id),s=statsOf(id,lv,st,genesOf(id)),genes=genesOf(id),inside=now.includes(id),lead=id===battler.partner,B=BEASTS[id];
    detail.hidden=false;detail.innerHTML=`${beastIcon(id,'',st,true)}<h2>${kname(id,st)}</h2><p>${TYPES[B.type][0]} type · Level ${lv}${EVOS[id]&&st<EVOS[id].length?' · evolves at level '+EVO_AT[st+1]:''}</p><p>${potential(genes)}</p><p class="small">HP ${s.hp} · Attack ${s.atk} · Defence ${s.def} · Special attack ${s.spa} · Special defence ${s.spd}</p><p class="small">Moves: ${movesOf(id).map(m=>MOVEDEX[m][0]).join(', ')}</p>
      <div class="row">${lead?'<span>✓ Goes first</span>':`<button type="button" class="solid" data-lead>Go first</button>`}${inside?(lead?'':'<button type="button" data-out>Rest</button>'):now.length<6?'<button type="button" data-in>Add to team</button>':'<span class="small">Team is full: rest one first.</span>'}<button type="button" data-items aria-expanded="false">Use an item</button><button type="button" data-shut>Close</button></div><div class="care-list" hidden>${CARE.filter(c=>c[4]>=0).map(([k,icon,name,cost,stat,label])=>`<button type="button" data-item="${k}" ${genes[stat]>=31||(!unlimited()&&purse.coins<cost)?'disabled':''}>${art(icon)}<span>${name}</span><span class="small">${genes[stat]>=31?label+' is full':`+${label} · 🪙 ${cost}`}</span></button>`).join('')}</div>`;
    const on=(q,f)=>{const n=detail.querySelector(q);if(n)n.onclick=f};
    on('[data-lead]',()=>{battler.party=inside?now:[id,...now].slice(0,6);choosePartner(id);sfx('tap');render()});on('[data-out]',()=>save(now.filter(i=>i!==id)));on('[data-in]',()=>save([...now,id]));
    on('[data-items]',e=>{const list=detail.querySelector('.care-list');list.hidden=!list.hidden;e.currentTarget.setAttribute('aria-expanded',!list.hidden)});on('[data-shut]',()=>{teamPick='';detail.hidden=true});
    detail.querySelectorAll('[data-item]').forEach(x=>x.onclick=()=>{const c=CARE.find(c=>c[0]===x.dataset.item);if(treat(id,c[4],c[3])){sfx('yay');render()}})};
  [a,b].forEach(box=>box.querySelectorAll('[data-pick]').forEach(x=>x.onclick=()=>{show(x.dataset.pick);detail.scrollIntoView({block:'nearest'})}));
  if(teamPick&&have.includes(teamPick))show(teamPick);
}
let kdexGrade=0;
function kdexPage(){
  el('<h1>Kdex</h1>');kmonNav('kdex');const g=kdexGrade||gradeNow(),R=REGION[g],have=new Set(team());
  const forms=[...R.starters,...R.wild,...R.eggs,...R.legends,R.myth,R.champ].flatMap(id=>[...Array(1+(EVOS[id]?EVOS[id].length:0))].map((_,s)=>[id,s]));
  const seen=forms.filter(([id,s])=>knows(id,s)).length,mine=forms.filter(([id,s])=>have.has(id)&&s<=myStage(id)).length;
  const chips=el(`<div class="row chips" role="group" aria-label="Region">${GRADES.map(n=>`<button type="button" data-g="${n}" aria-pressed="${n===g}">Grade ${n}</button>`).join('')}</div>`);
  chips.querySelectorAll('button').forEach(x=>x.onclick=()=>{kdexGrade=+x.dataset.g;render()});
  el(`<p class="sub">${REGIONS[g][0]}: ${mine} yours · ${seen} seen · ${forms.length} to find</p>`);
  const box=el('<section class="card kdetail" hidden></section>');
  const grid=el(`<div class="kgrid small-grid">${forms.map(([id,s],i)=>knows(id,s)?`<button type="button" data-k="${id}" data-s="${s}">${beastIcon(id,'',s)}<b>${kname(id,s)}</b><span>No. ${i+1}${have.has(id)&&s<=myStage(id)?' · ✓':''}</span></button>`:`<div class="unknown"><i>?</i><span>No. ${i+1}</span></div>`).join('')}</div>`);
  grid.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{const id=x.dataset.k,n=+x.dataset.s,b=BEASTS[id],lv=have.has(id)?bLevel(id):Math.max(5,EVO_AT[n]),st=statsOf(id,lv,n,have.has(id)?genesOf(id):undefined);box.hidden=false;
    box.innerHTML=`${beastIcon(id,'',n,true)}<h2>${kname(id,n)}</h2><p>${TYPES[b.type][0]} type${b.boss?' · '+b.boss:''}${EVOS[id]&&n<EVOS[id].length?' · evolves at level '+EVO_AT[n+1]:''}</p><p>Level ${lv}: HP ${st.hp} · Attack ${st.atk} · Defence ${st.def} · Special attack ${st.spa} · Special defence ${st.spd}</p>`;
    box.scrollIntoView({block:'nearest'})});
}
const LEADERS=['Rosa','Milo','Priya','Dex','Nadia','Theo','Imani','Kenji'],CHAMP_NAMES={1:'Juniper',2:'Orion',3:'Frost',4:'Sierra',5:'Volta',6:'Marina',7:'Cyrus',8:'Aurelia'};
/* a leader brings one Kmon at first and three by the end, the ace last; the champion brings four. After you win, they come back stronger */
function gymTeam(g,n){return [{id:LADDERS[g][n][0],level:GYM_LEVEL[n]+(champion(g)?20:0)}]}
const gymSize=(n,level)=>n===CHAMP?[52+level*8,Math.round(7+level*.6)]:[30+n*5+(level-1)*6,Math.round(4+n*.5+level*.5)];
/* who is out in the tall grass: more families with every badge, and the unchosen starters after the champion */
const wildPool=g=>{const R=REGION[g];return [...R.wild.slice(0,5+(battler.beat[g]||0)),...(champion(g)?R.starters.filter(id=>!team().includes(id)):[])]};
function wildLevel(g,id){const k=BEASTS[id].kind;return k==='legend'?46:k==='myth'?52:Math.max(2,Math.min(44,bLevel()+1,GYM_LEVEL[Math.min(battler.beat[g]||0,8)]-1-Math.floor(Math.random()*3)))}
/* the Battle Tower: floor after floor, stronger each time, for champions */
function towerTeam(){const f=battler.floor||1,all=Object.keys(BEASTS).filter(id=>BEASTS[id].grade<=gradeNow()&&BEASTS[id].kind!=='myth'),level=Math.min(100,40+f*3);
  return {grade:gradeNow(),trainer:'tower-'+f,list:[...Array(f%5===0?3:2)].map(()=>({id:pick(all),level}))}}
/* the resting members of the team learn half as much */
function shareXp(n){battler.xps=battler.xps||{};squad().filter(id=>id&&id!==battler.partner).forEach(id=>battler.xps[id]=xpOf(id)+Math.round(n/2))}
/* ---- eggs: each hatches one special Kmon once its task is done ---- */
const trainersBeaten=g=>(battler.beaten||[]).filter(k=>k.startsWith(g+'-')).length;
const eggTasks=g=>[['Earn 3 lesson stars',earned(g),3],['Beat 2 trainers on the map',trainersBeaten(g),2],['Earn 10 lesson stars',earned(g),10]].map(([task,have,need],i)=>({task,have:Math.min(have,need),need,id:REGION[g].eggs[i]}));
function eggShelf(g){
  const waiting=eggTasks(g).filter(e=>!team().includes(e.id));if(!waiting.length)return;
  el('<h2>Eggs</h2>');const shelf=el(`<div class="kgrid">${waiting.map(e=>{const got=team().includes(e.id),ready=e.have>=e.need;return `<div class="card kcard">${got?beastIcon(e.id):`<svg class="beast" viewBox="-60 -90 120 100" aria-hidden="true"><path d="M0-80C30-80 44-36 44-24C44 0 24 8 0 8S-44 0-44-24C-44-36-30-80 0-80Z" fill="#fff7d6" stroke="#1b1233" stroke-width="4"/><path d="M-40-30l16 10l14-14l16 16l14-14l20 6" fill="none" stroke="${TYPES[BEASTS[e.id].type][1]}" stroke-width="7"/></svg>`}<b>${got?BEASTS[e.id].name:'Mystery egg'}</b><span class="small">${got?'Hatched':e.task+': '+e.have+' of '+e.need}</span>${!got&&ready?`<button type="button" class="solid" data-hatch="${e.id}">Hatch!</button>`:''}</div>`}).join('')}</div>`);
  shelf.querySelectorAll('[data-hatch]').forEach(x=>x.onclick=()=>{const id=x.dataset.hatch;battler.friends=[...(battler.friends||[]),id];battler.got={...battler.got,[id]:Math.max(5,bLevel()-2)};battler.genes={...battler.genes,[id]:roll(FLOOR.egg)};meet(id);sfx('jingle');party('jingle');
    x.closest('.kcard').innerHTML=`${beastIcon(id)}<b>${BEASTS[id].name} hatched!</b><span class="small">${potential(genesOf(id))}</span><a class="btn" href="#kteam">See your team</a>`});
}
/* the quest is the heart of the site: one card says who you are with and what comes next */
function questCard(){
  const g=gradeNow(),beat=battler.beat[g]||0,id=battler.partner;
  if(!id){el('<a class="btn solid quest-card" href="#battle"><span><b>Start your quest</b><span>Choose your first Kmon</span></span></a>');return}
  const next=champion(g)?'Battle Tower, rematches and legendaries are open':beat>=GYMS?`Challenge Champion ${CHAMP_NAMES[g]}`:`Next: gym ${beat+1}, Leader ${LEADERS[beat]}`;
  el(`<a class="btn solid quest-card" href="#world">${art('map')}<span><b>Continue your quest</b><span>${kname(id,myStage(id))} · Lv ${bLevel(id)}</span><span>${next}</span></span></a>`);
}
let withKmon=false;
/* time with your Kmon in the shop: treats and play make it stronger */
const CARE=[['shake','shake','Milkshake',15,0,'HP'],['cherry','cherry','Cherry sundae',15,1,'attack'],['cookie','cookie','Warm cookie',15,2,'defence'],['soda','soda','Fizzy soda',15,3,'special attack'],['pie','pie','Berry pie',15,4,'special defence'],['dance','dance','Dance together',0,-1,'XP'],['five','five','High five',0,-1,'XP']];
function kmonCare(){
  const id=battler.partner;if(!id){el('<a class="btn" href="#battle">Choose a Kmon to bring to the shop</a>');return}
  const day=new Date().toDateString();if(!battler.cared||battler.cared.day!==day)battler.cared={day,done:[]};
  const genes=genesOf(id),box=el(`<section class="card care"><h2>Time with ${kname(id,myStage(id))}</h2><div class="care-pal">${beastIcon(id,'',myStage(id),true)}<i aria-hidden="true"></i></div><p>${potential(genes)} · Lv ${bLevel()} · 🪙 <b class="coincount">${unlimited()?'Unlimited':purse.coins}</b></p><p class="small">Treats make one stat stronger for good. Playing gives XP, once a day each.</p><div class="care-list">${CARE.map(([k,icon,name,cost,stat,label])=>{const full=stat>=0&&genes[stat]>=31,used=!cost&&battler.cared.done.includes(k);return `<button type="button" data-care="${k}" ${full||used||(cost&&!unlimited()&&purse.coins<cost)?'disabled':''}>${art(icon)}<span>${name}</span><span class="small">${full?label+' is full':used?'Done today':cost?`+${label} · 🪙 ${cost}`:'+XP · free'}</span></button>`}).join('')}</div><p class="small" aria-live="polite"></p></section>`);
  box.querySelectorAll('[data-care]').forEach(b=>b.onclick=()=>{const [k,icon,,cost,stat,label]=CARE.find(c=>c[0]===b.dataset.care);
    if(cost){if(!unlimited()){purse.coins-=cost;keepPurse()}battler.genes={...battler.genes,[id]:genes.map((v,i)=>i===stat?Math.min(31,v+3):v)}}else{battler.cared.done.push(k);battler.xp+=40+bLevel()*6}
    keepBattle();sfx('yay');const fx=box.querySelector('.care-pal');fx.querySelector('i').innerHTML=art(icon);fx.classList.add('go',k);
    box.querySelectorAll('[data-care]').forEach(x=>x.disabled=true);box.querySelector('[aria-live]').textContent=cost?`${kname(id,myStage(id))} loved it! Its ${label} went up.`:`That was fun! ${kname(id,myStage(id))} gained XP.`;
    const me=run;setTimeout(()=>{if(me===run){const y=scrollY;render();scrollTo(0,y)}},calm.matches?200:1700)});
}
/* ---- the story: Number Energy keeps the world working. You are a Fixer. Each region has its own troublemaker, and the case gets deeper as you grow ---- */
const REGIONS={1:['Counting Meadow','the Muddler','The Muddler has mixed up every pile in the meadow. Nobody can count a thing.'],
  2:['Pattern Woods','the Muddler','The trees used to grow in patterns. Now nothing comes next.'],
  3:['Fraction Falls','Captain Crumb','A river pirate, Captain Crumb, takes the big half of everything and calls it fair.'],
  4:['Decimal Desert','the Dot Bandit','The Dot Bandit slides decimal points at night. Prices, maps and clocks are all wrong.'],
  5:['Voltage Valley','Lady Static','Lady Static is draining the valley’s power and selling it back in smaller parts.'],
  6:['Ratio Reef','the Tide Baron','The Tide Baron rigs every scale in the harbour, so traders lose a little on each deal.'],
  7:['Variable Volcano','the Masked Unknown','Someone signs their pranks with an x. Solve what they leave behind to learn who.'],
  8:['Summit City','the Ledger Thief','Case file: Number Energy is vanishing from the city’s ledger and every clue points to the Muddler. You are not so sure. Collect evidence, question it, and prove who really did it.']};
/* grade 8 is a detective case: each badge turns up one clue */
const CLUES=['The missing amounts are always rounded down.','Every theft is recorded after midnight, when the Muddler was locked up.','A witness saw a silver pen. The Muddler cannot hold a pen.','The totals were changed, but someone forgot to change the averages.','Only two people have keys to the ledger.','One of them was out of the city on three of the nights.','The stolen amounts grow by the same ratio each week. Someone is very careful.','The handwriting matches the city’s trusted bookkeeper, Silas Vane.'];
/* what the Muddler says as the region is won back */
const storyNow=(g,beat)=>{const [,who,trouble]=REGIONS[g],Who=who[0].toUpperCase()+who.slice(1);
  if(champion(g))return g===8?'Case closed. Silas Vane confessed, the ledger balances, and even the Muddler says thank you. Legendary Kmons have returned to the city.':`This land is fixed! ${Who} has fled. Legendary Kmons have returned: look for the glowing shrines.`;
  if(beat===0)return trouble+(g===8?'':' You are the Fixer.')+' Your first gym is waiting.';
  if(g===8)return `<b>Case notes (${Math.min(beat,8)} of 8):</b> ${CLUES.slice(0,beat).map(c=>'<br>• '+c).join('')}`;
  return beat<3?'The Number Energy is returning. Keep going, Fixer.':beat<GYMS?`“A Fixer? How annoying,” says ${who}. “I will just try harder.”`:`All eight badges glow. The champion guards the last of ${who}’s mischief.`};
/* ---- the map: home town, then route and city eight times over, then the champion's hall. A side lane leads back home.
   T scenery, . path, , open ground, g tall grass, w water, B building, 1-8 gym door, C champion, H home, P Kmon centre, S sign, G gate, X Y Z shrines ---- */
const HALL=['TTTTTTTTTTT','TZ,TTCTTgXT','T,,,T.TTggT','TYgg,.,,,gT','Tggg,.,ggTT','TTT,,.,,TTT','TTTT...TTTT','TTTT.TTTTTT'];
const CITY=['TTTTGTTTT.T','T,BB.BB,T.T','T,BN.PB,T.T','T.......T.T','T,S.......T','T,,,.,,,T.T','TTTT.TTTTGT'];
const ROUTES=[
  ['Tggg.,,gT.T','Tggg.,ggT.T','T,,,..ggT.T','TggTT.,,T.T','Tgg,T.TTT.T','Tgg,..,ggT.','T,,,.,gggT.','Twww.,ggTT.','Twww.,,,,T.','T,,,.TT,,T.'],
  ['TTgg.gg,T.T','Tgg,.gggT.T','T.....TTT.T','T.TTggggT.T','T.ggggg,T.T','T..,,TT,T.T','TT...,,,T.T','Tgg,.TggT.T','Tggg.TggT.T','T,,,.,,,T.T'],
  ['T,,,.www,.T','Tggg..wwT.T','TgggT.wwT.T','TTTTT..wT.T','Tww,,g.,T.T','Twwggg.,T.T','Tww,g..,T.T','T,,,..ggT.T','TggT.TggT.T','Tgg,.,,,T.T']];
const HOME=['TTTT.TTTT.T','T,,,.,,,,.T','T,BB......T','T,BH..PB,,T','T,.....,,,T','T,S,.,,ggTT','TTTTTTTTTTT'];
const BIOMES={meadow:{ground:'#9bd86f',path:'#ecd59a',tall:'#4fae45',shade:'#3f8f38',tree:'round',leaf:'#2f9e44',arena:'meadow',name:'Meadow'},
  forest:{ground:'#76b862',path:'#c9a86a',tall:'#2f8f46',shade:'#1d5c2e',tree:'pine',leaf:'#1f7a3d',arena:'woods',name:'Forest'},
  lake:{ground:'#a6dd86',path:'#ecd59a',tall:'#58b96a',shade:'#2f8f5a',tree:'round',leaf:'#2b9a66',arena:'lake',name:'Lakeside'},
  cave:{ground:'#a39282',path:'#c9b59c',tall:'#7f6d5e',shade:'#54463b',tree:'rock',leaf:'#6d625c',arena:'cave',name:'Rocky Pass'},
  beach:{ground:'#f7e3ac',path:'#e6c67e',tall:'#b9b64e',shade:'#8a8a2e',tree:'palm',leaf:'#2f9e44',arena:'beach',name:'Shore'},
  snow:{ground:'#eef6ff',path:'#cbdcee',tall:'#9fc2de',shade:'#6f97bb',tree:'pine',leaf:'#3f7d74',arena:'snow',name:'Snowfield'},
  desert:{ground:'#f3cb80',path:'#dda95a',tall:'#b8923c',shade:'#8a6a22',tree:'cactus',leaf:'#3f9e58',arena:'desert',name:'Dunes'},
  volcano:{ground:'#8a6a66',path:'#bd9a8c',tall:'#d9662e',shade:'#8a3210',tree:'rock',leaf:'#3d3236',arena:'ember',name:'Ember Slopes'}};
/* every region walks through its areas in its own order, but each starts on a grassy plain */
const areaOf=(g,i)=>i===0?'meadow':Object.keys(BIOMES)[1+(i-1+g)%7];
function buildMap(g){
  const rows=[],info=[];const add=(list,area,part,n)=>list.forEach(r=>{rows.push([...r]);info.push({area,part,n})});
  add(HALL,areaOf(g,7),'hall',8);
  for(let i=7;i>=0;i--){add(CITY.map(r=>r.replace('N',i+1)),areaOf(g,i),'city',i);add(ROUTES[(i+g)%ROUTES.length].map(r=>r[0]+((g+i)%2?[...r.slice(1,8)].reverse().join(''):r.slice(1,8))+'T.T'),areaOf(g,i),'route',i)}
  add(HOME,'meadow','home',0);
  return {rows,info};
}
const SIGNS=['Type tip: Water beats Fire, Fire beats Leaf, Leaf beats Water.','A tired Kmon is easier to catch.','Every badge brings new Kmons into the grass.','Win a gym and the lane on the right takes you back home.'];
const placeName=(g,y,info)=>{const {area,part,n}=info[y];return part==='home'?'Hometown':part==='hall'?"Champion's Hall":part==='city'?`${BIOMES[area].name} City · Gym ${n+1}`:`Route ${n+1} · ${BIOMES[area].name}`};
/* the walker: a little trainer seen from the front, back or side, with two steps; or on a bike, legs going round */
function walker(dir,phase,bike){
  const o=full({...pal}),skin=o.kind==='cat'||o.kind==='dog'?o.coat||o.colour||'#e0a878':o.kind==='robot'?o.colour||'#9fb4c8':o.skin,hair=o.hair||'#2b1d16',shirt=o.shirt||'#e64980',ink=OUT,side=dir[0]!==0;
  const line=(d,w,c)=>`<path d="${d}" stroke="${ink}" stroke-width="${w+4}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  const dot_=(x,y,r_,c,w=2.5)=>`<circle cx="${x}" cy="${y}" r="${r_}" fill="${c}" stroke="${ink}" stroke-width="${w}"/>`;
  const step=Math.sin(phase*Math.PI*2),bob=bike?0:-Math.abs(Math.cos(phase*Math.PI*2))*2.5;
  const head=(x,y)=>{const ears=o.kind==='cat'?`<path d="M${x-12} ${y-6}L${x-13} ${y-19}L${x-3} ${y-12}ZM${x+12} ${y-6}L${x+13} ${y-19}L${x+3} ${y-12}Z" fill="${skin}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`:'';
    const cap=`<path d="M${x-13} ${y-4}Q${x-13} ${y-18} ${x} ${y-18}Q${x+13} ${y-18} ${x+13} ${y-4}Z" fill="${shirt}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
    if(dir[1]<0)return ears+dot_(x,y,13,skin)+`<path d="M${x-13} ${y-2}Q${x} ${y+22} ${x+13} ${y-2}Z" fill="${hair}" stroke="${ink}" stroke-width="2.5"/>`+cap;
    const eye=(ex)=>`<ellipse cx="${ex}" cy="${y+2}" rx="2.2" ry="3" fill="${ink}"/>`;
    if(side){const f=dir[0];return ears+dot_(x,y,13,skin)+`<path d="M${x-f*13} ${y-4}q${f*2} 16 ${f*9} 14l${-f*1} -14Z" fill="${hair}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`+cap+`<path d="M${x+f*8} ${y-6}h${f*12}" stroke="${ink}" stroke-width="8" stroke-linecap="round"/><path d="M${x+f*8} ${y-6}h${f*12}" stroke="${shirt}" stroke-width="4" stroke-linecap="round"/>`+eye(x+f*6)}
    return ears+dot_(x,y,13,skin)+cap+eye(x-5)+eye(x+5)+`<path d="M${x-4} ${y+8}q4 3 8 0" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`};
  if(bike){
    if(side){const f=dir[0],a=phase*Math.PI*2,pedal=k=>[32+Math.cos(a+k)*7,50+Math.sin(a+k)*7];
      const wheel=x=>`<circle cx="${x}" cy="50" r="12" fill="#fff" fill-opacity=".6" stroke="${ink}" stroke-width="4"/>`+[0,1,2].map(k=>{const b=a*1.5+k*Math.PI/3;return `<path d="M${x-Math.cos(b)*10} ${50-Math.sin(b)*10}L${x+Math.cos(b)*10} ${50+Math.sin(b)*10}" stroke="#868e96" stroke-width="1.5"/>`}).join('');
      const leg=(k,c)=>{const [px,py]=pedal(k),kx=(32-f*4+px)/2+f*9,ky=(36+py)/2-3;return line(`M${32-f*4} 36L${kx} ${ky}L${px} ${py}`,5,c)+line(`M${px-3} ${py}h6`,3,'#495057')};
      return `<g transform="scale(${f} 1) ${f<0?'translate(-64 0)':''}"></g>`+leg(Math.PI,'#2b3553')+wheel(32-f*18)+wheel(32+f*18)+line(`M${32-f*18} 50L${32-f*6} 37L${32+f*10} 37L32 50L${32-f*6} 37M32 50L${32-f*18} 50M${32+f*18} 50L${32+f*9} 32h${f*6}`,3.5,'#e03131')+line(`M${32-f*10} 35h${f*9}`,4,'#343a40')+line(`M${32-f*4} 34Q${32} 22 ${32+f*3} 20`,12,shirt)+leg(0,'#3b4a63')+line(`M${32+f*1} 24L${32+f*14} 32`,4.5,skin)+head(32+f*5,8+Math.abs(step))}
    const up=dir[1]<0,l=Math.max(0,step)*7,r=Math.max(0,-step)*7,tyre=`<rect x="28" y="38" width="8" height="24" rx="4" fill="#495057" stroke="${ink}" stroke-width="2.5"/>`;
    return tyre+line(`M25 36L22 ${54-l}`,6,'#3b4a63')+line(`M39 36L42 ${54-r}`,6,'#3b4a63')+line('M32 40V28',5,'#e03131')+`<path d="M22 24h20l2 16H20Z" fill="${shirt}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`+line('M23 26L15 32',4.5,skin)+line('M41 26L49 32',4.5,skin)+line('M13 32h38',3,'#343a40')+head(32,13);
  }
  if(side){const f=dir[0],legs=line(`M32 40L${32-step*11} 56h${f*4}`,7,'#2b3553')+line(`M32 40L${32+step*11} 56h${f*4}`,7,'#3b4a63');
    return `<g transform="translate(0 ${bob})">`+line(`M32 27L${32+step*10} 41`,4.5,skin)+legs+`<path d="M23 24Q32 20 41 24L40 43H24Z" fill="${shirt}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${32-f*14-4}" y="25" width="9" height="15" rx="4" fill="#f59f00" stroke="${ink}" stroke-width="2.5"/>`+line(`M32 27L${32-step*10} 41`,4.5,skin)+head(32,13)+'</g>'}
  const a=Math.max(0,step)*7,b=Math.max(0,-step)*7;
  return `<g transform="translate(0 ${bob})">`+line(`M26 40V${56-a}`,7,'#3b4a63')+line(`M38 40V${56-b}`,7,'#3b4a63')+line(`M22 27L17 ${41-b+a*.3}`,4.5,skin)+line(`M42 27L47 ${41-a+b*.3}`,4.5,skin)+`<path d="M21 24Q32 20 43 24L42 43H22Z" fill="${shirt}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`+(dir[1]<0?'<rect x="24" y="26" width="16" height="15" rx="5" fill="#f59f00" stroke="#1b1233" stroke-width="2.5"/>':'')+head(32,13)+'</g>';
}
const chevron=a=>`<svg viewBox="-12 -12 24 24" width="30" height="30" aria-hidden="true"><path d="M-8 4L0-5L8 4" transform="rotate(${a})" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
let worldAt={},walkHeld=null;
function worldPage(){
  if(!battler.partner){location.hash='battle';return}
  const g=arenaGrade&&ladderOpen(arenaGrade)?arenaGrade:gradeNow(),beat=battler.beat[g]||0,W=64,R=REGION[g],VW=9,VH=9,admin=isAdmin();
  const [land]=REGIONS[g];el(`<h1>${land}</h1>`);kmonNav('world');
  /* a new region brings new starters */
  if(!admin&&!R.starters.some(id=>team().includes(id))){
    el(`<section class="card story"><p>${storyNow(g,0)}</p></section>`);el('<h2>Choose your starter for this region</h2>');
    const box=el(`<div class="picks">${R.starters.map(id=>`<button type="button" data-starter="${id}" style="--move:${TYPES[BEASTS[id].type][1]}">${beastIcon(id)}<b>${BEASTS[id].name}</b><span>${TYPES[BEASTS[id].type][0]}</span></button>`).join('')}</div>`);
    box.querySelectorAll('[data-starter]').forEach(x=>x.onclick=()=>{const id=x.dataset.starter;battler.friends=[...(battler.friends||[]),id];battler.got={...battler.got,[id]:5};battler.genes={...battler.genes,[id]:roll(FLOOR.starter)};choosePartner(id);battler.party=[id,...squad().filter(i=>i!==id)].slice(0,6);meet(id);sfx('jingle');render()});return}
  const M=buildMap(g),N=M.rows.length,H=M.rows[0].length,grid=M.rows;
  const done_=champion(g)||admin,legendsIn=R.legends.every(id=>team().includes(id));
  const shrine={X:R.legends[0],Y:R.legends[1],Z:R.myth},shown=c=>done_&&(c!=='Z'||legendsIn||admin)&&!(team().includes(shrine[c])&&!admin);
  grid.forEach(r=>r.forEach((c,x)=>{if('XYZ'.includes(c)&&!shown(c))r[x]=','}));
  const find=c=>{for(let y=N-1;y>=0;y--){const x=grid[y].indexOf(c);if(x>=0)return [x,y]}};
  const home=find('H'),start=[home[0]+1,home[1]+1];
  battler.pos=battler.pos||{};let at=battler.pos[g]||start;if(!grid[at[1]]||'TBwG'.includes(grid[at[1]][at[0]]))at=start;
  /* trainers: two on every route, standing on open ground beside the road */
  const NAMES=['Sam','Ana','Beep','Luca','Zoe','Nico','Maya','Omar','Lily','Raj','Tess','Hugo','Ivy','Kofi','Mina','Theo'],LINES=['My Kmon has been training all week!','You walked past my favourite spot. Battle!','I never lose on this route. Well, rarely.','Show me what your team can do!'];
  const folk=[];for(let i=0;i<8;i++){const spots=[];grid.forEach((r,y)=>{if(M.info[y].part==='route'&&M.info[y].n===i)r.forEach((c,x)=>{if(c===','&&x<8)spots.push([x,y])})});[0,1].forEach(k=>{if(!spots.length)return;const t=i*2+k;folk.push({i:t,name:NAMES[t],line:LINES[(g+t)%4],at:spots[(g*7+t*11)%spots.length],shirt:['#4263eb','#f76707','#0ca678','#ae3ec9'][t%4],hair:['#2b1d16','#a9541a','#e8b84a','#141414'][(t+g)%4]})})}
  const beaten=t=>(battler.beaten||[]).includes(g+'-'+t.i);
  /* ---- scenery ---- */
  const tree=(k,X,Y,leaf)=>{const cx=X+32;return {round:`<ellipse cx="${cx}" cy="${Y+57}" rx="22" ry="6" fill="#0002"/><path d="M${cx-5} ${Y+56}V${Y+38}h10v18Z" fill="#8a5a2b" stroke="${OUT}" stroke-width="3"/><path d="M${cx} ${Y+2}c18-2 28 10 24 21c10 8 4 25-12 22c-6 7-18 7-24 0c-16 3-22-14-12-22c-4-11 6-23 24-21Z" fill="${leaf}" stroke="${OUT}" stroke-width="3"/><path d="M${cx-15} ${Y+17}q8-9 18-8M${cx+6} ${Y+29}q8 0 11 7" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    pine:`<ellipse cx="${cx}" cy="${Y+58}" rx="20" ry="6" fill="#0002"/><rect x="${cx-4}" y="${Y+46}" width="8" height="12" fill="#6b4423"/><path d="M${cx} ${Y+1}L${cx+16} ${Y+22}H${cx+9}L${cx+23} ${Y+38}H${cx+15}L${cx+29} ${Y+52}H${cx-29}L${cx-15} ${Y+38}H${cx-23}L${cx-9} ${Y+22}H${cx-16}Z" fill="${leaf}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`,
    palm:`<path d="M${cx-3} ${Y+60}Q${cx+8} ${Y+38} ${cx} ${Y+18}" stroke="#8a5a2b" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${cx} ${Y+20}q-26-10-30 12q14-12 30-12q-20-22-30-8q18-2 30 8q2-26 22-18q-16 2-22 18q22-14 30 8q-14-12-30-8Z" fill="${leaf}" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/>`,
    cactus:`<path d="M${cx-7} ${Y+60}V${Y+40}h-8q-7 0-7-8V${Y+24}h9v8h6V${Y+14}q7-12 14 0v26h6v-9h9v11q0 7-8 7h-7v11Z" fill="${leaf}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`,
    rock:`<ellipse cx="${cx}" cy="${Y+56}" rx="28" ry="7" fill="#0002"/><path d="M${X+6} ${Y+54}L${X+14} ${Y+22}L${X+30} ${Y+10}L${X+50} ${Y+18}L${X+60} ${Y+54}Z" fill="${leaf}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/><path d="M${X+16} ${Y+24}L${X+30} ${Y+14}L${X+34} ${Y+30}Z" fill="#fff" opacity=".25"/>`}[k]};
  const house=(X,Y,roof,mark)=>`<path d="M${X+6} ${Y+60}V${Y+30}H${X+58}V${Y+60}Z" fill="#fff4e0" stroke="${OUT}" stroke-width="3"/><path d="M${X} ${Y+34}L${X+32} ${Y+4}L${X+64} ${Y+34}Z" fill="${roof}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/><path d="M${X+23} ${Y+60}V${Y+42}a9 9 0 0 1 18 0V${Y+60}Z" fill="#5c3b1e" stroke="${OUT}" stroke-width="2.5"/><text x="${X+32}" y="${Y+31}" text-anchor="middle" font-size="17" font-weight="900" fill="#fff" stroke="${OUT}" stroke-width="3" paint-order="stroke">${mark}</text>`;
  const tile=(x,y)=>{const c=grid[y][x],X=x*W,Y=y*W,info=M.info[y],B=BIOMES[info.area],town=info.part==='city'||info.part==='home',h=(x*7+y*13)%11;
    let s=`<rect x="${X}" y="${Y}" width="${W+1}" height="${W+1}" fill="${B.ground}"/>`;
    if(h<3)s+=`<path d="M${X+12+h*11} ${Y+40-h*9}l4-9l3 9l4-7l1 8" stroke="${B.shade}" stroke-opacity=".55" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    if(info.area==='meadow'&&h===5&&c===',')s+=`<g fill="#fff" transform="translate(${X+40} ${Y+22})"><circle cx="-5" r="4"/><circle cx="5" r="4"/><circle cy="-5" r="4"/><circle cy="5" r="4"/><circle r="3" fill="#ffd43b"/></g>`;
    const road=a=>'.GH1234567 8CPS'.includes(a);
    if(road(c)){const n=(dx,dy)=>road((grid[y+dy]||[])[x+dx]||'T'),fill=town?'#e8e4dc':B.path;s+=`<rect x="${X+(n(-1,0)?0:8)}" y="${Y+(n(0,-1)?0:8)}" width="${W-(n(-1,0)?0:8)-(n(1,0)?0:8)+1}" height="${W-(n(0,-1)?0:8)-(n(0,1)?0:8)+1}" rx="${town?4:12}" fill="${fill}"/>`+(town?`<path d="M${X+2} ${Y+32}h60M${X+32} ${Y+2}v60" stroke="#c9c3b6" stroke-width="2"/>`:`<circle cx="${X+18+h*2}" cy="${Y+24+h}" r="2.5" fill="#0002"/><circle cx="${X+44-h}" cy="${Y+46-h*2}" r="2" fill="#0002"/>`)}
    if(c==='T')s+=town&&h<4?tree('round',X,Y,B.leaf):tree(B.tree,X,Y,B.leaf);
    if(c==='g')s+=[[10,26],[32,22],[54,28],[20,46],[44,48],[8,60],[32,62],[56,58]].map(([a,b])=>`<path d="M${X+a-10} ${Y+b}q1-12 5-20q2 8 4 11q1-14 4-19q3 8 3 18q3-5 6-9q0 12-2 19Z" fill="${B.tall}" stroke="${B.shade}" stroke-width="2" stroke-linejoin="round"/>`).join('');
    if(c==='w')s+=`<rect x="${X}" y="${Y}" width="${W+1}" height="${W+1}" fill="#4dabf7"/><path d="M${X+8} ${Y+22}q8-7 16 0t16 0M${X+24} ${Y+46}q8-7 16 0t16 0" stroke="#d0ecff" stroke-width="3.5" fill="none" stroke-linecap="round"><animate attributeName="opacity" values="1;.3;1" dur="${2+h%3}s" repeatCount="indefinite"/></path>`;
    if(c==='B')s+=house(X,Y,['#74c0fc','#b197fc','#63e6be','#ffa8a8'][(x+info.n)%4],'');
    if(/[1-8]/.test(c))s+=house(X,Y,+c-1<=beat||admin?BADGES[+c-1]:'#868e96',+c<=beat?'★':'GYM '+c);
    if(c==='C')s+=`<path d="M${X-10} ${Y+62}V${Y+12}h14v10h14v-18h28v18h14v-10h14v50Z" fill="${beat>=GYMS||admin?'#b197fc':'#adb5bd'}" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/><path d="M${X+20} ${Y+62}v-16a12 12 0 0 1 24 0v16Z" fill="#3b2a1a"/><path d="M${X+20} ${Y+30}l2-14l6 8l4-12l4 12l6-8l2 14Z" fill="#ffd43b" stroke="${OUT}" stroke-width="2"/>`;
    if(c==='H')s+=house(X,Y,'#ff922b','HOME');
    if(c==='P')s+=house(X,Y,'#fa5252','')+`<path d="M${X+28} ${Y+16}h8v6h6v8h-6v6h-8v-6h-6v-8h6Z" fill="#fff" stroke="${OUT}" stroke-width="2"/>`;
    if(c==='S')s+=`<rect x="${X+29}" y="${Y+34}" width="7" height="24" fill="#8a5a2b" stroke="${OUT}" stroke-width="2"/><rect x="${X+12}" y="${Y+12}" width="40" height="26" rx="4" fill="#d9a066" stroke="${OUT}" stroke-width="3"/><path d="M${X+19} ${Y+21}h26M${X+19} ${Y+29}h18" stroke="${OUT}" stroke-width="3"/>`;
    if(c==='G'&&!open_(x,y))s+=`<path d="M${X+2} ${Y+26}h60M${X+2} ${Y+42}h60" stroke="${OUT}" stroke-width="11"/><path d="M${X+2} ${Y+26}h60M${X+2} ${Y+42}h60" stroke="#ffd43b" stroke-width="6"/><path d="M${X+8} ${Y+14}v44M${X+56} ${Y+14}v44" stroke="${OUT}" stroke-width="9" stroke-linecap="round"/>`;
    if('XYZ'.includes(c))s+=`<circle cx="${X+32}" cy="${Y+32}" r="28" fill="url(#fx-${BEASTS[shrine[c]].type})"><animate attributeName="r" values="24;31;24" dur="1.6s" repeatCount="indefinite"/></circle><path d="M${X+32} ${Y+10}L${X+46} ${Y+34}L${X+32} ${Y+58}L${X+18} ${Y+34}Z" fill="${TYPES[BEASTS[shrine[c]].type][1]}" stroke="${OUT}" stroke-width="3"/>`;
    return s};
  const wheeler=()=>(beat>=1||admin)&&!battler.walk;
  const swim=(beat>=3||admin)&&squad().find(id=>BEASTS[id].type==='water');
  const gateOpen=y=>admin||beat>=M.info[y].n+1;
  function open_(x,y){const c=grid[y]&&grid[y][x];if(!c)return false;if(c==='G')return gateOpen(y);return !(swim?'TBS':'TBwS').includes(c)&&!folk.some(t=>!beaten(t)&&t.at[0]===x&&t.at[1]===y)}
  const person=t=>`<g transform="translate(${t.at[0]*W} ${t.at[1]*W})" data-folk="${t.i}"><ellipse cx="32" cy="58" rx="17" ry="5" fill="#0003"/>${(()=>{const keep={...pal};pal={...pal,kind:'boy',skin:['#c98b62','#8d5a3b','#f1c9a5'][t.i%3],hair:t.hair,shirt:t.shirt};const a=walker([0,1],.25,false);pal=keep;return a})()}${beaten(t)?'':'<g transform="translate(52 6)"><circle r="11" fill="#fff" stroke="#1b1233" stroke-width="3"/><path d="M0-6v7M0 5v1" stroke="#c92a2a" stroke-width="4" stroke-linecap="round"/></g>'}</g>`;
  const stage=el(`<div class="world"><svg viewBox="0 0 ${VW*W} ${VH*W}" role="application" aria-label="Map. Use the arrow keys to walk." tabindex="0"><g class="tiles"></g><g class="folk"></g><g class="hero-on"><ellipse cx="32" cy="58" rx="18" ry="6" fill="#0003"/><g class="step"></g></g></svg>
    <span class="wplace" aria-live="polite"></span><div class="wtools">${beat>=1||admin?`<button type="button" data-bike aria-pressed="${!battler.walk}" aria-label="Bike ${battler.walk?'off':'on'}">${art('bike')}<small>${battler.walk?'Off':'On'}</small></button>`:''}<button type="button" data-map aria-label="Open the world map">${art('map')}<small>Map</small></button></div>
    <div class="wbox" role="status" hidden></div><div class="wmap" hidden></div></div>`);
  const pad=el(`<div class="dpad" role="group" aria-label="Walk"><button type="button" data-d="0,-1" aria-label="Up">${chevron(0)}</button><button type="button" data-d="-1,0" aria-label="Left">${chevron(-90)}</button><button type="button" data-d="1,0" aria-label="Right">${chevron(90)}</button><button type="button" data-d="0,1" aria-label="Down">${chevron(180)}</button></div>`);
  if(champion(g)||admin)el(`<div class="row"><a class="btn solid" href="#tower">${art('tower')}Battle Tower · floor ${battler.floor||1}</a></div>`);
  el(`<section class="card story"><p>${storyNow(g,beat)}</p></section>`);
  const svg=stage.querySelector('svg'),who=svg.querySelector('.hero-on'),body=svg.querySelector('.step'),tiles=svg.querySelector('.tiles'),folkG=svg.querySelector('.folk'),box=stage.querySelector('.wbox'),where=stage.querySelector('.wplace'),mine=run;
  let queue=[],moving=false,dir=[0,1],phase=0,drawnAt=-99,view=[0,0],talking=false;
  const say=(text,label,go)=>{box.hidden=!text;box.innerHTML=text?`<p>${text}</p>${label?`<button type="button" class="solid">${label}</button>`:''}`:'';const b=box.querySelector('button');if(b)b.onclick=go;else if(text){clearTimeout(box.t);box.t=setTimeout(()=>{box.hidden=true},3200)}};
  const paint=y0=>{if(y0===drawnAt)return;drawnAt=y0;let s='';for(let y=Math.max(0,y0-1);y<Math.min(N,y0+VH+2);y++)for(let x=0;x<H;x++)s+=tile(x,y);tiles.innerHTML=s;folkG.innerHTML=folk.filter(t=>t.at[1]>=y0-2&&t.at[1]<=y0+VH+2).map(person).join('')};
  const pose_=()=>{body.innerHTML=walker(dir,phase,wheeler())};
  const place=(x,y)=>{who.setAttribute('transform',`translate(${x*W} ${y*W-4})`);view=[Math.max(0,Math.min(H-VW,x-(VW-1)/2)),Math.max(0,Math.min(N-VH,y-VH/2))];paint(Math.floor(view[1]));svg.setAttribute('viewBox',`${view[0]*W} ${view[1]*W} ${VW*W} ${VH*W}`)};
  const showPlace=()=>{where.textContent=placeName(g,at[1],M.info)};
  place(...at);pose_();showPlace();
  /* the moment a wild one finds you: the grass shakes, the screen flashes, and shutters close on the battle */
  const encounter=(words,to,grass)=>{talking=true;box.hidden=true;const fx=document.createElement('div');fx.className='wfx';
    const cx=(at[0]+.5-view[0])/VW*100,cy=(at[1]+.5-view[1])/VH*100;
    fx.innerHTML=`<div class="wat" style="left:${cx}%;top:${cy}%">${grass?'<svg class="rustle" viewBox="0 0 64 40"><path d="M4 40q2-22 8-30q3 12 6 16q2-20 8-26q5 12 5 26q4-22 11-26q2 14 2 24q5-14 14-18q-4 16-2 34Z" fill="#3f9e45" stroke="#1d5c2e" stroke-width="3" stroke-linejoin="round"/></svg>':''}<b>!</b></div><div class="wflash"></div><div class="wbars">${'<i></i>'.repeat(8)}</div><p class="${cy>55?'hi':''}">${words}</p>`;
    stage.append(fx);sfx('jingle');setTimeout(()=>{if(mine===run)location.hash=to},calm.matches?500:1700)};
  const door=c=>/[1-8CXYZ]/.test(c),beside=c=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>(grid[at[1]+dy]||[])[at[0]+dx]===c);
  const stop=()=>{queue=[];walkHeld=null};
  const arrive=()=>{const c=grid[at[1]][at[0]],info=M.info[at[1]];worldAt[g]=at;battler.pos[g]=at;keepBattle();showPlace();
    if(/[1-8C]/.test(c)){const n=c==='C'?CHAMP:+c-1;stop();if(n<=beat||admin){say(n===CHAMP?'The champion awaits!':'Entering gym '+(n+1)+'…');location.hash=`battle-${g}-${n}`}else say(`That door is locked. Win gym ${beat+1} first.`);return true}
    if('XYZ'.includes(c)){stop();sfx('jingle');meet(shrine[c]);battler.area='sky';encounter('Something powerful is here…',`wild-${g}-${shrine[c]}`);return true}
    const seen_=folk.find(t=>!beaten(t)&&(t.at[0]===at[0]&&Math.abs(t.at[1]-at[1])<=3||t.at[1]===at[1]&&Math.abs(t.at[0]-at[0])<=3));
    if(seen_){stop();talking=true;sfx('jingle');
      /* they spot you, walk up, and speak */
      const d=[Math.sign(at[0]-seen_.at[0]),Math.sign(at[1]-seen_.at[1])],to=[at[0]-d[0],at[1]-d[1]],node=folkG.querySelector(`[data-folk="${seen_.i}"]`),from=seen_.at,t0=performance.now(),ms=calm.matches?0:600;
      const talk=()=>say(`<b>${seen_.name}:</b> “${seen_.line}”`,'Battle '+seen_.name,()=>{battler.area=BIOMES[info.area].arena;keepBattle();location.hash=`trainer-${g}-${seen_.i}`});
      const come=now=>{if(mine!==run)return;const k=ms?Math.min(1,Math.max(0,now-t0-250)/ms):1;node&&node.setAttribute('transform',`translate(${(from[0]+(to[0]-from[0])*k)*W} ${(from[1]+(to[1]-from[1])*k)*W-Math.abs(Math.sin(k*9))*4})`);if(k<1)return requestAnimationFrame(come);talk()};requestAnimationFrame(come);return true}
    if(c==='P'){say('Welcome to the Kmon Centre! Your team is rested and ready.');sfx('jingle')}
    else if(c==='H'){say('Home sweet home.');sfx('jingle')}
    else if(beside('S'))say(SIGNS[(g+info.n)%SIGNS.length]);
    if((c==='g'&&Math.random()<(wheeler()?.09:.14))||(c==='w'&&Math.random()<.12)){stop();const pool=routePool(g,info.n),water=pool.filter(i=>BEASTS[i].type==='water'),id=c==='w'&&water.length?pick(water):pick(pool);say('A wild Kmon appeared!');sfx('jingle');meet(id);battler.area=BIOMES[info.area].arena;keepBattle();encounter('A wild Kmon appeared!',`wild-${g}-${id}`,c==='g');return true}
    return false};
  const walk=()=>{if(moving||talking||mine!==run)return;if(!queue.length&&walkHeld)queue=[walkHeld];if(!queue.length){phase=0;pose_();return}
    const [dx,dy]=queue.shift(),to=[at[0]+dx,at[1]+dy];dir=[dx,dy];
    if(!open_(...to)){if((grid[to[1]]||[])[to[0]]==='G')say(`A guard: “Win gym ${M.info[to[1]].n+1} and I will open the way.”`);stop();phase=0;pose_();return}
    moving=true;box.hidden=true;const from=at,t0=performance.now(),bike=wheeler(),ms=calm.matches?0:bike?150:270,p0=phase;sfx('tap');
    const frame=now=>{if(mine!==run)return;const k=ms?Math.min(1,(now-t0)/ms):1;place(from[0]+dx*k,from[1]+dy*k);phase=(p0+k*(bike?1:.5))%1;pose_();if(k<1)return requestAnimationFrame(frame);at=to;moving=false;if(!arrive())walk()};requestAnimationFrame(frame)};
  const step=(dx,dy)=>{talking=false;queue=[[dx,dy]];walk()};
  pad.querySelectorAll('button').forEach(b=>{const d=b.dataset.d.split(',').map(Number);
    b.onpointerdown=e=>{e.preventDefault();walkHeld=d;talking=false;queue=[d];walk()};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{walkHeld=null};
    b.onclick=e=>{if(!e.detail)step(...d)}});
  svg.onkeydown=e=>{const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(d){e.preventDefault();step(...d)}};
  /* tap a square: walk there by the shortest way */
  svg.onclick=e=>{const r=svg.getBoundingClientRect(),goal=[Math.floor(view[0]+(e.clientX-r.left)/r.width*VW),Math.floor(view[1]+(e.clientY-r.top)/r.height*VH)];if(!open_(...goal))return;talking=false;
    const key=p=>p.join(),from={[key(at)]:null},q=[at];while(q.length){const p=q.shift();if(key(p)===key(goal))break;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const n=[p[0]+dx,p[1]+dy];if(open_(...n)&&!(key(n) in from)&&(!door(grid[n[1]][n[0]])||key(n)===key(goal))){from[key(n)]=[p,[dx,dy]];q.push(n)}})}
    const path=[];let k=key(goal);while(from[k]){path.unshift(from[k][1]);k=key(from[k][0])}queue=path;walk()};
  const bike=stage.querySelector('[data-bike]');if(bike)bike.onclick=()=>{battler.walk=!battler.walk;keepBattle();bike.setAttribute('aria-pressed',!battler.walk);bike.setAttribute('aria-label','Bike '+(battler.walk?'off':'on'));bike.querySelector('small').textContent=battler.walk?'Off':'On';sfx('tap');pose_()};
  /* the world map: the whole journey, bottom to top, with a mark where you are */
  const panel=stage.querySelector('.wmap');
  stage.querySelector('[data-map]').onclick=()=>{const here=M.info[at[1]],stops=[['home',0,'Hometown'],...[...Array(8)].flatMap((_,i)=>[['route',i,`Route ${i+1} · ${BIOMES[areaOf(g,i)].name}`],['city',i,`${BIOMES[areaOf(g,i)].name} City${beat>i?' ★':''}`]]),['hall',8,"Champion's Hall"]];
    const y=k=>820-k*46,px=k=>k%4<2?70+(k%4)*50:220-(k%4-2)*50;
    panel.innerHTML=`<button type="button" class="wclose" aria-label="Close the map">✕</button><h2>${REGIONS[g][0]}</h2><svg viewBox="0 0 360 860" role="img" aria-label="World map. You are at ${placeName(g,at[1],M.info)}."><path d="M${stops.map((_,k)=>px(k)+' '+y(k)).join('L')}" fill="none" stroke="#a98f5c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 14"/>${stops.map(([part,n,name],k)=>{const B=BIOMES[part==='home'?'meadow':areaOf(g,Math.min(n,7))],open=admin||n<=beat,mine_=here.part===part&&(part==='home'||part==='hall'||here.n===n);return `<g opacity="${open?1:.45}"><circle cx="${px(k)}" cy="${y(k)}" r="${part==='route'?11:17}" fill="${part==='route'?B.tall:B.ground}" stroke="${OUT}" stroke-width="3"/><text x="${px(k)+28}" y="${y(k)+5}" font-size="14" font-weight="${mine_?900:600}" fill="${OUT}">${name}</text></g>${mine_?`<path d="M${px(k)-42} ${y(k)-8}l20 8l-20 8Z" fill="#fa5252" stroke="${OUT}" stroke-width="2"/>`:''}`}).join('')}</svg>`;
    panel.hidden=false;panel.scrollTop=Math.max(0,panel.scrollHeight*(y(Math.max(0,stops.findIndex(([part,n])=>here.part===part&&(part==="home"||part==="hall"||here.n===n))))/860)-panel.clientHeight/2);panel.querySelector('.wclose').onclick=()=>{panel.hidden=true}};
}
/* who lives on each route: a different handful on every one, more of them the further you go */
const routePool=(g,i)=>{const R=REGION[g];return [...new Set([0,1,2,3].map(k=>R.wild[(i*2+k)%R.wild.length])),...(champion(g)?R.starters.filter(id=>!team().includes(id)):[])]};
/* a trainer brings two of the Kmons that live in this land */
function trainerTeam(g,i){const pool=wildPool(g),level=Math.max(2,Math.min(bLevel(),GYM_LEVEL[Math.min(battler.beat[g]||0,8)]-2));return {grade:gradeNow(),trainer:g+'-'+i,list:[0,1].map(k=>({id:pool[(i*2+k+1)%pool.length],level}))}}
/* ---- friend battles. A code carries grade and team only, never a name. A grown-up adds the friend. ---- */
const levelCap=(a,b)=>15+5*Math.min(a,b);
const teamCode=()=>`KM${gradeNow()}-${squad().map(id=>id.split('~')[0]+'.'+bLevel(id)).join('_')}`;
function readTeam(text){
  const m=/^KM([1-8])-([a-z]+\.\d{1,3}(?:_[a-z]+\.\d{1,3}){0,5})$/i.exec(String(text).trim());if(!m)return null;
  const list=m[2].toLowerCase().split('_').map(x=>{const [id,lv]=x.split('.');return {id,level:Math.max(1,Math.min(100,+lv))}});
  return list.every(x=>Object.hasOwn(BEASTS,x.id))?{grade:+m[1],list}:null;
}
function versusPage(){
  if(!battler.partner){location.hash='battle';return}
  el('<h1>Friend battle</h1>');kmonNav('versus');
  el(`<section class="card"><h2>Your team code</h2><p>Give this to a friend. It holds your Kmons and grade, not your name.</p><p class="code"><b>${teamCode()}</b></p><button type="button" data-copy>Copy</button></section>`).querySelector('[data-copy]').onclick=e=>{navigator.clipboard&&navigator.clipboard.writeText(teamCode()).then(()=>e.target.textContent='Copied',()=>{})};
  const add=el('<section class="card"><h2>Add a friend</h2><form class="row"><input name="code" aria-label="Friend\'s team code" placeholder="Friend\'s code" required autocomplete="off"><button>Add friend</button></form><p aria-live="polite"></p><div></div></section>');
  add.querySelector('form').onsubmit=e=>{e.preventDefault();const code=e.target.code.value.trim(),msg=add.querySelector('p');if(!readTeam(code)){msg.textContent='That code did not work. Check it and try again.';return}
    grownUp(add.lastElementChild,()=>{battler.pals=[...(battler.pals||[]).filter(c=>c!==code),code].slice(-8);keepBattle();render()})};
  (battler.pals||[]).forEach((code,i)=>{const t=readTeam(code);if(!t)return;const cap=levelCap(gradeNow(),t.grade);
    const c=el(`<section class="card"><h2>Friend ${i+1} · grade ${t.grade}</h2><div class="row">${t.list.map(x=>beastIcon(x.id,'mini',stageFor(x.id,Math.min(x.level,cap)))).join('')}</div><p>${t.grade!==gradeNow()?`Mixed grades: every Kmon is capped at level ${cap}.`:`Level cap ${cap}.`}</p><div class="row"><a class="btn solid" href="#versus-${i}">Battle!</a><button type="button">Remove</button></div></section>`);
    c.querySelector('button').onclick=()=>{battler.pals.splice(i,1);keepBattle();render()}});
}
