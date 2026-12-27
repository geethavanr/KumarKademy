# Kumarkademy

A free learning website for kids, grades 1 and 2 so far (math, plus grade 1 English). It runs in any browser on a computer, iPad or tablet. Not online yet.

## Run it
    python3 scripts/build.py      # writes site/index.html
Open `site/index.html` in a browser. There is nothing to install and no server.

## Where things are
| Path | What it is |
| --- | --- |
| `src/index.html` | The whole site: styles, lessons, games, everything |
| `src/voice.json` | Recorded story narration and word timings |
| `src/video-room.html` | Private page for watching recorded videos beside their scripts |
| `scripts/` | Build the site, remake the narration |
| `tests/` | Browser checks |
| `content/` | Voice lines to record, video screen pages |
| `notes-site/` | Holiday themes for the separate notes website, not pushed there |
| `docs/` | Features, code guide, decisions, to-do list |

Start with `docs/CODE.md` to change something, or `docs/TODO.md` to see what is next.
