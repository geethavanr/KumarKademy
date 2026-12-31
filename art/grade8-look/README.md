# Grade 8 look test (31 Dec)

One character only (deep skin, pink puffs, square glasses, green hoodie), for approval. **The game does not use any of this yet.**

- Overworld: 32x48 pixel sprite, stand frame in four directions (`sprite.png`; no walking frames yet).
- Close-ups: a layered bust portrait (`portrait.svg`: hair-back, outfit, neck, ears, face, features, hair-front, hair-ties, glasses).
- Wide shot: a 3D street (`street.html`) with a flat drawing of the kid from behind (`behind.svg`).

Rebuild: `python3 draw.py && node render.js && python3 draw.py sheet` (needs Pillow, Playwright).
No third-party art; three.js (see CREDITS.md) draws the street.
