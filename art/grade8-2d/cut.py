"""Kai and Rin's walking sprites, cut from the sheet Geethavan made (source/kai-rin-sheet.webp) and redrawn on a clean pixel grid."""
import pathlib, sys
from PIL import Image
import numpy as np
from collections import deque
OUT = pathlib.Path(__file__).parent
src = np.array(Image.open(OUT/'source/kai-rin-sheet.webp').convert('RGB')).astype(int)
K = src.shape[1] / 1408
BG = np.median(src[:, :int(100*K)].reshape(-1,3), axis=0)
ROWS = [(13,215),(223,429),(440,640),(654,853),(923,1124),(1138,1332),(1348,1538),(1555,1746)]
COLS = [(395,565),(625,785),(850,1010)]
def cell(r, c):
    """one figure, full size, with the background made clear (only what touches the edge, so dark clothes survive)"""
    y0, y1 = int((ROWS[r][0]-3)*K), int((ROWS[r][1]+3)*K); x0, x1 = int(COLS[c][0]*K), int(COLS[c][1]*K)
    a = src[y0:y1, x0:x1]; near = np.abs(a-BG).sum(2) < 30; h, w = near.shape
    out = np.zeros((h,w), bool); q = deque((y,x) for y in range(h) for x in range(w) if (y in (0,h-1) or x in (0,w-1)) and near[y,x])
    for y,x in q: out[y,x] = True
    while q:
        y,x = q.popleft()
        for v,u in ((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
            if 0 <= v < h and 0 <= u < w and near[v,u] and not out[v,u]: out[v,u] = True; q.append((v,u))
    ys, xs = np.where(~out); a = a[ys.min():ys.max()+1, xs.min():xs.max()+1]; solid = ~out[ys.min():ys.max()+1, xs.min():xs.max()+1]
    return a, solid
def shrink(a, solid, tall):
    """each new pixel takes the middle colour of the patch it covers"""
    h, w = solid.shape; s = h/tall; nw = max(1, round(w/s)); out = np.zeros((tall, nw, 4), np.uint8)
    for j in range(tall):
        for i in range(nw):
            ys, ye = int((j+.2)*s), max(int((j+.8)*s), int((j+.2)*s)+1); xs, xe = int((i+.2)*w/nw), max(int((i+.8)*w/nw), int((i+.2)*w/nw)+1)
            m = solid[ys:ye, xs:xe]
            if m.mean() >= .5: out[j,i,:3] = np.median(a[ys:ye, xs:xe][m], axis=0); out[j,i,3] = 255
    return Image.fromarray(out, 'RGBA')
def place(im, W, H):
    """feet on one line; centred on the legs and body, so big hair does not push the figure sideways"""
    a = np.array(im); low = a[int(im.height*.55):, :, 3]; xs = np.where(low.any(0))[0]; mid = (xs.min()+xs.max()+1)/2
    f = Image.new('RGBA', (W,H)); f.paste(im, (round(W/2-mid), H-1-im.height), im); return f
def other_step(f):
    """the second step: the same body with the legs swapped"""
    g = f.copy(); y = int(f.height*.74); legs = f.crop((0,y,f.width,f.height)).transpose(Image.FLIP_LEFT_RIGHT); g.paste(legs, (0,y)); return g
def build(who, first, tall):
    W, H = 32, tall+1                                       # 32x40 frames
    def fr(r, c): a, s = cell(r, c); return place(shrink(a, s, tall), W, H)
    down = [fr(first,0), fr(first,1)]; down.append(other_step(down[1]))
    up = [fr(first+1,0), fr(first+1,1)]; up.append(other_step(up[1]))
    left = [fr(first+2,0), fr(first+2,1), fr(first+2,1 if who == 'rin' else 2)]
    if who == 'rin':                                          # the sheet's last column faces the wrong way; turn it round for the second step
        left[2] = fr(first+2,2).transpose(Image.FLIP_LEFT_RIGHT)
        right = [f.transpose(Image.FLIP_LEFT_RIGHT) for f in left]
    else: right = [fr(first+3,c) for c in range(3)]
    sheet = Image.new('RGBA', (W*3, H*4))
    for r, row in enumerate((down, up, left, right)):
        for c, f in enumerate(row): sheet.paste(f, (c*W, r*H))
    return sheet, W, H      # no palette squeeze: it turned Rin's white top the colour of skin
if __name__ == '__main__':
    tall = int(sys.argv[1]) if len(sys.argv) > 1 else 39
    for who, first in (('kai',0), ('rin',4)):
        sheet, W, H = build(who, first, tall); sheet.save(OUT/f'{who}.png'); print(who, W, H)
        for r, v in enumerate(('down','up','left','right')):
            seq = [sheet.crop((c*W, r*H, (c+1)*W, (r+1)*H)) for c in (1,0,2,0)]; big = []
            for f in seq:
                b = Image.new('RGBA', (W,H), (27,21,56,255)); b.alpha_composite(f); big.append(b.resize((W*4,H*4), Image.NEAREST).convert('RGB'))
            big[0].save(OUT/f'{who}_walk_{v}.gif', save_all=True, append_images=big[1:], duration=170, loop=0)
