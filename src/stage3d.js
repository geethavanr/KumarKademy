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
/* the face is painted, not modelled */
function face(c,open){
  return paint(256,256,(x)=>{
    x.fillStyle=c.skin;x.fillRect(0,0,256,256);
    const g=x.createRadialGradient(128,130,60,128,130,150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(90,40,30,.28)');x.fillStyle=g;x.fillRect(0,0,256,256);
    const girl=c.kind==='girl',brow=c.adult&&c.hair==='#d9dde8'?'#8c8ea6':c.hair;
    [-1,1].forEach(m=>{const cx=128+m*46,cy=128;
      x.fillStyle='#fbf7f4';x.beginPath();x.moveTo(cx-m*25,cy+4);x.quadraticCurveTo(cx-m*4,cy-17,cx+m*30,cy-8);x.quadraticCurveTo(cx+m*6,cy+17,cx-m*25,cy+4);x.fill();
      x.fillStyle='#5a3320';x.beginPath();x.ellipse(cx,cy,10,12,0,0,7);x.fill();x.fillStyle='#160d0a';x.beginPath();x.arc(cx,cy,5.500,0,7);x.fill();x.fillStyle='#fff';x.fillRect(cx-6,cy-7,4,4);
      x.strokeStyle='#1a1014';x.lineWidth=girl?7:5;x.lineCap='round';x.beginPath();x.moveTo(cx-m*27,cy+3);x.quadraticCurveTo(cx-m*4,cy-19,cx+m*32,cy-10);x.stroke();
      x.strokeStyle=brow;x.lineWidth=girl?6:10;x.beginPath();x.moveTo(cx-m*24,cy-22);x.lineTo(cx+m*30,cy-35);x.stroke();
      x.fillStyle='rgba(235,100,110,.18)';x.beginPath();x.ellipse(cx+m*6,cy+38,20,10,0,0,7);x.fill()});
    x.strokeStyle='rgba(110,55,40,.55)';x.lineWidth=4;x.beginPath();x.moveTo(132,142);x.lineTo(138,170);x.lineTo(126,172);x.stroke();
    if(open){x.fillStyle='#5c1f2a';x.beginPath();x.ellipse(128,204,17,11,0,0,7);x.fill();x.fillStyle='#f3e6e2';x.fillRect(117,195,22,5)}
    else{x.strokeStyle=girl?'#b24558':'#7a3a34';x.lineWidth=girl?8:5;x.beginPath();x.moveTo(108,205);x.quadraticCurveTo(128,208,150,199);x.stroke()}
  });
}
/* one person, about 7 heads tall; a thirteen year old is shorter with a bigger head */
function person(c){
  const g=new T.Group(),adult=!!c.adult,girl=c.kind==='girl',skin=mat(c.skin),hair=mat(c.hair,true),coat=mat(c.coat,true),top=mat(c.top,true),boots=mat(c.boots,true),dark=mat('#17141f',true);
  const denim=c.bottom==='denim',pants=mat(denim?'#4d719f':c.bottom,true),trim=mat(c.trim||'#f7f4ee',true);
  /* legs */
  [-1,1].forEach(m=>{const x=m*.27;
    tube(g,denim?skin:pants,[[x,3.55,0],[x*1.08,2.75,.02],[x*1.15,1.95,.03],[x*1.18,1.25,0],[x*1.2,.35,-.03]],denim?[.24,.2,.145,.15,.085]:[.27,.24,.19,.21,.17]);
    const h=denim?1.55:.75;
    tube(g,boots,[[x*1.19,h,-.02],[x*1.2,h*.55,-.02],[x*1.2,.2,-.02]],[denim?.175:.2,.16,.17]);
    box(g,boots,[x*1.2,.16,.14],[.3,.2,.6]);box(g,dark,[x*1.2,.04,.14],[.33,denim?.14:.08,.64]);});
  /* hips and trunk */
  const w=girl?.86:1;
  add(g,loft([[V(0,3.2,0),.46,.27],[V(0,3.55,0),.47*(girl?1.02:.95),.28],[V(0,3.8,0),.36*w,.23]]),pants);
  if(denim){add(g,loft([[V(0,2.85,0),.56,.36],[V(0,3.4,0),.5,.31],[V(0,3.78,0),.34,.23]]),pants);add(g,loft([[V(0,3.7,0),.355,.245],[V(0,3.82,0),.345,.235]]),dark)}
  else add(g,loft([[V(0,3.7,0),.38*w,.25],[V(0,3.84,0),.38*w,.25]]),dark);
  add(g,loft([[V(0,3.75,0),.34*w,.22],[V(0,4.35,0),.41*w,.25],[V(0,4.95,.02),.54*w,girl?.34:.3],[V(0,5.3,0),.56*w,.25],[V(0,5.48,0),.2,.17]]),top);
  if(c.print){const t=paint(128,128,x=>{x.fillStyle=c.print;x.beginPath();[[64,6],[78,46],[122,46],[86,72],[100,116],[64,90],[28,116],[42,72],[6,46],[50,46]].forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()});
    add(g,new T.PlaneGeometry(.45,.45),new T.MeshBasicMaterial({map:t,transparent:true}),0,4.8,.36)}
  /* the open cropped jacket, its collar and hem */
  add(g,loft([[V(0,4.15,0),.46*w,.3],[V(0,4.9,0),.61*w,.38],[V(0,5.32,0),.66*w,.31],[V(0,5.52,-.02),.27,.22]],14,girl?1.5:1.25),coat);
  if(c.fur)for(let i=0;i<22;i++){const a=.55+i/21*(Math.PI*2-1.1);ball(g,trim,[Math.sin(a)*.4*w,5.45-Math.max(0,Math.cos(a))*.22,Math.cos(a)*.28],.13)}
  else [-1,1].forEach(m=>spike(g,coat,[m*.2,5.52,.2],[m*.3,5.05,.34],.11));
  if(c.cross){const s=mat('#dfe4f2',true);[-1,1].forEach(m=>tube(g,s,[[m*.14,5.45,.2],[m*.07,5.05,.36],[0,4.78,.38]],[.012,.012,.012],4));box(g,s,[0,4.62,.39],[.07,.3,.04]);box(g,s,[0,4.67,.39],[.2,.07,.04])}
  /* arms: shoulder, elbow, hand */
  const sh=m=>[m*.6*w,5.28,0];
  const poses={cross:[[[-.82,4.5,.24],[.36,4.66,.5]],[[.82,4.38,.3],[-.34,4.5,.6]]],
    hips:[[[-1.08,4.45,-.05],[-.45,3.82,.2]],[[1.08,4.45,-.05],[.45,3.82,.2]]],
    lolly:[[[-.78,4.3,.25],[.3,4.5,.45]],[[.82,4.45,.3],[.2,5.62,.5]]],
    down:[[[-.82,4.4,0],[-.88,3.55,.1]],[[.82,4.4,0],[.88,3.55,.1]]]};
  (poses[c.pose]||poses.down).forEach(([e,h],i)=>{const s=sh(i?1:-1);tube(g,coat,[s,e],[.2,.16]);tube(g,coat,[e,[e[0]+(h[0]-e[0])*.82,e[1]+(h[1]-e[1])*.82,e[2]+(h[2]-e[2])*.82]],[.165,.135]);ball(g,coat,s,.21,1);ball(g,coat,e,.165,1);
    if(c.fur)ball(g,trim,[e[0]+(h[0]-e[0])*.84,e[1]+(h[1]-e[1])*.84,e[2]+(h[2]-e[2])*.84],.17);
    tube(g,skin,[[e[0]+(h[0]-e[0])*.8,e[1]+(h[1]-e[1])*.8,e[2]+(h[2]-e[2])*.8],h],[.09,.075]);ball(g,skin,h,.125,1)});
  /* head */
  const head=new T.Group();head.position.set(0,5.5,0);g.add(head);head.scale.setScalar(adult?1:1.18);
  tube(head,skin,[[0,-.05,0],[0,.3,.02]],[.15,.14]);
  const faceUV=(p,front)=>front>-.2?[p.x/.86+.5,(p.y-.14)/.94]:[.03,.5];
  const rings=[[.17,.1,.13,.12],[.24,.22,.25,.08],[.36,.32,.34,.04],[.52,.38,.39,.01],[.68,.4,.41,0],[.86,.39,.41,-.01],[1.0,.3,.33,-.02],[1.08,.08,.1,-.02]];
  const mouths=[face(c,false),face(c,true)],skinFace=new T.MeshLambertMaterial({map:mouths[0]});
  add(head,loft(rings.map(([y,rx,rz,z])=>[V(0,y,z),rx,rz]),16,0,faceUV),skinFace);
  [-1,1].forEach(m=>ball(head,skin,[m*.4,.58,-.02],.09));
  if(c.cut==='long'){
    add(head,loft([[V(0,1.14,-.04),.12,.14],[V(0,1.0,-.05),.42,.44],[V(0,.7,-.07),.48,.48]],14),hair);
    add(head,loft([[V(0,.72,-.08),.48,.47],[V(0,.2,-.14),.47,.36],[V(0,-.5,-.2),.5,.24],[V(0,-1.15,-.22),.4,.14]],14,2.3),hair);
    [-1,1].forEach(m=>{spike(head,hair,[m*.34,1.02,.26],[m*.46,-.55,.24],.13,5);spike(head,hair,[m*.04,1.14,.34],[m*.4,.64,.4],.15,4);spike(head,hair,[m*.16,1.12,.32],[m*.46,.5,.3],.13,4)});
    ball(head,mat('#cfd6e6',true),[-.36,.92,.3],.06);
  }else{
    add(head,loft([[V(0,1.16,-.04),.14,.16],[V(0,1.0,-.05),.4,.43],[V(0,.66,-.1),.45,.44]],12),hair);
    let n=0;for(const [lat,count,len] of [[1.35,3,.55],[.95,8,.6],[.5,10,.55],[.05,9,.42]])for(let i=0;i<count;i++){
      const a=i/count*Math.PI*2+lat,d=V(Math.sin(a)*Math.cos(lat),Math.sin(lat),Math.cos(a)*Math.cos(lat));if(d.z>.5&&d.y<.75)continue;n++;
      const from=V(d.x*.3,.82+d.y*.28,d.z*.3-.04),to=from.clone().addScaledVector(d.clone().add(V(0,.35,-.2)).normalize(),len*(1+(n%3)*.16));spike(head,hair,from.toArray(),to.toArray(),.17,4)}
    [[-.28,.62],[-.08,.7],[.14,.66],[.32,.6]].forEach(([x,y],i)=>spike(head,hair,[x*.5,1.08,.3],[x*1.15,y+.13,.47],.11,4));
  }
  if(c.shades){const lens=new T.MeshPhongMaterial({color:0x3a1260,shininess:90,specular:0xaaccff}),wire=mat('#d8c27a');
    [-1,1].forEach(m=>{const o=box(head,lens,[m*.17,1.05,.43],[.27,.13,.04]);o.rotation.x=-.5});box(head,wire,[0,1.07,.43],[.09,.02,.02])}
  if(c.pop){const p=new T.MeshPhongMaterial({color:0xd01468,shininess:80});tube(g,mat('#ffffff'),[[.2,5.66,.52],[.04,5.77,.42]],[.018,.018],5);ball(g,p,[.21,5.64,.54],.09,1)}
  if(!adult)g.scale.setScalar(.86);
  g.userData.talk=on=>{skinFace.map=mouths[on?1:0]};
  g.userData.head=(adult?6.1:6.18*.86);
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
  add(g,new T.PlaneGeometry(8.8,.95),sign(8.8,.95,'#1f8a7a','KUMAR MART · 24'),0,7.2,-6.5);
  [[-5.4,'#1864ab','すうがく'],[5.4,'#c2255c','ゲーム']].forEach(([x,c,t])=>add(g,new T.PlaneGeometry(1,4),sign(1,4,c,t,true),x,5.6,-5.6));
  /* vending machines */
  [[-3.7,'#b3262f'],[3.7,'#1c5aa8']].forEach(([x,c])=>{box(g,mat(c,true),[x,1.75,-4.4],[1.5,3.5,.9]);add(g,new T.PlaneGeometry(1.25,1.8),glow('#dff6ff'),x,2.3,-3.94);
    for(let r=0;r<3;r++)for(let i=0;i<5;i++)box(g,mat(['#ff6b6b','#4dabf7','#69db7c','#ffd43b','#da77f2'][(i+r)%5]),[x-.48+i*.24,2.95-r*.58,-3.9],[.13,.4,.06]);box(g,mat('#14102a'),[x,.6,-3.93],[.9,.35,.06])});
  for(let i=0;i<70;i++){const x=((i*73)%120)/6-10,y=6.8+((i*47)%60)/12;add(g,new T.PlaneGeometry(.18,.28),glow(i%3?'#ffd8a8':'#74c0fc'),x,y,-6.72)}
  return g;
}
let made=null;
/* cast: {me,rin,kai} as character descriptions. Returns shot(cam, who, otherName, talking) -> picture */
window.KK3D=cast=>{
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
    if(kind==='wide'){cam.fov=38;cam.position.set(0,4.4,17);cam.lookAt(0,3.5,0)}
    else if(kind==='two'){cam.fov=34;cam.position.set(0,4.6,11.5);cam.lookAt(0,4,0)}
    else{const p=folk[kind==='me'?'me':other],h=p.userData.head,m=kind==='me'?1:-1;cam.fov=32;cam.position.set(p.position.x+m*1.5,h+.15,4.6);cam.lookAt(p.position.x,h-.05,0)}
    cam.updateProjectionMatrix();r.render(scene,cam);return done[id]=r.domElement.toDataURL('image/jpeg',.86)};
  made={key,shot,r};return shot;
};
})();
