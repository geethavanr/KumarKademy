"""Finds every figure on a sheet: rows first, then the three columns. Shared by cut_all.py."""
import numpy as np
from PIL import Image

def mask_of(path):
    a = np.array(Image.open(path).convert('RGB')).astype(int)
    bg = np.median(a[:, :100].reshape(-1, 3), axis=0)
    near = np.abs(a - bg).sum(2) < 17
    from scipy import ndimage
    lab, _ = ndimage.label(near)                       # only background that touches the edge is cleared
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    solid = ~np.isin(lab, list(edge))
    hole, m = ndimage.label(solid & (np.abs(a - bg).sum(2) < 9))      # background seen through a gap
    big = ndimage.sum(np.ones_like(solid), hole, range(1, m + 1))
    solid &= ~np.isin(hole, [i + 1 for i in range(m) if big[i] > 80])
    lab, n = ndimage.label(solid)                      # drop specks
    size = ndimage.sum(solid, lab, range(1, n + 1))
    return a, np.isin(lab, [i + 1 for i in range(n) if size[i] > 60])

def runs(v, gap):
    out = []
    for i in np.where(v)[0]:
        if out and i - out[-1][1] <= gap: out[-1][1] = i
        else: out.append([i, i])
    return out

def cells(path):
    a, solid = mask_of(path)
    rows = [r for r in runs(solid.sum(1) > 0, 3) if r[1] - r[0] > 60]
    out = []
    for y0, y1 in rows:
        cols = [c for c in runs(solid[y0:y1 + 1].sum(0) > 0, 12) if c[1] - c[0] > 30]
        col_count = solid[y0:y1 + 1].sum(0)
        while len(cols) < 3:                           # figures that touch: cut the widest run at its thinnest places
            i = max(range(len(cols)), key=lambda k: cols[k][1] - cols[k][0]); x0, x1 = cols[i]
            n = 4 - len(cols); w = x1 - x0; edges = [x0]
            for k in range(1, n):
                lo = x0 + int(w * (k / n - .08)); edges.append(lo + int(col_count[lo:x0 + int(w * (k / n + .08))].argmin()))
            edges.append(x1); cols[i:i + 1] = [[a0, a1] for a0, a1 in zip(edges, edges[1:])]
        row = []
        for x0, x1 in cols:
            s = solid[y0:y1 + 1, x0:x1 + 1]; ys = np.where(s.any(1))[0]
            row.append((a[y0 + ys[0]:y0 + ys[-1] + 1, x0:x1 + 1], s[ys[0]:ys[-1] + 1]))
        out.append(row)
    return out
