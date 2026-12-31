"""One picture of everyone at game size, scaled up in whole pixels, to check them."""
import pathlib, sys
from PIL import Image, ImageDraw
HERE = pathlib.Path(__file__).parent
NAMES = ['fixer','kai','rin','pip','silas','mum','dad','daigo','mika','sora','kenta','yui','goro','nao','ito','fumi','haruki','aoi','reina','clerk_man','clerk_woman','student','rider','musician','jogger','shopkeeper']
def lineup(names, cols, views, out, k=4):
    rows = (len(names)+cols-1)//cols; cw, ch = len(views)*34*k, 52*k
    im = Image.new('RGB', (cols*cw, rows*ch), (38, 33, 70)); d = ImageDraw.Draw(im)
    for i, n in enumerate(names):
        sh = Image.open(HERE/f'sprites/{n}.png'); x, y = (i % cols)*cw, (i//cols)*ch
        for j, (r, c) in enumerate(views):
            f = sh.crop((c*32, r*40, c*32+32, r*40+40)).resize((32*k, 40*k), Image.NEAREST); im.paste(f, (x+j*34*k, y+4*k), f)
        d.text((x+8, y+ch-22), n.replace('_', ' ').title(), fill=(255, 255, 255))
    im.save(out)
if __name__ == '__main__':
    lineup(NAMES, 7, [(0,0)], HERE/'lineup.png')
