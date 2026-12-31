/* ---- grade 8, the night city. One saved look (the "recipe") drives everything: the pixel sprite that walks the
   map, and the low-poly 3D model in the dress-up preview and the cutscenes. ---- */
const inCity=()=>{try{return (arenaGrade||gradeNow())===8}catch(e){return false}};
const CAST={
  rin:{adult:1,skin:'#e9bc9b',hair:'#211a24',style:'long',eyes:'#4a2f1c',eyeshape:'almond',lashes:'yes',brows:'soft',outfit:'jacket',coat:'#f5f2ee',fur:1,top:'#22202b',shirt:'#fffdf8',bottom:'skirt',legs:'#5d83bd',shoes:'#f7f5f2',boots:1,pop:1},
  kai:{adult:1,skin:'#d9a582',hair:'#d9dde8',style:'spiky',eyes:'#5a3320',eyeshape:'round',brows:'soft',outfit:'jacket',coat:'#e9e6f2',top:'#f4f2fa',shirt:'#e9e6f2',design:'star',print:'#7c4dbc',bottom:'pants',legs:'#2a2d3a',shoes:'#1d1c24',extra:'shades',cross:1}};
/* everything a child chose, and nothing decided by boy or girl. People in the street only carry a few colours. */
function recipeOf(o){
  if(o.cast)return CAST[o.cast];
  const robot=o.kind==='robot',npc=o.npc,v=(k,d)=>npc?d:o[k]||d,outfit=v('outfit','tee'),bottom=v('bottom','pants'),shirt=o.shirt||'#2f9e8f',jacket=outfit==='jacket';
  return {robot:robot?1:0,skin:robot?o.colour||'#9fb4c8':o.skin,hair:o.hair,style:robot?'bald':npc?(typeof npc==='string'?npc:'short'):o.hairstyle||'short',eyes:v('eyes','#4a2f1c'),
    face:v('faceshape','oval'),eyeshape:v('eyestyle','round'),brows:v('brows','soft'),nose:v('nose','button'),freckles:v('freckles','no'),lashes:v('lashes','no'),
    extra:v('extra','none'),glasses:v('glasses','none'),hearing:v('hearing','none'),size:v('size','medium'),
    outfit,shirt,design:v('design','plain'),coat:jacket?'#232741':shirt,top:jacket?'#e8e6ef':shirt,print:jacket?shirt:'#ffffff',
    bottom,legs:outfit==='overalls'?'#4a6fa5':bottom==='skirt'?'#4a4f68':'#33384a',shoes:v('shoes','#e8e9ef')};
}
const tint_=(c,d)=>/^#[0-9a-f]{6}$/i.test(c)?shade(c,d):c;
/* ---- the sprite: 32 by 48, built in layers, three steps in each direction, a one-pixel dark outline ---- */
function drawSprite(c,view,frame){
  const W=32,Hh=48,g=Array(W*Hh).fill(null);
  const set=(x,y,col)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<W&&y<Hh)g[y*W+x]=col};
  const R=(x,y,w,h,col)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,col)};
  const E=(cx,cy,rx,ry,col,keep)=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2<=1&&(!keep||keep(x,y)))set(x,y,col)};
  const ink='#14101f',side=view==='side',up=view==='up',down=view==='down';
  const skin=c.skin,sk=tint_(skin,-38),hc=c.style==='hijab'||c.style==='patka'?tint_(c.shirt,-14):c.hair,hd=tint_(hc,-28),hl=tint_(hc,58);
  const leg=c.size==='small'?9:c.size==='big'?13:11,feet=46,hip=feet-leg,neck=hip-10,cy=neck-8,cx=16;
  const st=c.style,hat=c.extra==='cap'||c.extra==='beanie';
  /* hair that hangs behind the head */
  const back=()=>{
    const fall=(to,half,wavy)=>{for(let y=cy;y<=to;y++){const w=half+(wavy?(y%4<2?1:0):0)-(y>to-2?1:0);R(side?cx:cx-w,y,side?w:w*2,1,y%5===4?hd:hc)}};
    if(st==='long')fall(neck+8,10);if(st==='waves')fall(neck+6,10,1);if(st==='bob')fall(neck-1,11);
    if(st==='afro')E(cx+(side?1:0),cy-2,13,12,hc);
    if(st==='hijab'){E(cx,cy,11.5,12,hc);R(side?cx-6:cx-9,neck-2,side?15:18,9,hc)}
    if(st==='ponytail'){const x=side?cx+9:cx+10;E(x,cy+1,3.5,4,hc);R(x-1,cy+3,4,10,hc);R(x,cy+13,2,3,hd)}
  };
  /* legs, shoes, then the top */
  const lift=i=>!side&&frame===i+1?2:0;
  const legs=()=>{
    const bare=c.bottom!=='pants'&&c.outfit!=='overalls';
    if(side){const spread=frame?4:0;[[1,spread],[0,-spread]].forEach(([far,dx])=>{for(let y=hip;y<feet-2;y++){const k=(y-hip)/(leg-2),x=cx-2+Math.round(dx*k);R(x,y,4,1,bare&&(c.bottom==='skirt'||k>.45)?(far?sk:skin):far?tint_(c.legs,-20):c.legs)}
      const fx=cx-2+dx;R(fx-2,feet-2,6,3,far?tint_(c.shoes,-30):c.shoes);R(fx-2,feet,6,1,tint_(c.shoes,-55))})}
    else [0,1].forEach(i=>{const x=i?cx+1:cx-5,end=feet-lift(i);for(let y=hip;y<end-2;y++)R(x,y,4,1,bare&&(c.bottom==='skirt'||y>hip+leg*.42)?(i?sk:skin):i?tint_(c.legs,-14):c.legs);
      R(i?x:x-1,end-2,5,3,c.shoes);R(i?x:x-1,end,5,1,tint_(c.shoes,-55));if(c.boots)R(x,end-6,4,4,c.shoes)});
    if(c.bottom==='skirt'){for(let y=0;y<5;y++){const w=(side?4:6)+Math.round(y*.6);R(cx-w,hip+y,w*2,1,y===4?tint_(c.legs,-25):c.legs)}}
    else R(side?cx-3:cx-5,hip,side?7:10,2,c.outfit==='overalls'?c.legs:tint_(c.legs,-18));
  };
  const chest=(x,y,w)=>{const d=c.design,m=c.print;
    if(c.outfit==='jersey'){R(cx-2,y+2,4,1,'#fff');R(cx,y+3,1,4,'#fff');R(cx-1,y+4,1,1,'#fff')}
    if(d==='stripes'){R(x,y+2,w,1,'#fff');R(x,y+5,w,1,'#fff')}
    else if(d==='star'){R(cx-1,y+2,2,6,m==='#ffffff'?'#ffd43b':m);R(cx-3,y+4,6,2,m==='#ffffff'?'#ffd43b':m)}
    else if(d==='heart'){const h='#ff4f79';R(cx-3,y+3,2,2,h);R(cx+1,y+3,2,2,h);R(cx-3,y+4,6,2,h);R(cx-2,y+6,4,1,h);R(cx-1,y+7,2,1,h)}
    else if(d==='rainbow')['#ff6b6b','#ffd43b','#69db7c','#74c0fc'].forEach((k,i)=>R(x,y+2+i,w,1,k))};
  const torso=()=>{
    const long=c.outfit==='hoodie'||c.outfit==='jacket',gold=c.design==='gold',main=gold?'#f5c518':c.coat,dk=tint_(main,-30),swing=frame?(frame===1?1:-1):0;
    if(side){R(cx-4,neck,8,10,main);R(cx+2,neck,2,10,dk);if(c.outfit==='jacket')R(cx-4,neck+1,2,9,c.top);
      const ax=cx-1+swing*2;R(ax,neck+1,3,long?8:4,dk);if(!long)R(ax,neck+5,3,4,skin);R(ax,neck+9,3,2,skin)}
    else{R(cx-6,neck,12,hip-neck,main);R(cx+3,neck,3,hip-neck,dk);
      [[cx-9,swing],[cx+6,-swing]].forEach(([ax,s],i)=>{R(ax,neck+1,3,long?8+s:4,i?dk:main);if(!long)R(ax,neck+5,3,4+s,i?sk:skin);R(ax,neck+9+s,3,2,skin)});
      if(c.outfit==='jacket'&&down){R(cx-3,neck,6,hip-neck,gold?'#ffd43b':c.top);R(cx-4,neck,1,hip-neck,tint_(c.shirt,0));R(cx+3,neck,1,hip-neck,c.shirt)}
      if(down)chest(c.outfit==='jacket'?cx-3:cx-6,neck,c.outfit==='jacket'?6:12);
      if(c.outfit==='hoodie'){R(cx-6,neck,12,2,dk);if(down){R(cx-4,hip-3,8,2,dk);R(cx-2,neck+1,1,4,'#fff');R(cx+1,neck+1,1,4,'#fff')}if(up)E(cx,neck+3,5,4,dk)}
      if(c.outfit==='jersey')R(cx-3,neck,6,1,'#fff');
      if(c.outfit==='overalls'){const b='#4a6fa5';R(cx-4,neck,2,5,b);R(cx+2,neck,2,5,b);R(cx-4,neck+5,8,hip-neck-5,b);if(down){set(cx-3,neck+5,'#ffd43b');set(cx+2,neck+5,'#ffd43b')}}}
    if(c.fur){R(cx-(side?4:7),neck-1,side?9:14,3,c.shirt==='#fffdf8'?c.shirt:tint_(c.shirt,30))}
    if(c.cross&&down){R(cx,neck+2,1,5,'#dfe4f2');R(cx-1,neck+3,3,1,'#dfe4f2')}
  };
  const head=()=>{
    R(cx-2,neck-2,4,3,sk);
    const rx=c.face==='round'?9.5:c.face==='pointed'?8.2:8.8,ry=c.face==='round'?8.6:9;
    E(cx,cy,rx,ry,skin);
    if(c.face==='square')R(cx-8,cy+1,16,6,skin);
    if(c.face==='pointed')E(cx,cy+6,4,4.6,skin);
    if(!side){R(cx-10,cy,2,4,skin);R(cx+8,cy,2,4,sk)}else E(cx+1,cy+2,2,2.5,sk);
  };
  const face=()=>{
    if(up)return;
    const eyeAt=x=>{const y=cy+1;
      if(c.eyeshape==='smiling'){set(x-1,y+1,ink);set(x,y,ink);set(x+1,y+1,ink);return}
      const tall=c.eyeshape==='big'?4:c.eyeshape==='almond'?2:3,wide=c.eyeshape==='almond'?3:2,ex=c.eyeshape==='almond'&&x<cx?x-1:x;
      R(ex,y,wide,tall,c.robot?'#16273a':c.eyes);R(ex,y,wide,1,ink);set(ex,y+1,'#fff')};
    const brow=(x,m)=>{const y=cy-2,col=tint_(c.hair,-12),b=c.brows;
      if(b==='thick'){R(x-1,y-1,4,2,col)}else if(b==='arched'){set(x-1,y,col);set(x,y-1,col);set(x+1,y-1,col);set(x+2*(m>0?1:0),y,col)}else R(x-1,y,b==='flat'?4:3,1,col)};
    const xs=side?[cx-6]:[cx-5,cx+3];
    xs.forEach((x,i)=>{brow(x,i?1:-1);eyeAt(x);if(c.lashes==='yes')set(i||side&&0?x+(c.eyeshape==='almond'?3:2):x-(c.eyeshape==='almond'&&x<cx?2:1),cy+1,ink)});
    if(side){set(cx-9,cy+4,skin);set(cx-9,cy+5,sk);R(cx-7,cy+7,3,1,'#8c3b44')}
    else{if(c.nose==='long')R(cx,cy+2,1,4,sk);else if(c.nose==='round')R(cx-1,cy+5,2,1,sk);else set(cx,cy+5,sk);
      R(cx-2,cy+7,4,1,'#8c3b44');set(cx-3,cy+6,'#8c3b44');set(cx+2,cy+6,'#8c3b44')}
    if(c.freckles==='yes')(side?[[-6,4],[-4,5]]:[[-6,5],[-4,6],[3,6],[5,5]]).forEach(([x,y])=>set(cx+x,cy+y,tint_(skin,-70)));
  };
  const hair=()=>{
    if(st==='bald'){if(!up)R(cx-4,cy-7,3,1,tint_(skin,40));return}
    const top=cy-9,line=cy-4,cap=(rx=9.6,ry=9.8,to=line,lift=0)=>E(cx,cy-1-lift,rx,ry,hc,(x,y)=>up?y<=cy+4:side?y<=to||x>=cx+1&&y<=cy+4:y<=to||Math.abs(x+.5-cx)>7.4&&y<=cy+2);
    const bumps=(pts,r)=>pts.forEach(([x,y])=>E(cx+x,cy+y,r,r,hc));
    if(st==='hijab'){E(cx,cy-1,11,11,hc,(x,y)=>up||y<line||(side?x>cx-2:Math.abs(x+.5-cx)>7.6));if(!up)R(side?cx-7:cx-6,cy+8,side?14:12,3,hc);return}
    if(st==='patka'){cap(9.8,9.8,line);E(cx,cy-10,3.5,3,hc);R(cx-9,line-1,18,1,hd);return}
    if(st==='buzz'){E(cx,cy-.5,9,9.2,hd,(x,y)=>(up?y<=cy+3:y<=line-1||side&&x>cx+1&&y<=cy+2)&&(x+y)%2===0);E(cx,cy-.5,9,9.2,hc,(x,y)=>y<=line-3);return}
    if(st==='fade'){E(cx,cy-1,9,9.4,hd,(x,y)=>(y<=cy+(up?3:0))&&(x+y)%2===0&&(up||y<=line||Math.abs(x+.5-cx)>6.5||side&&x>cx+1));R(cx-6,top-1,12,6,hc);return}
    if(st==='mohawk'){E(cx,cy-.5,9,9.2,hd,(x,y)=>(up?y<=cy+3:y<=line)&&(x+y)%3===0);if(side)E(cx+1,cy-9,8,4,hc);else R(cx-2,top-3,4,up?18:8,hc);return}
    if(st==='cornrows'){cap(9,9.4,line);for(let x=cx-8;x<=cx+8;x+=3)for(let y=top;y<=(up?cy+4:line);y++)if(g[y*W+x]===hc)set(x,y,hd);return}
    cap();
    if(st==='spiky'){[[-8,-5,-12,-9],[-5,-8,-7,-14],[0,-9,0,-15],[5,-8,8,-14],[8,-5,12,-9],[side?9:-9,0,side?13:-12,0]].forEach(([x,y,tx,ty])=>{for(let k=0;k<=6;k++){const f=k/6,w=Math.round((1-f)*3)+1;R(Math.round(cx+x+(tx-x)*f-w/2),Math.round(cy+y+(ty-y)*f),w,1,hc)}});if(!up)[-5,-1,3].forEach(x=>R(cx+x,line+1,2,2,hc))}
    if(st==='short'&&!up)R(side?cx-9:cx-6,line,side?6:12,1,hc);
    if(st==='side'&&!up)for(let i=0;i<13;i++)R(cx-9+i,line-1,1,Math.max(1,4-Math.floor(i/3)),hc);
    if(st==='curtains'&&!up){[0,1,2,3,4].forEach(i=>{R(cx-9,line+i,Math.max(2,6-i),1,hc);R(cx+9-Math.max(2,6-i),line+i,Math.max(2,6-i),1,hc)});R(cx,top+1,1,6,hd)}
    if(st==='curly')bumps([[-9,-2],[-8,-6],[-4,-9],[0,-10],[4,-9],[8,-6],[9,-2],[-9,2],[9,2]],2.8);
    if(st==='afro')E(cx+(side?1:0),cy-6,12,7.5,hc,(x,y)=>up||y<line);
    if(st==='puffs')bumps(side?[[5,-9]]:[[-8,-9],[8,-9]],4.6);
    if(st==='bun'){const [bx,by]=hat?[side?9:0,up?4:0]:[side?4:0,-11];if(!hat||side||up){E(cx+bx,cy+by,4,3.6,hc);R(cx+bx-3,cy+by+3,6,1,hd)}}
    if(st==='ponytail'){R(side?cx+7:cx+8,cy-4,3,3,'#ff6fa5');if(up){R(cx-2,cy,4,14,hc);R(cx-2,cy-1,4,1,'#ff6fa5')}}
    if(st==='pigtails')(side?[[9,3]]:[[-12,4],[12,4]]).forEach(([x,y])=>{E(cx+x,cy+y,3.6,5.5,hc);R(cx+x-1,cy+y-5,3,1,'#ff6fa5')});
    if(st==='braids')(side?[5]:up?[-7,-2,3,7]:[-10,8]).forEach(x=>{for(let y=cy;y<=neck+7;y++)R(cx+x+(y%3===0?1:0),y,2,1,y%3===2?hd:hc);R(cx+x,neck+8,3,2,'#ffd43b')});
    if(st==='locs')(side?[1,4,7]:up?[-9,-6,-3,0,3,6]:[-11,-9,7,9]).forEach((x,i)=>{const to=neck+2+(i%2)*3;for(let y=cy-4;y<=to;y++)R(cx+x,y,2,1,y%3===0?hl:hc)});
    if(st==='long'||st==='waves'||st==='bob'){if(!up&&!side){const to=st==='bob'?neck-1:neck+4;R(cx-10,cy-3,3,to-cy+3,hc);R(cx+7,cy-3,3,to-cy+3,hc)}else if(up){for(let y=cy;y<=(st==='bob'?neck:neck+7);y++)R(cx-9-(st==='waves'&&y%4<2?1:0),y,18+(st==='waves'&&y%4<2?2:0),1,y%5===4?hd:hc)}if(!up)R(side?cx-9:cx-7,line,side?5:8,1,hc)}
    R(cx-5,top+2,3,1,hl);
  };
  const wear=()=>{
    const e=c.extra,col=tint_(c.shirt,8),dk=tint_(c.shirt,-30),top=cy-10;
    if(hat&&c.style!=='hijab')for(let y=0;y<top+3;y++)for(let x=0;x<W;x++)g[y*W+x]=null; /* a hat presses tall hair flat */
    if(e==='cap'){E(cx,cy-4,9.6,7,col,(x,y)=>y<=cy-5);R(cx-9,cy-5,18,1,dk);if(down)R(cx-7,cy-4,14,2,dk);else if(side)R(cx-14,cy-5,7,2,dk);else R(cx-2,cy-7,4,2,dk)}
    if(e==='beanie'){E(cx,cy-4,9.8,8,col,(x,y)=>y<=cy-5);R(cx-10,cy-6,20,3,dk);E(cx,cy-12,2,2,'#fff')}
    if(e==='band')R(cx-9,cy-7,18,2,'#ffd43b');
    if(e==='bow'){const x=cx+(side?3:5),y=cy-9;R(x-4,y-2,3,5,'#ff5c9d');R(x+2,y-2,3,5,'#ff5c9d');R(x-1,y-1,3,3,'#ff9cc4')}
    if(e==='flower'){const x=cx+(side?3:7),y=cy-6;E(x,y,3.4,3.4,'#fff');R(x-1,y-1,2,2,'#ffc21a')}
    if(e==='headphones'){const cup='#ff5c5c';if(side){R(cx+2,top,2,cy-top,'#c3ccd8');E(cx+3,cy+1,2.4,3.2,cup)}else{for(let x=-10;x<=9;x++)set(cx+x,Math.round(cy-11+((x+.5)/10)**2*8),'#c3ccd8'),set(cx+x,Math.round(cy-10+((x+.5)/10)**2*8),'#8793a8');R(cx-12,cy-1,4,7,cup);R(cx+8,cy-1,4,7,cup)}}
    if(e==='earrings'){if(side)R(cx+1,cy+5,2,3,'#ffc21a');else{R(cx-10,cy+4,2,3,'#ffc21a');R(cx+8,cy+4,2,3,'#ffc21a')}}
    if(e==='shades'){R(cx-7,cy-7,side?4:5,3,'#6b32a8');if(down){R(cx+2,cy-7,5,3,'#6b32a8');R(cx-2,cy-6,4,1,'#d8c27a')}}
    if(c.glasses!=='none'&&c.glasses&&!up){const fr='#2b3a55';(side?[cx-7]:[cx-6,cx+2]).forEach(x=>{const y=cy;
      if(c.glasses==='sun'){R(x,y,5,4,'#1b1f2a');set(x+1,y+1,'#5a6b8c')}else{R(x,y,5,1,fr);R(x,y+4,5,1,fr);R(x,y+1,1,3,fr);R(x+4,y+1,1,3,fr);if(c.glasses==='round')[[0,0],[4,0],[0,4],[4,4]].forEach(([a,b])=>set(x+a,y+b,skin))}});
      if(!side)R(cx-1,cy+1,3,1,fr);else R(cx-2,cy+1,4,1,fr)}
    if(c.hearing==='yes')(side?[[e==='headphones'?cx+6:cx+2,cy-1]]:[[cx-11,cy-1],[cx+9,cy-1]]).forEach(([x,y])=>{R(x,y,2,4,'#18c5d6');set(x,y+4,'#f1d3b8')});
    if(c.robot){R(cx,top-3,1,4,'#8793a8');R(cx-1,top-5,3,2,'#ff5c5c')}
    if(c.pop&&down){R(cx+3,cy+7,3,1,'#fff');R(cx+6,cy+5,3,3,'#ff4fa3')}
  };
  back();legs();torso();head();face();hair();wear();
  /* one dark pixel around the whole figure */
  const out=g.slice();
  for(let y=0;y<Hh;y++)for(let x=0;x<W;x++)if(!g[y*W+x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>x+a>=0&&x+a<W&&y+b>=0&&y+b<Hh&&g[(y+b)*W+x+a]))out[y*W+x]=ink;
  return out;
}
const sheets=new Map();
function spriteURL(c,view,frame){
  const key=JSON.stringify(c)+view+frame;let url=sheets.get(key);if(url)return url;
  const px=drawSprite(c,view==='right'?'side':view==='left'?'side':view,frame),cv=document.createElement('canvas');cv.width=32;cv.height=48;const x2=cv.getContext('2d');
  px.forEach((col,i)=>{if(col){x2.fillStyle=col;x2.fillRect(view==='right'?31-i%32:i%32,i/32|0,1,1)}});
  url=cv.toDataURL();sheets.set(key,url);if(sheets.size>600)sheets.delete(sheets.keys().next().value);return url;
}
/* every sprite pixel covers a whole number of screen pixels, however big the drawing around it is */
const pix=(url,tall,midX,feetY)=>`<image href="${url}" data-tall="${tall}" data-mid="${midX}" data-feet="${feetY}" x="${midX-tall/3}" y="${feetY-tall*47/48}" width="${tall*2/3}" height="${tall}" preserveAspectRatio="none" style="image-rendering:pixelated"/>`;
function snapPix(){
  const dpr=devicePixelRatio||1;
  document.querySelectorAll('image[data-tall]').forEach(im=>{const m=im.getScreenCTM();if(!m)return;const per=Math.hypot(m.a,m.b)*dpr;if(!per)return;
    const tall=+im.dataset.tall,n=Math.max(1,Math.round(tall*per/48)),h=48*n/per,w=h*2/3;if(Math.abs(+im.getAttribute('height')-h)<.001)return;
    im.setAttribute('width',w);im.setAttribute('height',h);im.setAttribute('x',+im.dataset.mid-w/2);im.setAttribute('y',+im.dataset.feet-h*47/48)});
}
let snapDue=0;const snapSoon=()=>{if(!snapDue)snapDue=requestAnimationFrame(()=>{snapDue=0;snapPix()})};
new MutationObserver(snapSoon).observe(document.documentElement,{childList:true,subtree:true});addEventListener('resize',snapSoon);
function cityWalker(c,dir,phase){
  const view=dir[0]?(dir[0]>0?'right':'left'):dir[1]<0?'up':'down',step=Math.sin(phase*Math.PI*2),frame=Math.abs(step)<.5?0:step>0?1:2;
  return pix(spriteURL(c,view,frame),72,32,61);
}
/* a standing person: the 3D model once it is loaded, the sprite until then (or if 3D will not run) */
function cityFigure(c,pose,mood,extra){
  let shot=null;try{shot=window.KK3D&&KK3D.portrait(c)}catch(e){}
  const lying=pose==='lie'||pose==='sleep',body=shot?`<image href="${shot}" x="-4" y="-14" width="116" height="158" preserveAspectRatio="xMidYMax meet"/>`:pix(spriteURL(c,'down',0),144,54,140);
  return `<svg class="figure city" viewBox="${lying?'-27 5 162 120':'-4 -14 116 158'}" aria-hidden="true">${lying?`<g transform="rotate(-90 54 65)">${body}</g>`:body}${extra?`<g transform="translate(37 -16) scale(.34)">${extra}</g>`:''}</svg>`;
}
/* ---- grade 8 cutscenes, filmed like an anime drama: a wide shot of the street, two-shots, close-ups that cut to whoever is talking, and subtitles ---- */
const SCENES={
  open:[['wide','','Summit City. 11:58 at night.'],['two','kai','So you’re the Fixer they sent. You’re… shorter than I pictured.'],['me','me','And you’re standing in front of the only shop still open.'],['kai','kai','Number Energy is vanishing from the city’s books. Always after midnight.'],['rin','rin','He means he lost count and wants someone to blame.'],['kai','kai','I did not lose count!'],['me','me','Then show me the numbers. Numbers don’t lie.'],['two','rin','Gym 1 is mine. Beat me and I’ll tell you what I saw.']],
  rival:[['two','kai','There you are. Found any clues, or just snacks?'],['me','me','Why are you following me?'],['kai','kai','I’m not following you. I was here first. Obviously.'],['kai','kai','I picked the Kmon that beats yours. Show me you can think your way out.']],
  gym:[['wide','','Gym 1. The lights hum.'],['rin','rin','You actually came.'],['me','me','You said you saw something.'],['rin','rin','I saw a silver pen. I don’t hand out the rest for free.'],['two','rin','Win, and we talk.']]};
const WHO={me:()=>pal.name||'You',rin:()=>'Rin',kai:()=>'Kai'};
function cityStreet(){
  const sign=(x,y,w,h,col,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${col}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="#fff" stroke-width="1.5" opacity=".8"/>${[...t].map((c,i)=>`<text x="${x+w/2}" y="${y+17+i*17}" font-size="14" font-weight="900" text-anchor="middle" fill="#fff">${c}</text>`).join('')}`;
  const machine=(x,col)=>`<g transform="translate(${x} 232)"><rect width="58" height="150" rx="4" fill="${col}"/><rect x="5" y="8" width="48" height="92" fill="#dff6ff"/>${[0,1,2].map(r=>[0,1,2,3,4].map(i=>`<rect x="${8+i*9}" y="${13+r*30}" width="6" height="22" rx="2" fill="${['#ff6b6b','#4dabf7','#69db7c','#ffd43b','#da77f2'][(i+r)%5]}"/>`).join('')).join('')}<rect x="10" y="116" width="38" height="16" fill="#1b1233"/></g>`;
  return `<rect width="400" height="500" fill="#0d0b24"/><path d="M0 40h70v-20h60v60h50V30h80v50h60V10h80v220H0Z" fill="#1d1a44"/>${Array.from({length:38},(_,i)=>`<rect x="${(i*73)%390+4}" y="${30+(i*47)%150}" width="7" height="10" fill="${i%3?'#ffd8a8':'#74c0fc'}" opacity=".55"/>`).join('')}
    <rect x="70" y="190" width="260" height="196" fill="#2b2750"/><rect x="70" y="190" width="260" height="34" fill="#f4f1ea"/><path d="M70 204h260" stroke="#2f9e8f" stroke-width="7"/><path d="M70 214h260" stroke="#ff922b" stroke-width="5"/><text x="200" y="201" font-size="13" font-weight="900" text-anchor="middle" fill="#14102a">KUMAR MART · 24</text>
    <rect x="86" y="232" width="228" height="150" fill="#fff3d6"/>${[0,1,2,3].map(i=>`<path d="M${86+i*57} 232v150" stroke="#2b2750" stroke-width="5"/>`).join('')}${[268,304,340].map(y=>`<path d="M92 ${y}h216" stroke="#c9a96a" stroke-width="3"/>${Array.from({length:18},(_,i)=>`<rect x="${96+i*12}" y="${y-13}" width="8" height="12" fill="${['#ff8787','#74c0fc','#8ce99a','#ffe066'][(i+y)%4]}"/>`).join('')}`).join('')}
    ${sign(16,70,34,160,'#1864ab','すうがく')}${sign(352,50,34,130,'#c2255c','ゲーム')}${machine(4,'#c92a2a')}${machine(338,'#1c5aa8')}
    <rect y="382" width="400" height="118" fill="#171433"/>${[[20,'#1c7ed6'],[60,'#ff4fa3'],[110,'#fff3d6'],[180,'#fff3d6'],[260,'#fff3d6'],[330,'#3fd0ff'],[368,'#ff4fa3']].map(([x,c],i)=>`<rect x="${x}" y="386" width="${i>1&&i<5?34:14}" height="${70+i*9%40}" fill="${c}" opacity=".17"/>`).join('')}<path d="M10 420h70M150 450h120M300 410h60" stroke="#fff" stroke-width="1.5" opacity=".18"/>`;
}
/* the 3D stage is fetched and set up only when grade 8 needs it, from whatever the player chose to look like */
let stage3d=null;
function load3d(){
  if(stage3d)return stage3d;
  const get=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
  return stage3d=get('three.min.js').then(()=>get('stage3d.js')).then(()=>true).catch(()=>{stage3d=null;return false});
}
const cast3d=()=>{const me=recipeOf(full({...pal}));return {me:{...me,pose:'cross'},rin:{...CAST.rin,pose:'lolly'},kai:{...CAST.kai,pose:'hips'}}};
const film=()=>{try{return window.KK3D?KK3D(cast3d()):null}catch(e){return null}};
function cutscene(key,done){
  const shots=SCENES[key];if(!shots){done();return}
  document.querySelectorAll('.cut').forEach(x=>x.remove());
  const box=document.createElement('div');box.className='cut';box.setAttribute('role','dialog');box.setAttribute('aria-label','Story scene');
  box.innerHTML=`<div class="cutframe"><svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg><img alt="" hidden><p aria-live="polite"></p></div><div class="row"><button type="button" class="solid">Next ▶</button><button type="button">Skip</button></div>`;
  document.body.append(box);
  const img=box.querySelector('img');let shot=null,closed=false;
  const svg=box.querySelector('svg'),line=box.querySelector('p'),next=box.querySelector('.solid');let i=-1,talk=0;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const person=(k,x,mood,flip)=>{const f=figure(k==='me'?{}:{cast:k},'','stand',mood).replace('<svg ',`<svg x="${x}" y="150" width="220" height="300" overflow="visible" `);return flip?`<g transform="translate(${2*(x+110)} 0) scale(-1 1)">${f}</g>`:f};
  const end=()=>{closed=true;clearInterval(talk);box.remove();removeEventListener('hashchange',gone)},gone=()=>end();addEventListener('hashchange',gone);
  const show=()=>{
    const [cam,who,text]=shots[++i],other=who==='rin'||cam==='rin'?'rin':'kai',close=cam!=='wide'&&cam!=='two';
    const mood=k=>k==='rin'?'angry':'happy';
    /* me on the left, whoever I am talking to on the right */
    const draw=m=>{svg.innerHTML=`<g style="${close?'filter:blur(3.5px)':''}">${cityStreet()}</g>${person('me',-8,who==='me'?m:mood('me'))}${person(other,188,who===other?m:mood(other))}`};
    const paintShot=open=>{if(shot){img.src=shot(cam==='wide'||cam==='two'?cam:cam==='me'?'me':'them',who,other,open);img.hidden=false;svg.style.display='none'}else draw(open?'excited':who?mood(who):'happy')};
    paintShot(false);
    const x=cam==='me'?102:290;if(!shot)svg.setAttribute('viewBox',close?`${x-66} 146 132 165`:cam==='two'?'24 118 352 440':'0 0 400 500');
    if(!still&&img.animate)(shot?img:svg).animate([{transform:'scale(1.06)'},{transform:'none'}],{duration:900,easing:'ease-out'});
    line.textContent=(who?WHO[who]()+': ':'')+text;
    clearInterval(talk);let n=0;if(who&&!still)talk=setInterval(()=>{n++;paintShot(!!(n%2));if(n>9){clearInterval(talk);paintShot(false)}},170);
    next.textContent=i===shots.length-1?'Done ✓':'Next ▶';next.focus();
  };
  next.onclick=()=>{if(i<shots.length-1)show();else{end();done()}};
  box.querySelector('button:not(.solid)').onclick=()=>{end();done()};
  line.textContent='Setting the stage…';next.disabled=true;
  load3d().then(()=>{if(closed)return;shot=film();try{shot&&shot('wide','','kai',false)}catch(e){shot=null}next.disabled=false;show()});
}
