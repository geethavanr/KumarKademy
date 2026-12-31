/* ---- grade 8, the night city: its own people. Longer proportions, cel shading and pink and blue neon light,
   in place of the round storybook helpers that grades 1 to 7 use ---- */
const inCity=()=>{try{return (arenaGrade||gradeNow())===8}catch(e){return false}};
const CAST={
  rin:{kind:'girl',adult:1,skin:'#e9bc9b',hair:'#211a24',cut:'long',coat:'#f5f2ee',fur:1,top:'#22202b',bottom:'denim',boots:'#f7f5f2',pop:1},
  kai:{kind:'boy',adult:1,skin:'#d9a582',hair:'#d9dde8',cut:'spiky',coat:'#e9e6f2',top:'#e9e6f2',print:'#7c4dbc',bottom:'#2a2d3a',boots:'#1d1c24',shades:1,cross:1,pockets:1}};
/* your own player, in the same style but thirteen: streetwear in their skin, hair and shirt colour */
const cityMe=o=>({kind:o.kind,skin:o.kind==='robot'?o.colour||'#9fb4c8':o.skin,hair:o.hair,cut:o.kind==='girl'?'long':'spiky',coat:'#232741',fur:1,trim:o.shirt,top:'#e8e6ef',print:o.shirt,bottom:o.kind==='girl'?'#4a4f68':'#33384a',boots:'#f1eff5'});
const NEONP='#ff4fa3',NEONB='#3fd0ff',CINK='#141022';
function cityFigure(c,pose,mood,extra){
  pose=pose||'stand';mood=mood||'happy';
  const tone=(col,d)=>/^#[0-9a-f]{6}$/i.test(col)?shade(col,d):col,adult=!!c.adult;
  const S=adult?30:40,H=adult?68:78,hy=adult?10:19,hr=adult?11.5:14;
  const P=(d,fill,w=1.5)=>`<path d="${d}" fill="${fill}" stroke="${CINK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const F=(d,fill,op=1)=>`<path d="${d}" fill="${fill}" opacity="${op}"/>`;
  const L=(d,col,w,op=1)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
  /* legs */
  const feet={jump:[[31,128],[70,126]],dance:[[33,134],[68,136]],walk1:[[35,135],[67,131]],walk2:[[42,131],[64,136]],sit:[[20,128],[80,128]]}[pose]||[[38,135],[63,135]];
  const leg=i=>{const m=i?1:-1,x=50+m*7,[fx,fy]=feet[i],kx=(x+fx)/2+m*.5,ky=(H+fy)/2,bare=c.bottom==='denim',col=bare?c.skin:c.bottom;
    const shape=`M${x-7} ${H}L${x+7} ${H}L${kx+4.6} ${ky}L${fx+3.6} ${fy-4}L${fx-3.6} ${fy-4}L${kx-4.6} ${ky}Z`;
    const boot=`M${fx-4.6} ${fy-(bare?24:13)}h9.2L${fx+5} ${fy-3}q${m*6} 0 ${m*6} 4H${fx-5}Z`;
    return P(shape,col)+F(`M${x+2} ${H}L${x+7} ${H}L${kx+4.6} ${ky}L${fx+3.6} ${fy-4}L${fx+1} ${fy-4}L${kx+1} ${ky}Z`,CINK,.22)
      +(bare?'':L(`M${kx-3} ${ky-2}l5 3`,CINK,1,.5))+P(boot,c.boots)+F(`M${fx+1} ${fy-(bare?24:13)}h3.6L${fx+5} ${fy-3}h-3Z`,CINK,.16)
      +P(`M${fx-5.5} ${fy+1}h${11+(i?5:0)}v3.5h${-11-(i?5:0)}Z`,tone(c.boots,-45))+L(`M${x-5} ${H+4}L${kx-3} ${ky}L${fx-2.5} ${fy-(bare?26:14)}`,NEONB,1.3,.8)};
  /* arms: shoulder, elbow, hand */
  const sl=[36,S+4],sr=[64,S+4],A={
    stand:[[sl,[29,S+23],[58,S+19]],[sr,[71,S+25],[43,S+23]]],wave:[[sl,[29,S+22],[30,H+6]],[sr,[81,S+4],[84,S-19]]],
    up:[[sl,[20,S-6],[18,S-28]],[sr,[80,S-6],[82,S-28]]],jump:[[sl,[20,S-2],[14,S-20]],[sr,[80,S-2],[86,S-20]]],
    cover:[[sl,[30,S+22],[43,hy+5]],[sr,[70,S+22],[57,hy+5]]],shrug:[[sl,[24,S+20],[17,S+6]],[sr,[76,S+20],[83,S+6]]],
    dance:[[sl,[20,S+8],[14,S-10]],[sr,[78,S+18],[86,H]]],walk1:[[sl,[26,S+20],[24,H]],[sr,[70,S+22],[76,H-6]]],walk2:[[sl,[30,S+22],[24,H-6]],[sr,[74,S+20],[76,H]]]};
  let arms=A[pose]||[[sl,[29,S+22],[30,H+6]],[sr,[71,S+22],[70,H+6]]];
  if(pose==='stand'&&c.pockets)arms=[[sl,[24,S+22],[40,H-1]],[sr,[76,S+22],[60,H-1]]];
  if(pose==='stand'&&c.pop)arms=[[sl,[29,S+23],[58,S+21]],[sr,[72,S+20],[59,S-3]]];
  const arm=([a,e,h],cls)=>{const up=`M${a}L${e}`,low=`M${e}L${h}`,bare=c.bottom==='denim'&&0;
    return `<g class="${cls}">${L(up+'L'+h,CINK,11.6)}${L(up+'L'+h,c.coat,9)}${L(`M${a[0]+2} ${a[1]+2}L${e[0]+2} ${e[1]+1.5}L${h[0]+1} ${h[1]+2}`,CINK,2.6,.22)}${L(`M${a[0]-2.6} ${a[1]}L${e[0]-2.8} ${e[1]}`,NEONP,1.3,.85)}
      ${c.fur?`<circle cx="${h[0]+(e[0]-h[0])*.14}" cy="${h[1]+(e[1]-h[1])*.14}" r="5.6" fill="${c.trim||'#fffdf8'}" stroke="${CINK}" stroke-width="1.3"/>`:''}
      <ellipse cx="${h[0]}" cy="${h[1]}" rx="3.9" ry="4.4" fill="${c.skin}" stroke="${CINK}" stroke-width="1.4"/></g>`};
  /* body: top, open cropped jacket, then skirt or belt */
  const W=H-(adult?9:6),torso=`M40 ${S-3}Q50 ${S-6} 60 ${S-3}L63 ${S+9}L58 ${W}L61 ${H+2}H39L42 ${W}L37 ${S+9}Z`;
  const side=m=>{const x=v=>50+m*v;return `M${x(5)} ${S-4}L${x(13)} ${S-2}Q${x(19)} ${S} ${x(18)} ${S+10}L${x(14)} ${W+1}L${x(8)} ${W+2}L${x(7)} ${S+14}Z`};
  const fur=m=>[0,1,2,3,4].map(i=>`<circle cx="${50+m*(6+i*3.1)}" cy="${S-3+i*i*.55}" r="${4.3-i*.2}" fill="${c.trim?tone(c.trim,35):'#fffdf8'}" stroke="${CINK}" stroke-width="1.1"/>`).join('');
  const body=P(torso,c.top)+F(`M55 ${S}L63 ${S+9}L58 ${W}L61 ${H+2}H53Z`,CINK,.24)
    +(c.print?F(`M44 ${S+12}l12-2-2 9-11 3Z`,c.print)+L(`M45 ${S+24}h10M47 ${S+28}h7`,c.print,1.8):'')
    +(c.bottom==='denim'?P(`M39 ${H-3}H61L65 ${H+17}H35Z`,'#5d83bd')+F(`M54 ${H-3}H61L65 ${H+17}H56Z`,CINK,.25)+L(`M39 ${H+1}h22M50 ${H+1}v15M42 ${H+4}l4 5`,'#dbe6ff',.9,.8):P(`M40 ${H-4}H60L60.5 ${H+2}H39.5Z`,CINK)+L(`M47 ${H-1}h6`,'#d8c27a',2.4))
    +[-1,1].map(m=>P(side(m),c.coat)+(m>0?F(side(m),CINK,.14):'')+L(`M${50+m*17.5} ${S+3}L${50+m*14} ${W}`,m<0?NEONP:NEONB,1.5,.9)).join('')
    +(c.fur?fur(-1)+fur(1):P(`M44 ${S-4}L50 ${S+2}L56 ${S-4}L54 ${S+4}L50 ${S+1}L46 ${S+4}Z`,c.coat,1.1))
    +(c.cross?L(`M45 ${S-2}L50 ${S+8}L55 ${S-2}`,'#cfd3dd',1)+P(`M49 ${S+7}h2v3h3v2h-3v5h-2v-5h-3v-2h3Z`,'#dfe3ee',.8):'');
  /* head */
  const K=hr/11.5,at=s=>`<g transform="translate(50 ${hy}) scale(${K})">${s}</g>`;
  const hc=c.hair,hs=tone(hc,-30),hl=tone(hc,60);
  const back=c.cut==='long'?P('M-12 -5Q-17 14 -16 40Q-9 45 -5 38L-4 8L5 8L6 38Q10 45 16 40Q17 14 12 -5Z',hc)+F('M8 4Q11 22 9 36Q14 42 16 40Q17 14 12 -4Z',CINK,.25)+L('M-12 4Q-14 20 -13 34',NEONP,1.2,.8):P('M-13 2L-15 -7L-10 -6L-12 -15L-5 -12L-2 -20L3 -13L10 -18L10 -10L16 -10L12 -3L14 5Z',hs);
  const front=c.cut==='long'?P('M-11 -2Q-12 -14 1 -14.5Q13 -13 11.5 2L9 -5Q3 -6 1 -11Q-3 -4 -9 -3L-10.5 10Z',hc)+L('M-6 -10Q0 -13 6 -10',hl,1.6,.85)
    :P('M-11.5 0L-13 -8L-8 -9L-9 -15L-2 -13L1 -18L5 -13L11 -15L10 -9L14 -7L11 1L9 -5L5 -2L4 -8L0 -3L-2 -8L-6 -2L-7 -7Z',hc)+L('M-7 -11l4 2M2 -13l3 3M7 -10l4 1',hl,1.3,.9);
  const shut=mood==='sleepy',wide=mood==='surprised'||mood==='excited';
  const eye=m=>shut?L(`M${m*2.2} 1.5q${m*2.3} 1.4 ${m*4.6} 0`,CINK,1.3):F(`M${m*2} 1Q${m*4.6} ${wide?-2.6:-1.4} ${m*7.4} .2Q${m*4.8} ${wide?4.4:3.2} ${m*2} 1Z`,'#fff')+`<ellipse cx="${m*4.5}" cy="1" rx="1.5" ry="${wide?2:1.6}" fill="#3a2418"/><circle cx="${m*4.5-.6}" cy=".4" r=".55" fill="#fff"/>`+L(`M${m*1.8} .9Q${m*4.6} ${wide?-2.8:-1.8} ${m*7.8} 0`,CINK,1.35);
  const bin=mood==='angry'?2:mood==='sad'||mood==='crying'?-1.8:.9,brow=m=>L(`M${m*2} ${-3.6+bin}L${m*7.6} ${-3.9-bin*.4}`,hc==='#d9dde8'?'#8a90a5':hc,1.7);
  const mouth=mood==='surprised'?`<ellipse cx="0" cy="8" rx="1.8" ry="2.4" fill="#7a2b35" stroke="${CINK}" stroke-width=".8"/>`:mood==='excited'||mood==='silly'?P('M-4 6.6Q0 8 4 6.2Q1 11.6 -4 6.6Z','#7a2b35',.8):mood==='sad'||mood==='crying'?L('M-3 8.6Q0 6.6 3 8.6',CINK,1.2):L('M-2.8 7.6Q.6 8.6 3.6 6.6',CINK,1.25);
  const head=P('M-10.5 -4Q-10.5 -13 0 -13T10.5 -4Q10.8 4 6.5 9Q2.5 13 0 13T-6.5 9Q-10.8 4 -10.5 -4Z',c.skin)+F('M5 -11Q10.5 -8 10.5 -4Q10.8 4 6.5 9Q3 12.6 0 13Q6 7 6 0Z',tone(c.skin,-45),.55)+L('M-9.6 1Q-9 7 -5 10',NEONP,1,.8)
    +eye(-1)+eye(1)+brow(-1)+brow(1)+L('M.6 2.5l1 2.6-1.6.5',tone(c.skin,-55),.9)+mouth
    +(c.kind==='girl'?L('M-7.6 0l-1.2-1M7.6 0l1.2-1',CINK,1)+L('M-2 7.8Q.6 9.2 3 7','#c0475c',1.3,.8):'')
    +(mood==='crying'?F('M5 3q3 5 0 7q-3-2 0-7Z','#7cc8ff'):'');
  const shades=c.shades?P('M-10 -11h8.5l-1 4.4q-4 2-6.500-.4ZM1.5 -11h8.5l-1 4q-2.500 2.400-6.500 .4Z','#15121f',1)+L('M-1.5 -10h3M-10 -10.500l-2 3M10 -10.500l2 3','#d8c27a',1)+L('M-8 -9.500l3 0M3 -9.500l3 0',NEONB,1,.9):'';
  const pop=c.pop&&pose==='stand'?L(`M59 ${S-3}L${50+3.2*K} ${hy+7.6*K}`,'#f4f1ea',1.4)+`<circle cx="${50+2.6*K}" cy="${hy+7.8*K}" r="2.4" fill="${NEONP}" stroke="${CINK}" stroke-width=".8"/>`:'';
  const neck=P(`M46.500 ${hy+hr*.7}h7V${S}q-3.500 3-7 0Z`,tone(c.skin,-22),1.2);
  let art=at(back)+leg(0)+leg(1)+neck+body+at(head+front+shades)+arm(arms[0],'arm')+pop+arm(arms[1],'arm two')+(extra?`<g transform="translate(${50-50*.34*K} ${hy-50*.34*K}) scale(${.34*K})">${extra}</g>`:'');
  const lying=pose==='lie'||pose==='sleep';
  if(lying)art=`<g transform="rotate(-90 54 65)">${art}</g>`;else art=`<ellipse cx="51" cy="139" rx="30" ry="5" fill="${NEONB}" opacity=".28"/><ellipse cx="50" cy="138" rx="22" ry="4" fill="#000" opacity=".35"/>`+art;
  return `<svg class="figure city" viewBox="${lying?'-27 5 162 120':'-4 -14 116 158'}" aria-hidden="true">${art}</svg>`;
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
const cast3d=()=>{const me=cityMe(full({...pal}));return {me:{...me,pose:'cross'},rin:{...CAST.rin,pose:'lolly'},kai:{...CAST.kai,pose:'hips'}}};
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
/* ---- walking about in grade 8: handheld-era pixel sprites, 16 by 24, three steps in each direction ----
   K outline, S skin, z skin in shade, H hair, h hair shine, J coat, j coat in shade, C collar, T top, M print, P legs, B boots, E eye */
const PIX={
  down:{spiky:['......K..K......','...K.KHK.HK.K...','...KHKHHKHHKHK..','..KHHHHHHHHHHHK.','...KHhhHHHHHHK..','..KHHhHHHHHHHHK.','..KHHKHHKHHKHHK.','...KHSSKSSKSHK..','...KSSESSSSESK..','...KSSESSSSESK..','....KSSSzzSSK...','.....KSSSSSK....'],
        long:['................','................','.....KKKKKK.....','....KHHHHHHK....','...KHhhHHHHHK...','..KHHhHHHHHHHK..','..KHHHKHHHHHHK..','..KHHSSKKHSSHK..','..KHSSESSSSESK..','..KHSSESSSSESK..','..KHHSSSzzSSHK..','..KHHKSSSSSKHK..']},
  up:{spiky:['......K..K......','...K.KHK.HK.K...','...KHKHHKHHKHK..','..KHHHHHHHHHHHK.','...KHhhHHHHHHK..','..KHHhHHHHHHHHK.','..KHHHHHHHHHHHK.','...KHHHHHHHHHK..','...KHHHHHHHHHK..','...KSHHHHHHHSK..','....KHHHHHHHK...','.....KSSSSSK....'],
      long:['................','................','.....KKKKKK.....','....KHHHHHHK....','...KHhhHHHHHK...','..KHHhHHHHHHHK..','..KHHHHHHHHHHK..','..KHHHHHHHHHHK..','..KHHHHHHHHHHK..','..KHHHHHHHHHHK..','..KHHHHHHHHHHK..','..KHHHHHHHHHHK..']},
  side:{spiky:['.......KK.K.....','....K.KHHKHK....','...KHKHHHHHHKK..','..KHHHHHHHHHHHK.','...KHHhhHHHHHHK.','..KKHHHHHHHHHK..','.....KHHKHHHHHK.','....KSSSKHHHHHK.','....KESSSSHHHK..','....KESSSzSHHK..','.....KSSSSSKHK..','......KSSSSK....'],
        long:['................','................','......KKKKK.....','....KKHHHHHK....','...KHHhhHHHHK...','...KHHhHHHHHHK..','...KHHHKHHHHHK..','...KSSSKHHHHHK..','...KESSSSHHHHK..','...KESSSzSHHHK..','....KSSSSKHHHK..','.....KSSSKHHHK..']}};
const BODY={
  down:['...KCCKTTKCCK...','..KJJCTTTTCJJK..','.KJJKJTMMTJKJJK.','.KJjKJTTTTJKjJK.','.KSSKJjTTjJKSSK.','..KK.KJJJJK.KK..','.....KPPPPK.....'],
  up:['...KCCCCCCCCK...','..KJJJCCCCJJJK..','.KJJKJJJJJJKJJK.','.KJjKJJJJJJKjJK.','.KSSKJjJJjJKSSK.','..KK.KJJJJK.KK..','.....KPPPPK.....'],
  side:['.....KCCCCK.....','.....KTJJJJK....','.....KTJjJJK....','.....KTJjJJK....','.....KTJSSJK....','.....KJJSSK.....','.....KPPPPK.....']};
const LEGS={
  down:[['.....KPPPPK.....','.....KPKKPK.....','.....KPKKPK.....','....KBBK.KBBK...','....KKKK.KKKK...'],['.....KPPPPK.....','.....KPKKBBK....','.....KPKKKKK....','....KBBK........','....KKKK........'],['.....KPPPPK.....','....KBBKKPK.....','....KKKKKPK.....','........KBBK....','........KKKK....']],
  side:[['......KPPK......','......KPPK......','......KPPK......','....KBBBPK......','....KKKKKK......'],['.....KPPPPK.....','....KPPKKPPK....','...KPPK..KPPK...','.KBBBK....KBBK..','.KKKKK....KKKK..'],['......KPPPK.....','.....KPPPPK.....','....KPPKKPPK....','..KBBBK..KBBK...','..KKKKK..KKKK...']]};
const sprites={};
function cityWalker(c,dir,phase){
  const view=dir[0]?'side':dir[1]<0?'up':'down',step=Math.sin(phase*Math.PI*2),frame=Math.abs(step)<.5?0:step>0?1:2,flip=dir[0]>0;
  const key=[JSON.stringify(c),view,frame,flip].join();if(sprites[key])return sprites[key];
  const tone=(col,d)=>/^#[0-9a-f]{6}$/i.test(col)?shade(col,d):col;
  const ink={K:'#14101f',S:c.skin,z:tone(c.skin,-35),H:c.hair,h:tone(c.hair,55),J:c.coat,j:tone(c.coat,-30),C:c.trim?tone(c.trim,25):'#fffdf8',T:c.top,M:c.print||c.top,P:c.bottom==='denim'?'#4d719f':c.bottom,B:c.boots,E:'#14101f'};
  if(c.hair==='#d9dde8')ink.K='#232036';
  const rows=[...PIX[view][c.cut==='long'?'long':'spiky'],...BODY[view],...LEGS[view==='side'?'side':'down'][frame]];
  if(c.bottom==='denim')for(let y=21;y<23;y++)rows[y]=rows[y].replace(/P/g,'S'); /* a skirt, bare legs below */
  let s='';rows.forEach((row,y)=>{for(let x=0;x<16;){const ch=row[x];let n=1;while(row[x+n]===ch)n++;if(ink[ch])s+=`<rect x="${x}" y="${y}" width="${n}.04" height="1.04" fill="${ink[ch]}"/>`;x+=n}});
  if(c.shades&&view!=='up')s+=`<rect x="${view==='side'?4:4}" y="5" width="${view==='side'?3:3}" height="1" fill="#6b32a8"/>${view==='down'?'<rect x="9" y="5" width="3" height="1" fill="#6b32a8"/>':''}`;
  return sprites[key]=`<g shape-rendering="crispEdges" transform="translate(${flip?52:12} ${frame?-1:0}) scale(${flip?-2.5:2.5} 2.5)">${s}</g>`;
}
