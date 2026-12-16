"""Narration for the MLA reel: one clip per line, Kokoro voice af_heart (writes lines.json)."""
import json, sys, soundfile as sf
from kokoro_onnx import Kokoro
VOICE = sys.argv[2] if len(sys.argv) > 2 else "af_heart"
V = sys.argv[1] if len(sys.argv) > 1 else "."  # folder holding kokoro-v1.0.onnx and voices-v1.0.bin
k = Kokoro(f"{V}/kokoro-v1.0.onnx", f"{V}/voices-v1.0.bin")
# Names are spelt by sound so the en-us voice says them right: Mumbadevi, Prakash Surve.
LINES = [
 ("hook",   "Mumbai's top-rated MLA? Tenth pass.", 0.95),
 ("score",  "Praja scores every MLA on showing up and asking questions. Education is worth one mark out of a hundred.", 1.03),
 ("top",    "Amin Patel of Moomba-day-vee topped the list, with eighty-three. Aslam Shaikh, eighth pass, came second.", 1.02),
 ("bottom", "At the bottom: Prakaash Soorvay of Magathane, with twenty-eight. He's a graduate.", 1.00),
 ("avg",    "Graduates averaged fifty-four. Non-graduates, fifty-six.", 0.98),
 ("cta",    "So how did your MLA score? Tag them in the comments, and follow Mumbai Public Works.", 1.00),
]
out = []
for key, text, sp in LINES:
    a, sr = k.create(text, voice=VOICE, speed=sp, lang="en-us")
    sf.write(f"v_{key}.wav", a, sr)
    out.append({"key": key, "text": text, "dur": round(len(a) / sr, 3)})
json.dump(out, open("lines.json", "w"), indent=1)
for o in out: print(f'{o["key"]:6s} {o["dur"]:5.2f}s')
print("total speech", round(sum(o["dur"] for o in out), 1))
