// The page, once per language. Text lives in text.mjs.
const sym = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-folder" viewBox="0 0 32 32"><path d="M3 9a3 3 0 0 1 3-3h7l3 3h10a3 3 0 0 1 3 3v2H3z" fill="#3f9fe8"/><path d="M3 12h26v11a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" fill="#63b8f5"/></symbol>
<symbol id="i-doc" viewBox="0 0 32 32"><path d="M8 3h11l6 6v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="#b9c4bf"/><path d="M19 3v6h6" fill="#e4ebe8" stroke="#b9c4bf"/><path class="tag" d="M6 18h19v6H6z" style="fill:var(--tag,#8a9a93)"/><path d="M10 12h8M10 15h11" stroke="#c3cdc9" stroke-width="1.4"/></symbol>
<symbol id="i-image" viewBox="0 0 32 32"><rect x="3" y="6" width="26" height="20" rx="3" fill="#7cc4f4"/><path d="M3 23l8-8 6 6 4-4 8 7v0a3 3 0 0 1-3 2H6a3 3 0 0 1-3-3z" fill="#2f9e6b"/><circle cx="22" cy="12" r="2.6" fill="#ffd84a"/></symbol>
<symbol id="i-audio" viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" rx="5" fill="#f2557b"/><path d="M13 21V10l9-2v11" fill="none" stroke="#fff" stroke-width="2"/><circle cx="11" cy="21" r="2.6" fill="#fff"/><circle cx="20" cy="19" r="2.6" fill="#fff"/></symbol>
<symbol id="i-video" viewBox="0 0 32 32"><rect x="3" y="7" width="26" height="18" rx="3" fill="#2d3563"/><path d="M13.5 12l7 4-7 4z" fill="#fff"/></symbol>
<symbol id="i-archive" viewBox="0 0 32 32"><path d="M8 3h16a2 2 0 0 1 2 2v22a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#f1efe6" stroke="#c9c2a8"/><path d="M14 4h2v3h-2zM16 7h2v3h-2zM14 10h2v3h-2zM16 13h2v3h-2z" fill="#8d8567"/><rect x="13" y="18" width="6" height="7" rx="1.5" fill="#8d8567"/></symbol>
<symbol id="i-app" viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" rx="6" fill="#5b8def"/><circle cx="16" cy="16" r="6" fill="#fff"/></symbol>
<symbol id="i-code" viewBox="0 0 32 32"><path d="M8 3h11l6 6v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="#c4cdc9"/><path d="M19 3v6h6" fill="#e9eeec" stroke="#c4cdc9"/></symbol>
</defs></svg>`;
const lens = `<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12.7 12.7L17 17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`;
const arrow = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v10M5.5 9L10 13.5 14.5 9M4 17h12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const max = 783033;
export function page(t, sample, js) {
  const b = t.base, cta = c => `<a class="btn ${c}" data-dl href="https://github.com/kim-dongryeong/maverything/releases/latest">${arrow}<span>${t.download}</span></a>`;
  const code = (label, s) => `<div class="code"><div class="codehead"><span>${label}</span><button type="button" data-copy>${t.copy}</button></div><pre tabindex="0"><code>${s}</code></pre></div>`;
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="${t.title}">
<meta property="og:description" content="${t.desc}">
<meta property="og:url" content="${t.url}">
<meta property="og:image" content="https://kimdongryeong.kr/maverything/assets/img/${t.og}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#c9f55c">
<link rel="canonical" href="${t.url}">
<link rel="alternate" hreflang="en" href="https://kimdongryeong.kr/maverything/">
<link rel="alternate" hreflang="ko" href="https://kimdongryeong.kr/maverything/ko/">
<link rel="alternate" hreflang="x-default" href="https://kimdongryeong.kr/maverything/">
<link rel="icon" href="${b}docs/img/AppIcon.png">
<link rel="preload" href="${b}assets/fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${b}assets/site.css">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Maverything", operatingSystem: "macOS 14 or later", applicationCategory: "UtilitiesApplication", description: t.desc, url: t.url, image: "https://kimdongryeong.kr/maverything/assets/img/og.png", downloadUrl: "https://github.com/kim-dongryeong/maverything/releases/latest", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, author: { "@type": "Person", name: "Kim Dongryeong", url: "https://kimdongryeong.kr/" } })}</script>
</head>
<body>
${sym}
<a class="skip" href="#main">${t.skip}</a>
<div class="field">
<nav class="wrap" aria-label="${t.navLabel}">
  <a class="brand" href="#top"><img src="${b}docs/img/AppIcon.png" width="40" height="40" alt="">Maverything</a>
  <div class="links"><a href="#questions">${t.navQ}</a><a href="${t.otherHref}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.other}</a><a class="only-wide" href="https://github.com/kim-dongryeong/maverything">GitHub</a></div>
</nav>
<header class="wrap hero" id="top">
  <h1>${t.h1}</h1>
  <div class="pitch"><p>${t.lead}</p><div class="get">${cta("")}<small><span data-ver></span>${t.free}</small></div></div>
</header>
<section class="wrap stage" id="try" aria-label="${t.demoLabel}">
  <div class="handson"><p><strong>${t.hands[0]}</strong> ${t.hands[1]}</p><div class="views" role="group" aria-label="${t.viewLabel}"><span>${t.viewWord}</span>${[["table", t.views[0]], ["compact", t.views[1]], ["preview", t.views[2]], ["grid", t.views[3]]].map(([k, l]) => `<button type="button" data-view="${k}" aria-pressed="false">${l}</button>`).join("")}</div></div>
  <div class="stories" role="group" aria-label="${t.storyLabel}">
    ${t.stories.map((s, i) => `<button type="button" data-story="${i}" aria-pressed="false">${s}</button>`).join("")}
  </div>
  <div class="player"><button type="button" id="play" class="playbtn" aria-label="${t.demo.play}"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="pl" d="M6 4l10 6-10 6z"/><path class="pa" d="M5 4h4v12H5zM11 4h4v12h-4z"/><path class="re" d="M4.500 10a5.500 5.500 0 1 0 1.700-4M6.500 2.500v4h4" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="track">${t.stories.map(() => "<span><i></i></span>").join("")}<b class="knob"></b><input type="range" id="seek" min="0" max="100" value="0" step="100" aria-label="${t.demo.seek}"></div><span class="clock" aria-hidden="true"></span></div>
  <div class="win" id="demo">
    <div class="chrome"><i></i><i></i><i></i><b>Maverything</b>
      <div class="search"><div class="box"><label>${lens}<input type="text" placeholder="${t.holder}" aria-label="${t.inputLabel}" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" enterkeyhint="search"></label><span class="ghost" aria-hidden="true"></span><button type="button" class="clear" hidden aria-label="${t.clear}"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="M5.5 5.5l5 5m0-5l-5 5" stroke="var(--card)" stroke-width="1.5" stroke-linecap="round"/></svg></button><button type="button" class="invite"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 3c2 0 3 1 3 2.5v9C10 16 9 17 7 17m6-14c-2 0-3 1-3 2.5m0 9c0 1.5 1 2.5 3 2.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>${t.invite[0]}</span><span class="short">${t.invite[1]}</span></button></div>
      <button type="button" class="modebtn" aria-haspopup="menu" aria-expanded="false" title="Match Mode"><span>Exact</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
    </div>
    <div class="chips" role="group" aria-label="${t.chipsLabel}">${["All", "Folders", "Files", "Documents", "Images", "Audio", "Video", "Archives", "Apps"].map(c => `<button type="button" data-type="${c.toLowerCase()}" aria-pressed="false">${c}</button>`).join("")}</div>
    <div class="thead"><button type="button" data-key="name">Name</button><button type="button" data-key="path">Path</button><button type="button" data-key="size">Size</button><button type="button" data-key="date">Date Modified</button></div>
    <div class="mid"><div class="scroll" tabindex="0" role="listbox" aria-label="${t.listLabel}"><div class="space"></div><p class="none" hidden>${t.none}</p></div><div class="pane"></div></div>
    <div class="status"><span class="count" role="status"></span><span class="total"></span><span class="ms"></span></div>
    <div class="menu" role="menu" aria-label="Match Mode" hidden><p>Match Mode</p>${[["exact", "Exact", "⌃E"], ["fuzzy", "Fuzzy", "⌃F"], ["regex", "Regex", "⌃R"], 0, ["path", "Match Path", "⌃U"], ["mcase", "Match Case", "⌃I"], ["word", "Match Whole Word", "⌃B"], 0, ["wild", "Wildcards Match Whole Name", ""]].map((m, i) => m ? `<button type="button" role="menuitem${i < 3 ? "radio" : "checkbox"}" tabindex="-1" data-m="${m[0]}" aria-checked="false"><span>${m[1]}<small>${t.menu[m[0]]}</small></span><kbd class="cut">${m[2]}</kbd></button>` : "<hr>").join("")}</div>
    <div class="look" hidden></div><div class="toast" role="status"></div>
  </div>
  <div class="spots" aria-hidden="true"></div><div class="coach" aria-hidden="true" hidden></div>
  <div class="keycap" aria-hidden="true" hidden>space</div><div class="tap" aria-hidden="true" hidden></div>
  <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true" hidden><path d="M4 2l15 12.500-6.700.8 3.700 7-3 1.500-3.600-7.100L4 21.500z" fill="#111" stroke="#fff" stroke-width="1.600" stroke-linejoin="round"/></svg>
  <p id="note">${t.demo.free}</p>
</section>
</div>

<main id="main">
<section class="wrap letters">
  <div class="say"><h2>${t.lettersH}</h2><p>${t.lettersP}</p></div>
  <ol class="drop">${[["", max], ["i", 501463], ["in", 245406], ["inv", 576], ["invo", 204], ["invoice", 50], ["invoice 2026", 16]].map(([q, n], i) => `<li style="--w:${(n / max * 100).toFixed(3)}%"><span class="typed">${q ? q : `<em>${t.nothing}</em>`}</span><span class="bar"></span><strong>${n.toLocaleString("en-US")}</strong></li>`).join("")}</ol>
  <p class="foot">${t.lettersFoot}</p>
</section>

<section class="spot"><div class="wrap">
  <div class="say"><h2>${t.spotH}</h2><p>${t.spotP}</p></div>
  <table><thead><tr><th scope="col">${t.spotCols[0]}</th><th scope="col">Spotlight</th><th scope="col">Maverything</th></tr></thead>
  <tbody>${[[".zshrc", 0, 5, 0], [".gitconfig", 0, 1, 1], ["node_modules", 118, 581, 2], ["hosts", 43, 305, 3]].map(([q, a, m, i]) => `<tr><th scope="row"><span class="pill">${lens}${q}</span><small>${t.spotWhat[i]}</small></th><td${a ? "" : ' class="zero"'}>${a}</td><td>${m}</td></tr>`).join("")}</tbody></table>
  <p class="foot">${t.spotFoot}</p>
</div></section>

<section class="wrap cloud">
  <div class="say"><h2>${t.cloudH}</h2><p>${t.cloudP}</p><button type="button" class="btn" data-try="${t.demo.words[2]}">${lens}<span>${t.cloudTry}</span></button></div>
  <ul>${t.cloudRows.map(([s, f, w]) => `<li><span class="svc">${s}</span><span class="file"><svg viewBox="0 0 32 32" aria-hidden="true"><use href="#i-doc"/></svg><span>${f}<small>${w}</small></span></span></li>`).join("")}</ul>
</section>

<section class="wrap real">
  <div class="say"><h2>${t.realH}</h2><p>${t.realP}</p></div>
  <figure class="vid"><video muted loop playsinline preload="none" poster="${b}assets/img/app-table.webp" width="1680" height="930" aria-label="${t.vidLabel}"><source src="${b}assets/img/real-app.mp4" type="video/mp4"></video><figcaption><button type="button" class="vidbtn" aria-label="${t.vidToggle}"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="pl" d="M6 4l10 6-10 6z"/><path class="pa" d="M5 4h4v12H5zM11 4h4v12h-4z"/></svg></button><span>${t.vidCap}</span></figcaption></figure>
  <ol class="keys">${t.keys.map(k => `<li><div class="caps">${k.k.map(x => `<kbd${x.length > 5 ? ' class="wide"' : ""}>${x}</kbd>`).join("")}</div><h3>${k.h}</h3><p>${k.p}</p></li>`).join("")}</ol>
  <figure class="dark"><img src="${b}assets/img/app-dark-preview.webp" width="1680" height="930" loading="lazy" alt="${t.darkAlt}"><figcaption>${t.darkCap}</figcaption></figure>
</section>

<section class="wrap more">
  <div class="say"><h2>${t.moreH}</h2><p>${t.moreP}</p></div>
  <ul class="asks">${t.asks.map(([q, d]) => `<li><button type="button" data-try="${q.replace(/"/g, "&quot;").replace(/>/g, "&gt;")}"><span class="pill">${lens}${q.replace(/>/g, "&gt;")}</span><span>${d}</span></button></li>`).join("")}</ul>
</section>

<section class="wrap devs">
  <div class="say"><h2>${t.devH}</h2><p>${t.devP}</p></div>
  <div class="codes">${code(t.devCli, `alias mvfind=/Applications/Maverything.app/Contents/Helpers/mvfind\nmvfind "invoice 2026" --sort date --limit 5`)}${code(t.devMcp, `claude mcp add --scope user maverything -- /Applications/Maverything.app/Contents/Helpers/mv-mcp`)}</div>
</section>

<section class="wrap trust" id="questions">
  <div class="say"><h2>${t.trustH}</h2><p>${t.trustP}</p></div>
  <div class="qa">${t.qa.map(([q, a], i) => `<details${i ? "" : " open"}><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
</section>
</main>

<div class="field end"><section class="wrap start" id="get">
  <div><h2>${t.endH}</h2>${cta("")}<small><span data-ver></span>${t.free}</small></div>
  <ol>${t.steps.map(s => `<li>${s}</li>`).join("")}</ol>
  <div class="brew">${code(t.brew, `brew tap kim-dongryeong/maverything https://github.com/kim-dongryeong/maverything\nbrew trust --cask kim-dongryeong/maverything/maverything\nbrew install --cask kim-dongryeong/maverything/maverything`)}</div>
</section>
<footer class="wrap"><p>${t.madeBy}</p><p class="flinks"><a href="https://github.com/kim-dongryeong/maverything#readme">${t.f[0]}</a><a href="https://github.com/kim-dongryeong/maverything/releases">${t.f[1]}</a><a href="https://github.com/kim-dongryeong/maverything/issues">${t.f[2]}</a><a href="${b}EULA.html">${t.f[3]}</a><a href="everything-for-mac/">${t.f[4]}</a></p></footer></div>
<script>
window.MV_TEXT = Object.assign(${JSON.stringify(t.demo)}, { base: ${JSON.stringify(b)}, files: n => ${JSON.stringify(t.demoFiles)}.replace("#", n), results: (s, n) => n === 1 ? ${JSON.stringify(t.demoOne)} : ${JSON.stringify(t.demoMany)}.replace("#", s) });
</script>
<script src="${b}assets/demo.js?v=${t.v}" defer></script>
<script src="${b}assets/page.js?v=${t.v}" defer></script>
</body>
</html>
`;
}
