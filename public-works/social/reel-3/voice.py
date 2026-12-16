"""Narration for the water reel: one clip per line, Kokoro voice af_heart (writes lines.json)."""
import json, sys, soundfile as sf
from kokoro_onnx import Kokoro
VOICE = sys.argv[2] if len(sys.argv) > 2 else "af_heart"
V = sys.argv[1] if len(sys.argv) > 1 else "."  # folder holding kokoro-v1.0.onnx and voices-v1.0.bin
k = Kokoro(f"{V}/kokoro-v1.0.onnx", f"{V}/voices-v1.0.bin")
LINES = [
 ("hook",  "One in three litres of Mumbai's water never reaches a tap.", 0.97),
 ("lost",  "That's about fourteen hundred million litres, lost every day. More than the city's entire shortfall.", 1.03),
 ("cut",   "And the ten percent water cut? Still on. Even after the lakes filled up.", 1.00),
 ("hours", "In Kalbadevi, your tap runs about an hour and a half a day. In Mulund, twenty-four hours.", 1.02),
 ("tank",  "In a slum, the same water costs seven hundred and thirty-six rupees a month. In a building, twenty-six.", 1.03),
 ("cta",   "How long does your tap run? Tell us in the comments, and follow Mumbai Public Works.", 1.00),
]
out = []
for key, text, sp in LINES:
    a, sr = k.create(text, voice=VOICE, speed=sp, lang="en-us")
    sf.write(f"v_{key}.wav", a, sr)
    out.append({"key": key, "text": text, "dur": round(len(a) / sr, 3)})
json.dump(out, open("lines.json", "w"), indent=1)
for o in out: print(f'{o["key"]:6s} {o["dur"]:5.2f}s')
print("total speech", round(sum(o["dur"] for o in out), 1))
