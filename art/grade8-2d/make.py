"""Grade 8, all 2D: the one test character as pixel art. Mock-up for approval, not used by the game yet."""
import math, random, pathlib
from PIL import Image, ImageDraw
OUT = pathlib.Path(__file__).parent
# saturated night palette
C = dict(ink='#170f28', pink='#e2529a', pinkL='#ff8cc3', pinkD='#a52f7c', pinkX='#6e2163',
         skin='#8c5238', skinL='#ad6c49', skinD='#66341f', skinX='#46211a', white='#f6efe8', iris='#4a2414',
         frame='#1d1b3a', frameL='#8d9be0', lip='#b4545c', hood='#359451', hoodL='#5cc46d', hoodD='#216a47', hoodX='#14463d',
         cream='#efe6cf', jean='#2f3763', jeanL='#4a5590', jeanD='#1f2345', shoe='#eeeaf6', shoeD='#a7a3c8',
         rimP='#ff5fb8', rimB='#62c8ff', tie='#62c8ff')
def rgb(n): return tuple(int(C[n][i:i+2], 16) for i in (1,3,5)) + (255,)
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
def coil(im):
    """a little curl texture on the sprite's puffs"""
    rnd = random.Random(5); p = im.load()
    for y in range(1, 14):
        for x in range(1, 31):
            if p[x,y] == rgb('pink') and (y < 11 or x < 10 or x > 21) and rnd.random() < .22: p[x,y] = rgb('pinkD' if (x+y)%2 else 'pinkL')
    return im
def rim(im):
    """neon light catching the edges: pink from the left signs, blue from the right"""
    px = im.load(); w, h = im.size; hits = []
    for y in range(h):
        for x in range(w):
            if px[x,y][3] and px[x,y] != rgb('ink'):
                for dx, col in ((2,'rimB'), (-2,'rimP')):
                    edge = not (0 <= x+dx < w) or not px[x+dx,y][3]
                    if edge and y % 7 != 3: hits.append((x, y, col))
    for x, y, col in hits:
        a = px[x,y]; b = rgb(col); px[x,y] = tuple((a[i]+b[i]*2)//3 for i in range(3)) + (255,)
    return im

# ---- walking frames: the standing foot stays on the ground line, the other lifts ----
def lift(rows, half):
    g = [list(r) for r in rows]; cols = range(0,16) if half == 'l' else range(16,32)
    for x in cols:
        col = [rows[y][x] for y in range(48)]
        for y in range(40, 47): g[y][x] = col[y+2] if y+2 <= 46 else '.'
    return [''.join(r) for r in g]
def stride(rows, far):
    g = [list(r[:]) for r in rows]
    for y in range(40, 48): g[y] = ['.']*32
    a, b = ('jJ', 'kk') if far else ('kk', 'jJ')
    legs = {40:(11,'ojjjjjko'), 41:(10,'ojjjkkjjjo'), 42:(9,'ojjjo..ojjjo'), 43:(8,'ojjjo....ojjjo'),
            44:(6,'oxxxxo....oxxxo'), 45:(6,'oxXXXo....oxxXXo'), 46:(6,'ooooo.....ooooooo')}
    for y,(x,s) in legs.items(): put(g, x, y, s)
    return [''.join(r) for r in g]
def frames():
    f, bk, l = mirror(FRONT), mirror([BACKROWS.get(i, r) for i, r in enumerate(FRONT)]), side()
    down = [f, lift(f,'l'), lift(f,'r')]; up = [bk, lift(bk,'l'), lift(bk,'r')]
    left = [l, stride(l, False), stride(l, True)]
    d = {k: [rim(coil(sprite(r))) for r in v] for k, v in (('down',down), ('up',up), ('left',left))}
    d['right'] = [rim(coil(sprite(r)).transpose(Image.FLIP_LEFT_RIGHT)) for r in left]
    return d

# ---------------- the dialogue portrait: 96x112, cel shaded, built in layers ----------------
W, H = 96, 112
def mask(fn):
    m = Image.new('1', (W,H), 0); fn(ImageDraw.Draw(m)); return m
def on(m, x, y): return 0 <= x < W and 0 <= y < H and m.getpixel((x,y))
def layer(im, m, base, shade=None, light=None, sd=(-4,-3), ld=(3,3), line='ink'):
    """paint one part: flat colour, a shadow on the lower right, a light on the upper left, a 1px line round it"""
    for y in range(H):
        for x in range(W):
            if not on(m,x,y): continue
            col = base
            if shade and not on(m, x-sd[0], y-sd[1]): col = shade
            elif light and not on(m, x-ld[0], y-ld[1]): col = light
            if line and not all(on(m, x+dx, y+dy) or (y+dy >= H) for dx,dy in ((1,0),(-1,0),(0,1),(0,-1))): col = line
            im.putpixel((x,y), rgb(col))
def hairpuff(im, cx, cy, r, seed):
    rnd = random.Random(seed)
    def f(d):
        d.ellipse((cx-r+2, cy-r+2, cx+r-2, cy+r-2), 1)
        for i in range(22):
            a = i*2*math.pi/22; x, y = cx+(r-3)*math.cos(a), cy+(r-3)*math.sin(a); s = rnd.choice((3,3,4)); d.ellipse((x-s, y-s, x+s, y+s), 1)
    m = mask(f); layer(im, m, 'pink', 'pinkD', 'pinkL', sd=(-7,-8), ld=(5,6))
    for i in range(110):                                   # coils
        a = rnd.uniform(0, 6.283); q = r*math.sqrt(rnd.random())*.86; x, y = int(cx+q*math.cos(a)), int(cy+q*math.sin(a))
        side_ = (x-cx)+(y-cy); col = 'pinkL' if side_ < -r*.35 else ('pinkX' if side_ > r*.45 else 'pinkD')
        for dx,dy in rnd.choice((((0,1),(1,0),(2,0),(3,1)), ((0,0),(0,1),(1,2),(2,2)), ((0,0),(1,0),(2,1),(2,2)))):
            if on(m,x+dx,y+dy) and on(m,x+dx+1,y+dy+1) and on(m,x+dx-1,y+dy-1): im.putpixel((x+dx,y+dy), rgb(col))
def px(im, x, y, rows, key):
    for j, r in enumerate(rows):
        for i, ch in enumerate(r):
            if ch != '.': im.putpixel((x+i, y+j), rgb(key[ch]))
def portrait():
    im = Image.new('RGBA', (W,H))
    hairpuff(im, 23, 25, 20, 4); hairpuff(im, 73, 25, 20, 9)
    # hoodie: the hood behind the neck, then shoulders
    layer(im, mask(lambda d: d.polygon([(29,73),(67,73),(75,90),(64,99),(32,99),(21,90)], 1)), 'hoodD', 'hoodX', 'hood')
    layer(im, mask(lambda d: d.polygon([(2,112),(6,99),(14,90),(30,83),(40,82),(56,82),(66,83),(82,90),(90,99),(94,112)], 1)), 'hood', 'hoodD', 'hoodL', sd=(-9,-3), ld=(2,3))
    layer(im, mask(lambda d: d.polygon([(40,66),(56,66),(56,86),(52,91),(44,91),(40,86)], 1)), 'skin', 'skinD', None, sd=(-4,0))
    layer(im, mask(lambda d: d.polygon([(40,70),(56,70),(56,77),(51,81),(45,81),(40,77)], 1)), 'skinX', line=None)
    # collar of the hood round the neck
    layer(im, mask(lambda d: (d.polygon([(30,82),(39,80),(43,90),(48,94),(48,100),(38,97),(31,90)], 1), d.polygon([(66,82),(57,80),(53,90),(48,94),(48,100),(58,97),(65,90)], 1))), 'hood', 'hoodD', 'hoodL', sd=(-2,-3), ld=(1,2))
    d = ImageDraw.Draw(im)
    for x0, x1, y1 in ((42,40,109),(54,55,106)):
        d.line((x0,95,x1,y1), fill=rgb('ink'), width=3); d.line((x0,95,x1,y1), fill=rgb('cream'), width=1); d.rectangle((x1-1,y1,x1+1,y1+3), fill=rgb('frameL'))
    for a,b in (((17,112),(22,101)),((79,112),(74,101))): d.line((a,b), fill=rgb('hoodX'))
    # ears
    for x0 in (25, 62):
        layer(im, mask(lambda d: d.ellipse((x0,46,x0+9,60), 1)), 'skin', 'skinD', 'skinL', sd=(-2,-2), ld=(2,2))
        d.arc((x0+2,49,x0+7,57), 60 if x0 < 48 else -60, 300 if x0 < 48 else 120, fill=rgb('skinX'))
    # face: a 13 year old, soft jaw, not a toddler
    face = [(31,34),(36,26),(48,23),(60,26),(65,34),(65,52),(63,61),(58,69),(52,74),(48,75),(44,74),(38,69),(33,61),(31,52)]
    fm = mask(lambda d: d.polygon(face, 1)); layer(im, fm, 'skin', 'skinD', 'skinL', sd=(-5,-2), ld=(3,0))
    for cx in (39, 57):                                    # warm cheeks (soft, so they don't read as freckles)
        for x in range(cx-4, cx+5):
            for y in range(56, 60):
                if ((x-cx)/4.5)**2+((y-57.5)/2)**2 <= 1:
                    a_, b_ = im.getpixel((x,y)), rgb('lip'); im.putpixel((x,y), tuple((a_[i]*3+b_[i])//4 for i in range(3))+(255,))
    # hair on the head, parted in the middle, soft baby hairs at the edge
    hm = mask(lambda d: d.polygon([(29,52),(28,36),(32,26),(39,20),(48,18),(57,20),(64,26),(68,36),(67,52),(64,45),(63,38),(58,34),(52,34),(48,30),(44,34),(38,34),(33,38),(32,45)], 1))
    layer(im, hm, 'pink', 'pinkD', 'pinkL', sd=(-6,-2), ld=(3,3))
    d.line((48,19,48,30), fill=rgb('pinkX'))
    for pts in ([(46,21),(40,25),(33,33)], [(46,26),(41,30),(35,34)], [(50,21),(57,25),(63,33)], [(50,27),(55,31),(61,35)], [(44,20),(36,24),(31,32)]):
        d.line(pts, fill=rgb('pinkL' if pts[1][0] < 48 else 'pinkD'))
    for pts in ([(34,37),(33,40),(35,42),(34,44)], [(62,37),(63,40),(61,42),(62,44)], [(41,34),(40,36),(41,37)], [(55,34),(56,36),(55,37)]):
        d.line(pts, fill=rgb('pinkD'))
    for x in (34, 53):                                     # hair ties
        layer(im, mask(lambda d: d.polygon([(x,27),(x+3,23),(x+8,21),(x+9,24),(x+4,26),(x+2,29)] if x < 48 else [(x,21),(x+5,23),(x+9,27),(x+7,29),(x+5,26),(x,24)], 1)), 'tie')
    key = dict(o='ink', w='white', i='iris', k='ink', h='white', s='skinD', x='skinX', l='skinL', m='lip', t='white', b='skinX')
    # brows
    px(im, 35, 41, ['..bbbbbbb','bbbbbbbbb','bb.......'], key)
    px(im, 52, 41, ['bbbbbbb..','bbbbbbbbb','.......bb'], key)
    # eyes: a heavy upper lid, big iris, two catch lights
    px(im, 35, 47, ['.ooooooo..','ooooooooo.','owwhiiiwoo','.wwiikiww.','.wwiiiihw.','..sssssss.'], key)
    px(im, 51, 47, ['..ooooooo.','.ooooooooo','oowhiiiwwo','.wwiikiww.','.wwiiiihw.','.sssssss..'], key)
    # nose and a small confident smile
    px(im, 45, 56, ['....s..','....ss.','.....s.','l...xs.','.xxxs..'], key)
    px(im, 40, 64, ['o..............o','.ooooooooooooooo','..ottttttttttto.','...ommmmmmmmmo..','....ommmmmmmo...','......ooooo.....'], key)
    d.line((45,71,51,71), fill=rgb('skinL'))
    # square glasses
    for x in (33, 50):
        d.rounded_rectangle((x,44,x+13,55), radius=2, outline=rgb('frame'), width=2)
        d.line((x+2,46,x+4,46), fill=rgb('frameL')); d.point((x+2,47), fill=rgb('frameL'))
    d.line((46,48,50,48), fill=rgb('frame'), width=2); d.line((28,49,33,47), fill=rgb('frame'), width=2); d.line((63,47,68,49), fill=rgb('frame'), width=2)
    return rim(im)

# ---------------- the creator screen mock-up (HTML, then photographed) ----------------
def build():
    portrait().save(OUT/'portrait.png'); f = frames()
    sheet = Image.new('RGBA', (96, 192))
    for r, k in enumerate(('down','up','left','right')):
        for c, im in enumerate(f[k]): sheet.paste(im, (c*32, r*48))
    sheet.save(OUT/'sprite_sheet.png')
    for k in f:
        seq = [f[k][1], f[k][0], f[k][2], f[k][0]]
        big = []
        for im in seq:
            bg = Image.new('RGBA', (32,48), (27,21,56,255)); bg.alpha_composite(im); big.append(bg.resize((128,192), Image.NEAREST).convert('RGB'))
        big[0].save(OUT/f'walk_{k}.gif', save_all=True, append_images=big[1:], duration=170, loop=0)
if __name__ == '__main__': build()
