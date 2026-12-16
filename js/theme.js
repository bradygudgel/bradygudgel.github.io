(function () {
  var storageKey = "theme";
  var systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  var preference = null;

  try {
    var savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") {
      preference = savedTheme;
    }
  } catch (error) {
    console.warn("Could not read the saved theme preference.", error);
  }

  function applyTheme() {
    var theme = preference || (systemTheme.matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  applyTheme();
  systemTheme.addEventListener("change", function () {
    if (!preference) {
      applyTheme();
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("theme-toggle");
    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      preference = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme();
      try {
        localStorage.setItem(storageKey, preference);
      } catch (error) {
        console.warn("Could not save the theme preference.", error);
      }
    });
  });
}());
