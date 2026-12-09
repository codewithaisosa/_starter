const systemMode = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
const savedMode = localStorage.getItem("theme-mode");

function initializeMode() {
  if (!savedMode) {
    document.documentElement.setAttribute("data-theme-mode", systemMode);
    localStorage.setItem("theme-mode", systemMode);
    return
  } else {
    document.documentElement.setAttribute("data-theme-mode", savedMode);
  }
}
initializeMode();