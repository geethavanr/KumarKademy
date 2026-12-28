"""Records every sentence from scripts/voice_lines.js into src/voice/NN.js. Kept clips are not redone.

    python3 scripts/build.py && node scripts/voice_lines.js > lines.json && python3 scripts/make_lines.py lines.json
"""
import base64, json, os, pathlib, re, subprocess, sys
from kokoro_onnx import Kokoro
import say_alone

root = pathlib.Path(__file__).resolve().parent.parent
out = root / "src/voice"
out.mkdir(exist_ok=True)
models = pathlib.Path(os.environ.get("KOKORO_DIR", root / "models"))
kokoro = Kokoro(str(models / "kokoro-v1.0.onnx"), str(models / "voices-v1.0.bin"))
pack = lambda h: int(h[:4], 16) % 64
packs = {n: {} for n in range(64)}
for n in packs:
    f = out / f"{n}.js"
    if f.exists():
        packs[n] = json.loads(f.read_text().split(",", 1)[1].rsplit(")", 1)[0])
say_alone.kokoro = kokoro
lines = json.load(open(sys.argv[1]))
# two can run at once: "make_lines.py lines.json 0 2" and "... 1 2", each writing its own files
part, parts = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (0, 1)

def save():
    for n, clips in packs.items():
        if n % parts != part:
            continue
        keep = {h: clips[h] for h in sorted(clips)}  # never drop a clip: the list may be only the new lines
        (out / f"{n}.js").write_text(f"VOICEPACK({n},{json.dumps(keep, separators=(',', ':'))});\n")

done = 0
for h, text, *lang in lines:
    if pack(h) % parts != part or h in packs[pack(h)]:
        continue
    # praise is brighter: a little quicker and higher
    happy = text.endswith("!") or re.match(r"(Yes|Yay|Level|Thank)\b", text)
    spoken = text.upper() + "." if len(text) == 1 and text.isalpha() else text
    french = lang == ["fr"]  # French words get the French voice
    audio = None
    if not french and re.fullmatch(r"[A-Za-z][A-Za-z']+\.?", text):  # one word: say it without a stray "uh"
        try:
            audio, rate = say_alone.alone(text.rstrip("."), tries=4)
        except (SystemExit, AssertionError, StopIteration):
            pass  # not in the pronunciation list: record it the plain way
    if audio is None:
        audio, rate = kokoro.create(spoken, voice="ff_siwis" if french else "af_heart", speed=0.85 if french else 1.0 if happy else 0.9,
                                    lang="fr-fr" if french else "en-us")
    tune = ["-af", "rubberband=pitch=1.08"] if happy else []
    mp3 = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-", *tune,
                          "-b:a", "32k", "-f", "mp3", "-"], input=audio.astype("float32").tobytes(),
                         capture_output=True, check=True).stdout
    packs[pack(h)][h] = base64.b64encode(mp3).decode()
    done += 1
    if done % 100 == 0:
        save()
        print(done, "recorded", file=sys.stderr, flush=True)
save()
print(done, "new,", len(lines), "sentences in all", file=sys.stderr)
