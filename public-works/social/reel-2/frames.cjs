const { chromium } = require("playwright");
(async () => {
  const dir = process.argv[2], fps = 30;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on("pageerror", e => console.log("ERR", e.message));
  await p.goto("file://" + dir + "/reel.html"); await p.evaluate(() => window.ready);
  const total = await p.evaluate(() => window.TL.total), n = Math.ceil(total * fps);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => render(t), i / fps);
    await p.screenshot({ path: `${dir}/f/${String(i).padStart(5, "0")}.jpg`, type: "jpeg", quality: 95 });
    if (i % 200 === 0) console.log("frame", i, "/", n);
  }
  console.log("done", n); await b.close();
})();
