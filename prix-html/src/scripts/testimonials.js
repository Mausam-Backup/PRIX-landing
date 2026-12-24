"use strict";
(() => {
  const section = document.getElementById("testimonials");
  if (!section) return;
  const cards = Array.from(section.querySelectorAll(".tm-card"));
  const dots = Array.from(section.querySelectorAll(".tm-dot"));
  const counter = section.querySelector(".tm-counter");
  const prevBtn = section.querySelector("[data-tm-prev]");
  const nextBtn = section.querySelector("[data-tm-next]");
  let idx = 0;

  function render(nextIdx) {
    idx = (nextIdx + cards.length) % cards.length;
    cards.forEach((card, i) => {
      const active = i === idx;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-expanded", String(active));
      card.setAttribute("role", active ? "article" : "button");
      card.tabIndex = active ? -1 : 0;
    });
    dots.forEach((dot, i) => {
      const active = i === idx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
    if (counter) {
      counter.textContent =
        String(idx + 1).padStart(2, "0") + " / " + String(cards.length).padStart(2, "0");
    }
  }

  cards.forEach((card, i) => {
    card.addEventListener("click", () => { if (i !== idx) render(i); });
    card.addEventListener("keydown", (e) => {
      if (i !== idx && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        render(i);
      }
    });
  });
  dots.forEach((dot, i) => dot.addEventListener("click", () => render(i)));
  if (prevBtn) prevBtn.addEventListener("click", () => render(idx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => render(idx + 1));

  if (typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        section.classList.add("is-drawn");
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(section);
  } else {
    section.classList.add("is-drawn");
  }
})();
