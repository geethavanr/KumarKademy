"""Overworld sprites, 48x64, built in layers from a small recipe. Stand + two steps, four directions."""
import math, random, pathlib
from PIL import Image, ImageDraw
OUT = pathlib.Path(__file__).parent
W, H = 48, 64
INK = (14, 10, 24, 255)
def hexc(h): return tuple(int(h[i:i+2], 16) for i in (1,3,5)) + (255,)
def ramp(*c): return [hexc(x) for x in c]           # light, base, shade, deep
SKIN = {'deep': ramp('#b35c30','#924522','#6e3018','#491b0f'), 'tan': ramp('#f7bd86','#e39a63','#bd7446','#8a4c30')}
HAIR = {'black': ramp('#4a3d66','#2e2444','#201a32','#150f22'), 'pink': ramp('#ff8cc6','#f24c9e','#c12a80','#861a62'),
        'silver': ramp('#f4f2ff','#cbc7e4','#9d96c0','#6c648f'), 'navy': ramp('#45538a','#27305a','#1a1f3f','#10132a')}
CLOTH = {'green': ramp('#74c24e','#4c9d3a','#31742d','#1b4a23'), 'purple': ramp('#b26bf0','#8a3fd1','#62289e','#431a72'),
         'white': ramp('#ffffff','#e6e4f2','#b9b4d4','#8881ab'), 'black': ramp('#47435c','#2a2740','#1b192c','#100e1c'),
         'jeans': ramp('#3a4678','#252e58','#191f3f','#10142a'), 'grey': ramp('#a4a9c4','#777d9c','#565b78','#3b3f58'),
         'shoe': ramp('#ffffff','#ece8f6','#b4aecd','#7d769c')}
HERO = dict(skin='deep', hair='black', puffs='pink', style='puffs', glasses=True, top='green', hood=True, under='white', pants='jeans', freckles=False)
KAI = dict(skin='tan', hair='silver', style='spiky', glasses=False, top='purple', hood=False, under='black', pants='black', brows='sharp')
RIN = dict(skin='tan', hair='navy', style='updo', glasses=False, top='white', hood=False, under='black', pants='grey', brows='soft')

def mask(fn):
    m = Image.new('1', (W,H), 0); fn(ImageDraw.Draw(m)); return m
def poly(*p): return mask(lambda d: d.polygon(list(p), fill=1))
def oval(*b): return mask(lambda d: d.ellipse(b, fill=1))
def on(m, x, y): return 0 <= x < W and 0 <= y < H and m.getpixel((x,y))
def part(im, m, r, sd=(-3,-3), ld=(2,2), line=True):
    """one piece of the character: light from the upper left, shade on the lower right, dark line round it"""
    for y in range(H):
        for x in range(W):
            if not on(m,x,y): continue
            col = r[1]
            if not on(m, x-sd[0], y-sd[1]): col = r[2]
            elif not on(m, x-ld[0], y-ld[1]): col = r[0]
            if line and not (on(m,x+1,y) and on(m,x-1,y) and on(m,x,y+1) and on(m,x,y-1)): col = INK if line is True else line
            im.putpixel((x,y), col)
def speck(im, m, r, n, seed, size=2):
    """little square clumps, so hair reads as textured"""
    rnd = random.Random(seed); pts = [(x,y) for y in range(H) for x in range(W) if on(m,x,y) and on(m,x+1,y+1) and on(m,x-1,y-1) and on(m,x+1,y-1) and on(m,x-1,y+1)]
    if not pts: return
    cx = sum(p[0] for p in pts)/len(pts); cy = sum(p[1] for p in pts)/len(pts)
    for _ in range(n):
        x, y = rnd.choice(pts); side = (x-cx)+(y-cy); col = r[0] if side < -2 else (r[3] if side > 5 else r[2]) 
        if rnd.random() < .2: col = r[1]
        for dx in range(size):
            for dy in range(size):
                if on(m,x+dx,y+dy) and im.getpixel((x+dx,y+dy)) != INK and not (dx and dy): im.putpixel((x+dx,y+dy), col)
def clump(cx, cy, r, seed):
    rnd = random.Random(seed)
    def f(d):
        d.ellipse((cx-r+1.5, cy-r+1.5, cx+r-1.5, cy+r-1.5), fill=1)
        for i in range(13):
            a = i*2*math.pi/13 + .2; x, y = cx+(r-2)*math.cos(a), cy+(r-2)*math.sin(a); s = rnd.choice((2,2,3)); d.rectangle((round(x)-s+1, round(y)-s+1, round(x)+s-1, round(y)+s-1), fill=1)
    return mask(f)
def puff(im, cx, cy, r, ramp_, seed):
    m = clump(cx,cy,r,seed); part(im, m, ramp_, sd=(-4,-5), ld=(3,4)); speck(im, m, ramp_, int(r*r*.6), seed+1)
def dot(im, pts, col):
    for x,y in pts:
        if 0 <= x < W and 0 <= y < H: im.putpixel((x,y), col)
def rect(im, x0,y0,x1,y1, col): ImageDraw.Draw(im).rectangle((x0,y0,x1,y1), fill=col)
def outline(im):
    a = im.copy(); px = a.load(); o = im.load()
    for y in range(H):
        for x in range(W):
            if not px[x,y][3] and any(0<=x+dx<W and 0<=y+dy<H and px[x+dx,y+dy][3] for dx,dy in ((1,0),(-1,0),(0,1),(0,-1))): o[x,y] = INK
    return im

# ---- legs and shoes ----
def legs_front(im, c, step):
    p = CLOTH[c['pants']]; sh = CLOTH['shoe']
    part(im, poly((14,47),(34,47),(34,52),(14,52)), p)
    for side, x0 in ((-1,14),(1,25)):
        up = 3 if step == side else 0
        part(im, poly((x0,50),(x0+9,50),(x0+9,58-up),(x0,58-up)), p, sd=(-3,0), ld=(2,0))
        sx = x0-2 if side < 0 else x0
        part(im, poly((sx+1,56-up),(sx+9,56-up),(sx+10,58-up),(sx+10,61-up),(sx,61-up),(sx,58-up)), sh, sd=(-2,-2))
        rect(im, sx+1, 60-up, sx+9, 60-up, sh[3]); rect(im, sx+4, 57-up, sx+6, 57-up, hexc('#f24c9e'))
def legs_side(im, c, step):
    p = CLOTH[c['pants']]; sh = CLOTH['shoe']
    def leg(hip, foot, ramp_, shoe, up):
        part(im, poly((hip,48),(hip+8,48),(foot+7,58-up),(foot,58-up)), ramp_, sd=(-3,0))
        part(im, poly((foot-1,56-up),(foot+6,56-up),(foot+8,58-up),(foot+8,61-up),(foot-3,61-up),(foot-3,58-up)), shoe, sd=(-2,-2))
        rect(im, foot-2, 60-up, foot+7, 60-up, shoe[3])
    far_p = [p[1],p[2],p[3],p[3]]; far_s = [sh[1],sh[2],sh[3],sh[3]]
    if step == 0: leg(21, 22, far_p, far_s, 0); leg(19, 18, p, sh, 0)
    elif step == 1: leg(21, 29, far_p, far_s, 2); leg(19, 12, p, sh, 0)
    else: leg(19, 12, far_p, far_s, 2); leg(21, 29, p, sh, 0)

# ---- body ----
def fist(im, c, x, y): part(im, oval(x, y, x+6, y+6), SKIN[c['skin']], sd=(-2,-2))
def body_front(im, c, step, back=False):
    top = CLOTH[c['top']]; under = CLOTH[c['under']]
    torso = poly((15,34),(33,34),(35,39),(34,50),(14,50),(13,39))
    part(im, torso, top, sd=(-5,-2), ld=(3,2))
    if c['hood']:
        rect(im, 14, 50, 34, 50, INK); rect(im, 14, 48, 34, 49, CLOTH['white'][1])
    elif not back:
        part(im, poly((19,35),(29,35),(27,49),(21,49)), under, sd=(-2,0), line=top[3])
    for side in (-1,1):
        dy = -2*step*side
        x = lambda v: v if side < 0 else 47-v
        part(im, poly((x(15),35),(x(11),37),(x(8),43+dy),(x(8),49+dy),(x(14),50+dy),(x(15),42)), top, sd=(-2,-3), line=top[3])
        ImageDraw.Draw(im).line([(x(14),35),(x(11),37),(x(8),43+dy),(x(8),49+dy)], fill=INK)
        rect(im, min(x(9),x(13)), 47+dy, max(x(9),x(13)), 48+dy, top[2])
        fist(im, c, min(x(7),x(13)), 49+dy)
    if c['hood']:
        if back:
            part(im, poly((13,34),(35,34),(33,40),(28,45),(20,45),(15,40)), top, sd=(-3,-4), line=top[3])
            ImageDraw.Draw(im).line([(17,36),(22,40),(26,40),(31,36)], fill=top[3])
        else:
            part(im, poly((12,34),(19,33),(24,39),(20,42),(14,39)), [top[0],top[0],top[1],top[2]], sd=(-2,-2), line=top[3])
            part(im, poly((36,34),(29,33),(24,39),(28,42),(34,39)), top, sd=(-2,-2), line=top[3])
            for x in (20,27):
                rect(im, x-1, 40, x+1, 46, top[3]); rect(im, x, 40, x, 45, CLOTH['white'][0])
def body_side(im, c, step):
    top = CLOTH[c['top']]; under = CLOTH[c['under']]
    part(im, poly((16,34),(30,34),(35,39),(35,50),(13,50),(14,39)), top, sd=(-5,-2), ld=(3,2))
    if c['hood']:
        part(im, poly((25,32),(33,33),(38,36),(39,40),(35,43),(28,39)), top, sd=(-2,-3), line=top[3])
        rect(im, 15, 48, 33, 49, CLOTH['white'][1]); rect(im, 17, 37, 17, 44, CLOTH['white'][0])
    else: rect(im, 16, 37, 18, 48, under[1])
    sw = (0, -5, 5)[step]
    part(im, poly((20,36),(28,36),(30+sw,45),(28+sw,50),(20+sw,50),(19,41)), top, sd=(-3,-2), line=top[3])
    ImageDraw.Draw(im).line([(28,36),(30+sw,45),(28+sw,50),(20+sw,50)], fill=INK)
    rect(im, 21+sw, 47, 28+sw, 48, top[2]); fist(im, c, 20+sw, 49)

# ---- heads ----
def brows_eyes(im, c, sk):
    if c['glasses']:
        for x0 in (14, 25):
            rect(im, x0, 20, x0+9, 28, INK); rect(im, x0+2, 22, x0+7, 26, hexc('#f4efff'))
            ix = x0+3 if x0 < 24 else x0+4
            rect(im, ix, 22, ix+2, 26, hexc('#4a1f16')); rect(im, ix+1, 23, ix+2, 25, INK); dot(im, [(ix,22)], hexc('#ffffff'))
            dot(im, [(x0,20),(x0+9,20),(x0,28),(x0+9,28)], sk[2])
        rect(im, 23, 22, 25, 23, INK); rect(im, 12, 22, 14, 23, INK); rect(im, 33, 22, 36, 23, INK)
        rect(im, 16, 17, 21, 18, sk[3]); rect(im, 27, 17, 32, 18, sk[3])
    else:
        for x0 in (16, 27):
            rect(im, x0, 22, x0+5, 26, hexc('#f4efff')); rect(im, x0, 21, x0+5, 21, INK); ix = x0+2 if x0 < 24 else x0+1
            rect(im, ix, 22, ix+2, 26, hexc('#2a2350')); dot(im, [(ix,22)], hexc('#ffffff'))
        if c.get('brows') == 'sharp':
            ImageDraw.Draw(im).line([(15,18),(22,20)], fill=INK, width=2); ImageDraw.Draw(im).line([(32,18),(26,20)], fill=INK, width=2)
        else:
            rect(im, 16, 19, 21, 19, INK); rect(im, 27, 19, 32, 19, INK)
def head_front(im, c):
    sk = SKIN[c['skin']]; hr = HAIR[c['hair']]
    if c['style'] == 'puffs':
        puff(im, 10, 13, 10, HAIR[c['puffs']], 3); puff(im, 38, 13, 10, HAIR[c['puffs']], 8)
    if c['style'] == 'updo': puff(im, 27, 8, 8, hr, 12)
    for x0 in (9, 33): part(im, oval(x0, 21, x0+6, 29), sk, sd=(-2,-2))
    face = poly((13,14),(17,10),(31,10),(35,14),(36,27),(33,32),(28,35),(20,35),(15,32),(12,27))
    part(im, face, sk, sd=(-3,-2), ld=(2,0))
    brows_eyes(im, c, sk)
    rect(im, 24, 28, 25, 29, sk[3]); dot(im, [(23,29)], sk[0])
    rect(im, 22, 32, 26, 32, INK); dot(im, [(21,31),(27,31)], sk[3]); rect(im, 23, 33, 25, 33, sk[0])
    if c['style'] == 'spiky':
        cap = poly((10,23),(6,17),(11,16),(6,9),(14,11),(13,3),(20,8),(23,1),(28,7),(34,2),(35,10),(43,8),(38,15),(43,19),(37,23),(35,16),(32,19),(30,14),(26,18),(23,13),(19,18),(17,14),(13,19))
    elif c['style'] == 'updo':
        cap = poly((10,26),(10,14),(15,8),(24,7),(33,8),(38,14),(38,26),(35,23),(34,16),(29,14),(22,17),(18,15),(14,19),(13,28))
    else:
        cap = poly((11,23),(11,15),(15,10),(20,8),(28,8),(33,10),(37,15),(37,23),(34,18),(30,15),(26,15),(24,12),(22,15),(18,15),(14,18))
    part(im, cap, hr, sd=(-4,-2)); speck(im, cap, hr, 30, 31)
    if c['style'] == 'puffs': rect(im, 24, 9, 24, 12, hr[3])
    if c['style'] == 'updo': ImageDraw.Draw(im).line([(13,20),(12,31),(14,34)], fill=hr[1], width=2)
def head_back(im, c):
    sk = SKIN[c['skin']]; hr = HAIR[c['hair']]
    rect(im, 20, 31, 28, 36, sk[2])
    for x0 in (9, 33): part(im, oval(x0, 21, x0+6, 29), sk, sd=(-2,-2))
    if c['style'] == 'spiky':
        cap = poly((10,29),(5,22),(11,19),(5,11),(13,12),(13,3),(20,8),(24,1),(29,7),(35,3),(35,11),(43,11),(37,18),(43,23),(37,28),(33,33),(28,30),(24,35),(19,30),(14,33))
    else:
        cap = poly((11,24),(10,19),(12,15),(16,12),(20,10),(24,10),(28,10),(32,12),(36,15),(38,19),(37,24),(34,31),(28,34),(20,34),(14,31))
    part(im, cap, hr, sd=(-4,-3)); speck(im, cap, hr, 90, 41)
    if c['style'] == 'puffs':
        puff(im, 10, 13, 10, HAIR[c['puffs']], 3); puff(im, 38, 13, 10, HAIR[c['puffs']], 8)
    if c['style'] == 'updo': puff(im, 24, 9, 9, hr, 12)
def head_side(im, c):
    sk = SKIN[c['skin']]; hr = HAIR[c['hair']]
    if c['style'] == 'puffs': puff(im, 20, 10, 5, [HAIR[c['puffs']][1],HAIR[c['puffs']][2],HAIR[c['puffs']][3],HAIR[c['puffs']][3]], 8)
    face = poly((14,13),(19,9),(31,9),(36,14),(37,26),(33,32),(27,35),(19,35),(14,32),(13,29),(10,28),(12,25),(13,22))
    part(im, face, sk, sd=(-3,-2), ld=(2,0))
    if c['style'] == 'spiky':
        cap = poly((13,19),(9,12),(16,11),(15,4),(22,8),(27,1),(30,7),(38,3),(37,11),(45,13),(39,18),(45,24),(37,25),(39,32),(32,29),(31,22),(27,20),(24,15),(20,17),(19,13))
    else:
        cap = poly((13,17),(15,11),(20,8),(30,8),(36,12),(39,19),(38,28),(34,32),(30,30),(30,21),(26,20),(24,15),(19,14))
    part(im, cap, hr, sd=(-4,-3)); speck(im, cap, hr, 34, 51)
    part(im, oval(26, 21, 32, 29), sk, sd=(-2,-2)); rect(im, 29, 24, 29, 26, sk[3])
    if c['glasses']:
        rect(im, 12, 20, 20, 28, INK); rect(im, 14, 22, 18, 26, hexc('#f4efff')); rect(im, 14, 22, 15, 26, hexc('#4a1f16')); rect(im, 14, 23, 14, 25, INK)
        rect(im, 20, 22, 28, 23, INK)
    else:
        rect(im, 15, 22, 18, 26, hexc('#f4efff')); rect(im, 14, 21, 18, 21, INK); rect(im, 15, 22, 16, 26, hexc('#2a2350'))
    rect(im, 16, 17, 21, 18, INK if not c['glasses'] else sk[3])
    rect(im, 14, 31, 17, 31, INK)
    if c['style'] == 'puffs': puff(im, 36, 14, 11, HAIR[c['puffs']], 3)
    if c['style'] == 'updo': puff(im, 36, 13, 8, hr, 12)

TALL = 70
ROWS = list(range(0,44)) + [43,43,43] + list(range(44,53)) + [52,52,52] + list(range(53,64))
TOP_ROWS = list(range(0,44)) + [43,43,43] + list(range(44,64))
def speck_cloth(im, r, n, seed):
    rnd = random.Random(seed); o = im.load()
    pts = [(x,y) for y in range(36,52) for x in range(8,40) if o[x,y] == r[1]]
    for x,y in rnd.sample(pts, min(n, len(pts))): o[x,y] = r[rnd.choice((0,2,2))]
def outline_any(im):
    w, h = im.size; a = im.copy().load(); o = im.load()
    for y in range(h):
        for x in range(w):
            if not a[x,y][3] and any(0<=x+dx<w and 0<=y+dy<h and a[x+dx,y+dy][3] for dx,dy in ((1,0),(-1,0),(0,1),(0,-1))): o[x,y] = INK
    return im
def frame(c, view, step):
    """step: 0 stand, 1 and -1 the two steps"""
    body = Image.new('RGBA', (W,H)); legs = Image.new('RGBA', (W,H)); head = Image.new('RGBA', (W,H))
    if view in ('down','up'):
        legs_front(legs, c, step); body_front(body, c, step, back=view=='up'); (head_back if view=='up' else head_front)(head, c)
    else:
        legs_side(legs, c, {0:0,1:1,-1:2}[step]); body_side(body, c, {0:0,1:1,-1:2}[step]); head_side(head, c)
    speck_cloth(body, CLOTH[c['top']], 26, 61)
    bob = 1 if step else 0
    tall = Image.new('RGBA', (W, TALL))
    for layer_, rows in ((legs, ROWS), (body, TOP_ROWS)):                               # longer torso and legs; hands and shoes keep their shape
        long = Image.new('RGBA', (W, TALL))
        for y, src in enumerate(rows): long.paste(layer_.crop((0,src,W,src+1)), (0,y))
        tall.alpha_composite(outline_any(long))
    tall.alpha_composite(outline(head), (0, bob))
    im = outline_any(tall)
    return im.transpose(Image.FLIP_LEFT_RIGHT) if view == 'right' else im
def frames(c): return {v: [frame(c, v, s) for s in (0,1,-1)] for v in ('down','up','left','right')}

if __name__ == '__main__':
    bg = (16, 14, 38, 255)
    hero = frames(HERO)
    sheet = Image.new('RGBA', (W*3, TALL*4))
    for r, v in enumerate(('down','up','left','right')):
        for i, f in enumerate(hero[v]): sheet.paste(f, (i*W, r*TALL))
    sheet.save(OUT/'sprite_sheet.png')
    for v in hero:
        seq = [hero[v][1], hero[v][0], hero[v][2], hero[v][0]]; big = []
        for f in seq:
            b = Image.new('RGBA', (W,TALL), (27,21,56,255)); b.alpha_composite(f); big.append(b.resize((W*4,TALL*4), Image.NEAREST).convert('RGB'))
        big[0].save(OUT/f'walk_{v}.gif', save_all=True, append_images=big[1:], duration=170, loop=0)
    view = Image.new('RGBA', (W*5*6, TALL*4*6), bg)
    view.alpha_composite(sheet.resize((W*3*6, TALL*4*6), Image.NEAREST))
    for i, c in enumerate((KAI, RIN)):
        view.alpha_composite(frame(c,'down',0).resize((W*6,TALL*6), Image.NEAREST), (W*3*6, i*TALL*6))
        view.alpha_composite(frame(c,'left',0).resize((W*6,TALL*6), Image.NEAREST), (W*4*6, i*TALL*6))
    view.save(OUT/'sprites_big.png')
