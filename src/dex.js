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
/* body, light, dark, accent, deep */
const PALS={fire:['#ff6b35 #ffd166 #b02a10 #ffd23f #5b2030','#e03150 #ffc9c9 #8c1030 #ffb020 #4a1028','#ff922b #fff3bf #c2540a #e8590c #5c2e0e','#56485c #ffa94d #2c2233 #ff6b1a #241a2c','#ff8787 #fff0f0 #c2405a #ffd43b #6b2040','#a83279 #ffc078 #651a4d #ff922b #3b0d2e'],
  water:['#3b9cf2 #bfe6ff #1b4f9c #63e6e2 #14306b','#15aabf #c5f6fa #0b6e7e #ffe066 #0a3d46','#4c63d2 #dbe4ff #2b3a8c #74c0fc #1a2260','#63d8b8 #e6fcf5 #1f8f72 #4dabf7 #0b4a3c','#748ffc #f1f3ff #4049b0 #ff8787 #232a70','#2f4b7c #99e9f2 #182a4a #22d3ee #101c33'],
  leaf:['#4cbf5a #d8f5a2 #1f7a35 #ffd166 #5a3b1e','#94d82d #f4fce3 #5c940d #ff8787 #3b5a0a','#8d7b4a #e9d8a6 #5c4d27 #69db7c #3a2f14','#20a580 #c3fae8 #0b6650 #ffa8c5 #07402f','#a9b824 #f1f7b5 #6b7a0c #ff8fab #3d4706','#2f7d4f #b2f2bb #174a2c #ff5d5d #0f2f1c'],
  spark:['#ffcb2b #fff3bf #c77800 #3a3560 #3a3560','#4a4468 #ffe066 #28243f #ffd43b #1c1930','#3bc9db #e3fafc #1098ad #ffd43b #0b4f5c','#ff9f1c #ffe8a3 #b85c00 #5ce1e6 #4a2a00','#9775fa #e5dbff #5f3dc4 #ffe45c #2b1d6e','#f1f3f5 #ffffff #9aa0ac #fcc419 #495057'],
  star:['#a979f0 #f1e3ff #5f3dc4 #ffe066 #2b1d5c','#3b3f8f #c5c8ff #20235c #ffd43b #12143a','#f06fc0 #ffe0f2 #a8327c #fff07a #5c1442','#cdbcfb #ffffff #7c66c9 #ffc53d #3b2a80','#5c7cfa #d0f0ff #3143a8 #66f2e0 #18205c','#f2b33d #fff4cf #a86a0c #c084fc #4a2a70'],
  plain:['#aeb4bf #f1f3f5 #636a78 #ff6b6b #343a46','#c99a6b #f6e3cc #8a5f38 #4dabf7 #4a2f18','#8a6a58 #e8d3c4 #55392b #ffd43b #2f1d14','#e9dcc0 #fffaf0 #a8936a #e8590c #5c4c2e','#7d93a8 #e3edf7 #485b70 #ffc078 #26333f','#d98c8c #ffe3e3 #9c4a4a #495057 #54252a']};
const NTH={},SHAPES={},nthOf=(name,shape)=>{if(!(name in NTH))NTH[name]=(SHAPES[shape]=(SHAPES[shape]??-1)+1);return NTH[name]};
/* a few whose names ask for a certain head: [what is on top, face] */
const LOOK={Emberpup:[1,1],Sproutle:[0,0]};
/* every shape has its own way of standing about, and each species keeps its own beat. Feet stay put at 0,0 */
function kmonIdle(shape,s,v,art){
  if(calm.matches)return art;
  const t=(k)=>(k*[1,1.18,.86,1.33,.93][v%5]*(1+s*.18)).toFixed(2)+'s',m=(type,values,dur,begin=0)=>`<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${dur}" begin="-${begin}s" repeatCount="indefinite" additive="sum"/>`,g=(inner,anim)=>`<g>${inner}${anim}</g>`,b=(v*.37)%2;
  return {
    /* dragons heave slow breaths and rock back */
    orb:()=>g(g(art,m('scale','1 1;1.02 .97;1 1',t(2.4),b)),m('rotate','0;-2.5;0;0;0',t(4.8),b)),
    /* boxers bounce on their toes, side to side */
    biped:()=>g(g(art,m('translate','0 0;-7 -7;0 0;7 -7;0 0',t(1.3),b)),m('rotate','0;-2;0;2;0',t(1.3),b)),
    /* pups and hounds crouch, then give a hop */
    beast:()=>g(g(art,m('translate','0 0;0 0;0 -18;0 0;0 0',t(2.6),b)),m('scale','1 1;1.04 .94;.97 1.05;1.03 .96;1 1',t(2.6),b)),
    /* serpents weave */
    serpent:()=>g(g(art,m('skewX','-5;5;-5',t(2.8),b)),m('translate','-5 0;5 0;-5 0',t(2.8),b)),
    /* birds flap up and settle */
    bird:()=>g(g(art,m('translate','0 0;0 -14;0 -3;0 -16;0 0',t(1.8),b)),m('scale','1 1;.96 1.03;1.03 .98;.96 1.03;1 1',t(1.8),b)),
    /* shelled ones pull in and peek out */
    shell:()=>g(art,m('scale','1 1;1 1;1.05 .9;1 1;1 1',t(3.8),b)),
    /* fish swim where they are */
    fish:()=>g(g(art,m('rotate','-5;5;-5',t(2),b)),m('translate','0 -4;8 -14;0 -4;-8 -14;0 -4',t(4),b)),
    /* bugs twitch and skitter */
    bug:()=>g(art,m('translate','0 0;0 0;-8 0;8 0;-4 0;0 0;0 0;0 -5;0 0',t(2.2),b)),
    /* golems shift their weight and stamp */
    golem:()=>g(g(art,m('rotate','0;0;-3;0;3;0;0',t(4),b)),m('scale','1 1;1 1;1.03 .95;1 1;1 1',t(2),b)),
    /* wisps drift in a slow ring and shimmer */
    wisp:()=>g(g(art,m('translate','0 -6;9 -12;0 -20;-9 -12;0 -6',t(3.4),b)),m('scale','1 1;1.04 .97;.97 1.04;1 1',t(2.6),b))}[shape]();
}
/* the finish: every flat colour becomes a soft light-to-shade gradient, and the black line becomes a finer one tinted to the coat */
const inked=new Set();
function gradient(c){const id='kg'+c.slice(1);if(!inked.has(id)){inked.add(id);let defs=document.getElementById('kgdefs');
    if(!defs){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.id='kgdefs';s.setAttribute('aria-hidden','true');s.style.cssText='position:absolute;width:0;height:0;overflow:hidden';document.body.append(s);defs=s}
    defs.insertAdjacentHTML('beforeend',`<linearGradient id="${id}" x1=".25" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="${kmix(c,'#ffffff',.42)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${kmix(c,'#1d0b45',.3)}"/></linearGradient>`)}
  return `url(#${id})`}
const finish=(art,line)=>art.replace(/fill="(#[0-9a-f]{6})"(?![^>]*opacity)/gi,(m,c)=>c===OUT||c==='#ffffff'?m:`fill="${gradient(c)}"`)
  .replace(new RegExp(`stroke="${OUT}" stroke-width="([\\d.]+)"`,'g'),(m,w)=>`stroke="${line}" stroke-width="${+(w*.8).toFixed(1)}"`);
/* a hand-drawn one: its gradients go on the page once, then the body is placed with its feet at 0,0 */
const handed=new Set();
function handArt(a,s,shape,name){
  if(!handed.has(a.key)){handed.add(a.key);gradient('#888888');document.getElementById('kgdefs').insertAdjacentHTML('beforeend',a.defs)}
  return kmonIdle(shape,s,nthOf(name,shape),`<g transform="scale(${[.6,.8,.86][s]}) translate(-212 -385)"><ellipse cx="212" cy="388" rx="128" ry="17" fill="#1d0b45" opacity=".18"/>${a.body}</g>`)}
function mon(name,type,shape,stage,boss){
  if(!boss&&HAND[name]&&HAND[name][stage||0])return handArt(HAND[name][stage||0],stage||0,shape,name);
  const h=[...name.slice(0,3)].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7),R=(n,m)=>Math.floor(h/[1,7,11,13,17,19,23][n])%m;
  const v=nthOf(name,shape),si=Object.keys(SHAPE_OF).map(k=>SHAPE_OF[k]).indexOf(shape),s=boss?2:stage,pal=PALS[type][(v+si)%6].split(' '),
    /* a final form changes colour as well as shape: a richer coat, with the old trim as its markings */
    [base,light,dark,gold,deep]=s===2&&!boss&&stage===2?[kmix(pal[0],pal[2],.55),pal[3],kmix(pal[2],'#140a28',.45),pal[1],pal[4]]:pal;
  const F=(d,c=base,w=4)=>pl(d,c,w),C=(d,c=base)=>cel(d,c),sway=(g,deg,t)=>`<g>${g}${move_('rotate',`-${deg};${deg};-${deg}`,t)}</g>`,at=(x,y,k,g,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${g}</g>`;
  /* the element each type carries: flame, fin, leaf, bolt, star or crystal, pointing up from 0,0 */
  const elem={fire:F('M0 4Q-30-6-18-38Q-12-24-6-28Q-14-52 8-72Q4-48 18-38Q24-44 24-54Q40-18 16 0Q8 8 0 4Z',base)+F('M2-2Q-12-10-4-28Q2-18 8-24Q6-36 14-42Q14-28 20-22Q22-4 2-2Z',gold,0),
    water:F('M-6 6Q-34-30-4-66Q4-40 26-30Q36-12 14 2Q4 10-6 6Z',gold)+stroke_('M-4-4Q-12-26-2-50',light,4,.9),
    leaf:F('M0 6Q-38-24-10-70Q30-44 0 6Z',base)+F('M4 4Q18-34 44-34Q42 0 4 4Z',light)+stroke_('M-2-4Q-12-30-9-58',dark,3),
    spark:F('M-8 6L-20-34L-4-30L-10-70L28-22L10-24L18 4Z',gold==='#3a3560'?'#ffe45c':gold),
    star:F('M0-68L10-40L40-36L16-18L24 10L0-6L-24 10L-16-18L-40-36L-10-40Z',gold),
    plain:F('M-18 6L-26-34L-6-64L10-40L26-48L22 2Z',light)+F('M-6-64L10-40L0 4L-18 6Z',base,3)}[type];
  /* a fierce eye for grown forms, a huge soft one for babies */
  const fierce=(x,y,k=1)=>blink(at(x,y,k,F('M-16-4Q-4-14 18-10Q10 8-6 8Q-14 4-16-4Z','#fff',3)+F(E_(3,-3,6,8),boss?'#e8132b':type==='water'?'#0b6bcb':'#d9480f',0)+F(E_(4,-3,2.5,7),OUT,0)+flat_(E_(6,-7,2.5),'#fff')+stroke_('M-24-14L22-15',OUT,7)),y,4,[[x,y,15*k]]);
  const cute=(x,y,r_)=>F(E_(x,y,r_,r_*1.18),OUT,0)+F(E_(x,y+r_*.28,r_*.74,r_*.7),deep,0)+flat_(E_(x+r_*.3,y-r_*.45,r_*.4),'#fff')+flat_(E_(x-r_*.34,y+r_*.4,r_*.18),'#fff');
  /* what grows on top of a head, and the shape of its face: both change from one species to the next */
  const tops=[
    F('M-6 6Q-30-22-66-28Q-34-44 4-14Z',light)+F('M14 0Q4-32-26-50Q14-54 30-6Z',light),
    F('M-24 4L-46-56L-2-20Z',base)+F('M-26-8L-38-42L-12-18Z',light,0)+F('M0-10L20-62L30-4Z',base)+F('M8-14L19-44L23-10Z',light,0),
    sway(F('M-18-4Q-86-22-92-74Q-50-70-6-24Z',base)+F('M-26-14Q-70-28-78-60Q-50-54-18-24Z',light,0),4,'2.1s')+sway(F('M8-14Q-14-82 22-98Q50-66 26-10Z',base)+F('M14-20Q4-68 22-82Q36-62 22-16Z',light,0),4,'2.4s'),
    stroke_('M-8-8Q-34-40-30-72M-24-36L-52-44M-30-58L-12-72M14-10Q28-44 16-74M24-42L48-54M20-60L2-70',OUT,13)+stroke_('M-8-8Q-34-40-30-72M-24-36L-52-44M-30-58L-12-72M14-10Q28-44 16-74M24-42L48-54M20-60L2-70',light,6),
    F('M2-14L40-70L28-4Z',gold)+stroke_('M12-24l14-6M20-38l12-6M28-52l8-4',OUT,3)+F('M-28 2Q-52-20-40-40L-18-12Z',base),
    F('M-30 8Q-78-2-70-48L-44-30L-46-66L-20-36L-6-72L6-30L30-56L26-6Z',gold)+F('M-28-6L-52-30L-30-24L-22-46L-8-20L6-46L10-12Z',base,3)];
  const horns=(x,y,k,i=LOOK[name]?.[0]??v+si)=>`<g transform="translate(${x} ${y}) scale(${k})">${tops[i%6]}</g>`;
  /* a grown head in three-quarter profile, facing right */
  const head=(x,y,k,jaw=34,o={})=>{const m=LOOK[name]?.[1]??(v*2+si)%5,eye=fierce(8,-8,1),ruff=s>1?F('M-34 2L-58 8L-36 16L-50 30L-22 24Z',o.ruff||dark):'';
    const skull=C('M-34-8Q-32-38 4-36Q26-34 34-18Q44-2 30 14Q10 34-16 26Q-36 16-34-8Z',base);
    const face=[
      /* lizard: long flat jaw */ C(`M-4-28Q20-30 34-18L${34+jaw} -6Q${40+jaw} 4 ${30+jaw} 10L20 14Z`,base)+F(`M4 16L${30+jaw} 10Q${22+jaw} 28 24 30Q8 32 4 16Z`,light,3.5)+(s>0?F(`M${jaw+6} 11l4 10l7-11ZM${jaw+22} 10l3 9l6-10Z`,'#fff',2.5):'')+F(E_(29+jaw,-3,3,4),OUT,0),
      /* wolf: high brow, pointed nose */ F(`M12-18Q${28+jaw} -18 ${50+jaw} -6L${34+jaw} 8Q34 22 8 16Z`,light)+F(E_(50+jaw,-7,9,7),OUT,0)+stroke_(`M${40+jaw} 8Q34 16 20 12`,OUT,3.5)+(s>0?F(`M${jaw+20} 9l3 10l7-12Z`,'#fff',2.5):''),
      /* cat: short round muzzle and whiskers */ F(E_(24,8,22,15),light)+F(E_(44,4,12,11),light,0)+F('M36-2l14-1l-7 9Z',OUT,0)+stroke_('M42 6q-2 10-14 8M42 6q4 10 14 6',OUT,3)+stroke_('M48 6L84-2M50 12L84 16M10 8L-16 2',OUT,2.5),
      /* beak */ F('M20-22Q66-26 72 16Q58 6 48 8Q34-2 18 2Z',gold)+F('M18 6Q36 8 48 10Q44 26 22 22Z',dark)+stroke_('M30-12l8 2',OUT,3),
      /* tusks and a nose horn */ C('M16-18Q52-20 60-2Q62 20 36 22Q18 22 10 12Z',light)+F('M44-18L60-52L62-14Z','#fff7d6')+F(E_(50,0,3,5),OUT,0)+F(E_(38,-1,3,5),OUT,0)+F('M32 18Q34 40 52 34Q42 30 44 16Z','#fff7d6',2.5)][m];
    return at(x,y,k,horns(-8,-24,s>1?1:.7)+skull+face+ruff+eye)};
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
    /* ---- first forms: a different little body for every shape, then its own ears, eyes, markings and tail ---- */
    const eyes=(x,y,gap,r_)=>{const a=x-gap,b=x+gap,m=(v+si*2)%4,one=(ex)=>[cute(ex,y,r_),
        F(E_(ex,y,r_*.62,r_*.7),OUT,0)+flat_(E_(ex+r_*.18,y-r_*.25,r_*.22),'#fff'),
        F(E_(ex,y,r_*1.15),'#fff',3.5)+F(E_(ex+r_*.15,y+r_*.1,r_*.62),OUT,0)+flat_(E_(ex+r_*.38,y-r_*.15,r_*.24),'#fff'),
        F(E_(ex,y,r_*1.05,r_*1.1),gold,3.5)+F(E_(ex+r_*.1,y,r_*.34,r_*.86),OUT,0)+flat_(E_(ex+r_*.35,y-r_*.35,r_*.2),'#fff')][m];
      return blink(one(a)+one(b),y,3+R(2,4),[[a,y,r_*1.2],[b,y,r_*1.2]])};
    const cheeks=(x,y,gap)=>flat_(E_(x-gap,y,8,5),'#ff8787')+flat_(E_(x+gap,y,8,5),'#ff8787');
    const smile=(x,y)=>mouth(stroke_([`M${x-9} ${y}q9 9 18 0`,`M${x-12} ${y}q6 9 12 0q6 9 12 0`,`M${x-7} ${y}h14`,`M${x-9} ${y}q9 12 18 0Z`][(v+si)%4],OUT,3.5),x,y+4,8);
    /* something on top of the head, sitting at x,y */
    const hat=(x,y)=>at(x,y,1,[
      F('M-38 14Q-52-40-10-10Z',base)+F('M-34 4Q-40-24-18-8Z',light,0)+F('M12-10Q52-40 40 14Z',base)+F('M20-8Q40-24 36 4Z',light,0),
      sway(F('M-24 6Q-70-70-34-78Q-6-60-6 0Z',base)+F('M-24-6Q-50-58-32-64Q-16-48-14-4Z',light,0),5,'2s')+sway(F('M10 0Q18-70 50-72Q68-52 28 8Z',base),5,'2.3s'),
      stroke_('M-14 4Q-26-36-46-36M14 4Q24-40 48-36',OUT,4.5)+F(E_(-48,-37,9),gold,3)+F(E_(50,-37,9),gold,3),
      at(2,2,.62,elem),
      F('M-12 6L2-40L16 6Z',gold)+stroke_('M-5-8l13-3M-1-22l8-2',OUT,2.5),
      F('M-34 8L-30-18L-16-6L0-28L14-8L30-20L34 8Q0-6-34 8Z',light),
      F('M-30 6Q-58-6-48-34Q-34-12-16-6ZM30 6Q58-6 48-34Q34-12 16-6Z',gold),
      stroke_('M0 2Q-6-34 18-32',OUT,5)+F(E_(24,-28,10),gold,3)][(v+si*3)%8]);
    /* markings on a body centred at x,y */
    const marks=(x,y,k=1)=>at(x,y,k,['',
      [[-22,-6,7],[-12,14,5],[24,-2,6]].map(([a,b,r_])=>F(E_(a,b,r_),dark,0)).join(''),
      stroke_('M-30-10q12 2 14 12M-32 8q10 0 12 10M30-10q-12 2-14 12M32 8q-10 0-12 10',dark,6),
      F('M-6-18L-1-7L11-6L2 2L5 14L-6 7L-17 14L-14 2L-23-6L-11-7Z',gold,2.5),
      F(E_(0,8,20,15),light,0),
      stroke_('M-24 0l8-8l8 8l8-8l8 8l8-8l8 8',gold,5)][(v+si*5)%6]);
    const tail=(x,y)=>sway(at(x,y,1,[tube('M20 8Q-20 14-22-24',11,base)+at(-22,-26,.55,elem,-16),tube('M20 6Q-18 10-30-6Q-34-30-14-28',10,base),C(E_(-10,-2,22,18),light),F('M16 4L-30-30L-20 2L-34 16Z',gold),''][(v+si)%5]),9,'2.1s');
    const foot=(x,y=-6,c=dark)=>F(E_(x,y,15,9),c);
    art={
      /* a little dinosaur: big snout, round belly, thick tail */
      drake:()=>tail(-34,-28)+foot(-20)+foot(24)+C(E_(-4,-38,36,34),base)+F(E_(8,-30,19,22),light,0)+marks(-20,-38,.6)+F(E_(30,-36,9,7),base)+hat(-8,-116)+C('M-46-92Q-46-132 0-132Q36-132 40-108Q76-106 74-86Q70-66 36-68Q-40-56-46-92Z',base)+eyes(2,-102,19,11)+F(E_(62,-90,3,3),OUT,0)+smile(44,-80)+cheeks(10,-82,36),
      /* stands up tall with fists too big for it */
      brawler:()=>sway(tail(-28,-24),4,'2.6s')+foot(-16)+foot(20)+hat(2,-132)+C('M-36-20Q-48-132 2-138Q52-132 40-20Q2-4-36-20Z',base)+marks(2,-46,.8)+eyes(4,-96,18,11)+smile(6,-74)+cheeks(4,-78,30)+F(E_(-44,-44,20,18),gold)+F(E_(52,-44,20,18),gold)+stroke_('M-52-40v10M-42-38v10M46-38v10M56-40v10',OUT,3),
      /* a puppy on all fours, head turned to us */
      hound:()=>tail(-52,-48)+F(E_(-38,-12,10,16),dark)+F(E_(14,-12,10,16),dark)+C(E_(-16,-38,48,28),base)+marks(-24,-40,.8)+F(E_(-24,-10,10,16),base)+F(E_(28,-10,10,16),base)+hat(22,-114)+C(E_(22,-78,42,38),base)+F(E_(28,-62,24,17),light,0)+eyes(24,-84,17,10)+F(E_(28,-68,6,4),OUT,0)+smile(28,-60)+cheeks(24,-66,32),
      /* a coil with a head on top */
      wyrm:()=>tube('M46-14Q84-18 76-46',13,base)+at(76,-48,.5,elem,20)+C(E_(0,-18,56,20),base)+C(E_(-4,-40,40,17),base)+stroke_('M-44-16q44 16 90 0M-32-40q28 10 56 0',light,5)+hat(4,-128)+C('M-34-84Q-36-130 6-130Q46-128 44-86Q40-56 6-54Q-30-56-34-84Z',base)+marks(6,-116,.55)+eyes(6,-96,17,10)+smile(8,-74)+cheeks(6,-78,28)+stroke_('M8-58q0 12-8 16M8-58q0 12 8 16','#e8132b',3),
      /* a round chick */
      raptor:()=>plume(-30,-56,.28,-1)+plume(34,-56,.28,1)+stroke_('M-14-14v12M20-14v12M-24-2h18M10-2h18',OUT,9)+stroke_('M-14-14v12M20-14v12M-24-2h18M10-2h18','#ffa94d',4)+hat(2,-122)+C(E_(2,-68,52,56),base)+F(E_(6,-42,30,24),light,0)+marks(6,-38,.6)+eyes(4,-86,20,11)+F('M-6-70L8-80L22-70L8-54Z','#ffa94d',3.5)+cheeks(6,-64,34),
      /* a small head peeking out from a big shell */
      fortress:()=>foot(-44)+foot(8)+C('M-72-16Q-70-104-8-106Q52-104 56-16Z',dark)+[[-42,-56],[-10,-80],[20,-54],[-14,-42]].map(([x,y])=>(v%2?F(E_(x,y,11),gold,3):F(`M${x} ${y-13}l12 7v13l-12 7l-12-7v-13Z`,gold,3))).join('')+F('M-78-20H60Q56-2 40-2H-60Q-76-4-78-20Z',light)+hat(48,-92)+C(E_(48,-56,35,34),base)+eyes(50,-62,14,9)+smile(52,-42)+cheeks(50,-46,25),
      /* a little fish that floats */
      shark:()=>`<g>${sway(F('M-42-70L-92-108Q-74-70-90-30L-40-58Z',gold),10,'1.4s')+F('M-22-104Q-4-146 22-108Z',dark)+C('M-52-66Q-40-118 14-114Q66-108 70-66Q56-22 8-24Q-38-28-52-66Z',base)+F('M-30-42Q10-26 56-44Q36-24 8-24Q-18-28-30-42Z',light,0)+marks(-20,-70,.7)+eyes(24,-78,18,11)+smile(30,-54)+cheeks(24,-60,32)+F('M-4-48Q-22-18 8-28Q16-40 12-48Z',dark)}${move_('translate','0 -6;0 -22;0 -6','2.2s')}</g>`,
      /* a beetle: round back, small head, thin legs */
      mantis:()=>stroke_('M-34-30l-22 26M-10-22l-6 22M16-24l14 24M44-44l26 20',OUT,8)+C(E_(-20,-52,48,40),dark)+stroke_('M-20-90v76',OUT,3.5)+[[-44,-60],[-36,-34],[-2,-64],[2,-36]].map(([x,y])=>F(E_(x,y,7),gold,0)).join('')+hat(34,-108)+C(E_(34,-72,38,36),base)+eyes(36,-78,15,10)+smile(38,-58)+cheeks(36,-62,26),
      /* two stones stacked, with pebbles for hands */
      titan:()=>foot(-24,-6,base)+foot(28,-6,base)+C('M-44-12L-52-56L-30-66H34L52-54L44-12Z',dark)+marks(0,-38,.9)+sway(F('M-78-58L-60-68L-48-54L-58-38L-74-42Z',base),12,'2s')+sway(F('M76-58L60-68L48-54L58-38L74-42Z',base),12,'2.4s')+hat(0,-134)+C('M-40-64L-46-118L-24-136H28L48-116L40-64Z',base)+eyes(2,-102,19,10)+smile(4,-80)+cheeks(2,-84,31),
      /* a floating wisp */
      wraith:()=>`<g>${C('M-48-84Q-46-138 4-140Q52-136 52-84Q54-40 30-28Q44-6 20 0Q18-16 4-18Q-10-2-28-10Q-12-22-22-30Q-48-44-48-84Z',base)+F(E_(6,-52,20,17),light,0)+marks(2,-116,.55)+hat(2,-136)+eyes(4,-92,19,12)+smile(6,-68)+cheeks(4,-72,34)+F(E_(-60,-58,9,11),base)+F(E_(66,-58,9,11),base)}${move_('translate','0 -6;0 -22;0 -6','2.4s')}</g>`}[kind]();
  }else{
    const big=s>1,epic=!!boss;
    if(kind==='drake'){
      art=(epic?bat(-20,-138,1.05,-1)+bat(14,-142,.95,1):big?bat(-18,-128,.6,-1)+bat(12,-130,.54,1):type==='fire'||type==='star'?bat(-18,-108,.5,-1)+bat(12,-110,.45,1):'')+
        sway(tube(big?'M-30-52Q-108-6-132-62Q-148-112-108-138':'M-24-42Q-84-8-100-52Q-106-80-84-92',big?30:21,base)+at(big?-108:-84,big?-140:-94,big?1.05:.7,elem,-28),3,'2.6s')+
        leg(-24,-58,-44,big?30:23,dark)+C(big?'M-42-58Q-54-134 2-156Q48-150 46-96Q46-44 6-36Q-30-34-42-58Z':'M-34-44Q-42-104 2-118Q38-112 36-70Q34-32 2-28Q-26-28-34-44Z',base)+
        F(big?'M6-148Q40-134 36-90Q34-52 8-44Q-8-90 6-148Z':'M6-110Q30-98 28-68Q26-40 6-36Q-6-70 6-110Z',light,3.5)+stroke_(big?'M2-122L36-120M0-96L36-96M2-70L30-72':'M2-84L27-84M2-64L25-64',dark,3,.55)+
        leg(14,-52,30,big?32:24)+tube(big?'M26-116Q64-110 78-80':'M20-88Q46-82 56-62',big?19:14,base)+claw(big?82:58,big?-74:-58,3,big?1.2:.85)+
        tube(big?'M8-142Q10-178 34-190':'M6-106Q8-124 20-132',big?32:26,base)+head(big?38:22,big?-200:-140,big?1:.9,big?38:24);
    }else if(kind==='brawler'){
      const fist=(x,y,k)=>at(x,y,k,C(E_(0,0,26,23),dark)+stroke_('M-8-8v16M4-10v20M16-8v16',base,4)+at(0,-20,.5,elem));
      art=(epic?sway(at(-34,-150,2,elem,-42),3,'1.6s')+sway(at(30,-156,1.5,elem,34),3,'1.9s'):'')+sway(tube(big?'M-30-60Q-96-34-100-90':'M-24-44Q-72-24-76-66',big?18:13,base)+at(big?-100:-76,big?-92:-68,big?.8:.55,elem,-18),5,'2.3s')+
        leg(-20,-60,-46,big?32:22,dark)+leg(20,-60,36,big?34:23)+F(big?'M-34-66L34-66L44-40L10-52L-6-32L-16-52L-44-40Z':'M-24-46L24-46L30-30L-30-30Z',deep)+
        C(big?'M-34-62Q-80-150-30-162Q4-176 48-160Q90-146 40-62Z':'M-28-46Q-48-104-10-112Q34-118 44-96Q44-60 28-44Z',base)+F(big?'M-22-144Q6-132 34-144Q36-112 6-108Q-20-112-22-144ZM-10-104h32l-6 34h-20Z':'M-8-98Q12-92 28-98Q28-60 10-54Q-6-62-8-98Z',light,3.5)+
        tube(big?'M-54-144Q-106-118-92-78':'M-32-96Q-64-82-58-56',big?28:17,base)+fist(big?-92:-58,big?-68:-50,big?1.15:.75)+tube(big?'M62-144Q112-132 106-100':'M36-96Q68-90 70-64',big?28:17,base)+fist(big?112:74,big?-92:-58,big?1.3:.8)+
        head(big?8:4,big?-188:-138,big?.86:.86,big?20:14,{ears:!big&&R(3,2)});
    }else if(kind==='hound'){
      const mane=big?sway(F(`M${[...Array(22)].map((_,i)=>{const t=i/22*Math.PI*2+.2,r_=i%2?44:i>7&&i<19?(epic?94:74):(epic?70:58);return (34+Math.cos(t)*r_).toFixed(0)+' '+(-126+Math.sin(t)*r_*.92).toFixed(0)}).join('L')}Z`,type==='plain'?deep:gold)+F(E_(32,-122,48,46),dark,0),2,'2.2s'):F('M20-70L-6-92L14-100L-8-126L24-120L22-150L46-124L70-132L60-100Z',light);
      art=sway(tube(big?'M-58-86Q-132-76-128-150':'M-46-52Q-98-44-98-100',big?20:14,base)+at(big?-128:-98,big?-152:-100,big?1.25:.8,elem,-14),6,'2.2s')+
        leg(-52,big?-84:-52,-64,big?26:19,dark)+leg(14,big?-80:-50,8,big?24:18,dark)+
        C(big?'M-74-98Q-70-134-20-124Q40-140 62-100Q58-60 20-66Q-30-52-58-62Q-80-76-74-98Z':'M-60-62Q-56-92-16-86Q36-96 48-62Q44-32 10-36Q-28-28-48-36Q-62-48-60-62Z',base)+F(big?'M-40-66Q0-86 52-84Q40-62 14-66Q-16-56-40-66Z':'M-32-40Q0-56 40-52Q28-34 8-36Q-14-30-32-40Z',light,0)+
        (big?stroke_('M-58-112l14 26M-36-118l12 26M-12-120l8 24',deep,7):'')+leg(-34,big?-80:-50,-30,big?30:21)+mane+leg(38,big?-84:-52,48,big?30:21)+head(big?44:36,big?-138:-104,big?1:.95,big?30:22,{ears:true,ruff:gold});
    }else if(kind==='wyrm'){
      const spine=big?'M-118-10Q-168-64-96-74Q-18-70-46-32Q-62 4 16-6Q92-20 82-84Q70-128 18-132Q-30-150 4-186Q24-204 40-196':'M-78-8Q-118-48-66-58Q-8-56-36-24Q-40 2 22-8Q70-22 56-66Q40-94 12-98Q0-118 22-128';
      const pts=big?[[-118,-56,-60],[-72,-76,-8],[60,-46,54],[80,-106,36],[22,-136,-14],[-10,-168,-60]]:[[-82,-50,-40],[-42,-54,14],[52,-48,50],[30,-96,-8]];
      art=(epic?bat(-4,-150,.8,-1):'')+pts.map(([x,y,a],i)=>at(x,y,big?.72:.5,elem,a)).join('')+at(big?-120:-80,big?-12:-10,big?.9:.6,elem,-112)+tube(spine,big?36:28,base)+stroke_(spine,light,big?9:7,.55)+
        (big?F('M26-196Q-22-196-30-160Q-6-176 8-168Q-12-150-8-128Q18-160 36-168Z',gold):'')+head(big?52:32,big?-204:-138,big?1.08:.9,big?40:26)+(big?sway(stroke_('M108-204Q146-200 148-164M106-198Q122-168 112-146',gold,5),6,'2s'):'');
    }else if(kind==='raptor'){
      art=(epic?plume(-12,-132,1.02,-1)+plume(12,-136,1.02,1):big?plume(-14,-112,.6,-1)+plume(14,-114,.6,1):plume(-14,-78,.55,-1)+plume(14,-80,.55,1))+
        sway((epic?[[-118,-16],[-70,8],[-134,-56]]:big?[[-64,-10]]:[[-58,-12]]).map(([x,y],i)=>tube(`M-6-62Q${x*.6} ${y-30} ${x} ${y-10}`,big?10:7,i?dark:base)+at(x,y-10,big?.7:.45,elem,-118)).join(''),4,'2.4s')+
        leg(-10,-54,-24,11,gold==='#3a3560'?deep:gold)+leg(16,-54,22,11,gold==='#3a3560'?deep:gold)+C(big?'M-36-74Q-40-150 14-160Q54-150 42-92Q32-48 4-46Q-28-48-36-74Z':'M-32-52Q-38-100 6-108Q42-102 36-62Q28-32 4-32Q-22-34-32-52Z',base)+
        F(big?'M14-146Q44-134 36-94Q26-60 8-58Q-6-100 14-146Z':'M8-94Q32-88 30-62Q22-42 8-40Q-4-66 8-94Z',light,3)+(big?tube('M10-150Q4-178 26-188',26,base):'')+
        at(big?30:14,big?-196:-124,big?1.05:.95,(epic?[[-6,-20,-70,.9],[-14,-4,-96,.8],[4,-28,-44,1]]:[[0,-24,-40,.6]]).map(([x,y,a,k])=>at(x,y,k,elem,a)).join('')+C(E_(0,0,32,30),base)+F('M20-12Q60-14 74 10Q62 6 56 8Q62 18 54 24Q46 10 18 14Z',gold==='#3a3560'?'#ffd23f':gold)+stroke_('M22 4Q44 4 56 8',OUT,3)+F('M-26-6Q0-30 30-14L14 4Q-6-10-26-6Z',dark,3)+fierce(8,-4,.95));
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
      art=(epic?[[-1,-54],[1,-40]].map(([d,a])=>sway(F(`M-6-112Q${-60} ${d<0?-240:-200} ${d<0?-150:-132} ${d<0?-214:-128}Q-108 -112 -6 -96Z`,d<0?light:'#fff',4)+stroke_(`M-10-108L${d<0?-132:-114} ${d<0?-196:-128}`,dark,3,.5),7,'.7s')).join(''):sway(F('M-10-84Q-80-150-96-112Q-80-70-12-70Z',light),7,'.8s'))+
        thin('M-44-50L-78-34L-84-6')+thin('M-16-46L-30-24L-32-6')+thin('M2-48L30-32L38-6')+C(big?'M-30-80Q-90-104-126-52Q-90-18-26-48Z':'M-20-60Q-66-82-94-40Q-64-14-16-36Z',dark)+stroke_(big?'M-60-82q-8 20 0 42M-90-72q-6 16 0 32':'M-46-62q-6 14 0 30M-68-56q-4 10 0 22',gold,6)+
        C(big?'M-34-62Q-30-140 14-146Q40-130 22-86Q8-52-14-48Z':'M-26-46Q-24-98 10-104Q32-94 20-66Q8-40-10-36Z',base)+(big?scythe(14,-128,1,-1):'')+scythe(big?18:14,big?-112:-78,big?1.1:.75,1)+
        at(big?20:12,big?-178:-124,big?1:.95,sway(stroke_('M-10-24Q-24-70-62-66M8-26Q16-74 58-78',OUT,5),4,'1.8s')+at(-62,-62,.34,elem)+at(58,-74,.34,elem)+C('M-34-14Q0-44 36-18Q34 14 8 30Q-24 18-34-14Z',base)+F('M-2-30L6-52L14-28Z',gold)+fierce(-12,-4,.8)+fierce(20,-4,.9)+stroke_('M2 16l-6 12M10 16l8 12',OUT,4));
    }else if(kind==='titan'){
      const rock=(d)=>`<g transform="scale(${d} 1)">${tube(big?'M62-146Q112-134 108-78':'M42-98Q76-90 74-52',big?36:24,base)}${C(big?'M80-92L134-96L152-30L128-6H92L74-36Z':'M56-62L90-66L102-22L86-6H62L50-28Z',dark)}${stroke_(big?'M94-10v-22M114-8v-24M132-12v-20':'M66-8v-16M80-8v-16',base,4)}${C(big?'M48-168L104-188L130-142L92-116L52-126Z':'M34-108L68-122L84-92L60-76L36-84Z',dark)}${big?at(98,-180,.85,elem,26):''}</g>`;
      art=(epic?sway(at(-34,-176,1.3,elem,-22),2,'2s')+sway(at(36,-178,1.15,elem,24),2,'2.3s'):'')+[-1,1].map(d=>`<g transform="scale(${d} 1)">${F(big?'M14-62L56-64L66-6H12Z':'M8-42L36-42L42-6H8Z',dark)}</g>`).join('')+
        C(big?'M-46-56L-74-150L-34-184H36L76-150L46-56Z':'M-30-38L-48-100L-22-120H26L50-100L32-38Z',base)+F(big?'M-22-138L2-160L26-138L16-96L-12-96Z':'M-14-92L2-108L18-92L12-64L-8-64Z',gold,3.5)+F(E_(2,big?-124:-84,big?12:8),'#fff',0)+stroke_(big?'M-48-140L-22-112L-32-78M52-142L30-108L40-74':'M-30-92L-16-74M34-94L20-72',dark,4)+
        rock(-1)+rock(1)+at(4,big?-196:-130,big?1:.9,C('M-32-16L-18-36H20L34-16L26 16H-22Z',base)+F('M-28-18L-52-52L-16-32ZM30-18L56-52L18-32Z',light)+F('M-24-10L26-10L20 6H-18Z',deep,3)+blink(flat_(E_(-8,-2,6,4),boss?'#ff4d4d':'#ffe45c')+flat_(E_(12,-2,6,4),boss?'#ff4d4d':'#ffe45c'),-2,5,[[-8,-2,8],[12,-2,8]],'#ffe45c'));
    }else{
      const hand=(x,y,k,d)=>`<g transform="translate(${x} ${y}) scale(${d*k} ${k})">${sway(F('M-18-10Q4-30 24-14L48-22L32-2L52 6L30 10L42 28L14 16Q-10 22-18-10Z',base)+at(0,-16,.42,elem),6,'2s')}</g>`;
      art=`<g>
        ${C(big?'M-52-150Q-66-96-110-44Q-72-58-70-38Q-62-52-44-48Q-56-20-32-2Q-26-34-4-36Q-10-12 14 4Q18-30 36-40Q40-18 66-16Q52-40 58-58Q78-52 96-58Q60-90 52-150Z':'M-36-110Q-44-70-76-34Q-50-42-46-24Q-34-40-20-34Q-28-14-8 0Q-2-26 16-30Q18-12 38-8Q32-30 40-42Q56-38 68-42Q44-68 38-110Z',deep)}
        ${F(big?'M-26-146Q-36-90-54-62Q-30-68-22-52Q-10-70 4-58Q12-74 34-62Q22-94 26-146Z':'M-16-102Q-24-66-36-48Q-20-52-14-40Q-4-52 6-44Q12-54 26-46Q16-68 18-102Z',dark,0)}
        ${big?C('M-64-172L-22-156L-40-124ZM64-172L22-156L40-124Z',base):''}${hand(big?-100:-66,big?-112:-78,big?1.15:.8,-1)}${hand(big?104:70,big?-112:-78,big?1.15:.8,1)}
        ${at(2,big?-176:-126,big?1.05:.95,horns(-18,-22,big?1.05:.7)+`<g transform="scale(-1 1)">${horns(-18,-22,big?1.05:.7)}</g>`+C('M-40-10Q-36-46 0-48Q38-46 42-10Q34 26 0 36Q-34 24-40-10Z',base)+F('M-28-6Q0-22 30-6Q24 20 0 26Q-22 18-28-6Z',deep,3)+fierce(-12,0,.7)+fierce(16,0,.75))}
        ${F(E_(0,big?-102:-70,big?15:10),gold)}${move_('translate','0 -6;0 -18;0 -6','2.8s')}</g>`;
    }
  }
  if(s>0&&!boss){const [mx,my]={drake:[s>1?-14:-10,s>1?-84:-66],brawler:[0,s>1?-92:-68],hound:[s>1?-30:-26,s>1?-92:-62],wyrm:[s>1?30:24,s>1?-78:-52],raptor:[s>1?-12:-8,s>1?-100:-70],fortress:[s>1?-20:-14,s>1?-94:-66],shark:[s>1?-40:-30,s>1?-108:-82],mantis:[s>1?-2:-2,s>1?-100:-70],titan:[0,s>1?-84:-64],wraith:[0,s>1?-88:-62]}[kind],m=(v+si*5)%6;
    const mk=['',[[-18,-6,8],[-8,16,6],[16,-12,6]].map(([a,b,r_])=>F(E_(a,b,r_),dark,0)).join(''),stroke_('M-22-14q14 2 16 14M-24 6q12 0 14 12M-6-24q10 6 10 18',dark,7),F('M-4-18L1-6L13-5L4 3L7 15L-4 8L-15 15L-12 3L-21-5L-9-6Z',gold,2.5),F(E_(0,4,17,19),light,0),stroke_('M-22-4l8-9l8 9l8-9l8 9M-18 14l8-9l8 9l8-9',gold,5)][m];
    art+=at(mx,my,s>1?1.15:.9,mk)}
  if(s>0&&!boss){
    const big2=s>1,at_={drake:[-38,big2?-128:-96],brawler:[-4,big2?-150:-104],hound:[big2?-34:-30,big2?-112:-80],wyrm:[big2?-22:-28,big2?-118:-72],raptor:[-34,big2?-118:-84],titan:[0,big2?-176:-112],mantis:[-44,big2?-92:-66],wraith:[0,big2?-160:-112]}[kind];
    const spike=(x,y,h_,a,c)=>at(x,y,1,F(`M-13 8L0 ${-h_}L13 8Z`,c),a);
    const gear=['',
      spike(-30,6,40,-48,gold)+spike(-6,-6,54,-18,gold)+spike(20,-8,44,12,gold),
      [[-24,2,46,-34],[0,-6,66,-4],[22,4,40,28]].map(([x,y,h_,a])=>at(x,y,1,F(`M-12 6L-14 ${-h_*.6}L0 ${-h_}L14 ${-h_*.6}L12 6Z`,light)+stroke_(`M0 ${-h_+6}V0`,'#fff',3,.8),a)).join(''),
      [[-28,-8,1],[14,-24,.75]].map(([x,y,k])=>at(x,y,k,F('M-8 24L-6-6H8L10 24Z','#fff3d6')+C('M-34-2Q-30-46 0-46Q32-46 36-2Q0 10-34-2Z',gold)+F(E_(-12,-24,7),'#fff',0)+F(E_(14,-16,5),'#fff',0))).join(''),
      [[-70,.9],[-32,1.15],[8,.95]].map(([a,k])=>at(0,4,k,F('M0 0Q-30-34 0-78Q30-34 0 0Z',light)+stroke_('M0-6V-60',dark,3),a)).join(''),
      at(-6,0,.55,F('M0 0Q-30-70-96-78Q-80-52-88-34Q-62-38-56-14Q-32-24 0 10Z','#fff'))+at(14,-4,.45,F('M0 0Q30-70 96-78Q80-52 88-34Q62-38 56-14Q32-24 0 10Z',light)),
      C('M-46 22Q-52-46 0-50Q50-46 46 22Z',deep)+stroke_('M-30-18q30-22 60 0M-38 4q38-24 76 0',gold,6)][(v+si*2)%7];
    const [sx,sy]=[[1,1],[1.16,.86],[.86,1.13]][(v+si)%3];
    art=`<g transform="scale(${sx} ${sy})">${at_&&gear?at(at_[0],at_[1],big2?1.1:.8,gear):''}${art}</g>`;
  }
  if(s===2&&!boss){
    /* and one great new feature the middle form never had */
    const head_={drake:[30,-196],brawler:[6,-186],hound:[38,-138],wyrm:[44,-200],raptor:[26,-192],fortress:[92,-116],shark:[62,-118],mantis:[16,-176],titan:[2,-196],wraith:[0,-176]}[kind],
      rump={drake:[-34,-78],brawler:[-24,-86],hound:[-56,-92],wyrm:[-30,-90],raptor:[-26,-90],fortress:[-70,-92],shark:[-60,-108],mantis:[-58,-66],titan:[-34,-96],wraith:[-20,-96]}[kind],m=(v+si)%5;
    const blade=(a,l,c)=>`<g transform="rotate(${a})">${F(`M-15 0Q-30 ${-l*.6} 0 ${-l}Q24 ${-l*.55} 15 0Z`,c)}${stroke_(`M0-8Q-6 ${-l*.55} 0 ${-l+12}`,deep,3,.7)}</g>`;
    const behind=[
      /* a fan of long tails */ at(rump[0],rump[1],1,[-118,-82,-46].map((a,i)=>`<g transform="rotate(${a})">${tube(`M0 0Q${-22+i*8} -60 6 -112`,17,i===1?light:base)}${at(6,-114,.85,elem)}</g>`).join('')),
      /* great sweeping horns */ at(head_[0]-6,head_[1]-6,1,F('M-4 0Q-112-4-104-96Q-78-38-2-32Z',light)+F('M6-6Q-10-108 84-112Q28-80 30-10Z',light)+stroke_('M-92-62l22 6M-70-30l14 14M40-98l6 18M18-70l18 8',dark,4)),
      /* a tall sail down the back */ at(rump[0]+18,rump[1]-18,1,[[-78,82],[-48,112],[-18,128],[12,96]].map(([a,l],i)=>blade(a,l,i%2?light:gold)).join('')),
      /* a huge ruff round the neck */ at(head_[0]-12,head_[1]+8,1,F(`M${[...Array(20)].map((_,i)=>{const q=i/20*Math.PI*2,r_=i%2?40:88;return (Math.cos(q)*r_).toFixed(0)+' '+(Math.sin(q)*r_).toFixed(0)}).join('L')}Z`,light)+F(E_(0,0,42),deep,0)),
      /* banner-like streamers */ at(rump[0],rump[1],1,[[-1,0],[1,26]].map(([d,dy])=>F(`M0 ${dy}Q-70 ${-70+dy} -132 ${-30+dy}Q-96 ${-24+dy} -100 ${2+dy}Q-128 ${18+dy} -150 ${52+dy}Q-70 ${10+dy} 0 ${22+dy}Z`,d<0?gold:light)).join(''))][m];
    const armour=m%2?at(head_[0]*.4,head_[1]*.55,1,F('M-52-6Q-44-40-8-34L-14-6L-34 12Z',gold)+F('M16-34Q52-40 60-6L42 12L22-6Z',gold)+F('M-8-22L4-36L16-22L4-6Z','#fff')):'';
    art=behind+art+armour;
  }
  const aura=boss?`<ellipse cx="0" cy="-118" rx="150" ry="140" fill="url(#fx-${type})" opacity=".5"/>`:'';
  const wide=s===0?62:s===1?96:128;
  return `<g transform="scale(${boss?1.02:s===0?.9:s>1?.86:1})">${aura}<ellipse cx="4" cy="0" rx="${wide}" ry="${wide*.15}" fill="#1d0b45" opacity=".18"/>${kmonIdle(shape,s,nthOf(name,shape),finish(art,kmix(dark,'#12081f',.55)))}</g>`;
}
/* three eggs per region: each hatches one special Kmon, after its task */
const EGGS={1:'Lw Clovette;Fb Emberyolk;Tu Dreamoth',2:'Ss Zigzagon;Wf Pearlfin;Lg Mossgolem',3:'Tb Halfmoon;Fq Crumbhound;Wh Barrelback',4:'Fg Sunstone;Sq Dotfox;Tw Miragelle',5:'Su Coilbug;Wb Stormgull;Pg Dynamo',6:'Wf Tidecaller;Fs Reefdrake;Th Compasshell',7:'Fb Magmawing;Pw Unknoxx;Lq Cinderstag',8:'Tq Sleuthound;Ps Cipherwyrm;Sb Verdictor'};
/* ---- the first twelve keep their names and get bodies of their own ---- */
const FIRST={emberpup:'beast',bubblet:'fish',sproutle:'orb',pebblor:'golem',flutter:'bug',zappit:'biped',inkling:'wisp',cindertail:'serpent',shellby:'shell',hootle:'bird',mossby:'biped',prisma:'wisp'};
Object.entries(FIRST).forEach(([id,shape])=>{const [name,type]=KINFO[id];nthOf(name,shape);
  Object.assign(BEASTS[id],{shape,art:(stage=0)=>mon(name,type,shape,stage)+motes(type,stage>1)})});
/* ---- put every region together ---- */
const REGION={},GYM_N=8;
(()=>{const OLD={pebblor:1,flutter:1,zappit:1,mossby:1};
  const make=(text,grade,kind)=>{const [ts,...all]=text.split(' '),names=kind==='solo'?all.slice(0,1):all,type=TYPE_OF[ts[0]],shape=SHAPE_OF[ts[1]],id=names[0].toLowerCase(),boss=['legend','myth'].includes(kind),grown=kind==='solo'?1:kind==='egg'?2:0,title=kind==='legend'?'Legendary':kind==='myth'?'Mythical':undefined;
    KINFO[id]=[names[0],type,title];nthOf(names[0],shape);
    BEASTS[id]={name:names[0],type,boss:title,shape,grade,kind,art:stage=>mon(names[0],type,shape,boss?2:grown||stage||0,boss)+motes(type,boss||stage>1||grown>1)};
    if(names.length>1)EVOS[id]=names.slice(1);return id};
  Object.entries(DEX).forEach(([g,d])=>{g=+g;
    const starters=g===1?['emberpup','bubblet','sproutle']:d.starters.split(';').map(t=>make(t,g,'starter'));
    if(g===1)starters.forEach(id=>Object.assign(BEASTS[id],{grade:1,kind:'starter'}));
    /* two families in each region are loners that never evolve */
    const wild=d.wild.split(';').map((t,i)=>make(t,g,i===3||i===7?'solo':'wild')),eggs=EGGS[g].split(';').map(t=>make(t,g,'egg')),legends=LEGENDS[g].map(t=>make(t,g,'legend')),myth=make(d.myth,g,'myth');
    let champ;if(CHAMPIONS[g]){const [name,type,shape,...rest]=CHAMPIONS[g].split(' ');champ=name.toLowerCase();KINFO[champ]=[name,type,rest.join(' ')];nthOf(name,shape);BEASTS[champ]={name,type,boss:rest.join(' '),shape,grade:g,kind:'champion',art:()=>mon(name,type,shape,2,true)+motes(type,true)}}
    else{champ=g===1?'solaris':'aurorion';Object.assign(BEASTS[champ],{grade:g,kind:'champion'})}
    REGION[g]={starters,wild,eggs,legends,myth,champ};
    /* eight gyms, then the champion: [its ace, , , arena, the ace's form] */
    LADDERS[g]=[...Array(GYM_N)].map((_,n)=>[wild[(n*5+g)%wild.length],0,0,['meadow','woods','lake','cave'][(g+n)%4],n<2?0:n<5?1:2]);
    LADDERS[g].push([champ,0,0,g%2?'sun':'sky',0]);
  });
})();
