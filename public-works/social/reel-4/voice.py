"""Narration for the MLA reel: one clip per line, Kokoro voice af_heart (writes lines.json)."""
import json, sys, soundfile as sf
from kokoro_onnx import Kokoro
VOICE = sys.argv[2] if len(sys.argv) > 2 else "af_heart"
V = sys.argv[1] if len(sys.argv) > 1 else "."  # folder holding kokoro-v1.0.onnx and voices-v1.0.bin
k = Kokoro(f"{V}/kokoro-v1.0.onnx", f"{V}/voices-v1.0.bin")
# No MLA is named: the reel is about scores against education, not about any one person.
LINES = [
 ("hook",   "Mumbai's top-rated MLA? Tenth pass.", 0.95),
 ("score",  "Praja Foundation grades Mumbai's MLAs out of a hundred, on showing up and asking questions. Education is worth just one mark.", 1.05),
 ("top",    "The top scorer had eighty-three. The runner-up? Eighth pass.", 1.00),
 ("bottom", "And at the bottom, with twenty-eight: a graduate.", 1.00),
 ("avg",    "Graduates averaged fifty-four. Non-graduates, fifty-six.", 0.98),
 ("qs",     "But here's the bigger story. Three Assemblies ago, Mumbai's MLAs asked nearly eight thousand questions. In the same stretch now? Twenty-two hundred.", 1.05),
 ("work",   "Quality of those questions? An average of twelve, out of thirty-seven. Spending their fund? Every single one got full marks.", 1.03),
 ("rich",   "And by their own affidavits, all thirty-six are crorepatis. Twenty-five have pending criminal cases.", 1.00),
 ("cta",    "So how did your MLA score? Find out at the link in bio, and follow Mumbai Public Works.", 1.00),
]
# Words the en-us voice gets wrong: spoken from exact phonemes instead.
# Each entry: word in the text -> (stand-in spelling to phonemize, phonemes that replace it).
SAY = {"crorepatis": ("Krore-puttees", "kɹˈɔːɹpətiːz")}
def speak(text, sp):
    if not any(n in text for n in SAY):
        return k.create(text, voice=VOICE, speed=sp, lang="en-us")
    for n, (stand, _) in SAY.items(): text = text.replace(n, stand)
    ph = k.tokenizer.phonemize(text, "en-us")
    for n, (stand, exact) in SAY.items():
        if stand in text:
            got = k.tokenizer.phonemize(stand, "en-us").strip()
            assert got in ph, (stand, got, ph)
            ph = ph.replace(got, exact)
    return k.create(ph, voice=VOICE, speed=sp, lang="en-us", is_phonemes=True)
out = []
for key, text, sp in LINES:
    a, sr = speak(text, sp)
    sf.write(f"v_{key}.wav", a, sr)
    out.append({"key": key, "text": text, "dur": round(len(a) / sr, 3)})
json.dump(out, open("lines.json", "w"), indent=1)
for o in out: print(f'{o["key"]:6s} {o["dur"]:5.2f}s')
print("total speech", round(sum(o["dur"] for o in out), 1))
