import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
SEG = {
 "a": [("We tracked one hundred and sixty-four public projects across Mumbai. So, do you know which ones are in your ward?", 1.00)],
 "b": [("Of those... forty-four are delayed, or stalled.", 0.92)],
 "c": [("Every ward. Two hundred and twenty-seven corporator seats. Thirty-six MLAs. Six em-pees. See who answers for your street!", 1.05)],
 "d": [("Now, here's one most people don't know.", 0.95), ("At its 2023 peak, Mumbai needed four thousand, one hundred and eight megawatts. Its own power plants, plus every line into the city... could deliver only three thousand, seven hundred and eighty-two.", 0.96)],
 "e": [("Nothing is estimated. Every number is checked twice, and linked to its source.", 1.00)],
 "f": [("Mumbai Public Works. Find your ward... link in bio!", 1.00)],
}
slots = {"a":(0.4,6.3),"b":(6.3,10.9),"c":(10.9,19.5),"d":(19.5,33.8),"e":(33.8,38.9),"f":(38.9,43.2)}
for s, beats in SEG.items():
    parts=[]
    for i,(t,sp) in enumerate(beats):
        a, sr = k.create(t, voice="af_heart", speed=sp, lang="en-us", sentence_pause=0.35, clause_pause=0.15)
        parts.append(a)
        if i < len(beats)-1: parts.append(np.zeros(int(sr*0.4), dtype=np.float32))
    a = np.concatenate(parts); sf.write(f"heart_{s}.wav", a, sr)
    room = slots[s][1]-slots[s][0]
    print(s, f"{len(a)/sr:5.2f}s  slot {room:4.1f}s", "OVER" if len(a)/sr > room-0.2 else "ok")
