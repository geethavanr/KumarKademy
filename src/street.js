/* ---- grade 8, "The Midnight Ledger", step 1: a rainy neon street you walk tile by tile, with Kai and Rin.
   Flat 2D. Everything is drawn in whole pixels on a small canvas and scaled up by a whole number. ---- */
const STREET_SHEETS=__STREET_SPRITES__;
const ST_T=16,ST_W=24,ST_H=14;
/* who says what. 'me' is the player */
const STREET_TALK={
  kai:[['kai','There goes the ramen shop. Dark again.'],['kai','It’s the Muddler. Everyone says so.'],['me','I saw him tonight. He was taking a lost Kmon home, nowhere near here.'],['kai','...You’re sure? Tell Rin. She actually listens.']],
  kai2:[['kai','Rin’s just up the street. Off you go, Fixer.']],
  rin:[['rin','The numbers aren’t gone. Someone is editing the ledger.'],['me','So it might not be the Muddler?'],['rin','Let’s not guess. The ledger drops below zero after midnight, and it never should.'],['rin','Meet me on the roof for Gym 1. Bring your negative numbers.']],
  ramen:[['','The ramen shop. It smells amazing. Daigo is busy at the stove.']],
  mart:[['','Kumar Mart, open 24 hours. Rin’s gym is up on the roof.']],
  arcade:[['','The arcade. Lights, buttons, and one machine that looks suspicious.']]};
/* solid things on the pavement and road, as tiles */
const ST_PROPS=[[7,8],[22,6],[17,9],[18,9],[19,9],[3,8]];
const stNPC={kai:[14,7],rin:[17,7]},stDoors={3:'ramen',4:'ramen',11:'mart',12:'mart',19:'arcade',20:'arcade'};
const stSolid=(x,y)=>x<0||x>=ST_W||y<6||y>=13||ST_PROPS.some(p=>p[0]===x&&p[1]===y)||Object.values(stNPC).some(p=>p[0]===x&&p[1]===y);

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

/* the street, painted once */
function stBackdrop(){
  const k=document.createElement('canvas');k.width=ST_W*ST_T;k.height=ST_H*ST_T;const c=k.getContext('2d');
  const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};let seed=11;const rnd=n=>(seed=(seed*16807)%2147483647)%n;
  R(0,0,384,96,'#171233');
  for(let x=0;x<384;x+=8)for(let y=0;y<96;y+=6){R(x+(y%12?4:0),y,7,5,'#1d1840')}
  /* ramen shop */
  R(6,4,114,92,'#2a1a38');R(10,8,106,24,'#3d1430');R(12,10,102,20,'#1c0d24');stSign(c,'RAMEN',62,12,'#ff7a9c',2,2);
  R(14,36,98,60,'#1c1026');R(18,48,50,30,'#f2a94e');R(18,48,50,4,'#ffd27a');[24,36,48,58].forEach(x=>{R(x,64,8,6,'#7a3a2a');R(x+1,62,6,2,'#fff0d0')});R(18,72,50,6,'#8a4a2c');[22,38,54].forEach(x=>{R(x,80,8,4,'#b5602e');R(x+3,84,2,10,'#4a2a22')});
  R(72,48,36,48,'#f2a94e');R(89,48,2,48,'#8a4a2c');R(74,52,32,2,'#ffd27a');
  for(let i=0;i<4;i++){R(18+i*24,36,22,13,'#b8243f');R(18+i*24,36,22,2,'#e04a5e');stText(c,'らーめん'[i],29+i*24,37,'#fff2e0',9)}
  R(108,40,10,22,'#e0432f');R(108,40,10,3,'#2a1010');R(108,59,10,3,'#2a1010');[45,50,55].forEach(y=>R(108,y,10,1,'#ff8a5c'));
  /* Kumar Mart */
  R(132,4,120,92,'#243056');R(136,8,112,22,'#e9f4f2');R(136,8,112,4,'#2fae7a');R(136,26,112,4,'#3aa0d8');stSign(c,'KUMAR MART 24',192,13,'#14305a',1,2);
  R(140,36,104,60,'#f4f0d8');R(140,36,104,4,'#ffffff');
  const goods=['#e5484d','#3f78d0','#3fa34d','#f0a500','#c05299'];
  [142,218].forEach(x0=>{for(let s=0;s<4;s++){const y=44+s*12;R(x0,y+8,24,2,'#8a86a8');for(let i=0;i<6;i++)R(x0+1+i*4,y+1+(rnd(2)),3,7-rnd(2),goods[rnd(5)])}});
  R(170,40,44,56,'#bfe4ee');R(172,42,19,54,'#e8fbff');R(193,42,19,54,'#e8fbff');R(191,40,2,56,'#4a5c7a');R(187,66,2,8,'#4a5c7a');R(195,66,2,8,'#4a5c7a');[50,62,74].forEach(y=>{R(175,y,13,7,'#9ac4d8');R(196,y,13,7,'#9ac4d8')});
  /* arcade */
  R(264,4,114,92,'#24123e');R(268,8,106,24,'#120a26');R(268,8,106,2,'#b14dff');R(268,30,106,2,'#b14dff');stSign(c,'ARCADE',321,12,'#ff6fe0',2,2);
  R(272,36,80,60,'#0e0a1e');for(let i=0;i<4;i++){const x=276+i*19;R(x,52,15,38,['#3a2a7a','#5a2670','#26467a','#6a2458'][i]);R(x+2,56,11,11,['#59e0ff','#ff6fe0','#7dff9a','#ffd24a'][i]);R(x+4,59,3,3,'#ffffff');R(x+2,70,11,3,'#15102c');R(x+4,70,2,2,'#ff5c5c');R(x+9,70,2,2,'#ffd24a')}
  R(354,36,20,60,'#2b1040');R(356,38,16,56,'#14081f');['ゲ','ー','ム'].forEach((ch,i)=>ch==='ー'?R(363,60,2,11,'#ff6fe0'):stText(c,ch,364,40+i*17,'#ff6fe0',12));
  /* alleys, poles and wires */
  [[122,8],[254,8]].forEach(([x,w])=>{R(x,0,w,96,'#0d0a1f');R(x+3,0,2,96,'#3a3458')});
  c.strokeStyle='#0b0818';c.lineWidth=1;[[1,9],[3,13]].forEach(([a,b])=>{c.beginPath();c.moveTo(0,a);c.quadraticCurveTo(190,b,384,a-2);c.stroke()});
  /* pavement */
  R(0,96,384,48,'#3b3660');for(let y=96;y<144;y+=16)for(let x=0;x<384;x+=16){R(x,y,15,15,(x/16+y/16)%2?'#443e6c':'#47416f');R(x,y,15,1,'#544d80');if(!rnd(5))R(x+rnd(12),y+rnd(12),2,1,'#c9619c')}
  R(0,142,384,3,'#8d86b8');R(0,145,384,3,'#211c3e');
  /* road */
  R(0,148,384,60,'#201c3c');for(let i=0;i<700;i++)R(rnd(384),148+rnd(60),1,1,rnd(2)?'#2b2650':'#191532');
  for(let x=8;x<384;x+=40)R(x,178,22,3,'#8f8aae');for(let y=150;y<206;y+=9)R(24,y,30,5,'#aaa5c4');
  [[120,190],[286,166]].forEach(([x,y])=>{c.fillStyle='#15112a';c.beginPath();c.ellipse(x,y,13,6,0,0,7);c.fill();c.strokeStyle='#4a447a';c.stroke();R(x-8,y,16,1,'#3a355e')});
  /* light from the shops on the wet ground */
  c.globalCompositeOperation='lighter';
  [[18,50,'#6a3410'],[72,36,'#5a2c0e'],[142,100,'#2c3a46'],[272,80,'#3c1450'],[356,18,'#48103c']].forEach(([x,w,col])=>{for(let y=98;y<204;y+=2){const a=1-(y-98)/120;c.globalAlpha=a*.75;for(let i=0;i<w/14;i++){const len=2+rnd(9);R(x+rnd(Math.max(1,w-len)),y,len,1,col)}}});
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
  /* lamp post */
  R(126,62,3,80,'#57517c');R(122,138,11,5,'#2a2548');R(118,58,19,6,'#6a648f');R(121,63,13,3,'#fff1b0');c.globalAlpha=.13;c.fillStyle='#ffe9a0';c.beginPath();c.moveTo(121,66);c.lineTo(134,66);c.lineTo(154,142);c.lineTo(102,142);c.fill();c.globalAlpha=1;
  /* drinks machine */
  R(353,66,26,46,'#2455a8');R(353,66,26,3,'#5b8ce0');R(356,71,20,24,'#e8f6ff');for(let r=0;r<3;r++)for(let i=0;i<4;i++)R(358+i*5,73+r*8,3,6,goods[(r+i)%5]);R(356,99,20,7,'#0e1c40');
  /* noodle board */
  R(48,122,16,20,'#8a5a30');R(50,124,12,15,'#1d2a24');R(53,129,6,3,'#fff0d0');R(52,126,8,1,'#d8f0c0');
  /* planter */
  R(272,148,48,12,'#4c4668');R(272,148,48,2,'#77709c');for(let i=0;i<26;i++){const x=274+rnd(42),y=140+rnd(9);R(x,y,5,4,rnd(2)?'#2f7a52':'#3f9a62');if(!rnd(4))R(x+1,y+1,2,2,'#ff7ac0')}
  /* railing at the near edge */
  R(0,208,384,16,'#15102b');R(0,208,384,2,'#6a648f');for(let x=4;x<384;x+=18)R(x,208,3,14,'#4a447a');
  return k}

function stImage(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})}
function streetPage(){
  const me=run;el('<h1>Neon Street</h1>');
  const wrap=el(`<div class="street"><div class="st-frame"><canvas role="img" aria-label="A rainy neon street with a ramen shop, Kumar Mart and an arcade. Kai and Rin are on the pavement."></canvas>
    <button type="button" class="st-box" hidden><b></b><span aria-live="polite"></span><i aria-hidden="true">▼</i></button></div>
    <p class="st-goal" aria-live="polite"></p><p class="st-keys">Arrow keys to walk, E to talk.</p>
    <div class="st-pad"><div class="st-cross">${['up','left','right','down'].map(d=>`<button type="button" data-d="${d}" aria-label="Walk ${d}"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 3 18 16H2z" fill="currentColor"/></svg></button>`).join('')}</div><button type="button" class="st-talk">Talk</button></div>
    <div class="row"><a class="btn" href="#world">Back to the map</a></div></div>`);
  const frame=wrap.querySelector('.st-frame'),cv=wrap.querySelector('canvas'),g=cv.getContext('2d'),box=wrap.querySelector('.st-box'),goal=wrap.querySelector('.st-goal');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches,VH=208;let k=3;
  const size=()=>{const dpr=devicePixelRatio||1,dev=Math.floor(wrap.clientWidth*dpr);const room=Math.floor((innerHeight-(frame.getBoundingClientRect().top+scrollY)-(matchMedia('(pointer: fine)').matches?100:140))*dpr);k=Math.max(1,Math.min(Math.floor(dev/220),Math.floor(room/VH)));cv.width=Math.min(ST_W*ST_T,Math.floor(dev/k));cv.height=VH;cv.style.width=cv.width*k/dpr+'px';cv.style.height=VH*k/dpr+'px';frame.style.width=cv.style.width};
  size();
  const DIR={down:[0,1,0],up:[0,-1,1],left:[-1,0,2],right:[1,0,3]},at={x:11,y:9,face:'up',from:null,t:0,steps:0};
  const met={};let talk=null,held=null,art=null,last=0;
  const objective=()=>goal.textContent=!met.kai?'Goal: talk to Kai, the one in the purple jacket.':!met.rin?'Goal: find Rin.':'Gym 1 is next. Rin is waiting on the roof.';
  objective();
  const ahead=()=>{const [dx,dy]=DIR[at.face];return [at.x+dx,at.y+dy]};
  const target=()=>{const [x,y]=ahead();for(const n in stNPC)if(stNPC[n][0]===x&&stNPC[n][1]===y)return n;return at.face==='up'&&at.y===6?stDoors[at.x]:null};
  const say=()=>{const [who,text]=talk.lines[talk.i],name=who==='me'?pal.name||'You':who?who[0].toUpperCase()+who.slice(1):'';box.hidden=false;box.querySelector('b').textContent=name;box.querySelector('b').hidden=!name;box.querySelector('span').textContent=text;if(pal.sound)speak(text)};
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
  const sprite=(sheet,row,frame,tx,ty)=>{g.fillStyle='rgba(6,4,18,.45)';g.beginPath();g.ellipse(tx+8,ty+14,9,3,0,0,7);g.fill();g.drawImage(sheet,frame*32,row*40,32,40,tx-8,ty-24,32,40)};
  const drops=[...Array(90)].map((_,i)=>[(i*97)%384,(i*53)%224,3+i%4]);
  function draw(now){
    if(me!==run||!cv.isConnected){leave();return}
    const dt=Math.min(50,now-(last||now));last=now;
    if(at.from){at.t+=dt/170;if(at.t>=1){at.from=null;at.t=0}}
    if(!at.from&&held)go(held);
    const px=Math.round((at.from?at.from[0]+(at.x-at.from[0])*at.t:at.x)*ST_T),py=Math.round((at.from?at.from[1]+(at.y-at.from[1])*at.t:at.y)*ST_T);
    const camX=Math.max(0,Math.min(ST_W*ST_T-cv.width,px+8-Math.floor(cv.width/2))),camY=0;
    g.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,-camX,-camY);g.drawImage(art.back,0,0);
    const people=[['kai',...stNPC.kai],['rin',...stNPC.rin]].map(([n,x,y])=>({y:y*16,draw:()=>{const near=Math.abs(at.x-x)+Math.abs(at.y-y)===1,row=near?(at.x<x?2:at.x>x?3:at.y<y?1:0):0;sprite(art[n],row,0,x*16,y*16);
      if(!met[n]){const bx=x*16+4,by=y*16-36+(still?0:Math.round(Math.sin(now/220)));g.fillStyle='#fff';g.fillRect(bx-1,by-1,10,12);g.fillStyle='#e8459a';g.fillRect(bx,by,8,10);g.fillStyle='#fff';g.fillRect(bx+3,by+1,2,5);g.fillRect(bx+3,by+7,2,2)}}}));
    people.push({y:py,draw:()=>sprite(art.me,DIR[at.face][2],at.from&&at.t<.75?1+at.steps%2:0,px,py)});
    people.sort((a,b)=>a.y-b.y).forEach(p=>p.draw());
    g.fillStyle='rgba(170,200,255,.38)';for(const d of drops){const y=still?d[1]:(d[1]+now*d[2]/22)%224,x=(d[0]-y/5+384)%384;g.fillRect(Math.round(x),Math.round(y),1,d[2]+2)}
    g.setTransform(1,0,0,1,0,0);
    requestAnimationFrame(draw)}
  Promise.all([stImage(STREET_SHEETS.me),stImage(STREET_SHEETS.kai),stImage(STREET_SHEETS.rin)]).then(([mine,kai,rin])=>{if(me!==run)return;art={me:mine,kai,rin,back:stBackdrop()};wrap.dataset.ready='1';
    /* for the tests */
    window.stState=()=>({x:at.x,y:at.y,face:at.face,talking:!!talk,met:{...met}});requestAnimationFrame(draw)});
}
