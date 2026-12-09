"use strict";

// Keep navigation visible if JavaScript is unavailable.
const menu = document.querySelector("#menu-button");
const nav = document.querySelector("#navigation");
const mobile = window.matchMedia("(max-width: 630px)");

function setExpanded(expanded) {
  menu.setAttribute("aria-expanded", String(expanded));
  nav.hidden = mobile.matches && !expanded;
}

function syncNavigation() {
  const focusWasInNav = nav.contains(document.activeElement);
  menu.hidden = !mobile.matches;
  setExpanded(false);
  if (mobile.matches && focusWasInNav) menu.focus();
}

menu.addEventListener("click", () => {
  setExpanded(menu.getAttribute("aria-expanded") !== "true");
});

nav.addEventListener("click", (event) => {
  if (!mobile.matches || !event.target.closest("a")) return;
  const target = document.querySelector(event.target.closest("a").hash);
  setExpanded(false);
  if (target) {
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setExpanded(false);
    menu.focus();
  }
});

mobile.addEventListener("change", syncNavigation);
syncNavigation();
