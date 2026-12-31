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
/* quick shapes strike first, as in the old games */
const SPEED={bird:90,bug:80,fish:75,wisp:72,beast:68,serpent:64,biped:58,orb:52,shell:34,golem:30};
const speedOf=(id,level)=>Math.round((SPEED[BEASTS[id].shape]||60)*(1+level/100))+(EVOS[id]?stageFor(id,level)*4:0);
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
const HOWTO=['Walk the map. Tall grass hides wild Kmons.','In battle, pick a move and answer its question. Right answers hit.','To make friends with a wild Kmon, share treats. A tired one warms up faster.','Win the 8 gyms in order, then beat the champion.','Lessons, games and treats in the shop all make your Kmons stronger.'];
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
  const b=el(rest.length?`<div class="kgrid small-grid">${rest.map(card).join('')}</div>`:'<p class="sub">Win gyms and befriend wild Kmons to fill this up.</p>');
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
const LEADERS=['Rosa','Milo','Priya','Dex','Nadia','Theo','Imani','Kenji'],CHAMP_NAMES={1:'Juniper',2:'Orion',3:'Frost',4:'Sierra',5:'Volta',6:'Marina',7:'Cyrus',8:'Reina'};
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
  const next=champion(g)?'Battle Tower, rematches and legendaries are open':beat>=GYMS?`Challenge Champion ${CHAMP_NAMES[g]}`:`Next: gym ${beat+1}, Leader ${g===8&&beat===0?'Rin':LEADERS[beat]}`;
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
  8:['Summit City','the Ledger Editor','Case file: Number Energy is vanishing from the city’s ledger and every clue points to the Muddler. You are not so sure. Collect evidence, question it, and prove who really did it.']};
/* grade 8 is a detective case: each badge turns up one clue */
const CLUES=['Energy drops below zero after midnight. It happened every night that week, while Pip was grounded at home.','The missing amounts are always rounded down. That is careful, not messy.','Someone saw a silver pen. Every Ledger Ring clerk carries one.','The totals were changed but the median was not, so the station board looked fine.','The missing amounts grow by the same ratio every week. That is a plan.','One person made every change. Only two people hold keys: Silas and the Champion.','The Champion was too far away to make three of the changes.','The handwriting matches Silas Vane, and only him.'];
/* each grade's story: who is behind it, how it opens, a hint about the legend after each badge, and how it ends.
   {A} and {B} are the region's two legendary Kmons, {M} its mythical one. Beat the eight gyms, then the champion, then go and find the legends. */
const STORY={
 1:{crew:'the Muddle Bunch',open:['Welcome to Counting Meadow! Here every flower, stone and Kmon used to be easy to count.','Last night the Muddler and his Muddle Bunch mixed up every pile. Now nobody knows how many of anything there is.','Old stories say {A} keeps count of the whole meadow. It has not been seen since the muddle began.','Win eight gym badges, face the champion, and find out what the Muddler is really after. Your Kmon goes with you!'],
   hints:['A farmer found a giant footprint. She counted the toes twice.','The Muddle Bunch keep asking where the old counting stone is.','A grandpa says {A} sleeps when numbers are muddled.','Someone saw two lights over the north hill: {A} and {B}?','The Muddler wrote a note: “Catch the counter, and nobody can ever check me.”','The counting stone is glowing again, one badge at a time.','The Bunch have built a huge net. It is just the size of a legend.','The Muddler waits at the last gym. Stop the net before he uses it!'],end:'The net is torn, the piles are sorted, and the Muddler says sorry. Three glowing shrines have appeared.'},
 2:{crew:'the Muddle Bunch',open:['The trees of Pattern Woods grow in patterns: tall, short, tall, short.','The Muddler is back, and now nothing comes next. Paths loop and the birds have lost their songs.','The woods have a guardian, {A}, who hums the first pattern. The humming has stopped.','Win eight badges and bring the song back.'],
   hints:['You hear two notes of a tune, then silence.','Carvings on a tree show {A} beside a great drum.','A child says the drum is hidden where the pattern never breaks.','The Muddler is collecting echoes in jars.','With every jar, {B} gets restless.','The third note of the song came back today.','The Muddler wants to play the drum himself and rewrite every pattern.','The last gym holds the drum. Get there first!'],end:'The song is whole again. Deep in the woods, three shrines begin to hum.'},
 3:{crew:'the Crumb Crew',open:['Fraction Falls feeds everyone along the river, and everything is shared fairly.','Then Captain Crumb and his Crumb Crew sailed in. They take the big half of everything and call it fair.','The river spirit {A} once made sure every share was equal. The Crew have locked away its pearl.','Win eight badges and make things fair again.'],
   hints:['A fisher saw half a glowing pearl under the falls.','The Crew are cutting a treasure map into pieces. Each one kept a part.','{A} only wakes when the two halves meet.','A torn page shows {B} guarding the far bank.','Captain Crumb wants the pearl whole, all for himself.','You now hold three quarters of the map.','The Crew’s ship is heading to the last gym with the pearl.','Captain Crumb waits there. Take back everyone’s share!'],end:'The pearl is back in the river and the Crew are washing dishes to repay everyone. Three shrines rise from the water.'},
 4:{crew:'the Point Gang',open:['In Decimal Desert, traders cross the sand with careful prices and careful maps.','The Dot Bandit and the Point Gang slide decimal points at night. 1.5 becomes 15. Travellers walk ten times too far.','Legend says {A} can put any point back, but it lies buried under the dunes.','Win eight badges and set the points straight.'],
   hints:['A compass spins whenever you stand near one certain dune.','The Point Gang are buying every old map.','A trader hums about {A}, asleep under 100 steps of sand. Or is it 10.0?','The Bandit drinks from a golden flask that never seems to empty.','A drawing shows {B} circling above the buried gate.','One tiny point in an old inscription changes everything.','The Gang have found the gate and are digging.','The Bandit holds the last gym. Stop the digging!'],end:'Every point is back in place. The sand has cleared from three shrines.'},
 5:{crew:'Static Co.',open:['Voltage Valley lights every home with shared power.','Lady Static and Static Co. are draining it and selling it back in smaller parts, for more money.','Engineers once built the valley around {A}, a Kmon that stores a whole storm. Static Co. want to plug it in.','Win eight badges and keep the lights on for everyone.'],
   hints:['The meter readings jump every time thunder rolls.','Static Co. trucks are heading to the old dam.','A worker says {A} is asleep inside the first generator.','Lady Static’s bills do not add up: she sells more than she takes.','{B} was seen chasing the trucks.','A huge battery is being built, big enough to hold a legend.','The battery is nearly full. Time is short.','Lady Static runs the last gym. Pull the plug!'],end:'The battery is off and power is fair again. Three shrines crackle to life.'},
 6:{crew:'the Tide Company',open:['Ratio Reef is a busy harbour where one fish is always worth two shells.','The Tide Baron has rigged every scale, so traders lose a little on each deal.','Only {A} knows the true balance of the sea. The Baron has been hunting it for years.','Win eight badges and bring fair trade back.'],
   hints:['A scale reads heavier at high tide than at low tide.','The Tide Company weigh their nets with secret stones.','A sailor swears {A} surfaces when two sides balance exactly.','The Baron’s ledger shows 3 parts in for every 2 parts out.','{B} has been guarding the reef gate alone.','A submarine is being loaded with giant weights.','The Baron means to tip the whole sea his way.','The Baron commands the last gym. Balance the scales!'],end:'The scales are true and the harbour cheers. Three shrines shine under the waves.'},
 7:{crew:'the X Society',open:['Variable Volcano has always been full of puzzles. Lately they have turned nasty.','Someone signs each prank with an x. Their followers call themselves the X Society.','They are solving their way towards {A}, sealed in the mountain by an equation nobody has finished.','Win eight badges, solve what they leave behind, and learn who x is.'],
   hints:['A note: “x + 4 = the door you want.”','The Society only meet on nights the mountain rumbles.','Old carvings say {A} is balanced: change one side, change the other.','The leader writes with their left hand.','{B} flew from the crater, as if warning someone.','The equation on the seal has only one unknown left.','You know the handwriting. It is the friendly map seller.','x waits at the last gym. Solve them before they solve the seal!'],end:'x is unmasked: the map seller only wanted someone clever to play with. Three shrines glow on the mountain.'},
 8:{crew:'the Ledger Ring',open:['Summit City runs on Number Energy, and every unit is written in the city ledger.','Now it is vanishing. The city blames the Muddler. You are not so sure.','An old seal in the record hall shows {A}, keeper of true accounts, and it has gone dim.','Each gym has seen something. Win eight badges, collect the evidence, and prove who really did it.'],
   hints:CLUES,end:'Case closed. Silas Vane confessed, the ledger balances, and even the Muddler says thank you. Three shrines light the summit.'}};
/* the legend is shown at the start, out of reach: the villain holds the key */
const opening=g=>[...STORY[g].open.slice(0,-1),`This is ${RIVALS[g]}, your rival. “I picked the Kmon that beats yours,” ${RIVALS[g]} grins. “Find me on the road, if you dare.”`,`By your house stands a sealed shrine. {A} sleeps inside. The Seal Key that opens it is held by ${STORY[g].crew}, at the eighth gym.`,STORY[g].open[STORY[g].open.length-1]];
/* every region has a rival: same road, the starter that beats yours, and they are not going easy */
const RIVALS={1:'Jax',2:'Jax',3:'Marina',4:'Dune',5:'Volta',6:'Finn',7:'Ash',8:'Kai'};
const rivalStarter=g=>{const mine=REGION[g].starters.find(id=>team().includes(id))||battler.partner,beats={fire:'water',leaf:'fire',water:'leaf'}[BEASTS[mine].type];return REGION[g].starters.find(id=>BEASTS[id].type===beats)||REGION[g].starters[0]};
const told=(g,text)=>{const R=REGION[g];return text.replace(/\{([ABM])\}/g,(_,k)=>BEASTS[k==='M'?R.myth:R.legends[k==='A'?0:1]].name)};
/* a story told one card at a time over the whole screen */
function tell(g,cards,title,done){
  const close=()=>{fx.remove();if(done)done()};
  let i=0;const fx=document.createElement('div'),R=REGION[g];fx.className='wfx wdoor in wstory';fx.setAttribute('role','dialog');fx.setAttribute('aria-label',title);view.append(fx);
  const show=()=>{const text=cards[i].replace('{crew}',STORY[g].crew),legend=/\{[AB]\}/.test(text),villain=/Muddl|Crumb|Dot Bandit|Point Gang|Static|Baron|X Society|\bx\b|Ledger|ledger/.test(text);
    const who=legend?`<svg class="mystery" viewBox="-215 -330 430 352">${beast(R.legends[/\{B\}/.test(text)&&!/\{A\}/.test(text)?1:0])}</svg>`:villain?`<svg viewBox="-20 -14 104 90"><g style="filter:brightness(.22)">${walker([0,1],.25,false)}</g><ellipse cx="27" cy="15" rx="3" ry="2" fill="#ff6b6b"/><ellipse cx="37" cy="15" rx="3" ry="2" fill="#ff6b6b"/></svg>`:`<svg viewBox="-215 -330 430 352">${beast(battler.partner,myStage())}</svg>`;
    fx.innerHTML=`<h2>${title}</h2>${who}<p>${told(g,text)}</p><button type="button" class="solid">${i<cards.length-1?'Next':'Let’s go!'}</button>${cards.length>1&&i<cards.length-1?'<button type="button" class="skip">Skip</button>':''}`;
    fx.querySelector('.solid').onclick=()=>{sfx('tap');if(++i<cards.length)show();else close()};const s=fx.querySelector('.skip');if(s)s.onclick=close;if(pal.sound)speak(told(g,text))};
  show();
}
/* what the Muddler says as the region is won back */
const storyNow=(g,beat)=>{const [,who,trouble]=REGIONS[g],Who=who[0].toUpperCase()+who.slice(1);
  if(champion(g))return told(g,STORY[g].end)+' Find the legendary Kmons!';
  if(beat===0)return trouble+(g===8?'':' You are the Fixer.')+' Your first gym is waiting.';
  if(g!==8&&beat)return `<b>Badge ${Math.min(beat,8)} of 8.</b> ${told(g,STORY[g].hints[Math.min(beat,8)-1])}`;
  if(g===8)return `<b>Case notes (${Math.min(beat,8)} of 8):</b> ${CLUES.slice(0,beat).map(c=>'<br>• '+c).join('')}`;
  return beat<3?'The Number Energy is returning. Keep going, Fixer.':beat<GYMS?`“A Fixer? How annoying,” says ${who}. “I will just try harder.”`:`All eight badges glow. The champion guards the last of ${who}’s mischief.`};
/* ---- the map: home town, then route and city eight times over, then the champion's hall. A side lane leads back home.
   T scenery, . path, , open ground, g tall grass, w water, B building, 1-8 gym door, C champion, H home, P Kmon centre, S sign, G gate, X Y Z shrines ---- */
const HALL=['TTTTTTTTTTT','TZ,TTCTTgXT','T,,,T.TTggT','TYgg,.,,,gT','Tggg,.,ggTT','TTT,,.,,TTT','TTTT...TTTT','TTTT.TTTTTT'];
/* buildings are two tiles by two: B is wall, and the bottom-left tile is the door (D house, P centre, H home, a digit for a gym) */
const CITY=['TTTTGTTTT.T','TBB,.,BBT.T','TDB,.,DBT.T','T.......T.T','TBB,.,BBT.T','TNB,.,PBT.T','T.........T','T,S,.,,,T.T','TTTT.TTTTGT'];
const ROUTES=[
  ['Tggg.,,gT.T','Tggg.,ggT.T','T,,,..ggT.T','TggTT.,,T.T','Tgg,T.TTT.T','Tgg,..,ggT.','T,,,.,gggT.','Twww.,ggTT.','Twww.,,,,T.','T,,,.TT,,T.'],
  ['TTgg.gg,T.T','Tgg,.gggT.T','T.....TTT.T','T.TTggggT.T','T.ggggg,T.T','T..,,TT,T.T','TT...,,,T.T','Tgg,.TggT.T','Tggg.TggT.T','T,,,.,,,T.T'],
  ['T,,,.www,.T','Tggg..wwT.T','TgggT.wwT.T','TTTTT..wT.T','Tww,,g.,T.T','Twwggg.,T.T','Tww,g..,T.T','T,,,..ggT.T','TggT.TggT.T','Tgg,.,,,T.T']];
const HOME=['TTTT.TTTT.T','TBB,.BB,K.T','THB,.DB,,.T','T,......,,T','T,S,.BB,ggT','T,,,.PB,ggT','T,,,,,,,,,T','TTTTTTTTTTT'];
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
const SIGNS=['Type tip: Water beats Fire, Fire beats Leaf, Leaf beats Water.','A tired Kmon makes friends faster.','Every badge brings new Kmons into the grass.','Each badge opens the road north to the next city.'];
const placeName=(g,y,info)=>{const {area,part,n}=info[y];return part==='home'?'Hometown':part==='hall'?"Champion's Hall":part==='city'?`${BIOMES[area].name} City · Gym ${n+1}`:`Route ${n+1} · ${BIOMES[area].name}`};
/* the walker: a little trainer seen from the front, back or side, with two steps; or on a bike, legs going round */
function walker(dir,phase,bike){
  if(!bike&&inCity()&&pal.kind!=='cat'&&pal.kind!=='dog'){const me=full({...pal});return cityWalker(recipeOf(me),dir,phase)}
  const o=full({...pal}),skin=o.kind==='cat'||o.kind==='dog'?o.coat||o.colour||'#e0a878':o.kind==='robot'?o.colour||'#9fb4c8':o.skin,hair=o.hair||'#2b1d16',shirt=o.shirt||'#e64980',ink=OUT,side=dir[0]!==0;
  const line=(d,w,c)=>`<path d="${d}" stroke="${ink}" stroke-width="${w+4}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  const dot_=(x,y,r_,c,w=2.5)=>`<circle cx="${x}" cy="${y}" r="${r_}" fill="${c}" stroke="${ink}" stroke-width="${w}"/>`;
  const step=Math.sin(phase*Math.PI*2),bob=bike?0:-Math.abs(Math.cos(phase*Math.PI*2))*2.5;
  const head=(x,y)=>{const ears=o.kind==='robot'?`<path d="M${x} ${y-14}v-12" stroke="${ink}" stroke-width="3"/><circle cx="${x}" cy="${y-27}" r="4" fill="#ff6b6b" stroke="${ink}" stroke-width="2"/>`:o.kind==='cat'?`<path d="M${x-12} ${y-6}L${x-13} ${y-19}L${x-3} ${y-12}ZM${x+12} ${y-6}L${x+13} ${y-19}L${x+3} ${y-12}Z" fill="${skin}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`:'';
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
const bag=()=>battler.bag||(battler.bag={treat:5,repel:0});
const berries=()=>bag().berry||(bag().berry=0);
let worldAt={},walkHeld=null,fromMap=false,calmSteps=0;const fled=new Set();
function worldPage(){
  if(!battler.partner){location.hash='battle';return}
  const g=arenaGrade&&ladderOpen(arenaGrade)?arenaGrade:gradeNow(),beat=battler.beat[g]||0,W=64,R=REGION[g],VW=7,VH=7,admin=isAdmin();
  const [land]=REGIONS[g];el(`<h1>${land}</h1>`);kmonNav('world');if(g===8)el('<a class="btn solid" href="#street">Walk Neon Street (new)</a>');
  /* a new region brings new starters */
  if(!admin&&!R.starters.some(id=>team().includes(id))){
    el(`<section class="card story"><p>${storyNow(g,0)}</p></section>`);el('<h2>Choose your starter for this region</h2>');
    const box=el(`<div class="picks">${R.starters.map(id=>`<button type="button" data-starter="${id}" style="--move:${TYPES[BEASTS[id].type][1]}">${beastIcon(id)}<b>${BEASTS[id].name}</b><span>${TYPES[BEASTS[id].type][0]}</span></button>`).join('')}</div>`);
    box.querySelectorAll('[data-starter]').forEach(x=>x.onclick=()=>{const id=x.dataset.starter;battler.friends=[...(battler.friends||[]),id];battler.got={...battler.got,[id]:5};battler.genes={...battler.genes,[id]:roll(FLOOR.starter)};choosePartner(id);battler.party=[id,...squad().filter(i=>i!==id)].slice(0,6);meet(id);sfx('jingle');render()});return}
  const M=buildMap(g),N=M.rows.length,H=M.rows[0].length,grid=M.rows;
  const done_=beat>=GYMS||admin,legendsIn=R.legends.every(id=>team().includes(id));
  const shrine={X:R.legends[0],Y:R.legends[1],Z:R.myth},shown=c=>done_&&(c!=='Z'||legendsIn||admin)&&!(team().includes(shrine[c])&&!admin);
  grid.forEach(r=>r.forEach((c,x)=>{if('XYZ'.includes(c)&&!shown(c))r[x]=','}));
  const find=c=>{for(let y=N-1;y>=0;y--){const x=grid[y].indexOf(c);if(x>=0)return [x,y]}};
  const home=find('H'),start=[home[0],home[1]+1];
  battler.pos=battler.pos||{};
  if(battler.mapv!==2){battler.mapv=2;Object.keys(battler.pos).forEach(k=>{delete battler.pos[k]});battler.check={};const rows=M.info.map((r,y)=>r.part==='route'&&r.n===Math.min(beat,7)?y:-1).filter(y=>y>=0);if(beat>0&&rows.length)battler.pos[g]=[4,rows[rows.length-1]];keepBattle()}
  let at=battler.pos[g]||start;{const c=grid[at[1]]&&grid[at[1]][at[0]];if(!c||'TBSKDPH'.includes(c)||/[1-8]/.test(c)||c==='w'&&!squad().some(id=>BEASTS[id].type==='water'))at=start}
  /* trainers: two on every route, standing on open ground beside the road */
  const NAMES=['Sam','Ana','Beep','Luca','Zoe','Nico','Maya','Omar','Lily','Raj','Tess','Hugo','Ivy','Kofi','Mina','Theo'],LINES=['My Kmon has been training all week!','You walked past my favourite spot. Battle!','I never lose on this route. Well, rarely.','Show me what your team can do!'];
  /* can you still get from the bottom of a route to the top with these people standing on it? */
  const through=(n,people)=>{const rows=grid.map((r,y)=>y).filter(y=>M.info[y].part==='route'&&M.info[y].n===n),lo=rows[0],hi=rows[rows.length-1],ok=(x,y)=>y>=lo&&y<=hi&&x<8&&!'TBwSK'.includes(grid[y][x]||'T')&&!people.some(p=>p[0]===x&&p[1]===y);
    const q=grid[hi].map((c,x)=>[x,hi]).filter(([x,y])=>ok(x,y)),seen=new Set(q.map(String));while(q.length){const [x,y]=q.shift();if(y===lo)return true;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const p=[x+dx,y+dy];if(ok(...p)&&!seen.has(String(p))){seen.add(String(p));q.push(p)}})}return false};
  const folk=[];for(let i=0;i<8;i++){const spots=[];grid.forEach((r,y)=>{if(M.info[y].part==='route'&&M.info[y].n===i)r.forEach((c,x)=>{if(c===','&&x<8)spots.push([x,y])})});[0,1].forEach(k=>{if(!spots.length)return;const t=i*2+k;
    /* a person is solid, so nobody stands where they would shut the road */
    const at_=spots.map((_,j)=>spots[(g*7+t*11+j)%spots.length]).find(p=>through(i,[...folk.map(f=>f.at),p]));if(!at_)return;folk.push({i:t,turn:(g+t)%4,name:t===4||t===12?RIVALS[g]:NAMES[t],line:t===4?'So you made it. Let’s see if your Kmon is any good!':t===12?'I have been training since the meadow. This time I win!':LINES[(g+t)%4],at:at_,shirt:['#4263eb','#f76707','#0ca678','#ae3ec9'][t%4],hair:['#2b1d16','#a9541a','#e8b84a','#141414'][(t+g)%4]})})}
  const beaten=t=>(battler.beaten||[]).includes(g+'-'+t.i);
  /* ---- scenery ---- */
  const tree=(k,X,Y,leaf,v=0)=>{const cx=X+32,lit=kmix(leaf,'#f4ffb0',.34),mid=kmix(leaf,'#ffffff',.08),dark=kmix(leaf,'#0b2540',.34),
    edge=`stroke="${kmix(leaf,'#0b1a12',.62)}" stroke-width="2.5" stroke-linejoin="round"`,shadow=rx=>`<ellipse cx="${cx+3}" cy="${Y+58}" rx="${rx}" ry="7" fill="#10301c" opacity=".22"/>`,
    trunk=`<path d="M${cx-6} ${Y+59}q3-6 2-22h9q-1 16 2 22q-4-3-6 0q-3-3-7 0Z" fill="#8a5a2b" stroke="#4a2c12" stroke-width="2.5" stroke-linejoin="round"/><path d="M${cx+1} ${Y+40}v16" stroke="#5c3b1e" stroke-width="2.5" stroke-linecap="round"/>`,
    tuft=(x,y,r_,c)=>`<circle cx="${x}" cy="${y}" r="${r_}" fill="${c}"/>`;
    const art_={round:()=>{const clumps=[[cx-15,Y+31,14],[cx+15,Y+31,14],[cx,Y+35,15],[cx-9,Y+18,15],[cx+10,Y+19,14],[cx,Y+13,13]];
        return shadow(24)+trunk+clumps.map(([x,y,r_])=>`<circle cx="${x}" cy="${y}" r="${r_+2.5}" fill="${kmix(leaf,'#0b1a12',.62)}"/>`).join('')+clumps.map(([x,y,r_])=>tuft(x,y,r_,dark)).join('')+[[cx-14,Y+27,11],[cx+12,Y+26,11],[cx-4,Y+19,14],[cx+4,Y+28,12]].map(([x,y,r_])=>tuft(x,y,r_,mid)).join('')+[[cx-10,Y+15,8],[cx+3,Y+10,6],[cx-18,Y+27,4],[cx+10,Y+20,4]].map(([x,y,r_])=>tuft(x,y,r_,lit)).join('')+(v%5===0?[[cx-8,Y+32],[cx+14,Y+24],[cx+2,Y+18]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#fa5252" stroke="#7a1f1f" stroke-width="1.5"/>`).join(''):'')},
      pine:()=>shadow(22)+trunk+[[52,28,22],[38,22,10],[24,16,0]].map(([b,h_,top])=>`<path d="M${cx} ${Y+top}Q${cx+8} ${Y+b-h_*.45} ${cx+h_} ${Y+b}q-${h_*.33} -5 -${h_*.66} 1q-${h_*.34} -6 -${h_*.68} 0q-${h_*.33} -6 -${h_*.66} -1Q${cx-8} ${Y+b-h_*.45} ${cx} ${Y+top}Z" fill="${mid}" ${edge}/><path d="M${cx} ${Y+top+2}Q${cx+7} ${Y+b-h_*.45} ${cx+h_-4} ${Y+b-2}L${cx+2} ${Y+b-4}Z" fill="${dark}"/><path d="M${cx-3} ${Y+top+8}l-${h_*.45} ${(b-top)*.5}" stroke="${lit}" stroke-width="3.5" stroke-linecap="round"/>`).join(''),
      palm:()=>shadow(18)+`<path d="M${cx-4} ${Y+60}Q${cx+10} ${Y+40} ${cx-1} ${Y+19}" stroke="#4a2c12" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M${cx-4} ${Y+60}Q${cx+10} ${Y+40} ${cx-1} ${Y+19}" stroke="#a9713a" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="6 2"/>`+[[-30,10],[30,10],[-24,-14],[24,-14],[2,-20]].map(([dx,dy],i)=>`<path d="M${cx} ${Y+20}Q${cx+dx*.4} ${Y+20+dy-14} ${cx+dx} ${Y+20+dy}Q${cx+dx*.45} ${Y+20+dy*.3} ${cx} ${Y+20}Z" fill="${i%2?mid:dark}" ${edge}/>`).join('')+tuft(cx-5,Y+23,4.5,'#8a5a2b')+tuft(cx+4,Y+24,4.5,'#6b4423'),
      cactus:()=>shadow(16)+`<path d="M${cx-8} ${Y+60}V${Y+42}h-8q-9 0-9-10v-8q4-6 9 0v7h8V${Y+14}q8-13 16 0v26h7v-9q4-7 9 0v11q0 9-10 9h-6v9Z" fill="${mid}" ${edge}/><path d="M${cx+3} ${Y+12}v46" stroke="${dark}" stroke-width="5" stroke-linecap="round"/><path d="M${cx-3} ${Y+14}v42" stroke="${lit}" stroke-width="3" stroke-linecap="round"/>`+(v%3===0?tuft(cx,Y+7,5,'#f783ac'):''),
      rock:()=>shadow(28)+`<path d="M${X+5} ${Y+55}L${X+11} ${Y+28}L${X+27} ${Y+9}L${X+45} ${Y+14}L${X+59} ${Y+36}L${X+60} ${Y+55}Z" fill="${mid}" ${edge}/><path d="M${X+27} ${Y+9}L${X+45} ${Y+14}L${X+59} ${Y+36}L${X+60} ${Y+55}L${X+36} ${Y+55}L${X+40} ${Y+32}Z" fill="${dark}"/><path d="M${X+14} ${Y+28}L${X+27} ${Y+12}L${X+34} ${Y+26}L${X+22} ${Y+34}Z" fill="${lit}" opacity=".7"/>`}[k]();
    const s_=[1,.92,1.04,.96][v%4];return `<g transform="translate(${cx} ${Y+60}) scale(${v%2?-s_:s_} ${s_}) translate(${-cx} ${-Y-60})">${art_}</g>`};
  const isDoor=c=>!!c&&/[DPH1-8]/.test(c);
  /* a whole house: chimney, tiled roof, walls, a door and a window with a flower box */
  const building=(c,x,y,info)=>{const X=x*W,Y=(y-1)*W,gym=/[1-8]/.test(c),won=gym&&+c<=beat,
    roof=c==='H'?'#ff922b':c==='P'?'#fa5252':gym?(+c-1<=beat||admin?BADGES[+c-1]:'#868e96'):['#4dabf7','#9775fa','#38d9a9','#f783ac'][(x+info.n)%4],
    wall=gym?'#e9ecef':c==='P'?'#fff':['#fff4e0','#ffe3e3','#e7f5ff','#f8f0c8'][(x+y)%4],dk=kmix(roof,'#1b1233',.35),ln=`stroke="${OUT}" stroke-width="3" stroke-linejoin="round"`;
    const window_=(wx,wy)=>`<rect x="${wx}" y="${wy}" width="30" height="28" rx="3" fill="#a5d8ff" ${ln}/><path d="M${wx+15} ${wy}v28M${wx} ${wy+14}h30" stroke="${OUT}" stroke-width="2"/><path d="M${wx+4} ${wy+11}l8-8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="${wx-3}" y="${wy+28}" width="36" height="8" rx="2" fill="#a9713a" ${ln}/><g fill="#ff6b6b"><circle cx="${wx+4}" cy="${wy+27}" r="4"/><circle cx="${wx+15}" cy="${wy+26}" r="4" fill="#ffd43b"/><circle cx="${wx+26}" cy="${wy+27}" r="4"/></g>`;
    let s=`<ellipse cx="${X+64}" cy="${Y+125}" rx="66" ry="8" fill="#10301c" opacity=".22"/>`;
    if(!gym&&c!=='P')s+=`<rect x="${X+92}" y="${Y+10}" width="16" height="34" fill="#c0715a" ${ln}/><rect x="${X+89}" y="${Y+6}" width="22" height="8" fill="#8d4a38" ${ln}/>`;
    s+=`<path d="M${X+8} ${Y+124}V${Y+56}H${X+120}V${Y+124}Z" fill="${wall}" ${ln}/><path d="M${X+100} ${Y+58}H${X+118}V${Y+122}H${X+100}Z" fill="#1b1233" opacity=".08"/>`;
    if(gym)s+=[14,56,108].map(a=>`<rect x="${X+a}" y="${Y+62}" width="8" height="60" fill="#ced4da" ${ln}/>`).join('');
    s+=`<path d="M${X-1} ${Y+62}L${X+22} ${Y+18}H${X+106}L${X+129} ${Y+62}Z" fill="${roof}" ${ln}/>`+[[30,30],[42,19],[53,9]].map(([ry,a])=>`<path d="M${X+a} ${Y+ry}H${X+128-a}" stroke="${dk}" stroke-width="3" stroke-dasharray="14 3"/>`).join('')+`<path d="M${X+22} ${Y+18}H${X+106}" stroke="${dk}" stroke-width="7" stroke-linecap="round"/>`;
    /* the door, on the tile you walk up to */
    s+=`<path d="M${X+17} ${Y+124}V${Y+84}a15 15 0 0 1 30 0V${Y+124}Z" fill="${c==='D'?'#7a4a24':c==='P'?'#a5d8ff':'#5c3b1e'}" ${ln}/><circle cx="${X+40}" cy="${Y+101}" r="3.5" fill="#ffd43b"/><rect x="${X+13}" y="${Y+121}" width="38" height="7" rx="2" fill="#adb5bd" ${ln}/>`;
    s+=window_(X+70,Y+76);
    if(c==='P')s+=`<circle cx="${X+64}" cy="${Y+40}" r="15" fill="#fff" ${ln}/><path d="M${X+60} ${Y+30}h8v6h6v8h-6v6h-8v-6h-6v-8h6Z" fill="#fa5252"/>`;
    const sign=c==='H'?'HOME':gym?(won?'★ GYM '+c:'GYM '+c):'';if(sign)s+=`<rect x="${X+30}" y="${Y+30}" width="68" height="24" rx="6" fill="#fff" ${ln}/><text x="${X+64}" y="${Y+47}" text-anchor="middle" font-size="15" font-weight="900" fill="${OUT}">${sign}</text>`;
    return s};
  const tile=(x,y)=>{const c=grid[y][x],X=x*W,Y=y*W,info=M.info[y],B=BIOMES[info.area],town=info.part==='city'||info.part==='home',h=(x*7+y*13)%11;
    let s=`<rect x="${X}" y="${Y}" width="${W+1}" height="${W+1}" fill="${B.ground}"/>`;
    if(h<3)s+=`<path d="M${X+12+h*11} ${Y+40-h*9}l4-9l3 9l4-7l1 8" stroke="${B.shade}" stroke-opacity=".55" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    if(info.area==='meadow'&&h===5&&c===',')s+=`<g fill="#fff" transform="translate(${X+40} ${Y+22})"><circle cx="-5" r="4"/><circle cx="5" r="4"/><circle cy="-5" r="4"/><circle cy="5" r="4"/><circle r="3" fill="#ffd43b"/></g>`;
    const road=a=>'.GH1234567 8CPS'.includes(a);
    if(road(c)){const n=(dx,dy)=>road((grid[y+dy]||[])[x+dx]||'T'),fill=town?'#e8e4dc':B.path;s+=`<rect x="${X+(n(-1,0)?0:8)}" y="${Y+(n(0,-1)?0:8)}" width="${W-(n(-1,0)?0:8)-(n(1,0)?0:8)+1}" height="${W-(n(0,-1)?0:8)-(n(0,1)?0:8)+1}" rx="${town?4:12}" fill="${fill}"/>`+(town?`<path d="M${X+2} ${Y+32}h60M${X+32} ${Y+2}v60" stroke="#c9c3b6" stroke-width="2"/>`:`<circle cx="${X+18+h*2}" cy="${Y+24+h}" r="2.5" fill="#0002"/><circle cx="${X+44-h}" cy="${Y+46-h*2}" r="2" fill="#0002"/>`)}
    if(c==='T')s+=tree(town&&h<4?'round':B.tree,X,Y,B.leaf,(x*3+y*5)%11);
    if(c==='g')s+=[[10,26],[32,22],[54,28],[20,46],[44,48],[8,60],[32,62],[56,58]].map(([a,b])=>`<path d="M${X+a-10} ${Y+b}q1-12 5-20q2 8 4 11q1-14 4-19q3 8 3 18q3-5 6-9q0 12-2 19Z" fill="${B.tall}" stroke="${B.shade}" stroke-width="2" stroke-linejoin="round"/>`).join('');
    if(c==='w')s+=`<rect x="${X}" y="${Y}" width="${W+1}" height="${W+1}" fill="#4dabf7"/><path d="M${X+8} ${Y+22}q8-7 16 0t16 0M${X+24} ${Y+46}q8-7 16 0t16 0" stroke="#d0ecff" stroke-width="3.5" fill="none" stroke-linecap="round"><animate attributeName="opacity" values="1;.3;1" dur="${2+h%3}s" repeatCount="indefinite"/></path>`;
    if(c==='C')s+=`<path d="M${X-10} ${Y+62}V${Y+12}h14v10h14v-18h28v18h14v-10h14v50Z" fill="${beat>=GYMS||admin?'#b197fc':'#adb5bd'}" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/><path d="M${X+20} ${Y+62}v-16a12 12 0 0 1 24 0v16Z" fill="#3b2a1a"/><path d="M${X+20} ${Y+30}l2-14l6 8l4-12l4 12l6-8l2 14Z" fill="#ffd43b" stroke="${OUT}" stroke-width="2"/>`;
    if(c==='K'){const sealed=!(beat>=GYMS||admin),col=TYPES[BEASTS[R.legends[0]].type][1];s+=`<ellipse cx="${X+32}" cy="${Y+56}" rx="28" ry="7" fill="#0003"/><path d="M${X+8} ${Y+56}V${Y+22}Q${X+32} ${Y-6} ${X+56} ${Y+22}V${Y+56}Z" fill="#b8b2c8" stroke="${OUT}" stroke-width="3"/><path d="M${X+32} ${Y+16}l10 16l-10 18l-10-18Z" fill="${col}" stroke="${OUT}" stroke-width="3"><animate attributeName="opacity" values="1;.45;1" dur="2s" repeatCount="indefinite"/></path>`+(sealed?`<path d="M${X+6} ${Y+26}L${X+58} ${Y+50}M${X+58} ${Y+26}L${X+6} ${Y+50}" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/><path d="M${X+6} ${Y+26}L${X+58} ${Y+50}M${X+58} ${Y+26}L${X+6} ${Y+50}" stroke="#ffd43b" stroke-width="3" stroke-dasharray="6 4"/>`:'')}
    if(c==='S')s+=`<rect x="${X+29}" y="${Y+34}" width="7" height="24" fill="#8a5a2b" stroke="${OUT}" stroke-width="2"/><rect x="${X+12}" y="${Y+12}" width="40" height="26" rx="4" fill="#d9a066" stroke="${OUT}" stroke-width="3"/><path d="M${X+19} ${Y+21}h26M${X+19} ${Y+29}h18" stroke="${OUT}" stroke-width="3"/>`;
    if(c==='G'&&!open_(x,y))s+=`<path d="M${X+2} ${Y+26}h60M${X+2} ${Y+42}h60" stroke="${OUT}" stroke-width="11"/><path d="M${X+2} ${Y+26}h60M${X+2} ${Y+42}h60" stroke="#ffd43b" stroke-width="6"/><path d="M${X+8} ${Y+14}v44M${X+56} ${Y+14}v44" stroke="${OUT}" stroke-width="9" stroke-linecap="round"/>`;
    if('XYZ'.includes(c))s+=`<circle cx="${X+32}" cy="${Y+32}" r="28" fill="url(#fx-${BEASTS[shrine[c]].type})"><animate attributeName="r" values="24;31;24" dur="1.6s" repeatCount="indefinite"/></circle><path d="M${X+32} ${Y+10}L${X+46} ${Y+34}L${X+32} ${Y+58}L${X+18} ${Y+34}Z" fill="${TYPES[BEASTS[shrine[c]].type][1]}" stroke="${OUT}" stroke-width="3"/>`;
    return s};
  const wheeler=()=>(beat>=1||admin)&&!battler.walk;
  const swim=squad().find(id=>BEASTS[id].type==='water');
  if(!admin)grid.forEach((r,y)=>{if(M.info[y].part!=='hall'&&r[9]!=='T'&&r[8]==='T')r[9]='T'}); /* the side lane is admin's alone */
  const gateOpen=y=>admin||beat>=M.info[y].n+1;
  function open_(x,y){const c=grid[y]&&grid[y][x];if(!c)return false;if(c==='G')return gateOpen(y);return !(swim?'TBSKDPH':'TBwSKDPH').includes(c)&&!/[1-8]/.test(c)&&!folk.some(t=>{const p=t.now||t.at;return p[0]===x&&p[1]===y})}
  const looks=(o,d,ph)=>{const keep=pal;pal={...keep,kind:'boy',npc:o.kind==='girl'?'long':'short',...o};const a=walker(d,ph,false);pal=keep;return a};
  const FACES=[[0,1],[-1,0],[0,-1],[1,0]];
  const folkArt=(t,d=FACES[t.turn],ph=.25)=>looks({npc:['short','curly','bun','locs','ponytail','long'][t.i%6],cast:g===8&&(t.i===4||t.i===12)?'kai':'',skin:['#c98b62','#8d5a3b','#f1c9a5'][t.i%3],hair:t.hair,shirt:t.shirt},d,ph);
  const person=t=>`<g transform="translate(${t.at[0]*W} ${t.at[1]*W})" data-folk="${t.i}"><ellipse cx="32" cy="58" rx="17" ry="5" fill="#0003"/><g class="who">${folkArt(t)}</g>${beaten(t)?'':'<g transform="translate(52 6)"><circle r="11" fill="#fff" stroke="#1b1233" stroke-width="3"/><path d="M0-6v7M0 5v1" stroke="#c92a2a" stroke-width="4" stroke-linecap="round"/></g>'}</g>`;
  const stage=el(`<div class="world${g===8?' city':''}"><svg viewBox="0 0 ${VW*W} ${VH*W}" role="application" aria-label="Map. Use the arrow keys to walk." tabindex="0"><g class="tiles"></g><g class="folk"></g><g class="hero-on"><ellipse cx="32" cy="58" rx="18" ry="6" fill="#0003"/><g class="step"></g></g></svg>
    <span class="wplace" aria-live="polite"></span><div class="wtools">${beat>=1||admin?`<button type="button" data-bike aria-pressed="${!battler.walk}" aria-label="Bike ${battler.walk?'off':'on'}">${art('bike')}<small>${battler.walk?'Off':'On'}</small></button>`:''}<button type="button" data-bag aria-label="Open your bag">${art('treat')}<small>Bag</small></button><button type="button" data-save aria-label="Save your progress">${art('save')}<small>Save</small></button><button type="button" data-map aria-label="Open the world map">${art('map')}<small>Map</small></button></div>
    <div class="wbox" role="status" hidden></div><div class="wmap" hidden></div></div>`);
  const pad=el(`<div class="dpad" role="group" aria-label="Walk"><button type="button" data-d="0,-1" aria-label="Up">${chevron(0)}</button><button type="button" data-d="-1,0" aria-label="Left">${chevron(-90)}</button><button type="button" data-d="1,0" aria-label="Right">${chevron(90)}</button><button type="button" data-d="0,1" aria-label="Down">${chevron(180)}</button></div>`);
  if(champion(g)||admin)el(`<div class="row"><a class="btn solid" href="#tower">${art('tower')}Battle Tower · floor ${battler.floor||1}</a></div>`);
  const card=el(`<section class="card story"><p>${storyNow(g,beat)}</p><button type="button">Story so far</button></section>`);
  card.querySelector('button').onclick=()=>tell(g,[...opening(g),...STORY[g].hints.slice(0,Math.min(beat,8))],REGIONS[g][0]);
  if(g===8){const play=document.createElement('button');play.type='button';play.textContent='▶ Watch the cutscene';play.onclick=()=>cutscene('open',()=>{});card.append(play)}
  /* the opening once, for a new journey, and a new clue after each badge */
  battler.story=battler.story||{};
  if(!admin&&beat===0&&battler.story[g]===undefined){battler.story[g]=0;keepBattle();{const go=()=>tell(g,opening(g),REGIONS[g][0],()=>goIn('home',0));if(g===8)cutscene('open',go);else go()}} /* a new journey starts at home */
  else if(!admin&&battler.story[g]===undefined){battler.story[g]=beat;keepBattle()}
  else if(!admin&&beat>(battler.story[g]||0)){battler.story[g]=beat;keepBattle();if(beat<=8)tell(g,champion(g)?[STORY[g].end]:beat===GYMS?['You beat them and took the Seal Key! The sealed shrines are open. {A} is waiting, and so is the champion.']:[STORY[g].hints[beat-1]],champion(g)?'The end… almost':beat===GYMS?'The Seal Key':'A new clue')}
  const svg=stage.querySelector('svg'),who=svg.querySelector('.hero-on'),body=svg.querySelector('.step'),tiles=svg.querySelector('.tiles'),folkG=svg.querySelector('.folk'),box=stage.querySelector('.wbox'),where=stage.querySelector('.wplace'),mine=run;
  let queue=[],moving=false,dir=[0,1],phase=0,drawnAt=-99,view=[0,0],talking=false,challenger=null;fromMap=false;
  const areaKey=y=>M.info[y].part+M.info[y].n,span=y=>{let lo=y,hi=y;while(lo>0&&areaKey(lo-1)===areaKey(y))lo--;while(hi<N-1&&areaKey(hi+1)===areaKey(y))hi++;return [lo,hi]};
  let seg=span(at[1]);
  const say=(text,label,go)=>{box.hidden=!text;box.innerHTML=text?`<p>${text}</p>${label?`<button type="button" class="solid">${label}</button>`:''}`:'';const b=box.querySelector('button');if(b)b.onclick=go;else if(text){clearTimeout(box.t);box.t=setTimeout(()=>{box.hidden=true},3200)}};
  /* only the area you are in is drawn; past its edges there are just trees */
  const paint=y0=>{if(y0===drawnAt)return;drawnAt=y0;let s='';const B=BIOMES[M.info[seg[0]].area];for(let y=y0-1;y<y0+VH+2;y++)for(let x=0;x<H;x++)s+=y>=seg[0]&&y<=seg[1]?tile(x,y):`<rect x="${x*W}" y="${y*W}" width="${W+1}" height="${W+1}" fill="${B.ground}"/>`+tree(B.tree,x*W,y*W,B.leaf,(x*3+y*5+99)%11);for(let y=seg[0];y<=seg[1];y++)for(let x=0;x<H;x++)if(isDoor(grid[y][x]))s+=building(grid[y][x],x,y,M.info[y]);tiles.innerHTML=s;folkG.innerHTML=folk.filter(t=>t.at[1]>=seg[0]&&t.at[1]<=seg[1]).map(person).join('')};
  const pose_=()=>{const afloat=grid[at[1]][at[0]]==='w'||moving&&(grid[at[1]+dir[1]]||[])[at[0]+dir[0]]==='w';
    const f=dir[0]<0?-1:1,bobs=calm.matches?'':'<animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0;0 2;0 0" dur="1.3s" repeatCount="indefinite"/>',ring=(rx,d)=>`<ellipse cx="32" cy="50" rx="${rx}" ry="${rx*.3}" fill="none" stroke="#fff" stroke-width="3" opacity="0">${calm.matches?'':`<animate attributeName="rx" values="${rx*.6};${rx*1.3}" dur="1.3s" begin="${d}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="1.3s" begin="${d}s" repeatCount="indefinite"/>`}</ellipse>`;
    /* big Kmon underneath, rider sitting on its back, legs hidden by it, water lapping round both */
    body.innerHTML=afloat?`${ring(32,0)}${ring(32,.65)}<g>${bobs}<g transform="translate(${32+f*2} 58) scale(${-f*.34} .34)">${beast(swim,stageFor(swim,bLevel(swim)))}</g><svg x="-6" y="-30" width="76" height="62" viewBox="-6 -8 76 62">${walker(dir,.25,false)}</svg></g><path d="M-4 54q9-8 18 0t18 0t18 0t18 0v12H-4Z" fill="#4dabf7" opacity=".85"/><path d="M-4 54q9-8 18 0t18 0t18 0t18 0" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`:walker(dir,phase,wheeler())};
  const place=(x,y)=>{who.setAttribute('transform',`translate(${x*W} ${y*W-4})`);const len=seg[1]-seg[0]+1;view=[Math.max(0,Math.min(H-VW,x-(VW-1)/2)),len>=VH?Math.max(seg[0],Math.min(seg[1]-VH+1,y-VH/2)):seg[0]-(VH-len)/2];paint(Math.floor(view[1]));svg.setAttribute('viewBox',`${view[0]*W} ${view[1]*W} ${VW*W} ${VH*W}`)};
  const showPlace=()=>{where.textContent=placeName(g,at[1],M.info)};
  place(...at);pose_();showPlace();window.kkMap={rows:grid,open:open_,at}; /* for the tests */
  /* the moment a wild one finds you: the grass shakes, the screen flashes, and shutters close on the battle */
  const encounter=(words,to,grass)=>{talking=true;box.hidden=true;const fx=document.createElement('div');fx.className='wfx';
    const cx=(at[0]+.5-view[0])/VW*100,cy=(at[1]+.5-view[1])/VH*100;
    fx.innerHTML=`<div class="wat" style="left:${cx}%;top:${cy}%">${grass?'<svg class="rustle" viewBox="0 0 64 40"><path d="M4 40q2-22 8-30q3 12 6 16q2-20 8-26q5 12 5 26q4-22 11-26q2 14 2 24q5-14 14-18q-4 16-2 34Z" fill="#3f9e45" stroke="#1d5c2e" stroke-width="3" stroke-linejoin="round"/></svg>':''}<b>!</b></div><div class="wflash"></div><div class="wbars">${'<i></i>'.repeat(8)}</div><p class="${cy>55?'hi':''}">${words}</p>`;
    stage.append(fx);sfx('jingle');setTimeout(()=>{if(mine===run)location.hash=to},calm.matches?500:1700)};
  /* while they wait, trainers look about and step on the spot */
  let beat_=0;const idle=setInterval(()=>{if(mine!==run)return clearInterval(idle);if(talking||inside||moving||calm.matches||view_busy())return;beat_++;
    let turned=false;folk.forEach(t=>{if((beat_+t.i*3)%11)return;t.turn=(t.turn+1)%4;turned=true;const man=folkG.querySelector(`[data-folk="${t.i}"] .who`);if(man)man.innerHTML=folkArt(t,FACES[t.turn])});
    if(turned)challenge()},250);
  const view_busy=()=>!!document.querySelector('.wstory,.wbag')||!stage.querySelector('.wmap').hidden;
  /* ---- going indoors: the door swings open, the screen darkens, and you are inside ---- */
  let inside=false;
  const FOLKS=[['Pia','Water Kmons can carry you across ponds and rivers.','#e64980','#2b1d16'],['Gus','A tired Kmon makes friends much faster.','#1098ad','#e8b84a'],['Nan','Have a biscuit. Winning a gym opens the lane home.','#7048e8','#c9c9d1'],['Bo','Eggs hatch when you earn stars in lessons.','#f08c00','#141414'],['Kit','Fire beats Leaf, Leaf beats Water, Water beats Fire.','#2f9e44','#a9541a']];
  const doorArt=shut=>`<svg viewBox="0 0 200 220" aria-hidden="true"><path d="M30 214V66a70 56 0 0 1 140 0V214Z" fill="#c98b4a" stroke="#1b1233" stroke-width="6"/><path d="M48 212V74a52 42 0 0 1 104 0V212Z" fill="#ffe8a3" stroke="#1b1233" stroke-width="4"/><g class="${shut?'rattle':'swing'}"><path d="M48 212V74a52 42 0 0 1 104 0V212Z" fill="#7a4a24" stroke="#1b1233" stroke-width="4"/><path d="M66 90h68v44H66ZM66 148h68v48H66Z" fill="none" stroke="#5c3717" stroke-width="5" stroke-linejoin="round"/><circle cx="132" cy="142" r="7" fill="#ffd43b" stroke="#1b1233" stroke-width="3"/></g><path d="M16 214h168" stroke="#1b1233" stroke-width="8" stroke-linecap="round"/></svg>`;
  /* what can be changed at home: [name, colour, coins] */
  const DECOR={floor:['Floor',[['Oak','#d9a066',0],['Dark wood','#8a5a3b',20],['White tile','#e9ecef',25],['Blue carpet','#74c0fc',30]]],wall:['Walls',[['Cream','#ffe8cc',0],['Mint','#c3fae8',15],['Sky','#d0ebff',15],['Lilac','#e5dbff',20]]],
    chair:['Sofa',[['Orange','#f76707',0],['Green','#37b24d',20],['Purple','#7048e8',25],['Pink','#f06595',25]]],rug:['Rug',[['Red','#fa5252',0],['Teal','#1098ad',15],['Gold','#fab005',30]]]};
  const home_look=k=>{battler.home=battler.home||{own:{},on:{}};return DECOR[k][1][battler.home.on[k]||0][1]};
  const decorate=fx=>{let pane=fx.querySelector('.wask');if(!pane){pane=document.createElement('div');pane.className='wask';fx.append(pane)}home_look('floor');
    pane.innerHTML=`<p><b>Decorate</b> · coins: ${unlimited()?'∞':purse.coins}</p>`+Object.entries(DECOR).map(([k,[name,list]])=>`<div class="row"><span>${name}</span>${list.map(([n,c,cost],j)=>{const owned=!cost||battler.home.own[k+j]||unlimited();return `<button type="button" data-k="${k}" data-j="${j}" aria-pressed="${(battler.home.on[k]||0)===j}" aria-label="${n} ${name}${owned?'':', '+cost+' coins'}"><i style="background:${c}"></i>${owned?'':cost}</button>`}).join('')}</div>`).join('')+'<button type="button" class="solid">Done</button>';
    pane.querySelector('.solid').onclick=()=>pane.remove();
    pane.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const {k,j}=b.dataset,cost=DECOR[k][1][+j][2];if(cost&&!battler.home.own[k+j]&&!unlimited()){if(purse.coins<cost)return;purse.coins-=cost;keepPurse();battler.home.own[k+j]=1}
      battler.home.on[k]=+j;keepBattle();sfx('tap');const old=fx.querySelector(':scope>svg'),mum=old.outerHTML;old.outerHTML=room('home','');decorate(fx)})};
  /* mum and dad are drawn like you: a robot's parents are robots */
  const parent=(mum)=>looks({kind:pal.kind==='robot'?'robot':mum?'girl':'boy',skin:full({...pal}).skin,hair:full({...pal}).hair,colour:pal.colour,shirt:mum?'#d6336c':'#1971c2'},[0,1],.25)+(mum?'<path d="M36 0l12-6v14ZM36 0l-10-5v12Z" fill="#ff6b81" stroke="#1b1233" stroke-width="2"/>':'');
  const room=(kind,host)=>{const centre=kind==='centre',home_=kind==='home',wall=centre?'#ffe3e3':home_?home_look('wall'):'#d0ebff',rug=centre?'#fa5252':home_?home_look('rug'):'#4263eb',floor=home_?home_look('floor'):'#d9a066';
    return `<svg viewBox="0 0 320 300" role="img" aria-label="Inside"><rect width="320" height="300" fill="${floor}"/><path opacity=".35" d="M0 170H320M0 204H320M0 240H320M0 276H320M60 170v34M180 204v36M100 240v36M250 170v34M270 240v36" stroke="#b07a45" stroke-width="3"/><rect width="320" height="150" fill="${wall}"/><path d="M0 150H320" stroke="#1b1233" stroke-width="6"/>
    <g stroke="#1b1233" stroke-width="4" stroke-linejoin="round"><rect x="28" y="28" width="70" height="62" rx="6" fill="#a5d8ff"/><path d="M63 28v62M28 59h70"/>${centre?'<path d="M132 36h48v30a18 18 0 0 1-18 18h-12a18 18 0 0 1-18-18Z" fill="#fff"/><path d="M180 44h6a10 10 0 0 1 0 20h-6M146 28q-6-8 0-14M162 28q-6-8 0-14" fill="none"/>':'<rect x="136" y="30" width="48" height="40" rx="4" fill="#ffd43b"/><path d="M142 64l12-18l10 12l6-8l10 14Z" fill="#40c057"/>'}
    <rect x="222" y="48" width="76" height="102" rx="4" fill="#a9713a"/><path d="M222 82h76M222 116h76"/><path d="M232 82v-22h10v22ZM246 82v-28h10v28ZM264 116v-24h12v24Z" fill="#e64980"/><circle cx="246" cy="107" r="9" fill="#69db7c"/>
    ${home_?`<g><rect x="104" y="112" width="104" height="52" rx="14" fill="${home_look('chair')}"/><rect x="96" y="142" width="120" height="34" rx="10" fill="${home_look('chair')}"/></g>`:''}<ellipse cx="160" cy="232" rx="104" ry="40" fill="${rug}"/><ellipse cx="160" cy="232" rx="78" ry="28" fill="none" stroke="#fff" stroke-opacity=".6"/>${centre?'<rect x="40" y="152" width="240" height="44" rx="10" fill="#fff"/><circle cx="66" cy="174" r="11" fill="#b197fc"/><circle cx="96" cy="174" r="11" fill="#ffd43b"/>':'<rect x="14" y="196" width="58" height="12" rx="6" fill="#8a5a2b"/><path d="M22 208v34M64 208v34"/><path d="M270 262q-24-4-20-34q18 4 20 22q4-24 22-24q2 30-22 36Z" fill="#40c057"/><path d="M254 260h34l-5 28h-24Z" fill="#e8590c"/>'}</g>
    ${home_?`<g transform="translate(66 138) scale(1.6)">${parent(true)}</g><g transform="translate(182 128) scale(1.75)">${parent(false)}</g>`:`<g transform="translate(${centre?128:100} ${centre?92:140}) scale(1.6)">${host}</g>`}<g class="visitor" transform="translate(150 188) scale(1.6)">${walker([0,-1],.25,false)}</g></svg>`};
  const EMPTY=['Nobody’s home. You hear crickets… chirp, chirp.','No answer. A sock puppet waves from the window, then hides.','A tiny voice squeaks, “We are not home!” Hmm.','Nobody’s home. The doormat says “Go away”, very politely.'];
  /* inside a gym: up the carpet, past the torches, to the leader and their Kmon */
  const gymRoom=(k,arena)=>{stop();talking=true;inside=true;box.hidden=true;sfx('jingle');const fx=document.createElement('div');fx.className='wfx wdoor in wgym';const col=BADGES[k],id=LADDERS[g][k][0];
    const torch=x=>`<rect x="${x-5}" y="96" width="10" height="44" fill="#6c5a48"/><path d="M${x} 66q18 18 8 30h-16q-10-12 8-30Z" fill="#ff922b"><animate attributeName="opacity" values="1;.7;1" dur=".7s" repeatCount="indefinite"/></path>`;
    fx.innerHTML=`<svg viewBox="0 0 320 340" role="img" aria-label="Inside gym ${k+1}"><rect width="320" height="340" fill="#3b3355"/><rect width="320" height="150" fill="#5a4f7c"/><path d="M0 150H320" stroke="#1b1233" stroke-width="6"/>${[0,1,2,3,4,5,6,7].map(c=>`<path d="M${c*46-10} 150L${c*56-60} 340" stroke="#4a4168" stroke-width="3"/>`).join('')}
      <path d="M126 150h68l30 190H96Z" fill="${col}" stroke="#1b1233" stroke-width="4"/><path d="M120 14h80v70l-40 24l-40-24Z" fill="${col}" stroke="#1b1233" stroke-width="4"/><text x="160" y="62" text-anchor="middle" font-size="40" font-weight="900" fill="#fff" stroke="#1b1233" stroke-width="5" paint-order="stroke">${k+1}</text>
      ${torch(40)}${torch(280)}<rect x="96" y="140" width="128" height="26" rx="8" fill="#adb5bd" stroke="#1b1233" stroke-width="4"/>
      ${g===8&&k===0?figure({cast:'rin'},'','stand','angry').replace('<svg ','<svg x="92" y="14" width="136" height="185" '):`<g transform="translate(112 70) scale(1.45)">${looks({kind:k%2?'girl':'boy',skin:['#c98b62','#8d5a3b','#f1c9a5'][(k+g)%3],hair:['#2b1d16','#a9541a','#e8b84a','#c9c9d1'][(k+g)%4],shirt:col},[0,1],.25)}</g>`}
      <svg x="200" y="66" width="112" height="100" viewBox="-130 -215 260 232" overflow="visible">${beast(id,LADDERS[g][k][4]||0)}</svg>
      <g transform="translate(110 215) scale(1.6)"><g>${calm.matches?'':'<animateTransform attributeName="transform" type="translate" values="0 40;0 0" dur="1.4s" fill="freeze"/>'}${walker([0,-1],.25,false)}</g></g></svg>
      <p><b>Leader of Gym ${k+1}:</b> “${k===GYMS-1?`So you found us. ${STORY[g].crew[0].toUpperCase()+STORY[g].crew.slice(1)} will not give up the Seal Key without a fight!`:'Welcome to my gym. Show me what you and your Kmon have learned!'}”</p><button type="button" class="solid">Battle!</button><button type="button" class="skip">Not yet</button>`;
    stage.append(fx);if(g===8&&k===0)cutscene('gym',()=>{});fx.querySelector('.solid').onclick=()=>{fromMap=true;battler.area=arena;keepBattle();location.hash=`battle-${g}-${k}`};fx.querySelector('.skip').onclick=()=>{fx.remove();inside=false;talking=false}};
  const goIn=(kind,seed)=>{stop();talking=true;inside=true;box.hidden=true;
    const fx=document.createElement('div');fx.className='wfx wdoor';const locked=kind==='house'&&seed%2===1;
    fx.innerHTML=doorArt(locked)+`<p${locked?' role="status"':''}>${locked?EMPTY[((seed>>1)+seed)%EMPTY.length]:kind==='home'?'Going inside…':kind==='centre'?'Entering the Cozy Café…':'Knock knock… “Come in!”'}</p>`;stage.append(fx);sfx(locked?'tap':'jingle');
    const leave=()=>{fx.classList.add('out');setTimeout(()=>{fx.remove();inside=false;talking=false},calm.matches?0:350)};
    if(locked){const ok=document.createElement('button');ok.type='button';ok.className='solid';ok.textContent='OK';ok.onclick=leave;fx.append(ok);return}
    setTimeout(()=>{if(mine!==run)return;const f=FOLKS[seed%FOLKS.length],
        [name,line,shirt,hair]=kind==='home'?['Mum','Welcome home! I packed you a snack. Be careful out there.','#d6336c','#5c3317']:kind==='centre'?['Barista Bea','Your Kmons are curled up for a nap. Fancy a snack? Answer a question to order one.','#ff8787','#e64980']:f;
      fx.classList.add('in');fx.innerHTML=room(kind,looks({kind:'girl',shirt,hair,skin:['#c98b62','#8d5a3b','#f1c9a5'][seed%3]},[0,1],.25))+`<p><b>${name}:</b> “${line}”</p>${kind==='centre'?'<button type="button" data-order>Order a free snack</button><button type="button" data-shop>Buy berries and treats</button>':''}${kind==='home'?'<button type="button" data-decor>Decorate</button>':''}<button type="button" class="solid">Go outside</button>`;fx.querySelector('.solid').onclick=leave;
      const order=fx.querySelector('[data-order]');if(order)order.onclick=()=>{if(berries()>=3){order.textContent='You already have 3 berries';order.disabled=true;return}
        const q_=battleQuestion(g,0,0),card=document.createElement('div');card.className='wask';fx.append(card);window.lastQ=q_.q;question(card,q_.q,q_.id,()=>{if(String(lastQ.a)&&card.dataset.ok){bag().berry=berries()+1;keepBattle();order.textContent='A berry for your bag!';order.disabled=true}card.remove()},true,'Done');
        card.querySelectorAll('.row button').forEach(b=>b.addEventListener('click',()=>{if(b.textContent===String(q_.q.a))card.dataset.ok=1}))};
      const shop=fx.querySelector('[data-shop]');if(shop)shop.onclick=()=>{leave();openBag()};
      const decor=fx.querySelector('[data-decor]');if(decor)decor.onclick=()=>decorate(fx)},calm.matches?100:1100)};
  const door=c=>/[CXYZ]/.test(c),beside=c=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>(grid[at[1]+dy]||[])[at[0]+dx]===c);
  const stop=()=>{queue=[];walkHeld=null};
  /* a trainer only sees the way they are facing: wait for them to turn away and you can slip past */
  const challenge=()=>{
    const sees=t=>{const dx=at[0]-t.at[0],dy=at[1]-t.at[1],far=Math.abs(dx)+Math.abs(dy);const f=FACES[t.turn];return (!dx||!dy)&&far>0&&far<=4&&Math.sign(dx)===f[0]&&Math.sign(dy)===f[1]&&[...Array(far-1)].every((_,i)=>open_(t.at[0]+Math.sign(dx)*(i+1),t.at[1]+Math.sign(dy)*(i+1)))};
    folk.forEach(t=>{if(!sees(t))fled.delete(g+'-'+t.i)});
    const seen_=folk.find(t=>!beaten(t)&&!fled.has(g+'-'+t.i)&&sees(t));
    if(seen_){const info=M.info[at[1]];stop();talking=true;sfx('jingle');
      /* they spot you, walk up, and speak */
      const d=[Math.sign(at[0]-seen_.at[0]),Math.sign(at[1]-seen_.at[1])],to=[at[0]-d[0],at[1]-d[1]],node=folkG.querySelector(`[data-folk="${seen_.i}"]`),man=node&&node.querySelector('.who'),from=seen_.at,far=Math.abs(to[0]-from[0])+Math.abs(to[1]-from[1]),t0=performance.now(),ms=calm.matches?0:far*300;
      const talk=()=>say(`${g===8&&(seen_.i===4||seen_.i===12)?figure({cast:'kai'},'','stand','happy'):''}<b>${seen_.name}:</b> “${seen_.line}”`,'Battle '+seen_.name,()=>{const go=()=>{fled.add(g+'-'+seen_.i);fromMap=true;battler.area=BIOMES[info.area].arena;keepBattle();location.hash=`trainer-${g}-${seen_.i}`};if(g===8&&(seen_.i===4||seen_.i===12)){say('');cutscene('rival',go)}else go()});
      const come=now=>{if(mine!==run)return;const k=ms?Math.min(1,Math.max(0,now-t0-250)/ms):1;node&&node.setAttribute('transform',`translate(${(from[0]+(to[0]-from[0])*k)*W} ${(from[1]+(to[1]-from[1])*k)*W})`);if(man)man.innerHTML=folkArt(seen_,d,k<1&&far?(k*far*.5)%1:.25);if(k<1)return requestAnimationFrame(come);seen_.now=to;challenger=seen_;talk()};requestAnimationFrame(come);return true}
    return false};
  /* stepping over the edge: the screen fades, the new area appears, and your progress is saved there */
  const enterArea=()=>{if(at[1]>=seg[0]&&at[1]<=seg[1])return;stop();seg=span(at[1]);drawnAt=-99;place(...at);battler.check={...battler.check,[g]:at};keepBattle();
    const fx=document.createElement('div');fx.className='wfx warea';fx.innerHTML=`<p><b>${placeName(g,at[1],M.info)}</b><small>Checkpoint saved</small></p>`;stage.append(fx);talking=true;setTimeout(()=>{fx.remove();talking=false},calm.matches?300:900)};
  /* stand at a door and a button appears: nothing happens until you press it */
  const atDoor=()=>{const x=at[0],y=at[1]-1,c=(grid[y]||[])[x];if(!isDoor(c))return false;const n=M.info[y].n;
    if(/[1-8]/.test(c)){const k=+c-1;if(k<=beat||admin)say(`Gym ${k+1}`,'Enter gym',()=>gymRoom(k,BIOMES[M.info[y].area].arena));else say(`Gym ${k+1} is locked. Win gym ${beat+1} first.`)}
    else if(c==='D')say('A house. Is anyone in?','Knock',()=>goIn('house',x+n));
    else if(c==='H')say('Your house.','Go inside',()=>goIn('home',0));
    else say('The Cozy Café.','Go inside',()=>goIn('centre',n));
    return true};
  const arrive=()=>{const c=grid[at[1]][at[0]],info=M.info[at[1]];worldAt[g]=at;battler.pos[g]=at;keepBattle();showPlace();enterArea();
    if(c==='C'){stop();if(CHAMP<=beat||admin){say('The champion awaits!');fromMap=true;location.hash=`battle-${g}-${CHAMP}`}else say(`That door is locked. Win gym ${beat+1} first.`);return true}
    if('XYZ'.includes(c)){stop();sfx('jingle');meet(shrine[c]);battler.area='sky';encounter('Something powerful is here…',`wild-${g}-${shrine[c]}`);return true}
    if(challenge())return true;
    if(atDoor()){stop();return true}
    if(beside('S'))say(SIGNS[(g+info.n)%SIGNS.length]);
    if(battler.repel){battler.repel--;keepBattle();if(!battler.repel)say('Your repel wore off.')}
    else if(calmSteps)calmSteps--;
    else if((c==='g'&&Math.random()<(wheeler()?.05:.07))||(c==='w'&&Math.random()<.07)){stop();calmSteps=5;const id=pick(c==='w'?waterPool(g,info.n):grassPool(g,info.n));say('A wild Kmon appeared!');sfx('jingle');meet(id);battler.area=BIOMES[info.area].arena;keepBattle();encounter('A wild Kmon appeared!',`wild-${g}-${id}`,c==='g');return true}
    return false};
  const walk=()=>{if(moving||talking||inside||mine!==run)return;if(!queue.length&&walkHeld)queue=[walkHeld];if(!queue.length){phase=0;pose_();return}
    const [dx,dy]=queue.shift(),to=[at[0]+dx,at[1]+dy];dir=[dx,dy];
    if(!open_(...to)){const c=(grid[to[1]]||[])[to[0]];stop();phase=0;pose_();if(c==='G')say(`A guard: “Win gym ${M.info[to[1]].n+1} and I will open the way.”`);else if(isDoor(c))atDoor();else if(c==='K')say(told(g,beat>=GYMS||admin?'The seal is broken! {A} is waiting at the Champion’s Hall, at the top of the map.':`A sealed shrine. {A} sleeps behind it. Only the Seal Key opens it, and ${STORY[g].crew} have it.`));else if(c==='w')say('Deep water! You need a water Kmon on your team to cross.');return}
    moving=true;box.hidden=true;const from=at,t0=performance.now(),bike=wheeler(),ms=calm.matches?0:bike?150:270,p0=phase;sfx('tap');
    const frame=now=>{if(mine!==run)return;const k=ms?Math.min(1,(now-t0)/ms):1;place(from[0]+dx*k,from[1]+dy*k);phase=(p0+k*(bike?1:.5))%1;pose_();if(k<1)return requestAnimationFrame(frame);at=to;moving=false;if(!arrive())walk()};requestAnimationFrame(frame)};
  const away=()=>{if(!challenger)return;const t=challenger;challenger=null;fled.add(g+'-'+t.i);delete t.now;box.hidden=true;drawnAt=-99;paint(Math.floor(view[1]))};
  const step=(dx,dy)=>{if(inside)return;away();talking=false;queue=[[dx,dy]];walk()};
  pad.querySelectorAll('button').forEach(b=>{const d=b.dataset.d.split(',').map(Number);
    b.onpointerdown=e=>{e.preventDefault();if(inside)return;away();walkHeld=d;talking=false;queue=[d];walk()};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{walkHeld=null};
    b.onclick=e=>{if(!e.detail)step(...d)}});
  svg.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!box.hidden){const btn=box.querySelector('button');if(btn){e.preventDefault();btn.click();return}}const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(d){e.preventDefault();step(...d)}};
  /* tap a square: walk there by the shortest way */
  svg.onclick=e=>{if(inside)return;const r=svg.getBoundingClientRect();let goal=[Math.floor(view[0]+(e.clientX-r.left)/r.width*VW),Math.floor(view[1]+(e.clientY-r.top)/r.height*VH)],knock=null;
    /* tapping any part of a building walks you to its door */
    if(isDoor((grid[goal[1]]||[])[goal[0]])||(grid[goal[1]]||[])[goal[0]]==='B'){const door_=[[0,0],[-1,0],[0,1],[-1,1]].map(([dx,dy])=>[goal[0]+dx,goal[1]+dy]).find(([x,y])=>isDoor((grid[y]||[])[x]));if(!door_)return;goal=[door_[0],door_[1]+1];if(goal[0]===at[0]&&goal[1]===at[1]){atDoor();return}}
    if(!open_(...goal))return;away();talking=false;
    const key=p=>p.join(),from={[key(at)]:null},q=[at];while(q.length){const p=q.shift();if(key(p)===key(goal))break;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const n=[p[0]+dx,p[1]+dy];if(open_(...n)&&!(key(n) in from)&&(!door(grid[n[1]][n[0]])||key(n)===key(goal))){from[key(n)]=[p,[dx,dy]];q.push(n)}})}
    const path=[];let k=key(goal);while(from[k]){path.unshift(from[k][1]);k=key(from[k][0])}queue=path;walk()};
  const bike=stage.querySelector('[data-bike]');if(bike)bike.onclick=()=>{battler.walk=!battler.walk;keepBattle();bike.setAttribute('aria-pressed',!battler.walk);bike.setAttribute('aria-label','Bike '+(battler.walk?'off':'on'));bike.querySelector('small').textContent=battler.walk?'Off':'On';sfx('tap');pose_()};
  stage.querySelector('[data-save]').onclick=()=>{battler.pos[g]=at;worldAt[g]=at;keepBattle();sfx('jingle');say('Progress saved! You will start right here next time.')};
  /* the bag: treats make friends, repel keeps wild Kmons away for a while. Both cost the coins you win */
  const bagBtn=stage.querySelector('[data-bag]'),openBag=()=>{let fx=stage.querySelector('.wbag');if(!fx){fx=document.createElement('div');fx.className='wmap wbag';stage.append(fx)}
    const coins=unlimited()?'∞':purse.coins,row=(k,name,what,cost)=>`<div class="bagrow"><b>${name} × ${bag()[k]||0}</b><span>${what}</span><button type="button" data-buy="${k}" ${!unlimited()&&purse.coins<cost?'disabled':''}>Buy 1 · ${cost} coins</button></div>`;
    fx.innerHTML=`<button type="button" class="wclose" aria-label="Close the bag">✕</button><h2>Your bag</h2><p>Coins: <b>${coins}</b>. Win battles to earn more.</p>${row('treat','Treat','Share it to make friends with a wild Kmon.',10)}${row('berry','Berry','Eat one in battle to heal half your energy.',8)}${row('repel','Repel','No wild Kmons for 40 steps.',20)}<button type="button" class="solid" data-use ${bag().repel?'':'disabled'}>${battler.repel?'Repel on: '+battler.repel+' steps left':'Use a repel'}</button>`;
    fx.hidden=false;fx.querySelector('.wclose').onclick=()=>{fx.remove()};
    fx.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const k=b.dataset.buy,cost={treat:10,berry:8,repel:20}[k];if(!unlimited()){if(purse.coins<cost)return;purse.coins-=cost;keepPurse()}bag()[k]=(bag()[k]||0)+1;keepBattle();sfx('jingle');openBag()});
    const use=fx.querySelector('[data-use]');use.onclick=()=>{if(!bag().repel||battler.repel)return;bag().repel--;battler.repel=40;keepBattle();sfx('tap');openBag()}};
  bagBtn.onclick=openBag;
  /* the world map: the whole journey, bottom to top, with a mark where you are */
  const panel=stage.querySelector('.wmap');
  stage.querySelector('[data-map]').onclick=()=>{const here=M.info[at[1]],stops=[['home',0,'Hometown'],...[...Array(8)].flatMap((_,i)=>[['route',i,`Route ${i+1} · ${BIOMES[areaOf(g,i)].name}`],['city',i,`${BIOMES[areaOf(g,i)].name} City${beat>i?' ★':''}`]]),['hall',8,"Champion's Hall"]];
    const y=k=>820-k*46,px=k=>k%4<2?70+(k%4)*50:220-(k%4-2)*50;
    panel.innerHTML=`<button type="button" class="wclose" aria-label="Close the map">✕</button><h2>${REGIONS[g][0]}</h2><svg viewBox="0 0 360 860" role="img" aria-label="World map. You are at ${placeName(g,at[1],M.info)}."><path d="M${stops.map((_,k)=>px(k)+' '+y(k)).join('L')}" fill="none" stroke="#a98f5c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 14"/>${stops.map(([part,n,name],k)=>{const B=BIOMES[part==='home'?'meadow':areaOf(g,Math.min(n,7))],open=admin||n<=beat,mine_=here.part===part&&(part==='home'||part==='hall'||here.n===n);return `<g opacity="${open?1:.45}"><circle cx="${px(k)}" cy="${y(k)}" r="${part==='route'?11:17}" fill="${part==='route'?B.tall:B.ground}" stroke="${OUT}" stroke-width="3"/><text x="${px(k)+28}" y="${y(k)+5}" font-size="14" font-weight="${mine_?900:600}" fill="${OUT}">${name}</text></g>${mine_?`<path d="M${px(k)-42} ${y(k)-8}l20 8l-20 8Z" fill="#fa5252" stroke="${OUT}" stroke-width="2"/>`:''}`}).join('')}</svg>`;
    panel.hidden=false;panel.scrollTop=Math.max(0,panel.scrollHeight*(y(Math.max(0,stops.findIndex(([part,n])=>here.part===part&&(part==="home"||part==="hall"||here.n===n))))/860)-panel.clientHeight/2);panel.querySelector('.wclose').onclick=()=>{panel.hidden=true}};
}
/* who lives on each route: a different handful on every one, more of them the further you go */
const routePool=(g,i)=>{const R=REGION[g];return [...new Set([0,1,2,3].map(k=>R.wild[(i*2+k)%R.wild.length])),...(champion(g)?R.starters.filter(id=>!team().includes(id)):[])]};
/* water Kmons live in the water, everything else in the grass */
const isWater=id=>BEASTS[id].type==='water';
const waterPool=(g,i)=>{const near=routePool(g,i).filter(isWater);return near.length?near:[...REGION[g].wild,...REGION[g].starters].filter(isWater)};
const grassPool=(g,i)=>{const near=routePool(g,i).filter(id=>!isWater(id));return near.length?near:REGION[g].wild.filter(id=>!isWater(id))};
/* a trainer brings two of the Kmons that live in this land */
function trainerTeam(g,i){const pool=wildPool(g),level=Math.max(2,Math.min(bLevel(),GYM_LEVEL[Math.min(battler.beat[g]||0,8)]-2));const list=[0,1].map(k=>({id:pool[(i*2+k+1)%pool.length],level}));if(i===4||i===12)list[1]={id:rivalStarter(g),level};return {grade:gradeNow(),trainer:g+'-'+i,list}}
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
