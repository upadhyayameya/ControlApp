# Intro reel: "Is one of them on your street?"

A 40-second vertical reel (1080×1920, 30 fps) introducing Mumbai Public Works on Instagram.
Every figure comes from the dashboard data and was checked before rendering:
164 projects, 41 delayed + 3 stalled = 44, Versova–Bandra Sea Link ₹7,502 cr → ₹18,120.96 cr,
Metro 4 due July 2021 → full line Oct 2027, 227 corporators, 36 MLAs, 6 MPs.

| file | what |
|---|---|
| `voice.py` | narration, one clip per line, Kokoro voice `af_heart` (writes `lines.json`) |
| `timeline.json` / `.js` | when each line is spoken and each scene runs |
| `geo.js` | ward map and project points, projected from `data/wards.js` and the project files |
| `reel.html` | the animation: `render(t)` draws any moment, fonts in `fonts/` |
| `frames.cjs` | renders every frame with Playwright into `f/` |
| `music.py` | original backing track, synthesised in code (no samples, no licence needed) |
| `caption.txt` | the post caption |

## Rebuild

Needs `pip install kokoro-onnx soundfile scipy`, ffmpeg, and Playwright. Put `kokoro-v1.0.onnx` and
`voices-v1.0.bin` (kokoro-onnx releases) in this folder, then:

```bash
python3 voice.py        # then rebuild timeline.json if any line changed length
node frames.cjs "$PWD"
python3 music.py
```

Mix and encode (voice compressed and normalised, music ducked under it):

```bash
ffmpeg -i voice_proc.wav -i music.wav -filter_complex "[1]volume=0.34[m];[m][0]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=350[md];[0][md]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.2,alimiter=limit=0.93" mix.wav
ffmpeg -framerate 30 -i f/%05d.jpg -i mix.wav -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart reel.mp4
```

No subtitles are burned in. "MPs" is written "em-pee" in the script so the voice says "em-pee", not "M-P-S".
