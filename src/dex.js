/* ---- every grade is a region with its own Kdex: three starters, thirteen wild families, two legendaries and a mythical.
   'TS Name Name Name' per family: T type (F fire W water L leaf S spark T star P plain),
   S shape (o orb, p biped, q beast, s serpent, b bird, h shell, f fish, u bug, g golem, w wisp). ---- */
const DEX={
1:{wild:'Lo Pipkin Pipsprout Pipthorn;Wf Dribble Dribbrook Delugon;Fq Kindlet Kindlemane Pyrelion;Sb Buzzby Buzzwing Stormbeak;Ph Tumbo Tumbarrel Titumbra;Tw Glimlet Glimmora Halowisp;Lp Fernip Fernoak Elderfern;Su Zibby Zibbeetle Voltscarab;Wh Puddo Puddshell Tidebastion;Pq Nibbit Nibbolt Gnawrok;Fb Cheep Cheeflare;Tu Moonit Lunamoth;Pg Rubb Rubblo',myth:'Tw Numeria'},
2:{starters:'Fq Cindle Cindrake Cindralor;Wo Plip Plipwave Plipnami;Lp Budkin Budvine Budwarden',wild:'Sp Zapkin Zapster Zaptitan;Ls Twiglet Twigcoil Thicketail;Tb Moondew Moonwing Selenara;Pg Cobbly Cobbrock Cobblossus;Wf Finnow Finnblade Finnarch;Fo Sootling Sootpuff Sootking;Wq Puddlepup Puddhound Monsoonix;Lu Sapfly Sapguard Sapemperor;Sw Flickit Flickshade Flickphantom;Ph Snoozle Snorhide Slumberback;Fu Embug Embeetle;Tq Starkit Starlynx;Wb Splosh Sploshgull',myth:'Tb Echolia'},
3:{starters:'Fb Cinderow Cinderhawk Phoenyra;Wh Mudmaw Mudjaw Mirelord;Lq Thornby Thornbuck Thornmajesty',wild:'Ss Voltail Voltcoil Voltserpent;To Orbling Orbitar Orbitron;Pp Ramblor Rambrawl Ramwarlord;Fp Emberoo Emberkick Emberchamp;Wf Guppet Gupreef Gupleviathan;Lo Mosspuff Mossmound Mossmonarch;Sq Joltfox Joltvix Joltsovereign;Pb Pecket Peckstorm Peckraptor;Tw Dreamble Dreamora Dreamarch;Wu Skeeter Skeeblade Skeerapier;Fg Kiln Kilnrock;Lh Sproutoise Canopoise;Sf Sparkfin Sparkray',myth:'Lo Quillia'},
4:{starters:'Fs Ashfang Ashviper Ashbasilisk;Wp Splashu Splashido Splashogun;Lh Bramblo Brambulk Bramblefort',wild:'Tb Breezlet Breezewing Galeseraph;Sq Joltail Joltclaw Joltemperor;Po Boulby Boulder Boulderon;Tp Lumen Lumina Luminarch;Ws Kelpie Kelpride Kelpking;Fw Wickit Wickwraith Wicklord;Lu Petalfly Petalwing Petalqueen;Wq Otterly Ottersurf Ottertide;Pg Claymo Claymore Claycolossus;Sh Coilshell Dynashell Teslashell;Ff Lavafin Lavajaw;To Comet Cometail;Pb Dustow Dustalon',myth:'Tw Decimus'},
5:{starters:'Fh Geckoal Geckindle Geckinferno;Wb Rainpip Rainwing Tempestern;Lo Sporeling Sporecap Sporeshogun',wild:'Sh Ampup Ampshell Ampfortress;Pq Quartzen Quartzor Quartzilla;Ts Nebby Nebulite Nebuleon;Fq Torchub Torchbear Torchgrizz;Wf Bubbla Bubblarc Bubbleviathan;Lp Cactot Cactough Cactyrant;Sw Staticle Statispook Statisphere;Pu Chitter Chittank Chitinar;Fb Flarrow Flarrier Flaregale;Wg Glacub Glacier Glaciant;Tp Wishling Wishmage;Ls Vinip Vipvine;So Pulsey Pulsar',myth:'Sw Percenta'},
6:{starters:'Fp Wispire Wisparch Wispemperor;Wh Tidecrab Tidecrusher Tidecitadel;Lb Ivyrn Ivywing Ivydragon',wild:'Sb Dynamoth Dynawing Dynastorm;Pp Craggon Cragbrute Cragtitan;Tq Comettle Cometusk Cometitan;Wp Brinefin Brineblade Brineknight;Fs Scorchel Scorchain Scorchserpent;Lq Leafawn Leafstag Leafregent;Sf Eelio Eelectra Eelectron;Pw Hollow Hollowmask Hollowking;Tu Silkstar Silkaura Silkseraph;Wo Droplo Dropple Droplord;Fg Magmarok Magmaroth;Lh Turfle Turfortress;So Zingle Zingalore',myth:'Tq Ratiora'},
7:{starters:'Fq Magmole Magmaw Magmonarch;Ws Sirenne Sirenade Sirenempress;Lp Mossaur Mossrex Mosstyrant',wild:'Sq Fulgur Fulgrim Fulgurex;Tp Astrelle Astrid Astrarch;Ph Ironox Ironhorn Ironjugger;Fb Blazewing Blazeraptor Blazephoenix;Wg Frostub Frostram Frostcolossus;Lu Thornet Thornacle Thornhive;Sg Teslug Teslump Teslatan;Tw Riddle Riddlemask Riddlesphinx;Po Puffton Puffgust Pufftempest;Ws Eeliss Eeladon Eelshogun;Fo Coalby Coalossal;Lb Seedowl Sageowl;Pf Gravel Gravelfang',myth:'Fw Algebrix'},
8:{starters:'Fq Infernyx Infernarch Infernodeus;Wo Maelstrom Maelstrix Maelstrodon;Ls Sylvaran Sylvarex Sylvanking',wild:'Sp Tempestra Tempestrix Tempestorm;Tb Novaris Novawing Novaphoenix;Pp Colossor Colossarm Colossking;Wb Umbrill Umbrellis Umbraquill;Fw Ignisp Ignishade Ignisovereign;Wf Trenchin Trenchjaw Trenchtitan;Lg Rootem Rootitan Rootancient;Su Arcling Arcmantis Arcshogun;Tq Voidkit Voidlynx Voidmane;Ph Bastiton Bastiarch Bastilord;Fs Pyroling Pyrolong;To Quasi Quasar;Lw Spectree Spectroak',myth:'Ts Theorema'}};
/* two legendaries per region */
const LEGENDS={1:['Fb Solkit','Wf Lunaray'],2:['Lq Sylvanox','Sb Thundrel'],3:['Ws Riverath','Lg Orchardian'],4:['Fg Duneking','Tb Miragon'],5:['Sq Raijolt','Ws Brinestorm'],6:['Wf Abyssray','Fq Coralisk'],7:['Fs Volcarion','Pg Obsidax'],8:['Tb Axiomos','Sq Paradrax']};
/* the champion's ace in each region */
const CHAMPIONS={3:'Glaciorex water biped The Frost Titan',4:'Verdantus leaf beast The Forest King',5:'Voltigon spark serpent The Storm Wyrm',6:'Terragorn plain shell The Mountain Heart',7:'Abyssar water serpent The Deep Emperor',8:'Cosmarch star beast The Star Sovereign'};
const TYPE_OF={F:'fire',W:'water',L:'leaf',S:'spark',T:'star',P:'plain'},SHAPE_OF={o:'orb',p:'biped',q:'beast',s:'serpent',b:'bird',h:'shell',f:'fish',u:'bug',g:'golem',w:'wisp'};
const HUE={fire:['#ff6b35','#ffd166','#b02a10'],water:['#3b9cf2','#bfe6ff','#1b4f9c'],leaf:['#4cbf5a','#d8f5a2','#1f7a35'],spark:['#ffcb2b','#fff3bf','#c77800'],star:['#a979f0','#f1e3ff','#5f3dc4'],plain:['#aeb4bf','#f1f3f5','#636a78']};
/* the body parts. Feet stand on 0,0 and the Kmon faces right. stage 0 is a baby, 1 grown, 2 final; boss is a champion */
/* ---- Kmon art. A first form is small, round and cute. A final form is long-limbed, sharp-eyed and grand.
   Feet stand on 0,0 and the Kmon faces right. stage 0 baby, 1 grown, 2 final; boss is a champion or legend. ---- */
const ACCENT={fire:['#ffd23f','#5b2030'],water:['#63e6e2','#14306b'],leaf:['#ffd166','#5a3b1e'],spark:['#3a3560','#3a3560'],star:['#ffe066','#2b1d5c'],plain:['#ff6b6b','#343a46']};
function mon(name,type,shape,stage,boss){
  const h=[...name.slice(0,3)].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7),R=(n,m)=>Math.floor(h/[1,7,11,13,17,19,23][n])%m;
  const [base,light,dark]=HUE[type],[gold,deep]=ACCENT[type],s=boss?2:stage;
  const F=(d,c=base,w=4)=>pl(d,c,w),C=(d,c=base)=>cel(d,c),sway=(g,deg,t)=>`<g>${g}${move_('rotate',`-${deg};${deg};-${deg}`,t)}</g>`,at=(x,y,k,g,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${g}</g>`;
  /* the element each type carries: flame, fin, leaf, bolt, star or crystal, pointing up from 0,0 */
  const elem={fire:F('M0 4Q-30-6-18-38Q-12-24-6-28Q-14-52 8-72Q4-48 18-38Q24-44 24-54Q40-18 16 0Q8 8 0 4Z',base)+F('M2-2Q-12-10-4-28Q2-18 8-24Q6-36 14-42Q14-28 20-22Q22-4 2-2Z',gold,0),
    water:F('M-6 6Q-34-30-4-66Q4-40 26-30Q36-12 14 2Q4 10-6 6Z',gold)+stroke_('M-4-4Q-12-26-2-50',light,4,.9),
    leaf:F('M0 6Q-38-24-10-70Q30-44 0 6Z',base)+F('M4 4Q18-34 44-34Q42 0 4 4Z',light)+stroke_('M-2-4Q-12-30-9-58',dark,3),
    spark:F('M-8 6L-20-34L-4-30L-10-70L28-22L10-24L18 4Z',gold==='#3a3560'?'#ffe45c':gold),
    star:F('M0-68L10-40L40-36L16-18L24 10L0-6L-24 10L-16-18L-40-36L-10-40Z',gold),
    plain:F('M-18 6L-26-34L-6-64L10-40L26-48L22 2Z',light)+F('M-6-64L10-40L0 4L-18 6Z',base,3)}[type];
  /* a fierce eye for grown forms, a huge soft one for babies */
  const fierce=(x,y,k=1)=>at(x,y,k,F('M-16-4Q-4-14 18-10Q10 8-6 8Q-14 4-16-4Z','#fff',3)+F(E_(3,-3,6,8),boss?'#e8132b':type==='water'?'#0b6bcb':'#d9480f',0)+F(E_(4,-3,2.5,7),OUT,0)+flat_(E_(6,-7,2.5),'#fff')+stroke_('M-24-14L22-15',OUT,7));
  const cute=(x,y,r_)=>F(E_(x,y,r_,r_*1.18),OUT,0)+F(E_(x,y+r_*.28,r_*.74,r_*.7),deep,0)+flat_(E_(x+r_*.3,y-r_*.45,r_*.4),'#fff')+flat_(E_(x-r_*.34,y+r_*.4,r_*.18),'#fff');
  /* horns, three styles, used by grown heads */
  const horns=(x,y,k)=>[F('M-6 6Q-30-22-66-28Q-34-44 4-14Z',light)+F('M14 0Q4-32-26-50Q14-54 30-6Z',light),
    F('M-4 6L-58-14L-30-18L-52-40L-6-22L6-6Z',gold)+F('M12-4L-6-56L12-42L18-66L32-8Z',gold),
    F('M-2 4Q-52 6-62-34Q-38-10 0-22Z',deep)+F('M16-2Q-2-22 2-62Q26-40 30-6Z',deep)][R(1,3)].replace(/^/,`<g transform="translate(${x} ${y}) scale(${k})">`)+'</g>';
  /* a grown head in three-quarter profile, muzzle to the right. jaw: how long the muzzle is */
  const head=(x,y,k,jaw=34,o={})=>at(x,y,k,
    (o.ears?F('M-26-18L-44-74L-4-34Z',base)+F('M-25-30L-34-58L-14-36Z',light,0)+F('M2-30L20-78L28-24Z',base)+F('M10-34L19-60L22-32Z',light,0):horns(-8,-24,s>1?1:.68))+
    C(`M-34-8Q-32-38 4-36Q26-34 34-18L${34+jaw} -6Q${40+jaw} 4 ${30+jaw} 10L30 14Q10 34-16 26Q-36 16-34-8Z`,base)+
    F(`M4 16L${30+jaw} 10Q${22+jaw} 28 24 30Q8 32 4 16Z`,light,3.5)+(s>0?F(`M${jaw+6} 11l4 10l7-11ZM${jaw+22} 10l3 9l6-10Z`,'#fff',2.5):'')+
    F(E_(29+jaw,-3,3,4),OUT,0)+(s>1?F('M-34 2L-58 8L-36 16L-50 30L-22 24Z',o.ruff||dark):'')+fierce(8,-8,1));
  /* a baby head: round, wide eyes, blush */
  const babyHead=(x,y,r_,extra='',under='')=>under+C(E_(x,y,r_*1.08,r_),base)+F(E_(x+r_*.16,y+r_*.42,r_*.6,r_*.38),light,0)+blink(cute(x-r_*.3,y-r_*.02,r_*.22)+cute(x+r_*.52,y-r_*.02,r_*.22),y,3+R(2,4),[[x-r_*.3,y,r_*.26],[x+r_*.52,y,r_*.26]])+
    flat_(E_(x-r_*.66,y+r_*.34,r_*.15,r_*.09),'#ff8787')+flat_(E_(x+r_*.86,y+r_*.32,r_*.13,r_*.09),'#ff8787')+F(E_(x+r_*.14,y+r_*.26,3.5,2.5),OUT,0)+mouth(stroke_(`M${x-r_*.02} ${y+r_*.45}q${r_*.14} ${r_*.14} ${r_*.28} 0`,OUT,3.5),x+r_*.14,y+r_*.5,8)+extra;
  const claw=(x,y,n=3,k=1)=>at(x,y,k,[...Array(n)].map((_,i)=>F(`M${i*11-14}-6q12 2 14 12q-10-4-18-2Z`,'#fff7d6',2.5)).join(''));
  const leg=(x,y,x2,w,c=base)=>tube(`M${x} ${y}Q${x+18} ${(y)/2} ${x2} -8`,w,c)+F(E_(x2+8,-7,w*.85,9),c,3.5)+claw(x2+14,-4,3,w/26);
  /* bat wings with finger bones, or feathered ones */
  const bat=(x,y,k,dir)=>`<g transform="translate(${x} ${y}) scale(${dir*k} ${k})">${sway(F('M0 0Q14-76 78-112L136-132Q122-108 130-78Q108-88 100-60Q84-78 66-44Q52-62 30-16Q16-8 0 14Z',dir<0?deep:dark)+F('M10-6Q30-66 82-100L122-118Q108-100 112-84Q94-86 90-70Q74-78 62-56Q48-62 30-28Z',gold,0)+stroke_('M2 4Q22-70 80-108L134-130M80-108L102-66M80-108L66-48M80-108L32-22',dir<0?dark:base,6),5,'1.9s')}</g>`;
  const plume=(x,y,k,dir)=>`<g transform="translate(${x} ${y}) scale(${dir*k} ${k})">${sway([[150,-118,dark],[158,-78,base],[150,-40,dark],[128,-8,base],[98,14,dark]].map(([ex,ey,c])=>F(`M0-8Q${ex*.5} ${ey-26} ${ex} ${ey}Q${ex*.62} ${ey+8} ${ex*.5} ${ey+36}Q${ex*.2} 16 0 14Z`,c)).join('')+F('M0-10Q50-90 118-104Q84-60 70-18Q36 6 0 12Z',base)+F('M4-6Q40-58 88-80Q62-46 50-16Z',light,0)+F('M128-102l22-16l-6 26Z',gold,3),6,'1.7s')}</g>`;
  let art='';
  const kind={orb:'drake',biped:'brawler',beast:'hound',serpent:'wyrm',bird:'raptor',shell:'fortress',fish:'shark',bug:'mantis',golem:'titan',wisp:'wraith'}[shape];
  if(s===0){
    /* ---- first forms: one big head, a tiny body, one feature that hints at what it will become ---- */
    const tail=sway(tube('M-24-18Q-62-10-60-38',10,base)+at(-60,-40,.6,elem,-20),9,'2.1s');
    const feet=F(E_(-20,-6,16,9),dark)+F(E_(24,-6,16,9),dark),tum=C(E_(0,-30,34,28),base)+F(E_(8,-24,19,17),light,0),arms=F(E_(-28,-34,9,13),base)+F(E_(36,-34,9,13),base);
    const ears=F('M-40-108Q-58-160-16-132Z',base)+F('M-38-116Q-48-146-24-132Z',light,0)+F('M22-134Q62-166 50-106Z',base)+F('M30-132Q54-150 46-118Z',light,0);
    const top={drake:['',F('M-6-138Q-2-164 16-154Q10-146 14-136Z',light)+at(4,-134,.55,elem)],brawler:[ears,''],hound:[ears,at(4,-132,.5,elem)],wyrm:[F('M-44-104L-72-116L-52-84ZM48-106L76-118L60-86Z',gold),stroke_('M6-136Q0-168 26-164',OUT,4)+F(E_(28,-163,7),gold)],
      raptor:['',at(-6,-132,.55,elem,-24)+at(18,-134,.7,elem,6)],fortress:['',''],shark:[F('M-20-136Q-6-172 22-138Z',dark),''],mantis:['',stroke_('M-16-132Q-24-168-48-166M28-134Q40-170 66-166',OUT,4)+F(E_(-48,-166,8),gold,3)+F(E_(66,-166,8),gold,3)],
      titan:['',F('M-30-128L-20-156L-4-134L12-164L26-134L44-150L42-124Z',light)],wraith:[F('M-44-118Q-64-150-30-152Q-36-138-22-130ZM50-118Q70-152 36-154Q42-140 28-130Z',deep),'']}[kind];
    const back=kind==='fortress'?C('M-66-18Q-70-86-12-92Q40-90 42-30Z',deep)+[[-40,-56],[-10,-70]].map(([x,y])=>F(`M${x} ${y-13}l12 7v13l-12 7l-12-7v-13Z`,gold,3)).join('')+at(-18,-88,.45,elem):kind==='mantis'?F(E_(-34,-58,26,40),light,3):kind==='raptor'?plume(-18,-38,.3,-1)+plume(18,-38,.3,1):'';
    const body=kind==='wraith'?C('M-34-46Q-30-8-52 2Q-24 0-18-12Q-4 6 10-10Q22 4 46-4Q30-20 34-46Z',base):kind==='shark'?F('M-22-30L-66-46Q-52-26-64-4L-20-14Z',gold)+C(E_(0,-32,34,28),base)+F(E_(8,-24,19,17),light,0)+F('M-16-10L-30 10L4-6ZM24-10L42 10L40-18Z',dark):tail+back+feet+tum+arms;
    art=top[0]+(kind==='wraith'||kind==='shark'?`<g>${body}${babyHead(4,-86,52,top[1])}${move_('translate','0 -8;0 -20;0 -8','2.4s')}</g>`:body+babyHead(4,-86,52,top[1]));
  }else{
    const big=s>1;
    if(kind==='drake'){
      art=(big?bat(-20,-138,1.05,-1)+bat(14,-142,.95,1):type==='fire'||type==='star'?bat(-18,-108,.5,-1)+bat(12,-110,.45,1):'')+
        sway(tube(big?'M-30-52Q-108-6-132-62Q-148-112-108-138':'M-24-42Q-84-8-100-52Q-106-80-84-92',big?30:21,base)+at(big?-108:-84,big?-140:-94,big?1.05:.7,elem,-28),3,'2.6s')+
        leg(-24,-58,-44,big?30:23,dark)+C(big?'M-42-58Q-54-134 2-156Q48-150 46-96Q46-44 6-36Q-30-34-42-58Z':'M-34-44Q-42-104 2-118Q38-112 36-70Q34-32 2-28Q-26-28-34-44Z',base)+
        F(big?'M6-148Q40-134 36-90Q34-52 8-44Q-8-90 6-148Z':'M6-110Q30-98 28-68Q26-40 6-36Q-6-70 6-110Z',light,3.5)+stroke_(big?'M2-122L36-120M0-96L36-96M2-70L30-72':'M2-84L27-84M2-64L25-64',dark,3,.55)+
        leg(14,-52,30,big?32:24)+tube(big?'M26-116Q64-110 78-80':'M20-88Q46-82 56-62',big?19:14,base)+claw(big?82:58,big?-74:-58,3,big?1.2:.85)+
        tube(big?'M8-142Q10-178 34-190':'M6-106Q8-124 20-132',big?32:26,base)+head(big?38:22,big?-200:-140,big?1:.9,big?38:24);
    }else if(kind==='brawler'){
      const fist=(x,y,k)=>at(x,y,k,C(E_(0,0,26,23),dark)+stroke_('M-8-8v16M4-10v20M16-8v16',base,4)+at(0,-20,.5,elem));
      art=(big?sway(at(-34,-150,2,elem,-42),3,'1.6s')+sway(at(30,-156,1.5,elem,34),3,'1.9s'):'')+sway(tube(big?'M-30-60Q-96-34-100-90':'M-24-44Q-72-24-76-66',big?18:13,base)+at(big?-100:-76,big?-92:-68,big?.8:.55,elem,-18),5,'2.3s')+
        leg(-20,-60,-46,big?32:22,dark)+leg(20,-60,36,big?34:23)+F(big?'M-34-66L34-66L44-40L10-52L-6-32L-16-52L-44-40Z':'M-24-46L24-46L30-30L-30-30Z',deep)+
        C(big?'M-34-62Q-80-150-30-162Q4-176 48-160Q90-146 40-62Z':'M-28-46Q-48-104-10-112Q34-118 44-96Q44-60 28-44Z',base)+F(big?'M-22-144Q6-132 34-144Q36-112 6-108Q-20-112-22-144ZM-10-104h32l-6 34h-20Z':'M-8-98Q12-92 28-98Q28-60 10-54Q-6-62-8-98Z',light,3.5)+
        tube(big?'M-54-144Q-106-118-92-78':'M-32-96Q-64-82-58-56',big?28:17,base)+fist(big?-92:-58,big?-68:-50,big?1.15:.75)+tube(big?'M62-144Q112-132 106-100':'M36-96Q68-90 70-64',big?28:17,base)+fist(big?112:74,big?-92:-58,big?1.3:.8)+
        head(big?8:4,big?-188:-138,big?.86:.86,big?20:14,{ears:!big&&R(3,2)});
    }else if(kind==='hound'){
      const mane=big?sway(F(`M${[...Array(22)].map((_,i)=>{const t=i/22*Math.PI*2+.2,r_=i%2?44:i>7&&i<19?94:70;return (34+Math.cos(t)*r_).toFixed(0)+' '+(-126+Math.sin(t)*r_*.92).toFixed(0)}).join('L')}Z`,type==='plain'?deep:gold)+F(E_(32,-122,48,46),dark,0),2,'2.2s'):F('M20-70L-6-92L14-100L-8-126L24-120L22-150L46-124L70-132L60-100Z',light);
      art=sway(tube(big?'M-58-86Q-132-76-128-150':'M-46-52Q-98-44-98-100',big?20:14,base)+at(big?-128:-98,big?-152:-100,big?1.25:.8,elem,-14),6,'2.2s')+
        leg(-52,big?-84:-52,-64,big?26:19,dark)+leg(14,big?-80:-50,8,big?24:18,dark)+
        C(big?'M-74-98Q-70-134-20-124Q40-140 62-100Q58-60 20-66Q-30-52-58-62Q-80-76-74-98Z':'M-60-62Q-56-92-16-86Q36-96 48-62Q44-32 10-36Q-28-28-48-36Q-62-48-60-62Z',base)+F(big?'M-40-66Q0-86 52-84Q40-62 14-66Q-16-56-40-66Z':'M-32-40Q0-56 40-52Q28-34 8-36Q-14-30-32-40Z',light,0)+
        (big?stroke_('M-58-112l14 26M-36-118l12 26M-12-120l8 24',deep,7):'')+leg(-34,big?-80:-50,-30,big?30:21)+mane+leg(38,big?-84:-52,48,big?30:21)+head(big?44:36,big?-138:-104,big?1:.95,big?30:22,{ears:true,ruff:gold});
    }else if(kind==='wyrm'){
      const spine=big?'M-118-10Q-168-64-96-74Q-18-70-46-32Q-62 4 16-6Q92-20 82-84Q70-128 18-132Q-30-150 4-186Q24-204 40-196':'M-78-8Q-118-48-66-58Q-8-56-36-24Q-40 2 22-8Q70-22 56-66Q40-94 12-98Q0-118 22-128';
      const pts=big?[[-118,-56,-60],[-72,-76,-8],[60,-46,54],[80,-106,36],[22,-136,-14],[-10,-168,-60]]:[[-82,-50,-40],[-42,-54,14],[52,-48,50],[30,-96,-8]];
      art=(big?bat(-4,-150,.8,-1):'')+pts.map(([x,y,a],i)=>at(x,y,big?.72:.5,elem,a)).join('')+at(big?-120:-80,big?-12:-10,big?.9:.6,elem,-112)+tube(spine,big?36:28,base)+stroke_(spine,light,big?9:7,.55)+
        (big?F('M26-196Q-22-196-30-160Q-6-176 8-168Q-12-150-8-128Q18-160 36-168Z',gold):'')+head(big?52:32,big?-204:-138,big?1.08:.9,big?40:26)+(big?sway(stroke_('M108-204Q146-200 148-164M106-198Q122-168 112-146',gold,5),6,'2s'):'');
    }else if(kind==='raptor'){
      art=(big?plume(-12,-132,1.02,-1)+plume(12,-136,1.02,1):plume(-14,-78,.55,-1)+plume(14,-80,.55,1))+
        sway((big?[[-118,-16],[-70,8],[-134,-56]]:[[-70,-14],[-46,2]]).map(([x,y],i)=>tube(`M-6-62Q${x*.6} ${y-30} ${x} ${y-10}`,big?10:7,i?dark:base)+at(x,y-10,big?.7:.45,elem,-118)).join(''),4,'2.4s')+
        leg(-10,-54,-24,11,gold==='#3a3560'?deep:gold)+leg(16,-54,22,11,gold==='#3a3560'?deep:gold)+C(big?'M-36-74Q-40-150 14-160Q54-150 42-92Q32-48 4-46Q-28-48-36-74Z':'M-32-52Q-38-100 6-108Q42-102 36-62Q28-32 4-32Q-22-34-32-52Z',base)+
        F(big?'M14-146Q44-134 36-94Q26-60 8-58Q-6-100 14-146Z':'M8-94Q32-88 30-62Q22-42 8-40Q-4-66 8-94Z',light,3)+(big?tube('M10-150Q4-178 26-188',26,base):'')+
        at(big?30:14,big?-196:-124,big?1.05:.95,(big?[[-6,-20,-70,.9],[-14,-4,-96,.8],[4,-28,-44,1]]:[[0,-24,-40,.6]]).map(([x,y,a,k])=>at(x,y,k,elem,a)).join('')+C(E_(0,0,32,30),base)+F('M20-12Q60-14 74 10Q62 6 56 8Q62 18 54 24Q46 10 18 14Z',gold==='#3a3560'?'#ffd23f':gold)+stroke_('M22 4Q44 4 56 8',OUT,3)+F('M-26-6Q0-30 30-14L14 4Q-6-10-26-6Z',dark,3)+fierce(8,-4,.95));
    }else if(kind==='fortress'){
      const spikes=big?[[-92,-86,-42],[-52,-132,-18],[2,-146,8],[50,-120,36]]:[[-58,-72,-30],[-12,-98,0],[30,-74,32]];
      art=leg(-60,big?-56:-40,-74,big?34:24,dark)+leg(34,big?-56:-40,44,big?32:23,dark)+sway(tube('M-78-40Q-118-36-128-64',big?18:12,base)+at(-128,-66,big?.8:.5,elem,-40),7,'2.4s')+
        spikes.map(([x,y,a])=>at(x,y,big?1.05:.65,elem,a)).join('')+C(big?'M-112-40Q-116-138-16-142Q72-138 74-48Z':'M-80-30Q-84-94-10-98Q50-96 52-36Z',deep)+
        (big?[[-74,-84],[-30,-112],[18,-106],[-48,-58],[4,-66],[42,-70]]:[[-46,-58],[-10,-76],[24,-56]]).map(([x,y])=>F(`M${x} ${y-18}l16 9v18l-16 9l-16-9v-18Z`,dark,3.5)+F(`M${x} ${y-10}l8 5v9l-8 5l-8-5v-9Z`,gold,0)).join('')+
        (big?F('M-12-132L2-196L22-130Z',light)+F('M-70-118L-84-170L-44-130Z',light):'')+F(big?'M-118-44H80Q76-20 52-20H-92Q-116-24-118-44Z':'M-84-32H56Q52-12 34-12H-66Q-82-16-84-32Z',light)+
        leg(-34,big?-44:-30,-44,big?36:26)+leg(52,big?-44:-30,66,big?34:25)+tube(big?'M62-56Q90-70 96-100':'M42-44Q62-52 66-72',big?38:28,base)+head(big?100:70,big?-116:-82,big?1:.85,big?24:18);
    }else if(kind==='shark'){
      art=`<g>${sway(F(big?'M-88-108L-168-190Q-142-126-150-106Q-140-78-164-22L-86-82Z':'M-62-84L-116-134Q-98-94-104-80Q-96-58-112-34L-60-66Z',gold),6,'1.5s')+
        F(big?'M-22-150Q-18-222 30-238Q18-190 48-150Z':'M-14-116Q-6-166 26-176Q18-142 36-116Z',dark)+
        C(big?'M-100-96Q-60-164 36-158Q124-146 148-100Q118-84 80-82Q108-66 118-54Q60-22-10-44Q-66-58-100-96Z':'M-72-78Q-40-124 30-120Q92-110 108-78Q86-66 60-64Q80-52 84-44Q42-22-4-36Q-48-46-72-78Z',base)+
        F(big?'M-60-72Q0-84 76-80Q100-66 112-56Q58-28-8-48Z':'M-44-58Q0-68 56-62Q74-52 80-46Q40-28-4-40Z',light,0)+F(big?'M80-82l8 16l10-14ZM102-82l6 14l10-13ZM84-66l8-10l6 14Z':'M60-64l6 12l8-10ZM78-66l4 10l8-10Z','#fff',2.5)+
        F(big?'M-6-60Q-22 0-78 4Q-44-30-46-70Z':'M-4-46Q-14-6-52-2Q-30-24-30-52Z',dark)+F(big?'M44-52Q52-10 12 6Q22-24 16-52Z':'M34-42Q40-14 12 0Q18-20 12-42Z',base)+
        stroke_(big?'M26-126q-12 18 0 38M10-128q-12 18 0 40M-6-126q-12 18 0 38':'M20-96q-9 13 0 28M6-97q-9 13 0 29',dark,5)+
        (big?F('M20-156L44-196L60-154L86-180L94-138L126-150L120-116Z',deep):'')+fierce(big?88:62,big?-114:-90,big?1.15:1)}${move_('translate','0 -6;0 -20;0 -6','2.6s')}</g>`;
    }else if(kind==='mantis'){
      const thin=(d)=>tube(d,big?11:9,deep);
      const scythe=(x,y,k,dir)=>`<g transform="translate(${x} ${y}) scale(${dir*k} ${k})">${tube('M0 0Q30-10 40-44',14,base)}${F('M32-38Q34-104 100-112Q66-90 68-66Q70-34 46-24Z',gold==='#3a3560'?light:gold)}${stroke_('M46-36Q48-86 88-104','#fff',3,.7)}</g>`;
      art=(big?[[-1,-54],[1,-40]].map(([d,a])=>sway(F(`M-6-112Q${-60} ${d<0?-240:-200} ${d<0?-150:-132} ${d<0?-214:-128}Q-108 -112 -6 -96Z`,d<0?light:'#fff',4)+stroke_(`M-10-108L${d<0?-132:-114} ${d<0?-196:-128}`,dark,3,.5),7,'.7s')).join(''):sway(F('M-10-84Q-80-150-96-112Q-80-70-12-70Z',light),7,'.8s'))+
        thin('M-44-50L-78-34L-84-6')+thin('M-16-46L-30-24L-32-6')+thin('M2-48L30-32L38-6')+C(big?'M-30-80Q-90-104-126-52Q-90-18-26-48Z':'M-20-60Q-66-82-94-40Q-64-14-16-36Z',dark)+stroke_(big?'M-60-82q-8 20 0 42M-90-72q-6 16 0 32':'M-46-62q-6 14 0 30M-68-56q-4 10 0 22',gold,6)+
        C(big?'M-34-62Q-30-140 14-146Q40-130 22-86Q8-52-14-48Z':'M-26-46Q-24-98 10-104Q32-94 20-66Q8-40-10-36Z',base)+(big?scythe(14,-128,1,-1):'')+scythe(big?18:14,big?-112:-78,big?1.1:.75,1)+
        at(big?20:12,big?-178:-124,big?1:.95,sway(stroke_('M-10-24Q-24-70-62-66M8-26Q16-74 58-78',OUT,5),4,'1.8s')+at(-62,-62,.34,elem)+at(58,-74,.34,elem)+C('M-34-14Q0-44 36-18Q34 14 8 30Q-24 18-34-14Z',base)+F('M-2-30L6-52L14-28Z',gold)+fierce(-12,-4,.8)+fierce(20,-4,.9)+stroke_('M2 16l-6 12M10 16l8 12',OUT,4));
    }else if(kind==='titan'){
      const rock=(d)=>`<g transform="scale(${d} 1)">${tube(big?'M62-146Q112-134 108-78':'M42-98Q76-90 74-52',big?36:24,base)}${C(big?'M80-92L134-96L152-30L128-6H92L74-36Z':'M56-62L90-66L102-22L86-6H62L50-28Z',dark)}${stroke_(big?'M94-10v-22M114-8v-24M132-12v-20':'M66-8v-16M80-8v-16',base,4)}${C(big?'M48-168L104-188L130-142L92-116L52-126Z':'M34-108L68-122L84-92L60-76L36-84Z',dark)}${big?at(98,-180,.85,elem,26):''}</g>`;
      art=(big?sway(at(-34,-176,1.3,elem,-22),2,'2s')+sway(at(36,-178,1.15,elem,24),2,'2.3s'):'')+[-1,1].map(d=>`<g transform="scale(${d} 1)">${F(big?'M14-62L56-64L66-6H12Z':'M8-42L36-42L42-6H8Z',dark)}</g>`).join('')+
        C(big?'M-46-56L-74-150L-34-184H36L76-150L46-56Z':'M-30-38L-48-100L-22-120H26L50-100L32-38Z',base)+F(big?'M-22-138L2-160L26-138L16-96L-12-96Z':'M-14-92L2-108L18-92L12-64L-8-64Z',gold,3.5)+F(E_(2,big?-124:-84,big?12:8),'#fff',0)+stroke_(big?'M-48-140L-22-112L-32-78M52-142L30-108L40-74':'M-30-92L-16-74M34-94L20-72',dark,4)+
        rock(-1)+rock(1)+at(4,big?-196:-130,big?1:.9,C('M-32-16L-18-36H20L34-16L26 16H-22Z',base)+F('M-28-18L-52-52L-16-32ZM30-18L56-52L18-32Z',light)+F('M-24-10L26-10L20 6H-18Z',deep,3)+flat_(E_(-8,-2,6,4),boss?'#ff4d4d':'#ffe45c')+flat_(E_(12,-2,6,4),boss?'#ff4d4d':'#ffe45c'));
    }else{
      const hand=(x,y,k,d)=>`<g transform="translate(${x} ${y}) scale(${d*k} ${k})">${sway(F('M-18-10Q4-30 24-14L48-22L32-2L52 6L30 10L42 28L14 16Q-10 22-18-10Z',base)+at(0,-16,.42,elem),6,'2s')}</g>`;
      art=`<g>${big?[...Array(5)].map((_,i)=>{const t=Math.PI*(1.1+i*.2);return sway(at(+(Math.cos(t)*128).toFixed(0),+(-130+Math.sin(t)*112).toFixed(0),.6,elem),8,(1.4+i*.2)+'s')}).join(''):''}
        ${C(big?'M-52-150Q-66-96-110-44Q-72-58-70-38Q-62-52-44-48Q-56-20-32-2Q-26-34-4-36Q-10-12 14 4Q18-30 36-40Q40-18 66-16Q52-40 58-58Q78-52 96-58Q60-90 52-150Z':'M-36-110Q-44-70-76-34Q-50-42-46-24Q-34-40-20-34Q-28-14-8 0Q-2-26 16-30Q18-12 38-8Q32-30 40-42Q56-38 68-42Q44-68 38-110Z',deep)}
        ${F(big?'M-26-146Q-36-90-54-62Q-30-68-22-52Q-10-70 4-58Q12-74 34-62Q22-94 26-146Z':'M-16-102Q-24-66-36-48Q-20-52-14-40Q-4-52 6-44Q12-54 26-46Q16-68 18-102Z',dark,0)}
        ${big?C('M-64-172L-22-156L-40-124ZM64-172L22-156L40-124Z',base):''}${hand(big?-100:-66,big?-112:-78,big?1.15:.8,-1)}${hand(big?104:70,big?-112:-78,big?1.15:.8,1)}
        ${at(2,big?-176:-126,big?1.05:.95,horns(-18,-22,big?1.05:.7)+`<g transform="scale(-1 1)">${horns(-18,-22,big?1.05:.7)}</g>`+C('M-40-10Q-36-46 0-48Q38-46 42-10Q34 26 0 36Q-34 24-40-10Z',base)+F('M-28-6Q0-22 30-6Q24 20 0 26Q-22 18-28-6Z',deep,3)+fierce(-12,0,.7)+fierce(16,0,.75))}
        ${F(E_(0,big?-102:-70,big?15:10),gold)}${move_('translate','0 -6;0 -18;0 -6','2.8s')}</g>`;
    }
  }
  const aura=boss?`<ellipse cx="0" cy="-118" rx="150" ry="140" fill="url(#fx-${type})" opacity=".6"/>`+[...Array(9)].map((_,i)=>{const t=(i/8)*Math.PI+Math.PI;return F(`M${Math.cos(t)*108} ${-118+Math.sin(t)*108}L${Math.cos(t-.06)*150} ${-118+Math.sin(t-.06)*150}L${Math.cos(t+.09)*116} ${-118+Math.sin(t+.09)*116}Z`,gold==='#3a3560'?light:gold,3)}).join(''):'';
  return breathe(`<g transform="scale(${boss?1.02:s===0?.9:1})">${aura}${art}</g>`);
}
/* three eggs per region: each hatches one special Kmon, after its task */
const EGGS={1:'Lw Clovette;Fb Emberyolk;Tu Dreamoth',2:'Ss Zigzagon;Wf Pearlfin;Lg Mossgolem',3:'Tb Halfmoon;Fq Crumbhound;Wh Barrelback',4:'Fg Sunstone;Sq Dotfox;Tw Miragelle',5:'Su Coilbug;Wb Stormgull;Pg Dynamo',6:'Wf Tidecaller;Fs Reefdrake;Th Compasshell',7:'Fb Magmawing;Pw Unknoxx;Lq Cinderstag',8:'Tq Sleuthound;Ps Cipherwyrm;Sb Verdictor'};
/* ---- put every region together ---- */
const REGION={},GYM_N=8;
(()=>{const OLD={pebblor:1,flutter:1,zappit:1,mossby:1};
  const make=(text,grade,kind)=>{const [ts,...all]=text.split(' '),names=kind==='solo'?all.slice(0,1):all,type=TYPE_OF[ts[0]],shape=SHAPE_OF[ts[1]],id=names[0].toLowerCase(),boss=['legend','myth'].includes(kind),grown=kind==='solo'?1:kind==='egg'?2:0,title=kind==='legend'?'Legendary':kind==='myth'?'Mythical':undefined;
    KINFO[id]=[names[0],type,title];
    BEASTS[id]={name:names[0],type,boss:title,shape,grade,kind,art:stage=>mon(names[0],type,shape,boss?2:grown||stage||0,boss)+motes(type,boss||stage>1||grown>1)};
    if(names.length>1)EVOS[id]=names.slice(1);return id};
  Object.entries(DEX).forEach(([g,d])=>{g=+g;
    const starters=g===1?['emberpup','bubblet','sproutle']:d.starters.split(';').map(t=>make(t,g,'starter'));
    if(g===1)starters.forEach(id=>Object.assign(BEASTS[id],{grade:1,kind:'starter'}));
    /* two families in each region are loners that never evolve */
    const wild=d.wild.split(';').map((t,i)=>make(t,g,i===3||i===7?'solo':'wild')),eggs=EGGS[g].split(';').map(t=>make(t,g,'egg')),legends=LEGENDS[g].map(t=>make(t,g,'legend')),myth=make(d.myth,g,'myth');
    let champ;if(CHAMPIONS[g]){const [name,type,shape,...rest]=CHAMPIONS[g].split(' ');champ=name.toLowerCase();KINFO[champ]=[name,type,rest.join(' ')];BEASTS[champ]={name,type,boss:rest.join(' '),shape,grade:g,kind:'champion',art:()=>mon(name,type,shape,2,true)+motes(type,true)}}
    else{champ=g===1?'solaris':'aurorion';Object.assign(BEASTS[champ],{grade:g,kind:'champion'})}
    REGION[g]={starters,wild,eggs,legends,myth,champ};
    /* eight gyms, then the champion: [its ace, , , arena, the ace's form] */
    LADDERS[g]=[...Array(GYM_N)].map((_,n)=>[wild[(n*5+g)%wild.length],0,0,['meadow','woods','lake','cave'][(g+n)%4],n<2?0:n<5?1:2]);
    LADDERS[g].push([champ,0,0,g%2?'sun':'sky',0]);
  });
})();
