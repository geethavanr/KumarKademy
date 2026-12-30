/* ---- evolution: a Kmon grows at level 5 and again at level 10 ---- */
const EVOS={emberpup:['Blazehound','Infernowolf'],bubblet:['Bubbleback','Tidalord'],sproutle:['Bloomtail','Grovekeeper'],pebblor:['Bouldor','Mountorr'],flutter:['Glimmerwing','Auroraflit'],
  zappit:['Voltzip','Thunderoo'],inkling:['Inkstream','Abyssquill'],cindertail:['Flaretail','Pyrelynx'],shellby:['Reefshell','Oceanguard'],hootle:['Hootsage','Elderhoot'],mossby:['Fernby','Forestor'],prisma:['Prismara','Spectrion']};
const EVO_AT=[1,14,30];
const stageFor=(id,level)=>EVOS[id]?Math.min(EVOS[id].length,level>=EVO_AT[2]?2:level>=EVO_AT[1]?1:0):0;
const kname=(id,stage=0)=>stage&&EVOS[id]?EVOS[id][stage-1]:BEASTS[id].name;
/* what a grown Kmon gains: wings in its own colours, then a second pair, a ring of light and a crown gem */
function evoArt(type,stage,art){
  if(!stage)return art;
  const [,mid,light,core]=FX[type],wing=(dir,k,y,c)=>`<g transform="translate(${dir*34} ${y}) scale(${dir*k} ${k})"><g><path d="M0 0C30-74 96-88 132-66C112-58 106-48 112-38C92-42 82-30 86-18C66-26 54-14 56 0C36-6 18 2 0 16Z" fill="${c}" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/><path d="M8 0C36-46 78-60 108-58M10 6C34-22 62-30 84-30" fill="none" stroke="${core}" stroke-width="4" stroke-linecap="round" opacity=".8"/>${calm.matches?'':`<animateTransform attributeName="transform" type="rotate" values="-7;9;-7" dur="1.8s" repeatCount="indefinite"/>`}</g></g>`;
  let back=wing(-1,.82,-104,light)+wing(1,.82,-104,light),front='';
  if(stage>1){back=`<ellipse cx="0" cy="-112" rx="108" ry="108" fill="url(#fx-${type})" opacity=".55"/>`+wing(-1,1,-132,mid)+wing(1,1,-132,mid)+back;
    front=`<g transform="translate(0 -222)"><path d="M-30 6L-34-18-14-6 0-30 14-6 34-18 30 6Z" fill="#ffd43b" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/><circle cy="-5" r="6" fill="${mid}" stroke="${OUT}" stroke-width="2.5"/></g>`}
  return `<g transform="scale(${stage>1?.9:.95})">${back}${art}${front}</g>`;
}
/* ---- ladders for grades 3 to 8. Foes are sized to the Kmon that meets them, so a new player can always win ---- */
(()=>{const ids=Object.keys(EVOS),arenas=['meadow','woods','lake','cave','meadow','lake','woods'];
  for(let g=3;g<=8;g++){const stage=g>=6?2:1;
    LADDERS[g]=[...arenas.map((where,i)=>[ids[(g*5+i)%ids.length],0,0,where,stage]),g===8?['aurorion',0,0,'sky',0]:g===7?['solaris',0,0,'sun',0]:[ids[(g*7)%ids.length],0,0,g%2?'sun':'sky',2]]}})();
const foeSize=(g,n,level)=>g<3?null:n===7?[52+level*8,Math.round(7+level*.6)]:[30+n*5+(level-1)*6,Math.round(4+n*.5+level*.5)];
/* ---- find my grade: three questions a grade, going up while they go well ---- */
function checkup(){
  let g=Math.min(3,Math.max(1,gradeNow())),n=0,right=0,passed=0,failed=9,asked=0;
  el('<h1>Find my grade</h1>');const note=el('<p class="sub">A few questions. It is fine not to know one.</p>'),box=el('<section class="card"></section>');
  const finish=()=>{const at=Math.max(1,Math.min(TOP,passed+1));
    box.innerHTML=`<h2>Start at grade ${at}</h2><p>You answered ${asked} questions.</p><div class="row" style="justify-content:center"><button type="button" class="btn solid go-next">Start grade ${at}</button><button type="button">Try again</button></div>`;
    note.textContent='';const [go,again]=box.querySelectorAll('button');go.onclick=()=>{try{localStorage.setItem('kk-grade',at);localStorage.setItem('kk-checked','1')}catch(e){}location.hash='home'};again.onclick=()=>render();party('jingle')};
  const next=()=>{
    if(n===3){if(right>=2){passed=Math.max(passed,g);if(g===TOP||g+1>=failed)return finish();g++}else{failed=Math.min(failed,g);if(g===1||g-1<=passed)return finish();g--}n=right=0}
    const units_=COURSES.filter(c=>c[0]==='math'&&c[2]===g).flatMap(c=>[...Array(c[4])].map((_,i)=>c[3]+i));
    const u=units_[[0,2,4][n]%units_.length],l=units[u][1][n%3],q=fresh('check'+u,()=>l[6](1),x=>x.q+x.a);n++;asked++;
    question(box,q,'check',next,true,'Next');
    box.querySelectorAll('.row button').forEach(b=>{const old=b.onclick;b.onclick=()=>{const first=!b.parentNode.querySelector('.correct,.out');old();if(first&&b.textContent===String(q.a))right++}})};
  next();
}
/* ---- games for grades 3 to 8 ---- */
/* Target: join number tiles with + − × ÷ until one tile equals the target. Built backwards, so it can always be done. */
function makeTarget(g){
  const ops=g<4?['+','−']:g<6?['+','−','×']:['+','−','×','÷'],count=g<5?3:4;
  for(let tries=0;tries<500;tries++){
    const start=[...Array(count)].map(()=>r(2,g<4?20:12));let pool=[...start],steps=[],ok=true;
    while(pool.length>1&&ok){const i=r(0,pool.length-1);let a=pool.splice(i,1)[0];const j=r(0,pool.length-1);let b=pool.splice(j,1)[0];const op=pick(ops);
      if(op==='−'&&a<b&&g<6)[a,b]=[b,a];
      const v=op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:a/b;
      if(!Number.isInteger(v)||Math.abs(v)>(g<4?60:400)||v===0){ok=false;break}steps.push(`${a} ${op} ${b} = ${v}`);pool.push(v)}
    if(ok&&!start.includes(pool[0])&&Math.abs(pool[0])>1)return {start,target:pool[0],ops,steps}}
  return {start:[5,7,3],target:15,ops:['+','−'],steps:['5 + 7 = 12','12 + 3 = 15']};
}
function targetGame(){
  const g=Math.max(3,gradeNow());let round=0,score=0;
  el('<h1>Hit the target</h1>');el('<p class="sub">Tap a number, a sign, then another number.</p>');const box=el('<section class="card vault"></section>');
  const next=()=>{
    if(round===5){box.innerHTML=`<div class="bigstars">${'★'.repeat(score>3?3:score>1?2:1)}</div><h2>${score} of 5 targets</h2><div class="row" style="justify-content:center"><button type="button" class="solid">Play again</button><a class="btn" href="#games">More games</a></div>`;box.querySelector('button').onclick=()=>render();if(score>2){earn(10);party('jingle')}return}
    const p=makeTarget(g);let tiles=p.start.map(v=>v),first=null,op=null,over=false;round++;
    const draw_=msg=>{box.innerHTML=`<p class="small">Target ${round} of 5</p><div class="target">${p.target}</div><div class="row tiles-n">${tiles.map((v,i)=>`<button type="button" data-n="${i}" aria-pressed="${first===i}">${v}</button>`).join('')}</div><div class="row ops">${p.ops.map(o=>`<button type="button" data-op="${o}" aria-pressed="${op===o}" aria-label="${{'+':'plus','−':'minus','×':'times','÷':'divided by'}[o]}">${o}</button>`).join('')}</div><p aria-live="polite">${msg||''}</p><div class="row" style="justify-content:center"><button type="button" data-reset>Start over</button><button type="button" data-show>Show me</button></div>`;
      box.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{if(over)return;const i=+b.dataset.n;sfx('tap');
        if(first===null||op===null||first===i){first=first===i?null:i;return draw_()}
        const a=tiles[first],c=tiles[i],v=op==='+'?a+c:op==='−'?a-c:op==='×'?a*c:a/c;
        if(!Number.isInteger(v))return draw_('That does not divide evenly. Try another.');
        tiles=tiles.filter((_,k)=>k!==i&&k!==first);tiles.push(v);first=op=null;
        if(v===p.target){over=true;score++;sfx('yay');draw_('You hit it!');const n=document.createElement('button');n.className='go-next solid';n.textContent='Next target';n.onclick=next;box.append(n);return}
        draw_(tiles.length===1?'Not the target yet. Start over and try another way.':'')});
      box.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{if(over)return;op=b.dataset.op;sfx('tap');draw_()});
      box.querySelector('[data-reset]').onclick=()=>{if(over)return;tiles=p.start.map(v=>v);first=op=null;draw_()};
      box.querySelector('[data-show]').onclick=()=>{if(over)return;over=true;draw_('One way: '+p.steps.join(', then '));const n=document.createElement('button');n.className='go-next';n.textContent='Next target';n.onclick=next;box.append(n)}};
    draw_()};
  next();
}
/* Zap the spot: tap where a number lives on the line. Closer is better. */
function spotQuestion(g){
  const I=n=>n<0?'−'+(-n):String(n);
  if(g<=3){const v=r(20,980);return {label:String(v),v,min:0,max:1000,ticks:10}}
  if(g===4){if(r(0,1)){const d=pick([2,4,5,10]),n=r(1,d-1);return {label:n+'/'+d,v:n/d,min:0,max:1,ticks:1}}const v=r(2,98)/10;return {label:v.toFixed(1),v,min:0,max:10,ticks:10}}
  if(g===5){const d=pick([3,4,5,6,8]),n=r(d+1,3*d-1);return {label:n+'/'+d,v:n/d,min:0,max:3,ticks:3}}
  if(g===6){const v=r(-19,19)/2;return {label:I(v),v,min:-10,max:10,ticks:4}}
  if(g===7){if(r(0,1)){const n=pick([2,3,5,7,10,13,17,20,30,40,55,70,90]);return {label:'√'+n,v:Math.sqrt(n),min:0,max:10,ticks:10}}const v=r(-95,95)/10;return {label:I(v),v,min:-10,max:10,ticks:4}}
  const pickOne=r(0,2);if(pickOne===0){const n=r(11,99);return {label:'√'+n,v:Math.sqrt(n),min:0,max:10,ticks:10}}if(pickOne===1){const k=r(2,24)/10;return {label:`${k} × 10³`,v:k*1000,min:0,max:2500,ticks:5}}const d=pick([3,7,9]),n=r(1,2*d);return {label:`−${n}/${d}`,v:-n/d,min:-3,max:1,ticks:4}
}
function spotGame(){
  const g=Math.max(3,gradeNow());let round=0,total=0;
  el('<h1>Zap the spot</h1>');el('<p class="sub">Tap the line where the number belongs.</p>');const box=el('<section class="card vault"></section>');
  const next=()=>{
    if(round===5){box.innerHTML=`<div class="bigstars">${'★'.repeat(total>=12?3:total>=7?2:1)}</div><h2>${total} of 15 points</h2><div class="row" style="justify-content:center"><button type="button" class="solid">Play again</button><a class="btn" href="#games">More games</a></div>`;box.querySelector('button').onclick=()=>render();if(total>=9){earn(10);party('jingle')}return}
    const q=spotQuestion(g),X=v=>30+(v-q.min)/(q.max-q.min)*540;let over=false;round++;
    const tick=i=>{const v=q.min+(q.max-q.min)*i/q.ticks,x=X(v);return `<path d="M${x} 82v26" stroke="currentColor" stroke-width="4"/><text x="${x}" y="134" text-anchor="middle" font-size="22" font-weight="800" fill="currentColor">${v<0?'−'+(-v):v}</text>`};
    box.innerHTML=`<p class="small">Number ${round} of 5 · ${total} points</p><div class="target">${q.label}</div><svg class="spotline" viewBox="0 0 600 150" role="slider" tabindex="0" aria-label="Number line from ${q.min} to ${q.max}. Use arrow keys, then Enter." aria-valuemin="${q.min}" aria-valuemax="${q.max}" aria-valuenow="${(q.min+q.max)/2}"><path d="M30 95h540" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>${[...Array(q.ticks+1)].map((_,i)=>tick(i)).join('')}<g class="aim"></g></svg><p aria-live="polite"></p>`;
    const svg=box.querySelector('svg'),aim=svg.querySelector('.aim'),msg=box.querySelector('p[aria-live]');let cur=(q.min+q.max)/2;
    const mark=(v,colour,y)=>`<path d="M${X(v)} ${y}l-13-24h26Z" fill="${colour}" stroke="#212529" stroke-width="3" stroke-linejoin="round"/>`;
    const shoot=v=>{if(over)return;over=true;const off=Math.abs(v-q.v)/(q.max-q.min),pts=off<.03?3:off<.07?2:off<.14?1:0;total+=pts;sfx(pts?'yay':'oops');
      aim.innerHTML=mark(v,pts?'#ffd43b':'#ff8787',82)+mark(q.v,'#51cf66',60)+`<path d="M${X(v)} 95H${X(q.v)}" stroke="${pts?'#f59f00':'#e03131'}" stroke-width="7"/>`;
      msg.textContent=(pts===3?'Right on it!':pts?'Close!':'The green arrow shows the spot.')+` +${pts}`;
      const n=document.createElement('button');n.className='go-next solid';n.textContent='Next number';n.onclick=next;box.append(n)};
    svg.onclick=e=>{const b=svg.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*600;shoot(Math.max(q.min,Math.min(q.max,q.min+(x-30)/540*(q.max-q.min))))};
    svg.onkeydown=e=>{const step=(q.max-q.min)/40;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();cur=Math.max(q.min,Math.min(q.max,cur+(e.key==='ArrowLeft'?-step:step)));if(!over){aim.innerHTML=mark(cur,'#74c0fc',82);svg.setAttribute('aria-valuenow',cur.toFixed(2))}}if(e.key==='Enter')shoot(cur)}};
  next();
}
