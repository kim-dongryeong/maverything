// A small Maverything that runs in the browser. It builds a made-up Mac (about 200,000 file names)
// and really searches it on every key press. Nothing typed here leaves the page.
(() => {
const T = window.MV_TEXT, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = $("#demo"); if (!root) return;
const CURATED = [["Documents/Invoices/2025/Invoice 2025-07 Studio North.pdf",28415,1753320300],["Documents/Invoices/2025/Invoice 2025-08 Studio North.pdf",27933,1755673560],["Documents/Invoices/2025/Invoice 2025-09 Studio North.pdf",27378,1758265980],["Documents/Invoices/2025/Invoice 2025-10 Studio North.pdf",27721,1761368640],["Documents/Invoices/2025/Invoice 2025-11 Studio North.pdf",28712,1764219780],["Documents/Invoices/2025/Invoice 2025-12 Studio North.pdf",28375,1766198400],["Documents/Invoices/2026/Invoice 2026-01 Studio North.pdf",27985,1768811820],["Documents/Invoices/2026/Invoice 2026-02 Studio North.pdf",28765,1771716900],["Documents/Invoices/2026/Invoice 2026-03 Studio North.pdf",28228,1774242540],["Documents/Invoices/2026/Invoice 2026-04 Studio North.pdf",28467,1776930720],["Documents/Invoices/2026/Invoice 2026-05 Studio North.pdf",28394,1779266160],["Documents/Invoices/2026/Invoice 2026-06 Studio North.pdf",28518,1782261300],["Documents/Invoices/2026/Invoice 2026-07 Studio North.pdf",28153,1784448780],["Documents/Invoices/2026/Invoice 2026-08 Studio North.pdf",27845,1787809740],["Documents/Invoices/2026/Invoice 2026-09 Studio North.pdf",27734,1790396340],["Documents/Invoices/2026/Invoice 2026-10 Studio North.pdf",27727,1792579740],["Documents/Invoices/2026/Invoice 2026-11 Studio North.pdf",28793,1795419060],["Documents/Invoices/2026/Invoice 2026-12 Studio North.pdf",28971,1798256280],["Documents/Invoices/Invoice tracker 2026.xlsx",48910,1798417920],["Documents/Invoices/Invoice template.docx",37822,1748923740],["Downloads/Invoice (1).pdf",91557,1797051720],["Downloads/Invoice (2).pdf",89398,1797036480],["Downloads/invoice_2026_hosting.pdf",63195,1796271660],["Documents/Clients/Harbor Cafe/Harbor Cafe invoice 2026-Q3.pdf",136844,1791189060],["Documents/Clients/Maple Books/Maple Books invoice 2026-Q2.pdf",126431,1782972240],["Documents/Clients/Harbor Cafe/Harbor Cafe menu v3.pdf",870329,1789356600],["Documents/Clients/Harbor Cafe/Harbor Cafe logo.svg",14534,1788048180],["Documents/Clients/Harbor Cafe/Harbor Cafe contract signed.pdf",423861,1787283660],["Documents/Clients/Maple Books/Maple Books poster final.pdf",5307432,1781776320],["Documents/Clients/Maple Books/Maple Books poster final FINAL.pdf",5479888,1781951040],["Documents/Clients/Maple Books/Maple Books brief.docx",60962,1778472060],["Documents/Home/Lease 2026.pdf",1525606,1772338200],["Documents/Home/Home insurance 2026.pdf",694613,1770789780],["Documents/Home/Electricity bill November.pdf",218115,1796353680],["Documents/Home/Floor plan.pdf",1007624,1739769900],["Documents/Home/Passport scan.pdf",1926722,1715234700],["Documents/Home/Vaccination record.pdf",313208,1759383300],["Documents/Work/Resume 2026.pdf",187630,1794189120],["Documents/Work/Resume 2026.docx",43540,1794208620],["Documents/Work/Cover letter.docx",32475,1794199380],["Documents/Work/Quarterly report Q4.pptx",9784110,1798510140],["Documents/Work/Quarterly report Q3.pptx",9407027,1790730840],["Documents/Work/Budget 2027.xlsx",96079,1798587060],["Documents/Work/Budget 2026.xlsx",88932,1767662160],["Documents/Work/Meeting notes December.md",9235,1798593960],["Documents/Work/Meeting notes November.md",12154,1795768560],["Documents/Work/Team photo.jpg",4079670,1792115040],["Documents/Taxes/Tax return 2025.pdf",786467,1779612060],["Documents/Taxes/Tax return 2024.pdf",778022,1747870140],["Documents/Taxes/Receipts 2026.zip",49532327,1797760260],["Documents/Recipes/Kimchi stew.md",4069,1768800300],["Documents/Recipes/Banana bread.md",3053,1775112000],["Documents/Recipes/Grandma's dumplings.pdf",653342,1726452240],["Downloads/boarding-pass-ICN-KEF.pdf",140004,1798524600],["Downloads/hotel confirmation Reykjavik.pdf",97957,1798358580],["Downloads/concert tickets.pdf",338662,1798445340],["Downloads/headphones manual.pdf",4078871,1798259940],["Downloads/museum map.pdf",2236070,1798166340],["Downloads/font-pack.zip",19356504,1798103760],["Downloads/Podcast editor 4.2.dmg",190168607,1796026980],["Downloads/Screenshot tool.dmg",24763059,1791420840],["Downloads/drone footage raw.zip",6629084072,1786516200],["Downloads/old laptop backup.zip",22889887524,1762128540],["Downloads/IMG_4821.jpg",3432458,1798433220],["Downloads/IMG_4822.jpg",3690012,1798452600],["Movies/Iceland/Glacier hike 4K.mov",9383276096,1788489180],["Movies/Iceland/Waterfall timelapse.mov",3337235471,1788604440],["Movies/Wedding/Ceremony full.mp4",15379627098,1749885540],["Movies/Wedding/First dance.mp4",2006830656,1749861840],["Movies/Screen recordings/Demo take 1.mov",923193396,1796973780],["Movies/Screen recordings/Demo take 2.mov",916341232,1796964540],["Movies/Birthday surprise.mp4",757882621,1776844140],["Music/Demos/Piano sketch 3.wav",49692114,1785316440],["Music/Demos/Piano sketch 2.wav",44452269,1784602260],["Music/Demos/Guitar loop.aiff",40558554,1782798420],["Music/Voice memos/Idea for the chorus.m4a",1944757,1797647580],["Music/Voice memos/Interview with Mina.m4a",64509772,1794996060],["Desktop/Screenshot 2026-12-30 at 09.41.12.png",1251412,1798601400],["Desktop/Screenshot 2026-12-29 at 17.03.55.png",925802,1798540680],["Desktop/Screenshot 2026-12-22 at 11.20.08.png",2154243,1797922260],["Desktop/To do.txt",998,1798604580],[".zshrc",4088,1793578440],[".gitconfig",1022,1772943180],[".ssh/config",993,1771059180],[".config/ghostty/config",2084,1792401720],["Library/Fonts/Harbor Sans.otf",115793,1788051180],["Library/Application Support/Notes backup/notes.sqlite",87211206,1798609800],["Library/Preferences/com.apple.finder.plist",23053,1798597800],["Projects/website/index.html",18582,1797573000],["Projects/website/styles.css",25233,1797555060],["Projects/website/package.json",2043,1796120700],["Projects/website/README.md",5189,1796119500],["Projects/website/.env",994,1796087280],["Projects/weather-app/README.md",7153,1789981020],["Projects/weather-app/package.json",2061,1789981740],["Projects/weather-app/main.swift",11370,1790065800],["Projects/photo-sorter/sort.py",9242,1777954140],["Projects/photo-sorter/README.md",2982,1777942860],["Pictures/Japan/Kamakura sunset.jpg",4198296,1775904060,"sunset-1"],["Pictures/Japan/Enoshima sunset.jpg",3907158,1775991540,"sunset-3"],["Pictures/Portugal/Sunset over Lagos.jpg",4816075,1780368720,"sunset-7"],["Pictures/Portugal/Sunset from the boat.jpg",4126048,1780442160,"sunset-2"],["Pictures/Iceland/Midnight sunset.jpg",4992962,1788678900,"sunset-6"],["Pictures/Home/Balcony sunset.jpg",3388192,1792469760,"sunset-5"],["Pictures/Home/Sunset walk.jpg",3882008,1794099780,"sunset-4"],["Projects/website/assets/sunset-hero.jpg",909072,1797569820,"sunset-8"],["Pictures/Iceland/Northern lights.jpg",5349083,1788771120,"aurora-1"],["Pictures/Iceland/Northern lights 2.jpg",5248323,1788760320,"aurora-2"],["Pictures/Iceland/Vestrahorn.jpg",5437563,1788851280,"mountain-3"],["Pictures/Switzerland/Alps morning.jpg",4872703,1754206320,"mountain-1"],["Pictures/Switzerland/Alps ridge.jpg",4721291,1754290140,"mountain-2"],["Pictures/Portugal/Beach day.jpg",3961047,1780357740,"beach-1"],["Pictures/Jeju/Hyeopjae beach.jpg",4089485,1784941740,"beach-2"],["Pictures/Jeju/Beach at dusk.jpg",3698891,1785060420,"beach-3"],["Pictures/Seoul/Seoul at night.jpg",4510560,1778992980,"city-1"],["Pictures/Seoul/Rooftop view.jpg",4478302,1779089400,"city-2"],["Pictures/Morocco/Sahara dunes.jpg",4008047,1741740960,"desert-1"],["Pictures/Hikes/Foggy forest.jpg",4142204,1790993520,"forest-1"],["Pictures/Hikes/Autumn forest.jpg",4288459,1793406720,"forest-2"],["Pictures/Hikes/Milky way.jpg",5869965,1786664880,"stars-1"]];
// Korean names for the Korean page, so the demo reads like a Mac here.
const RENAME = T.rename || []; for (const c of CURATED) { const i = c[0].lastIndexOf("/") + 1; let n = c[0].slice(i); for (const [a, b] of RENAME) n = n.replace(a, b); c[0] = c[0].slice(0, i) + n; }
const small = matchMedia("(max-width: 720px)"), calm = matchMedia("(prefers-reduced-motion: reduce)");
const KIND = { folder: 0, doc: 1, image: 2, audio: 3, video: 4, archive: 5, app: 6, other: 7 };
const EXT = {};
for (const [k, l] of Object.entries({ doc: "pdf doc docx xls xlsx ppt pptx txt md rtf pages numbers key csv", image: "jpg jpeg png gif heic webp svg tiff", audio: "mp3 wav aiff m4a flac", video: "mov mp4 mkv avi", archive: "zip dmg gz tar 7z", app: "app" })) for (const e of l.split(" ")) EXT[e] = KIND[k];

/* ---------- the made-up Mac ---------- */
let N = 0; const name = [], low = [], dir = [], dirs = [], scene = [];
let size, date, kind;
const HOME = "/Users/alex";
function build(total) {
  let a = 20261231; const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = l => l[rnd() * l.length | 0], int = (lo, hi) => lo + (rnd() * (hi - lo) | 0), pad = (n, w) => String(n).padStart(w, "0");
  size = new Float64Array(total + 400); date = new Float64Array(total + 400); kind = new Uint8Array(total + 400);
  const dirId = new Map(), D = p => { let i = dirId.get(p); if (i === undefined) { i = dirs.length; dirs.push(p); dirId.set(p, i); } return i; };
  const put = (n, d, s, t, k, sc) => { name.push(n); low.push(n.toLowerCase()); dir.push(typeof d === "string" ? D(d) : d); size[N] = s; date[N] = t; scene.push(sc || null);
    kind[N] = k ?? (EXT[n.slice(n.lastIndexOf(".") + 1).toLowerCase()] ?? KIND.other); N++; };
  const seen = new Map();
  for (const [p, s, t, sc] of CURATED) { const c = p.lastIndexOf("/"), d = c < 0 ? "" : p.slice(0, c); put(p.slice(c + 1), HOME + (d && "/" + d), s, t, undefined, sc);
    for (let q = d; q; q = q.includes("/") ? q.slice(0, q.lastIndexOf("/")) : "") { const o = seen.get(q) || [0, 0]; o[0] += s; o[1] = Math.max(o[1], t); seen.set(q, o); } }
  for (const [q, [s, t]] of seen) { const c = q.lastIndexOf("/"); put(q.slice(c + 1), HOME + (c < 0 ? "" : "/" + q.slice(0, c)), s, t, KIND.folder); }
  for (const [n, s] of [["Safari", 12e6], ["Mail", 31e6], ["Photos", 48e6], ["Calendar", 22e6], ["Notes", 27e6], ["Music", 97e6], ["Preview", 9e6], ["Maps", 64e6], ["Weather", 41e6], ["TextEdit", 3e6], ["Maverything", 14e6], ["Podcasts", 38e6]]) put(n + ".app", n === "Maverything" ? "/Applications" : "/System/Applications", s, 1.7903e9, KIND.app);
  const end = 1.7955e9, year = 31557600, W = "Audio Block Buffer Cache Canvas Channel Cloud Color Core Data Device Display Event Field Filter Font Frame Graph Group Image Index Input Item Kernel Layer Layout Link List Map Media Menu Metal Model Motion Network Node Object Paint Panel Path Point Port Query Queue Render Scene Script Security Session Shape Signal Socket Sound Speech State Stream Style System Table Task Text Thread Timer Token Touch Tree Value Vector View Window Worker".split(" ");
  const w = W.map(x => x.toLowerCase()), fw = W.filter((_, i) => i % 2).map(x => x + "Kit"), pk = []; for (let i = 0; i < 420; i++) pk.push(pick(w) + "-" + pick(w) + (rnd() < .3 ? "-" + pick(w) : ""));
  const trips = ["2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"], scenes = [...new Set(CURATED.map(c => c[3]).filter(Boolean))].filter(s => !s.startsWith("sunset")), proj = ["website", "weather-app", "photo-sorter", "old-portfolio", "budget-tool", "recipe-site"];
  const langs = ["en", "ko", "ja", "de", "fr", "es", "it", "pt", "nl", "sv", "da", "fi"];
  // Folders first, so files can point at them cheaply.
  const dNode = [], dHead = [], dPhoto = [], dRes = [], dCache = [];
  for (const p of proj) for (let i = 0; i < 180; i++) dNode.push(D(`${HOME}/Projects/${p}/node_modules/${pk[(i * 7 + p.length * 31) % pk.length]}/${pick(["lib", "dist", "src", "esm", "dist/cjs"])}`));
  for (const f of fw) { dHead.push([D(`/System/Library/Frameworks/${f}.framework/Versions/A/Headers`), f]); for (const l of langs) dRes.push(D(`/System/Library/Frameworks/${f}.framework/Versions/A/Resources/${l}.lproj`)); }
  for (const y of trips) for (let m = 1; m < 13; m++) dPhoto.push([D(`${HOME}/Pictures/Library/${y}/${pad(m, 2)}`), +y, m]);
  for (let i = 0; i < 256; i++) dCache.push(D(`${HOME}/Library/Caches/com.example.browser/${i.toString(16).padStart(2, "0")}`));
  let shot = 1000;
  while (N < total) { const r = rnd();
    if (r < .34) { const n = pick([pick(w), pick(w) + "-" + pick(w), pick(w) + pick(W), "index", "utils", "types", "readme", "package", "license"]) + pick([".js", ".js", ".mjs", ".d.ts", ".js.map", ".json", ".ts", ".md"]); put(n, pick(dNode), int(200, 90000), end - rnd() * year * 1.4); }
    else if (r < .54) { const [d, f] = pick(dHead); put(f.slice(0, 2).toUpperCase() + pick(W) + pick(W) + (rnd() < .3 ? pick(W) : "") + ".h", d, int(900, 40000), 1.7702e9 - int(0, 9e5)); }
    else if (r < .68) put(pick(W) + pick(["", pick(W)]) + pick([".strings", ".nib", ".plist", ".loctable"]), pick(dRes), int(300, 60000), 1.7702e9 - int(0, 9e5));
    else if (r < .84) { const [d, y, m] = pick(dPhoto); put(`IMG_${pad(shot++ % 10000, 4)}.${pick(["HEIC", "HEIC", "JPG"])}`, d, int(9e5, 5.4e6), Date.UTC(y, m - 1, int(1, 28), int(0, 24), int(0, 60)) / 1000, KIND.image, pick(scenes)); }
    else if (r < .94) put(((rnd() * 4294967296) >>> 0).toString(16).padStart(8, "0") + ((rnd() * 4294967296) >>> 0).toString(16).padStart(8, "0"), pick(dCache), int(100, 400000), end - rnd() * year * .3, KIND.other);
    else if (r < .97) put(pick(w) + "_" + pick(w) + pick(["_init", "_free", "_open", "_read", ""]) + ".3", "/usr/share/man/man3", int(1000, 20000), 1.7702e9);
    else if (r < .985) put(pick(W) + " " + int(1, 40) + pick([".aiff", ".m4a", ".mp3"]), `${HOME}/Music/Library/${pick(W)}`, int(2e6, 9e6), end - rnd() * year * 6);
    else put(pick(w) + "-" + int(1, 9) + "." + int(0, 20) + pick([".log", ".gz", ".sqlite", ".lock"]), "/private/var/log", int(500, 9e6), end - rnd() * year * .2);
  }
}

/* ---------- search ---------- */
const orders = {}, nameCmp = new Intl.Collator("en", { numeric: true }).compare;
const st = { q: "", type: "all", key: "date", asc: false, view: "table", hits: null, ms: 0, sel: -1 };
let order = function (key) {
  if (orders[key]) return orders[key];
  const o = new Uint32Array(N); for (let i = 0; i < N; i++) o[i] = i;
  if (key === "size" || key === "date") { const v = key === "size" ? size : date; o.sort((a, b) => v[a] - v[b]); }
  else { const v = key === "name" ? low : low.map((n, i) => dirs[dir[i]].toLowerCase() + "/" + n); o.sort((a, b) => v[a] < v[b] ? -1 : v[a] > v[b] ? 1 : 0); }
  return orders[key] = o;
}
const UNIT = { "": 1, b: 1, k: 1e3, kb: 1e3, m: 1e6, mb: 1e6, g: 1e9, gb: 1e9 }, TYPES = { documents: 1, images: 2, audio: 3, video: 4, archives: 5, apps: 6 };
const NOW = 1.7986e9; // the sample Mac's "today" (30 Dec 2026)
function parse(q) {
  const words = [], tests = [], marks = [];
  for (const m of q.toLowerCase().matchAll(/(-?)(?:(\w+):)?(?:"([^"]*)"?|(\S+))?/g)) {
    if (!m[0]) continue; const neg = m[1] === "-", op = m[2], v = m[3] ?? m[4] ?? ""; let f = null;
    if (op === "ext" && v) { const l = v.split(/[,;]/).map(e => "." + e); f = i => l.some(e => low[i].endsWith(e)); }
    else if (op === "size") { const s = v.match(/^([<>]=?)?([\d.]+)([kmgb]*)$/); if (s && UNIT[s[3]]) { const n = s[2] * UNIT[s[3]], c = s[1] || ">"; f = i => c[0] === "<" ? size[i] < n : size[i] > n; } }
    else if (op === "dm") { const d = { today: 1, week: 7, month: 31, year: 366 }[v]; if (d) f = i => date[i] > NOW - d * 86400; }
    else if (op === "type") { const k = TYPES[v]; if (k) f = i => kind[i] === k; }
    else if (op === "folder" || op === "file") { const k = op === "folder"; f = i => (kind[i] === 0) === k; if (v) { words.push([v]); marks.push(v); } }
    else if (op === "path" && v) f = i => dirs[dir[i]].toLowerCase().includes(v);
    else { const t = op ? op + ":" + v : v; if (!t) continue; const alt = t.split("|").filter(Boolean); if (!alt.length) continue; if (neg) f = i => !alt.some(x => low[i].includes(x)); else { words.push(alt); marks.push(...alt); continue; } tests.push(f); continue; }
    if (f) tests.push(neg ? (g => i => !g(i))(f) : f);
  }
  return { words, tests, marks };
}
let last = null;
function search() {
  const p = parse(st.q), k = st.type === "all" ? null : st.type === "folders" ? (i => kind[i] === 0) : st.type === "files" ? (i => kind[i] !== 0) : (n => i => kind[i] === n)(TYPES[st.type]);
  const tests = k ? [...p.tests, k] : p.tests, src = order(st.key), t0 = performance.now();
  // Adding letters can only remove results, so keep narrowing the last list.
  const simple = /^[^:|"-]*$/.test(st.q), id = st.key + st.asc + st.type;
  const narrow = simple && last && last.id === id && last.q && st.q.startsWith(last.q), from = narrow ? last.hits : src, back = !narrow && !st.asc;
  let out;
  if (!p.words.length && !tests.length) { out = src; if (!st.asc) out = order(st.key + "-") ; }
  else { out = []; const one = p.words.length === 1 && p.words[0].length === 1 && !tests.length ? p.words[0][0] : null, n = from.length;
    for (let j = 0; j < n; j++) { const i = back ? from[n - 1 - j] : from[j], s = low[i];
      if (one !== null) { if (s.includes(one)) out.push(i); continue; }
      let ok = true; for (const alt of p.words) { let hit = false; for (const x of alt) if (s.includes(x)) { hit = true; break; } if (!hit) { ok = false; break; } }
      if (ok) for (const f of tests) if (!f(i)) { ok = false; break; }
      if (ok) out.push(i); } }
  st.ms = performance.now() - t0; st.hits = out; st.marks = p.marks; st.sel = -1;
  last = simple ? { q: st.q, id, hits: out } : null;
}
{ const plain = order; order = key => { if (!key.endsWith("-")) return plain(key); return orders[key] || (orders[key] = plain(key.slice(0, -1)).slice().reverse()); }; }

/* ---------- drawing ---------- */
const el = { input: $("input", root), ghost: $(".ghost", root), clear: $(".clear", root), scroll: $(".scroll", root), space: $(".space", root), pane: $(".pane", root), count: $(".count", root), total: $(".total", root), ms: $(".ms", root), look: $(".look", root), toast: $(".toast", root), head: $(".thead", root), none: $(".none", root) };
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), fmt = n => n.toLocaleString("en-US");
const fsize = b => b < 1e3 ? b + " B" : b < 1e6 ? Math.round(b / 1e3) + " KB" : b < 1e9 ? (b / 1e6).toFixed(b < 1e7 ? 1 : 0) + " MB" : (b / 1e9).toFixed(2) + " GB";
const fdate = t => new Date(t * 1000 + 324e5).toISOString().slice(0, 16).replace("T", ", ");
function mark(s) {
  const l = s.toLowerCase(), on = new Uint8Array(s.length);
  if (l.length === s.length) for (const m of st.marks) for (let p = l.indexOf(m); m && p >= 0; p = l.indexOf(m, p + m.length)) on.fill(1, p, p + m.length);
  let o = "", b = 0; for (let i = 0; i < s.length; i++) { if (on[i] !== b) { o += b ? "</b>" : "<b>"; b = on[i]; } o += esc(s[i]); } return o + (b ? "</b>" : "");
}
const ICON = ["folder", "doc", "image", "audio", "video", "archive", "app", "code"];
const img = i => `${T.base}assets/img/${scene[i]}.webp`;
function icon(i, cls = "") {
  if (scene[i]) return `<img class="th ${cls}" src="${img(i)}" alt="" loading="lazy">`;
  const k = kind[i], x = name[i].slice(name[i].lastIndexOf(".") + 1).toLowerCase(), pdf = x === "pdf" ? "pdf" : /^xls|csv|numbers/.test(x) ? "sheet" : /^ppt|key/.test(x) ? "slide" : "";
  return `<svg class="ic ${ICON[k]} ${pdf} ${cls}" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-${k === 1 ? "doc" : ICON[k]}"/></svg>`;
}
const geom = () => { const w = el.scroll.clientWidth; if (st.view === "grid") { const c = Math.max(2, Math.floor(w / (small.matches ? 112 : 148))); return { h: small.matches ? 122 : 146, c }; } return { h: small.matches ? 46 : st.view === "compact" ? 30 : 26, c: 1 }; };
function rows() {
  const g = geom(), n = st.hits.length, top = el.scroll.scrollTop, a = Math.max(0, Math.floor(top / g.h) - 3) * g.c, b = Math.min(n, (Math.ceil((top + el.scroll.clientHeight) / g.h) + 3) * g.c);
  el.space.style.height = Math.ceil(n / g.c) * g.h + "px"; let o = "";
  for (let j = a; j < b; j++) { const i = st.hits[j], r = Math.floor(j / g.c), s = j === st.sel;
    if (st.view === "grid") o += `<div class="cell${s ? " sel" : ""}" role="option" aria-selected="${s}" id="r${j}" data-j="${j}" style="top:${r * g.h}px;left:${(j % g.c) * 100 / g.c}%;width:${100 / g.c}%;height:${g.h}px">${icon(i, "big")}<span>${mark(name[i])}</span></div>`;
    else o += `<div class="row${r % 2 ? " odd" : ""}${s ? " sel" : ""}" role="option" aria-selected="${s}" id="r${j}" data-j="${j}" style="top:${r * g.h}px;height:${g.h}px"><span class="n">${icon(i)}<span>${mark(name[i])}</span></span><span class="p">${esc(dirs[dir[i]])}</span><span class="s">${fsize(size[i])}</span><span class="d">${fdate(date[i])}</span></div>`; }
  el.space.innerHTML = o; el.none.hidden = n > 0;
}
const paper = i => { const s = name[i], k = kind[i]; if (scene[i]) return `<img src="${img(i)}" alt="">`; if (k === 1) return `<div class="paper"><i>${esc(s.replace(/\.\w+$/, ""))}</i>${"<u></u>".repeat(9)}</div>`; return icon(i, "huge"); };
function pane() {
  if (st.view !== "preview") return; const i = st.hits[st.sel < 0 ? 0 : st.sel];
  el.pane.innerHTML = i === undefined ? "" : `<div class="shot">${paper(i)}</div><h4>${esc(name[i])}</h4><dl><dt>${T.size}</dt><dd>${fsize(size[i])}</dd><dt>${T.modified}</dt><dd>${fdate(date[i])}</dd><dt>${T.where}</dt><dd>${esc(dirs[dir[i]])}</dd></dl>`;
}
function draw(keep) {
  root.dataset.view = st.view; if (!keep) el.scroll.scrollTop = 0; closeLook();
  rows(); pane(); el.count.textContent = T.results(fmt(st.hits.length), st.hits.length); el.total.textContent = T.files(fmt(N)); el.ms.textContent = st.ms.toFixed(1) + " ms";
  el.clear.hidden = !st.q; el.ghost.textContent = st.q;
  $$("[data-type]", root).forEach(b => b.setAttribute("aria-pressed", b.dataset.type === st.type)); $$("[data-view]").forEach(b => b !== root && b.setAttribute("aria-pressed", b.dataset.view === st.view));
  $$("[data-key]", root).forEach(b => { const on = b.dataset.key === st.key; b.classList.toggle("on", on); b.classList.toggle("asc", on && st.asc); b.setAttribute("aria-label", b.textContent.trim() + (on ? (st.asc ? T.asc : T.desc) : "")); });
}
const run = keep => { search(); draw(keep); };
function select(j) {
  if (!st.hits.length) return; st.sel = Math.max(0, Math.min(st.hits.length - 1, j)); const g = geom(), y = Math.floor(st.sel / g.c) * g.h, v = el.scroll;
  if (y < v.scrollTop) v.scrollTop = y; else if (y + g.h > v.scrollTop + v.clientHeight) v.scrollTop = y + g.h - v.clientHeight;
  rows(); pane(); v.setAttribute("aria-activedescendant", "r" + st.sel); if (!el.look.hidden) openLook();
}
function openLook() { const i = st.hits[st.sel]; if (i === undefined) return; el.look.innerHTML = `<div class="bar"><button type="button" aria-label="${T.close}"></button><strong>${esc(name[i])}</strong></div><div class="body">${paper(i)}</div>`; el.look.hidden = false; }
function closeLook() { el.look.hidden = true; }
let tt; function toast(t) { el.toast.textContent = t; el.toast.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.toast.classList.remove("on"), 2200); }

/* ---------- the visitor ---------- */
let auto = { on: false, id: 0 };
function take() { if (!auto.on && !root.classList.contains("ghosting")) return; auto.on = false; auto.id++; root.classList.remove("ghosting"); playState(); }
function set(q, o = {}) { Object.assign(st, { q }, o); el.input.value = q; run(); }
el.input.addEventListener("focus", () => { if (root.classList.contains("ghosting")) { take(); el.input.select(); } });
el.input.addEventListener("input", () => { take(); tabs(-1); st.q = el.input.value.trimStart(); run(); });
el.input.addEventListener("keydown", e => { if (e.isComposing) return; if (e.key === "ArrowDown" || (e.key === "Enter" && st.hits.length)) { e.preventDefault(); take(); el.scroll.focus({ preventScroll: true }); if (st.sel < 0) select(0); } else if (e.key === "Escape") { set("", { type: "all" }); } });
el.scroll.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return; const g = geom(), k = e.key, s = st.sel;
  if (k === "ArrowDown") select(s + g.c); else if (k === "ArrowUp") { if (s - g.c < 0) { el.input.focus({ preventScroll: true }); st.sel = -1; rows(); } else select(s - g.c); }
  else if (k === "ArrowRight" && g.c > 1) select(s + 1); else if (k === "ArrowLeft" && g.c > 1) select(s - 1); else if (k === "PageDown") select(s + 12 * g.c); else if (k === "PageUp") select(s - 12 * g.c); else if (k === "Home") select(0); else if (k === "End") select(st.hits.length - 1);
  else if (k === " ") { if (s < 0) select(0); el.look.hidden ? openLook() : closeLook(); } else if (k === "Enter") toast(T.opens); else if (k === "Escape") { if (el.look.hidden) el.input.focus({ preventScroll: true }); else closeLook(); }
  else if (k.length === 1) { el.input.focus({ preventScroll: true }); return; } else return;
  e.preventDefault();
});
el.scroll.addEventListener("scroll", () => rows(), { passive: true });
el.scroll.addEventListener("click", e => { const r = e.target.closest("[data-j]"); if (!r) return; take(); select(+r.dataset.j); el.scroll.focus({ preventScroll: true }); if (small.matches) openLook(); });
el.scroll.addEventListener("dblclick", e => { if (e.target.closest("[data-j]")) toast(T.opens); });
el.look.addEventListener("click", closeLook);
el.clear.addEventListener("click", () => { take(); tabs(-1); set("", { type: "all" }); el.input.focus({ preventScroll: true }); });
const chip = t => { st.type = t; run(); }, sort = k => { if (st.key === k) st.asc = !st.asc; else { st.key = k; st.asc = k === "name" || k === "path"; } run(); }, view = v => { st.view = v; draw(); };
$$("[data-type]", root).forEach(b => b.addEventListener("click", () => { take(); tabs(-1); chip(b.dataset.type); }));
$$("[data-key]", root).forEach(b => b.addEventListener("click", () => { take(); tabs(-1); sort(b.dataset.key); }));
$$("[data-view]").forEach(b => b !== root && b.addEventListener("click", () => { take(); view(b.dataset.view); }));
new ResizeObserver(() => st.hits && rows()).observe(el.scroll);

/* ---------- the guided tour ---------- */
const STORY = [
  { type: T.words[0] },
  { type: T.words[1], view: "grid" },
  { type: "pdf" },
  { click: ["[data-type=files]", "[data-key=size]"] },
  { type: ".zshrc" },
];
const tabEls = $$("[data-story]"), playBtn = $("#play"), note = $("#note");
function tabs(n) { tabEls.forEach((b, i) => b.setAttribute("aria-pressed", i === n)); note.textContent = n < 0 ? T.free : T.notes[n]; }
function playState() { playBtn.setAttribute("aria-label", auto.on ? T.pause : T.play); playBtn.classList.toggle("playing", auto.on); }
const wait = (ms, id) => new Promise((ok, no) => setTimeout(() => id === auto.id ? ok() : no(0), ms));
async function story(n, id, quick) {
  const s = STORY[n]; tabs(n); root.classList.add("ghosting"); set("", { type: "all", key: "date", asc: false, view: "table" });
  if (quick) { if (s.type) set(s.type); if (s.view) view(s.view); if (s.click) { set("", { type: "files" }); sort("size"); } return; }
  await wait(650, id);
  if (s.type) for (let i = 1; i <= s.type.length; i++) { set(s.type.slice(0, i)); await wait(i < 4 ? 210 : 125, id); }
  for (const c of s.click || []) { const b = $(c, root); b.classList.add("press"); await wait(420, id); b.classList.remove("press"); if (b.dataset.key) sort(b.dataset.key); else set("", { type: b.dataset.type }); await wait(300, id); }
  if (s.view) { const b = $(`.views [data-view=${s.view}]`); await wait(500, id); b.classList.add("press"); await wait(350, id); b.classList.remove("press"); view(s.view); }
}
async function play(n) { const id = ++auto.id; auto.on = true; playState(); try { for (let k = n, c = 0; c < STORY.length; k = (k + 1) % STORY.length, c++) { await story(k, id); await wait(k === 1 ? 4200 : 3600, id); } await story(0, id); auto.on = false; playState(); } catch (e) { if (e !== 0) throw e; } }
tabEls.forEach((b, i) => b.addEventListener("click", async () => { const id = ++auto.id; auto.on = false; playState(); try { await story(i, id, calm.matches); } catch (e) { if (e !== 0) throw e; } }));
playBtn.addEventListener("click", () => { if (auto.on) { auto.on = false; auto.id++; playState(); } else play(0); });
$$("[data-try]").forEach(b => b.addEventListener("click", () => { take(); auto.id++; tabs(-1); root.classList.remove("ghosting"); set(b.dataset.try, { type: "all", key: "date", asc: false, view: "table" }); $("#try").scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "start" }); el.input.focus({ preventScroll: true }); }));
new IntersectionObserver(([e]) => { if (!e.isIntersecting && auto.on) { auto.on = false; auto.id++; playState(); auto.away = true; } else if (e.isIntersecting && auto.away) { auto.away = false; if (!auto.on) play(0); } }).observe(root);

build(small.matches ? 80000 : 200000); st.key = "date"; run(); root.classList.add("ready");
if (calm.matches) { story(0, ++auto.id, true); playState(); } else setTimeout(() => { if (document.activeElement !== el.input) play(0); }, 500);
setTimeout(() => { order("size"); order("size-"); }, 1500);
window.MV = { st, set, chip, sort, view, N: () => N };
})();
