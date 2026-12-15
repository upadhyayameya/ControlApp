// Builds dist/index.html: the studio as one self-contained file (data and script inlined),
// for sharing or opening anywhere without the data/ folder.
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./lib.mjs";

let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, src) =>
  `<script>\n${fs.readFileSync(path.join(ROOT, src), "utf8").replace(/<\/script/gi, "<\\/script")}\n</script>`);
fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
const out = path.join(ROOT, "dist", "index.html");
fs.writeFileSync(out, html);
console.log(`built ${out} (${(html.length / 1024).toFixed(0)} KB)`);
