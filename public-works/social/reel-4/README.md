# Reel 4: "Does a degree make a better MLA?"

A 35-second vertical reel (1080×1920, 30 fps), the video version of the `09-problem-mla-degree` carousel.
Same voice as the other reels (Kokoro `af_heart`), no burned-in captions.

`check.cjs` checks every figure the narration states against `data/mla-profiles.js` (Praja's 1 mark of 100 for
education, Amin Patel #1 with 82.89 and 10th pass, Aslam Shaikh #2 and 8th pass, Prakash Surve #33 with 28.49 and a
graduate, graduates averaging 53.7 against 56.0) and stops on a mismatch. In `voice.py` two names are spelt by sound
(Moomba-day-vee, Prakaash Soorvay) so the en-us voice says them right.

| file | what |
|---|---|
| `voice.py` | narration, one clip per line (writes `lines.json`) |
| `timeline.py` | lays the lines out in time (writes `timeline.json` and `timeline.js`) |
| `check.cjs` | fact checks against the MLA data |
| `reel.html` | the animation: `render(t)` draws any moment |
| `frames.cjs` | renders every frame with Playwright into `f/` |
| `music.py` | original backing track, synthesised in code |
| `caption.txt` | the post caption |

## Rebuild

Run `node check.cjs` here in the repo (it reads `../../data/mla-profiles.js`). Then, in a scratch folder holding a copy of this folder, with `kokoro-v1.0.onnx` and `voices-v1.0.bin` in `MODELS`:

```bash
python3 voice.py MODELS && python3 timeline.py
mkdir -p f && node frames.cjs "$PWD" && python3 music.py
```

Then lay the voice clips at their `start` times into `voice.wav`, and mix and encode as in `../reel-1/README.md`.
