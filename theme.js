(function () {
  var root = document.documentElement;
  var saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (e) {}

  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  function updateToggleLabel(btn) {
    if (!btn) return;
    var isLight = root.getAttribute("data-theme") === "light";
    btn.textContent = isLight ? "Dark" : "Light";
    btn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("theme-toggle");
    updateToggleLabel(toggle);

    if (toggle) {
      toggle.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        try {
          localStorage.setItem("theme", next);
        } catch (e) {}
        updateToggleLabel(toggle);
      });
    }
  });
})();
