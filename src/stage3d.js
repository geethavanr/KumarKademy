/* Grade 8's cutscene people and street in real 3D, in the manner of an early-2000s console game: low-poly shapes,
   painted faces, soft flat lighting. Loaded only when a grade 8 cutscene is wanted. Each shot is drawn once into a
   picture, so walking about stays 2D and light. */
(()=>{
const T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z);
const mat=(c,flat,extra)=>new T.MeshLambertMaterial({color:new T.Color(c).convertSRGBToLinear(),flatShading:!!flat,side:T.DoubleSide,...extra});
const add=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
/* a skin of rings: each is [centre, radius across, radius deep]; gap leaves the front open (a jacket) */
function loft(rings,seg=10,gap=0,uv){
  const pos=[],uvs=[],idx=[],n=seg+1;
  rings.forEach(([c,rx,rz,u_],r)=>{const up=(rings[Math.min(r+1,rings.length-1)][0]).clone().sub(rings[Math.max(r-1,0)][0]).normalize();
    const side=V(1,0,0).sub(up.clone().multiplyScalar(up.x)).normalize(),fwd=side.clone().cross(up).normalize();if(fwd.z<0)fwd.negate();
    for(let i=0;i<n;i++){const a=gap/2+(Math.PI*2-gap)*i/seg,p=c.clone().addScaledVector(side,Math.sin(a)*rx).addScaledVector(fwd,Math.cos(a)*rz);
      pos.push(p.x,p.y,p.z);if(uv){const [u,v]=uv(p,Math.cos(a));uvs.push(u,v)}}});
  for(let r=0;r<rings.length-1;r++)for(let i=0;i<seg;i++){const a=r*n+i,b=a+n;idx.push(a,a+1,b,a+1,b+1,b)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(idx);g.computeVertexNormals();return g;
}
const tube=(g,m,pts,radii,seg=8)=>add(g,loft(pts.map((p,i)=>[V(...p),radii[i],radii[i]]),seg),m);
const spike=(g,m,from,to,r,seg=4)=>{const a=V(...from),b=V(...to),d=b.clone().sub(a),o=add(g,new T.ConeGeometry(r,d.length(),seg),m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o};
const ball=(g,m,p,r,d=0)=>add(g,new T.IcosahedronGeometry(r,d),m,...p);
const box=(g,m,p,s)=>add(g,new T.BoxGeometry(...s),m,...p);
function paint(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t}
const shade=(hex,k)=>{const c=new T.Color(hex);c.multiplyScalar(k);return '#'+c.getHexString()};
/* the face is painted, not modelled: shape of eyes, brows and nose, freckles and lashes all come from the look */
function face(c,open){
  return paint(256,256,(x)=>{
    x.fillStyle=c.skin;x.fillRect(0,0,256,256);
    const g=x.createRadialGradient(128,130,60,128,130,150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(90,40,30,.2)');x.fillStyle=g;x.fillRect(0,0,256,256);
    const eye=c.eyeshape||'round',brow=c.hair==='#d9dde8'?'#8c8ea6':c.hair;
    [-1,1].forEach(m=>{const cx=128+m*46,cy=128,tall=eye==='big'?1.3:eye==='almond'?.75:1;
      if(eye==='smiling'){x.strokeStyle='#1a1014';x.lineWidth=8;x.lineCap='round';x.beginPath();x.moveTo(cx-24,cy+6);x.quadraticCurveTo(cx,cy-18,cx+24,cy+6);x.stroke()}
      else{x.fillStyle='#fbf7f4';x.beginPath();x.moveTo(cx-m*25,cy+3);x.quadraticCurveTo(cx-m*4,cy-19*tall,cx+m*29,cy-5);x.quadraticCurveTo(cx+m*5,cy+19*tall,cx-m*25,cy+3);x.fill();
        x.fillStyle=c.robot?'#16273a':c.eyes||'#4a2f1c';x.beginPath();x.ellipse(cx,cy,11,13*Math.min(1,tall),0,0,7);x.fill();x.fillStyle='#160d0a';x.beginPath();x.arc(cx,cy,5.5,0,7);x.fill();x.fillStyle='#fff';x.fillRect(cx-6,cy-7,5,5);
        x.strokeStyle='#1a1014';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(cx-m*27,cy+2);x.quadraticCurveTo(cx-m*4,cy-21*tall,cx+m*31,cy-7);x.stroke()}
      if(c.lashes==='yes'){x.strokeStyle='#1a1014';x.lineWidth=5;[[30,-9,42,-18],[31,-4,45,-7]].forEach(([a,b,d,e])=>{x.beginPath();x.moveTo(cx+m*a,cy+b);x.lineTo(cx+m*d,cy+e);x.stroke()})}
      x.strokeStyle=brow;x.lineWidth=c.brows==='thick'?13:7;x.beginPath();x.moveTo(cx-m*22,cy-29);
      if(c.brows==='arched')x.quadraticCurveTo(cx,cy-50,cx+m*26,cy-28);else if(c.brows==='flat')x.lineTo(cx+m*27,cy-29);else x.quadraticCurveTo(cx+m*2,cy-37,cx+m*27,cy-30);x.stroke();
      x.fillStyle='rgba(235,100,110,.2)';x.beginPath();x.ellipse(cx+m*6,cy+38,20,10,0,0,7);x.fill()});
    x.strokeStyle='rgba(110,55,40,.6)';x.lineWidth=4;x.beginPath();
    if(c.nose==='long'){x.moveTo(132,132);x.lineTo(139,176);x.lineTo(125,178)}else if(c.nose==='round'){x.arc(128,168,10,.3,2.8)}else{x.moveTo(132,152);x.lineTo(136,168);x.lineTo(127,170)}x.stroke();
    if(c.freckles==='yes'){x.fillStyle='rgba(120,60,30,.75)';[[62,156],[78,166],[94,158],[70,174],[162,158],[178,166],[194,156],[186,174]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,3.6,0,7);x.fill()})}
    if(open){x.fillStyle='#5c1f2a';x.beginPath();x.ellipse(128,206,19,12,0,0,7);x.fill();x.fillStyle='#f3e6e2';x.fillRect(115,196,26,5)}
    else{x.strokeStyle='#8c3b44';x.lineWidth=6;x.beginPath();x.moveTo(102,199);x.quadraticCurveTo(128,218,154,199);x.stroke()}
  });
}
/* hair and head coverings, one for every choice in the dress-up page */
function hairdo(head,c){
  const st=c.style,cloth=st==='hijab'||st==='patka',col=cloth?shade(c.shirt,.85):c.hair,h=mat(col,true),dk=mat(shade(col,.7),true),hat=(c.extra==='cap'||c.extra==='beanie')&&st!=='hijab';
  if(st==='bald')return;
  const dome=(r=.44,top=1.14,m=h,low=.72)=>add(head,loft([[V(0,top,-.04),.12,.14],[V(0,top-.13,-.05),r*.94,r],[V(0,low,-.07),r*1.06,r*1.08]],14),m);
  const rear=(to,r=.48,gap=2.3,m=h)=>add(head,loft([[V(0,.74,-.08),r,r*.98],[V(0,(.74+to)/2,-.13),r*.98,r*.78],[V(0,to,-.18),r*.9,r*.5]],14,gap),m);
  const fringe=list=>list.forEach(([a,b,r])=>spike(head,h,a,b,r||.13,4));
  const lump=(p,r)=>{if(!(hat&&p[1]>.98))ball(head,h,p,r,1)};
  const rope=(x,z,from,to,r,bead)=>{const n=7;for(let i=0;i<n;i++){const y=from+(to-from)*i/(n-1),sway=1+(from-y)*.12;tube(head,i%2?h:dk,[[x*sway,y,z],[x*sway*1.02,y+(to-from)/n,z]],[r,r*.92],5)}if(bead)ball(head,mat('#ffd43b',true),[x*(1+(from-to)*.12),to-.06,z],r*1.3)};
  if(st==='hijab'){add(head,loft([[V(0,1.2,-.03),.12,.14],[V(0,1.06,-.04),.44,.46],[V(0,.9,-.05),.49,.5]],16),h);add(head,loft([[V(0,.92,-.05),.49,.5],[V(0,.5,-.07),.49,.47],[V(0,.14,-.05),.42,.4]],16,2.1),h);
    add(head,loft([[V(0,.17,0),.36,.33],[V(0,-.1,0),.5,.34],[V(0,-.55,0),.85,.46]],16),h);return}
  if(st==='patka'){dome(.45,1.16);ball(head,h,[0,1.24,.06],.17,1);add(head,loft([[V(0,.86,-.02),.445,.455],[V(0,.93,-.02),.45,.46]],16),dk);return}
  if(st==='buzz'){dome(.408,1.1,dk,.8);return}
  if(st==='fade'){rear(.45,.41,2.6,dk);dome(.41,1.08,dk,.8);if(!hat)box(head,h,[0,1.13,-.02],[.55,.2,.6]);return}
  if(st==='mohawk'){dome(.405,1.08,dk,.82);if(!hat)for(let i=0;i<7;i++){const a=-.9+i*.42;spike(head,h,[0,.8+Math.cos(a)*.28,.04-Math.sin(a)*.34],[0,.8+Math.cos(a)*.75,.04-Math.sin(a)*.7],.11)}else rear(.35,.2,.1);return}
  if(st==='cornrows'){dome(.415,1.1,dk,.78);for(let i=-3;i<=3;i++){const x=i*.115,y=1.13-Math.abs(i)*.035;tube(head,h,[[x*.8,.92,.36],[x,y,.14],[x,y-.01,-.2],[x*.9,.8,-.46],[x*.8,.45,-.43]],[.04,.045,.045,.04,.03],5)}return}
  dome(st==='short'?.425:.44);
  const two=[[[-.3,1.02,.3],[.05,.86,.45]],[[0,1.08,.32],[.25,.88,.44]]];
  if(st==='short'){rear(.5,.43,2.7);fringe(two)}
  if(st==='side'){rear(.5,.44,2.6);fringe([[[-.34,1.04,.28],[.3,.9,.44],.16],[[-.3,1.12,.22],[.38,.92,.36],.15]])}
  if(st==='curtains'){rear(.45,.45,2.3);[-1,1].forEach(m=>fringe([[[m*.02,1.14,.32],[m*.34,.8,.45],.16],[[m*.2,1.08,.3],[m*.46,.58,.33],.13]]))}
  if(st==='spiky'){rear(.45,.44,2.4);let n=0;for(const [lat,count,len] of [[1.35,3,.45],[.95,8,.48],[.5,10,.45],[.05,9,.34]])for(let i=0;i<count;i++){const a=i/count*Math.PI*2+lat,d=V(Math.sin(a)*Math.cos(lat),Math.sin(lat),Math.cos(a)*Math.cos(lat));if(d.z>.5&&d.y<.75||hat&&lat>.3)continue;n++;
      const from=V(d.x*.3,.82+d.y*.28,d.z*.3-.04),to=from.clone().addScaledVector(d.clone().add(V(0,.35,-.2)).normalize(),len*(1+(n%3)*.16));spike(head,h,from.toArray(),to.toArray(),.17,4)}
    [[-.14,.86],[.07,.9],[.26,.84]].forEach(([x,y])=>spike(head,h,[x*.7,1.08,.3],[x*1.1,y,.47],.1,4))}
  if(st==='curly'){for(let i=0;i<46;i++){const y=1.18-(i/46)*.75,a=i*2.4,r=.3+.2*Math.min(1,(1.18-y)*2.2),z=Math.cos(a)*r;if(z>.24&&y<.95)continue;lump([Math.sin(a)*r,y,z-.04],.14)}}
  if(st==='afro'){for(let i=0;i<70;i++){const t=i/70,y=1-2*t,rr=Math.sqrt(1-y*y),a=i*2.4,p=[Math.sin(a)*rr*.62,.9+y*.55,Math.cos(a)*rr*.6-.14];if(p[2]>.2&&p[1]<1.04||p[1]<.45)continue;lump(p,.2)}}
  if(st==='waves'){rear(-.4,.5);for(let y=.55;y>-.45;y-=.2)[-1,1].forEach(m=>ball(head,h,[m*.45,y,.02],.14,1));fringe([[[-.28,1.02,.3],[.2,.86,.45]]])}
  if(st==='long'){rear(-1.1,.5);[-1,1].forEach(m=>{spike(head,h,[m*.36,1.02,.24],[m*.48,-.55,.22],.12,5);spike(head,h,[m*.04,1.14,.34],[m*.4,.7,.4],.15,4)})}
  if(st==='bob'){rear(.12,.54,2.1);[[-.2,.92],[0,.9],[.2,.92]].forEach(([x,y])=>spike(head,h,[x*.7,1.1,.3],[x*1.2,y-.04,.46],.13,4))}
  if(st==='ponytail'){rear(.45,.44,2.4);ball(head,mat('#ff6fa5',true),[.2,.92,-.46],.12);tube(head,h,[[.24,.92,-.5],[.52,.72,-.55],[.62,.25,-.42],[.55,-.3,-.3]],[.14,.19,.14,.03],7);fringe(two)}
  if(st==='pigtails'){rear(.45,.44,2.4);[-1,1].forEach(m=>{ball(head,mat('#ff6fa5',true),[m*.48,.72,-.08],.1);tube(head,h,[[m*.52,.72,-.08],[m*.72,.5,-.05],[m*.74,.1,0],[m*.66,-.25,.02]],[.12,.18,.14,.03],7)});fringe(two)}
  if(st==='braids'){rear(.4,.44,2.4);[-1,1].forEach(m=>{rope(m*.46,.06,.7,-.75,.085,1);rope(m*.4,-.24,.65,-.8,.08,1)});[-.14,0,.14].forEach(x=>rope(x,-.5,.55,-.8,.075,1));fringe([[[-.02,1.14,.3],[-.34,.9,.4],.08],[[.02,1.14,.3],[.34,.9,.4],.08]])}
  if(st==='locs'){rear(.45,.45,2.4);for(let i=0;i<20;i++){const a=.95+i/19*(Math.PI*2-1.9),x=Math.sin(a)*.48,z=Math.cos(a)*.46-.08;rope(x,z,hat?.82:1,-.05-(i%3)*.15,.06)}
    if(!hat)for(let i=0;i<9;i++){const a=i*.7;tube(head,h,[[Math.sin(a)*.1,1.18,Math.cos(a)*.1-.05],[Math.sin(a)*.44,1.02,Math.cos(a)*.4-.1]],[.065,.05],5)}}
  if(st==='puffs'){rear(.5,.43,2.6);[-1,1].forEach(m=>ball(head,h,[m*.42,1.12,-.08],.27,1))}
  if(st==='bun'){rear(.45,.44,2.4);ball(head,h,hat?[0,.5,-.55]:[0,1.3,-.14],.25,1);add(head,new T.TorusGeometry(.17,.04,5,10),dk,...(hat?[0,.5,-.42]:[0,1.13,-.11])).rotation.x=hat?0:Math.PI/2;fringe(two)}
}
/* hats, glasses, headphones, earrings, hearing aids */
function wearing(head,c){
  const col=mat(c.shirt,true),dk=mat(shade(c.shirt,.65),true),gold=mat('#f0b429',true),wide=c.style==='afro'?.68:c.style==='hijab'||c.style==='curly'?.56:['long','waves','bob','locs','braids'].includes(c.style)?.53:.44,covered=c.style==='hijab';
  const dome=(r,low,top)=>add(head,loft([[V(0,top,-.04),.08,.09],[V(0,top-.08,-.04),r*.7,r*.72],[V(0,low,-.04),r,r*1.03]],14),col);
  if(c.extra==='cap'){dome(covered?.52:.5,.92,1.3);const b=box(head,dk,[0,.95,.52],[.5,.05,.36]);b.rotation.x=.12}
  if(c.extra==='beanie'){dome(covered?.52:.49,.92,1.4);add(head,loft([[V(0,.88,-.04),.51,.53],[V(0,1.02,-.04),.5,.52]],16),dk);ball(head,mat('#ffffff',true),[0,1.45,-.04],.11,1)}
  if(c.extra==='band'){const o=add(head,new T.TorusGeometry(covered?.52:.47,.05,6,20),mat('#ffd43b'),0,1.0,-.05);o.rotation.x=Math.PI/2-.22}
  if(c.extra==='bow'){const p=mat('#ff5c9d',true);[-1,1].forEach(m=>spike(head,p,[.24+m*.24,1.22,.2],[.24,1.18,.2],.14,4));ball(head,mat('#ff9cc4'),[.24,1.18,.22],.08)}
  if(c.extra==='flower'){const w=mat('#ffffff',true);for(let i=0;i<5;i++){const a=i*1.2566;ball(head,w,[.36+Math.cos(a)*.1,1.02+Math.sin(a)*.1,.34],.075)}ball(head,gold,[.36,1.02,.4],.065)}
  if(c.extra==='headphones'){const cup=mat('#e5484d',true),x=wide+.04;add(head,new T.TorusGeometry(x,.045,6,20,Math.PI),mat('#c3ccd8'),0,.66,-.05).scale.y=(covered?1.35:1.22)*.6/x*1.0+0;[-1,1].forEach(m=>{box(head,cup,[m*x,.6,-.05],[.14,.34,.26]);box(head,dk,[m*(x+.07),.6,-.05],[.04,.22,.18])})}
  if(c.extra==='earrings')[-1,1].forEach(m=>add(head,new T.TorusGeometry(.075,.024,5,10),gold,m*(wide+.01),.38,.04).rotation.y=Math.PI/2);
  if(c.extra==='shades'){const lens=new T.MeshPhongMaterial({color:0x3a1260,shininess:90,specular:0xaaccff});[-1,1].forEach(m=>{box(head,lens,[m*.17,1.05,.43],[.27,.13,.04]).rotation.x=-.5});box(head,mat('#d8c27a'),[0,1.07,.43],[.09,.02,.02])}
  if(c.glasses&&c.glasses!=='none'){const fr=mat('#1d2740'),lens=new T.MeshPhongMaterial({color:0x10131c,shininess:100,specular:0x6688aa});
    [-1,1].forEach(m=>{const x=m*.16,y=.61,z=.45;
      if(c.glasses==='round')add(head,new T.TorusGeometry(.12,.017,6,18),fr,x,y,z);
      else{[[0,.085],[0,-.085]].forEach(([a,b])=>box(head,fr,[x+a,y+b,z],[.27,.026,.02]));[-.13,.13].forEach(a=>box(head,fr,[x+a,y,z],[.026,.18,.02]))}
      if(c.glasses==='sun')box(head,lens,[x,y,z-.005],[.25,.16,.02]);
      tube(head,fr,[[m*.28,y+.02,z],[m*.42,y+.04,.2],[m*.43,y,-.05]],[.014,.014,.014],4)});
    box(head,fr,[0,.63,.46],[.08,.022,.02])}
  if(c.hearing==='yes'){const teal=new T.MeshPhongMaterial({color:0x0e9fb0,shininess:60});[-1,1].forEach(m=>{const x=m*(wide+.02);tube(head,teal,[[x,.78,-.04],[x*1.03,.68,-.1],[x,.52,-.06]],[.035,.065,.045],6);tube(head,mat('#f1d3b8'),[[x,.78,-.04],[x*.96,.66,.05],[m*.39,.58,.04]],[.016,.016,.02],4)})}
  if(c.robot){tube(head,mat('#8793a8'),[[0,1.05,0],[0,1.42,0]],[.03,.02],5);ball(head,mat('#ff5c5c'),[0,1.47,0],.09,1)}
}
/* one person, about 7 heads tall; a thirteen year old is shorter with a bigger head */
function person(c){
  const g=new T.Group(),adult=!!c.adult,skin=mat(c.skin),gold=c.design==='gold',coat=mat(gold?'#f0b429':c.coat,true),top=mat(c.top,true),shoes=mat(c.shoes,true),dark=mat('#17141f',true);
  const legs=mat(c.legs,true),trim=mat(c.shirt||'#f7f4ee',true),outfit=c.outfit||'tee',skirt=c.bottom==='skirt',shorts=c.bottom==='shorts'&&outfit!=='overalls',long=outfit==='jacket'||outfit==='hoodie';
  /* a kid is shorter in the body with a bigger head, so the player always reads as a kid */
  const bod=new T.Group();bod.scale.y=adult?1:.8;g.add(bod);
  /* legs */
  [-1,1].forEach(m=>{const x=m*.27,pts=[[x,3.55,0],[x*1.08,2.75,.02],[x*1.15,1.95,.03],[x*1.18,1.25,0],[x*1.2,.35,-.03]];
    if(skirt)tube(bod,skin,pts,[.24,.2,.145,.15,.085]);else if(shorts){tube(bod,skin,pts,[.2,.17,.14,.15,.085]);tube(bod,legs,pts.slice(0,3),[.27,.25,.2])}else tube(bod,legs,pts,[.27,.24,.19,.21,.17]);
    const h=c.boots?1.55:.62;tube(bod,c.boots?shoes:skirt||shorts?mat('#ffffff',true):legs,[[x*1.19,h,-.02],[x*1.2,h*.55,-.02],[x*1.2,.2,-.02]],[c.boots?.175:skirt||shorts?.1:.2,.15,.16]);
    box(bod,shoes,[x*1.2,.17,.13],[.3,.24,.58]);box(bod,c.boots?dark:mat(shade(c.shoes,.45),true),[x*1.2,.04,.13],[.33,.12,.62])});
  /* hips and trunk */
  add(bod,loft([[V(0,3.2,0),.46,.27],[V(0,3.55,0),.47,.28],[V(0,3.8,0),.36,.23]]),legs);
  if(skirt){add(bod,loft([[V(0,2.85,0),.57,.37],[V(0,3.4,0),.5,.31],[V(0,3.78,0),.35,.24]],14),legs)}
  add(bod,loft([[V(0,3.7,0),.36,.25],[V(0,3.83,0),.35,.24]]),dark);
  const body=outfit==='jacket'?top:coat;
  add(bod,loft([[V(0,3.75,0),.35,.23],[V(0,4.35,0),.42,.26],[V(0,4.95,.02),.53,.3],[V(0,5.3,0),.55,.25],[V(0,5.48,0),.2,.17]],12),body);
  /* what is printed on the front */
  const d=c.design,deco=d==='stripes'||d==='star'||d==='heart'||d==='rainbow'||outfit==='jersey';
  if(deco){const t=paint(256,256,x=>{const col=c.print==='#ffffff'?'#ffd43b':c.print;
      if(d==='stripes'){x.fillStyle='#fff';[40,120,200].forEach(y=>x.fillRect(0,y,256,30))}
      else if(d==='rainbow')['#ff6b6b','#ffd43b','#69db7c','#74c0fc'].forEach((k,i)=>{x.fillStyle=k;x.fillRect(20,50+i*40,216,40)});
      else if(d==='heart'){x.fillStyle='#ff4f79';x.beginPath();x.moveTo(128,230);x.bezierCurveTo(-30,120,50,0,128,80);x.bezierCurveTo(206,0,286,120,128,230);x.fill()}
      else if(d==='star'){x.fillStyle=col;x.beginPath();[[128,16],[158,92],[240,96],[176,148],[198,228],[128,182],[58,228],[80,148],[16,96],[98,92]].forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()}
      else{x.fillStyle='#fff';x.font='900 190px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('8',128,138)}});
    const s=outfit==='jacket'?.46:.62;add(bod,new T.PlaneGeometry(s,s),new T.MeshLambertMaterial({map:t,transparent:true}),0,4.86,.37)}
  if(outfit==='jacket'){add(bod,loft([[V(0,4.15,0),.47,.31],[V(0,4.9,0),.61,.39],[V(0,5.32,0),.66,.32],[V(0,5.52,-.02),.27,.22]],14,1.4),coat);
    if(!c.fur)[-1,1].forEach(m=>spike(bod,coat,[m*.2,5.52,.2],[m*.3,5.05,.34],.11));
    [-1,1].forEach(m=>tube(bod,trim,[[m*.3,4.2,.3],[m*.34,4.9,.37],[m*.2,5.45,.2]],[.03,.03,.03],4))}
  if(c.fur)for(let i=0;i<22;i++){const a=.55+i/21*(Math.PI*2-1.1);ball(bod,trim,[Math.sin(a)*.4,5.45-Math.max(0,Math.cos(a))*.22,Math.cos(a)*.28],.13)}
  if(outfit==='hoodie'){add(bod,loft([[V(0,5.5,-.2),.45,.25],[V(0,5.15,-.42),.4,.2],[V(0,4.75,-.36),.2,.1]]),coat);box(bod,mat(shade(gold?'#f0b429':c.coat,.75),true),[0,4.05,.27],[.56,.34,.04]);[-1,1].forEach(m=>tube(bod,mat('#ffffff'),[[m*.13,5.42,.22],[m*.15,4.95,.36]],[.022,.022],4))}
  if(outfit==='jersey')add(bod,loft([[V(0,5.4,0),.3,.22],[V(0,5.5,0),.22,.19]]),mat('#ffffff'));
  if(outfit==='overalls'){const b=mat('#4a6fa5',true);box(bod,b,[0,4.45,.3],[.62,.86,.07]);[-1,1].forEach(m=>{tube(bod,b,[[m*.25,4.85,.33],[m*.3,5.42,.16],[m*.3,5.3,-.26],[m*.2,4.3,-.26]],[.055,.055,.055,.055],4);ball(bod,mat('#ffd43b'),[m*.25,4.83,.36],.055)});add(bod,loft([[V(0,3.72,0),.37,.26],[V(0,4.15,0),.42,.28]],14),b)}
  if(c.cross){const s=mat('#dfe4f2',true);[-1,1].forEach(m=>tube(bod,s,[[m*.14,5.45,.2],[m*.07,5.05,.36],[0,4.78,.38]],[.012,.012,.012],4));box(bod,s,[0,4.62,.39],[.07,.3,.04]);box(bod,s,[0,4.67,.39],[.2,.07,.04])}
  /* arms: shoulder, elbow, hand */
  const poses={cross:[[[-.8,4.3,.24],[.36,4.38,.5]],[[.8,4.18,.3],[-.34,4.24,.6]]],
    hips:[[[-1.08,4.45,-.05],[-.45,3.82,.2]],[[1.08,4.45,-.05],[.45,3.82,.2]]],
    lolly:[[[-.78,4.3,.25],[.3,4.5,.45]],[[.82,4.45,.3],[.2,5.62,.5]]],
    down:[[[-.8,4.4,0],[-.88,3.55,.1]],[[.8,4.4,0],[.88,3.55,.1]]]};
  const along=(a,b,k)=>[0,1,2].map(i=>a[i]+(b[i]-a[i])*k);
  (poses[c.pose]||poses.down).forEach(([e,h],i)=>{const s=[(i?1:-1)*.6,5.28,0],sleeve=coat;
    if(long){tube(bod,sleeve,[s,e],[.2,.16]);tube(bod,sleeve,[e,along(e,h,.84)],[.165,.135]);ball(bod,sleeve,e,.165,1)}
    else{tube(bod,skin,[s,e,along(e,h,.85)],[.14,.115,.09]);tube(bod,sleeve,[s,along(s,e,.62)],[.2,.17]);ball(bod,skin,e,.116,1)}
    ball(bod,sleeve,s,.21,1);if(c.fur)ball(bod,trim,along(e,h,.84),.17);
    tube(bod,skin,[along(e,h,.8),h],[.09,.075]);ball(bod,skin,h,.125,1)});
  /* head */
  const head=new T.Group();head.position.set(0,5.5*bod.scale.y,0);g.add(head);head.scale.setScalar(adult?1.08:1.42);
  tube(head,skin,[[0,-.05,0],[0,.3,.02]],[.15,.14]);
  const faceUV=(p,front)=>front>-.2?[p.x/.86+.5,(p.y-.14)/.94]:[.03,.5];
  const jaw={round:[1.45,1.2],square:[1.8,1.14],pointed:[.55,.9]}[c.face]||[1,1];
  const rings=[[.17,.1*jaw[0],.13,.12],[.24,.22*jaw[1]*(c.face==='square'?1.15:1),.25,.08],[.36,.32*jaw[1],.34,.04],[.52,.38,.39,.01],[.68,.4,.41,0],[.86,.39,.41,-.01],[1.0,.3,.33,-.02],[1.08,.08,.1,-.02]];
  const mouths=[face(c,false),face(c,true)],skinFace=new T.MeshLambertMaterial({map:mouths[0]});
  add(head,loft(rings.map(([y,rx,rz,z])=>[V(0,y,z),rx,rz]),16,0,faceUV),skinFace);
  if(c.style!=='hijab')[-1,1].forEach(m=>ball(head,skin,[m*.4,.58,-.02],.09));
  hairdo(head,c);wearing(head,c);
  if(c.pop){const p=new T.MeshPhongMaterial({color:0xd01468,shininess:80});tube(g,mat('#ffffff'),[[.2,5.66,.52],[.04,5.77,.42]],[.018,.018],5);ball(g,p,[.21,5.64,.54],.09,1)}
  const size=(adult?1:.9)*({small:.9,big:1.08}[c.size]||1);g.scale.setScalar(size);
  g.userData.talk=on=>{skinFace.map=mouths[on?1:0]};
  g.userData.head=(adult?6.1:5.25)*size;
  return g;
}
function street(){
  const g=new T.Group(),glow=(c,o)=>new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),...o});
  const sign=(w,h,bg,text,vertical)=>new T.MeshBasicMaterial({map:paint(vertical?96:512,vertical?384:96,(x,cw,ch)=>{x.fillStyle=bg;x.fillRect(0,0,cw,ch);x.strokeStyle='#fff';x.lineWidth=6;x.strokeRect(6,6,cw-12,ch-12);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';
    if(vertical)[...text].forEach((t,i)=>{x.font='900 58px sans-serif';x.fillText(t,cw/2,70+i*80)});else{x.font='900 56px sans-serif';x.fillText(text,cw/2,ch/2+3)}})});
  box(g,mat('#1c1a38'),[0,5,-7],[13,10,.5]);box(g,mat('#1c1a38'),[0,12,-9],[30,24,.3]);
  /* the shop: lit window, shelves, name board */
  add(g,new T.PlaneGeometry(8.4,4.6),glow('#e8cf9c'),0,2.9,-6.7);
  for(let r=0;r<4;r++){box(g,mat('#8a6d4a'),[0,1+r*1.05,-6.55],[8.4,.08,.3]);for(let i=0;i<30;i++)box(g,mat(['#e8626b','#4d9de0','#62c370','#f2c14e','#b07cd8'][(i*3+r)%5]),[-4+i*.275,1.3+r*1.05,-6.5],[.2,.45+((i+r)%3)*.08,.2])}
  [-4.2,-1.4,1.4,4.2].forEach(x=>box(g,mat('#3b3560'),[x,2.9,-6.4],[.16,4.7,.2]));
  add(g,new T.PlaneGeometry(8.8,.95),sign(8.8,.95,'#1f8a7a','KUMAR MART · 24'),0,9.15,-6.45);
  [[-5.4,'#1864ab','すうがく'],[5.4,'#c2255c','ゲーム']].forEach(([x,c,t])=>add(g,new T.PlaneGeometry(1,4),sign(1,4,c,t,true),x,5.6,-5.6));
  /* vending machines */
  [[-3.7,'#b3262f'],[3.7,'#1c5aa8']].forEach(([x,c])=>{box(g,mat(c,true),[x,1.75,-4.4],[1.5,3.5,.9]);add(g,new T.PlaneGeometry(1.25,1.8),glow('#dff6ff'),x,2.3,-3.94);
    for(let r=0;r<3;r++)for(let i=0;i<5;i++)box(g,mat(['#ff6b6b','#4dabf7','#69db7c','#ffd43b','#da77f2'][(i+r)%5]),[x-.48+i*.24,2.95-r*.58,-3.9],[.13,.4,.06]);box(g,mat('#14102a'),[x,.6,-3.93],[.9,.35,.06])});
  for(let i=0;i<70;i++){const x=((i*73)%120)/6-10,y=6.8+((i*47)%60)/12;add(g,new T.PlaneGeometry(.18,.28),glow(i%3?'#ffd8a8':'#74c0fc'),x,y,-6.72)}
  return g;
}
/* one person on a clear background, for the dress-up preview: the very same model the cutscenes use */
let booth=null;const snaps=new Map();
function portrait(c){
  const key=JSON.stringify(c);if(snaps.has(key))return snaps.get(key);
  if(!booth){const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(348,474);r.outputEncoding=T.sRGBEncoding;const scene=new T.Scene();
    scene.add(new T.HemisphereLight(0xe4e8ff,0x55405a,.9));const sun=new T.DirectionalLight(0xfff0dc,.55);sun.position.set(3,6,9);scene.add(sun);
    const cam=new T.PerspectiveCamera(30,348/474,.1,60);cam.position.set(0,4,16.2);cam.lookAt(0,3.85,0);booth={r,scene,cam}}
  const p=person({...c,pose:c.pop?'lolly':'down'});p.rotation.y=-.3;booth.scene.add(p);booth.r.render(booth.scene,booth.cam);
  const url=booth.r.domElement.toDataURL('image/png');booth.scene.remove(p);p.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(o.material.map)o.material.map.dispose();o.material.dispose()}});
  snaps.set(key,url);if(snaps.size>60)snaps.delete(snaps.keys().next().value);return url;
}
let made=null;
/* cast: {me,rin,kai} as character descriptions. Returns shot(cam, who, otherName, talking) -> picture */
window.KK3D=Object.assign(cast=>{
  const key=JSON.stringify(cast);if(made&&made.key===key)return made.shot;
  if(made)made.r.dispose();
  const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(480,600);r.outputEncoding=T.sRGBEncoding;r.setClearColor(0x0d0b24);
  const scene=new T.Scene(),set=street(),mirror=street();mirror.scale.y=-1;
  scene.fog=new T.Fog(0x0a0818,18,34);
  scene.add(new T.HemisphereLight(0x97a2e0,0x2a1830,.85));
  const sun=new T.DirectionalLight(0xffe6cc,.6);sun.position.set(2,7,9);scene.add(sun);
  const pink=new T.PointLight(0xff2a8a,.75,16);pink.position.set(-6,5,2);scene.add(pink);const blue=new T.PointLight(0x1fb8ff,.75,16);blue.position.set(6,4,2);scene.add(blue);
  scene.add(set,mirror);
  /* wet pavement: the upside-down world shows faintly through it */
  const floor=add(scene,new T.PlaneGeometry(40,20),new T.MeshPhongMaterial({color:0x05040c,transparent:true,opacity:.8,shininess:120,specular:0x335577}),0,0,2);floor.rotation.x=-Math.PI/2;
  const folk={},refl={};
  for(const k of ['me','rin','kai'])for(const [store,flip] of [[folk,1],[refl,-1]]){const p=person(cast[k]);p.scale.y*=flip;p.visible=false;scene.add(p);store[k]=p}
  const cam=new T.PerspectiveCamera(30,.8,.1,80),done={};
  const shot=(kind,who,other,talking)=>{const id=[kind,who,other,talking].join();if(done[id])return done[id];
    for(const k in folk){const on=k==='me'||k===other,x=k==='me'?-1.35:1.35;[folk[k],refl[k]].forEach(p=>{p.visible=on;p.position.set(x,0,0);p.rotation.y=(k==='me'?1:-1)*.38;p.userData.talk(talking&&k===who)})}
    if(kind==='wide'){cam.fov=38;cam.position.set(0,4.4,17);cam.lookAt(0,4.5,0)}
    else if(kind==='two'){cam.fov=34;cam.position.set(0,4.6,12);cam.lookAt(0,4.7,0)}
    else{const p=folk[kind==='me'?'me':other],h=p.userData.head,m=kind==='me'?1:-1;cam.fov=32;cam.position.set(p.position.x+m*1.5,h+.15,4.6);cam.lookAt(p.position.x,h-.05,0)}
    cam.updateProjectionMatrix();r.render(scene,cam);return done[id]=r.domElement.toDataURL('image/jpeg',.86)};
  made={key,shot,r};return shot;
},{portrait});
})();
