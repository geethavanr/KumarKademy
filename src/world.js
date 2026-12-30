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
  el(`<details class="info howto" ${battler.helped?'':'open'}><summary>How to play</summary><ol>${HOWTO.map(t=>`<li>${t}</li>`).join('')}</ol>${typeChart()}</details>`);if(!battler.helped){battler.helped=1;keepBattle()}}
let restGrade=0;
function kteamPage(){
  if(!battler.partner){location.hash='battle';return}
  el('<h1>My team</h1>');kmonNav('kteam');el('<p class="sub">Up to six come into battle. The first goes out first; the next one steps in if it gets tired.</p>');
  const have=team(),now=squad();
  const card=(id,inside)=>{const lv=bLevel(id),s=statsOf(id,lv,myStage(id),genesOf(id)),lead=id===battler.partner;return `<div class="card kcard">${beastIcon(id,'',myStage(id))}<b>${kname(id,myStage(id))}</b><span>${TYPES[BEASTS[id].type][0]} · Lv ${lv}</span><span class="small">${potential(genesOf(id))}</span><span class="small">HP ${s.hp} · Atk ${s.atk} · Def ${s.def} · Sp.Atk ${s.spa} · Sp.Def ${s.spd}</span><div class="row">${inside?(lead?'<span>✓ Goes first</span>':`<button type="button" data-lead="${id}">Go first</button><button type="button" data-out="${id}">Rest</button>`):now.length<6?`<button type="button" data-in="${id}">Add to team</button>`:'<span class="small">Team is full</span>'}</div></div>`};
  el(`<h2>Team (${now.length} of 6)</h2>`);const a=el(`<div class="kgrid">${now.map(id=>card(id,true)).join('')}</div>`);
  const others=have.filter(id=>!now.includes(id)),regions=[...new Set(others.map(id=>BEASTS[id].grade||1))].sort();
  const from=regions.includes(restGrade)?restGrade:regions.includes(gradeNow())?gradeNow():regions[0],rest=others.length>24?others.filter(id=>(BEASTS[id].grade||1)===from):others;
  el('<h2>Resting</h2>');if(others.length>24){const tabs=el(`<div class="row chips" role="group" aria-label="Region">${regions.map(n=>`<button type="button" data-rg="${n}" aria-pressed="${n===from}">Grade ${n}</button>`).join('')}</div>`);tabs.querySelectorAll('button').forEach(x=>x.onclick=()=>{restGrade=+x.dataset.rg;render()})}const b=el(rest.length?`<div class="kgrid">${rest.map(id=>card(id,false)).join('')}</div>`:'<p class="sub">Win gyms and catch wild Kmons to fill this up.</p>');
  eggShelf(gradeNow());
  const save=p=>{battler.party=p;keepBattle();sfx('tap');render()};
  [a,b].forEach(box=>{box.querySelectorAll('[data-lead]').forEach(x=>x.onclick=()=>{battler.party=now;choosePartner(x.dataset.lead);sfx('tap');render()});
    box.querySelectorAll('[data-out]').forEach(x=>x.onclick=()=>save(now.filter(i=>i!==x.dataset.out)));
    box.querySelectorAll('[data-in]').forEach(x=>x.onclick=()=>save([...now,x.dataset.in]))});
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
function gymTeam(g,n){
  const R=REGION[g],ace=LADDERS[g][n][0],again=champion(g),level=GYM_LEVEL[n]+(again?20:0),size=n===CHAMP?4:again?3:[1,1,2,2,2,3,3,3][n];
  const rest=[...Array(size-1)].map((_,i)=>{const id=R.wild[(n*3+i*4+g+1)%R.wild.length];return {id:id===ace?R.wild[(n+i+2)%R.wild.length]:id,level:level-2}});
  return [...rest,{id:ace,level}];
}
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
  el('<h2>Eggs</h2>');const shelf=el(`<div class="kgrid">${eggTasks(g).map(e=>{const got=team().includes(e.id),ready=e.have>=e.need;return `<div class="card kcard">${got?beastIcon(e.id):`<svg class="beast" viewBox="-60 -90 120 100" aria-hidden="true"><path d="M0-80C30-80 44-36 44-24C44 0 24 8 0 8S-44 0-44-24C-44-36-30-80 0-80Z" fill="#fff7d6" stroke="#1b1233" stroke-width="4"/><path d="M-40-30l16 10l14-14l16 16l14-14l20 6" fill="none" stroke="${TYPES[BEASTS[e.id].type][1]}" stroke-width="7"/></svg>`}<b>${got?BEASTS[e.id].name:'Mystery egg'}</b><span class="small">${got?'Hatched':e.task+': '+e.have+' of '+e.need}</span>${!got&&ready?`<button type="button" class="solid" data-hatch="${e.id}">Hatch!</button>`:''}</div>`}).join('')}</div>`);
  shelf.querySelectorAll('[data-hatch]').forEach(x=>x.onclick=()=>{const id=x.dataset.hatch;battler.friends=[...(battler.friends||[]),id];battler.got={...battler.got,[id]:Math.max(5,bLevel()-2)};battler.genes={...battler.genes,[id]:roll(FLOOR.egg)};meet(id);sfx('jingle');party('jingle');
    x.closest('.kcard').innerHTML=`${beastIcon(id)}<b>${BEASTS[id].name} hatched!</b><span class="small">${potential(genesOf(id))}</span><a class="btn" href="#kteam">See your team</a>`});
}
/* the quest is the heart of the site: one card says who you are with and what comes next */
function questCard(){
  const g=gradeNow(),beat=battler.beat[g]||0,id=battler.partner;
  if(!id){el('<a class="btn solid quest-card" href="#battle"><span><b>Start your quest</b><span>Choose your first Kmon</span></span></a>');return}
  const next=champion(g)?'Battle Tower, rematches and legendaries are open':beat>=GYMS?`Challenge Champion ${CHAMP_NAMES[g]}`:`Next: gym ${beat+1}, Leader ${LEADERS[beat]}`;
  el(`<a class="btn solid quest-card" href="#world">${beastIcon(id,'',myStage(id))}<span><b>Continue your quest</b><span>${kname(id,myStage(id))} · Lv ${bLevel(id)}</span><span>${next}</span></span></a>`);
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
/* ---- the map. T trees, . path, g tall grass, w water, 1-8 gyms, C champion, H home, P Kmon centre, S sign, X Y legendary shrines, Z mythical ---- */
const MAP=['TTTTTTTTTTTTTTTTT',
'TXgg.gg.4ggT..CTT',
'Tggg.gg.ggwT.gggT',
'TggT....T.ww.TggT',
'T3....TTT.ww...8T',
'TggTg.ggg.....TTT',
'TggTg.gggTTgg.ggT',
'T...5....6....ggT',
'TTT.TTTT.TTTTg.7T',
'Tgg.ggwT.ggggg.YT',
'Tgg.ggww.ggTTT.TT',
'T2.....w....ggggT',
'TggTTg.TTTg.ggZgT',
'Tggggg.P.Sg.ggggT',
'T.1..............',
'TgggggTH.gggTgggT',
'TTTTTTTTTTTTTTTTT'].map((r,i)=>i===14?r.slice(0,16)+'T':r);
const SIGNS=['Type tip: Water beats Fire, Fire beats Leaf, Leaf beats Water.','A tired Kmon is easier to catch.','Every badge brings new Kmons into the grass.'];
let worldAt={};
function worldPage(){
  if(!battler.partner){location.hash='battle';return}
  const g=arenaGrade&&ladderOpen(arenaGrade)?arenaGrade:gradeNow(),beat=battler.beat[g]||0,W=64,R=REGION[g],N=MAP.length,V=9;
  const [land]=REGIONS[g];el(`<h1>${land}</h1>`);kmonNav('world');
  /* a new region brings new starters */
  if(!isAdmin()&&!R.starters.some(id=>team().includes(id))){
    el(`<section class="card story"><p>${storyNow(g,0)}</p></section>`);el('<h2>Choose your starter for this region</h2>');
    const box=el(`<div class="picks">${R.starters.map(id=>`<button type="button" data-starter="${id}" style="--move:${TYPES[BEASTS[id].type][1]}">${beastIcon(id)}<b>${BEASTS[id].name}</b><span>${TYPES[BEASTS[id].type][0]}</span></button>`).join('')}</div>`);
    box.querySelectorAll('[data-starter]').forEach(x=>x.onclick=()=>{const id=x.dataset.starter;battler.friends=[...(battler.friends||[]),id];battler.got={...battler.got,[id]:5};battler.genes={...battler.genes,[id]:roll(FLOOR.starter)};choosePartner(id);battler.party=[id,...squad().filter(i=>i!==id)].slice(0,6);meet(id);sfx('jingle');render()});return}
  el(`<section class="card story"><p>${storyNow(g,beat)}</p></section>`);const note=el('<p class="sub" aria-live="polite">Walk with the arrows or tap the map. Wild Kmons hide in the tall grass.</p>');
  const flip=g%2===0,grid=MAP.map(r=>[...(flip?[...r].reverse().join(''):r)]),find=c=>{for(let y=0;y<N;y++){const x=grid[y].indexOf(c);if(x>=0)return [x,y]}};
  const done_=champion(g)||isAdmin(),legendsIn=R.legends.every(id=>team().includes(id));
  const shrine={X:R.legends[0],Y:R.legends[1],Z:R.myth},shown=c=>done_&&(c!=='Z'||legendsIn)&&!(team().includes(shrine[c])&&!isAdmin());
  grid.forEach((r,y)=>r.forEach((c,x)=>{if('XYZ'.includes(c)&&!shown(c))grid[y][x]='g'}));
  let at=worldAt[g]||find('H');
  const house=(X,Y,fill,mark)=>`<path d="M${X+8} ${Y+60}V${Y+30}L${X+32} ${Y+8}L${X+56} ${Y+30}V${Y+60}Z" fill="${fill}" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/><rect x="${X+24}" y="${Y+40}" width="16" height="20" fill="#3b2a1a"/><text x="${X+32}" y="${Y+34}" text-anchor="middle" font-size="18" font-weight="900" fill="${OUT}">${mark}</text>`;
  const tile=(c,x,y)=>{const X=x*W,Y=y*W,ground=c==='w'?'#58b4f5':c==='g'?'#5cbf5a':c==='T'?'#8fd36b':'#f2d9a0';let t=`<rect x="${X}" y="${Y}" width="${W+1}" height="${W+1}" fill="${ground}"/>`;
    if(c==='T')t+=`<rect x="${X+27}" y="${Y+38}" width="10" height="22" fill="#8a5a2b"/><circle cx="${X+32}" cy="${Y+28}" r="27" fill="#2f8f46" stroke="#1d5c2e" stroke-width="3"/><circle cx="${X+24}" cy="${Y+20}" r="9" fill="#4bb261"/>`;
    if(c==='g')t+=[[8,20],[34,30],[18,48],[46,52],[44,12]].map(([a,b])=>`<path d="M${X+a} ${Y+b}q4-16 7 0q4-20 8 0" fill="#3f9e45" stroke="#2b7a33" stroke-width="2"/>`).join('');
    if(c==='w')t+=`<path d="M${X+8} ${Y+22}q8-8 16 0t16 0M${X+22} ${Y+44}q8-8 16 0t16 0" stroke="#d0ecff" stroke-width="4" fill="none"/>`;
    if(/[1-8]/.test(c))t+=house(X,Y,+c-1<=beat||isAdmin()?BADGES[+c-1]:'#adb5bd',+c<=beat?'★':c);
    if(c==='C')t+=`<path d="M${X+6} ${Y+62}V${Y+14}h10v10h10v-10h12v10h10v-10h10v48Z" fill="${beat>=GYMS||isAdmin()?'#b197fc':'#adb5bd'}" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/><path d="M${X+22} ${Y+62}v-14a10 10 0 0 1 20 0v14Z" fill="#3b2a1a"/><text x="${X+32}" y="${Y+40}" text-anchor="middle" font-size="18">👑</text>`;
    if(c==='H')t+=house(X,Y,'#ffa94d','⌂');
    if(c==='P')t+=house(X,Y,'#ff8787','')+`<path d="M${X+27} ${Y+18}h10v7h7v10h-7v7h-10v-7h-7v-10h7Z" fill="#fff"/>`;
    if(c==='S')t+=`<rect x="${X+29}" y="${Y+34}" width="7" height="24" fill="#8a5a2b"/><rect x="${X+12}" y="${Y+14}" width="40" height="24" rx="4" fill="#d9a066" stroke="${OUT}" stroke-width="3"/><path d="M${X+18} ${Y+22}h28M${X+18} ${Y+30}h20" stroke="${OUT}" stroke-width="3"/>`;
    if('XYZ'.includes(c))t+=`<circle cx="${X+32}" cy="${Y+32}" r="28" fill="url(#fx-${BEASTS[shrine[c]].type})"><animate attributeName="r" values="24;31;24" dur="1.6s" repeatCount="indefinite"/></circle><path d="M${X+32} ${Y+12}L${X+46} ${Y+34}L${X+32} ${Y+56}L${X+18} ${Y+34}Z" fill="${TYPES[BEASTS[shrine[c]].type][1]}" stroke="${OUT}" stroke-width="3"/>`;
    return t};
  const me_=pal.name?pal:{kind:'boy'};
  /* trainers stand by the paths; step into their line of sight and they challenge you */
  const trainers=[['Sam',{kind:'boy'},'My Kmon has been training all week!'],['Ana',{kind:'girl'},'You walked past my favourite spot. Battle!'],['Beep',{kind:'robot'},'BEEP. Calculating. Let us battle.'],['Luca',{kind:'boy'},'I never lose near the water. Well, rarely.'],['Zoe',{kind:'girl'},'Show me what your team can do!']];
  const key_=(x,y)=>x+','+y,free=[];grid.forEach((r,y)=>r.forEach((c,x)=>{if(c==='g')free.push([x,y])}));
  const home=find('H'),far=free.filter(([x,y])=>Math.abs(x-home[0])+Math.abs(y-home[1])>5),folk=trainers.map(([name,look_,line],i)=>({name,look_,line,i,at:far[(g*7+i*Math.floor(far.length/5))%far.length]}));
  const cam=([x,y])=>[Math.max(0,Math.min(N-V,x-4)),Math.max(0,Math.min(N-V,y-4))];
  const stage=el(`<div class="world"><svg viewBox="0 0 ${V*W} ${V*W}" role="application" aria-label="Map. Use arrow keys to walk." tabindex="0">${grid.map((r,y)=>r.map((c,x)=>tile(c,x,y)).join('')).join('')}${folk.map(t=>`<g transform="translate(${t.at[0]*W} ${t.at[1]*W})">${figure(t.look_,'','stand').replace('<svg ','<svg x="6" y="-2" width="52" height="62" ')}${(battler.beaten||[]).includes(g+'-'+t.i)?'':`<text x="52" y="14" font-size="22" font-weight="900" fill="#c92a2a">!</text>`}</g>`).join('')}<g class="hero-on"><ellipse cx="32" cy="58" rx="18" ry="6" fill="#0003"/><g class="step">${figure(me_,'','stand').replace('<svg ','<svg x="4" y="-4" width="56" height="66" ')}${beat>=1||isAdmin()?(battler.walk?'':'<g fill="none" stroke="#1b1233" stroke-width="4"><circle cx="16" cy="52" r="11"/><circle cx="50" cy="52" r="11"/><path d="M16 52L28 38H44L50 52M28 38L36 52H16M44 38l-3-8h8" stroke="#e8590c" stroke-width="5"/></g>'):''}</g></g></svg></div>`);
  const pad=el('<div class="dpad" role="group" aria-label="Walk"><button type="button" data-d="0,-1" aria-label="Up">▲</button><button type="button" data-d="-1,0" aria-label="Left">◀</button><button type="button" data-d="1,0" aria-label="Right">▶</button><button type="button" data-d="0,1" aria-label="Down">▼</button></div>');
  /* a bike after the first badge, and a water Kmon on the team can carry you over water after the third */
  const rider=beat>=1||isAdmin(),swim=(beat>=3||isAdmin())&&squad().find(id=>BEASTS[id].type==='water');
  const extras=el(`<div class="row">${rider?`<button type="button" data-bike aria-pressed="${!battler.walk}">${art('bike')}Bike ${battler.walk?'off':'on'}</button>`:'<span class="small">Win gym 1 to get a bike.</span>'}${swim?`<span class="small">${kname(swim,myStage(swim))} can carry you over water.</span>`:''}${champion(g)||isAdmin()?`<a class="btn solid" href="#tower">${art('tower')}Battle Tower · floor ${battler.floor||1}</a>`:''}</div>`);
  const bike=extras.querySelector('[data-bike]');if(bike)bike.onclick=()=>{battler.walk=!battler.walk;keepBattle();render()};
  const wheels=rider&&!battler.walk;
  const svg=stage.firstChild,who=svg.querySelector('.hero-on'),legs=svg.querySelector('.step'),mine=run;let queue=[],moving=false,view=cam(at);
  const place=(x,y,hop=0)=>{who.setAttribute('transform',`translate(${x*W} ${y*W-hop})`);view=cam([x,y]);svg.setAttribute('viewBox',`${view[0]*W} ${view[1]*W} ${V*W} ${V*W}`)};place(...at);
  const open_=(x,y)=>grid[y]&&grid[y][x]&&!(swim?'TS':'TwS').includes(grid[y][x])&&!folk.some(t=>key_(...t.at)===key_(x,y));
  const door=c=>/[1-8CXYZ]/.test(c),beside=c=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>(grid[at[1]+dy]||[])[at[0]+dx]===c);
  const arrive=()=>{const c=grid[at[1]][at[0]];worldAt[g]=at;
    if(/[1-8C]/.test(c)){const n=c==='C'?CHAMP:+c-1;queue=[];if(n<=beat||isAdmin()){note.textContent=n===CHAMP?'The champion awaits!':'Entering gym '+(n+1)+'…';location.hash=`battle-${g}-${n}`}else note.textContent=`That door is locked. Win gym ${beat+1} first.`;return true}
    if('XYZ'.includes(c)){queue=[];sfx('jingle');meet(shrine[c]);location.hash=`wild-${g}-${shrine[c]}`;return true}
    const seen_=folk.find(t=>!(battler.beaten||[]).includes(g+'-'+t.i)&&Math.abs(t.at[0]-at[0])+Math.abs(t.at[1]-at[1])<=2&&(t.at[0]===at[0]||t.at[1]===at[1]));
    if(seen_){queue=[];sfx('jingle');note.innerHTML=`<b>${seen_.name}:</b> “${seen_.line}” <button type="button" class="solid">Battle ${seen_.name}</button>`;note.querySelector('button').onclick=()=>{location.hash=`trainer-${g}-${seen_.i}`};note.scrollIntoView({block:'nearest'})}
    else if(c==='P'){note.textContent='Welcome to the Kmon Centre! Your team is rested and ready.';sfx('jingle')}
    else if(c==='H'){note.textContent='Home sweet home.';sfx('jingle')}
    else if(beside('S'))note.textContent='Sign: '+SIGNS[g%SIGNS.length];
    if((c==='g'&&Math.random()<(wheels?.09:.14))||(c==='w'&&Math.random()<.12)){queue=[];const water=wildPool(g).filter(i=>BEASTS[i].type==='water'),id=c==='w'&&water.length?pick(water):pick(wildPool(g));note.textContent='A wild Kmon appeared!';sfx('jingle');meet(id);location.hash=`wild-${g}-${id}`;return true}
    return !!seen_};
  const walk=()=>{if(moving||mine!==run||!queue.length)return;const [dx,dy]=queue.shift(),to=[at[0]+dx,at[1]+dy];if(!open_(...to)){queue=[];return}
    moving=true;const from=at,t0=performance.now(),ms=calm.matches?0:wheels?75:190;if(dx)legs.setAttribute('transform',dx<0?'translate(64 0) scale(-1 1)':'');sfx('tap');
    const frame=now=>{if(mine!==run)return;const k=ms?Math.min(1,(now-t0)/ms):1;place(from[0]+dx*k,from[1]+dy*k,Math.abs(Math.sin(k*Math.PI))*(wheels?2:9));if(k<1)return requestAnimationFrame(frame);at=to;moving=false;if(!arrive())walk()};requestAnimationFrame(frame)};
  const step=(dx,dy)=>{queue=[[dx,dy]];walk()};
  pad.querySelectorAll('button').forEach(b=>b.onclick=()=>step(...b.dataset.d.split(',').map(Number)));
  svg.onkeydown=e=>{const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(d){e.preventDefault();step(...d)}};
  /* tap a square: walk there by the shortest way */
  svg.onclick=e=>{const r=svg.getBoundingClientRect(),goal=[view[0]+Math.floor((e.clientX-r.left)/r.width*V),view[1]+Math.floor((e.clientY-r.top)/r.height*V)].map(Math.floor);if(!open_(...goal))return;
    const key=p=>p.join(),from={[key(at)]:null},q=[at];while(q.length){const p=q.shift();if(key(p)===key(goal))break;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const n=[p[0]+dx,p[1]+dy];if(open_(...n)&&!(key(n) in from)&&(!door(grid[n[1]][n[0]])||key(n)===key(goal))){from[key(n)]=[p,[dx,dy]];q.push(n)}})}
    const path=[];let k=key(goal);while(from[k]){path.unshift(from[k][1]);k=key(from[k][0])}queue=path;walk()};
}
/* a trainer brings two of the Kmons that live in this land */
function trainerTeam(g,i){const pool=wildPool(g),level=Math.max(2,Math.min(bLevel(),GYM_LEVEL[Math.min(battler.beat[g]||0,8)]-2));return {grade:gradeNow(),trainer:g+'-'+i,list:[0,1].map(k=>({id:pool[(i*2+k+1)%pool.length],level}))}}
/* ---- friend battles. A code carries grade and team only, never a name. A grown-up adds the friend. ---- */
const levelCap=(a,b)=>15+5*Math.min(a,b);
const teamCode=()=>`KM${gradeNow()}-${squad().map(id=>id+'.'+bLevel(id)).join('_')}`;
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
