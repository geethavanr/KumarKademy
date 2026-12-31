"""The story creatures: 96x96 frames side by side in sprites/. Theorema: 2 asleep then 2 half-awake; the others: 2 idle.
Fixes made here: Theorema's middle tally is four strokes and a slash, each of the two seal guardians wears only its
half of the seal, and breathing is a one-pixel rise and fall."""
import pathlib
import numpy as np
from PIL import Image, ImageDraw
from cells import mask_of
HERE = pathlib.Path(__file__).parent; OUT = HERE/'sprites'; S = 96

def load(name):
    a, solid = mask_of(HERE/f'source/{name}-sheet.webp')
    return Image.fromarray(np.dstack([a, solid*255]).astype(np.uint8), 'RGBA').copy()
def figure(img, box):
    f = img.crop(box); return f.crop(f.getbbox())
def small(f, scale):
    w, h = max(1, round(f.width/scale)), max(1, round(f.height/scale))
    a = np.array(f.convert('RGBa').resize((w, h), Image.BOX).convert('RGBA')); a[:, :, 3] = np.where(a[:, :, 3] > 127, 255, 0)
    out = Image.new('RGBA', (S, S)); im = Image.fromarray(a, 'RGBA'); out.paste(im, ((S-w)//2, S-1-h), im); return out
def breathe(f):
    top, _, _, bottom = 0, 0, 0, f.getbbox()[3]; y0 = f.getbbox()[1]; cut = int(y0 + (bottom-y0)*.6)
    g = f.copy(); upper = f.crop((0, 0, S, cut)); g.paste(Image.new('RGBA', (S, cut)), (0, 0)); g.alpha_composite(upper, (0, 1)); return g
def save(name, frames):
    img = Image.new('RGBA', (S*len(frames), S))
    for i, f in enumerate(frames): img.paste(f, (i*S, 0))
    img.save(OUT/f'{name}.png')

def tally(img, x0, y0, x1, y1):
    d = ImageDraw.Draw(img); shell = img.getpixel((x0-14, (y0+y1)//2)); ink = (40, 58, 98, 255)
    d.rectangle((x0-8, y0-6, x1+8, y1+8), fill=shell)
    for k in range(4):
        x = x0 + 16 + k*25; d.rectangle((x, y0, x+9, y1), fill=ink)
    d.line((x0+2, y1-6, x1-4, y0+6), fill=ink, width=10)

def half_seal(img, cx, cy, rx, ry, keep):
    """the half that belongs to the other guardian goes dark: an empty setting"""
    px = img.load()
    for y in range(cy-ry, cy+ry+1):
        for x in (range(cx, cx+rx+1) if keep == 'left' else range(cx-rx, cx)):
            if ((x-cx)/rx)**2 + ((y-cy)/ry)**2 <= 1:
                r, g, b, al = px[x, y]; l = (r*3 + g*6 + b)//10
                px[x, y] = (22 + l//8, 18 + l//9, 46 + l//6, al)
    ImageDraw.Draw(img).line((cx, cy-ry+4, cx, cy+ry-4), fill=(255, 214, 120, 255), width=9)

def build():
    OUT.mkdir(exist_ok=True)
    t = load('theorema'); tally(t, 1133, 195, 1240, 236); tally(t, 338, 997, 444, 1038)
    asleep, awake = figure(t, (800, 0, 1600, 800)), figure(t, (0, 800, 800, 1600)); sc = awake.width/84
    a, b = small(asleep, sc), small(awake, sc); save('theorema', [a, breathe(a), b, breathe(b)])
    c = figure(load('cosmarch'), (0, 0, 800, 1600)); f = small(c, c.height/94); save('cosmarch', [f, breathe(f)])
    g = load('axiomos-paradrax')
    half_seal(g, 400, 573, 104, 88, 'left'); half_seal(g, 487, 1366, 82, 82, 'right')
    ax, pa = figure(g, (0, 0, 800, 800)), figure(g, (0, 800, 800, 1600)); sc = max(ax.height, pa.height, ax.width, pa.width)/90
    for n, fig in (('axiomos', ax), ('paradrax', pa)):
        f = small(fig, sc); save(n, [f, breathe(f)])
if __name__ == '__main__':
    build()
    names = ['theorema', 'cosmarch', 'axiomos', 'paradrax']
    ims = [Image.open(OUT/f'{n}.png') for n in names]
    big = Image.new('RGB', (S*4*4+40, S*4*4+40), (38, 33, 70))
    for i, im in enumerate(ims):
        u = im.resize((im.width*4, im.height*4), Image.NEAREST); big.paste(u, (20, 20+i*S*4), u)
    big.save(HERE/'creatures.png')
