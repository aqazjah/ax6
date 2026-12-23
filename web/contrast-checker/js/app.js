(function () {
  "use strict";

  const fg = document.getElementById("fg");
  const bg = document.getElementById("bg");
  const fgColor = document.getElementById("fg-color");
  const bgColor = document.getElementById("bg-color");
  const sample = document.getElementById("sample");

  function parseHex(str) {
    let s = String(str).trim().replace(/^#/, "");
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
    return {
      r: parseInt(s.slice(0, 2), 16),
      g: parseInt(s.slice(2, 4), 16),
      b: parseInt(s.slice(4, 6), 16),
      hex: "#" + s.toLowerCase(),
    };
  }

  function channel(c) {
    const n = c / 255;
    return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  }

  function luminance(rgb) {
    return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
  }

  function ratio(a, b) {
    const L1 = luminance(a);
    const L2 = luminance(b);
    const hi = Math.max(L1, L2);
    const lo = Math.min(L1, L2);
    return (hi + 0.05) / (lo + 0.05);
  }

  function badge(pass) {
    return '<span class="badge ' + (pass ? "badge-ok" : "badge-fail") + '">' + (pass ? ax6.t("cc.pass") : ax6.t("cc.fail")) + "</span>";
  }

  function sync(fromPicker, which) {
    if (fromPicker) {
      if (which === "fg") fg.value = fgColor.value;
      else bg.value = bgColor.value;
    } else {
      const p = parseHex(which === "fg" ? fg.value : bg.value);
      if (p) {
        if (which === "fg") fgColor.value = p.hex;
        else bgColor.value = p.hex;
      }
    }
    update();
  }

  function update() {
    const a = parseHex(fg.value);
    const b = parseHex(bg.value);
    if (!a || !b) {
      document.getElementById("ratio").textContent = "-";
      return;
    }
    const r = ratio(a, b);
    document.getElementById("ratio").textContent = r.toFixed(2) + " : 1";
    sample.style.color = a.hex;
    sample.style.background = b.hex;
    document.getElementById("aa-n").innerHTML = badge(r >= 4.5);
    document.getElementById("aa-l").innerHTML = badge(r >= 3);
    document.getElementById("aaa-n").innerHTML = badge(r >= 7);
    document.getElementById("aaa-l").innerHTML = badge(r >= 4.5);
  }

  fg.addEventListener("input", function () { sync(false, "fg"); });
  bg.addEventListener("input", function () { sync(false, "bg"); });
  fgColor.addEventListener("input", function () { sync(true, "fg"); });
  bgColor.addEventListener("input", function () { sync(true, "bg"); });
  document.getElementById("btn-swap").addEventListener("click", function () {
    const t = fg.value;
    fg.value = bg.value;
    bg.value = t;
    sync(false, "fg");
    sync(false, "bg");
  });
  document.addEventListener("ax6:prefs", update);
  update();
})();
