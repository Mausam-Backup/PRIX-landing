"use strict";
(() => {
  const buttons = Array.from(document.querySelectorAll("[data-billing]"));
  const prices = Array.from(document.querySelectorAll("[data-yearly][data-monthly]"));
  if (!buttons.length || !prices.length) return;
  function setBilling(cycle) {
    buttons.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.billing === cycle)));
    prices.forEach((el) => {
      el.textContent = "$" + (cycle === "yearly" ? el.dataset.yearly : el.dataset.monthly);
    });
  }
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => setBilling(btn.dataset.billing));
  });
})();
