import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
V = "."  # folder holding kokoro-v1.0.onnx and voices-v1.0.bin
k = Kokoro(f"{V}/kokoro-v1.0.onnx", f"{V}/voices-v1.0.bin")
LINES = [
 ("hook",   "Forty-four Mumbai projects are delayed, or stalled.", 1.00),
 ("street", "Is one of them on your street?", 1.00),
 ("count",  "We tracked one hundred and sixty-four public works. Metros. Bridges. Roads. Hospitals.", 1.08),
 ("vbsl1",  "The Versova–Bandra Sea Link was meant to cost seven and a half thousand crore.", 1.05),
 ("vbsl2",  "Now? Over eighteen thousand.", 0.95),
 ("metro",  "Metro Four was due in 2021. The full line? Now, 2027.", 1.02),
 ("who",    "Every ward. Every corporator, MLA and em-pee. See who answers for your street.", 1.05),
 ("proof",  "Every number is checked, and linked to its source.", 1.03),
 ("cta",    "Follow Mumbai Public Works... and send this to someone stuck in Mumbai traffic.", 1.00),
]
out = []
for key, text, sp in LINES:
    a, sr = k.create(text, voice="af_heart", speed=sp, lang="en-us", sentence_pause=0.3, clause_pause=0.12)
    sf.write(f"v_{key}.wav", a, sr)
    out.append({"key": key, "text": text, "dur": round(len(a) / sr, 3)})
json.dump(out, open("lines.json", "w"), indent=1)
for o in out: print(f'{o["key"]:7s} {o["dur"]:5.2f}s')
print("total speech", round(sum(o["dur"] for o in out), 1))
