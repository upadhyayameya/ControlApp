"""Narration for the 2026 Wrapped reel: one clip per line, Kokoro voice hf_alpha, Indian English (writes lines.json)."""
import json, sys, soundfile as sf
from kokoro_onnx import Kokoro
VOICE = sys.argv[2] if len(sys.argv) > 2 else "hf_alpha"  # Kokoro voice: hf_alpha is Indian English, female
V = sys.argv[1] if len(sys.argv) > 1 else "."  # folder holding kokoro-v1.0.onnx and voices-v1.0.bin
k = Kokoro(f"{V}/kokoro-v1.0.onnx", f"{V}/voices-v1.0.bin")
LINES = [
 ("hook",    "Mumbai's 2026, wrapped.", 0.95),
 ("opened",  "Six public works opened this year.", 1.00),
 ("bellasis","The Bellasis bridge finished four months early. Yes, early.", 1.00),
 ("vidya",   "The Vidyavihar bridge opened too. It was first planned in nineteen ninety-one.", 1.03),
 ("missed",  "Six missed their 2026 deadline.", 1.00),
 ("missed2", "Two hospitals. The Monorail restart. And the Byculla bridge, on its fifth deadline.", 1.02),
 ("due",     "Five more are due by the thirty-first of December.", 1.00),
 ("bet",     "Including two metro lines. We'll check on New Year's Day.", 1.00),
 ("cta",     "Follow Mumbai Public Works to see who made it.", 1.00),
]
out = []
for key, text, sp in LINES:
    a, sr = k.create(text, voice=VOICE, speed=sp, lang="en-us")
    sf.write(f"v_{key}.wav", a, sr)
    out.append({"key": key, "text": text, "dur": round(len(a) / sr, 3)})
json.dump(out, open("lines.json", "w"), indent=1)
for o in out: print(f'{o["key"]:9s} {o["dur"]:5.2f}s')
print("total speech", round(sum(o["dur"] for o in out), 1))
