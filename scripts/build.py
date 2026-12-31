"""Puts the voice data into src/index.html and writes the finished pages to site/."""
import pathlib, shutil
root = pathlib.Path(__file__).resolve().parent.parent
(root / "site").mkdir(exist_ok=True)
HEAD = ('<!doctype html>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        '<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n')
voice = (root / "src/voice.json").read_text()
shutil.copytree(root / "src/voice", root / "site/voice", dirs_exist_ok=True) if (root / "src/voice").exists() else None
shutil.copy(root / "vendor/three.min.js", root / "site/three.min.js"); shutil.copy(root / "vendor/three.LICENSE", root / "site/three.LICENSE"); shutil.copy(root / "src/stage3d.js", root / "site/stage3d.js")
for name in ("index.html", "video-room.html"):
    page = (root / "src" / name).read_text().replace("__VOICE__", voice, 1).replace("__MATH38__", (root / "src/grades38.js").read_text(), 1).replace("__ADVENTURE38__", (root / "src/adventure38.js").read_text(), 1).replace("__ACCOUNTS__", (root / "src/accounts.js").read_text(), 1).replace("__WORDS__", (root / "src/words.js").read_text(), 1).replace("__HANDART__", (root / "src/handart.js").read_text(), 1).replace("__DEX__", (root / "src/dex.js").read_text(), 1).replace("__CITY__", (root / "src/city.js").read_text(), 1).replace("__WORLD__", (root / "src/world.js").read_text(), 1)
    (root / "site" / name).write_text(HEAD + page)
    (root / "site" / ("preview-" + name)).write_text(page)  # same page, for the private preview link
    print("built site/" + name)
