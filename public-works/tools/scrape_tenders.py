#!/usr/bin/env python3
"""Refresh data/tenders.js from BMC's own tender notice board.

    python3 tools/scrape_tenders.py            # updates data/tenders.js in place

Source: the "Tenders" list on the BMC portal (portal.mcgm.gov.in, Tenders and Quotations ->
Tenders). Each row gives the issuing department, the work, the bid number and the last date for
bids, with a link to the official tender notice (PDF). The bid number is the same ID that
Mahatenders uses, so anyone can look the tender up there.

Why not Mahatenders directly: since November 2026 the state portal (mahatenders.gov.in) shows
tender lists only after a captcha is typed in, so it cannot be read automatically. Tenders
collected from it before then are kept as history, with their source marked.

Standard library only. Each run merges with the existing file: a tender is "Open" while its
closing date has not passed (India time) and "Closed" after, so the file builds a history.
"""
import html
import json
import os
import re
import sys
import time
import urllib.request
from datetime import datetime, timedelta, timezone

BASE = "https://portal.mcgm.gov.in"
LIST_URL = BASE + "/irj/portal/anonymous/qletenders_new"
MAHATENDERS = "https://mahatenders.gov.in/nicgep/app"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "data", "tenders.js")
PREFIX = "window.PUBLIC_WORKS_TENDERS = "
IST = timezone(timedelta(hours=5, minutes=30))

WARD_ALIASES = {
    "F NORTH": "F/N", "F SOUTH": "F/S", "G NORTH": "G/N", "G SOUTH": "G/S", "H EAST": "H/E", "H WEST": "H/W",
    "K EAST": "K/E", "K WEST": "K/W", "K NORTH": "K/N", "K SOUTH": "K/S", "P NORTH": "P/N", "P SOUTH": "P/S", "P EAST": "P/E",
    "R NORTH": "R/N", "R SOUTH": "R/S", "R CENTRAL": "R/C", "M EAST": "M/E", "M WEST": "M/W",
}
WARD_RE = re.compile(r"(?<![A-Za-z])([A-T])(?:\s*[/-]\s*|\s+)?(North|South|East|West|Central|N|S|E|W|C)?\s*[-]?\s*Ward\b", re.I)


def norm_ward(*texts):
    """'Assistant Commissioner A Ward' -> 'A'; "in 'A' Ward" -> 'A'; 'in P/South Ward' -> 'P/S'."""
    for t in texts:
        t = re.sub(r"['‘’\"]([A-T](?:\s*/\s*[A-Za-z]+)?)['‘’\"]", r"\1", t or "")
        for m in WARD_RE.finditer(t):
            letter, side = m.group(1).upper(), (m.group(2) or "").upper()
            if side:
                side = {"N": "NORTH", "S": "SOUTH", "E": "EAST", "W": "WEST", "C": "CENTRAL"}.get(side, side)
                w = WARD_ALIASES.get(letter + " " + side)
                if w:
                    return w
            elif letter in "ABCDELNST":
                return letter
    return None


def get(url, tries=4):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en"})
    for i in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=90) as r:
                return r.read().decode("utf-8", "ignore")
        except Exception:
            if i == tries - 1:
                raise
            time.sleep(5 * (i + 1))


def text(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip()


def norm_id(bid, href):
    """'2026-MCGM-1334193-1' / '2026_ MCGM_1340521_1' -> '2026_MCGM_1334193_1'; GeM bids kept as they are."""
    b = re.sub(r"\s+", "", bid or "")
    m = re.search(r"(\d{4})[_-]?MCGM[_-]?(\d{5,})(?:[_-](\d+))?", b, re.I)
    if m:
        return f"{m.group(1)}_MCGM_{m.group(2)}" + (f"_{m.group(3)}" if m.group(3) else "")
    if re.match(r"^GEM/\d{4}/B/\d+$", b, re.I):
        return b.upper()
    m = re.search(r"ETH_(\d+)_", href or "")
    return ("BMC-NOTICE-" + m.group(1)) if m else None


def tender_key(tid):
    m = re.search(r"MCGM_(\d+)", tid or "")
    return "MCGM_" + m.group(1) if m else tid


TAIL = re.compile(r"[\s.,;:\-]*\(?\s*(?:gem\s*)?(?:bid\s*no|tender\s*id|tender\s*document\s*no|e-?tender\s*id|tender\s*no|gem\s*id|gem\s*bid|tender\s*code)\b.*$", re.I)


def clean_title(t):
    t = t.strip().strip("\"'“”").strip()
    short = TAIL.sub("", t).strip().rstrip(".,;:\"'“”").strip()
    return short if len(short) >= 20 else t


def scrape():
    page = get(LIST_URL)
    i = page.find('id="ct"')
    if i < 0:
        raise SystemExit("tender table not found on the BMC page (layout changed?)")
    body = page[i:page.find("</table>", i)]
    items = []
    for row in re.findall(r"<tr[^>]*>(.*?)</tr>", body, re.S):
        cells = re.findall(r"<td[^>]*>(.*?)</td>", row, re.S)
        if len(cells) < 4:
            continue
        dept = text(cells[0])
        href = re.search(r'href="([^"]+)"', cells[1])
        href = html.unescape(href.group(1)) if href else None
        if href and href.startswith("/"):
            href = BASE + href
        raw_title = text(cells[1])
        bid = text(cells[2])
        m = re.search(r"(\d{8})", cells[3])
        closing = None
        if m:
            d = m.group(1)
            closing = f"{d[:4]}-{d[4:6]}-{d[6:]}"
        else:
            try:
                closing = datetime.strptime(text(cells[3]), "%d %B, %Y").strftime("%Y-%m-%d")
            except ValueError:
                pass
        tid = norm_id(bid, href)
        if not tid or not raw_title:
            continue
        items.append({
            "id": tid,
            "title": clean_title(raw_title),
            "ref": bid if bid and re.sub(r"\s+", "", bid) != tid else None,
            "org": "BMC",
            "ward": norm_ward(dept, raw_title),
            "dept": dept,
            "unit": dept,
            "closing": closing,
            "notice": href,
            "via": "bmc",
        })
    return items


def load_previous():
    if not os.path.exists(OUT):
        return []
    s = open(OUT, encoding="utf-8").read()
    try:
        return json.loads(s[s.index(PREFIX) + len(PREFIX):].rstrip().rstrip(";")).get("items", [])
    except (ValueError, KeyError):
        return []


def main():
    now = datetime.now(IST)
    today = now.strftime("%Y-%m-%d")
    live = scrape()
    if len(live) < 20:
        sys.exit(f"only {len(live)} tenders found on the BMC page; leaving data/tenders.js unchanged")
    merged = {}
    for t in load_previous():
        t = dict(t)
        t.setdefault("via", "mahatenders")
        merged[tender_key(t["id"])] = t
    for t in live:
        k = tender_key(t["id"])
        old = merged.get(k, {})
        new = dict(old)
        new.update({key: v for key, v in t.items() if v not in (None, "")})
        if old.get("via") == "mahatenders":  # keep Mahatenders' exact ID, title and detail
            for key in ("id", "title", "published", "opening", "detail"):
                if old.get(key):
                    new[key] = old[key]
            new["via"] = "mahatenders+bmc"
        new["firstSeen"] = old.get("firstSeen", today)
        new["lastSeen"] = today
        merged[k] = new
    for t in merged.values():
        closing = (t.get("closing") or "")[:10]
        t["status"] = "Open" if closing and closing >= today else "Closed"
    items = sorted(merged.values(), key=lambda t: t.get("closing") or "", reverse=True)
    items.sort(key=lambda t: t["status"] != "Open")
    payload = {
        "source": "BMC tender notices (portal.mcgm.gov.in); earlier entries from Mahatenders (mahatenders.gov.in)",
        "sourceUrl": LIST_URL,
        "searchUrl": MAHATENDERS,
        "fetchedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ"),
        "items": items,
    }
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("// Generated by tools/scrape_tenders.py. Do not edit by hand.\n")
        f.write(PREFIX + json.dumps(payload, ensure_ascii=False, indent=0) + ";\n")
    print(f"{len(live)} on the BMC board; {sum(t['status'] == 'Open' for t in items)} open, {len(items)} total -> {os.path.relpath(OUT)}", file=sys.stderr)


if __name__ == "__main__":
    main()
