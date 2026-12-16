"""Original backing track for the reel, synthesised from scratch (no samples, no copyright).
120 BPM, A minor (Am F C G). Groove, breakdown + riser before the bottom score, impacts on the big moments."""
import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
TL = json.load(open("timeline.json"))
TOTAL = TL["total"]
L = {l["key"]: l for l in TL["lines"]}
N = int(TOTAL * SR) + SR
out = np.zeros((N, 2))
rng = np.random.default_rng(7)

def word_time(key, idx):
    l = L[key]
    text = l["text"].replace("em-pee", "MP").replace("...", "…")
    words = text.split()
    tot = sum(len(w) + 1 for w in words)
    acc = sum(len(w) + 1 for w in words[:idx])
    return l["start"] + acc / tot * l["dur"]

def lp(x, f, order=2): return sosfilt(butter(order, f, "low", fs=SR, output="sos"), x)
def hp(x, f, order=2): return sosfilt(butter(order, f, "high", fs=SR, output="sos"), x)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), x)

def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    sig = sig[: N - i]
    out[i:i + len(sig), 0] += sig * gain * (1 - max(0, pan))
    out[i:i + len(sig), 1] += sig * gain * (1 + min(0, pan))

def env(n, a, d):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)

def kick():
    n = int(0.45 * SR); t = np.arange(n) / SR
    f = 45 + 110 * np.exp(-t / 0.045)
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t / 0.22)
    s[:300] += rng.normal(0, 0.4, 300) * np.linspace(1, 0, 300)
    return np.tanh(1.6 * s)

def clap():
    n = int(0.3 * SR); s = np.zeros(n)
    for k, o in enumerate([0, 0.011, 0.022]):
        i = int(o * SR); m = n - i
        s[i:] += rng.normal(0, 1, m) * np.exp(-np.arange(m) / SR / (0.012 if k < 2 else 0.1))
    return bp(s, 900, 3500) * 0.9

def hat(open_=False):
    n = int((0.18 if open_ else 0.05) * SR)
    s = hp(rng.normal(0, 1, n), 7000, 4) * np.exp(-np.arange(n) / SR / (0.06 if open_ else 0.012))
    return s

def saw(freq, dur, detune=0.0):
    t = np.arange(int(dur * SR)) / SR
    f = freq * (1 + detune)
    return 2 * ((t * f) % 1) - 1

def tone(freq, dur):
    t = np.arange(int(dur * SR)) / SR
    return np.sin(2 * np.pi * freq * t)

midi = lambda m: 440 * 2 ** ((m - 69) / 12)
# Am F C G, one chord per bar (2 s)
CHORDS = [(57, [69, 72, 76]), (53, [65, 69, 72]), (48, [64, 67, 72]), (55, [67, 71, 74])]
BEAT = 0.5; BAR = 2.0

hook_slam = word_time("hook", 3) - 0.06 + 0.24
score_hit = word_time("score", 19) - 0.06 + 0.22
top_hit = word_time("top", 4)
bottom_hit = word_time("bottom", 5) - 0.08 + 0.24
avg_hit = L["avg"]["end"] + 0.1 + 0.22
brk0, brk1 = L["top"]["end"] - 0.3, bottom_hit - 0.24   # breakdown + riser into the bottom score
qs_hit = L["qs"]["end"] + 0.05 + 0.22
work_hit = word_time("work", 18) - 0.06 + 0.22
rich_hit = word_time("rich", 6) - 0.06 + 0.22
end_hit = L["cta"]["end"] + 0.1

def in_break(t): return brk0 <= t < brk1

# drums
t = 0.0
while t < TOTAL - 0.8:
    beat_i = int(round(t / BEAT))
    if not in_break(t):
        add(kick(), t, 0.9)
        if beat_i % 2 == 1: add(clap(), t, 0.55)
    # hats: 8ths always (lighter in breakdown), 16th fills in groove
    for k in range(2):
        tt = t + k * BEAT / 2
        g = 0.12 if in_break(tt) else (0.22 if k == 1 else 0.13)
        add(hat(open_=(k == 1 and beat_i % 4 == 3 and not in_break(tt))), tt, g, pan=0.3)
    t += BEAT

# bass, pad, pluck per bar
bar = 0
while bar * BAR < TOTAL:
    t0 = bar * BAR
    root, notes = CHORDS[bar % 4]
    # pad
    pad = sum(saw(midi(n), BAR, d) for n in notes for d in (-0.004, 0.004)) / 6
    pad = lp(pad, 1400 if not in_break(t0) else 900) * np.minimum(1, np.arange(len(pad)) / SR / 0.25) * np.minimum(1, (len(pad) - np.arange(len(pad))) / SR / 0.1)
    add(pad, t0, 0.10, pan=-0.2); add(pad, t0, 0.10, pan=0.2)
    # bass: 8th-note pulses (sustained in breakdown)
    if in_break(t0) or in_break(t0 + 1.0):
        b = lp(saw(midi(root - 12), BAR), 250) * env(int(BAR * SR), 0.05, 1.5)
        add(b, t0, 0.28)
    else:
        for k in range(8):
            if k in (0, 3, 4, 6, 7):
                d = 0.22
                b = lp(saw(midi(root - 12), d) + 0.5 * tone(midi(root - 24), d), 380) * env(int(d * SR), 0.004, 0.12)
                add(np.tanh(2 * b), t0 + k * BEAT / 2, 0.36)
    # pluck arpeggio (the hook), 16ths, groove only
    if not in_break(t0):
        pattern = [0, 1, 2, 1, 2, 0, 1, 2]
        for k in range(16):
            tt = t0 + k * BEAT / 4
            if in_break(tt) or tt > TOTAL - 1.0: continue
            n = notes[pattern[k % 8]] + 12
            d = 0.16
            s = (tone(midi(n), d) + 0.35 * tone(midi(n) * 2, d)) * env(int(d * SR), 0.002, 0.06)
            add(s, tt, 0.07, pan=(0.35 if k % 2 else -0.35))
    bar += 1

# riser into the reveal
rd = brk1 - (brk1 - 2.6 if brk1 - brk0 > 2.6 else brk0)
n = int(rd * SR); x = np.linspace(0, 1, n)
noise = rng.normal(0, 1, n)
riser = (hp(noise, 2500) * x ** 2 * 0.5 + np.sin(2 * np.pi * np.cumsum(200 + 1200 * x ** 2) / SR) * x ** 2 * 0.25)
add(riser, brk1 - rd, 0.35)

# impacts
def impact(big=1.0):
    n = int(1.6 * SR); t = np.arange(n) / SR
    boom = np.sin(2 * np.pi * np.cumsum(38 + 60 * np.exp(-t / 0.08)) / SR) * np.exp(-t / 0.55)
    crack = lp(rng.normal(0, 1, n), 5000) * np.exp(-t / 0.09)
    return np.tanh(1.8 * (boom + 0.35 * crack)) * big
for tt, g in [(hook_slam, 0.85), (score_hit, 0.55), (top_hit, 0.45), (bottom_hit, 0.9), (avg_hit, 0.6), (qs_hit, 0.8), (work_hit, 0.55), (rich_hit, 0.7), (end_hit, 0.75)]:
    add(impact(), tt, g)

# whoosh on scene changes
def whoosh():
    n = int(0.35 * SR); x = np.linspace(0, 1, n)
    return bp(rng.normal(0, 1, n), 600, 4000) * np.sin(np.pi * x) ** 2
for l in TL["lines"][1:]:
    add(whoosh(), l["s0"] - 0.17, 0.18)

# master: fade out the tail, normalise
fade = np.ones(N); fs_ = int((TOTAL - 1.4) * SR); fe = int(TOTAL * SR)
fade[fs_:fe] = np.linspace(1, 0, fe - fs_); fade[fe:] = 0
out *= fade[:, None]
out = np.tanh(out * 1.2)
out = out / np.max(np.abs(out)) * 0.9
sf.write("music.wav", out[: int(TOTAL * SR)], SR)
print("music", round(TOTAL, 2), "s; impacts at", [round(x, 2) for x in (hook_slam, score_hit, top_hit, bottom_hit, avg_hit, qs_hit, work_hit, rich_hit, end_hit)])
