# Grade 8, all 2D: step 1 mock-up

One character (deep skin, pink puffs, square glasses, green hoodie) for approval. **The game does not use this yet.**

`python3 sprites.py` draws `sprite_sheet.png` (48x70 frames: stand, step, step; rows down, up, left, right), the walking GIFs and `sprites_big.png` (with Kai and Rin). `python3 make.py` draws `portrait.png` (96x112). `node shot.js` photographs `creator.html` into `step1.png`. Needs Pillow and Playwright. All art is our own.

## Kai and Rin (cut from his sheet)
`python3 cut.py` turns `source/kai-rin-sheet.webp` (made by Geethavan with an image tool) into `kai.png` and `rin.png`: 32x40 frames, 3 across (stand, step, step), rows down, up, left, right. It fixes the frames on the sheet that face the wrong way. These replace the Kai and Rin drawn by `sprites.py`. Not in the game yet.
