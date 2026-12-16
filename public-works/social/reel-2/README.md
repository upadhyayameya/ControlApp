# Reel 2: "Mumbai's 2026, wrapped"

A 35-second vertical reel (1080×1920, 30 fps), the video version of the `05-2026-wrapped` carousel.
Same voice as the intro reel (Kokoro `af_heart`), the same colour-blocked look as the carousel, no burned-in captions.

`geo.cjs` checks every fact the narration states against the dashboard data before anything is drawn
(the six 2026 openings, the six missed deadlines, the five due by 31 December, Bellasis's four spare months,
Vidyavihar first planned in 1991) and stops on a mismatch.

| file | what |
|---|---|
| `voice.py` | narration, one clip per line (writes `lines.json`) |
| `timeline.py` | lays the lines out in time (writes `timeline.json` and `timeline.js`) |
| `geo.cjs` | fact checks, then ward map and project dots (writes `geo.js`) |
| `reel.html` | the animation: `render(t)` draws any moment |
| `frames.cjs` | renders every frame with Playwright into `f/` |
| `music.py` | original backing track, synthesised in code |
| `caption.txt` | the post caption |

## Rebuild

Work in a scratch folder that holds a copy of this folder, with `kokoro-v1.0.onnx` and `voices-v1.0.bin`
in `MODELS`:

```bash
python3 voice.py MODELS && python3 timeline.py && node geo.cjs "$PWD"
mkdir -p f && node frames.cjs "$PWD" && python3 music.py
```

Then lay the voice clips at their `start` times into `voice.wav`, and mix and encode as in `../reel-1/README.md`.
