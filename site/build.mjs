// Builds index.html, ko/index.html and assets/demo.js. Run: node site/build.mjs
import { readFileSync as r, writeFileSync as w, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { page } from "./page.mjs"; import { en, ko } from "./text.mjs";
const root = fileURLToPath(new URL("..", import.meta.url)), here = root + "site/";
const js = r(here + "demo.js", "utf8").replace("/*SAMPLE*/[]", () => JSON.stringify(JSON.parse(r(here + "sample-files.json", "utf8")).map(c => c[3] ? c : c.slice(0, 3))));
w(root + "assets/demo.js", js);
const v = createHash("sha1").update(js + r(root + "assets/page.js", "utf8") + r(root + "assets/site.css", "utf8")).digest("hex").slice(0, 8);
mkdirSync(root + "ko", { recursive: true });
for (const [t, f] of [[en, "index.html"], [ko, "ko/index.html"]]) w(root + f, page({ ...t, v }).replace('assets/site.css"', `assets/site.css?v=${v}"`));
console.log("built", v);
