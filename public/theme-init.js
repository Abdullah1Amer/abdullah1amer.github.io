// Applies the saved or system theme before first paint, so there is no flash.
(function () {
  var t = null;
  try { t = localStorage.getItem("theme"); } catch (e) {}
  if (t !== "light" && t !== "dark") {
    t = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  document.documentElement.classList.toggle("dark", t === "dark");
  document.documentElement.dataset.theme = t;
})();
