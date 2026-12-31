// Download link, copy buttons, the recording, and a phone-friendly download button.
(() => {
  const T = document.documentElement.lang === "ko" ? { copied: "복사됨", send: "내 Mac으로 링크 보내기", sent: "링크를 복사했습니다", copy: "복사", v: "버전 " } : { copied: "Copied", send: "Send the link to my Mac", sent: "Link copied", copy: "Copy", v: "Version " };
  const base = window.MV_TEXT.base, dl = [...document.querySelectorAll("[data-dl]")];
  // The update feed always lists the newest version, so the button never goes stale.
  const mobile = /iPhone|iPad|Android/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  fetch(base + "appcast.xml").then(r => r.ok ? r.text() : Promise.reject()).then(t => {
    const x = new DOMParser().parseFromString(t, "text/xml"), u = x.querySelector("enclosure")?.getAttribute("url"), v = x.querySelector("item > title")?.textContent;
    if (!u || !u.startsWith("https://github.com/kim-dongryeong/maverything/releases/download/")) return;
    if (!mobile) dl.forEach(a => a.href = u);
    document.querySelectorAll("[data-ver]").forEach(e => e.textContent = T.v + v + ". ");
  }).catch(() => {});
  // A Mac app is no use on a phone: hand the link over instead (AirDrop, mail, notes).
  if (mobile) dl.forEach(a => { const s = a.querySelector("span"); s.textContent = T.send; a.addEventListener("click", async e => { e.preventDefault(); const url = location.origin + location.pathname;
    try { if (navigator.share) await navigator.share({ title: "Maverything", url }); else { await navigator.clipboard.writeText(url); s.textContent = T.sent; } } catch {} }); });
  document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => { try { await navigator.clipboard.writeText(b.closest(".code").querySelector("code").textContent); b.textContent = T.copied; setTimeout(() => b.textContent = T.copy, 1600); } catch { getSelection().selectAllChildren(b.closest(".code").querySelector("code")); } }));
  const v = document.querySelector(".vid video"), vb = document.querySelector(".vidbtn"); let held = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const show = () => vb.classList.toggle("playing", !v.paused); v.addEventListener("play", show); v.addEventListener("pause", show);
  vb.addEventListener("click", () => { if (v.paused) { held = false; v.play(); } else { held = true; v.pause(); } });
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !held) v.play().catch(() => {}); else v.pause(); }, { threshold: .35 }).observe(v);
  const bars = document.querySelector(".drop"); if (!matchMedia("(prefers-reduced-motion: reduce)").matches && bars.getBoundingClientRect().top > innerHeight) { bars.classList.add("wait"); new IntersectionObserver(([e], o) => { if (e.isIntersecting) { bars.classList.remove("wait"); o.disconnect(); } }, { threshold: .4 }).observe(bars); }
})();
