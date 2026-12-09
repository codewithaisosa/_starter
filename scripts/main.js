import { toggleThemeMode } from "./module/toggle-mode.js";

const html = document.documentElement;
const qs = (selector, root = document) => root.querySelector(selector);
const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];
const dom = { qs, qsa };

const actions = {
  "toggle-theme-mode": toggleThemeMode,
}

function handleClickEvent(e, target = e.target) {
  const trigger = target.closest("[data-action]")?.dataset.action;
  if (!trigger || !actions[trigger]) return;

  actions[trigger](target);
}

document.addEventListener("click", handleClickEvent);