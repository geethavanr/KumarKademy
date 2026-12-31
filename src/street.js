/* ---- grade 8, "The Midnight Ledger", the neon street: a rainy street you walk tile by tile, with Kai and Rin.
   This is the template for every location: art cut from picture sheets (art/street/: a backdrop of ground tiles and
   shopfronts, plus one picture per prop), an invisible tile grid on the pavement, and a list of what you cannot walk through. ---- */
const STREET_SHEETS=__STREET_SPRITES__;
/* who says what. 'me' is the player */
const STREET_TALK={
  kai:[['kai','There goes the ramen shop. Dark again.'],['kai','It’s the Muddler. Everyone says so.'],['me','I saw him tonight. He was taking a lost Kmon home, nowhere near here.'],['kai','...You’re sure? Tell Rin. She actually listens.']],
  kai2:[['kai','Rin’s just up the street. Off you go, Fixer.']],
  rin:[['rin','The numbers aren’t gone. Someone is editing the ledger.'],['me','So it might not be the Muddler?'],['rin','Let’s not guess. The ledger drops below zero after midnight, and it never should.'],['rin','Meet me on the roof for Gym 1. Bring your negative numbers.']],
  ramen:[['','The ramen shop. It smells amazing. Daigo is busy at the stove.']],
  mart:[['','Kumar Mart, open 24 hours. Rin’s gym is up on the roof.']],
  arcade:[['','The arcade. Lights, buttons, and one machine that looks suspicious.']]};
/* everything below is measured in pixels of the street picture (art/street/prepare.py makes it) */
const ST_DIR='street/',ST_W=1408,ST_H=1700,ST_T=80,ST_COLS=17,ST_ROWS=4,ST_S=3.5;
const stX=c=>40+c*ST_T, stY=r=>1080+r*ST_T;            // where your feet are on a tile
const stNPC={kai:[6,3],rin:[11,3]},stDoors={3:'ramen',4:'ramen',9:'mart',10:'mart',15:'arcade',16:'arcade'};
/* the props: picture, middle, where it touches the ground, width, height. A character is about half a vending machine */
const ST_PROPS=[['sign',128,1034,120,118],['plant',232,1028,96,84],['vend_blue',470,1036,172,250],['crates',610,1032,180,108],
  ['vend_red',955,1036,172,250],['cabinet',1100,1032,128,186],
  ['lamp',36,1362,98,430],['bin',116,1352,92,112],['bike',272,1352,220,136],['cone',1222,1348,86,90]];
/* what you cannot walk through: [left, right, top, bottom] */
const ST_BLOCKS=[[65,190,0,1100],[190,270,0,1100],[385,555,0,1100],[520,700,0,1100],[870,1040,0,1100],[1040,1165,0,1100],
  [0,70,1290,1500],[70,160,1290,1500],[165,385,1290,1500],[1180,1265,1290,1500]];
/* nobody stands right up against someone else: the four tiles round a person are kept clear, so you talk across a gap */
const stSolid=(c,r)=>c<0||c>=ST_COLS||r<0||r>=ST_ROWS||ST_BLOCKS.some(([a,b,y0,y1])=>stX(c)>a&&stX(c)<b&&stY(r)>y0&&stY(r)<y1)||Object.values(stNPC).some(p=>Math.abs(p[0]-c)+Math.abs(p[1]-r)<=1);
/* glows that breathe: x, y, half width, half height, colour, strength */
const ST_GLOWS=[[1155,662,220,85,'255,70,210',.2],[60,760,65,75,'255,110,50',.26],[419,760,65,75,'255,110,50',.26],[36,1003,100,100,'255,210,120',.5],[36,1345,115,42,'255,200,110',.22],[705,670,250,65,'110,170,255',.07],[780,880,120,130,'150,200,255',.08]];
/* where raindrops land */
const ST_RINGS=[[210,1275],[420,1320],[655,1335],[860,1270],[1150,1285],[1330,1210],[560,1180],[300,1130],[1060,1150],[180,1500],[520,1580],[760,1440],[1150,1530],[1300,1640]];
/* what each person's blink paints over: eye boxes on the front-facing frame */
const ST_EYES={kai:[[12,14,3,2],[17,14,2,2]],rin:[[11,15,3,2],[17,15,3,2]]};
const ST_COLOURS={kai:'#c58bff',rin:'#63d8ff',me:'#7ee08a'};

function stGlow(c,x,y,rx,ry,rgb,a){c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}
function stImage(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})}
/* the same sheet with the eyes shut */
function stBlink(sheet,eyes){const k=document.createElement('canvas');k.width=sheet.width;k.height=sheet.height;const c=k.getContext('2d');c.drawImage(sheet,0,0);
  for(const [x,y,w,h] of eyes){const skin=document.createElement('canvas').getContext('2d');skin.drawImage(sheet,x+1,y+h+1,1,1,0,0,1,1);const d=skin.getImageData(0,0,1,1).data;
    c.fillStyle=`rgb(${d[0]},${d[1]},${d[2]})`;c.fillRect(x,y,w,h);c.fillStyle='rgba(60,30,50,.75)';c.fillRect(x,y+h-1,w,1)}
  return k}

function streetPage(){
  const me=run;el('<h1 class="st-title">Neon Street</h1>');
  const wrap=el(`<div class="street"><div class="st-frame"><canvas role="img" aria-label="A rainy neon street with a ramen shop, Kumar Mart and an arcade. Kai and Rin are on the pavement."></canvas>
    <p class="st-goal" aria-live="polite"></p><button type="button" class="st-box" hidden><b></b><span aria-live="polite"></span><i aria-hidden="true">▼</i></button></div>
    <p class="st-keys">Arrow keys or WASD to walk, E to talk.</p>
    <div class="st-pad"><div class="st-cross">${['up','left','right','down'].map(d=>`<button type="button" data-d="${d}" aria-label="Walk ${d}"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 3 18 16H2z" fill="currentColor"/></svg></button>`).join('')}</div><button type="button" class="st-talk">Talk</button></div>
    <div class="row"><a class="btn" href="#world">Back to the map</a></div></div>`);
  const frame=wrap.querySelector('.st-frame'),cv=wrap.querySelector('canvas'),g=cv.getContext('2d'),box=wrap.querySelector('.st-box'),goal=wrap.querySelector('.st-goal');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* the view: about 1080 picture pixels tall, so the upper windows, the signs, the pavement and a strip of road all fit */
  let k=.5,vw=700,vh=1080,dpr=1;
  const size=()=>{dpr=devicePixelRatio||1;const w=Math.min(780,wrap.clientWidth-6),fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
    const room=innerHeight-(frame.getBoundingClientRect().top+scrollY)-(fine?110:266),h=Math.max(440,Math.min(room,w*1.5));
    k=Math.max(h/1080,w/ST_W);vw=Math.min(ST_W,w/k);vh=Math.min(ST_H,h/k);
    cv.style.width=vw*k+'px';cv.style.height=vh*k+'px';frame.style.width=cv.style.width;cv.width=Math.round(vw*k*dpr);cv.height=Math.round(vh*k*dpr)};
  size();
  const DIR={down:[0,1,0],up:[0,-1,1],left:[-1,0,2],right:[1,0,3]},at={x:3,y:2,face:'right',from:null,t:0,steps:0};
  const met={},since={};let talk=null,held=null,art=null,last=0,camX=null;
  const objective=()=>goal.textContent=!met.kai?'Goal: talk to Kai, the one in the purple jacket.':!met.rin?'Goal: find Rin.':'Gym 1 is next. Rin is waiting on the roof.';
  objective();
  /* you talk to someone you are facing, with a tile of space between you */
  const target=()=>{const [dx,dy]=DIR[at.face];for(const n in stNPC)if(stNPC[n][0]===at.x+dx*2&&stNPC[n][1]===at.y+dy*2)return n;return at.face==='up'&&at.y===0?stDoors[at.x]:null};
  const say=()=>{const [who,text]=talk.lines[talk.i],name=who==='me'?pal.name||'You':who?who[0].toUpperCase()+who.slice(1):'';box.hidden=false;const tag=box.querySelector('b');tag.textContent=name;tag.hidden=!name;tag.style.color=tag.style.borderColor=ST_COLOURS[who]||'#fff';box.querySelector('span').textContent=text;if(pal.sound)speak(text)};
  const act=()=>{
    if(talk){if(++talk.i<talk.lines.length)return say();met[talk.who]=1;talk=null;box.hidden=true;objective();return}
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
  /* a person with their feet at x,y: soft shadow, faint reflection, then the sprite. sink lowers the upper body a pixel, as if breathing */
  const person=(sheet,row,frame,x,y,bob,sink)=>{const S=ST_S,l=x-16*S,top=y-39.5*S;
    g.imageSmoothingEnabled=false;g.save();g.globalAlpha=.2;g.translate(0,y*2);g.scale(1,-1);g.drawImage(sheet,frame*32,row*40,32,40,l,top,32*S,40*S);g.restore();
    stGlow(g,x,y-2,44,15,'2,2,14',.8);
    if(sink){g.drawImage(sheet,frame*32,row*40+29,32,11,l,top+29*S,32*S,11*S);g.drawImage(sheet,frame*32,row*40,32,29,l,top+S,32*S,29*S)}
    else g.drawImage(sheet,frame*32,row*40,32,40,l,top-bob,32*S,40*S);
    g.imageSmoothingEnabled=true};
  const prop=([name,x,base,w,h])=>{stGlow(g,x,base-4,w*.62,name==='lamp'?16:22,'2,2,14',.72);g.drawImage(art.props[name],x-w/2,base-h,w,h)};
  const facing=(x,y)=>Math.abs(at.x-x)>Math.abs(at.y-y)?(at.x<x?2:3):(at.y<y?1:0);
  const drops=[...Array(90)].map((_,i)=>[(i*223)%ST_W,(i*389)%ST_H,18+i%4*5]);
  function draw(now){
    if(me!==run||!cv.isConnected){leave();return}
    const dt=Math.min(50,now-(last||now));last=now;
    if(at.from){at.t+=dt/230;if(at.t>=1){at.from=null;at.t=0}}
    if(!at.from&&held)go(held);
    const px=stX(at.from?at.from[0]+(at.x-at.from[0])*at.t:at.x),py=stY(at.from?at.from[1]+(at.y-at.from[1])*at.t:at.y);
    /* the camera slides along the street; its height stays put so the signs never leave the screen */
    const wantX=Math.max(0,Math.min(ST_W-vw,px-vw/2)),camY=Math.max(0,Math.min(430,ST_H-vh));
    camX=camX===null||still?wantX:camX+(wantX-camX)*Math.min(1,dt/120);
    const z=k*dpr;g.setTransform(z,0,0,z,-Math.round(camX*z),-Math.round(camY*z));g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.drawImage(art.back,0,0);
    /* rings where drops land */
    if(!still){g.lineWidth=1.6;ST_RINGS.forEach(([x,y],i)=>{const t=(now/1300+i*.29)%1;g.strokeStyle=`rgba(190,215,255,${.4*(1-t)})`;g.beginPath();g.ellipse(x,y,3+t*20,1.5+t*7,0,0,7);g.stroke()})}
    const things=ST_PROPS.map(p=>({feet:p[2]-6,draw:()=>prop(p)}));
    Object.entries(stNPC).forEach(([n,[c,r]],i)=>{const close=(talk&&talk.who===n)||Math.abs(at.x-c)+Math.abs(at.y-r)<=2,row=close?facing(c,r):0;
      const blink=!still&&row===0&&(now+i*1700)%3600<140,sink=!still&&(now+i*900)%2800<1200;
      things.push({feet:stY(r),draw:()=>person(blink?art.shut[n]:art[n],row,0,stX(c),stY(r),0,sink)})});
    /* one step per tile, left foot then right, with a little lift */
    const stepping=at.from&&at.t<.65;
    things.push({feet:py,draw:()=>person(art.me,DIR[at.face][2],stepping?1+at.steps%2:0,px,py,stepping?ST_S:0,false)});
    things.sort((a,b)=>a.feet-b.feet).forEach(t=>t.draw());
    /* neon and lamp light, steam from the ramen counter */
    g.globalCompositeOperation='lighter';
    ST_GLOWS.forEach(([x,y,rx,ry,rgb,a],i)=>{const hum=still?1:1+.14*Math.sin(now/520+i*1.7)-(i===0&&now%4200<80?.55:0);stGlow(g,x,y,rx,ry,rgb,a*hum)});
    g.globalCompositeOperation='source-over';
    if(!still)[[140,900],[215,895]].forEach(([x,y],i)=>{for(let j=0;j<3;j++){const t=(now/2200+j/3+i*.4)%1;stGlow(g,x+Math.sin(t*6+j)*9,y-t*85,13+t*16,11+t*14,'235,235,250',.2*(1-t))}});
    /* thin, slow rain */
    g.strokeStyle='rgba(185,205,255,.28)';g.lineWidth=1.4;g.beginPath();
    for(const [x0,y0,len] of drops){const y=still?y0:(y0+now*len/62)%ST_H,x=(x0-y*.12+ST_W)%ST_W;g.moveTo(x,y);g.lineTo(x-len*.12,y+len)}
    g.stroke();
    /* a small mark over anyone you have not met: it hops once when it first comes into view */
    for(const [n,[c,r]] of Object.entries(stNPC))if(!met[n]&&!talk){const x=stX(c),seen=x>camX+20&&x<camX+vw-20;if(seen&&!since[n])since[n]=now;
      const t=since[n]?now-since[n]:999,hop=!still&&t<420?Math.sin(t/420*Math.PI)*22:0,y=stY(r)-166-hop;
      g.fillStyle='#fff';g.fillRect(x-9,y-2,18,26);g.fillStyle='#e8459a';g.fillRect(x-7,y,14,22);g.fillStyle='#fff';g.fillRect(x-2,y+3,4,11);g.fillRect(x-2,y+16,4,4)}
    requestAnimationFrame(draw)}
  const names=[...new Set(ST_PROPS.map(p=>p[0]))];
  Promise.all([ST_DIR+'back.jpg',STREET_SHEETS.me,STREET_SHEETS.kai,STREET_SHEETS.rin,...names.map(n=>ST_DIR+n+'.png')].map(stImage)).then(([back,mine,kai,rin,...props])=>{if(me!==run)return;
    art={back,me:mine,kai,rin,props:Object.fromEntries(names.map((n,i)=>[n,props[i]])),shut:{kai:stBlink(kai,ST_EYES.kai),rin:stBlink(rin,ST_EYES.rin)}};wrap.dataset.ready='1';
    /* for the tests */
    window.stState=()=>({x:at.x,y:at.y,face:at.face,talking:!!talk,met:{...met}});requestAnimationFrame(draw)});
}
