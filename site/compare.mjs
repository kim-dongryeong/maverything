// The "Everything for Mac" page, in English and Korean. Facts checked 31 December 2026; check them again when you change this page.
const U = { ev: "https://www.voidtools.com/faq/", cling: "https://lowtechguys.com/cling/", card: "https://github.com/cardisoft/cardinal", faf: "https://findanyfile.app/", easy: "https://www.devontechnologies.com/apps/freeware" };
export const pages = [
{ lang: "en", file: "everything-for-mac/index.html", base: "../", home: "../", other: "한국어", otherLang: "ko", otherHref: "../ko/everything-for-mac/", og: "og.png",
  title: "Everything for Mac: five apps to use instead", desc: "The Everything search tool has no Mac version. Here is what to use instead, what each app costs, and when each one is the better choice.",
  h1: "Looking for Everything on a Mac?", lead: `<a href="${U.ev}">Everything</a>, the instant file search from voidtools, runs on Windows only. These Mac apps do the same job. One of them, Maverything, is mine, so I have tried to be fair about when another one suits you better.`,
  cols: ["App", "Price", "Runs on", "Pick it when"],
  rows: [
    ["Maverything", "../", "Free", "macOS 14 or later", "You want every file on the disk listed as you type, hidden and system files included, without paying."],
    ["Cling", U.cling, "Free up to 500 results; €15 once for everything", "macOS 14 or later", "You often misspell or half remember names, or you want an app that uses little memory."],
    ["Cardinal", U.card, "Free", "macOS 12 or later", "You want open source, or your Mac is on macOS 12 or 13."],
    ["Find Any File", U.faf, "US$6 after a trial", "macOS 10.11 or later", "You search now and then, on an older Mac or a network drive."],
    ["EasyFind", U.easy, "Free", "macOS 15 or later", "You want a free way to look inside files too."],
  ],
  secs: [
    ["Why not just use Spotlight?", "Spotlight is good at finding documents, mail and apps. It leaves out hidden files and many system folders on purpose, so it can’t tell you that a file doesn’t exist. On my Mac it found none of the five files named <code>.zshrc</code>."],
    ["Where Maverything falls short", "It keeps every file name in memory. I measured about 230 MB with 783,000 files and about 1.1 GB with 4.5 million, while Cling’s maker reports 60 to 100 MB for 1.6 million. It doesn’t show results for badly misspelled names unless you switch to fuzzy search. And its source code is not public, while Cardinal is open source."],
    ["What the other apps do differently", "Cling searches your home folder, library, cloud storage and apps for free; the system folders, external drives and the full list are part of the paid version. Cardinal follows Everything’s search syntax closely. Find Any File can ask for your password and then look into other users’ folders. EasyFind has regular expressions and searches comments and tags."],
  ],
  synH: "Your Everything habits still work", synP: "If you already know the Windows program, these do the same thing in Maverything.", synCols: ["Type this", "To find"],
  syn: [["report 2026", "names with both words, in any order"], ["*.pdf", "names ending in .pdf"], ["jpg|png", "either word"], ["report !draft", "report, but not draft"], ['"final report"', "that exact phrase"], ["ext:docx dm:week", "Word files changed in the last week"], ["*.mp4 size:>1gb", "MP4 videos over 1 GB"]],
  endH: "Try it before you install anything", endP: "The home page has a working copy with 200,000 made-up files.", try: "Try the search", download: "Download for Mac", foot: "Prices, versions and features checked on 31 December 2026 on each maker’s own page. Something out of date? <a href=\"https://github.com/kim-dongryeong/maverything/issues\">Tell me</a>. Maverything is not connected to voidtools or to any app listed here.", nav: "Maverything home" },
{ lang: "ko", file: "ko/everything-for-mac/index.html", base: "../../", home: "../", other: "English", otherLang: "en", otherHref: "../../everything-for-mac/", og: "og-ko.png",
  title: "Mac에서 Everything 대신 쓸 파일 검색 앱 다섯 가지", desc: "Windows의 Everything은 Mac용이 없습니다. 대신 쓸 수 있는 앱의 가격과, 어떤 경우에 무엇이 더 나은지 정리했습니다.",
  h1: "Mac에서 Everything을 찾고 계신가요?", lead: `voidtools의 빠른 파일 검색 프로그램 <a href="${U.ev}">Everything</a>은 Windows에서만 작동합니다. 아래 Mac 앱들이 같은 일을 합니다. 그중 Maverything은 제가 만든 앱입니다. 그래서 다른 앱이 더 맞는 경우도 함께 적었습니다.`,
  cols: ["앱", "가격", "필요한 macOS", "이럴 때 고르세요"],
  rows: [
    ["Maverything", "../", "무료", "macOS 14 이상", "숨겨진 파일과 시스템 파일까지, 입력하는 순간 모두 나오는 것을 무료로 쓰고 싶을 때"],
    ["Cling", U.cling, "결과 500개까지 무료, 전체 기능은 한 번에 €15", "macOS 14 이상", "이름을 자주 틀리게 기억하거나, 메모리를 적게 쓰는 앱을 원할 때"],
    ["Cardinal", U.card, "무료", "macOS 12 이상", "소스 코드가 공개된 앱을 원하거나, macOS 12나 13을 쓸 때"],
    ["Find Any File", U.faf, "체험 후 6달러", "macOS 10.11 이상", "가끔만 검색하고, 오래된 Mac이나 네트워크 드라이브를 쓸 때"],
    ["EasyFind", U.easy, "무료", "macOS 15 이상", "파일 안의 내용까지 무료로 찾고 싶을 때"],
  ],
  secs: [
    ["Spotlight로는 안 되나요?", "Spotlight는 문서, 메일, 앱을 잘 찾습니다. 대신 숨겨진 파일과 여러 시스템 폴더를 일부러 뺍니다. 그래서 결과가 없어도 파일이 없다고 믿을 수 없습니다. 제 Mac에는 <code>.zshrc</code>라는 파일이 다섯 개 있는데, Spotlight는 하나도 찾지 못했습니다."],
    ["Maverything이 부족한 점", "모든 파일 이름을 메모리에 둡니다. 재 보니 파일 78만 개일 때 약 230MB, 450만 개일 때 약 1.1GB였습니다. Cling을 만든 곳은 160만 개에 60~100MB라고 밝힙니다. 철자가 많이 틀린 이름은 퍼지 검색으로 바꿔야 나옵니다. 그리고 Cardinal은 소스 코드를 공개하지만, Maverything은 공개하지 않습니다."],
    ["다른 앱의 특징", "Cling은 홈 폴더, 라이브러리, 클라우드 저장소, 앱을 무료로 검색합니다. 시스템 폴더와 외장 드라이브, 전체 목록은 유료 버전에 들어 있습니다. Cardinal은 Everything의 검색 문법을 충실히 따릅니다. Find Any File은 암호를 입력하면 다른 사용자의 폴더까지 찾습니다. EasyFind는 정규식을 지원하고 설명과 태그도 검색합니다."],
  ],
  synH: "Everything에서 쓰던 방법 그대로", synP: "Windows의 Everything에 익숙하다면, Maverything에서도 이렇게 쓰면 됩니다.", synCols: ["이렇게 입력하면", "이것을 찾습니다"],
  syn: [["report 2026", "두 단어가 모두 든 이름 (순서는 상관없음)"], ["*.pdf", ".pdf로 끝나는 이름"], ["jpg|png", "둘 중 하나가 든 이름"], ["report !draft", "report는 있고 draft는 없는 이름"], ['"final report"', "정확히 이 문구"], ["ext:docx dm:week", "최근 일주일 안에 바뀐 Word 파일"], ["*.mp4 size:>1gb", "1GB보다 큰 MP4 영상"]],
  endH: "설치하기 전에 써 보세요", endP: "첫 페이지에 가상의 파일 20만 개로 만든, 실제로 검색되는 시연이 있습니다.", try: "검색해 보기", download: "Mac용 다운로드", foot: "가격, 버전, 기능은 2026년 12월 31일에 각 앱의 공식 페이지에서 확인했습니다. 달라진 내용이 있으면 <a href=\"https://github.com/kim-dongryeong/maverything/issues\">알려 주세요</a>. Maverything은 voidtools나 여기 나온 다른 앱과 관계가 없습니다.", nav: "Maverything 첫 페이지" },
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const url = p => "https://kimdongryeong.kr/maverything/" + p.file.replace("index.html", "");
export const compare = (p, v) => `<!DOCTYPE html>
<html lang="${p.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<meta property="og:type" content="article">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${url(p)}">
<meta property="og:image" content="https://kimdongryeong.kr/maverything/assets/img/${p.og}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#c9f55c">
<link rel="canonical" href="${url(p)}">
${pages.map(q => `<link rel="alternate" hreflang="${q.lang}" href="${url(q)}">`).join("\n")}
<link rel="icon" href="${p.base}docs/img/AppIcon.png">
<link rel="preload" href="${p.base}assets/fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${p.base}assets/site.css?v=${v}">
</head>
<body class="guide">
<div class="field"><nav class="wrap" aria-label="Site">
  <a class="brand" href="${p.home}" aria-label="${p.nav}"><img src="${p.base}docs/img/AppIcon.png" width="40" height="40" alt="">Maverything</a>
  <div class="links"><a href="${p.otherHref}" hreflang="${p.otherLang}" lang="${p.otherLang}">${p.other}</a></div>
</nav>
<header class="wrap ghead"><h1>${p.h1}</h1><p>${p.lead}</p></header></div>
<main id="main">
<section class="wrap"><table class="cmp"><thead><tr>${p.cols.map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead>
<tbody>${p.rows.map(r => `<tr><th scope="row"><a href="${r[1]}">${r[0]}</a></th><td data-l="${p.cols[1]}">${r[2]}</td><td data-l="${p.cols[2]}">${r[3]}</td><td data-l="${p.cols[3]}">${r[4]}</td></tr>`).join("")}</tbody></table></section>
<section class="wrap prose">${p.secs.map(([h, t]) => `<h2>${h}</h2><p>${t}</p>`).join("")}</section>
<section class="wrap prose"><h2>${p.synH}</h2><p>${p.synP}</p><table class="cmp two"><thead><tr>${p.synCols.map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${p.syn.map(([a, b]) => `<tr><th scope="row"><code>${esc(a)}</code></th><td>${b}</td></tr>`).join("")}</tbody></table></section>
</main>
<div class="field end"><section class="wrap gend"><h2>${p.endH}</h2><p>${p.endP}</p><p class="both"><a class="btn" href="${p.home}#try">${p.try}</a><a class="btn line" href="https://github.com/kim-dongryeong/maverything/releases/latest">${p.download}</a></p></section>
<footer class="wrap"><p>${p.foot}</p></footer></div>
</body>
</html>
`;
