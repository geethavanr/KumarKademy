"""Cuts the street art (art/street/source/) into the pieces the game uses (art/street/cut/):
back.jpg (ground tiles + the three shopfronts) and one see-through PNG per prop."""
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import numpy as np, pathlib
from scipy import ndimage
here = pathlib.Path(__file__).parent
out = here / "cut"; out.mkdir(exist_ok=True)
load = lambda n: Image.open(here / "source" / n).convert("RGB")

def key(im, limit, hole=None):
    """make the magenta backdrop see-through: what touches the edge, and any enclosed patch of the same colour"""
    a = np.array(im).astype(int)
    bg = np.median(a[:12].reshape(-1, 3), axis=0)
    dist = np.sqrt(((a - bg) ** 2).sum(axis=2))
    lab, n = ndimage.label(dist < limit)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    gone = np.isin(lab, list(edge))
    lab2, n2 = ndimage.label(dist < (hole or limit * .7))
    if n2:
        size = ndimage.sum(np.ones_like(dist), lab2, range(1, n2 + 1))
        gone |= np.isin(lab2, 1 + np.flatnonzero(size > 25))
    gone = ndimage.binary_dilation(gone, iterations=1)          # takes the pink fringe with it
    return Image.fromarray(np.dstack([a, np.where(gone, 0, 255)]).astype(np.uint8), "RGBA")

# ---- props: one box per object on the sheet ----
sheet = load("03-props-flat.webp")
BOXES = dict(vend_blue=(95, 45, 450, 556), vend_red=(572, 45, 928, 556), lamp=(1066, 45, 1180, 552), bike=(1285, 285, 1715, 552),
             crates=(84, 612, 510, 868), bin=(636, 612, 848, 872), cone=(1016, 642, 1228, 874), plant=(1356, 634, 1650, 870),
             sign=(110, 972, 436, 1290), cabinet=(598, 912, 860, 1300))      # the sheet's lantern and noren are already on the ramen front
for name, box in BOXES.items():
    p = key(sheet.crop(box), 112, hole=75)      # also takes the painted drop shadow; the game draws its own
    a = np.array(p)
    lab, n = ndimage.label(a[..., 3] > 0)
    size = ndimage.sum(np.ones(lab.shape), lab, range(1, n + 1))
    a[~np.isin(lab, 1 + np.flatnonzero(size > 200)), 3] = 0
    r, g, b = (a[..., i].astype(int) for i in range(3))
    low = np.zeros(r.shape, bool); low[int(r.shape[0] * .86):] = True      # the last of the pink shadow under each object
    a[low & (r > 80) & (b > 80) & (g < 45), 3] = 0
    p = Image.fromarray(a); p.crop(p.getbbox()).save(out / f"{name}.png", optimize=True)

# ---- ground ----
tiles = load("04-ground-tiles.webp")
XS = [(19, 230), (253, 462), (485, 694), (717, 926), (948, 1157), (1180, 1389)]
YS = [(33, 436), (461, 876), (899, 1286), (1314, 1724)]
cell = lambda c, r: tiles.crop((XS[c][0], YS[r][0], XS[c][1], YS[r][1]))
W, H, TOP, KERB = 1408, 1700, 1000, 1376
back = Image.new("RGB", (W, H), (10, 8, 28))
# pavement: a column of slabs at a time, warm under the ramen shop, cool under the mart, pink under the arcade
COLS = [(4, 0), (2, 0), (1, 1), (3, 0), (2, 1), (0, 0), (4, 1), (1, 0), (5, 1)]     # which cell, left to right
for i, (c, r) in enumerate(COLS):
    back.paste(cell(c, r).resize((160, KERB - TOP), Image.LANCZOS), (i * 160 - 8, TOP))
# kerb, road, markings, crossing, manhole, drains, puddles
kerb = tiles.crop((253, 1082, 462, 1190)).resize((176, 62), Image.LANCZOS)
road = cell(0, 3).resize((176, 344), Image.LANCZOS)
for x in range(0, W, 176):
    back.paste(road, (x, H - 344)); back.paste(road.crop((0, 0, 176, 300)), (x, KERB + 40))
for x in range(0, W, 176):
    back.paste(kerb, (x, KERB))
dash = tiles.crop((253, 1488, 462, 1532))
for x in range(20, W, 260):
    if not 640 < x < 1000: back.paste(dash.resize((170, 36)), (x, 1580))
stripe = cell(3, 3).crop((68, 0, 142, 400)).rotate(90, expand=True).resize((250, 40), Image.LANCZOS)
for y in range(1460, 1700, 68): back.paste(stripe, (690, y))
def soft(piece, at, size, feather=14):
    piece = piece.resize(size, Image.LANCZOS)
    m = Image.new("L", size, 0); ImageDraw.Draw(m).ellipse((feather, feather, size[0] - feather, size[1] - feather), fill=255)
    back.paste(piece, at, m.filter(ImageFilter.GaussianBlur(feather)))
rings = cell(5, 3)
soft(rings, (130, 1470), (300, 170)); soft(rings, (1080, 1500), (300, 170)); soft(rings, (330, 1270), (190, 90)); soft(rings, (1130, 1240), (200, 96))
hole = cell(4, 3).crop((8, 45, 205, 245)); m = Image.new("L", hole.size, 0); ImageDraw.Draw(m).ellipse((8, 8, hole.width - 8, hole.height - 8), fill=255)
back.paste(hole.resize((150, 120)), (470, 1480), m.resize((150, 120)))
grate = cell(4, 2).crop((38, 225, 185, 365)).resize((84, 62), Image.LANCZOS)
back.paste(grate, (610, 1302)); back.paste(grate, (1180, 1302))

# ---- buildings: a flat shop front with its flat upper floors on top ----
upper = load("02-upper-floors-flat.webp"); plain = upper.copy()
# for a children's game: the hotel sign and the two picture windows on the arcade building become plain brick and a plain window
upper.paste(plain.crop((1872, 532, 1924, 612)).resize((52, 80)), (1872, 262))
upper.paste(plain.crop((1872, 532, 1924, 612)).resize((52, 80)), (1872, 342))
upper.paste(plain.crop((1872, 532, 1924, 612)).resize((52, 52)), (1872, 422))
window = plain.crop((1708, 636, 1830, 826))
for at, size in [((1710, 252), (122, 204)), ((1964, 252), (122, 204)), ((1964, 636), (122, 190))]:
    upper.paste(window.resize(size, Image.LANCZOS), at)
shops = load("01-shop-fronts-flat.webp"); clean = shops.copy()
# ...and the two look-alike arcade characters in the window become stars
wall = clean.crop((1760, 448, 1800, 488))
shops.paste(wall.resize((92, 92)), (1662, 468)); shops.paste(wall.resize((66, 64)), (1752, 496))
star = clean.crop((1952, 470, 2008, 565)); shops.paste(star, (1678, 468)); shops.paste(star.resize((44, 74)), (1758, 488))
fronts = Image.new("RGBA", (W, H))
# name: shop box, upper-floor box, left edge, width on the street
for shop, up, x, w in [((25, 246, 713, 843), (119, 130, 668, 961), 14, 441),
                       ((775, 246, 1515, 843), (870, 128, 1420, 961), 467, 474),
                       ((1575, 246, 2263, 843), (1622, 130, 2171, 961), 953, 441)]:
    s = shops.crop(shop); s = s.resize((w, round(s.height * w / s.width)), Image.LANCZOS)
    u = upper.crop(up); u = u.resize((w, round(u.height * w / u.width)), Image.LANCZOS)
    fronts.paste(u, (x, TOP - s.height - u.height))
    fronts.paste(s, (x, TOP - s.height))
# their light lying on the wet pavement: an upside-down, softened, rippled copy
mirror = fronts.crop((0, TOP - 330, W, TOP)).transpose(Image.FLIP_TOP_BOTTOM).filter(ImageFilter.GaussianBlur(2.2))
mirror = ImageEnhance.Brightness(mirror).enhance(1.15)
rip = np.array(mirror)
rng = np.random.default_rng(4)
for y in range(0, rip.shape[0], 4): rip[y:y + 4] = np.roll(rip[y:y + 4], int(rng.integers(-5, 6)), axis=1)
fade = np.linspace(.42, .05, rip.shape[0])[:, None]
rip[..., 3] = (rip[..., 3] * fade).astype(np.uint8)
back = back.convert("RGBA"); back.alpha_composite(Image.fromarray(rip), (0, TOP))
# the darker strip where walls meet the pavement
shade = Image.new("RGBA", (W, 60))
for y in range(60): ImageDraw.Draw(shade).line((0, y, W, y), fill=(4, 2, 16, int(170 * (1 - y / 60))))
back.alpha_composite(shade, (0, TOP))
back.alpha_composite(fronts)
back.convert("RGB").save(out / "back.jpg", quality=87, optimize=True)
