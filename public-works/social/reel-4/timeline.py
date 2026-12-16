"""Lay the narration lines on a timeline: a scene opens 0.2 s before its line and closes 0.1 s after it."""
import json
lines = json.load(open("lines.json"))
GAP = {"hook": 0.7, "score": 0.5, "top": 0.5, "bottom": 0.6, "avg": 0.6, "qs": 0.7, "work": 0.6, "rich": 0.7, "cta": 0.3}  # extra hold after these lines
t, out = 0.0, []
for l in lines:
    s0 = t; start = s0 + (0.25 if not out else 0.2); end = start + l["dur"]
    s1 = end + 0.1 + GAP.get(l["key"], 0.15)
    out.append({**l, "start": round(start, 3), "end": round(end, 3), "s0": round(s0, 3), "s1": round(s1, 3)})
    t = s1
out[-1]["s1"] = round(out[-1]["end"] + 1.6, 3)
tl = {"total": out[-1]["s1"], "lines": out}
json.dump(tl, open("timeline.json", "w"), indent=1)
open("timeline.js", "w").write("window.TL=" + json.dumps(tl) + ";\n")
print("total", tl["total"])
