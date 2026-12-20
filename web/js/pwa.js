(function () {
  "use strict";

  var script = document.currentScript;
  var root = script ? new URL("../", script.src) : new URL("../", location.href);
  var SW_URL = new URL("sw.js", root).href;
  var STORAGE_KEY = "ax6.pwa.usage.v1";
  var WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
  var IDLE_MS = 30 * 60 * 1000;
  var SNOOZE_MS = 30 * 24 * 60 * 60 * 1000;
  var SHOW_AGAIN_MS = 24 * 60 * 60 * 1000;
  var deferredPrompt = window.__ax6InstallPromptEvent || null;
  var banner = null;
  var iosInstructions = false;

  function readState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function makeId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
  }

  function currentSlug() {
    return window.ax6 && ax6.prefs && typeof ax6.prefs.slug === "function"
      ? ax6.prefs.slug()
      : "";
  }

  function startSession() {
    var now = Date.now();
    var state = readState();
    state.sessions = Array.isArray(state.sessions) ? state.sessions : [];
    state.uses = Array.isArray(state.uses) ? state.uses : [];
    if (!state.session || !state.session.id || !state.session.lastSeen || now - state.session.lastSeen > IDLE_MS) {
      state.session = { id: makeId(), lastSeen: now };
      state.sessions.push({ id: state.session.id, at: now });
    } else {
      state.session.lastSeen = now;
    }
    state.sessions = state.sessions.filter(function (item) {
      return item && item.at && now - item.at <= WINDOW_MS;
    });
    state.uses = state.uses.filter(function (item) {
      return item && item.at && now - item.at <= WINDOW_MS;
    });
    saveState(state);
    return state;
  }

  var usageState = startSession();

  function eligible() {
    var now = Date.now();
    var state = readState();
    state.sessions = (Array.isArray(state.sessions) ? state.sessions : []).filter(function (item) {
      return item && item.at && now - item.at <= WINDOW_MS;
    });
    state.uses = (Array.isArray(state.uses) ? state.uses : []).filter(function (item) {
      return item && item.at && now - item.at <= WINDOW_MS;
    });
    return state.sessions.length >= 3 && state.uses.length >= 5;
  }

  function isInstalled() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;
  }

  function isIOS() {
    var ua = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var ipadOS = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    return (ua || ipadOS) && !window.MSStream;
  }

  function translate(key, fallback) {
    return window.ax6 && ax6.t ? ax6.t(key) : fallback;
  }

  function recordMeaningfulUse(event) {
    var slug = currentSlug();
    if (!slug) return;
    var target = event.target;
    if (!target || (target.closest && target.closest("#ax6-chrome, #ax6-settings, .ax6-pwa-banner"))) return;

    if (event.type === "input" || event.type === "change") {
      if (!target.matches || !target.matches("input, select, textarea")) return;
    } else if (event.type === "click") {
      if (!target.closest || !target.closest("button, [role='button'], input[type='button'], input[type='submit'], label[for]")) return;
    }

    var now = Date.now();
    usageState = readState();
    usageState.sessions = Array.isArray(usageState.sessions) ? usageState.sessions : [];
    if (!usageState.session || !usageState.session.id || now - usageState.session.lastSeen > IDLE_MS) {
      usageState.session = { id: makeId(), lastSeen: now };
      usageState.sessions.push({ id: usageState.session.id, at: now });
    } else {
      usageState.session.lastSeen = now;
    }
    usageState.uses = Array.isArray(usageState.uses) ? usageState.uses : [];
    var key = usageState.session.id + ":" + slug;
    if (!usageState.uses.some(function (item) { return item.key === key; })) {
      usageState.uses.push({ key: key, at: now, tool: slug });
    }
    usageState.uses = usageState.uses.filter(function (item) {
      return item && item.at && now - item.at <= WINDOW_MS;
    });
    saveState(usageState);
    maybeShowPrompt();
  }

  function hideBanner() {
    if (banner) banner.hidden = true;
  }

  function makeBanner() {
    if (banner) return banner;
    banner = document.createElement("section");
    banner.className = "ax6-pwa-banner";
    banner.hidden = true;
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", translate("pwa.region", "Install AX6"));
    banner.innerHTML =
      '<div class="ax6-pwa-copy">' +
        '<strong class="ax6-pwa-title"></strong>' +
        '<p class="ax6-pwa-message"></p>' +
      '</div>' +
      '<div class="ax6-pwa-actions">' +
        '<button type="button" class="ax6-pwa-install"></button>' +
        '<button type="button" class="ax6-pwa-later"></button>' +
      '</div>';
    document.body.appendChild(banner);

    var installButton = banner.querySelector(".ax6-pwa-install");
    var laterButton = banner.querySelector(".ax6-pwa-later");

    laterButton.addEventListener("click", function () {
      var state = readState();
      state.snoozeUntil = Date.now() + SNOOZE_MS;
      saveState(state);
      hideBanner();
    });

    installButton.addEventListener("click", async function () {
      if (iosInstructions) {
        hideBanner();
        return;
      }
      if (!deferredPrompt) {
        if (isIOS()) {
          iosInstructions = true;
          banner.querySelector(".ax6-pwa-title").textContent =
            translate("pwa.iosTitle", "Add AX6 to your Home Screen");
          banner.querySelector(".ax6-pwa-message").textContent =
            translate("pwa.iosBody", "Tap Share, then choose Add to Home Screen.");
          installButton.textContent = translate("pwa.close", "Close");
          laterButton.hidden = true;
        }
        return;
      }
      var promptEvent = deferredPrompt;
      deferredPrompt = null;
      promptEvent.prompt();
      var choice = await promptEvent.userChoice;
      var state = readState();
      if (choice && choice.outcome === "accepted") {
        state.installRequested = true;
      } else {
        state.snoozeUntil = Date.now() + SNOOZE_MS;
      }
      saveState(state);
      hideBanner();
    });

    return banner;
  }

  function maybeShowPrompt() {
    // Keep tool workflows uninterrupted; show the install invitation on the home page only.
    if (currentSlug() || !window.isSecureContext || !eligible() || isInstalled()) return;
    var state = readState();
    var now = Date.now();
    if (state.installed || (state.snoozeUntil && state.snoozeUntil > now)) return;
    if (state.lastPromptShown && now - state.lastPromptShown < SHOW_AGAIN_MS) return;
    if (!deferredPrompt && !isIOS()) return;

    var el = makeBanner();
    iosInstructions = false;
    el.querySelector(".ax6-pwa-title").textContent =
      translate("pwa.title", "Install AX6");
    el.querySelector(".ax6-pwa-message").textContent =
      translate("pwa.message", "You have been using AX6 regularly. Install it for quick access and offline use.");
    el.querySelector(".ax6-pwa-install").textContent =
      translate("pwa.install", "Install");
    el.querySelector(".ax6-pwa-later").textContent =
      translate("pwa.later", "Not now");
    el.querySelector(".ax6-pwa-later").hidden = false;
    el.hidden = false;
    state.lastPromptShown = now;
    saveState(state);
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    maybeShowPrompt();
  });

  window.addEventListener("appinstalled", function () {
    var state = readState();
    state.installed = true;
    saveState(state);
    hideBanner();
  });

  document.addEventListener("input", recordMeaningfulUse, true);
  document.addEventListener("change", recordMeaningfulUse, true);
  document.addEventListener("click", recordMeaningfulUse, true);

  function updateThemeColor() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = document.documentElement.getAttribute("data-theme") === "light" ? "#f3f5f7" : "#0b0f14";
  }

  document.addEventListener("ax6:prefs", updateThemeColor);
  updateThemeColor();

  function registerWorker() {
    if ("serviceWorker" in navigator && window.isSecureContext) {
      navigator.serviceWorker.register(SW_URL, { scope: root.pathname }).catch(function () {
        // PWA features remain optional if the host does not support service workers.
      });
    }
  }

  if (document.readyState === "complete") registerWorker();
  else window.addEventListener("load", registerWorker, { once: true });

  window.addEventListener("pageshow", maybeShowPrompt);
  maybeShowPrompt();
})();