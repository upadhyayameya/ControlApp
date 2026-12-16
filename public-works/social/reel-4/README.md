# Reel 4: "Mumbai's MLA report card"

A 58-second vertical reel (1080×1920, 30 fps). It opens with the `09-problem-mla-degree` carousel (education against
Praja scores), then adds three citywide scenes: questions asked by Assembly term, quality-of-questions marks against
fund marks, and what the 2024 affidavits declare.
Same voice as the other reels (Kokoro `af_heart`), no burned-in captions.

`check.cjs` checks every figure the narration states against `data/mla-profiles.js` (Praja's 1 mark of 100 for
education, #1 at 82.89 and 10th pass, #2 at 80.58 and 8th pass, #3 a postgraduate, #33 at 28.49 and a graduate,
graduates averaging 53.7 against 56.0; questions 7,955 / 4,402 / 2,056 / 2,213 and 40 sitting days; quality averaging
12.2 of 37; all 33 at 5 of 5 for the fund; all 36 declaring at least ₹1 crore; 25 of 36 declaring pending criminal
cases) and stops on a mismatch. No MLA is named or shown: the reel is about the
pattern, not about any one person.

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

Lay the voice clips at their `start` times into `voice.wav` (24 kHz mono), then process, mix and encode. Keep
`-ar 44100`: `loudnorm` otherwise writes 192 kHz audio.

```bash
ffmpeg -i voice.wav -af "aresample=44100,highpass=f=70,acompressor=threshold=0.08:ratio=3:attack=5:release=120:makeup=2,loudnorm=I=-16:TP=-1.5" -ar 44100 -ac 2 voice_proc.wav
ffmpeg -i voice_proc.wav -i music.wav -filter_complex "[1]volume=0.34[m];[m][0]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=350[md];[0][md]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.2,alimiter=limit=0.93" -ar 44100 mix.wav
ffmpeg -framerate 30 -i f/%05d.jpg -i mix.wav -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart reel.mp4
```

"crorepatis" is spoken from exact phonemes (`SAY` in `voice.py`); the en-us voice otherwise says "crore-PAH-diz".
