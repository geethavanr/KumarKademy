"""Puts the voice data into src/index.html and writes the finished pages to site/."""
import pathlib, shutil
root = pathlib.Path(__file__).resolve().parent.parent
(root / "site").mkdir(exist_ok=True)
HEAD = ('<!doctype html>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        '<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n')
voice = (root / "src/voice.json").read_text()
import base64, json
png = lambda n: "data:image/png;base64," + base64.b64encode((root / "art/grade8-2d/sprites" / n).read_bytes()).decode()
street = (root / "src/street.js").read_text().replace("__STREET_SPRITES__", json.dumps({"kai": png("kai.png"), "rin": png("rin.png"), "me": png("fixer.png")}), 1)
shutil.copytree(root / "src/voice", root / "site/voice", dirs_exist_ok=True) if (root / "src/voice").exists() else None
shutil.copytree(root / "art/street/cut", root / "site/street", dirs_exist_ok=True)  # the street art
for name in ("index.html", "video-room.html"):
    page = (root / "src" / name).read_text().replace("__VOICE__", voice, 1).replace("__MATH38__", (root / "src/grades38.js").read_text(), 1).replace("__ADVENTURE38__", (root / "src/adventure38.js").read_text(), 1).replace("__ACCOUNTS__", (root / "src/accounts.js").read_text(), 1).replace("__WORDS__", (root / "src/words.js").read_text(), 1).replace("__HANDART__", (root / "src/handart.js").read_text(), 1).replace("__DEX__", (root / "src/dex.js").read_text(), 1).replace("__CITY__", (root / "src/city.js").read_text(), 1).replace("__WORLD__", (root / "src/world.js").read_text(), 1).replace("__STREET__", street, 1)
    (root / "site" / name).write_text(HEAD + page)
    (root / "site" / ("preview-" + name)).write_text(page)  # same page, for the private preview link
    print("built site/" + name)
