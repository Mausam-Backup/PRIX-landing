"use strict";
(() => {
  const box = document.getElementById("nl-box");
  const form = document.getElementById("nl-form");
  const input = document.getElementById("nl-email");
  const hint = document.getElementById("nl-hint");
  const btn = document.getElementById("nl-btn");
  if (!box || !form || !input || !hint || !btn) return;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const initialBtn = btn.innerHTML;
  let timer = null;

  function reset() {
    if (timer) clearTimeout(timer);
    box.className = "nl-box";
    input.value = "";
    input.disabled = false;
    btn.disabled = false;
    btn.innerHTML = initialBtn;
    const oldSvg = form.querySelector(".nl-flight-svg");
    if (oldSvg) oldSvg.remove();
    const oldConf = form.querySelector(".nl-confirmed");
    if (oldConf) oldConf.remove();
    hint.textContent = "Release notes only. Unsubscribe anytime.";
  }

  input.addEventListener("input", () => {
    if (box.classList.contains("is-error")) {
      box.classList.remove("is-error");
      hint.textContent = "Release notes only. Unsubscribe anytime.";
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (box.classList.contains("is-sending") || box.classList.contains("is-sent")) return;
    const email = input.value.trim();
    if (!re.test(email)) {
      box.classList.add("is-error");
      hint.textContent = "Enter a valid email address.";
      input.focus();
      return;
    }
    box.classList.remove("is-error");
    box.classList.add("is-sending");
    btn.disabled = true;
    btn.innerHTML = '<svg class="nl-spinner" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke-dasharray="34 22"/></svg>';
    const flight = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    flight.setAttribute("class", "nl-flight-svg");
    flight.setAttribute("viewBox", "0 0 220 110");
    flight.setAttribute("aria-hidden", "true");
    flight.innerHTML =
      '<path class="nl-arc-trail" d="M30 74 C76 58, 128 32, 206 10"/>' +
      '<g class="nl-env-group"><rect x="8" y="68" width="32" height="21" rx="3.5" fill="#d9f747" stroke="#232432" stroke-width="1.8"/><path class="nl-env-flap" d="M9 69 L24 80 L39 69" fill="#eefc9a" stroke="#232432" stroke-width="1.8" stroke-linejoin="round"/></g>' +
      '<g class="nl-plane-burst"><path d="M-16 -8 L18 0 L-16 8 L-9 0 Z" fill="#d9f747" stroke="#232432" stroke-width="1.5" stroke-linejoin="round"/><path d="M-9 0 L18 0" stroke="#232432" stroke-width="1.2"/></g>';
    form.append(flight);

    timer = setTimeout(() => {
      flight.remove();
      box.classList.remove("is-sending");
      box.classList.add("is-sent");
      const conf = document.createElement("div");
      conf.className = "nl-confirmed";
      conf.setAttribute("role", "status");
      const safe = document.createElement("span");
      safe.textContent = email;
      conf.innerHTML =
        '<svg class="nl-check-svg" viewBox="0 0 36 36" aria-hidden="true"><circle class="nl-check-ring" cx="18" cy="18" r="16"/><path class="nl-check-tick" d="M11 18.5 15.8 23.2 25.2 13.6"/></svg>' +
        '<div class="nl-confirm-copy"><strong>You\'re subscribed</strong></div>';
      conf.querySelector(".nl-confirm-copy").append(safe);
      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "nl-reset";
      resetBtn.textContent = "Add another";
      resetBtn.onclick = reset;
      conf.append(resetBtn);
      form.append(conf);
      hint.textContent = "Frontend demo preview — no email was sent.";
    }, 960);
  });
})();
