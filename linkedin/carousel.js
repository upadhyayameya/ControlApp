// Carousel maker: a swipeable LinkedIn "document" post built from the topic's story.
// Slides are 1080 × 1350 SVG (LinkedIn's portrait size), rasterised to JPEG and packed
// into a PDF here in the browser, with no library. Relies on app.js globals.
{
const { $, esc, store, toast, log, topic, obj, engList, used, draw, col, lc } = window.EPS;
const CW = 1080, CH = 1350, CP = 84;
const C = { deep: "#00463c", lime: "#e6f5c8", limeInk: "#21400e", coral: "#ff6f59", ink: "#12201c", mute: "#4d5d58", line: "#dfe6e3", panel: "#f4f7f5", blue: "#257de0", white: "#ffffff" };
const LETTERS = ["A", "B", "C", "D"];

// Rough text wrap for SVG: Arial/Inter average glyph width is about 0.53 em.
function wrapPx(s, fs, width, max = 99, k = 0.48) {
  const per = Math.max(8, Math.floor(width / (fs * k))), words = String(s).split(/\s+/), L = [""];
  words.forEach((w) => { const t = (L.at(-1) + " " + w).trim(); if (t.length > per && L.at(-1)) L.push(w); else L[L.length - 1] = t; });
  if (L.length > max) { L.length = max; L[max - 1] = L[max - 1].replace(/\s*\S*$/, "") + "…"; }
  return L;
}
function textBlock(s, x, y, fs, width, o = {}) {
  const lines = wrapPx(s, fs, width, o.max, (o.w || 400) >= 600 ? 0.53 : 0.48), lh = fs * (o.lh || 1.25);
  const svg = lines.map((l, i) => `<text x="${x}" y="${y + i * lh}" font-size="${fs}" font-weight="${o.w || 400}" fill="${o.fill || C.ink}"${o.anchor ? ` text-anchor="${o.anchor}"` : ""}>${esc(l)}</text>`).join("");
  return { svg, h: lines.length * lh };
}
const ICON = {
  drop: (x, y, s, c) => `<path transform="translate(${x},${y}) scale(${s})" d="M.5 0C.5 0 .14 .44 .14 .64A.36 .36 0 0 0 .86 .64C.86 .44 .5 0 .5 0Z" fill="${c}"/>`,
  bolt: (x, y, s, c) => `<path transform="translate(${x},${y}) scale(${s})" d="M.6 0L.16 .58H.46L.38 1L.84 .38H.54L.64 0Z" fill="${c}"/>`,
  sun: (x, y, s, c) => `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * 0.3}" fill="${c}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = (a * Math.PI) / 180, cx = x + s / 2, cy = y + s / 2; return `<line x1="${cx + Math.cos(r) * s * 0.38}" y1="${cy + Math.sin(r) * s * 0.38}" x2="${cx + Math.cos(r) * s * 0.48}" y2="${cy + Math.sin(r) * s * 0.48}" stroke="${c}" stroke-width="${s * 0.07}" stroke-linecap="round"/>`; }).join("")}`,
  dot: (x, y, s, c) => `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * 0.4}" fill="${c}"/>`,
};

function frame(inner, o = {}) {
  const dark = o.dark, bg = dark ? C.deep : C.white, no = o.no, total = o.total;
  const name = ($("seriesName").value.trim() || "Energy in everyday things"), ep = `#${log().length + 1}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CW}" height="${CH}" viewBox="0 0 ${CW} ${CH}" font-family="Inter, Arial, Helvetica, sans-serif">
<rect width="${CW}" height="${CH}" fill="${bg}"/>
<text x="${CP}" y="${CP + 10}" font-size="26" font-weight="600" fill="${dark ? C.lime : C.deep}">${esc(name)} · ${esc(ep)}</text>
<text x="${CW - CP}" y="${CP + 10}" font-size="26" font-weight="600" fill="${dark ? C.lime : C.mute}" text-anchor="end">${no} / ${total}</text>
<rect x="${CP}" y="${CP + 34}" width="${(CW - 2 * CP) * no / total}" height="6" rx="3" fill="${dark ? C.lime : C.deep}"/>
<rect x="${CP + (CW - 2 * CP) * no / total}" y="${CP + 34}" width="${(CW - 2 * CP) * (1 - no / total)}" height="6" rx="3" fill="${dark ? "#1d5c52" : C.line}"/>
${inner}
${o.swipe !== false ? `<text x="${CW - CP}" y="${CH - CP + 10}" font-size="30" font-weight="700" fill="${dark ? C.lime : C.deep}" text-anchor="end">${o.swipe || "Swipe"} →</text>` : ""}
<text x="${CP}" y="${CH - CP + 10}" font-size="22" fill="${dark ? "#a9c7bf" : C.mute}">${esc((o.foot || "").length > 56 ? o.foot.slice(0, 55).replace(/\s*\S*$/, "") + "…" : (o.foot || ""))}</text>
</svg>`;
}

function slides() {
  const t = topic(), s = t.story, a = obj(), eng = engList()[0], F = used(), W = CW - 2 * CP, out = [], cur = EPS.cur;
  if (!s) return out;
  const q = s.quiz;
  // 1. Quiz cover
  out.push({ id: "quiz", label: "Guess first", make: (no, total) => {
    let y = 260, g = "";
    g += `<text x="${CP}" y="${y}" font-size="34" font-weight="700" fill="${C.coral}">QUICK QUIZ · ${esc(t.label.toUpperCase())}</text>`; y += 80;
    const qfs = wrapPx(q.q, 60, W, 99, 0.53).length > 4 ? 50 : 60, h = textBlock(q.q, CP, y, qfs, W, { w: 700, fill: C.white, lh: 1.15, max: 6 }); g += h.svg; y += h.h + 30;
    q.options.forEach((op, i) => { g += `<rect x="${CP}" y="${y}" width="${W}" height="96" rx="18" fill="#0c5a4e" stroke="#2d7a6c" stroke-width="2"/><circle cx="${CP + 58}" cy="${y + 48}" r="30" fill="${C.lime}"/><text x="${CP + 58}" y="${y + 59}" font-size="32" font-weight="700" fill="${C.limeInk}" text-anchor="middle">${LETTERS[i]}</text><text x="${CP + 112}" y="${y + 60}" font-size="38" font-weight="600" fill="${C.white}">${esc(op)}</text>`; y += 112; });
    g += `<text x="${CP}" y="${y + 40}" font-size="32" font-weight="600" fill="${C.lime}">Comment your guess (A, B, C or D) before you swipe.</text>`;
    return frame(g, { dark: true, no, total, swipe: "Swipe for the answer", foot: "" });
  } });
  // 2. Reveal
  out.push({ id: "reveal", label: "The answer", make: (no, total) => {
    let y = 250, g = "";
    g += `<text x="${CP}" y="${y}" font-size="34" font-weight="700" fill="${C.mute}">THE ANSWER IS</text>`; y += 40;
    g += `<rect x="${CP}" y="${y}" width="112" height="112" rx="22" fill="${C.coral}"/><text x="${CP + 56}" y="${y + 80}" font-size="72" font-weight="800" fill="#fff" text-anchor="middle">${LETTERS[q.answer]}</text>`;
    g += `<text x="${CP + 140}" y="${y + 80}" font-size="56" font-weight="700" fill="${C.ink}">${esc(q.options[q.answer])}</text>`; y += 220;
    const b = textBlock(q.big, CP, y, 108, W, { w: 800, fill: C.deep, lh: 1.05, max: 3 }); g += b.svg; y += b.h + 50;
    g += `<rect x="${CP}" y="${y - 10}" width="8" height="10" fill="${C.coral}"/>`;
    const w = textBlock(q.why, CP + 30, y + 40, 40, W - 30, { lh: 1.35, max: 8 }); g += `<rect x="${CP}" y="${y}" width="8" height="${w.h + 10}" rx="4" fill="${C.coral}"/>` + w.svg;
    return frame(g, { no, total, foot: `Source: ${q.source}` });
  } });
  // 3. Pictogram, 10 × 10
  out.push({ id: "pict", label: "100 icons", make: (no, total) => {
    const p = s.pict, n = Math.round(p.n), cell = 70, size = 52, gx = CP + (W - cell * 10) / 2 + (cell - size) / 2, gy = 440; let g = "";
    g += `<text x="${CP}" y="300" font-size="190" font-weight="800" fill="${C.coral}">${n}<tspan font-size="80" fill="${C.ink}"> in 100</tspan></text>`;
    const lb = textBlock(p.label, CP, 380, 34, W, { lh: 1.3, max: 2, fill: C.mute }); g += lb.svg;
    for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10; g += (ICON[p.icon] || ICON.dot)(gx + c * cell, gy + 40 + r * cell, size, i < n ? C.coral : "#cfd8d5"); }
    return frame(g, { no, total, foot: "Each icon is 1% · rounded" });
  } });
  // 4. Chart
  if (cur) out.push({ id: "chart", label: "The chart", make: (no, total) => {
    let y = 220, g = "";
    const tt = textBlock(cur.title, CP, y, 40, W, { w: 700, lh: 1.15, max: 3 }); g += tt.svg; y += tt.h + 10;
    const fd = textBlock(cur.finding, CP, y + 20, 30, W, { lh: 1.35, max: 4, fill: C.mute }); g += fd.svg; y += fd.h + 50;
    const lg = cur.series && cur.series.length > 1 ? cur.series.map((se) => se.name) : [];
    if (lg.length) { let x = CP; lg.forEach((nm) => { const wpx = nm.length * 24 * 0.52 + 52; if (x + wpx > CW - CP) { x = CP; y += 38; } g += `<rect x="${x}" y="${y - 20}" width="24" height="24" rx="4" fill="${col(cur.series.find((se) => se.name === nm).key || nm, true)}"/><text x="${x + 32}" y="${y}" font-size="24" fill="${C.ink}">${esc(nm)}</text>`; x += wpx; }); y += 40; }
    const ch = CH - y - 190; g += `<g transform="translate(${CP},${y})">${draw(cur, W, ch, { light: true, fs: 24 })}</g>`;
    return frame(g, { no, total, foot: `Source: ${cur.src?.name || ""}` });
  } });
  // 5. Everyday object
  out.push({ id: "object", label: "Everyday version", make: (no, total) => {
    let y = 260, g = "";
    g += `<text x="${CP}" y="${y}" font-size="34" font-weight="700" fill="${C.coral}">THE EVERYDAY VERSION</text>`; y += 100;
    const o = textBlock(a.object, CP, y, 76, W, { w: 800, fill: C.deep, lh: 1.1, max: 3 }); g += o.svg; y += o.h + 20;
    const cc = textBlock(`explains ${lc(a.concept)}`, CP, y, 32, W, { w: 600, fill: C.mute, max: 2 }); g += cc.svg; y += cc.h + 50;
    const l = textBlock(a.line, CP, y, 40, W, { lh: 1.4, max: 11 }); g += l.svg;
    return frame(g, { no, total, foot: "" });
  } });
  // 6. Engineering number
  if (eng) out.push({ id: "eng", label: "Do the maths", make: (no, total) => {
    let y = 260, g = "";
    g += `<text x="${CP}" y="${y}" font-size="34" font-weight="700" fill="${C.coral}">DO THE MATHS</text>`; y += 90;
    const qq = textBlock(eng.q, CP, y, 52, W, { w: 700, lh: 1.15, max: 4 }); g += qq.svg; y += qq.h + 50;
    const sm = wrapPx(eng.sum, 34, W - 80, 5, 0.62); g += `<rect x="${CP}" y="${y}" width="${W}" height="${sm.length * 50 + 60}" rx="18" fill="${C.panel}"/>` + sm.map((l, i) => `<text x="${CP + 40}" y="${y + 70 + i * 50}" font-size="34" font-family="ui-monospace, Menlo, Consolas, monospace" fill="${C.ink}">${esc(l)}</text>`).join(""); y += sm.length * 50 + 140;
    const an = textBlock(eng.a, CP, y, 64, W, { w: 800, fill: C.deep, lh: 1.15, max: 4 }); g += an.svg;
    return frame(g, { no, total, foot: "Assumptions in the sum: swap in your own numbers" });
  } });
  // 7. India vs abroad, or three numbers
  if (t.compare?.abroad) out.push({ id: "compare", label: "Here vs abroad", make: (no, total) => {
    let y = 240, g = "";
    g += `<text x="${CP}" y="${y}" font-size="34" font-weight="700" fill="${C.coral}">HOW OTHERS HANDLED IT</text>`; y += 60;
    t.compare.abroad.slice(0, 4).forEach((x) => { const tb = wrapPx(x.how, 30, W - 60, 4), h = 86 + tb.length * 40; g += `<rect x="${CP}" y="${y}" width="${W}" height="${h}" rx="18" fill="${C.panel}"/><text x="${CP + 30}" y="${y + 56}" font-size="36" font-weight="700" fill="${C.deep}">${esc(x.where)}</text>` + tb.map((l, i) => `<text x="${CP + 30}" y="${y + 104 + i * 40}" font-size="30" fill="${C.ink}">${esc(l)}</text>`).join(""); y += h + 22; });
    return frame(g, { no, total, foot: "Sources in the post" });
  } });
  else if (F.length) out.push({ id: "facts", label: "Numbers to know", make: (no, total) => {
    let y = 250, g = "";
    g += `<text x="${CP}" y="${y}" font-size="34" font-weight="700" fill="${C.coral}">${F.length > 1 ? `${Math.min(3, F.length)} NUMBERS TO KNOW` : "ONE NUMBER TO KNOW"}</text>`; y += 70;
    F.slice(0, 3).forEach((x, i) => { const tb = wrapPx(x.text, 32, W - 120, 6), h = Math.max(140, 60 + tb.length * 44); g += `<rect x="${CP}" y="${y}" width="${W}" height="${h}" rx="18" fill="${C.panel}"/><text x="${CP + 44}" y="${y + 76}" font-size="56" font-weight="800" fill="${C.coral}" text-anchor="middle">${i + 1}</text>` + tb.map((l, k) => `<text x="${CP + 100}" y="${y + 60 + k * 44}" font-size="32" fill="${C.ink}">${esc(l)}</text>`).join(""); y += h + 24; });
    return frame(g, { no, total, foot: `Sources: ${[...new Set(F.slice(0, 3).map((x) => x.source))].join("; ")}` });
  } });
  // 8. Close
  out.push({ id: "close", label: "Your turn", make: (no, total) => {
    let y = 300, g = "";
    g += `<text x="${CP}" y="${y}" font-size="38" font-weight="700" fill="${C.coral}">YOUR TURN</text>`; y += 110;
    const k = textBlock(s.ask, CP, y, 62, W, { w: 700, fill: C.white, lh: 1.18, max: 8 }); g += k.svg; y += k.h + 80;
    ["Comment: your answer, and your quiz guess", "Repost if your team should see this", "Follow for the next one"].forEach((l, i) => { g += `<circle cx="${CP + 18}" cy="${y + i * 70 - 12}" r="10" fill="${C.lime}"/><text x="${CP + 50}" y="${y + i * 70}" font-size="34" font-weight="600" fill="${C.lime}">${esc(l)}</text>`; });
    return frame(g, { dark: true, no, total, swipe: false, foot: "" });
  } });
  return out;
}

/* ---------- UI: an interactive preview plus exports ---------- */
let car = { i: 0, picked: null, off: new Set(store.get("eps.car.off", [])) };
const liveSlides = () => slides().filter((x) => !car.off.has(x.id));
function renderCarousel() {
  const all = slides(), live = all.filter((x) => !car.off.has(x.id));
  if (!all.length) { $("carStage").innerHTML = `<p class="note">This topic has no carousel story yet.</p>`; return; }
  car.i = Math.min(car.i, live.length - 1);
  $("carPick").innerHTML = all.map((x) => `<label class="chip"><input type="checkbox" data-s="${x.id}" ${car.off.has(x.id) ? "" : "checked"} ${x.id === "quiz" || x.id === "reveal" ? "disabled" : ""}> ${esc(x.label)}</label>`).join("");
  const sl = live[car.i];
  $("carStage").innerHTML = sl.make(car.i + 1, live.length).replace(/width="1080" height="1350"/, 'width="100%" height="100%" role="img" aria-label="' + esc(sl.label) + '"');
  // On the quiz slide, the preview is playable: tap an option to see if you were right.
  if (sl.id === "quiz") {
    const q = topic().story.quiz;
    $("carQuiz").innerHTML = `<span class="note">Try it:</span>${q.options.map((o, i) => `<button class="chip" data-q="${i}" aria-pressed="${car.picked === i}">${LETTERS[i]}. ${esc(o)}</button>`).join("")}${car.picked == null ? "" : `<span class="${car.picked === q.answer ? "ok" : "warn"}">${car.picked === q.answer ? "Right!" : `Not quite: it's ${LETTERS[q.answer]}.`} Swipe on to see why.</span>`}`;
  } else $("carQuiz").innerHTML = "";
  $("carPos").textContent = `${car.i + 1} / ${live.length} · ${sl.label}`;
  $("carPrev").disabled = car.i === 0; $("carNext").disabled = car.i === live.length - 1;
}
$("carPrev").addEventListener("click", () => { car.i--; renderCarousel(); });
$("carNext").addEventListener("click", () => { car.i++; renderCarousel(); });
$("carStage").addEventListener("keydown", (e) => { if (e.key === "ArrowRight" && !$("carNext").disabled) { car.i++; renderCarousel(); } if (e.key === "ArrowLeft" && !$("carPrev").disabled) { car.i--; renderCarousel(); } });
let swipeX = null;
$("carStage").addEventListener("pointerdown", (e) => { swipeX = e.clientX; });
$("carStage").addEventListener("pointerup", (e) => { if (swipeX == null) return; const d = e.clientX - swipeX; swipeX = null; if (d < -40 && !$("carNext").disabled) { car.i++; renderCarousel(); } else if (d > 40 && !$("carPrev").disabled) { car.i--; renderCarousel(); } });
$("carQuiz").addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (!b) return; car.picked = +b.dataset.q; renderCarousel(); });
$("carPick").addEventListener("change", (e) => { const id = e.target.dataset.s; if (!id) return; e.target.checked ? car.off.delete(id) : car.off.add(id); store.set("eps.car.off", [...car.off]); renderCarousel(); });

function raster(svg, type = "image/jpeg") {
  return new Promise((ok, no) => {
    const img = new Image();
    img.onload = () => { const cv = document.createElement("canvas"); cv.width = CW; cv.height = CH; const x = cv.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, CW, CH); x.drawImage(img, 0, 0); ok(cv.toDataURL(type, 0.92)); };
    img.onerror = () => no(new Error("raster"));
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });
}
const b64bytes = (d) => Uint8Array.from(atob(d.split(",")[1]), (c) => c.charCodeAt(0));
// Minimal PDF: one page per slide, each page a full-bleed JPEG (DCTDecode). 1 px = 0.75 pt.
function pdf(jpegs) {
  const enc = new TextEncoder(), parts = [], offs = [];
  let len = 0; const put = (x) => { const b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); len += b.length; };
  const pw = CW * 0.75, ph = CH * 0.75, n = jpegs.length, obj = (k, body) => { offs[k] = len; put(`${k} 0 obj\n`); body(); put("\nendobj\n"); };
  put("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  obj(1, () => put("<< /Type /Catalog /Pages 2 0 R >>"));
  obj(2, () => put(`<< /Type /Pages /Count ${n} /Kids [${jpegs.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}] >>`));
  jpegs.forEach((j, i) => {
    const p = 3 + i * 3, c = p + 1, im = p + 2, cs = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
    obj(p, () => put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${c} 0 R >>`));
    obj(c, () => put(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
    obj(im, () => { put(`<< /Type /XObject /Subtype /Image /Width ${CW} /Height ${CH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.length} >>\nstream\n`); put(j); put("\nendstream"); });
  });
  const total = 3 + n * 3, xref = len;
  put(`xref\n0 ${total}\n0000000000 65535 f \n${Array.from({ length: total - 1 }, (_, k) => String(offs[k + 1]).padStart(10, "0") + " 00000 n \n").join("")}`);
  put(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts, { type: "application/pdf" });
}
const slug = () => `${topic().id}-${new Date().toISOString().slice(0, 10)}`;
// Inside the Claude artifact viewer, files go through the platform's downloads capability;
// opened from disk, a plain download link works.
let dl = null; window.claude?.use?.("downloads").then((n) => { dl = n; }, () => {});
async function download(data, name) {
  const blob = typeof data === "string" ? new Blob([b64bytes(data)], { type: data.slice(5, data.indexOf(";")) }) : data;
  if (dl) {
    try { await dl.save({ filename: name, data: blob }); return true; }
    catch (e) { if (e?.code !== "declined") toast(e?.code === "host_unavailable" ? "This app can't save files: open the studio in a browser" : "Couldn't save the file here"); return false; }
  }
  if (window.claude) { toast("Saving files isn't available in this view"); return false; }
  const url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); return true;
}
$("carPdf").addEventListener("click", async () => {
  const live = liveSlides(); $("carPdf").disabled = true; $("carPdf").textContent = "Making the PDF…";
  try { const jp = []; for (let i = 0; i < live.length; i++) jp.push(b64bytes(await raster(live[i].make(i + 1, live.length)))); if (await download(pdf(jp), `carousel-${slug()}.pdf`)) toast(`PDF saved: ${live.length} slides. Upload it on LinkedIn as a document.`); }
  catch { toast("Couldn't make the PDF in this browser"); }
  $("carPdf").disabled = false; $("carPdf").textContent = "Download PDF for LinkedIn";
});
$("carPng").addEventListener("click", async () => {
  const live = liveSlides(), sl = live[car.i];
  try { download(await raster(sl.make(car.i + 1, live.length), "image/png"), `slide-${car.i + 1}-${slug()}.png`); } catch { toast("Couldn't draw the image in this browser"); }
});
window.renderCarousel = renderCarousel;
window.carReset = () => { car.i = 0; car.picked = null; };
window.EPSCAR = { liveSlides, raster };
renderCarousel();
}
