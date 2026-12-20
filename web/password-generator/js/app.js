(function () {
  "use strict";

  const SETS = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()-_=+[]{}|;:,.<>?",
  };

  const AMBIGUOUS = new Set("0Ool1I");

  const els = {
    password: document.getElementById("password"),
    length: document.getElementById("length"),
    lengthValue: document.getElementById("length-value"),
    uppercase: document.getElementById("uppercase"),
    lowercase: document.getElementById("lowercase"),
    numbers: document.getElementById("numbers"),
    symbols: document.getElementById("symbols"),
    excludeAmbiguous: document.getElementById("exclude-ambiguous"),
    strengthFill: document.getElementById("strength-fill"),
    strengthLabel: document.getElementById("strength-label"),
    strengthMeter: document.getElementById("strength-meter"),
    hint: document.getElementById("hint"),
    btnGenerate: document.getElementById("btn-generate"),
    btnCopy: document.getElementById("btn-copy"),
    btnToggle: document.getElementById("btn-toggle"),
    toggleLabel: document.getElementById("toggle-label"),
  };

  let visible = false;

  function filterAmbiguous(str) {
    if (!els.excludeAmbiguous.checked) return str;
    return [...str].filter((ch) => !AMBIGUOUS.has(ch)).join("");
  }

  function getCharset() {
    let pool = "";
    const required = [];

    if (els.uppercase.checked) {
      const set = filterAmbiguous(SETS.uppercase);
      if (set) {
        pool += set;
        required.push(set);
      }
    }
    if (els.lowercase.checked) {
      const set = filterAmbiguous(SETS.lowercase);
      if (set) {
        pool += set;
        required.push(set);
      }
    }
    if (els.numbers.checked) {
      const set = filterAmbiguous(SETS.numbers);
      if (set) {
        pool += set;
        required.push(set);
      }
    }
    if (els.symbols.checked) {
      const set = filterAmbiguous(SETS.symbols);
      if (set) {
        pool += set;
        required.push(set);
      }
    }

    return { pool, required };
  }

  function randomIndex(max) {
    const buf = new Uint32Array(1);
    const limit = Math.floor(0xffffffff / max) * max;
    let value;
    do {
      crypto.getRandomValues(buf);
      value = buf[0];
    } while (value >= limit);
    return value % max;
  }

  function pickChar(set) {
    return set[randomIndex(set.length)];
  }

  function shuffle(chars) {
    for (let i = chars.length - 1; i > 0; i--) {
      const j = randomIndex(i + 1);
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return chars;
  }

  function generate() {
    const length = Number(els.length.value);
    const { pool, required } = getCharset();

    if (!pool) {
      els.password.textContent = t("pw.needSet");
      updateStrength("");
      return "";
    }

    if (required.length > length) {
      els.password.textContent = t("pw.tooShort");
      updateStrength("");
      return "";
    }

    const chars = [];

    for (const set of required) {
      chars.push(pickChar(set));
    }

    while (chars.length < length) {
      chars.push(pickChar(pool));
    }

    const password = shuffle(chars).join("");
    els.password.textContent = password;
    updateStrength(password);
    els.hint.textContent = "";
    els.hint.className = "hint";
    return password;
  }

  function scorePassword(password) {
    if (!password) return { level: 0, label: "-" };

    let score = 0;
    const len = password.length;

    if (len >= 12) score++;
    if (len >= 20) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const labels = [t("pw.weak"), t("pw.fair"), t("pw.good"), t("pw.strong"), t("pw.veryStrong")];
    const colors = ["#ff6b6b", "#ffb04a", "#f0d040", "#7dd87d", "#3dd6c6"];
    const level = Math.min(score, 4);

    return { level, label: labels[level], color: colors[level] };
  }

  function updateStrength(password) {
    const { level, label, color } = scorePassword(password);
    const pct = password ? ((level + 1) / 5) * 100 : 0;
    els.strengthFill.style.width = pct + "%";
    els.strengthFill.style.background = color || "transparent";
    els.strengthLabel.textContent = label;
    els.strengthMeter.setAttribute("aria-valuenow", String(level));
  }

  function setVisible(show) {
    visible = show;
    els.password.classList.toggle("masked", !show);
    els.toggleLabel.textContent = show ? t("pw.hide") : t("pw.show");
    els.btnToggle.setAttribute("aria-label", show ? t("pw.hideAria") : t("pw.showAria"));
  }

  async function copyPassword() {
    const text = els.password.textContent;
    if (!text || text === t("pw.needSet") || text === t("pw.tooShort") || text === t("pw.generating")) {
      els.hint.textContent = t("pw.needFirst");
      els.hint.className = "hint error";
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      els.hint.textContent = t("common.copied");
      els.hint.className = "hint success";
    } catch {
      els.hint.textContent = t("common.copyFail");
      els.hint.className = "hint error";
    }
  }

  els.length.addEventListener("input", () => {
    els.lengthValue.textContent = els.length.value;
    generate();
  });

  [els.uppercase, els.lowercase, els.numbers, els.symbols, els.excludeAmbiguous].forEach((el) => {
    el.addEventListener("change", generate);
  });

  els.btnGenerate.addEventListener("click", generate);
  els.btnCopy.addEventListener("click", copyPassword);
  els.btnToggle.addEventListener("click", () => setVisible(!visible));

  function t(key, vars) {
    return window.ax6 && ax6.t ? ax6.t(key, vars) : key;
  }

  setVisible(false);
  generate();
  document.addEventListener("ax6:prefs", function () {
    if (window.ax6 && ax6.prefs) ax6.prefs.applyI18n();
    setVisible(visible);
    var text = els.password.textContent;
    if (!text || /\s/.test(text)) generate();
    else updateStrength(text);
  });
})();