/*jslint browser: true */
/*global document, window, getComputedStyle, IntersectionObserver */

function newThemeElementReveal() {
  const cards = document.querySelectorAll(".reveal-element");
  if (!cards.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("reveal-element--visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // delay by column so cards in the same row appear from left to right
          const grid = entry.target.parentElement;
          const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
          const column = Array.prototype.indexOf.call(grid.children, entry.target) % columns;
          entry.target.style.setProperty("--reveal-delay", column * 120 + "ms");
          entry.target.classList.add("reveal-element--visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  cards.forEach((card) => observer.observe(card));
}

function newThemeNavigation() {
  const header = document.querySelector(".header");
  const overlay = document.querySelector(".overlay-navigation");
  const toggle = document.querySelector(".header__toggle");
  let isOpen = false;
  let lastFocusedElement = null;

  function setOverlayState(open) {
    isOpen = open;
    overlay.classList.toggle("overlay-navigation--open", open);
    toggle.classList.toggle("header__toggle--open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".visually-hidden").textContent = open
      ? toggle.dataset.closeLabel || "Close menu"
      : toggle.dataset.openLabel || "Open menu";
    document.body.classList.toggle("overlay-navigation-open", open);

    if (open) {
      lastFocusedElement = document.activeElement;
      // focus the dialog itself, so no link shows a hover or focus style when the overlay opens
      const panel = overlay.querySelector(".overlay-navigation__panel");
      if (panel) {
        panel.focus();
      }
    } else if (lastFocusedElement && lastFocusedElement.focus) {
      lastFocusedElement.focus();
    }
  }

  if (header && overlay && toggle) {
    toggle.addEventListener("click", () => setOverlayState(!isOpen));
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) {
        setOverlayState(false);
      }
    });
    overlay.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOverlayState(false)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen) {
        setOverlayState(false);
        toggle.focus();
      }
    });
  }

  const searchInput = document.querySelector(".overlay-navigation__search-input");
  const searchPrivacy = document.querySelector(".overlay-navigation__search-privacy");
  if (searchInput && searchPrivacy) {
    searchInput.addEventListener("focus", () => {
      searchPrivacy.hidden = false;
    });
  }
}
