# Reel 3: "1 in 3 litres never reaches a tap"

A 36-second vertical reel (1080×1920, 30 fps), the video version of the `08-problem-water-leaks` carousel.
Same voice as the other reels (Kokoro `af_heart`), no burned-in captions. Kalbadevi and Mulund are spoken from
exact phonemes (`SAY` in `voice.py`), since the en-us voice mispronounces them.

`check.cjs` checks every figure the narration states against `data/water.js` (34% lost, 4,100 MLD supplied
and a 500 MLD shortfall, the 10% cut from 15 May still on in November, lakes at 96.54% on 29 September,
1.53 hours a day in C ward against 24 in T ward, ₹736 against ₹26) and stops on a mismatch.
"About fourteen hundred million litres" is our estimate: 34% of 4,100 MLD, labelled as such on screen.

| file | what |
|---|---|
| `voice.py` | narration, one clip per line (writes `lines.json`) |
| `timeline.py` | lays the lines out in time (writes `timeline.json` and `timeline.js`) |
| `check.cjs` | fact checks against the water data |
| `reel.html` | the animation: `render(t)` draws any moment |
| `frames.cjs` | renders every frame with Playwright into `f/` |
| `music.py` | original backing track, synthesised in code |
| `caption.txt` | the post caption |

## Rebuild

Run `node check.cjs` here in the repo (it reads `../../data/water.js`). Then, in a scratch folder holding a copy of this folder, with `kokoro-v1.0.onnx` and `voices-v1.0.bin` in `MODELS`:

```bash
python3 voice.py MODELS && python3 timeline.py
mkdir -p f && node frames.cjs "$PWD" && python3 music.py
```

Then lay the voice clips at their `start` times into `voice.wav`, and mix and encode as in `../reel-1/README.md`.
