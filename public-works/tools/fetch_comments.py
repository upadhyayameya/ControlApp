#!/usr/bin/env python3
"""Fetch approved public comments and write data/comments.js.

The site owner keeps form answers in a Google Sheet. A separate tab in that Sheet holds only the
rows they approved (name, ward, message, date) and is published as CSV; its address is `publicCsv`
in data/feedback.js. This script reads that CSV, runs every row through the same word and
contact-detail check the site uses (rules in data/feedback.js), and writes the rows that pass.

A row is dropped, never edited, if it fails the check. Exits 0 without touching the file when no
CSV address is set yet, and leaves the file unchanged if the CSV can't be read.

Usage: python3 public-works/tools/fetch_comments.py [--test]
"""
import csv
import io
import json
import re
import sys
import unicodedata
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONF = ROOT / "data" / "feedback.js"
OUT = ROOT / "data" / "comments.js"


def load_conf():
    s = CONF.read_text(encoding="utf-8")
    return json.loads(s[s.index("= {") + 2: s.rindex("}") + 1])


LEET = str.maketrans({"0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s", "!": "i"})


def norm(s):
    s = unicodedata.normalize("NFKC", str(s or "")).lower().translate(LEET)
    # keep letters and combining marks (Devanagari vowel signs), everything else becomes a space
    out = "".join(ch if unicodedata.category(ch)[0] in "LM" else " " for ch in s)
    return " ".join(out.split())


def squeeze(w):
    return re.sub(r"(.)\1+", r"\1", w)


EMAIL = re.compile(r"[\w.+-]+@[\w-]+\.[\w.]+")
PHONE = re.compile(r"(?:[+(]?[0-9०-९][\s().-]?){8,}")
LINK = re.compile(r"https?://|www\.|\b[a-z0-9-]+\.(?:com|in|org|net|co|io|info|me|xyz|ly|gl)\b", re.I)


def moderate(text, conf):
    raw = str(text or "")
    if EMAIL.search(raw):
        return "email"
    if PHONE.search(raw):
        return "phone"
    if LINK.search(raw):
        return "link"
    n = norm(raw)
    words = n.split()
    bad = [norm(w) for w in conf.get("blockedWords", [])]
    bad_sq = [squeeze(w) for w in bad]
    roots = [norm(r) for r in conf.get("blockedRoots", []) if norm(r)]
    for w in words:
        sw = squeeze(w)
        if w in bad or sw in bad_sq or any(r in w or r in sw for r in roots):
            return "word"
    padded = " " + n + " "
    if any(" " + norm(p) + " " in padded for p in conf.get("blockedPhrases", [])):
        return "phrase"
    if nonsense(raw):
        return "nonsense"
    return ""


def nonsense(raw):
    """Same rule as the site: too few words, mostly symbols, long repeated runs, or shouting."""
    t = str(raw or "").strip()
    if not t:
        return False
    chars = "".join(t.split())
    letters = sum(1 for ch in chars if unicodedata.category(ch)[0] in "LM")
    latin = [ch for ch in t if ch.isascii() and ch.isalpha()]
    upper = [ch for ch in latin if ch.isupper()]
    return (len(norm(t).split()) < 3 or letters < 0.6 * len(chars) or re.search(r"(.)\1{5,}", t) is not None
            or (len(latin) > 20 and len(upper) > 0.7 * len(latin)))


def pick(row, *names):
    for k, v in row.items():
        if k and any(name in k.strip().lower() for name in names):
            return (v or "").strip()
    return ""


def parse_date(s):
    s = (s or "").strip()
    for fmt in ("%d/%m/%Y %H:%M:%S", "%m/%d/%Y %H:%M:%S", "%Y-%m-%d %H:%M:%S", "%d/%m/%Y", "%m/%d/%Y", "%Y-%m-%d"):
        try:
            return datetime.strptime(s, fmt).strftime("%Y-%m-%d")
        except ValueError:
            pass
    return ""


def self_test(conf):
    cases = [
        ("The Gokhale bridge work has been stopped for two weeks near Andheri station.", ""),
        ("Kshitij here: the drain in Grand Road is still open and scraps lie around. Chutney stall blocks the footpath.", ""),
        ("Gandhi Nagar road is full of potholes.", ""),
        ("this contractor is a ch00tiya", "word"),
        ("BMC officers are fuuuucking useless", "word"),
        ("Call me on 98200 12345 for details", "phone"),
        ("mail me at someone@example.com", "email"),
        ("see www.example.com", "link"),
        ("I will kill you", "phrase"),
        ("तो चूतिया आहे", "word"),
        ("तुम्ही भडव्या आहात", "word"),
        ("रस्त्याचे काम अजून सुरू झालेले नाही.", ""),
        ("asdf", "nonsense"),
        ("!!!!!! ?????? ###### $$$", "nonsense"),
        ("goooooooood work bmc", "nonsense"),
        ("THIS ROAD IS THE WORST IN THE WHOLE CITY", "nonsense"),
        ("The FOB at Dadar was closed on 3 Dec 2026.", ""),
    ]
    fails = 0
    for text, want in cases:
        got = moderate(text, conf)
        ok = (got == "") == (want == "")
        fails += not ok
        print(("ok  " if ok else "FAIL") + f"  {got or 'pass':6}  {text}")
    return fails


def main():
    conf = load_conf()
    if "--test" in sys.argv:
        sys.exit(1 if self_test(conf) else 0)
    url = (conf.get("publicCsv") or "").strip()
    if not url:
        print("No publicCsv address set in data/feedback.js; nothing to fetch.")
        return
    if not url.startswith("https://docs.google.com/"):
        sys.exit("publicCsv must be a docs.google.com address")
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (public-works comments)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        text = r.read().decode("utf-8-sig")
    rows = list(csv.DictReader(io.StringIO(text)))
    items, dropped = [], 0
    for row in rows:
        msg = pick(row, "message", "comment")
        name = pick(row, "name")[:40]
        ward = pick(row, "ward")
        if ward.lower().startswith("not sure"):
            ward = ""
        if not msg or len(msg) < conf.get("minLength", 10) or len(msg) > conf.get("maxLength", 1000):
            dropped += 1
            continue
        if moderate(msg, conf) or moderate(name, conf):
            dropped += 1
            continue
        items.append({"date": parse_date(pick(row, "timestamp", "date")), "name": name, "ward": ward[:12], "text": msg})
    items.sort(key=lambda c: c["date"], reverse=True)
    data = {"fetchedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "items": items}
    old = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
    body = json.dumps(data, ensure_ascii=False, indent=2)
    if old and json.loads(old[old.index("{"): old.rindex("}") + 1]).get("items") == items:
        print(f"{len(items)} comments, no change.")
        return
    OUT.write_text("/* Public comments approved by the site owner. Written by tools/fetch_comments.py; do not edit by hand. */\n"
                   "window.PUBLIC_WORKS_COMMENTS = " + body + ";\n", encoding="utf-8")
    print(f"{len(items)} comments written, {dropped} rows dropped by the check.")


if __name__ == "__main__":
    main()
