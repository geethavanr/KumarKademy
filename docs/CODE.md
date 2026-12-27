# Code guide

`src/index.html` is plain HTML, CSS and JavaScript with no libraries. Pages are chosen by the address after `#` in `render()`.

| Search for | Part |
| --- | --- |
| `const units` | Lessons and question makers |
| `const screens` | Six-page video scripts |
| `function home` | Home page |
| `function setup`, `function petArt` | Helper picker and drawings |
| `function progress`, `function graduate` | Stars and graduation |
| `function adventurePlan` | Today's adventure and refreshers |
| `function cafe`, `function cafeShop` | Ice cream shop (route names still say cafe) |
| `function friendCode`, `readCode` | Friend codes |
| `function arcade` | Arcade games |
| `function story`, `playClip` | Read-along |

## Saved in the browser (localStorage)
`kk-pal` helper, `kk-crew` helper per grade, `kk-done` stars, `kk` skill scores, `kk-log` latest answers,
`kk-seen` recent problems, `kk-words` vocabulary, `kk-grade`, `kk-subject`, `kk-theme`,
`kk-today` adventure, `kk-last` and `kk-review` refreshers, `kk-purse` coins, `kk-play` and `kk-best` arcade.

## Narration
`src/voice.json` comes from `scripts/make_voice.py`: Kokoro (Apache 2.0, voice af_heart) for audio, pocketsphinx for word timings.
To remake it after changing stories:

    pip install kokoro-onnx pocketsphinx    # also needs ffmpeg and node
    # put kokoro-v1.0.onnx and voices-v1.0.bin in models/, from
    # github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
    python3 scripts/make_voice.py

New names that the aligner does not know go in the `add_word` list in that script.

## Tests
    python3 scripts/build.py
    mkdir -p tests/out && node tests/adventure.js    # needs Playwright

## Learning aids (block above `hub()` in src/index.html)

`hint(q)`/`explain()` draw help from the question text; `problems()`, `facts()` (best scores in `kk-facts`), `code()` (`MAPS` are 5x5, S start, G goal, # rock) and `quizStory()` (`ASK_`, same order as `stories`). Check with `tests/learning.js`.

`room()`, `WARES`, `chairArt()`, `tableArt()` draw the shop. `figure()` draws a whole helper. `setRole()`, `parentView()`, `teacherView()`, `startPreview()` handle the "I am a" menu (`kk-role`, `kk-backup`). Tests: `tests/{shop,preview,watch,no-helper}.js`.
