"""Grade 8 look test: ONE character, one palette, drawn three ways. Not used by the game yet."""
import math, random, pathlib
from PIL import Image
OUT = pathlib.Path(__file__).parent
# one muted palette for all three drawings
C = dict(ink='#2b2233', pink='#c7829b', pinkL='#e2a9ba', pinkD='#9b5d7d',
         skin='#7b4a37', skinL='#94614b', skinD='#5b3329', white='#f1e8da', iris='#4a2c20',
         frame='#343a58', lip='#a35a58', hood='#6f8f7b', hoodL='#8faa93', hoodD='#4f6a5f',
         cream='#e8dec6', jean='#4b5070', jeanL='#636a8e', jeanD='#383c57', shoe='#e8e0cf', shoeD='#b3aaa0')
K = dict(o='ink', p='pink', P='pinkL', q='pinkD', s='skin', S='skinL', d='skinD', w='white', e='iris',
         g='frame', l='lip', G='hood', H='hoodL', D='hoodD', c='cream', j='jean', J='jeanL', k='jeanD', x='shoe', X='shoeD')

# ---------------- 1. walking sprite, 32x48, drawn pixel by pixel ----------------
FRONT = """
................
.....oooo.......
...ooppppoo.....
..opPPpppppo....
.opPPPpppppqo...
.opPPpppppppqooo
oppppppppppqoppP
opppppppppqopPPP
oqpppppppqopPppp
.oqppppqqopppppp
..oqqqqqoppppppp
...ooooopppppppp
......oppppppppp
......opppqqpppq
.....opppqsqqsqs
.....oppqsSSSSSS
.....opqsSSSSSSS
.....opqsddddsSS
.....oqsggggggsS
......ogggssssgg
....ossdgooooggs
....osdsgweewgss
.....ossgseesgss
......osggggggsd
......osssssssdd
.......odsssssll
........osssssss
.........ooossss
............oodd
.........oDDDoss
.......ooHGDDDoo
......oHGGGGDcDD
.....oHGGGGGGcGG
.....oHGGoGGGcGG
....oHGGDoGGGcGG
....oHGGDoGGGGGG
....oGGGDoGGoooo
....oDDDDoGoGGGG
....osssooGoGGGG
.....ooo.oDDDDDD
.........ojJjjjk
.........ojJjjko
.........ojjjjko
.........ojjjkko
........oxxxxxo.
........oxxxxXo.
........ooooooo.
................
""".split()
BACKROWS = {13:"......opppppppPq",14:".....oppppppppPq",15:".....oppppppppPq",16:".....opppppppppq",17:".....opppppppppq",
 18:".....opppppppppq",19:".....opppppppppq",20:"....osopppppppPq",21:"....osopppppppPq",22:".....ooppppppppq",
 23:"......oqppppppPq",24:"......oqqpppppPq",25:".......oqqppppqq",26:"........ooqqqqqs",27:".........ooossss",28:"............oodd",
 29:".........oDDDDDD",30:".......ooHDGGGGG",31:"......oHGGDGGGGG",32:".....oHGGGGDGGGG",33:".....oHGGoGGDGGG",
 34:"....oHGGDoGGGDDD",35:"....oHGGDoGGGGGG",36:"....oGGGDoGGGGGG",37:"....oDDDDoGGGGGG"}
def mirror(rows): return [r + r[::-1] for r in rows]
def put(g, x, y, s):
    for i, ch in enumerate(s):
        if ch != '.' and 0 <= x+i < 32: g[y][x+i] = ch
def puff(g, cx, cy, r, far=False):
    for y in range(48):
        for x in range(32):
            d = math.hypot(x-cx, y-cy)
            if d <= r: g[y][x] = 'q' if far or (x-cx)+(y-cy) > r*.8 else ('P' if (x-cx)+(y-cy) < -r*.7 else 'p')
            if r < d <= r+1: g[y][x] = 'o'
def side():
    g = [['.']*32 for _ in range(48)]
    puff(g, 9.5, 9, 4.3, far=True); puff(g, 21, 7, 5.8)
    rows = {11:(11,"ppppppppp"),12:(9,"oppppppppppPpo"),13:(8,"oqpppppppppPppppo"),14:(8,"osqqppppppppppppqo"),
      15:(8,"oSSsqqpppppppppppo"),16:(8,"oSSSssqppppppppppo"),17:(8,"osddsssqpppppppppo"),18:(8,"ggggsssqppppppppqo"),
      19:(7,"ogsssgggggggdppppo"),20:(7,"ogooogsssodsqpppo"),21:(7,"ogwegsssosdsqppqo"),22:(7,"ogseggsssosdqqqo"),
      23:(6,"osggggsssssssqqo"),24:(7,"oosssssssssdqo"),25:(8,"ollsssssssdo"),26:(9,"osssssssdo"),27:(10,"oosssdoo"),
      28:(12,"osddo"),29:(11,"oDDDDDDDoo"),30:(10,"oHGGGGDDDDo"),31:(10,"oHGGGGGDDDo"),32:(10,"oHGoGGGoDDo"),
      33:(10,"oHGoGGGoGDo"),34:(10,"oHGoGGGoGDo"),35:(10,"oHGoGGGoGDo"),36:(10,"oGGoGGGoGo"),37:(10,"oGGoDDDoGo"),
      38:(10,"oGGosssoDo"),39:(10,"oDDDooooDo"),40:(11,"ojJjjjko"),41:(11,"ojJjjjko"),42:(11,"ojJjjkko"),43:(11,"ojjjjkko"),
      44:(8,"ooxxxxxxxxo"),45:(8,"oxxXXXXXXXo"),46:(8,"ooooooooooo")}
    for y,(x,s) in rows.items(): put(g, x, y, s)
    put(g,17,11,'oo'); put(g,19,12,'ooo'); put(g,22,13,'oooo')   # where the near puff sits on the head
    put(g,13,10,'..')
    return [''.join(r) for r in g]
def sprite(rows):
    im = Image.new('RGBA', (32, 48))
    for y, r in enumerate(rows):
        assert len(r) == 32, (y, r)
        for x, ch in enumerate(r):
            if ch != '.': im.putpixel((x, y), tuple(int(C[K[ch]][i:i+2], 16) for i in (1,3,5)) + (255,))
    return im
front = mirror(FRONT); back = mirror([BACKROWS.get(i, r) for i, r in enumerate(FRONT)])
left = side()
views = [sprite(front), sprite(left), sprite(left).transpose(Image.FLIP_LEFT_RIGHT), sprite(back)]
sheet = Image.new('RGBA', (128, 48))
for i, v in enumerate(views): sheet.paste(v, (i*32, 0))
sheet.save(OUT/'sprite.png')

# ---------------- 2 and 3. vector drawings (same person, same palette) ----------------
def cloud(cx, cy, r, n, bump, seed):
    """the outline of a puff: a ring of small uneven curls, so it reads as textured hair"""
    rnd = random.Random(seed); pts = []
    for i in range(n):
        a = 2*math.pi*i/n; rr = r*(1+rnd.uniform(-.025,.025)); pts.append((cx+rr*math.cos(a), cy+rr*math.sin(a)))
    d = 'M%.1f %.1f' % pts[0]
    for i in range(n):
        x0,y0 = pts[i]; x1,y1 = pts[(i+1)%n]; mx,my = (x0+x1)/2,(y0+y1)/2; a = math.atan2(my-cy, mx-cx); k = bump*rnd.uniform(.7,1.3)
        d += 'Q%.1f %.1f %.1f %.1f' % (mx+math.cos(a)*k, my+math.sin(a)*k, x1, y1)
    return d+'Z'
def curls(cx, cy, r, count, colour, width, seed, lo, hi):
    """little coil marks inside a puff, only between two angles (light side or shadow side)"""
    rnd = random.Random(seed); out = ''
    for _ in range(count):
        a = math.radians(rnd.uniform(lo,hi)); rr = r*math.sqrt(rnd.uniform(.12,.82)); x,y = cx+rr*math.cos(a), cy+rr*math.sin(a); s = rnd.uniform(4.5,8)
        out += f'<path d="M{x-s:.1f} {y:.1f}q{s*.4:.1f} {-s:.1f} {s:.1f} {-s*.7:.1f}q{s*.8:.1f} {s*.5:.1f} {s*.1:.1f} {s:.1f}" fill="none" stroke="{colour}" stroke-width="{width}" stroke-linecap="round"/>'
    return out
def puffsvg(cx, cy, r, seed, clip):
    o = cloud(cx,cy,r,26,r*.13,seed)
    return (f'<clipPath id="{clip}"><path d="{o}"/></clipPath><path d="{o}" fill="{C["pink"]}"/>'
      f'<g clip-path="url(#{clip})"><path d="{cloud(cx+r*.34,cy+r*.42,r*.98,22,r*.1,seed+1)}" fill="{C["pinkD"]}" opacity=".75"/>'
      f'<path d="{cloud(cx-r*.1,cy-r*.12,r*.8,22,r*.09,seed+2)}" fill="{C["pink"]}"/>'
      f'<path d="{cloud(cx-r*.34,cy-r*.4,r*.34,12,r*.08,seed+3)}" fill="{C["pinkL"]}" opacity=".85"/></g>'
      + curls(cx,cy,r,16,C['pinkL'],3.2,seed+4,160,300) + curls(cx,cy,r,14,'#7f466a',3.2,seed+5,-20,120)
      + f'<path d="{o}" fill="none" stroke="{C["ink"]}" stroke-width="4" stroke-linejoin="round"/>')
ink = C['ink']
def eye(x, flip):
    s = -1 if flip else 1
    return f'''<g transform="translate({x} 268) scale({s} 1)">
<path d="M-27 2C-20 -17 14 -21 27 -3C22 15 -14 20 -27 2Z" fill="{C['white']}"/>
<clipPath id="eye{x}"><path d="M-27 2C-20 -17 14 -21 27 -3C22 15 -14 20 -27 2Z"/></clipPath>
<g clip-path="url(#eye{x})"><circle cx="1" cy="0" r="16" fill="{C['iris']}"/><circle cx="1" cy="1" r="8.5" fill="#1d1016"/>
<path d="M-12 8q13 11 26 0" fill="none" stroke="#9a6448" stroke-width="4"/><path d="M-30 -20h60v10q-30 -8 -60 4z" fill="#000" opacity=".22"/></g>
<circle cx="{-6*s}" cy="-6" r="5.2" fill="#fff"/><circle cx="{7*s}" cy="7" r="2.4" fill="#fff" opacity=".85"/>
<path d="M-28 3C-21 -18 14 -23 29 -4l5 -6" fill="none" stroke="{ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-18 13q18 8 36 -1" fill="none" stroke="{C['skinD']}" stroke-width="2.5" stroke-linecap="round"/></g>'''
def glass(x): return f'<rect x="{x-39}" y="240" width="78" height="60" rx="15" fill="#cfd8e6" fill-opacity=".08" stroke="{C["frame"]}" stroke-width="6.5"/><path d="M{x-28} 252l14 -6" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/>'
face = "M113 214C115 150 150 122 210 122s95 28 97 92c1 36-2 74-18 100-18 28-52 54-79 54s-61-26-79-54c-16-26-19-64-18-100Z"
portrait = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 500" width="420" height="500">
<rect width="420" height="500" rx="22" fill="#d9d2df"/><path d="M0 366L420 250v230q0 20-22 20H22Q0 500 0 480Z" fill="#c9c2d6"/>
<g fill="#e9e3ea"><circle cx="48" cy="262" r="9"/><circle cx="384" cy="196" r="6"/><path d="M372 302l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"/></g>
<g id="hair-back">{puffsvg(98,112,80,3,'pa')}{puffsvg(322,112,80,11,'pb')}</g>
<g id="outfit"><path d="M118 390C70 408 40 448 36 504h348c-4-56-34-96-82-114l-44-10h-96Z" fill="{C['hood']}" stroke="{ink}" stroke-width="4.5"/>
<path d="M302 390c48 18 78 58 82 114h-78c6-40 0-80-22-112Z" fill="{C['hoodD']}"/>
<path d="M126 372c-22 14-24 40-8 54 26 22 58 34 92 36 34-2 66-14 92-36 16-14 14-40-8-54-8 34-42 58-84 58s-76-24-84-58Z" fill="{C['hoodD']}" stroke="{ink}" stroke-width="4.5"/>
<path d="M124 384c10 30 44 52 86 52s76-22 86-52" fill="none" stroke="{C['hoodL']}" stroke-width="7" stroke-linecap="round"/>
<g stroke="{C['cream']}" stroke-width="7" stroke-linecap="round" fill="none"><path d="M180 446q-5 26 0 52"/><path d="M242 446q5 22 0 44"/></g></g>
<g id="neck"><path d="M180 340h60v58q-30 26-60 0Z" fill="{C['skin']}"/><path d="M180 346q30 36 60 0v26q-30 30-60 0Z" fill="{C['skinD']}"/></g>
<g id="ears" stroke="{ink}" stroke-width="4" fill="{C['skin']}"><path d="M117 250c-26-12-34 14-26 36 6 18 20 26 32 18Z"/><path d="M303 250c26-12 34 14 26 36-6 18-20 26-32 18Z"/></g>
<g fill="none" stroke="{C['skinD']}" stroke-width="4" stroke-linecap="round"><path d="M106 262q-8 12 6 28"/><path d="M314 262q8 12-6 28"/></g>
<g id="face"><clipPath id="fc"><path d="{face}"/></clipPath><path d="{face}" fill="{C['skin']}"/>
<g clip-path="url(#fc)"><path d="M307 190c4 70-8 140-60 172q46 14 80-40l10-90Z" fill="{C['skinD']}" opacity=".85"/>
<path d="M100 190h220v-70H100Z" fill="{C['skinD']}" opacity=".5"/>
<g fill="{C['skinL']}" opacity=".8"><ellipse cx="150" cy="311" rx="24" ry="11"/><ellipse cx="270" cy="311" rx="22" ry="10"/><ellipse cx="205" cy="216" rx="40" ry="16"/></g>
<g fill="#a5524c" opacity=".28"><ellipse cx="150" cy="314" rx="22" ry="10"/><ellipse cx="270" cy="314" rx="20" ry="9"/></g></g>
<path d="{face}" fill="none" stroke="{ink}" stroke-width="4.5"/></g>
<g id="features"><g fill="none" stroke="#2c1820" stroke-width="7.5" stroke-linecap="round"><path d="M143 232q23-15 52-6"/><path d="M225 226q29-9 52 6"/></g>
{eye(170,True)}{eye(250,False)}
<path d="M213 296q7 13-7 17" fill="none" stroke="{C['skinD']}" stroke-width="4.5" stroke-linecap="round"/><circle cx="203" cy="305" r="3.5" fill="{C['skinL']}"/>
<path d="M184 333q26 8 52-1q-9 24-27 24t-25-23Z" fill="#5a2630" stroke="{ink}" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M190 337q20 6 40 0q-3 6-20 7t-20-7Z" fill="{C['white']}"/><path d="M196 351q13-7 27 0q-13 8-27 0Z" fill="{C['lip']}"/>
<path d="M189 361q20 9 40-1" fill="none" stroke="{C['lip']}" stroke-width="4" stroke-linecap="round" opacity=".8"/></g>
<g id="hair-front"><path d="M108 248C98 160 130 102 210 100s112 60 102 148c-6-30-12-50-26-66-20 6-46-4-58-24-6-9-12-9-18 0-12 20-40 30-62 24-18 16-32 34-40 66Z" fill="{C['pink']}" stroke="{ink}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M210 101c62 2 108 46 102 140-8-42-24-68-52-76-24-8-44-28-50-64Z" fill="{C['pinkD']}" opacity=".7"/>
<g fill="none" stroke="{C['pinkL']}" stroke-width="4" stroke-linecap="round"><path d="M202 112c-12 26-34 44-66 52"/><path d="M196 106c-20 14-44 24-60 30"/><path d="M220 112c10 22 28 38 54 46"/></g>
<path d="M210 101v50" stroke="#6f3a5e" stroke-width="4" stroke-linecap="round"/>
<g fill="none" stroke="{C['pinkD']}" stroke-width="3.2" stroke-linecap="round"><path d="M128 186q-14 6-10 18t-4 18"/><path d="M292 186q14 6 10 18t4 18"/></g></g>
<g id="hair-ties" fill="#6d7fa6" stroke="{ink}" stroke-width="3.5"><path d="M134 130q22-4 34-24l13 10q-12 26-41 30Z"/><path d="M286 130q-22-4-34-24l-13 10q12 26 41 30Z"/></g>
<g id="glasses">{glass(170)}{glass(250)}<g fill="none" stroke="{C['frame']}" stroke-width="6" stroke-linecap="round"><path d="M209 258q1-6 2 0"/><path d="M209 256h2"/><path d="M131 257l-24 6"/><path d="M289 257l24 6"/></g></g>
</svg>'''
(OUT/'portrait.svg').write_text(portrait)
# full body from behind, the same proportions as the sprite (head and hair are about half the height)
behind = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 480" width="640" height="960">
<g stroke="{ink}" stroke-width="5" stroke-linejoin="round">
<path d="M112 366h96l-4 84h-34l-10-60-10 60h-34Z" fill="{C['jean']}"/>
<path d="M110 440h42v20q0 10-12 10h-26q-12 0-11-12ZM168 440h42l7 18q1 12-11 12h-26q-12 0-12-10Z" fill="{C['shoe']}"/>
<path d="M118 262c-30 8-48 30-52 70l-6 52q14 12 30 3l14-56v55q56 16 112 0v-55l14 56q16 9 30-3l-6-52c-4-40-22-62-52-70Z" fill="{C['hood']}"/>
<g fill="{C['skin']}"><ellipse cx="73" cy="397" rx="13" ry="15"/><ellipse cx="247" cy="397" rx="13" ry="15"/></g>
<path d="M112 266q4 68 48 74 44-6 48-74-48-24-96 0Z" fill="{C['hoodD']}"/></g>
<path d="M208 270c26 10 42 32 46 64l6 50q-12 9-24 2l-14-56v55q-20 6-34 6c24-30 30-80 20-121Z" fill="{C['hoodD']}" opacity=".8"/>
<path d="M118 366q42 10 84 0" fill="none" stroke="{C['hoodD']}" stroke-width="10"/>
{puffsvg(78,82,66,21,'ba')}{puffsvg(242,82,66,31,'bb')}
<path d="M134 236h52v44q-26 14-52 0Z" fill="{C['skinD']}" stroke="{ink}" stroke-width="5"/>
<g stroke="{ink}" stroke-width="5" fill="{C['skin']}"><circle cx="76" cy="200" r="17"/><circle cx="244" cy="200" r="17"/></g>
<path d="M76 184C76 130 108 106 160 106s84 24 84 78c0 42-22 66-52 74q-32 8-64 0C98 250 76 226 76 184Z" fill="{C['pink']}" stroke="{ink}" stroke-width="5"/>
<path d="M178 108c42 8 66 36 66 76 0 42-22 66-52 74 26-36 30-100-14-150Z" fill="{C['pinkD']}" opacity=".75"/>
<path d="M160 108v156" stroke="#6f3a5e" stroke-width="5" fill="none"/>
<g fill="none" stroke="{C['pinkL']}" stroke-width="5" stroke-linecap="round"><path d="M150 124q-22 26-52 34"/><path d="M148 166q-20 24-48 30"/><path d="M148 212q-14 18-32 24"/></g>
<g fill="#6d7fa6" stroke="{ink}" stroke-width="4"><path d="M106 132q20-4 28-22l12 10q-10 22-34 26Z"/><path d="M214 132q-20-4-28-22l-12 10q10 22 34 26Z"/></g>
<g fill="none" stroke="{C['frame']}" stroke-width="6" stroke-linecap="round"><path d="M76 194l-8 5"/><path d="M244 194l8 5"/></g>
</svg>'''
(OUT/'behind.svg').write_text(behind)

# ---------------- the approval sheet (needs the .png files from render.js) ----------------
def sheet_for_review():
    from PIL import ImageDraw, ImageFont
    s = Image.new('RGB', (1400, 1180), '#efe9ea'); d = ImageDraw.Draw(s); f = ImageFont.load_default(size=26)
    def label(x, y, t): d.text((x, y), t, fill=C['ink'], font=f)
    def paste(im, x, y): s.paste(im, (x, y), im)
    label(30, 20, 'Close-up portrait'); paste(Image.open(OUT/'portrait.png').convert('RGBA'), 30, 60)
    label(500, 20, 'Overworld sprite, 32x48: down, left, right, up')
    paste(sheet.resize((128*6, 48*6), Image.NEAREST), 540, 80)
    label(540, 400, 'At in-game size'); paste(sheet.resize((256, 96), Image.NEAREST), 540, 440)
    label(30, 572, 'Wide street shot (3D street, the kid drawn from behind)'); s.paste(Image.open(OUT/'street.png').convert('RGB').resize((840, 560)), (30, 610))
    label(910, 610, 'One palette')
    for i, k in enumerate(['skin','skinD','pink','pinkD','hood','hoodD','jean','cream','frame','ink']):
        x, y = 910 + (i % 5)*90, 650 + (i//5)*90; d.rounded_rectangle((x, y, x+76, y+76), 12, fill=C[k])
    s.save(OUT/'approval-sheet.png')
import sys
if 'sheet' in sys.argv: sheet_for_review()
