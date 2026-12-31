"""Turns every character sheet Geethavan made into game sprites in sprites/: 32x40 frames, 3 across
(stand, step, step), rows down, up, left, right. The fixes we agreed are made here, so no sheet is redrawn."""
import colorsys, pathlib, shutil
import numpy as np
from PIL import Image, ImageDraw
from cells import cells
from cut import shrink, place
HERE = pathlib.Path(__file__).parent; OUT = HERE/'sprites'
W, H = 32, 40
F = 'flip'                                                     # a picture that faces the wrong way, turned round

def three(row): return [(row, 0), (row, 1), (row, 2)]
def flip3(row): return [(row, 0), (row, 1), (row, 2, F)]
# name: (sheet, height in pixels, leg rows to swap, down [stand, step], up [stand, step], left [stand, step, step])
P = {
 'pip':        ('pip-silas',34,8, [(0,0),(0,1)], [(1,0),(1,1)], three(2)),
 'silas':      ('pip-silas',38,8, [(4,0),(4,1)], [(5,0),(5,1)], flip3(6)),
 'mum':        ('mum-dad',37,4,   [(0,0),(0,1)], [(1,0),(1,1)], three(2)),
 'dad':        ('mum-dad',39,8,   [(4,0),(4,1)], [(5,0),(5,1)], flip3(6)),
 'fixer':      ('fixer-sample',35,8, [(0,0),(0,1)], [(1,0),(1,1)], three(2)),
 'daigo':      ('daigo-mika',39,7, [(0,0),(0,1)], [(1,0),(1,1)], flip3(2)),
 'mika':       ('daigo-mika',36,8, [(4,0),(4,1)], [(5,0),(5,1)], flip3(6)),
 'sora':       ('sora-kenta',38,7, [(0,0),(0,1)], [(1,0),(1,1)], three(2)),
 'kenta':      ('sora-kenta',37,7, [(3,0),(3,1)], [(4,0),(4,1)], three(5)),
 'yui':        ('yui-goro',37,4,   [(0,0),(0,1)], [(2,0),(2,1)], three(3)),
 'goro':       ('yui-goro',37,8,   [(4,0),(4,2)], [(5,0),(5,1)], flip3(6)),
 'nao':        ('nao',36,0,        [(0,0),(0,1)], [(1,0),(1,1)], three(2)),
 'ito':        ('ito-fumi',39,8,   [(0,0),(0,1)], [(2,0),(1,1)], three(3)),
 'fumi':       ('ito-fumi',35,3,   [(4,0),(4,1)], [(5,0),(5,2)], three(6)),
 'haruki':     ('haruki-aoi',38,7, [(0,0),(0,1)], [(1,0),(1,1)], flip3(2)),
 'aoi':        ('haruki-aoi',38,7, [(3,0),(3,2)], [(4,0),None],  flip3(5)),
 'reina':      ('reina',39,4,      [(0,0),(0,1)], [(1,0),(1,1)], three(2)),
 'clerk_man':  ('ledger-ring',38,6, [(0,0),(0,1)], [(1,0),None], three(3)),
 'clerk_woman':('ledger-ring',37,6, [(4,0),(4,1)], [(5,0),None], [(6,0),(6,2),(6,2)]),
 'student':    ('student-rider',35,8, [(0,0),(0,1)], [(1,0),(1,1)], three(2)),
 'rider':      ('student-rider',37,8, [(3,0),(3,1)], [(4,0),(4,1)], three(5)),
 'musician':   ('musician-jogger',38,7, [(0,0),(0,1)], [(1,0),(1,1)], three(2)),
 'jogger':     ('musician-jogger',37,8, [(3,0),None], [(4,0),(4,1)], three(5)),
 'shopkeeper': ('shopkeeper',38,8,  [(0,0),(0,1)], [(1,0),(1,1)], three(2)),
}

_cache = {}
def sheet(name):
    if name not in _cache:
        g = cells(HERE/f'source/{name}-sheet.webp')
        _cache[name] = g
    return _cache[name]
def frame(name, ref, scale):
    a, s = sheet(name)[ref[0]][ref[1]]
    im = shrink(a, s, min(H-1, max(1, round(s.shape[0]/scale))))
    f = place(im, W, H)
    return f.transpose(Image.FLIP_LEFT_RIGHT) if len(ref) > 2 else f

def feet_middle(f):
    a = np.array(f)[-4:, :, 3]; xs = np.where(a.any(0))[0]; return (xs.min()+xs.max()+1)/2
def swap_legs(stand, step, n):
    """the other step: the same body with the legs the other way round"""
    mid = feet_middle(stand); half = 9; x0 = max(0, int(round(mid-half))); x1 = min(W, int(round(mid+half)))
    g = step.copy(); box = (x0, H-n, x1, H); g.paste(step.crop(box).transpose(Image.FLIP_LEFT_RIGHT), box); return g
def lift(stand, n, side):
    """a step drawn from standing: one foot comes off the ground"""
    mid = int(round(feet_middle(stand))); box = (mid-9, H-n, mid, H) if side == 0 else (mid, H-n, mid+9, H)
    g = stand.copy(); part = stand.crop(box); g.paste(Image.new('RGBA', part.size), box); g.alpha_composite(part.crop((0, 2, part.width, part.height)), (box[0], box[1])); return g

def recolour(f, test, change):
    a = np.array(f)
    for y, x in zip(*np.where(a[:, :, 3] > 0)):
        h, s, v = colorsys.rgb_to_hsv(*(a[y, x, :3]/255))
        if test(h*360, s, v, x, y): a[y, x, :3] = [int(c*255) for c in colorsys.hsv_to_rgb(*change(h, s, v))]
    return Image.fromarray(a, 'RGBA')

def fix_colours(name, view, f):
    if name == 'musician':   # dark red scarf: the mustard one is Pip's alone
        f = recolour(f, lambda h, s, v, x, y: 24 <= h <= 52 and s > .5 and v > .5, lambda h, s, v: (.99, .82, v*.66))
    if name == 'jogger':     # purple tracksuit
        f = recolour(f, lambda h, s, v, x, y: 155 <= h <= 215 and s > .35, lambda h, s, v: (.76, s*.8, v))
    if name.startswith('clerk'): f = armband(f, view)
    if name == 'sora': f = station_master(f, view)
    return f

def armband(f, view):
    """teal with a small gold ring, in place of the white and black one"""
    a = np.array(f); rgb = a[:, :, :3].astype(int)
    bright = (a[:, :, 3] > 0) & (rgb.min(2) > 165) & (np.ptp(rgb, axis=2) < 45); bright[:17] = 0; bright[28:] = 0
    if view == 0: bright[:, :19] = 0                           # leave the shirt collar white
    from scipy import ndimage
    lab, k = ndimage.label(bright, np.ones((3, 3)))
    if not k: return f
    ys, xs = np.where(lab == 1 + int(np.argmax(ndimage.sum(bright, lab, range(1, k+1)))))
    x0, x1, y0, y1 = xs.min(), max(xs.max(), xs.min()+2), ys.min(), max(ys.max(), ys.min()+2)
    for y in range(y0, y1+1):
        for x in range(x0, x1+1):
            if a[y, x, 3]: a[y, x, :3] = (32, 170, 160)
    cx, cy = (x0+x1)//2, (y0+y1)//2
    for dx, dy in ((0, -1), (-1, 0), (1, 0), (0, 1)):          # the ring
        if x1-x0 >= 2 or dx == 0: a[cy+dy, cx+dx] = (255, 205, 70, 255)
    a[cy, cx] = (20, 110, 110, 255)
    return Image.fromarray(a, 'RGBA')

def station_master(f, view):
    """a red scarf, and a little gold train on the cap, so nobody takes Sora for a police officer"""
    a = np.array(f); red, dark_red = (205, 40, 55), (140, 22, 45)
    def paint(x0, x1, y, c):
        for x in range(x0, x1):
            if a[y, x, 3]: a[y, x, :3] = c
    top = np.where(a[:, :, 3].any(1))[0].min(); o = top - 1
    if view == 0:
        paint(12, 21, 17+o, red); paint(12, 21, 18+o, dark_red)
        for y in range(19, 24): a[y+o, 13:15] = (*(red if y % 2 else dark_red), 255)
        a[3+o:7+o, 13:20][..., :3][a[3+o:7+o, 13:20][..., 0] > 110] = (28, 46, 86)
        for y, row in enumerate(('..gg.', '.gggg', 'ggwgg', '.k.k.')):
            for x, c in enumerate(row):
                if c != '.': a[3+o+y, 14+x] = {'g': (255, 204, 60, 255), 'w': (255, 250, 220, 255), 'k': (60, 40, 20, 255)}[c]
    if view == 1:
        paint(12, 21, 15+o, red); paint(12, 21, 16+o, dark_red)
    if view == 2:
        paint(11, 20, 17+o, red); paint(13, 20, 18+o, dark_red)
        for y, x in ((19, 17), (20, 18), (21, 19)): a[y+o, x:x+2] = (*red, 255)
    return Image.fromarray(a, 'RGBA')

def nao_wheels(f):
    """her wheels turn: the spokes move round by one notch"""
    a = np.array(f); g = a.copy(); ys, xs = np.where(a[H-14:, :, 3] > 0)
    grey = [(y+H-14, x) for y, x in zip(ys, xs) if max(a[y+H-14, x, :3])-min(a[y+H-14, x, :3]) < 30 and a[y+H-14, x, :3].mean() > 70]
    dark = np.array([28, 26, 40, 255])
    for y, x in grey:
        if (x + y) % 2 == 0: g[y, x] = dark
    return Image.fromarray(g, 'RGBA')

def build(name):
    sh, tall, legs, down, up, left = P[name]
    a, s = sheet(sh)[down[0][0]][down[0][1]]; scale = s.shape[0]/tall
    out = []
    for view, (stand_ref, step_ref) in (('down', down), ('up', up)):
        stand = frame(sh, stand_ref, scale)
        if name == 'nao': step = frame(sh, step_ref, scale); out.append([stand, step, nao_wheels(step)]); continue
        if step_ref is None: out.append([stand, lift(stand, 7, 0), lift(stand, 7, 1)]); continue
        step = frame(sh, step_ref, scale); out.append([stand, step, swap_legs(stand, step, legs)])
    row = [frame(sh, r, scale) for r in left]
    if name == 'nao': row = [row[0], row[2], nao_wheels(row[2])]
    if name == 'dad':        # no standing side view was drawn: borrow Silas's standing legs, in Dad's blue
        donor = sheet('pip-silas')[6][0]; d = place(shrink(donor[0], donor[1], 38), W, H)
        legs_only = recolour(d.crop((0, H-9, W, H)), lambda h, sa, v, x, y: v > .2 and not (15 <= h <= 30 and sa > .4), lambda h, sa, v: (.60, .65, v*.95))
        top = row[0].copy(); top.paste(Image.new('RGBA', (W, 9)), (0, H-9)); dx = int(round(feet_middle(row[0]) - feet_middle(d)))
        top.alpha_composite(legs_only, (max(0, dx), H-9), (max(0, -dx), 0)); row[0] = top
    out.append(row)
    out = [[fix_colours(name, v, f) for f in fr] for v, fr in enumerate(out)]
    out.append([f.transpose(Image.FLIP_LEFT_RIGHT) for f in out[2]])
    img = Image.new('RGBA', (W*3, H*4))
    for r, fr in enumerate(out):
        for c, f in enumerate(fr): img.paste(f, (c*W, r*H))
    return img

if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    for n in P: build(n).save(OUT/f'{n}.png')
    for n in ('kai', 'rin'): shutil.copy(HERE/f'{n}.png', OUT/f'{n}.png')
    print('cut', len(P)+2, 'people')
