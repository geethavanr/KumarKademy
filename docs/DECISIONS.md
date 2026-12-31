# Decisions so far

- A website only, not an app store app. Works on laptop, iPad and tablet.
- Free for families. Making money is not the main goal; he wants something kids remember learning from.
- Possible later income: paid school tracking, optional parent extras, donations or grants, YouTube video lessons.
- Kids' safety: no chat, no names or photos between friends, a grown-up approves. No real money in games.
- Database idea: SQL, likely Supabase (free tier with logins). Store as little as possible: random ID, helper, stars. Parents hold the login.
- He records the videos on his iPad and may record voice lines.
- Name is written KumarKademy. Logo: two Ks (content/logo.svg).
- Comics are called K Strips. Sharing, when accounts exist, needs a teacher's approval (to stop bullying). Friends need a parent's approval. Teachers approve only students.
- Simple drawn icons, not emojis, for buttons and menus. Keep screens uncluttered and easy to get around.
- The shop is a restaurant (27 Dec): bigger, walk around, dining room and kitchen, things to repair with lesson questions.
- Right answers move on by themselves; lessons end after 5 questions; games have hearts and an ending (28 Dec).
- 28 Dec: no arcade. Every game must teach something; learning is the fun, not a ticket to it. Memory match stays, in Play. Play only shows games for the child's grade.
- Every spoken line uses the recorded story voice, never the device voice.
- Questions should be at least a little challenging (27 Dec): no answers that give themselves away, wrong answers close to the right one, and each set climbs from easy to hardest.
- Take ideas from Prodigy (27 Dec), but with original art and nothing locked behind payment. The restaurant is seen diagonally.
- Everything must be super kid friendly (27 Dec): big pictures, few words, read aloud. There is no drop-down menu for children; grown-up pages sit behind the Grown-ups button.
- He likes a battle option that opens after a certain grade (27 Dec). On 28 Dec he asked for quests and battles to wait for an older grade and left the grade to Claude: both now open after grade 2 is finished.
- Look and feel (28 Dec): far less clutter, so a child understands a screen at a glance. He wants the shop much tidier, and cute animation, easy moving and player friendliness like Poptropica and Club Penguin (inspiration only, original art).
- Characters (28 Dec): he found big eyes and the old pets creepy. Cute, flat, clean-outline comic style (Bitstrips as inspiration), with dogs and cats that look like real dogs and cats. A customisable person is wanted too.
- Graphics (27 Dec): he wants depth and shadows but light on memory. Pictures instead of small line icons for games. The helper shown on the home page is the child's own pet.
- Answer feedback (27 Dec): green/grey buttons, pulsing next button, pictures for carrying and reading.
- 28 Dec: art should look like professional children's animation, detailed and properly drawn, never plain rectangles and circles. Club Penguin is the reference for rooms (front view, walk and use things), Pokemon for battles.
- 28 Dec: battles need no age limit; each grade fights at its own level up to its own legendary. Sparkle Quest still opens after grade 2.
- 28 Dec: no emojis as pictures; draw them.
- 28 Dec: the friends made in the Battle Arena are the ones you battle with.
- 28 Dec: the circle-creature Sparkle Quest is retired (he found it less cool than the arena). Friends are made and levelled up in the Battle Arena. The old quest is in git history before this change.
- 28 Dec: creatures are called Kmons. They take inspiration from Pokemon and Digimon but must be original designs.
- 28 Dec: Kmons redrawn in a monster-battle cartoon style (flat colour, hard shadow, dark outline). Each needs its own body, eyes and mouth. Never one shared face, and no lashes.
- 28 Dec: Kmons have happy, hurt and fainted faces (X eyes). Attacks are layered, glowing effects. Anime and monster games are inspiration only; no art is copied or downloaded.
- 28 Dec: Quest is the Battle Arena, progressing like gyms then a champion; finishing the champion is finishing the grade, with a graduation. The number of gyms fits the units (seven). How gyms relate to lessons and tests is still to be discussed.
- 28 Dec: Learn holds reading and practice (under each subject); Play holds only games. Quest is its own tab, not also in Play.
- 28 Dec: every activity ends, with a score, the questions missed, and a button to what is next. A right answer in Quest attacks by itself.
- 28 Dec: the boy and girl helpers have a picture-based maker (hair, face, extras, outfits), drawn by us; some looks open from grade 2.
- 29 Dec: aim to be clearly better than Prodigy. Free for families, never nag a child to upgrade, learning is the fun. Schools pay for extras later.
- 29 Dec: friend actions in the shop play as close-up scenes using the shop's own food.

## Quest story (30 Dec)
- Number Energy runs the world and the Muddler is scrambling it. The player is a Fixer. Each grade is a region with its own gyms and champion. He liked this; details are still to be written with him.
- Quests should feel like the Pokemon games he grew up on (Black), with our own art, names and story.
- Older children's stronger Kmons are fine in friend battles; mixed grades get a level cap.

## 30 Dec
- He asked for grades 1 to 8, evolutions, and questions that come from what was learned. Battle perks come later.
- Admin stays selectable in the role menu for now. Real accounts must restrict it on the server.

## 30 Dec, afternoon: what Geethavan asked after playing it
- Gym battles play as the old ones did: one Kmon to beat, sized to your level.
- Every Kmon needs its own look; each evolution clearly different. The wildest designs belong to legendaries. Nothing floats round a Kmon. He likes the names.
- Kmons are shown on Team and in the Kdex, not sprinkled elsewhere. Hatched eggs leave the egg list. Duplicates can be caught.
- The map is a journey: home, route, city with its gym, and so on to the champion, with a lane back home. Routes look different from each other. Bike and map buttons sit in the corner; messages sit at the bottom.

## 30 Dec, voice call
- A wild Kmon arrives with an animation: rustling grass, "!", flashes, shutters.
- Kmons should look more expensive: soft gradients, finer tinted lines, a ground shadow.
- No walking on water unless a water Kmon on the team carries you.
- Houses can be entered, with a door transition. Some are locked: "Nobody's home."
- Nicer trees. Trainers need real walking animation. He likes the player's walk, so leave it.
- Kmons looked like a child drew them. Draw each by hand, with more complex designs and more kinds of animals (Infernyx line: monkeys). First twelve done in `art/starter-samples/draw.py`; the rest still use the old generator until he likes these.
- No Kmon orb: it copies Pokemon. A wild Kmon is befriended by answering questions and sharing treats.
- People are solid. A trainer who sees you in a straight line walks up. Running away returns you to the map.
- Wants gameplay about as deep as the first Pokemon games, with more complex things on top.
- 30 Dec, later: story per grade with the legend shown sealed at the start and the villain holding the key; routes and cities are separate areas with checkpoints; houses are real buildings with a button to go in and funny "nobody's home" lines; trainers only see the way they face; Save button; Bag with treats and repel bought with winnings; grade 1-2 battle questions short and easy; water Kmons only in water.
- Then built: Cozy Cafe (nap, one free snack per right answer, berries heal in battle) replaces the Kmon Centre; helper is boy, girl or robot with matching parents; home has mum and dad and decorating bought with coins, and a new journey starts inside it; a rival in every story; gym interiors; a faster foe strikes first.
- Still to build: more rooms at home (kitchen), moving the shop into home, the rest of the hand-drawn Kmons.

## 31 Dec: grade 8 look
- Grade 8 is the Japan theme: night city, anime crime-drama mood, cel-shaded. Grades 1–7 stay as they are.
- (replaced the same day, see below) The grade 8 player wears a dark bomber jacket (trimmed in their chosen colour), school shirt and tie, and stands arms crossed. Tough poses are fine; no weapons or tattoos.
- He may send finished character art from Gemini later.
- Grade 8 is a full redesign, not an outfit: its own taller characters (`src/city.js`), rival Kai, gym 1 leader Rin, a night city map, and drama-style cutscenes (wide shot, two-shot, close-ups, subtitles) modelled on the filming of a clip he shared. No models, lines or logos copied: the clip showed no licence. No cigarettes (kids' game).
- Later the same day: grade 8 cutscenes are real low-poly 3D, early-2000s console style (`src/stage3d.js`, three.js in `vendor/`), built in the browser from the player's choices, only for cutscenes. No Kmons in 3D. Walking about is 2D handheld-era pixel sprites (`cityWalker` in `src/city.js`). The people and street are our own shapes.

## 31 Dec: grade 8 step 1, one saved look
- One saved look (`pal`) is turned into a "recipe" (`recipeOf` in `src/city.js`). The walking sprite, the dress-up preview and the 3D cutscene are all built from it.
- No boy or girl choice any more (this replaces the 30 Dec "boy, girl or robot"): "Kid" or "Robot". Every hairstyle and outfit is open to everyone. Old saves are converted; the old value is kept as `oldKind` and not read. Inside the code a kid is still `kind:'boy'`; NPC presets may still say `girl`.
- Sprites are 32x48 (16x32 is superseded), scaled by whole device pixels.
- Kai and Rin stay early-20s mentors; only their styling gets friendlier. The player always reads as a kid.
- Hearing aid added. CREDITS.md added.
- Next, one step at a time: 2D layers and palettes, 3D mapping, polish.

## 31 Dec: grade 8 art direction (pivot after step 1)
- He hates how step 1 looks. The plumbing stays (one saved look, no boy/girl gate, migration). No new hairstyles, outfits or accessories until the look is approved.
- New direction: 32x48 sprites for play; 2D layered bust portraits for dialogue and cutscene close-ups; 3D only for wide shots (no close-up faces, no procedural 3D characters up close), or dropped. Muted Y2K palette, same proportions everywhere.
- One test character is in `art/grade8-look/` waiting for his approval. The game has not changed.

## 31 Dec: grade 8 goes all 2D (replaces the 3D and pivot entries above)
- No 3D or pseudo-3D anywhere. `stage3d.js`, three.js and the 3D look test are removed (they are in git history). Cutscenes use the 2D street and sprites until the new dialogue scenes are built.
- Target: his preview sheet and prompt. Flat top-down tile map with grid movement in four directions (no isometric, no perspective city); DS-era pixel sprites, 3 frames by 4 directions; pixel bust portraits with teen proportions; Gen 5 style animated battles; rainy neon night, kid-safe. Original art only: no Pokémon labels, balls, or other company's assets.
- Order, one approval at a time: (1) creator with one character, (2) walkable street with Kai and Rin, (3) a dialogue scene, (4) one maths substory stop. He approves the look at step 1 before other options are drawn.
- Step 1 mock-up is in `art/grade8-2d/` (`make.py`, `creator.html`). The game does not use it yet.
- 31 Dec, 5 p.m.: sprites should look like the ones in his preview picture: black hair with textured pink puffs, big black glasses, chunky hoodie, dark thick outline. Redrawn at 48x70 in `art/grade8-2d/sprites.py` (bigger than 32x48, to match the picture).
- 31 Dec, 5:07 p.m.: overworld sprites are Gen 5 DS type, about 32x40, big head and short body, not tall adults. Kai: spiky silver hair, purple suit jacket. Rin: dark messy updo, white top, open dark jacket. Both now cut from the sheet he sent (`cut.py`). The player sprite still needs to be redone at this size to match.
- 31 Dec, 5:17 p.m.: story only for now, no building. The revised story is in `GRADE8_STORY.md`. A first try at the neon street is parked on branch `parked-neon-street`, not reviewed and not published.
- 31 Dec: Ledger Ring armbands are teal with a small gold ring (the white and black one looked like a wartime uniform). Recolour `ledger-ring-sheet.webp` when cutting; do not regenerate it.
- 31 Dec: when cutting, the street musician's scarf becomes dark red (the mustard scarf is Pip's alone) and the jogger's tracksuit becomes purple.
- 31 Dec: after the creatures, talk about cutting the sheets and making the first street walkable, before drawing more.
- 31 Dec: Theorema approved for cutting. Fix the middle tally on its shell (7 strokes; a tally group is 4 plus the slash) and keep the breathing movement to 1-2 pixels.
- 31 Dec: every character in the Grade 8 story is drawn. When cutting, give Axiomos the left half of the seal and Paradrax the right half (both were drawn wearing a whole one), and add the slight breathing movement.
- 31 Dec, evening: sprites cut and the first neon street built (walking and talking). The player is the green-hoodie Fixer as a stand-in until the character maker draws in this style. Not published; waiting for Geethavan to see it.
- 31 Dec, street art: shops and objects are never drawn in code. Geethavan makes picture sheets with his AI image tool; art/street/prepare.py cuts them into a backdrop (flat shop fronts with upper floors, ground tiles) and one picture per prop. This is the template for every location.
- 31 Dec, view rule (also in CLAUDE.md): flat front walls, objects show front plus a little top, top-down ground; never side faces, isometric or diagonal.
- 31 Dec, kept child-safe and original: painted out a love-hotel sign, suggestive neon window shapes and two arcade characters that looked like Pac-Man and Space Invaders characters.
