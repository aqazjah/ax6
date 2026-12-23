(function (global) {
  "use strict";

  var COOKIE = "ax6";
  var MAX_AGE = 34560000;
  var PREFIX = "AX6.1.";
  var SLUGS = [
    "monitor-test",
    "password-generator",
    "word-counter",
    "qr-generator",
    "unit-converter",
    "color-picker",
    "json-formatter",
    "bmi-calculator",
    "percentage-calculator",
    "age-calculator",
    "tip-calculator",
    "base64",
    "uuid-generator",
    "case-converter",
    "url-encoder",
    "timestamp-converter",
    "image-resizer",
    "hash-generator",
    "lorem-ipsum",
    "contrast-checker",
    "random-number",
    "timer",
  ];

  var SLUG_SET = {};
  SLUGS.forEach(function (id) {
    SLUG_SET[id] = true;
  });

  var state = normalize(readCookie() || {});

  function defaults() {
    return { v: 1, lang: "en", theme: "dark", favs: [] };
  }

  function normalize(raw) {
    var d = defaults();
    if (!raw || typeof raw !== "object") return d;
    if (raw.l) raw.lang = raw.l;
    if (raw.t) raw.theme = raw.t;
    if (raw.f) raw.favs = raw.f;
    d.lang = raw.lang === "fa" ? "fa" : "en";
    d.theme = raw.theme === "light" ? "light" : "dark";
    d.favs = Array.isArray(raw.favs)
      ? raw.favs.filter(function (id) {
          return SLUG_SET[id];
        })
      : [];
    return d;
  }

  function compact(s) {
    return { v: 1, l: s.lang, t: s.theme, f: s.favs.slice() };
  }

  function readCookie() {
    var m = document.cookie.match(/(?:^|; )ax6=([^;]*)/);
    if (!m) return null;
    try {
      return JSON.parse(decodeURIComponent(m[1]));
    } catch (e) {
      return null;
    }
  }

  function writeCookie(s) {
    document.cookie =
      COOKIE +
      "=" +
      encodeURIComponent(JSON.stringify(compact(s))) +
      "; Max-Age=" +
      MAX_AGE +
      "; Path=/; SameSite=Lax";
  }

  function get() {
    return {
      v: 1,
      lang: state.lang,
      theme: state.theme,
      favs: state.favs.slice(),
    };
  }

  function applyDoc(s) {
    var h = document.documentElement;
    h.lang = s.lang;
    var monitor = document.getElementById("welcome-container") || h.classList.contains("no-js");
    if (monitor) h.removeAttribute("dir");
    else h.dir = s.lang === "fa" ? "rtl" : "ltr";
    if (s.theme === "light") h.setAttribute("data-theme", "light");
    else h.removeAttribute("data-theme");
  }

  function emit() {
    try {
      document.dispatchEvent(
        new CustomEvent("ax6:prefs", { detail: get() })
      );
    } catch (e) {}
  }

  function set(partial, silent) {
    var next = normalize({
      lang: partial.lang != null ? partial.lang : state.lang,
      theme: partial.theme != null ? partial.theme : state.theme,
      favs: partial.favs != null ? partial.favs : state.favs,
    });
    var same =
      next.lang === state.lang &&
      next.theme === state.theme &&
      next.favs.join(",") === state.favs.join(",");
    state = next;
    writeCookie(state);
    applyDoc(state);
    if (!silent) {
      applyI18n();
      refreshChrome();
      if (!same) emit();
    }
    return get();
  }

  function t(key, vars) {
    var packs = global.AX6_I18N || {};
    var pack = packs[state.lang] || packs.en || {};
    var fallback = packs.en || {};
    var s = pack[key];
    if (s == null) s = fallback[key];
    if (s == null) s = key;
    if (vars) {
      s = String(s).replace(/\{(\w+)\}/g, function (_, k) {
        return vars[k] != null ? String(vars[k]) : "";
      });
    }
    return s;
  }

  function applyI18n(root) {
    root = root || document;
    var nodes = root.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var val = t(el.getAttribute("data-i18n"));
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = val;
      else el.textContent = val;
    }
    nodes = root.querySelectorAll("[data-i18n-placeholder]");
    for (i = 0; i < nodes.length; i++) {
      nodes[i].setAttribute(
        "placeholder",
        t(nodes[i].getAttribute("data-i18n-placeholder"))
      );
    }
    nodes = root.querySelectorAll("[data-i18n-tip]");
    for (i = 0; i < nodes.length; i++) {
      nodes[i].setAttribute("data-tip", t(nodes[i].getAttribute("data-i18n-tip")));
    }
    nodes = root.querySelectorAll("[data-i18n-aria]");
    for (i = 0; i < nodes.length; i++) {
      nodes[i].setAttribute("aria-label", t(nodes[i].getAttribute("data-i18n-aria")));
    }
    nodes = root.querySelectorAll("[data-i18n-title]");
    for (i = 0; i < nodes.length; i++) {
      nodes[i].setAttribute("title", t(nodes[i].getAttribute("data-i18n-title")));
    }
    var titleKey = document.documentElement.getAttribute("data-title-key");
    if (titleKey) document.title = t(titleKey);
  }

  function b64urlEncode(str) {
    var bytes = unescape(encodeURIComponent(str));
    var b64 = btoa(bytes);
    return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function b64urlDecode(s) {
    s = String(s).replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    return decodeURIComponent(escape(atob(s)));
  }

  function exportCode() {
    return PREFIX + b64urlEncode(JSON.stringify(compact(state)));
  }

  function importCode(raw) {
    if (raw == null) return { ok: false, error: "empty" };
    var text = String(raw).trim();
    if (!text) return { ok: false, error: "empty" };
    var obj = null;
    try {
      if (text.indexOf(PREFIX) === 0) {
        obj = JSON.parse(b64urlDecode(text.slice(PREFIX.length)));
      } else if (text.charAt(0) === "{") {
        obj = JSON.parse(text);
      } else {
        obj = JSON.parse(b64urlDecode(text.replace(/^AX6\.\d+\./, "")));
      }
    } catch (e) {
      return { ok: false, error: "bad" };
    }
    set(normalize(obj));
    return { ok: true };
  }

  function toggleFav(id) {
    if (!SLUG_SET[id]) return get();
    var favs = state.favs.slice();
    var i = favs.indexOf(id);
    if (i === -1) favs.push(id);
    else favs.splice(i, 1);
    return set({ favs: favs });
  }

  function isFav(id) {
    return state.favs.indexOf(id) !== -1;
  }

  function slug() {
    var parts = location.pathname.replace(/\/+$/, "").split("/");
    var last = parts[parts.length - 1] || "";
    if (last === "index.html") last = parts[parts.length - 2] || "";
    return SLUG_SET[last] ? last : "";
  }

  function btnClass(on) {
    return "ax6-chip" + (on ? "" : "");
  }

  function refreshChrome() {
    var langEn = document.querySelector('[data-ax6="lang-en"]');
    var langFa = document.querySelector('[data-ax6="lang-fa"]');
    var themeBtn = document.querySelector('[data-ax6="theme"]');
    var setBtn = document.querySelector('[data-ax6="settings"]');
    if (langEn) {
      langEn.setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
    }
    if (langFa) {
      langFa.setAttribute("aria-pressed", state.lang === "fa" ? "true" : "false");
    }
    if (themeBtn) {
      themeBtn.textContent = state.theme === "light" ? t("nav.dark") : t("nav.light");
      themeBtn.setAttribute("aria-pressed", state.theme === "light" ? "true" : "false");
      themeBtn.setAttribute("aria-label", t("nav.themeToggle"));
    }
    if (setBtn) {
      setBtn.textContent = t("nav.settings");
    }
    var chrome = document.getElementById("ax6-chrome");
    if (chrome) chrome.setAttribute("aria-label", t("nav.chrome"));
    refreshSettings();
  }

  function refreshSettings() {
    var list = document.getElementById("ax6-fav-list");
    if (!list) return;
    list.innerHTML = SLUGS.map(function (id) {
      var checked = isFav(id) ? " checked" : "";
      return (
        '<label><input type="checkbox" data-fav="' +
        id +
        '"' +
        checked +
        " /> <span>" +
        t("tool." + id + ".name") +
        "</span></label>"
      );
    }).join("");
    var exp = document.getElementById("ax6-export");
    if (exp && document.activeElement !== exp) exp.value = exportCode();
  }

  function openSettings() {
    var dlg = document.getElementById("ax6-settings");
    if (!dlg) return;
    refreshSettings();
    var exp = document.getElementById("ax6-export");
    if (exp) exp.value = exportCode();
    var hint = document.getElementById("ax6-set-hint");
    if (hint) {
      hint.textContent = "";
      hint.className = "hint";
    }
    dlg.classList.remove("hidden");
    dlg.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    var close = document.getElementById("ax6-set-close");
    if (close) close.focus();
  }

  function closeSettings() {
    var dlg = document.getElementById("ax6-settings");
    if (!dlg || dlg.classList.contains("hidden")) return;
    dlg.classList.add("hidden");
    dlg.setAttribute("aria-hidden", "true");
    if (!document.getElementById("info-dialog") || document.getElementById("info-dialog").classList.contains("hidden")) {
      document.body.classList.remove("modal-open");
    }
  }

  function mount() {
    if (document.getElementById("ax6-chrome")) {
      applyI18n();
      refreshChrome();
      return;
    }

    var chrome = document.createElement("div");
    chrome.className = "ax6-chrome";
    chrome.id = "ax6-chrome";
    chrome.setAttribute("role", "navigation");
    chrome.innerHTML =
      '<div class="ax6-seg" role="group">' +
      '<button type="button" class="ax6-chip" data-ax6="lang-en" aria-pressed="false">EN</button>' +
      '<button type="button" class="ax6-chip" data-ax6="lang-fa" aria-pressed="false">فا</button>' +
      "</div>" +
      '<button type="button" class="ax6-chip" data-ax6="theme"></button>' +
      '<button type="button" class="ax6-chip" data-ax6="settings"></button>';

    var dlg = document.createElement("div");
    dlg.className = "ax6-dialog hidden";
    dlg.id = "ax6-settings";
    dlg.setAttribute("role", "dialog");
    dlg.setAttribute("aria-modal", "true");
    dlg.setAttribute("aria-labelledby", "ax6-set-title");
    dlg.setAttribute("aria-hidden", "true");
    dlg.innerHTML =
      '<div class="ax6-backdrop"></div>' +
      '<div class="ax6-panel">' +
      '<button type="button" class="info-close" id="ax6-set-close" data-i18n-aria="info.close" aria-label="Close">×</button>' +
      '<h2 id="ax6-set-title" data-i18n="settings.title">Settings</h2>' +
      '<p data-i18n="settings.intro"></p>' +
      '<h3 data-i18n="settings.favs"></h3>' +
      '<p class="ax6-help" data-i18n="settings.favHelp"></p>' +
      '<div class="ax6-fav-list" id="ax6-fav-list"></div>' +
      '<h3 data-i18n="settings.share"></h3>' +
      '<p class="ax6-help" data-i18n="settings.exportHelp"></p>' +
      '<textarea class="ax6-code" id="ax6-export" readonly rows="3"></textarea>' +
      '<div class="ax6-actions">' +
      '<button type="button" class="btn btn-primary btn-sm" id="ax6-copy-code" data-i18n="settings.copy"></button>' +
      "</div>" +
      '<p class="ax6-help" data-i18n="settings.importHelp"></p>' +
      '<textarea class="ax6-code" id="ax6-import" rows="3"></textarea>' +
      '<div class="ax6-actions">' +
      '<button type="button" class="btn btn-accent btn-sm" id="ax6-apply-code" data-i18n="settings.apply"></button>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="ax6-reset" data-i18n="settings.reset"></button>' +
      "</div>" +
      '<p class="hint" id="ax6-set-hint" role="status"></p>' +
      "</div>";

    if (!document.querySelector(".back-link")) {
      var home = document.createElement("a");
      home.className = "ax6-chip";
      home.href = "../";
      home.setAttribute("data-i18n", "nav.back");
      chrome.insertBefore(home, chrome.firstChild);
    }

    document.body.insertBefore(chrome, document.body.firstChild);
    document.body.appendChild(dlg);

    chrome.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-ax6]");
      if (!btn) return;
      var act = btn.getAttribute("data-ax6");
      if (act === "lang-en") set({ lang: "en" });
      else if (act === "lang-fa") set({ lang: "fa" });
      else if (act === "theme") set({ theme: state.theme === "light" ? "dark" : "light" });
      else if (act === "settings") openSettings();
    });

    dlg.querySelector(".ax6-backdrop").addEventListener("click", closeSettings);
    document.getElementById("ax6-set-close").addEventListener("click", closeSettings);
    document.getElementById("ax6-fav-list").addEventListener("change", function (e) {
      var box = e.target.closest("[data-fav]");
      if (!box) return;
      toggleFav(box.getAttribute("data-fav"));
    });
    document.getElementById("ax6-copy-code").addEventListener("click", function () {
      var hint = document.getElementById("ax6-set-hint");
      var code = exportCode();
      document.getElementById("ax6-export").value = code;
      if (global.ax6 && ax6.copyText) {
        ax6.copyText(code, hint, t("settings.copied"));
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(code).then(
          function () {
            hint.textContent = t("settings.copied");
            hint.className = "hint success";
          },
          function () {
            hint.textContent = t("common.copyFail");
            hint.className = "hint error";
          }
        );
      }
    });
    document.getElementById("ax6-apply-code").addEventListener("click", function () {
      var hint = document.getElementById("ax6-set-hint");
      var res = importCode(document.getElementById("ax6-import").value);
      hint.textContent = res.ok ? t("settings.imported") : t("settings.badCode");
      hint.className = "hint " + (res.ok ? "success" : "error");
    });
    document.getElementById("ax6-reset").addEventListener("click", function () {
      set(defaults());
      document.getElementById("ax6-import").value = "";
      var hint = document.getElementById("ax6-set-hint");
      hint.textContent = t("settings.resetDone");
      hint.className = "hint success";
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSettings();
    });

    applyI18n();
    refreshChrome();
  }

  applyDoc(state);

  var api = {
    get: get,
    set: set,
    t: t,
    applyI18n: applyI18n,
    exportCode: exportCode,
    importCode: importCode,
    toggleFav: toggleFav,
    isFav: isFav,
    slugs: SLUGS.slice(),
    slug: slug,
    locale: function () {
      return state.lang === "fa" ? "fa-IR" : "en-US";
    },
    openSettings: openSettings,
    closeSettings: closeSettings,
    mount: mount,
  };

  global.ax6 = global.ax6 || {};
  global.ax6.t = t;
  global.ax6.prefs = api;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }

  // Register shared PWA resources on every page that loads the common preferences script.
  (function loadPwaSupport() {
    window.__ax6InstallPromptEvent = null;
    window.addEventListener("beforeinstallprompt", function (event) {
      event.preventDefault();
      window.__ax6InstallPromptEvent = event;
    });
    var current = document.currentScript;
    if (!current || !current.src || !document.head) return;
    var appRoot = new URL("../", current.src);
    if (!document.querySelector('link[rel="manifest"]')) {
      var manifest = document.createElement("link");
      manifest.rel = "manifest";
      manifest.href = new URL("manifest.webmanifest", appRoot).href;
      document.head.appendChild(manifest);
    }

    if (!document.querySelector('meta[name="theme-color"]')) {
      var theme = document.createElement("meta");
      theme.name = "theme-color";
      theme.content = "#0b0f14";
      document.head.appendChild(theme);
    }

    if (!document.querySelector('link[rel="apple-touch-icon"]')) {
      var appleIcon = document.createElement("link");
      appleIcon.rel = "apple-touch-icon";
      appleIcon.href = new URL("icons/ax6-192.png", appRoot).href;
      document.head.appendChild(appleIcon);
    }

    [
      ["apple-mobile-web-app-capable", "yes"],
      ["mobile-web-app-capable", "yes"],
      ["apple-mobile-web-app-title", "AX6"],
      ["apple-mobile-web-app-status-bar-style", "default"]
    ].forEach(function (item) {
      if (!document.querySelector('meta[name="' + item[0] + '"]')) {
        var meta = document.createElement("meta");
        meta.name = item[0];
        meta.content = item[1];
        document.head.appendChild(meta);
      }
    });

    var style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = new URL("css/pwa.css", appRoot).href;
    document.head.appendChild(style);

    var pwa = document.createElement("script");
    pwa.src = new URL("js/pwa.js", appRoot).href;
    pwa.async = false;
    document.head.appendChild(pwa);
  })();
})(window);
