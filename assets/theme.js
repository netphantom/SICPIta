(function () {
  "use strict";

  var KEY = "sicpita-theme";
  var MODES = ["auto", "light", "dark"];
  var root = document.documentElement;
  var media = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;
  var mode = readMode();

  function readMode() {
    try {
      var value = window.localStorage.getItem(KEY);
      if (MODES.indexOf(value) !== -1) {
        return value;
      }
    } catch (error) {
      return "auto";
    }
    return "auto";
  }

  function resolveMode(value) {
    if (value === "auto") {
      return media && media.matches ? "dark" : "light";
    }
    return value;
  }

  function labelFor(value) {
    if (value === "light") {
      return "Tema chiaro. Clic per passare al tema scuro.";
    }
    if (value === "dark") {
      return "Tema scuro. Clic per passare al tema automatico.";
    }
    return "Tema automatico: segue il tema di sistema. Clic per passare al tema chiaro.";
  }

  function updateButton(announce) {
    var button = document.querySelector(".sicp-theme-toggle");
    var status = document.querySelector(".sicp-theme-status");
    var label = labelFor(mode);
    if (button) {
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    }
    if (status) {
      status.textContent = announce ? label : "";
    }
  }

  function apply(announce) {
    root.setAttribute("data-theme", resolveMode(mode));
    root.setAttribute("data-theme-mode", mode);
    updateButton(announce);
  }

  function save() {
    try {
      window.localStorage.setItem(KEY, mode);
    } catch (error) {
      return;
    }
  }

  function cycle() {
    var index = MODES.indexOf(mode);
    mode = MODES[(index + 1) % MODES.length];
    save();
    apply(true);
  }

  function iconAuto() {
    return (
      '<svg class="sicp-theme-icon-auto" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="3" y="4" width="18" height="13" rx="2"></rect>' +
      '<path d="M8 21h8M12 17v4"></path>' +
      "</svg>"
    );
  }

  function iconLight() {
    return (
      '<svg class="sicp-theme-icon-light" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="12" cy="12" r="4"></circle>' +
      '<path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M19.07 4.93l-1.41 1.41M6.34 17.66l-1.41 1.41"></path>' +
      "</svg>"
    );
  }

  function iconDark() {
    return (
      '<svg class="sicp-theme-icon-dark" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z"></path>' +
      "</svg>"
    );
  }

  function ensureButton() {
    if (document.querySelector(".sicp-theme-toggle")) {
      return;
    }
    var button = document.createElement("button");
    button.type = "button";
    button.className = "sicp-theme-toggle";
    button.innerHTML = iconAuto() + iconLight() + iconDark();
    button.addEventListener("click", cycle);

    var status = document.createElement("span");
    status.className = "sicp-theme-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    document.body.appendChild(button);
    document.body.appendChild(status);
    updateButton(false);
  }

  apply(false);

  if (media) {
    var onSystemChange = function () {
      if (mode === "auto") {
        apply(false);
      }
    };
    if (media.addEventListener) {
      media.addEventListener("change", onSystemChange);
    } else if (media.addListener) {
      media.addListener(onSystemChange);
    }
  }

  window.addEventListener("storage", function (event) {
    if (event.key !== KEY && event.key !== null) {
      return;
    }
    mode = readMode();
    apply(false);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureButton);
  } else {
    ensureButton();
  }
})();
