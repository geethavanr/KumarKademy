/* ---- grade 8, "The Midnight Ledger", the neon street: a rainy neon street you walk tile by tile, with Kai and Rin.
   Flat 2D. Everything is drawn in whole pixels on a small canvas and scaled up by a whole number. ---- */
const STREET_SHEETS=__STREET_SPRITES__;
/* who says what. 'me' is the player */
const STREET_TALK={
  kai:[['kai','There goes the ramen shop. Dark again.'],['kai','It’s the Muddler. Everyone says so.'],['me','I saw him tonight. He was taking a lost Kmon home, nowhere near here.'],['kai','...You’re sure? Tell Rin. She actually listens.']],
  kai2:[['kai','Rin’s just up the street. Off you go, Fixer.']],
  rin:[['rin','The numbers aren’t gone. Someone is editing the ledger.'],['me','So it might not be the Muddler?'],['rin','Let’s not guess. The ledger drops below zero after midnight, and it never should.'],['rin','Meet me on the roof for Gym 1. Bring your negative numbers.']],
  ramen:[['','The ramen shop. It smells amazing. Daigo is busy at the stove.']],
  mart:[['','Kumar Mart, open 24 hours. Rin’s gym is up on the roof.']],
  arcade:[['','The arcade. Lights, buttons, and one machine that looks suspicious.']]};
/* the map, in 20px tiles: rows 0-4 buildings, rows 5-9 the pavement you walk on, then the kerb and road */
const ST_T=20,ST_W=24,ST_PX=480,ST_PY=260;
const stNPC={kai:[13,7],rin:[17,7]},stDoors={3:'ramen',4:'ramen',11:'mart',12:'mart',19:'arcade',20:'arcade'};
/* things standing on the pavement: the tiles they fill */
const ST_PROPS=[[1,5],[8,5],[14,5],[21,5],[22,5],[23,5],[1,9],[21,9]];
/* nobody stands right up against someone else: the four tiles round a person are kept clear, so you talk across a gap */
const stSolid=(x,y)=>x<0||x>=ST_W||y<5||y>9||ST_PROPS.some(p=>p[0]===x&&p[1]===y)||Object.values(stNPC).some(p=>Math.abs(p[0]-x)+Math.abs(p[1]-y)<=1);
const ST_PUDDLES=[[86,168,30,9],[236,188,38,10],[368,146,26,7],[430,182,30,9],[160,134,16,5],[318,212,34,6],[40,216,26,5]];
/* where the light comes from: x, half width, colour */
const ST_LIGHTS=[[62,52,'255,150,60'],[114,24,'255,80,110'],[250,62,'150,215,255'],[390,58,'255,70,200'],[446,20,'90,200,255'],[170,16,'200,235,255']];
function stCanvas(w,h){const k=document.createElement('canvas');k.width=w;k.height=h;const c=k.getContext('2d');return [k,c,(x,y,rw,rh,f)=>{c.fillStyle=f;c.fillRect(x,y,rw,rh)}]}
function stGlow(c,x,y,rx,ry,rgb,a){c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}

/* sign lettering, 5 by 7, drawn pixel by pixel so it reads clearly */
const ST_FONT={A:'01110 10001 10001 11111 10001 10001 10001',C:'01110 10001 10000 10000 10000 10001 01110',D:'11110 10001 10001 10001 10001 10001 11110',E:'11111 10000 10000 11110 10000 10000 11111',K:'10001 10010 10100 11000 10100 10010 10001',M:'10001 11011 10101 10101 10001 10001 10001',N:'10001 11001 10101 10011 10001 10001 10001',R:'11110 10001 10001 11110 10100 10010 10001',T:'11111 00100 00100 00100 00100 00100 00100',U:'10001 10001 10001 10001 10001 10001 01110','2':'01110 10001 00001 00010 00100 01000 11111','4':'00010 00110 01010 10010 11111 00010 00010'};
function stSign(c,str,mid,y,colour,sx,sy){
  c.fillStyle=colour;let x=Math.round(mid-(str.length*6-1)*sx/2);
  for(const ch of str){if(ST_FONT[ch])ST_FONT[ch].split(' ').forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='1')c.fillRect(x+i*sx,y+j*sy,sx,sy)}));x+=6*sx}}
/* small Japanese lettering: draw it, then keep only the solid pixels */
function stText(c,str,x,y,colour,size){
  const t=document.createElement('canvas'),q=t.getContext('2d');q.font=`700 ${size}px sans-serif`;t.width=Math.ceil(q.measureText(str).width)+2;t.height=size+4;
  q.font=`700 ${size}px sans-serif`;q.textBaseline='top';q.fillStyle='#fff';q.fillText(str,1,1);
  const d=q.getImageData(0,0,t.width,t.height),n=parseInt(colour.slice(1),16);
  for(let i=0;i<d.data.length;i+=4){const on=d.data[i+3]>100;d.data[i]=n>>16;d.data[i+1]=n>>8&255;d.data[i+2]=n&255;d.data[i+3]=on?255:0}
  q.putImageData(d,0,0);c.drawImage(t,Math.round(x-t.width/2),y)}

/* the outline of each puddle: two or three overlapping pools */
function stPuddlePath(c,list){c.beginPath();for(const [x,y,rx,ry] of list)for(const [dx,dy,w,h] of [[0,0,1,1],[.62,.5,.55,.65],[-.55,-.3,.45,.7]]){c.moveTo(x+dx*rx+w*rx,y+dy*ry);c.ellipse(x+dx*rx,y+dy*ry,w*rx,h*ry,0,0,7)}}
/* the buildings, pavement and road, painted once */
function stBackdrop(){
  const [k,c,R]=stCanvas(ST_PX,ST_PY);let seed=11;const rnd=n=>(seed=(seed*16807)%2147483647)%n;
  R(0,0,ST_PX,100,'#0c0a1c');
  /* a building: roof edge, upper wall with windows, then the shop front */
  const building=(x,w,wall,trim,line)=>{R(x,0,w,100,wall);for(let y=4;y<30;y+=5){R(x,y,w,1,line);for(let i=x+(y%10?4:12);i<x+w;i+=16)R(i,y-4,1,4,line)}
    R(x,0,w,3,trim);R(x,3,w,1,'#0c0a1c');R(x,0,2,100,trim);R(x+w-2,0,2,100,'#0c0a1c')};
  const win=(x,y,lit)=>{R(x-1,y-1,18,17,'#0c0a1c');R(x,y,16,15,lit?'#ffd58a':'#1b2244');R(x+7,y,2,15,'#0c0a1c');R(x,y+7,16,1,'#0c0a1c');if(lit){R(x+1,y+1,5,5,'#fff0c4')}else{R(x+2,y+2,3,1,'#4a5a92')}R(x-2,y+15,20,2,'#565080')};
  building(6,150,'#3a2038','#7a3a55','#2c172c');building(184,134,'#26315a','#54659c','#1d2647');building(328,148,'#2b1748','#6a3ea0','#21113a');
  [[16,8,1],[42,8,0],[108,8,1],[134,8,0],[196,7,0],[222,7,1],[268,7,1],[294,7,0],[338,7,0],[366,7,1],[436,7,0],[458,7,1]].forEach(w=>win(...w));
  /* air conditioners and pipes */
  [[72,12],[244,10],[398,10]].forEach(([x,y])=>{R(x,y,20,12,'#8a86a8');R(x,y,20,2,'#b4b0cc');R(x+3,y+4,8,6,'#514d70');R(x+13,y+4,4,1,'#514d70');R(x+13,y+7,4,1,'#514d70');R(x+9,y+12,1,6,'#514d70')});
  /* the alleys between */
  [[156,28],[318,10],[0,6],[476,4]].forEach(([x,w])=>{R(x,0,w,100,'#090716');for(let y=12;y<96;y+=14)R(x+2,y,w-4,1,'#1b1736')});R(160,0,3,100,'#4a4470');R(178,20,2,80,'#35305a');
  /* sign boards */
  const board=(x,w,edge,face)=>{R(x,31,w,21,'#0c0a1c');R(x+1,32,w-2,19,edge);R(x+3,34,w-6,15,face)};
  board(24,100,'#ff6f91','#22091a');stSign(c,'RAMEN',74,35,'#ffd9e2',2,2);
  board(196,110,'#3ddc9a','#eafaf6');stSign(c,'KUMAR MART 24',251,35,'#123a58',1,2);
  board(350,104,'#d36bff','#180a2c');stSign(c,'ARCADE',402,35,'#ffb8f4',2,2);
  /* awnings, with a scalloped edge and the shade under them */
  const awning=(x,w,a,b)=>{for(let i=0;i<w;i+=10){const col=(i/10)%2?b:a,n=Math.min(10,w-i);R(x+i,54,n,9,col);R(x+i,54,n,2,'rgba(255,255,255,.35)');R(x+i+1,63,n-2,2,col);R(x+i+3,65,Math.max(1,n-6),1,col)}R(x-1,53,w+2,1,'#0c0a1c');R(x,66,w,4,'rgba(5,3,14,.55)')};
  /* ramen: noren, a warm counter, a cook's steam, lantern */
  R(18,62,118,34,'#1a0d18');R(21,66,76,28,'#f0a04a');R(21,66,76,3,'#ffd57e');[28,44,60,76].forEach(x=>{R(x,76,9,7,'#7a3424');R(x-1,75,11,2,'#f6ead0')});R(21,83,76,5,'#8a4628');R(21,83,76,1,'#c9743e');[27,45,63,81].forEach(x=>{R(x,88,9,3,'#c56a34');R(x+3,91,3,6,'#4a2a22')});
  R(101,66,32,34,'#f6b45c');R(116,66,2,34,'#7a3a22');R(104,70,10,30,'#e99740');R(120,70,10,30,'#e99740');for(let i=0;i<4;i++){R(101+i*8,66,7,12,'#b8243f');R(101+i*8,66,7,2,'#e85a70')}
  awning(18,118,'#c4314a','#f1e2cc');
  R(142,56,11,24,'#e8492f');R(142,56,11,3,'#2a0d0d');R(142,77,11,3,'#2a0d0d');[62,67,72].forEach(y=>R(142,y,11,1,'#ff9a66'));R(147,52,1,4,'#8a86a8');
  /* Kumar Mart: glass front, shelves, sliding door */
  R(192,62,118,38,'#dfe9e4');R(195,66,48,30,'#fbf7e2');R(261,66,46,30,'#fbf7e2');const goods=['#e5484d','#3f78d0','#3fa34d','#f0a500','#c05299'];
  [[196,46],[262,44]].forEach(([x0,w])=>{for(let s=0;s<3;s++){const y=69+s*9;R(x0,y+7,w,2,'#8a86a8');for(let i=0;i<w/5-1;i++)R(x0+2+i*5,y+1+rnd(2),3,6,goods[rnd(5)])}R(x0+w/2,66,1,30,'#9fb8c8')});
  R(244,64,16,36,'#243a5c');R(245,66,7,34,'#cfeffa');R(253,66,6,34,'#cfeffa');R(247,70,2,16,'#ffffff');R(250,82,1,6,'#243a5c');R(254,82,1,6,'#243a5c');R(192,96,52,4,'#7d93a8');R(260,96,50,4,'#7d93a8');
  awning(192,118,'#2fae7a','#eef7f2');
  /* arcade: open front full of machines */
  R(338,62,130,38,'#100a22');[342,360,426,444].forEach((x,i)=>{const s=['#59e0ff','#ff6fe0','#7dff9a','#ffd24a'][i];R(x,68,15,30,['#3a2a7a','#5a2670','#26467a','#6a2458'][i]);R(x+1,66,13,3,s);R(x+2,72,11,10,'#05040c');R(x+3,73,9,8,s);R(x+4,74,3,2,'#ffffff');R(x+1,85,13,3,'#181030');R(x+3,85,2,2,'#ff5c5c');R(x+8,85,2,2,'#ffd24a')});
  R(378,64,44,36,'#1c1038');R(380,66,19,34,'#2a1850');R(401,66,19,34,'#2a1850');R(383,70,13,18,'#6a3ea0');R(404,70,13,18,'#6a3ea0');R(396,84,2,6,'#ffb8f4');R(402,84,2,6,'#ffb8f4');
  awning(338,130,'#7a35b8','#2a1850');
  /* the foot of every building: a stone line, so the walls stand on the ground */
  R(0,96,18,4,'#6b6494');R(136,96,56,4,'#6b6494');R(310,96,28,4,'#6b6494');R(468,96,12,4,'#6b6494');R(0,99,ST_PX,2,'#b9b2dc');R(0,101,ST_PX,3,'#1d1936');
  /* pavement slabs */
  R(0,104,ST_PX,96,'#3a3560');for(let y=104,row=0;y<200;y+=16,row++)for(let x=-(row%2)*12;x<ST_PX;x+=24){const h=Math.min(15,199-y);R(x,y,23,h,['#433d6c','#474170','#3f3a66'][rnd(3)]);R(x,y,23,1,'#575089');R(x,y+h-1,23,1,'#2d2950');if(!rnd(3))R(x+2+rnd(18),y+2+rnd(10),2,1,'#5a538a')}
  /* raised yellow guide strip, like a Japanese pavement */
  R(0,180,ST_PX,9,'#8a6f2a');for(let x=2;x<ST_PX;x+=6){R(x,182,3,1,'#d8b648');R(x,185,3,1,'#d8b648')}
  [[118,110],[300,172],[452,120]].forEach(([x,y])=>{R(x,y,18,9,'#1c1934');for(let i=1;i<18;i+=3)R(x+i,y+1,1,7,'#5a5488')});
  /* kerb, gutter and road */
  R(0,200,ST_PX,3,'#c2bce0');R(0,203,ST_PX,5,'#6e6898');R(0,208,ST_PX,3,'#100d22');R(0,211,ST_PX,49,'#1c1836');for(let i=0;i<900;i++)R(rnd(ST_PX),212+rnd(48),1,1,rnd(2)?'#2a2550':'#15122a');
  for(let y=214;y<258;y+=9)R(246,y,34,5,'#9d98bc');for(let x=8;x<ST_PX;x+=44)if(x<225||x>290)R(x,236,22,3,'#77729a');
  /* night, then the light from the shops */
  c.fillStyle='rgba(16,10,44,.18)';c.fillRect(0,104,ST_PX,156);
  c.globalCompositeOperation='lighter';
  for(const [x,w,rgb] of ST_LIGHTS){stGlow(c,x,104,w*1.25,62,rgb,.3);
    for(let y=106;y<256;y+=2){const a=.34*(1-(y-106)/170);for(let i=0;i<3;i++){const len=2+rnd(8);R(x-w*.7+rnd(Math.round(w*1.4)),y,len,1,`rgba(${rgb},${a})`)}}}
  stGlow(c,74,42,70,26,'255,70,120',.32);stGlow(c,251,42,80,26,'80,255,180',.18);stGlow(c,402,42,74,28,'200,80,255',.36);stGlow(c,147,68,22,26,'255,100,60',.5);stGlow(c,59,82,50,26,'255,160,60',.18);
  c.globalCompositeOperation='source-over';
  /* puddles: dark uneven water holding a broken, upside-down copy of the shop fronts */
  const [flip,f]=stCanvas(ST_PX,100);f.translate(0,100);f.scale(1,-1);f.drawImage(k,0,0,ST_PX,100,0,0,ST_PX,100);
  for(const p of ST_PUDDLES){const [x,y,rx,ry]=p;c.save();stPuddlePath(c,[p]);c.clip();
    c.fillStyle='rgba(16,13,44,.62)';c.fillRect(x-rx*2,y-ry*2,rx*4,ry*4);c.globalAlpha=.42;
    for(let j=-ry-2;j<ry+6;j+=2){const sway=rnd(5)-2;c.drawImage(flip,x-rx-8+sway,Math.min(46,14+j+ry),rx*2+22,2,x-rx-8,y+j,rx*2+22,2)}
    c.globalAlpha=1;for(let j=-ry;j<ry+4;j+=4)R(x-rx+rnd(rx),y+j,3+rnd(rx),1,'rgba(190,205,255,.22)');c.restore()}
  return k}

/* the things that stand on the pavement: drawn with the people, so you pass in front of and behind them */
function stProps(){
  const make=(x,y,w,h,base,paint)=>{const [k,c,R]=stCanvas(w,h);paint(c,R);return {img:k,x,y,base}};const goods=['#e5484d','#3f78d0','#3fa34d','#f0a500','#c05299'];
  const machine=(body,edge)=>(c,R)=>{R(0,0,18,46,'#0c0a1c');R(1,1,16,44,body);R(1,1,16,2,edge);R(3,5,12,22,'#eaf8ff');for(let r=0;r<3;r++)for(let i=0;i<3;i++){R(4+i*4,7+r*7,3,5,goods[(r*2+i)%5]);R(4+i*4,13+r*7,3,1,'#8aa8c0')}R(3,30,12,3,'#ffd24a');R(3,35,12,6,'#0e1c40');R(12,30,2,2,'#ff5c5c')};
  const bike=(R,c,x,col)=>{[[x+6,19],[x+25,19]].forEach(([a,b])=>{[['#0c0a1c',3,5],['#cfcbe6',1,4]].forEach(([s,w,r])=>{c.strokeStyle=s;c.lineWidth=w;c.beginPath();c.arc(a,b,r,0,7);c.stroke()});R(a,b,1,1,'#fff')});c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(x+6,19);c.lineTo(x+13,11);c.lineTo(x+23,11);c.lineTo(x+16,19);c.lineTo(x+13,11);c.moveTo(x+23,11);c.lineTo(x+26,19);c.moveTo(x+6,19);c.lineTo(x+16,19);c.stroke();R(x+10,8,6,2,'#1a1630');R(x+21,7,6,2,'#1a1630');R(x+22,9,1,3,'#cfcbe6')};
  return [
    make(161,66,18,46,112,machine('#2455a8','#6aa0f0')),
    /* delivery crates waiting by the mart door */
    make(279,84,24,30,112,(c,R)=>{[[0,18,'#2f7ac0'],[12,18,'#2f7ac0'],[5,6,'#c94f3a']].forEach(([x,y,col])=>{R(x,y,12,12,'#0c0a1c');R(x+1,y+1,10,10,col);R(x+2,y+4,8,2,'rgba(0,0,0,.35)');R(x+2,y+8,8,1,'rgba(0,0,0,.35)');R(x+1,y+1,10,1,'rgba(255,255,255,.45)')});[7,10,13].forEach(x=>{R(x,1,2,6,'#7ad0a0');R(x,0,2,1,'#fff')})}),
    /* bikes in a rack outside the arcade */
    make(436,87,40,27,112,(c,R)=>{R(1,23,38,2,'#8a86a8');[3,13,23,33].forEach(x=>R(x,17,1,8,'#8a86a8'));bike(R,c,0,'#e5484d');bike(R,c,9,'#3f9ad0')}),
    /* the ramen board */
    make(23,86,16,26,112,(c,R)=>{R(1,0,14,24,'#8a5a30');R(3,2,10,18,'#14201c');R(5,9,6,3,'#fff0d0');R(5,12,6,2,'#c05a3a');R(5,5,1,3,'#dfe');R(8,4,1,4,'#dfe');R(2,22,2,4,'#5a3a1e');R(12,22,2,4,'#5a3a1e')}),
    /* lamp posts at the kerb */
    ...[28,428].map(x=>make(x,126,14,74,198,(c,R)=>{R(6,8,3,62,'#5c5688');R(6,8,1,62,'#9a94c4');R(3,68,9,5,'#2a2548');R(1,3,13,6,'#6a648f');R(3,8,9,3,'#fff3b8')}))];
}

function stImage(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})}
function streetPage(){
  const me=run;el('<h1>Neon Street</h1>');
  const wrap=el(`<div class="street"><div class="st-frame"><canvas role="img" aria-label="A rainy neon street with a ramen shop, Kumar Mart and an arcade. Kai and Rin are on the pavement."></canvas>
    <button type="button" class="st-box" hidden><b></b><span aria-live="polite"></span><i aria-hidden="true">▼</i></button></div>
    <p class="st-goal" aria-live="polite"></p><p class="st-keys">Arrow keys to walk, E to talk.</p>
    <div class="st-pad"><div class="st-cross">${['up','left','right','down'].map(d=>`<button type="button" data-d="${d}" aria-label="Walk ${d}"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 3 18 16H2z" fill="currentColor"/></svg></button>`).join('')}</div><button type="button" class="st-talk">Talk</button></div>
    <div class="row"><a class="btn" href="#world">Back to the map</a></div></div>`);
  const frame=wrap.querySelector('.st-frame'),cv=wrap.querySelector('canvas'),g=cv.getContext('2d'),box=wrap.querySelector('.st-box'),goal=wrap.querySelector('.st-goal');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let k=3;
  /* close in: about 200 map pixels across, scaled by a whole number */
  const size=()=>{const dpr=devicePixelRatio||1,dev=Math.floor(wrap.clientWidth*dpr);const room=Math.floor((innerHeight-(frame.getBoundingClientRect().top+scrollY)-(matchMedia('(pointer: fine)').matches?100:140))*dpr);
    k=Math.max(1,Math.min(Math.floor(dev/200),Math.floor(room/160)));cv.width=Math.min(ST_PX,Math.floor(dev/k));cv.height=Math.max(150,Math.min(180,Math.floor(room/k)));cv.style.width=cv.width*k/dpr+'px';cv.style.height=cv.height*k/dpr+'px';frame.style.width=cv.style.width};
  size();
  const DIR={down:[0,1,0],up:[0,-1,1],left:[-1,0,2],right:[1,0,3]},at={x:9,y:8,face:'right',from:null,t:0,steps:0};
  const met={};let talk=null,held=null,art=null,last=0,camX=null,camY=0;
  const objective=()=>goal.textContent=!met.kai?'Goal: talk to Kai, the one in the purple jacket.':!met.rin?'Goal: find Rin.':'Gym 1 is next. Rin is waiting on the roof.';
  objective();
    /* you talk to someone you are facing, with a tile of space between you */
  const target=()=>{const [dx,dy]=DIR[at.face];for(const n in stNPC)if(stNPC[n][0]===at.x+dx*2&&stNPC[n][1]===at.y+dy*2)return n;return at.face==='up'&&at.y===5?stDoors[at.x]:null};
  /* at the bottom, unless that would cover the two who are talking */
  const place=()=>{const tall=box.offsetHeight*cv.height/(cv.clientHeight||cv.height),other=stNPC[talk.who],low=Math.max(at.y,other?other[1]:at.y)*ST_T+18-camY;box.classList.toggle('top',low>cv.height-tall-4)};
  const say=()=>{const [who,text]=talk.lines[talk.i],name=who==='me'?pal.name||'You':who?who[0].toUpperCase()+who.slice(1):'';box.hidden=false;box.querySelector('b').textContent=name;box.querySelector('b').hidden=!name;box.querySelector('span').textContent=text;place();if(pal.sound)speak(text)};
  const act=()=>{
    if(talk){if(++talk.i<talk.lines.length)return say();if(talk.gym){talk=null;box.hidden=true;return}met[talk.who]=1;talk=null;box.hidden=true;objective();return}
    const who=target();if(!who||at.from)return;sfx('tap');
    talk={who,lines:STREET_TALK[who==='kai'&&met.kai?'kai2':who],i:0};say()};
  const go=d=>{if(talk||at.from)return;at.face=d;const [dx,dy]=DIR[d];if(stSolid(at.x+dx,at.y+dy))return;at.from=[at.x,at.y];at.x+=dx;at.y+=dy;at.t=0;at.steps++};
  box.onclick=act;wrap.querySelector('.st-talk').onclick=act;
  wrap.querySelectorAll('[data-d]').forEach(b=>{const d=b.dataset.d,off=()=>{if(held===d)held=null};b.onpointerdown=e=>{e.preventDefault();held=d;go(d)};b.onpointerup=b.onpointerleave=b.onpointercancel=off;b.onclick=e=>{if(!e.detail)go(d)}});
  const KEYS={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
  const down=e=>{if(me!==run)return;const d=KEYS[e.key];if(d){e.preventDefault();held=d;go(d)}else if(e.key==='e'||((e.key==='Enter'||e.key===' ')&&!/^(BUTTON|A|SUMMARY)$/.test(document.activeElement.tagName))){e.preventDefault();act()}};
  const up=e=>{if(KEYS[e.key]===held)held=null};
  addEventListener('keydown',down);addEventListener('keyup',up);addEventListener('resize',size);
  const leave=()=>{removeEventListener('keydown',down);removeEventListener('keyup',up);removeEventListener('resize',size)};
  const shadow=(x,y,rx)=>stGlow(g,x,y,rx,rx*.36,'3,2,12',.75);
  /* a person, standing with their feet near the bottom of the tile */
  const sprite=(sheet,row,frame,px,py)=>{shadow(px+10,py+17,13);g.drawImage(sheet,frame*32,row*40,32,40,px-6,py-21,32,40)};
  /* the same person upside down in any puddle they stand by */
  const mirrored=(sheet,row,frame,px,py)=>{g.save();stPuddlePath(g,ST_PUDDLES);g.clip();g.globalAlpha=.34;g.translate(0,(py+18)*2);g.scale(1,-1);g.drawImage(sheet,frame*32,row*40,32,40,px-6,py-21,32,40);g.restore()};
  const facing=(x,y)=>Math.abs(at.x-x)>Math.abs(at.y-y)?(at.x<x?2:3):(at.y<y?1:0);
  const drops=[...Array(130)].map((_,i)=>[(i*97)%ST_PX,(i*53)%ST_PY,3+i%4]);
  const lit=x=>ST_LIGHTS.find(l=>Math.abs(x-l[0])<l[1]);
  function draw(now){
    if(me!==run||!cv.isConnected){leave();return}
    const dt=Math.min(50,now-(last||now));last=now;
    if(at.from){at.t+=dt/190;if(at.t>=1){at.from=null;at.t=0}}
    if(!at.from&&held)go(held);
    const px=Math.round((at.from?at.from[0]+(at.x-at.from[0])*at.t:at.x)*ST_T),py=Math.round((at.from?at.from[1]+(at.y-at.from[1])*at.t:at.y)*ST_T);
    /* the camera follows you */
    const wantX=Math.max(0,Math.min(ST_PX-cv.width,px+10-cv.width/2)),wantY=Math.max(0,Math.min(ST_PY-cv.height,Math.min(30,py+18-cv.height*.72)));
    if(camX===null||still){camX=wantX;camY=wantY}else{camX+=(wantX-camX)*Math.min(1,dt/90);camY+=(wantY-camY)*Math.min(1,dt/90)}
    g.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,-Math.round(camX),-Math.round(camY));g.drawImage(art.back,0,0);
    const people=Object.entries(stNPC).map(([n,[x,y]])=>{const close=(talk&&talk.who===n)||Math.abs(at.x-x)+Math.abs(at.y-y)<=2;return {n,sheet:art[n],row:close?facing(x,y):0,frame:0,px:x*ST_T,py:y*ST_T}});
    people.push({sheet:art.me,row:DIR[at.face][2],frame:at.from&&at.t<.75?1+at.steps%2:0,px,py});
    people.forEach(p=>mirrored(p.sheet,p.row,p.frame,p.px,p.py));
    /* ripples where drops land in the water */
    if(!still){g.strokeStyle='rgba(200,215,255,.55)';g.lineWidth=1;ST_PUDDLES.forEach(([x,y,rx,ry],i)=>{for(let j=0;j<2;j++){const t=((now/900+i*.37+j*.5)%1),dx=((i*31+j*17)%Math.round(rx))-rx/2;g.globalAlpha=1-t;g.beginPath();g.ellipse(x+dx,y+(j?2:-2),1+t*6,.5+t*2,0,0,7);g.stroke()}});g.globalAlpha=1}
    const things=art.props.map(p=>({feet:p.base,draw:()=>{shadow(p.x+p.img.width/2,p.base,p.img.width*.75);g.drawImage(p.img,p.x,p.y)}}));
    people.forEach(p=>things.push({feet:p.py+18,draw:()=>sprite(p.sheet,p.row,p.frame,p.px,p.py)}));
    things.sort((a,b)=>a.feet-b.feet).forEach(t=>t.draw());
    /* neon breathing, and the lamps' pools of light */
    g.globalCompositeOperation='lighter';const hum=still?1:1+.12*Math.sin(now/260)+(now%3100<90?-.5:0);
    stGlow(g,74,42,60,22,'255,70,120',.12*hum);stGlow(g,402,42,66,24,'200,80,255',.14*hum);stGlow(g,251,42,66,22,'90,255,190',.07);
    [35,435].forEach(x=>{stGlow(g,x,136,9,8,'255,235,160',.7);stGlow(g,x,190,34,16,'255,220,140',.3)});
    g.globalCompositeOperation='source-over';
    /* rain: pale in the dark, coloured and bright where it falls through a light */
    for(const d of drops){const y=still?d[1]:(d[1]+now*d[2]/22)%ST_PY,x=Math.round((d[0]-y/5+ST_PX)%ST_PX),l=lit(x);g.fillStyle=l?`rgba(${l[2]},.75)`:'rgba(170,195,255,.3)';g.fillRect(x,Math.round(y),1,d[2]+2);
      if(l){g.fillStyle='rgba(255,255,255,.8)';g.fillRect(x,Math.round(y)+d[2]+1,1,1)}if(y>110&&d[2]===3&&(y|0)%23<4)g.fillRect(x-1,Math.round(y)+4,3,1)}
    /* a mark over anyone you have not met */
    for(const [n,[x,y]] of Object.entries(stNPC))if(!met[n]&&!talk){const bx=x*ST_T+6,by=y*ST_T-34+(still?0:Math.round(Math.sin(now/220)));g.fillStyle='#fff';g.fillRect(bx-1,by-1,10,12);g.fillStyle='#e8459a';g.fillRect(bx,by,8,10);g.fillStyle='#fff';g.fillRect(bx+3,by+1,2,5);g.fillRect(bx+3,by+7,2,2)}
    g.setTransform(1,0,0,1,0,0);
    requestAnimationFrame(draw)}
  Promise.all([stImage(STREET_SHEETS.me),stImage(STREET_SHEETS.kai),stImage(STREET_SHEETS.rin)]).then(([mine,kai,rin])=>{if(me!==run)return;art={me:mine,kai,rin,back:stBackdrop(),props:stProps()};wrap.dataset.ready='1';
    /* for the tests */
    window.stState=()=>({x:at.x,y:at.y,face:at.face,talking:!!talk,met:{...met}});requestAnimationFrame(draw)});
}
