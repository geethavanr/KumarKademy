# What is built

- **Lessons:** 21 units of 3 lessons. Video placeholder, reading, practice with new numbers each time (5 questions, easy to hard, then well done and on to the next lesson), unit quiz. A right answer moves on by itself. Word answers are read aloud one by one, lit up as they are read. Stories have a Story questions button.
- **Grades and stars:** 3 right answers in a lesson's practice earns a star. All stars in a grade gives a graduation ceremony. Grades are not locked.
- **Today's adventure:** the next lesson or a refresher (not practised for 3+ days), then a game, then 5 questions.
- **Helpers:** cat, dog, robot, boy, girl, picked per grade. Cats and dogs have fur, ears, markings and eye colour.
- **Ice cream shop:** graduated helpers relax here. Coins buy hats and decorations.
- **Friends:** grown-up check, then a shop code. Shows looks and star counts only. No chat, names or photos. A snapshot, not live.
- **Game endings:** every game has 5 rounds (or a set goal), 3 hearts, and a You win or Good try screen. Pictures are drawn by us.
- **Games by grade:** Play only shows games that fit the grade. Memory match is in Play. There is no arcade.
- **Restaurant:** a dining room and a kitchen seen from the front, fully drawn. The helper walks round furniture (also behind the counter) and uses the fridge, sink, blender, grill and ice cream machine. Things break, and a lesson question fixes them. Coins buy decorations. Graduated helpers visit.
- **Subjects (grade 1):** math, English, phonics, science, social studies, health, arts and French (French words use a French voice). Each new subject has two units and one game. Graduation still counts math and English only.
- **Admin:** unlimited coins.
- **English:** story time with recorded read-along, tap-a-word meanings, vocabulary list, Word builder, Rhyme time.
- **Learning games:** button shop, balloons, eggs, pattern train, shapes, coins.
- **For parents:** skills, latest answers, vocabulary, video scripts.
- **Help:** picture slideshow and a nudge after 12 s of no activity. Light and dark.

- **Calmer screens (28 Dec):** Learn shows one unit at a time with arrows. The restaurant shows the room, the two room buttons and three actions; decorating and friends open from a Decorate button. Arrow keys also walk.
- **Young-child pass (28 Dec):** four big pictures on Home; Quest hidden until open; subject and grade behind one button; a big Done when making a friend; Play shows six games with More; K Strips shows one tray of things at a time; stars shown without a sentence. The restaurant has wood floors, a red sofa, a rug and lamps. Checked by screenshots at phone and tablet size; not yet tried with a real child.

- **People (28 Dec):** the boy and girl are drawn in the same flat, outlined style as the pets.

## Quest rework (30 Dec, later)
- Each grade: 48 Kmons of its own (three starters, loners that never evolve, three egg Kmons, two legendaries, a mythical, a champion), eight gyms with leaders, then the champion, tower and rematches.
- New art: first forms small and cute, final forms long-limbed and grand. Potential stars per Kmon, with a floor.
- Bike after gym 1; a water Kmon carries you over water after gym 3. Treats and play in the shop (My Kmon tab). Lessons and games give XP.
- Admin: every Kmon at level 100 with full potential, every door open.
- Lists draw Kmons only when scrolled to, and hold still, so they stay quick.

## Kmon world (30 Dec)
- `#world` walkable land per grade with tall grass, trainers, gyms and a champion's tower. Weaken a wild Kmon and throw a Kmon orb to catch it.
- 64 gym Kmons and champions, each different, with three forms (`src/dex.js`). Stats and a type chart; `#kdex`, `#kteam` (six), `#versus` friend battles by code, added by a grown-up.

## Accounts and programs (30 Dec)
- Parent, student, teacher and admin accounts (off until keys are added). Parents add children or link a student's account; a teacher code can be changed; teachers can limit games. `#howto` explains each in plain words.
- English for grades 2 to 8, French for grades 4 to 8, and a French immersion starter track for grades 1 to 8.

## Grades 3 to 8 (30 Dec)
- Math for grades 3 to 8 (126 lessons, `src/grades38.js`), following the Ontario 2020 topics. No coding strand yet. English stops at grade 1.
- Kmons evolve at levels 5 and 10. Each grade has its own seven gyms and champion. Battle questions come first from lessons the child has tried; a higher grade's gym asks harder ones.
- Find my grade (`#checkup`), Hit the target (`#target`), Zap the spot (`#spot`).

## Limits today
- Progress is saved in the browser on one device. No accounts, no database.
- Videos are placeholders. Everything spoken uses the recorded story voice (brighter for praise), with chimes for right answers, a soft boop for misses and a jingle for big moments. Sound can be turned off in the Menu.
- Not yet tried on a real iPad or with a child.

## Added from research (see RESEARCH.md)

- Wrong answers show picture help; a second miss shows the answer.
- Story problems, Quick facts (one minute) and Code the path, under Menu, Games.
- Two "think about it" questions after each story.

## Added 27 December

- No helper until someone sets one up; it can be removed again.
- "I am a" menu: Student, Parent, Teacher, Admin. Parent, teacher and admin ask a grown-up question first. This is not real security.
- Admin unlocks everything with sample data and puts the child's progress back on leaving.
- Helpers have full bodies, blinking eyes and a shirt or collar colour.
- Ice cream shop is an empty room to fill: walls, floor, seats, tables, counter, lights, extras, hats. Gold is the most expensive.
- Watch the numbers move reads its captions aloud (recorded voice); fixed adding running on top of taking away.
- Start, About, Log in (no accounts yet) and Worksheets pages; Back button. Addresses: #start #home #shop #strips #about #login #worksheets.
- K Strips: comic maker that starts with one panel (add up to 8, or remove one), with characters, poses, feelings, speech bubbles, stickers, a pen and picture backgrounds (a new panel starts blank). Saved on the device only.
- Characters: dog and cat breeds, hair styles, glasses, shirt designs (some cost coins), sizes, poses and feelings.
- Parents see weak lessons with a link to each.
- **Difficulty climbs:** in a set of questions the first is an easy confidence builder, the next is harder and the third is the hardest. Unit quizzes and worksheets get harder as they go.
- **Restaurant actions:** the room is one wide rectangle. Wave, Dance and Jump for your helper; High five, milkshake, cherry and dancing together with a friend at a table. The view zooms in while they move.
- **Children's screens (27 Dec):** home with big picture tiles; a bottom bar with Home, Learn, Play, Quest and Shop; grade and subject buttons; lessons as a path of round stepping stones; questions read aloud on their own when sound is on. Progress, worksheets, roles, light or dark, About and Log in are under Grown-ups.
- **Quest: Battle Arena (28 Dec):** pick a first Kmon (our own creatures), then seven gyms and a champion for each grade. A gym is the test for one math unit and one English unit plus a few from the other subjects (grade 2: math). Seven badges; beating the champion plays the graduation. Each gym Kmon you beat joins you, with its own level and moves. Moves have types, damage and attack animations; Kmons blink, sway and breathe. Grade 2 opens after the grade 1 champion, or when the child is on grade 2. Champions: Solaris (grade 1), Aurorion (grade 2).
- Shading and shadows throughout; every game on Play has its own picture.
- After an answer: the right one turns green and the rest grey; a wrong pick greys out; the next button pulses. Watch has Bigger adding (carry the 1) and Reading (letters push together). Two-digit sum hints show the carried 1.
- **28 Dec:** single words are spoken cleanly (no "uh" first); right answers move on and the battle attacks by itself; answers are read aloud; games reworked with hearts and endings; sharper snake on phones.
- **Progress report (29 Dec):** practise next, going well and stars, with Print for the teacher.
