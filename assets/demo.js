// A small Maverything that runs in the browser. It builds a made-up Mac (about 200,000 file names)
// and really searches it on every key press. Nothing typed here leaves the page.
(() => {
const T = window.MV_TEXT, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = $("#demo"); if (!root) return;
const CURATED = [["Documents/Invoices/2025/Invoice 2025-07 Studio North.pdf",28415,1753320300],["Documents/Invoices/2025/Invoice 2025-08 Studio North.pdf",27933,1755673560],["Documents/Invoices/2025/Invoice 2025-09 Studio North.pdf",27378,1758265980],["Documents/Invoices/2025/Invoice 2025-10 Studio North.pdf",27721,1761368640],["Documents/Invoices/2025/Invoice 2025-11 Studio North.pdf",28712,1764219780],["Documents/Invoices/2025/Invoice 2025-12 Studio North.pdf",28375,1766198400],["Documents/Invoices/2026/Invoice 2026-01 Studio North.pdf",27985,1768811820],["Documents/Invoices/2026/Invoice 2026-02 Studio North.pdf",28765,1771716900],["Documents/Invoices/2026/Invoice 2026-03 Studio North.pdf",28228,1774242540],["Documents/Invoices/2026/Invoice 2026-04 Studio North.pdf",28467,1776930720],["Documents/Invoices/2026/Invoice 2026-05 Studio North.pdf",28394,1779266160],["Documents/Invoices/2026/Invoice 2026-06 Studio North.pdf",28518,1782261300],["Documents/Invoices/2026/Invoice 2026-07 Studio North.pdf",28153,1784448780],["Documents/Invoices/2026/Invoice 2026-08 Studio North.pdf",27845,1787809740],["Documents/Invoices/2026/Invoice 2026-09 Studio North.pdf",27734,1790396340],["Documents/Invoices/2026/Invoice 2026-10 Studio North.pdf",27727,1792579740],["Documents/Invoices/2026/Invoice 2026-11 Studio North.pdf",28793,1795419060],["Documents/Invoices/2026/Invoice 2026-12 Studio North.pdf",28971,1798256280],["Documents/Invoices/Invoice tracker 2026.xlsx",48910,1798417920],["Documents/Invoices/Invoice template.docx",37822,1748923740],["Downloads/Invoice (1).pdf",91557,1797051720],["Downloads/Invoice (2).pdf",89398,1797036480],["Downloads/invoice_2026_hosting.pdf",63195,1796271660],["Documents/Clients/Harbor Cafe/Harbor Cafe invoice 2026-Q3.pdf",136844,1791189060],["Documents/Clients/Maple Books/Maple Books invoice 2026-Q2.pdf",126431,1782972240],["Documents/Clients/Harbor Cafe/Harbor Cafe menu v3.pdf",870329,1789356600],["Documents/Clients/Harbor Cafe/Harbor Cafe logo.svg",14534,1788048180],["Documents/Clients/Harbor Cafe/Harbor Cafe contract signed.pdf",423861,1787283660],["Documents/Clients/Maple Books/Maple Books poster final.pdf",5307432,1781776320],["Documents/Clients/Maple Books/Maple Books poster final FINAL.pdf",5479888,1781951040],["Documents/Clients/Maple Books/Maple Books brief.docx",60962,1778472060],["Documents/Home/Lease 2026.pdf",1525606,1772338200],["Documents/Home/Home insurance 2026.pdf",694613,1770789780],["Documents/Home/Electricity bill November.pdf",218115,1796353680],["Documents/Home/Floor plan.pdf",1007624,1739769900],["Documents/Home/Passport scan.pdf",1926722,1715234700],["Documents/Home/Vaccination record.pdf",313208,1759383300],["Documents/Work/Resume 2026.pdf",187630,1794189120],["Documents/Work/Resume 2026.docx",43540,1794208620],["Documents/Work/Cover letter.docx",32475,1794199380],["Documents/Work/Quarterly report Q4.pptx",9784110,1798510140],["Documents/Work/Quarterly report Q3.pptx",9407027,1790730840],["Documents/Work/Budget 2027.xlsx",96079,1798587060],["Documents/Work/Budget 2026.xlsx",88932,1767662160],["Documents/Work/Meeting notes December.md",9235,1798593960],["Documents/Work/Meeting notes November.md",12154,1795768560],["Documents/Work/Team photo.jpg",4079670,1792115040],["Documents/Taxes/Tax return 2025.pdf",786467,1779612060],["Documents/Taxes/Tax return 2024.pdf",778022,1747870140],["Documents/Taxes/Receipts 2026.zip",49532327,1797760260],["Documents/Recipes/Kimchi stew.md",4069,1768800300],["Documents/Recipes/Banana bread.md",3053,1775112000],["Documents/Recipes/Grandma's dumplings.pdf",653342,1726452240],["Downloads/boarding-pass-ICN-KEF.pdf",140004,1798524600],["Downloads/hotel confirmation Reykjavik.pdf",97957,1798358580],["Downloads/concert tickets.pdf",338662,1798445340],["Downloads/headphones manual.pdf",4078871,1798259940],["Downloads/museum map.pdf",2236070,1798166340],["Downloads/font-pack.zip",19356504,1798103760],["Downloads/Podcast editor 4.2.dmg",190168607,1796026980],["Downloads/Screenshot tool.dmg",24763059,1791420840],["Downloads/drone footage raw.zip",6629084072,1786516200],["Downloads/old laptop backup.zip",22889887524,1762128540],["Downloads/IMG_4821.jpg",3432458,1798433220],["Downloads/IMG_4822.jpg",3690012,1798452600],["Movies/Iceland/Glacier hike 4K.mov",9383276096,1788489180],["Movies/Iceland/Waterfall timelapse.mov",3337235471,1788604440],["Movies/Wedding/Ceremony full.mp4",15379627098,1749885540],["Movies/Wedding/First dance.mp4",2006830656,1749861840],["Movies/Screen recordings/Demo take 1.mov",923193396,1796973780],["Movies/Screen recordings/Demo take 2.mov",916341232,1796964540],["Movies/Birthday surprise.mp4",757882621,1776844140],["Music/Demos/Piano sketch 3.wav",49692114,1785316440],["Music/Demos/Piano sketch 2.wav",44452269,1784602260],["Music/Demos/Guitar loop.aiff",40558554,1782798420],["Music/Voice memos/Idea for the chorus.m4a",1944757,1797647580],["Music/Voice memos/Interview with Mina.m4a",64509772,1794996060],["Desktop/Screenshot 2026-12-30 at 09.41.12.png",1251412,1798601400,"app-grid"],["Desktop/Screenshot 2026-12-29 at 17.03.55.png",925802,1798540680],["Desktop/Screenshot 2026-12-22 at 11.20.08.png",2154243,1797922260],["Desktop/To do.txt",998,1798604580],[".zshrc",4088,1793578440],[".gitconfig",1022,1772943180],[".ssh/config",993,1771059180],[".config/ghostty/config",2084,1792401720],["Library/Fonts/Harbor Sans.otf",115793,1788051180],["Library/Application Support/Notes backup/notes.sqlite",87211206,1798609800],["Library/Preferences/com.apple.finder.plist",23053,1798597800],["Projects/website/index.html",18582,1797573000],["Projects/website/styles.css",25233,1797555060],["Projects/website/package.json",2043,1796120700],["Projects/website/README.md",5189,1796119500],["Projects/website/.env",994,1796087280],["Projects/weather-app/README.md",7153,1789981020],["Projects/weather-app/package.json",2061,1789981740],["Projects/weather-app/main.swift",11370,1790065800],["Projects/photo-sorter/sort.py",9242,1777954140],["Projects/photo-sorter/README.md",2982,1777942860],["Pictures/Japan/Kamakura sunset.jpg",4198296,1775904060,"sunset-1"],["Pictures/Japan/Enoshima sunset.jpg",3907158,1775991540,"sunset-3"],["Pictures/Portugal/Sunset over Lagos.jpg",4816075,1780368720,"sunset-7"],["Pictures/Portugal/Sunset from the boat.jpg",4126048,1780442160,"sunset-2"],["Pictures/Iceland/Midnight sunset.jpg",4992962,1788678900,"sunset-6"],["Pictures/Home/Balcony sunset.jpg",3388192,1792469760,"sunset-5"],["Pictures/Home/Sunset walk.jpg",3882008,1794099780,"sunset-4"],["Projects/website/assets/sunset-hero.jpg",909072,1797569820,"sunset-8"],["Pictures/Iceland/Northern lights.jpg",5349083,1788771120,"aurora-1"],["Pictures/Iceland/Northern lights 2.jpg",5248323,1788760320,"aurora-2"],["Pictures/Iceland/Vestrahorn.jpg",5437563,1788851280,"mountain-3"],["Pictures/Switzerland/Alps morning.jpg",4872703,1754206320,"mountain-1"],["Pictures/Switzerland/Alps ridge.jpg",4721291,1754290140,"mountain-2"],["Pictures/Portugal/Beach day.jpg",3961047,1780357740,"beach-1"],["Pictures/Jeju/Hyeopjae beach.jpg",4089485,1784941740,"beach-2"],["Pictures/Jeju/Beach at dusk.jpg",3698891,1785060420,"beach-3"],["Pictures/Seoul/Seoul at night.jpg",4510560,1778992980,"city-1"],["Pictures/Seoul/Rooftop view.jpg",4478302,1779089400,"city-2"],["Pictures/Morocco/Sahara dunes.jpg",4008047,1741740960,"desert-1"],["Pictures/Hikes/Foggy forest.jpg",4142204,1790993520,"forest-1"],["Pictures/Hikes/Autumn forest.jpg",4288459,1793406720,"forest-2"],["Pictures/Hikes/Milky way.jpg",5869965,1786664880,"stars-1"],["Library/CloudStorage/GoogleDrive-alex@example.com/My Drive/Kyoto trip/Kyoto itinerary.gdoc",176,1798210000],["Library/CloudStorage/GoogleDrive-alex@example.com/My Drive/Kyoto trip/Kyoto restaurants.gsheet",176,1798050000],["Library/CloudStorage/GoogleDrive-alex@example.com/My Drive/Kyoto trip/Kyoto train tickets.pdf",412000,1797900000],["Library/Mobile Documents/com~apple~CloudDocs/Travel/Kyoto packing list.pages",231000,1797700000],["Library/CloudStorage/OneDrive-Personal/Money/Kyoto budget.xlsx",48200,1797480000],["Library/CloudStorage/GoogleDrive-alex@example.com/My Drive/Shared/Team handbook.gdoc",176,1795300000],["Library/CloudStorage/GoogleDrive-alex@example.com/My Drive/Shared/Logo files.zip",38400000,1793100000],["Library/CloudStorage/OneDrive-Personal/School/Biology notes.docx",884000,1789300000],["Library/Mobile Documents/com~apple~CloudDocs/Scans/Birth certificate.pdf",1900000,1783300000]];
// Korean names for the Korean page, so the demo reads like a Mac here.
const RENAME = T.rename || []; for (const c of CURATED) { const i = c[0].lastIndexOf("/") + 1; let n = c[0].slice(i); for (const [a, b] of RENAME) n = n.replace(a, b); c[0] = c[0].slice(0, i) + n; }
const small = matchMedia("(max-width: 720px)"), calm = matchMedia("(prefers-reduced-motion: reduce)");
const KIND = { folder: 0, doc: 1, image: 2, audio: 3, video: 4, archive: 5, app: 6, other: 7 };
const EXT = {};
for (const [k, l] of Object.entries({ doc: "pdf doc docx xls xlsx ppt pptx txt md rtf pages numbers key csv gdoc gsheet", image: "jpg jpeg png gif heic webp svg tiff", audio: "mp3 wav aiff m4a flac", video: "mov mp4 mkv avi", archive: "zip dmg gz tar 7z", app: "app" })) for (const e of l.split(" ")) EXT[e] = KIND[k];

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
  const trips = ["2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"], scenes = [...new Set(CURATED.map(c => c[3]).filter(Boolean))].filter(s => !/^(sunset|app)/.test(s)), proj = ["website", "weather-app", "photo-sorter", "old-portfolio", "budget-tool", "recipe-site"];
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
const PLAIN = { mode: "exact", path: false, mcase: false, word: false, wild: true }, FRESH = { type: "all", key: "date", asc: false, view: "table", ...PLAIN };
const st = { q: "", ...FRESH, hits: null, ms: 0, sel: -1 };
let order = function (key) {
  if (orders[key]) return orders[key];
  const o = new Uint32Array(N); for (let i = 0; i < N; i++) o[i] = i;
  if (key === "size" || key === "date") { const v = key === "size" ? size : date; o.sort((a, b) => v[a] - v[b]); }
  else { const v = key === "name" ? low : low.map((n, i) => dirs[dir[i]].toLowerCase() + "/" + n); o.sort((a, b) => v[a] < v[b] ? -1 : v[a] > v[b] ? 1 : 0); }
  return orders[key] = o;
}
const UNIT = { "": 1, b: 1, k: 1e3, kb: 1e3, m: 1e6, mb: 1e6, g: 1e9, gb: 1e9 }, TYPES = { documents: 1, images: 2, audio: 3, video: 4, archives: 5, apps: 6 };
const NOW = 1.7986e9; // the sample Mac's "today" (30 Dec 2026)
// The text a word is looked for in: the name, or folder and name with Match Path.
let full, fullLow;
const hay = () => { if (!st.path) return st.mcase ? name : low; full = full || name.map((n, i) => dirs[dir[i]] + "/" + n); return st.mcase ? full : fullLow = fullLow || full.map(s => s.toLowerCase()); };
const letter = c => c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122 || c >= 128;
function whole(s, x) { for (let p = s.indexOf(x); p >= 0; p = s.indexOf(x, p + 1)) { const e = p + x.length; if ((!p || !letter(x.charCodeAt(0)) || !letter(s.charCodeAt(p - 1))) && (e === s.length || !letter(x.charCodeAt(x.length - 1)) || !letter(s.charCodeAt(e)))) return true; } return false; }
function skips(s, x) { let k = 0; for (let i = 0; i < s.length && k < x.length; i++) if (s[i] === x[k]) k++; return k === x.length; }
// Korean initial consonants, as in the app: ㅊㄱㅅ finds 청구서, 청ㄱ finds it while it is being typed.
const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", PAIR = { ㄳ: "ㄱㅅ", ㄵ: "ㄴㅈ", ㄶ: "ㄴㅎ", ㄺ: "ㄹㄱ", ㄻ: "ㄹㅁ", ㄼ: "ㄹㅂ", ㄽ: "ㄹㅅ", ㄾ: "ㄹㅌ", ㄿ: "ㄹㅍ", ㅀ: "ㄹㅎ", ㅄ: "ㅂㅅ" }, JAMO = /[ㄱ-ㅎ]/;
const initials = x => new RegExp([...x.replace(/[ㄱ-ㅎ]/g, c => PAIR[c] || c)].map(c => { const i = CHO.indexOf(c); return i < 0 ? c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : `[${c}${String.fromCharCode(0xac00 + i * 588)}-${String.fromCharCode(0xac00 + i * 588 + 587)}]`; }).join(""), "g");
function matcher(x) {
  if (st.mode === "exact" && JAMO.test(x) && !/[*?]/.test(x)) { const r = initials(x); return s => s.search(r) >= 0; }
  if (st.mode === "fuzzy") return s => skips(s, x);
  if (/[*?]/.test(x)) { const g = x.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*+/g, ".*").replace(/\?/g, "."), r = new RegExp(st.wild ? "^" + g + "$" : g, "su"); return s => r.test(s); }
  return st.word ? s => whole(s, x) : s => s.includes(x);
}
function parse(q) {
  const words = [], tests = [], marks = [];
  if (st.mode === "regex" && q.trim()) { try { return { words, tests, marks, re: new RegExp(q, "i") }; } catch { return { words, tests, marks, bad: true }; } }
  const H = hay();
  for (const m of q.matchAll(/(-?)(?:(\w+):)?(?:"([^"]*)"?|(\S+))?/g)) {
    if (!m[0]) continue; const neg = m[1] === "-", op = m[2]?.toLowerCase(), raw = m[3] ?? m[4] ?? "", v = raw.toLowerCase(), word = st.mcase ? raw : v; let f = null;
    if (op === "ext" && v) { const l = v.split(/[,;]/).map(e => "." + e); f = i => l.some(e => low[i].endsWith(e)); }
    else if (op === "size") { const s = v.match(/^([<>]=?)?([\d.]+)([kmgb]*)$/); if (s && UNIT[s[3]]) { const n = s[2] * UNIT[s[3]], c = s[1] || ">"; f = i => c[0] === "<" ? size[i] < n : size[i] > n; } }
    else if (op === "dm") { const d = { today: 1, week: 7, month: 31, year: 366 }[v]; if (d) f = i => date[i] > NOW - d * 86400; }
    else if (op === "type") { const k = TYPES[v]; if (k) f = i => kind[i] === k; }
    else if (op === "folder" || op === "file") { const k = op === "folder"; f = i => (kind[i] === 0) === k; if (v) { words.push([word]); marks.push(word); } }
    else if (op === "path" && v) f = i => dirs[dir[i]].toLowerCase().includes(v);
    else { const t = op ? op + ":" + word : word; if (!t) continue; const alt = t.split("|").filter(Boolean); if (!alt.length) continue; if (neg) { const l = alt.map(matcher); f = i => !l.some(g => g(H[i])); } else { words.push(alt); marks.push(...alt); continue; } tests.push(f); continue; }
    if (f) tests.push(neg ? (g => i => !g(i))(f) : f);
  }
  return { words, tests, marks };
}
let last = null;
function search() {
  const p = parse(st.q), k = st.type === "all" ? null : st.type === "folders" ? (i => kind[i] === 0) : st.type === "files" ? (i => kind[i] !== 0) : (n => i => kind[i] === n)(TYPES[st.type]);
  const tests = k ? [...p.tests, k] : [...p.tests], src = order(st.key), t0 = performance.now();
  // Adding letters can only remove results, so keep narrowing the last list.
  const H = hay(), plain = st.mode === "exact" && !st.word, simple = plain && /^[^:|"*?ㄱ-ㅎ-]*$/.test(st.q), id = [st.key, st.asc, st.type, st.path, st.mcase].join();
  const words = p.words.map(a => a.map(matcher)); if (p.re) tests.push(i => p.re.test(H[i])); if (p.bad) tests.push(() => false);
  const narrow = simple && last && last.id === id && last.q && st.q.startsWith(last.q), from = narrow ? last.hits : src, back = !narrow && !st.asc;
  let out;
  if (!p.words.length && !tests.length) { out = src; if (!st.asc) out = order(st.key + "-") ; }
  else { out = []; const one = simple && p.words.length === 1 && p.words[0].length === 1 && !tests.length ? p.words[0][0] : null, n = from.length;
    for (let j = 0; j < n; j++) { const i = back ? from[n - 1 - j] : from[j], s = H[i];
      if (one !== null) { if (s.includes(one)) out.push(i); continue; }
      let ok = true; for (const alt of words) { let hit = false; for (const g of alt) if (g(s)) { hit = true; break; } if (!hit) { ok = false; break; } }
      if (ok) for (const f of tests) if (!f(i)) { ok = false; break; }
      if (ok) out.push(i); } }
  st.ms = performance.now() - t0; st.hits = out; st.marks = p.marks; st.re = p.re; st.bad = p.bad; st.sel = -1;
  last = simple ? { q: st.q, id, hits: out } : null;
}
{ const plain = order; order = key => { if (!key.endsWith("-")) return plain(key); return orders[key] || (orders[key] = plain(key.slice(0, -1)).slice().reverse()); }; }

/* ---------- drawing ---------- */
const el = { input: $("input", root), ghost: $(".ghost", root), clear: $(".clear", root), scroll: $(".scroll", root), space: $(".space", root), pane: $(".pane", root), count: $(".count", root), total: $(".total", root), ms: $(".ms", root), look: $(".look", root), toast: $(".toast", root), head: $(".thead", root), none: $(".none", root) };
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), fmt = n => n.toLocaleString("en-US");
const fsize = b => b < 1e3 ? b + " B" : b < 1e6 ? Math.round(b / 1e3) + " KB" : b < 1e9 ? (b / 1e6).toFixed(b < 1e7 ? 1 : 0) + " MB" : (b / 1e9).toFixed(2) + " GB";
const fdate = t => new Date(t * 1000 + 324e5).toISOString().slice(0, 16).replace("T", ", ");
// Which letters of "folder/name" matched, as in the app: every hit, or the letters a fuzzy search used.
function hits(i) {
  const n = name[i], d = dirs[dir[i]], s = st.path ? d + "/" + n : n, l = st.mcase ? s : s.toLowerCase(), on = new Uint8Array(s.length), at = s.length - n.length;
  if (st.re) { const m = st.re.exec(s); if (m) on.fill(1, m.index, m.index + m[0].length); }
  else if (l.length === s.length) for (const m of st.marks) {
    if (!m || /[*?]/.test(m)) continue;
    if (st.mode === "exact" && JAMO.test(m)) { for (const h of l.matchAll(initials(m))) on.fill(1, h.index, h.index + h[0].length); continue; }
    if (st.mode === "fuzzy" && !l.includes(m, at)) { let from = at; if (!skips(l.slice(at), m)) from = 0; let k = 0, e = from; while (e < l.length && k < m.length) if (l[e++] === m[k]) k++; if (k === m.length) while (k) if (l[--e] === m[k - 1]) { on[e] = 1; k--; } }
    else for (let p = l.indexOf(m); p >= 0; p = l.indexOf(m, p + m.length)) on.fill(1, p, p + m.length);
  }
  return [mark(n, on.subarray(at)), st.path ? mark(d, on) : esc(d)];
}
function mark(s, on) {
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
  for (let j = a; j < b; j++) { const i = st.hits[j], r = Math.floor(j / g.c), s = j === st.sel, [nm, dr] = hits(i);
    if (st.view === "grid") o += `<div class="cell${s ? " sel" : ""}" role="option" aria-selected="${s}" id="r${j}" data-j="${j}" style="top:${r * g.h}px;left:${(j % g.c) * 100 / g.c}%;width:${100 / g.c}%;height:${g.h}px">${icon(i, "big")}<span>${nm}</span></div>`;
    else o += `<div class="row${r % 2 ? " odd" : ""}${s ? " sel" : ""}" role="option" aria-selected="${s}" id="r${j}" data-j="${j}" style="top:${r * g.h}px;height:${g.h}px"><span class="n">${icon(i)}<span>${nm}</span></span><span class="p">${dr}</span><span class="s">${fsize(size[i])}</span><span class="d">${fdate(date[i])}</span></div>`; }
  el.space.innerHTML = o; el.none.hidden = n > 0; if (!n) el.none.textContent = st.bad ? T.bad : T.none;
}
const paper = i => { const s = name[i], k = kind[i]; if (scene[i]) return `<img src="${img(i)}" alt="">`; if (k === 1) return `<div class="paper"><i>${esc(s.replace(/\.\w+$/, ""))}</i>${"<u></u>".repeat(9)}</div>`; return icon(i, "huge"); };
function pane() {
  if (st.view !== "preview") return; const i = st.hits[st.sel < 0 ? 0 : st.sel];
  el.pane.innerHTML = i === undefined ? "" : `<div class="shot">${paper(i)}</div><h4>${esc(name[i])}</h4><dl><dt>${T.size}</dt><dd>${fsize(size[i])}</dd><dt>${T.modified}</dt><dd>${fdate(date[i])}</dd><dt>${T.where}</dt><dd>${esc(dirs[dir[i]])}</dd></dl>`;
}
function draw(keep) {
  root.dataset.view = st.view; if (!keep) el.scroll.scrollTop = 0; closeLook();
  rows(); pane(); el.count.textContent = T.results(fmt(st.hits.length), st.hits.length); el.total.textContent = T.files(fmt(N)); el.ms.textContent = st.ms.toFixed(1) + " ms";
  el.clear.hidden = !st.q; el.ghost.textContent = st.q; drawMode();
  $$("[data-type]", root).forEach(b => b.setAttribute("aria-pressed", b.dataset.type === st.type)); $$("[data-view]").forEach(b => b !== root && b.setAttribute("aria-pressed", b.dataset.view === st.view));
  $$("[data-key]", root).forEach(b => { const on = b.dataset.key === st.key; b.classList.toggle("on", on); b.classList.toggle("asc", on && st.asc); b.setAttribute("aria-label", b.textContent.trim() + (on ? (st.asc ? T.asc : T.desc) : "")); });
  if (spots.n) spots.place();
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
const film = { on: false, t: 0, to: 0, k: 0, j: 0, last: 0, away: false }, spots = {};
const mine = () => { root.classList.add("touched"); };
function take() { if (!film.on && !root.classList.contains("ghosting")) return; film.on = false; root.classList.remove("ghosting"); wipe(); playState(); }
function set(q, o = {}) { Object.assign(st, { q }, o); el.input.value = q; run(); }
el.input.addEventListener("focus", () => { mine(); if (root.classList.contains("ghosting")) { take(); tabs(-1); el.input.select(); } });
$(".invite", root).addEventListener("click", () => { take(); tabs(-1); set("", FRESH); el.input.focus({ preventScroll: true }); });
el.input.addEventListener("input", () => { take(); own = !!el.input.value.trim(); if (tabEls.some(b => b.getAttribute("aria-pressed") === "true") || !own) tabs(-1); st.q = el.input.value.trimStart(); run(); });
el.input.addEventListener("keydown", e => { if (e.isComposing) return; if (e.key === "ArrowDown" || (e.key === "Enter" && st.hits.length)) { e.preventDefault(); take(); el.scroll.focus({ preventScroll: true }); if (st.sel < 0) select(0); } else if (e.key === "Escape") { own = false; set("", { type: "all" }); } });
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
el.clear.addEventListener("click", () => { take(); own = false; tabs(-1); set("", { type: "all" }); el.input.focus({ preventScroll: true }); });
const chip = t => { st.type = t; run(); }, sort = k => { if (st.key === k) st.asc = !st.asc; else { st.key = k; st.asc = k === "name" || k === "path"; } run(); }, view = v => { st.view = v; draw(); };
$$("[data-type]", root).forEach(b => b.addEventListener("click", () => { take(); tabs(-1); chip(b.dataset.type); }));
$$("[data-key]", root).forEach(b => b.addEventListener("click", () => { take(); tabs(-1); sort(b.dataset.key); }));
$$("[data-view]").forEach(b => b !== root && b.addEventListener("click", () => { take(); view(b.dataset.view); }));

/* ---------- match mode menu ---------- */
const modeBtn = $(".modebtn", root), menu = $(".menu", root), items = $$("button", menu);
const isOn = k => k in PLAIN ? st[k] : st.mode === k, off = k => k === "wild" ? st.mode !== "exact" : k === "word" ? st.mode !== "exact" : k === "mcase" && st.mode === "regex";
function drawMode() { modeBtn.firstElementChild.textContent = { exact: "Exact", fuzzy: "Fuzzy", regex: "Regex" }[st.mode] + (st.path ? " · Path" : "") + (st.mcase ? " · Aa" : "") + (st.word ? " · W" : ""); items.forEach(b => { b.setAttribute("aria-checked", isOn(b.dataset.m)); b.setAttribute("aria-disabled", off(b.dataset.m)); }); }
function openMenu(yes, back) { menu.hidden = !yes; modeBtn.setAttribute("aria-expanded", yes); if (yes) { take(); (items.find(b => b.getAttribute("aria-checked") === "true") || items[0]).focus({ preventScroll: true }); } else if (back) el.input.focus({ preventScroll: true }); }
// Picking one explains it. With nothing of the visitor's own in the field, it also shows an example.
let own = false;
function pick(k) {
  if (off(k)) return; take(); tabs(-1);
  if (k in PLAIN) st[k] = !st[k]; else st.mode = k;
  const [q, on, no] = T.modes[k], shown = k === "wild" ? !st[k] : isOn(k);
  if (shown && !own) { st.q = q; el.input.value = q; st.type = "all"; }
  run(); note.textContent = (shown ? on : no) + " ";
  if (shown && st.q !== q) { const b = document.createElement("button"); b.type = "button"; b.className = "eg"; b.textContent = T.eg + q; b.addEventListener("click", () => { own = false; set(q, { type: "all" }); b.remove(); }); note.append(b); }
}
modeBtn.addEventListener("click", () => openMenu(menu.hidden));
items.forEach(b => b.addEventListener("click", () => { if (off(b.dataset.m)) return; pick(b.dataset.m); openMenu(false); modeBtn.focus({ preventScroll: true }); }));
menu.addEventListener("keydown", e => { const i = items.indexOf(document.activeElement), k = e.key; if (k === "ArrowDown") items[(i + 1) % items.length].focus(); else if (k === "ArrowUp") items[(i + items.length - 1) % items.length].focus(); else if (k === "Escape") { openMenu(false); modeBtn.focus({ preventScroll: true }); } else if (k === "Tab") { openMenu(false); return; } else return; e.preventDefault(); e.stopPropagation(); });
document.addEventListener("pointerdown", e => { if (!menu.hidden && !e.target.closest(".menu,.modebtn")) openMenu(false); });
// The app's own shortcuts, on a Mac only: elsewhere Control-R and Control-F belong to the browser.
if (/Mac/.test(navigator.platform)) root.addEventListener("keydown", e => { if (!e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return; const k = { e: "exact", f: "fuzzy", r: "regex", u: "path", i: "mcase", b: "word" }[e.key.toLowerCase()]; if (!k) return; e.preventDefault(); e.stopPropagation(); openMenu(false); pick(k !== "exact" && st.mode === k ? "exact" : k); }, true);
new ResizeObserver(() => st.hits && rows()).observe(el.scroll);

/* ---------- the film: six examples on one clock, so it can be paused and scrubbed like a video ---------- */
const stage = $("#try"), playBtn = $("#play"), note = $("#note"), tabEls = $$("[data-story]"), bar = $("#seek"), clock = $(".clock"), knob = $(".knob"), fills = $$(".track i"), arrow = $(".arrow"), tap = $(".tap"), keycap = $(".keycap"), coach = $(".coach");
const STORY = [
  { type: T.words[0] },
  { type: T.words[1], click: [{ at: "[data-view=grid]:not(.win)", say: T.says[0], side: "left", run: () => view("grid"), hold: 1000 }, { at: "[data-j='0']", run: () => { if (small.matches) openLook(); else select(0); }, hold: small.matches ? 300 : 500 }], space: !small.matches },
  { type: "pdf", hold: 1500 },
  { type: T.words[2] },
  { click: [{ at: "[data-type=video]", say: T.says[1], run: () => set("", { type: "video" }), hold: 1500 }, { at: "[data-key=size]", say: T.says[2], side: "left", run: () => { sort("size"); root.classList.add("sized"); }, hold: 1400 }] },
  { type: ".zshrc", hold: 1700 },
].map(s => {
  let t = 250; const ev = [], put = run => ev.push([t, run]);
  // Move there, press with a visible ripple, let go.
  const click = (b, run) => {
    put(() => aim(b())); t += 640; put(() => { b().classList.add("press"); arrow.classList.add("down"); ripple(); }); t += 230;
    put(() => { b().classList.remove("press"); arrow.classList.remove("down"); run(); });
  };
  if (s.type) { put(() => root.classList.add("asleep")); click(() => $(".box", root), () => root.classList.remove("asleep")); t += 260; }
  for (let i = 1; i <= (s.type || "").length; i++) { put(() => set(s.type.slice(0, i))); t += i < 4 ? 190 : 110; }
  if (s.click) t += 250;
  for (const c of s.click || []) { const b = () => $(c.at, c.at[1] === "d" && c.at.includes("-j") ? root : document); click(b, () => { c.run(); if (c.say) tell(b(), c.say, c.side); else coach.hidden = true; }); t += c.hold || 600; }
  if (s.space) { put(() => { keycap.hidden = false; }); t += 420; put(() => keycap.classList.add("down")); t += 200; put(() => { keycap.classList.remove("down"); openLook(); }); t += 350; put(() => { keycap.hidden = true; }); t += 200; }
  return { ev, len: t + (s.hold || 1900) };
});
const START = STORY.map((s, i) => STORY.slice(0, i).reduce((a, b) => a + b.len, 0)), TOTAL = START.at(-1) + STORY.at(-1).len;
const mmss = t => "0:" + String(Math.floor(t / 1000)).padStart(2, "0");
function tabs(n) { tabEls.forEach((b, i) => b.setAttribute("aria-pressed", i === n)); note.textContent = n < 0 ? T.free : T.notes[n]; slide(tabEls[Math.max(0, n)]); }
function playState() {
  const over = film.t >= TOTAL; playBtn.setAttribute("aria-label", film.on ? T.pause : over ? T.again : T.play); playBtn.classList.toggle("playing", film.on); playBtn.classList.toggle("over", over && !film.on);
}
function progress() {
  fills.forEach((f, i) => f.style.transform = `scaleX(${Math.max(0, Math.min(1, (film.t - START[i]) / STORY[i].len))})`);
  knob.style.left = film.t / TOTAL * 100 + "%"; bar.value = film.t; const s = mmss(film.t) + " / " + mmss(TOTAL); if (clock.textContent !== s) { clock.textContent = s; bar.setAttribute("aria-valuetext", s + ", " + tabEls[film.k].textContent); }
}
const within = (r, R) => ({ x: r.left - R.left, y: r.top - R.top, w: r.width, h: r.height });
const below = b => b.getBoundingClientRect().top > innerHeight - 20;
// Brings a button into view inside its own strip, never moving the page.
function slide(b) { const p = b.parentNode, x = b.getBoundingClientRect(), y = p.getBoundingClientRect(); if (x.left < y.left + 16) p.scrollLeft += x.left - y.left - 40; else if (x.right > y.right - 16) p.scrollLeft += x.right - y.right + 40; }
// The pointer that shows what is being pressed.
function aim(b) {
  slide(b); if (below(b)) return;
  const r = within(b.getBoundingClientRect(), stage.getBoundingClientRect()), W = within(root.getBoundingClientRect(), stage.getBoundingClientRect()), go = (x, y) => { tap.style.left = x + "px"; tap.style.top = y + "px"; arrow.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; };
  if (arrow.hasAttribute("hidden")) { arrow.style.transition = "none"; go(W.x + W.w * .5, W.y + Math.min(W.h, 420) * .7); arrow.removeAttribute("hidden"); arrow.getBoundingClientRect(); arrow.style.transition = ""; }
  coach.hidden = true; go(r.x + Math.min(r.w * (r.w > 200 ? .42 : .6), r.w - 8), r.y + r.h * .55);
}
function ripple() {
  if (!film.on || arrow.hasAttribute("hidden")) return; tap.hidden = false;
  tap.animate([{ transform: "scale(.25)", opacity: 1 }, { transform: "scale(1)", opacity: 0 }], { duration: 620, easing: "cubic-bezier(.23,1,.32,1)" }).onfinish = () => { tap.hidden = true; };
}
function tell(b, text, side) {
  coach.textContent = text; coach.hidden = false; const R = stage.getBoundingClientRect(), r = within(b.getBoundingClientRect(), R), W = within(root.getBoundingClientRect(), R), w = coach.offsetWidth, h = coach.offsetHeight;
  if (below(b)) { coach.dataset.side = "none"; coach.style.transform = `translate(${Math.round(W.x + (W.w - w) / 2)}px,${Math.round(W.y + 70)}px)`; return; }
  const x = side === "left" ? Math.max(W.x, r.x - w - 14) : Math.max(W.x, Math.min(W.x + W.w - w, r.x + r.w / 2 - w / 2)), y = side === "left" ? r.y + r.h - h : r.y + r.h + 30;
  coach.dataset.side = side || "up"; coach.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; coach.style.setProperty("--ax", r.x + r.w / 2 - x + "px");
}
function wipe(keep) { if (!keep) arrow.setAttribute("hidden", ""); coach.hidden = keycap.hidden = true; keycap.classList.remove("down"); arrow.classList.remove("down"); root.classList.remove("sized", "asleep"); $$(".press", stage).forEach(b => b.classList.remove("press")); }
function chapter(k, keep) { film.k = k; film.j = 0; own = false; openMenu(false); wipe(keep); tabs(k); root.classList.add("ghosting"); set("", FRESH); }
function due() { const s = STORY[film.k]; while (film.j < s.ev.length && s.ev[film.j][0] <= film.t - START[film.k]) s.ev[film.j++][1](); }
Object.assign(film, {
  jump(t) { spots.clear(); $(".chips", root).scrollLeft = 0; film.t = Math.max(0, Math.min(TOTAL - 1, t)); let k = STORY.length - 1; while (START[k] > film.t) k--; chapter(k); due(); progress(); playState(); },
  play(to = TOTAL) { film.on = true; film.to = to; film.last = 0; playState(); requestAnimationFrame(film.tick); },
  stop() { film.on = false; playState(); },
  tick(now) {
    if (!film.on) return; const dt = film.last ? Math.min(100, now - film.last) : 0; film.last = now; film.t = Math.min(film.to, film.t + dt);
    if (film.t >= film.to) { film.on = false; if (film.to >= TOTAL) film.finish(); else { film.t -= 1; progress(); playState(); } return; }
    if (film.k + 1 < STORY.length && film.t >= START[film.k + 1]) chapter(film.k + 1, true); due(); progress(); requestAnimationFrame(film.tick);
  },
  // The end: everything that can be pressed is marked at once.
  finish() { film.on = false; film.t = TOTAL; film.k = STORY.length - 1; wipe(); $(".chips", root).scrollLeft = 0; root.classList.remove("ghosting", "touched"); tabs(-1); own = false; set("", FRESH); progress(); playState(); spots.open(); },
});
STORY.forEach((s, i) => fills[i].parentNode.style.flexGrow = s.len); bar.max = TOTAL;
tabEls.forEach((b, i) => b.addEventListener("click", () => { if (calm.matches) { film.stop(); film.jump(START[i] + STORY[i].len - 1); } else { film.jump(START[i]); film.play(START[i] + STORY[i].len); } }));
playBtn.addEventListener("click", () => { if (film.on) return film.stop(); film.jump(film.t >= TOTAL ? 0 : film.t); film.play(); });
{
  let resume = null; bar.addEventListener("input", () => { const t = +bar.value; if (resume === null) resume = film.on || film.t >= TOTAL; film.on = false; film.jump(t); });
  bar.addEventListener("change", () => { if (resume && !calm.matches) film.play(); resume = null; });
}
$$("[data-try]").forEach(b => b.addEventListener("click", () => { take(); spots.clear(); tabs(-1); own = false; set(b.dataset.try, FRESH); stage.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "start" }); el.input.focus({ preventScroll: true }); }));
new IntersectionObserver(([e]) => { if (!e.isIntersecting && film.on) { film.stop(); film.away = true; } else if (e.isIntersecting && film.away) { film.away = false; if (root.classList.contains("ghosting")) film.play(film.to); } }).observe(root);

/* ---------- your turn: a ring on everything that can be pressed. The notes go at the first press, each ring when its own spot is used ---------- */
{
  const layer = $(".spots"), photo = () => { const h = st.hits.slice(0, small.matches ? 5 : 9), j = h.findIndex(i => kind[i] === 2); return j < 0 ? Math.max(0, h.findIndex(i => kind[i])) : j; }, look = () => { select(photo()); el.scroll.focus({ preventScroll: true }); openLook(); };
  const all = [
    { at: () => $(".box", root), r: 13 },
    { at: () => modeBtn, r: 11, side: "up", go: () => openMenu(true) },
    { at: () => $(".chips", root), r: 18, side: "right", chips: true, go: () => $("[data-type=video]", root).click() },
    { at: () => $("[data-key=size]", root), r: 8, side: "up", go: () => $("[data-key=size]", root).click() },
    { at: () => $(`#r${photo()} .n`, root), r: 8, side: "up", row: true, go: look },
    { at: () => $(".views"), r: 14, side: "down", go: () => $(".views [data-view=grid]").click() },
  ];
  let live = [], notes = false;
  const drop = s => { s.ring.remove(); s.label?.remove(); live = live.filter(x => x !== s); };
  const hush = () => { if (!notes) return; notes = false; live.forEach(s => { s.label?.remove(); s.label = null; }); live.filter(s => s.row).forEach(drop); };
  Object.defineProperties(spots, { n: { get: () => live.length }, notes: { get: () => notes } });
  Object.assign(spots, {
    open() {
      spots.clear(); notes = true; st.sel = photo(); rows();
      live = all.map((s, i) => { const o = { ...s, ring: document.createElement("i") }; layer.append(o.ring); if (s.side) { const b = o.label = document.createElement("button"); b.type = "button"; b.tabIndex = -1; b.textContent = s.row && small.matches ? T.tapRow : T.spots[i - 1]; b.dataset.side = s.side; b.addEventListener("click", () => { mine(); hush(); drop(o); s.go(); }); layer.append(b); } return o; });
      spots.place();
    },
    clear() { [...live].forEach(drop); notes = false; },
    place() {
      if (!live.length) return; const R = stage.getBoundingClientRect(), W = within(root.getBoundingClientRect(), R);
      for (const s of live) {
        const t = s.at(), q = t && t.getBoundingClientRect(); s.ring.hidden = !q || !q.width; if (s.label) s.label.hidden = s.ring.hidden; if (s.ring.hidden) continue;
        let { x, y, w, h } = within(q, R); if (s.chips) { const z = within(t.lastElementChild.getBoundingClientRect(), R); w = Math.min(z.x + z.w, W.x + W.w - 8) - x - 7; x += 7; y += 4; h -= 8; } if (s.row) w = Math.min(w, small.matches ? 230 : 300);
        const g = s.row || s.at() === $("[data-key=size]", root) ? 0 : 3; Object.assign(s.ring.style, { left: x - g + "px", top: y - g + "px", width: w + g * 2 + "px", height: h + g * 2 + "px", borderRadius: s.r + "px" });
        const b = s.label; if (!b) continue; const bw = b.offsetWidth, bh = b.offsetHeight; let bx = x + Math.min(w / 2, 90) - bw / 2, by = y + h + 14;
        if (s.side === "down") by = y - bh - 14; if (s.side === "right") { bx = x + w + 17; by = y + (h - bh) / 2; if (bx + bw > W.x + W.w - 8) b.hidden = true; }
        bx = Math.max(W.x + 4, Math.min(W.x + W.w - bw - 4, bx)); b.style.transform = `translate(${Math.round(bx)}px,${Math.round(by)}px)`; b.style.setProperty("--ax", Math.max(14, Math.min(bw - 14, x + Math.min(w / 2, 90) - bx)) + "px");
      }
    },
  });
  stage.addEventListener("pointerdown", e => { if (!e.target.closest(".spots")) hush(); }, true);
  stage.addEventListener("click", e => { [...live].filter(s => s.at()?.contains(e.target)).forEach(drop); }, true);
  stage.addEventListener("focusin", e => { if (e.target.closest(".spots")) return; if (e.target === el.input) live.filter(s => s.r === 13).forEach(drop); hush(); });
  addEventListener("keydown", e => { if (e.key === "Escape") hush(); else if (e.key === " " && notes && document.activeElement === document.body && root.getBoundingClientRect().bottom > 120) { e.preventDefault(); mine(); hush(); look(); } });
  addEventListener("resize", () => spots.place()); el.scroll.addEventListener("scroll", hush, { passive: true }); document.fonts?.ready.then(() => spots.place());
}

build(small.matches ? 80000 : 200000); st.key = "date"; run(); root.classList.add("ready");
progress(); if (calm.matches) film.finish(); else setTimeout(() => { if (document.activeElement !== el.input && !root.classList.contains("touched")) { film.jump(0); film.play(); } }, 500);
setTimeout(() => { order("size"); order("size-"); }, 1500);
window.MV = { film, spots, STORY, START, TOTAL, st, set, chip, sort, view, N: () => N };
})();
