"use strict";
(() => {
  const SPEEDS = [1, 1.25, 1.5, 2];
  const isMobile = () => window.matchMedia("(max-width: 760px)").matches;
  const fmt = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    return Math.floor(sec / 60) + ":" + String(Math.floor(sec % 60)).padStart(2, "0");
  };

  function ringSvg(id) {
    return (
      '<svg class="reel-ring" viewBox="0 0 100 100" aria-hidden="true">' +
      '<defs><path id="rc-' + id + '" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs>' +
      '<text textLength="236" lengthAdjust="spacing"><textPath href="#rc-' + id + '" startOffset="0%">PLAY DEMO • WATCH REEL • </textPath></text></svg>'
    );
  }

  const playSvg = '<svg class="filled" viewBox="0 0 24 24"><path d="M7 4.8a.8.8 0 0 1 1.2-.7l11.2 7.2a.8.8 0 0 1 0 1.4L8.2 19.9a.8.8 0 0 1-1.2-.7Z"/></svg>';
  const pauseSvg = '<svg class="filled" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  const volSvg = '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  const muteSvg = '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4V5ZM22 9l-6 6m0-6 6 6"/></svg>';
  const replaySvg = '<svg class="is-replay" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
  const pipMinSvg = '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><rect x="12" y="12" width="7" height="6" rx="1" fill="currentColor" stroke="none"/></svg>';
  const pipMaxSvg = '<svg viewBox="0 0 24 24"><path d="M9 3H3v6m12-6h6v6m0 6v6h-6M3 15v6h6"/></svg>';

  const fab = document.createElement("button");
  fab.type = "button";
  fab.className = "reel-fab";
  fab.setAttribute("aria-label", "Play PRIX demo video");
  fab.innerHTML = ringSvg("fab") + '<span class="reel-fab-dot" aria-hidden="true"></span><svg class="reel-play-tri" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.8a.8.8 0 0 1 1.2-.7l11.2 7.2a.8.8 0 0 1 0 1.4L8.2 19.9a.8.8 0 0 1-1.2-.7Z"/></svg>';
  document.body.append(fab);

  let backdrop = null, win = null, video = null, ox = 0, oy = 0, pip = false, closing = false;
  let idleTimer = null, closeTimer = null, speedIdx = 0, ended = false, suppressClick = false;

  function setIdle(on) {
    if (!win) return;
    win.classList.toggle("is-idle", on);
  }

  function scheduleIdle() {
    if (idleTimer) clearTimeout(idleTimer);
    setIdle(false);
    if (video && !video.paused && !win?.classList.contains("is-dragging")) {
      idleTimer = setTimeout(() => setIdle(true), 2100);
    }
  }

  function resetPos() {
    ox = 0; oy = 0;
    if (win) win.style.transform = "translate3d(0,0,0)";
  }

  function close() {
    if (!backdrop || closing) return;
    closing = true;
    if (idleTimer) clearTimeout(idleTimer);
    if (video) video.pause();
    backdrop.classList.remove("is-open");
    backdrop.classList.add("is-closing");
    document.body.style.overflow = "";
    fab.classList.remove("is-hidden");
    closeTimer = setTimeout(() => {
      if (video) video.currentTime = 0;
      if (backdrop) backdrop.remove();
      backdrop = null; win = null; video = null;
      ox = 0; oy = 0; pip = false; ended = false; speedIdx = 0; closing = false;
    }, 280);
  }

  function open() {
    if (backdrop && !closing) return;
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    if (backdrop) { backdrop.remove(); backdrop = null; }
    closing = false; ended = false; speedIdx = 0; pip = false; ox = 0; oy = 0;

    const mob = isMobile();
    const src = mob ? "assets/video/prix-demo-9x16.mp4" : "assets/video/prix-demo-16x9.mp4";
    fab.classList.add("is-hidden");

    backdrop = document.createElement("div");
    backdrop.className = "demo-backdrop";
    backdrop.innerHTML =
      '<div class="demo-window' + (mob ? " is-vertical" : "") + '">' +
      '<div class="demo-stage">' +
      '<video class="demo-video" src="' + src + '"' + (mob ? "" : ' poster="assets/video/poster.jpg"') + ' playsinline preload="metadata"></video>' +
      '<div class="demo-top-chrome" title="' + (mob ? "" : "Drag to move · Double-click to center") + '">' +
      '<div class="demo-meta"><span class="demo-live-dot"></span><span class="demo-title">PRIX Demo · ' + (mob ? "9:16" : "16:9") + '</span></div>' +
      (mob ? "" : '<span class="demo-grip-pill" aria-hidden="true"></span>') +
      '<div class="demo-win-actions">' +
      '<button type="button" class="demo-icon-btn" data-pip aria-label="Minimize to corner">' + pipMinSvg + '</button>' +
      '<button type="button" class="demo-icon-btn close" data-close aria-label="Close demo video"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>' +
      '</div></div>' +
      '<span class="demo-buffering" data-buf hidden aria-hidden="true"></span>' +
      '<button type="button" class="demo-center-btn" data-center hidden aria-label="Play demo video">' + playSvg + '</button>' +
      '<div class="demo-ambient-progress"><div class="demo-ambient-fill"></div></div>' +
      '<div class="demo-bottom-chrome">' +
      '<div class="demo-scrub-wrap"><span class="demo-scrub-tip" hidden>0:00</span><input type="range" min="0" max="51" step="0.05" value="0" aria-label="Seek demo video" style="--progress:0%"></div>' +
      '<div class="demo-controls-row">' +
      '<div class="demo-ctrl-left">' +
      '<button type="button" class="demo-ctrl-btn" data-play aria-label="Pause">' + pauseSvg + '</button>' +
      '<button type="button" class="demo-ctrl-btn" data-mute aria-label="Mute">' + volSvg + '</button>' +
      '<span class="demo-time">0:00 <span>/ 0:51</span></span>' +
      '</div>' +
      '<div class="demo-ctrl-right">' +
      '<button type="button" class="demo-speed-btn" data-speed aria-label="Playback speed 1x">1×</button>' +
      '<button type="button" class="demo-ctrl-btn" data-fs aria-label="Fullscreen"><svg viewBox="0 0 24 24"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5M3 16v5h5"/></svg></button>' +
      '</div></div></div></div></div>';
    document.body.append(backdrop);
    document.body.style.overflow = "hidden";

    win = backdrop.querySelector(".demo-window");
    const stage = backdrop.querySelector(".demo-stage");
    const topChrome = backdrop.querySelector(".demo-top-chrome");
    const bottomChrome = backdrop.querySelector(".demo-bottom-chrome");
    const scrubWrap = backdrop.querySelector(".demo-scrub-wrap");
    const scrubTip = backdrop.querySelector(".demo-scrub-tip");
    const range = backdrop.querySelector("input");
    const ambientFill = backdrop.querySelector(".demo-ambient-fill");
    const timeEl = backdrop.querySelector(".demo-time");
    const playBtn = backdrop.querySelector("[data-play]");
    const centerBtn = backdrop.querySelector("[data-center]");
    const bufEl = backdrop.querySelector("[data-buf]");
    const muteBtn = backdrop.querySelector("[data-mute]");
    const pipBtn = backdrop.querySelector("[data-pip]");
    const speedBtn = backdrop.querySelector("[data-speed]");
    video = backdrop.querySelector("video");

    const syncPlay = () => {
      const paused = video.paused;
      playBtn.innerHTML = paused ? playSvg : pauseSvg;
      playBtn.setAttribute("aria-label", paused ? "Play" : "Pause");
      centerBtn.hidden = !paused && !ended;
      centerBtn.innerHTML = ended ? replaySvg : playSvg;
      centerBtn.setAttribute("aria-label", ended ? "Replay demo video" : "Play demo video");
      if (paused) { setIdle(false); if (idleTimer) clearTimeout(idleTimer); }
      else scheduleIdle();
    };

    const toggle = () => {
      if (ended) { video.currentTime = 0; ended = false; }
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    };

    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (backdrop) backdrop.classList.add("is-open");
      video.play().then(syncPlay).catch(syncPlay);
    }));

    backdrop.addEventListener("click", (e) => { if (!pip && e.target === backdrop) close(); });
    backdrop.querySelector("[data-close]").onclick = (e) => { e.stopPropagation(); close(); };
    pipBtn.onclick = (e) => {
      e.stopPropagation();
      pip = !pip; resetPos();
      backdrop.classList.toggle("is-pip", pip);
      win.classList.toggle("is-pip", pip);
      pipBtn.innerHTML = pip ? pipMaxSvg : pipMinSvg;
      pipBtn.setAttribute("aria-label", pip ? "Expand player" : "Minimize to corner");
      document.body.style.overflow = pip ? "" : "hidden";
      scheduleIdle();
    };
    speedBtn.onclick = () => {
      speedIdx = (speedIdx + 1) % SPEEDS.length;
      video.playbackRate = SPEEDS[speedIdx];
      speedBtn.textContent = SPEEDS[speedIdx] + "×";
      speedBtn.setAttribute("aria-label", "Playback speed " + SPEEDS[speedIdx] + "x");
      scheduleIdle();
    };
    backdrop.querySelector("[data-fs]").onclick = () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (win.requestFullscreen) win.requestFullscreen().catch(() => video.requestFullscreen?.().catch(() => {}));
    };
    playBtn.onclick = toggle;
    centerBtn.onclick = (e) => { e.stopPropagation(); toggle(); };
    bottomChrome.onclick = (e) => e.stopPropagation();
    bottomChrome.onpointerdown = (e) => e.stopPropagation();
    stage.onclick = () => { if (!suppressClick) toggle(); };
    muteBtn.onclick = () => {
      video.muted = !video.muted;
      muteBtn.innerHTML = video.muted ? muteSvg : volSvg;
      muteBtn.setAttribute("aria-label", video.muted ? "Unmute" : "Mute");
      scheduleIdle();
    };
    win.addEventListener("pointermove", scheduleIdle);
    win.addEventListener("pointerleave", () => {
      if (video && !video.paused && !win.classList.contains("is-dragging")) {
        if (idleTimer) clearTimeout(idleTimer);
        idleTimer = setTimeout(() => setIdle(true), 600);
      }
    });

    video.addEventListener("play", () => { ended = false; syncPlay(); });
    video.addEventListener("pause", syncPlay);
    video.addEventListener("ended", () => { ended = true; syncPlay(); });
    video.addEventListener("waiting", () => { bufEl.hidden = false; });
    video.addEventListener("playing", () => { bufEl.hidden = true; });
    video.addEventListener("canplay", () => { bufEl.hidden = true; });
    video.addEventListener("timeupdate", () => {
      const d = video.duration || 51;
      const pct = Math.min(100, (video.currentTime / d) * 100);
      range.max = d;
      range.value = video.currentTime;
      range.style.setProperty("--progress", pct + "%");
      ambientFill.style.width = pct + "%";
      timeEl.innerHTML = fmt(video.currentTime) + " <span>/ " + fmt(d) + "</span>";
    });
    range.oninput = () => {
      ended = false;
      video.currentTime = Number(range.value);
      scheduleIdle();
    };
    scrubWrap.addEventListener("mousemove", (e) => {
      const r = scrubWrap.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      scrubTip.hidden = false;
      scrubTip.style.left = Math.max(4, Math.min(96, ratio * 100)) + "%";
      scrubTip.textContent = fmt(ratio * (video.duration || 51));
    });
    scrubWrap.addEventListener("mouseleave", () => { scrubTip.hidden = true; });

    let drag = null;
    const startDrag = (e) => {
      if (mob || e.button !== 0 || e.target.closest("button, input")) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, px: e.clientX, py: e.clientY, ox, oy, moved: false };
    };
    const moveDrag = (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.px, dy = e.clientY - drag.py;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      if (!drag.moved) { drag.moved = true; win.classList.add("is-dragging"); }
      ox = Math.max(-window.innerWidth * 0.44, Math.min(window.innerWidth * 0.44, drag.ox + dx));
      oy = Math.max(-window.innerHeight * 0.42, Math.min(window.innerHeight * 0.42, drag.oy + dy));
      win.style.transform = `translate3d(${ox}px,${oy}px,0)`;
    };
    const endDrag = (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      if (drag.moved) {
        suppressClick = true;
        setTimeout(() => { suppressClick = false; }, 40);
        win.classList.remove("is-dragging");
      }
      drag = null;
    };
    topChrome.addEventListener("pointerdown", startDrag);
    topChrome.addEventListener("pointermove", moveDrag);
    topChrome.addEventListener("pointerup", endDrag);
    topChrome.addEventListener("pointercancel", endDrag);
    topChrome.addEventListener("dblclick", resetPos);
    stage.addEventListener("pointerdown", startDrag);
    stage.addEventListener("pointermove", moveDrag);
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
  }

  fab.onclick = open;
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("#demo, [data-watch-demo]");
    if (!t) return;
    e.preventDefault(); e.stopPropagation(); open();
  }, true);
  window.addEventListener("keydown", (e) => {
    if (!backdrop || closing || e.target.closest?.("input,textarea,select")) return;
    if (e.key === "Escape" && !document.fullscreenElement) close();
    else if ((e.key === " " || e.key.toLowerCase() === "k") && video) { e.preventDefault(); if (video.paused) video.play().catch(() => {}); else video.pause(); }
    else if (e.key === "ArrowRight" && video) video.currentTime = Math.min(video.duration || 51, video.currentTime + 5);
    else if (e.key === "ArrowLeft" && video) video.currentTime = Math.max(0, video.currentTime - 5);
    else if (e.key.toLowerCase() === "m" && video) video.muted = !video.muted;
  });
})();
