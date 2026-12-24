"use strict";
(() => {
  const isMobile = () => window.matchMedia("(max-width: 760px)").matches;
  const fmt = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    return Math.floor(sec / 60) + ":" + String(Math.floor(sec % 60)).padStart(2, "0");
  };

  function ringSvg(id) {
    return (
      '<svg class="reel-ring" viewBox="0 0 120 120" aria-hidden="true">' +
      '<defs><path id="rc-' + id + '" d="M60,60 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0"/></defs>' +
      '<text><textPath href="#rc-' + id + '" startOffset="0%">play showreel • watch demo •&nbsp;</textPath></text></svg>'
    );
  }

  const fab = document.createElement("button");
  fab.type = "button";
  fab.className = "reel-fab";
  fab.setAttribute("aria-label", "Play PRIX demo video");
  fab.innerHTML = ringSvg("fab") + '<svg class="reel-play-tri" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.8a.8.8 0 0 1 1.2-.7l11.2 7.2a.8.8 0 0 1 0 1.4L8.2 19.9a.8.8 0 0 1-1.2-.7Z"/></svg>';
  document.body.append(fab);

  let backdrop = null, video = null, ox = 0, oy = 0, pip = false;

  function close() {
    if (video) { video.pause(); video.currentTime = 0; }
    if (backdrop) { backdrop.remove(); backdrop = null; video = null; }
    ox = 0; oy = 0; pip = false; fab.hidden = false;
  }

  function open() {
    if (backdrop) return;
    const mob = isMobile();
    const src = mob ? "assets/video/prix-demo-9x16.mp4" : "assets/video/prix-demo-16x9.mp4";
    fab.hidden = true;
    backdrop = document.createElement("div");
    backdrop.className = "demo-backdrop";
    backdrop.innerHTML =
      '<div class="demo-window' + (mob ? " is-vertical" : "") + '">' +
      '<div class="demo-bar"><span class="demo-title"><span class="demo-live-dot"></span>PRIX Demo · ' + (mob ? "9:16" : "16:9") + (mob ? "" : ' <span class="demo-drag-hint">· drag to move</span>') + '</span>' +
      '<div class="demo-win-actions"><button type="button" class="demo-icon-btn" data-pip aria-label="Minimize"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>' +
      '<button type="button" class="demo-icon-btn close" data-close aria-label="Close"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div></div>' +
      '<div class="demo-stage"><video class="demo-video" src="' + src + '"' + (mob ? "" : ' poster="assets/video/poster.jpg"') + ' playsinline preload="metadata"></video></div>' +
      '<div class="demo-controls"><button type="button" class="demo-ctrl-btn" data-play aria-label="Play/Pause"><svg class="filled" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg></button>' +
      '<div class="demo-scrub"><input type="range" min="0" max="51" step="0.1" value="0" style="--progress:0%"></div>' +
      '<span class="demo-time">0:00 / 0:51</span>' +
      '<button type="button" class="demo-ctrl-btn" data-mute aria-label="Mute"><svg viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg></button></div></div>';
    document.body.append(backdrop);
    const win = backdrop.querySelector(".demo-window");
    const bar = backdrop.querySelector(".demo-bar");
    const range = backdrop.querySelector("input");
    const timeEl = backdrop.querySelector(".demo-time");
    video = backdrop.querySelector("video");

    backdrop.addEventListener("click", (e) => { if (!pip && e.target === backdrop) close(); });
    backdrop.querySelector("[data-close]").onclick = close;
    backdrop.querySelector("[data-pip]").onclick = () => { pip = !pip; ox = 0; oy = 0; win.style.transform = "translate3d(0,0,0)"; backdrop.classList.toggle("is-pip", pip); win.classList.toggle("is-pip", pip); };
    const playBtn = backdrop.querySelector("[data-play]");
    const muteBtn = backdrop.querySelector("[data-mute]");
    const playSvg = '<svg class="filled" viewBox="0 0 24 24"><path d="M7 4.8a.8.8 0 0 1 1.2-.7l11.2 7.2a.8.8 0 0 1 0 1.4L8.2 19.9a.8.8 0 0 1-1.2-.7Z"/></svg>';
    const pauseSvg = '<svg class="filled" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
    const volSvg = '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
    const muteSvg = '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4V5ZM22 9l-6 6m0-6 6 6"/></svg>';
    const syncPlay = () => { playBtn.innerHTML = video.paused ? playSvg : pauseSvg; playBtn.setAttribute("aria-label", video.paused ? "Play" : "Pause"); };
    const toggle = () => { if (video.paused) video.play().catch(() => {}); else video.pause(); };
    playBtn.onclick = toggle;
    backdrop.querySelector(".demo-stage").onclick = toggle;
    video.addEventListener("play", syncPlay);
    video.addEventListener("pause", syncPlay);
    video.addEventListener("ended", syncPlay);
    muteBtn.onclick = () => {
      video.muted = !video.muted;
      muteBtn.innerHTML = video.muted ? muteSvg : volSvg;
      muteBtn.setAttribute("aria-label", video.muted ? "Unmute" : "Mute");
    };
    range.oninput = () => { video.currentTime = Number(range.value); };
    video.ontimeupdate = () => {
      range.value = video.currentTime;
      const d = video.duration || 51;
      range.max = d;
      range.style.setProperty("--progress", Math.min(100, (video.currentTime / d) * 100) + "%");
      timeEl.textContent = fmt(video.currentTime) + " / " + fmt(d);
    };

    let drag = null;
    bar.addEventListener("pointerdown", (e) => {
      if (mob || e.target.closest("button")) return;
      bar.setPointerCapture(e.pointerId);
      drag = { px: e.clientX, py: e.clientY, ox, oy };
      win.classList.add("is-dragging");
    });
    bar.addEventListener("pointermove", (e) => {
      if (!drag) return;
      ox = Math.max(-window.innerWidth * 0.42, Math.min(window.innerWidth * 0.42, drag.ox + e.clientX - drag.px));
      oy = Math.max(-window.innerHeight * 0.38, Math.min(window.innerHeight * 0.38, drag.oy + e.clientY - drag.py));
      win.style.transform = `translate3d(${ox}px,${oy}px,0)`;
    });
    bar.addEventListener("pointerup", () => { drag = null; win.classList.remove("is-dragging"); });
    bar.addEventListener("dblclick", () => { ox = 0; oy = 0; win.style.transform = "translate3d(0,0,0)"; });
    video.play().catch(() => {});
  }

  fab.onclick = open;
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("#demo, [data-watch-demo]");
    if (!t) return;
    e.preventDefault(); e.stopPropagation(); open();
  }, true);
  window.addEventListener("keydown", (e) => { if (e.key === "Escape" && backdrop) close(); });
})();
