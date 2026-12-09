export function toggleThemeMode() {
  const currentMode = document.documentElement.getAttribute("data-theme-mode");
  const toggleMode = currentMode === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme-mode", toggleMode);
  localStorage.setItem("theme-mode", toggleMode);
}
