# Code guide

`src/index.html` is plain HTML, CSS and JavaScript with no libraries. Pages are chosen by the address after `#` in `render()`.

| Search for | Part |
| --- | --- |
| `const units` | Lessons and question makers |
| `const screens` | Six-page video scripts |
| `function home` | Home page |
| `function setup`, `petHead`, `petBody`, `headArt`, `figure` | Helper picker and drawings |
| `function progress`, `function graduate` | Stars and graduation |
| `function adventurePlan` | Today's adventure and refreshers |
| `function cafe`, `function cafeShop` | Ice cream shop (route names still say cafe) |
| `function friendCode`, `readCode` | Friend codes |
| `function memory` | Memory match |
| `function story`, `playClip` | Read-along |

## Quest files (30 Dec)
- `src/dex.js`: names per region (`DEX`, `EGGS`, `LEGENDS`), the art (`mon`), and `REGION`/`LADDERS`.
- `src/world.js`: stats, team, Kdex, map, eggs, shop care, friend battles, tower.
- `tests/world.js` (quest features), `tests/play.js` (whole regions start to finish, `G=1,8`), `tests/buttons.js` (every button, several roles; `W=1280` for desktop). The last two are slow.

## Saved in the browser (localStorage)
`kk-pal` helper, `kk-crew` helper per grade, `kk-done` stars, `kk` skill scores, `kk-log` latest answers,
`kk-seen` recent problems, `kk-words` vocabulary, `kk-grade`, `kk-subject`, `kk-theme`,
`kk-today` adventure, `kk-last` and `kk-review` refreshers, `kk-purse` coins.

## Narration
`src/voice.json` comes from `scripts/make_voice.py`: Kokoro (Apache 2.0, voice af_heart) for audio, pocketsphinx for word timings.
That file holds the six stories and the dictionary words. To remake it after changing stories (delete `src/voice.json` first):

    pip install kokoro-onnx pocketsphinx    # also needs ffmpeg and node
    # put kokoro-v1.0.onnx and voices-v1.0.bin in models/, from
    # github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
    python3 scripts/make_voice.py          # --words redoes only the single words

Single words are cut out of "Say, word." (`scripts/say_alone.py`), because a word spoken on its own starts with an "uh".

New names that the aligner does not know go in the `add_word` list in that script.

Every other spoken line is a recording too, in `src/voice/0.js` to `63.js`, one clip per sentence. The device's voice is never used.
After changing anything the site says, add the sentence to `scripts/voice_lines.js` if it is not picked up from the lesson data, then:

    python3 scripts/build.py
    node scripts/voice_lines.js > lines.json
    python3 scripts/make_lines.py lines.json    # records only what is new
    python3 scripts/build.py && node tests/voice.js

A child's typed name is never spoken. Chimes and jingles are made in the browser by `sfx()`.

## Tests
    python3 scripts/build.py
    mkdir -p tests/out && node tests/adventure.js    # needs Playwright

## Restaurant, games, subjects
`restaurant()` draws both rooms (`diningArt`, `kitchenArt`, `BREAKS`). `fits()` decides which Play games a grade sees. The newer subjects are pushed onto `units` with `bank()` questions; `COURSES` says which units are which subject, and `SUBJECT_GAMES` holds their games. Checks: `tests/arcade.js`, `tests/subjects.js`, `tests/shop.js`.

## Learning aids (block above `hub()` in src/index.html)

`hint(q)`/`explain()` draw help from the question text; `problems()`, `facts()` (best scores in `kk-facts`), `code()` (`MAPS` are 5x5, S start, G goal, # rock) and `quizStory()` (`ASK_`, same order as `stories`). Check with `tests/learning.js`.

`room()`, `WARES`, `chairArt()`, `tableArt()` draw the shop. `figure()` draws a whole helper. `setRole()`, `parentView()`, `teacherView()`, `startPreview()` handle the "I am a" menu (`kk-role`, `kk-backup`). Tests: `tests/{shop,preview,watch,no-helper}.js`.

## Question levels
Every lesson's question maker takes a level (0, 1, 2; none means any). Banks are written easiest first, so a level is a third of the list. Check with `tests/questions.js`.

In the restaurant, move characters with SVG `transform` attributes from `requestAnimationFrame`. iPhones do not run CSS animations on an SVG inside an SVG. Check with `tests/actions.js`.
## Restaurant drawing
Both rooms are a front view, 900 by 620, floor from y 262. `sh`, `ov`, `rc` draw with the shared dark outline. Furniture is a list of items (`diningThings`, `tableThings`, `kitchenThings`) with a feet line `y` (depth order) and a `box` the helper walks round (`route`). `STATIONS` are the things to use.

## Battle
`KMON` draws the Kmons (`face3`/`blink`/`mouth` hold the three faces, `attackFx`/`hitFx` the effects), `BEASTS`, `MOVEDEX` hold creatures and moves, `LADDERS` the gyms and champion, `gymUnits()` what each gym asks; `fight()` runs a battle. Progress is in `kk-battle`. Check with `tests/battle.js`.

Graphics: the shared gradients are in the hidden `#lights` svg before `<main>`; `soft()` draws a shadow. No blur filters, so it stays light on old tablets. `scene()`, `pad()`, `island()` and `DECO` draw the quest.
- `marked()` colours answer buttons; `.go-next` pulses (tests use reduced motion so it holds still). `column()` and `BIG`/`READS` in `watch()` draw carrying and reading; new numbers or words need recording.
