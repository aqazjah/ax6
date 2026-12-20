(function () {
  "use strict";

  const native = document.getElementById("native");
  const hex = document.getElementById("hex");
  const r = document.getElementById("r");
  const g = document.getElementById("g");
  const b = document.getElementById("b");
  const preview = document.getElementById("preview");
  const hint = document.getElementById("hint");
  const palette = document.getElementById("palette");

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function rgbToHex(rr, gg, bb) {
    return (
      "#" +
      [rr, gg, bb]
        .map(function (n) {
          return ("0" + n.toString(16)).slice(-2);
        })
        .join("")
    );
  }

  function parseHex(str) {
    let s = str.trim().replace(/^#/, "");
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
    return {
      r: parseInt(s.slice(0, 2), 16),
      g: parseInt(s.slice(2, 4), 16),
      b: parseInt(s.slice(4, 6), 16),
    };
  }

  function rgbToHsl(rr, gg, bb) {
    const R = rr / 255;
    const G = gg / 255;
    const B = bb / 255;
    const max = Math.max(R, G, B);
    const min = Math.min(R, G, B);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === R) h = (G - B) / d + (G < B ? 6 : 0);
      else if (max === G) h = (B - R) / d + 2;
      else h = (R - G) / d + 4;
      h /= 6;
    }
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  }

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s /= 100;
    l /= 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let rp = 0, gp = 0, bp = 0;
    if (h < 60) { rp = c; gp = x; }
    else if (h < 120) { rp = x; gp = c; }
    else if (h < 180) { gp = c; bp = x; }
    else if (h < 240) { gp = x; bp = c; }
    else if (h < 300) { rp = x; bp = c; }
    else { rp = c; bp = x; }
    return {
      r: Math.round((rp + m) * 255),
      g: Math.round((gp + m) * 255),
      b: Math.round((bp + m) * 255),
    };
  }

  let lock = false;

  function apply(rr, gg, bb, source) {
    if (lock) return;
    lock = true;
    rr = clamp(rr | 0, 0, 255);
    gg = clamp(gg | 0, 0, 255);
    bb = clamp(bb | 0, 0, 255);
    const hx = rgbToHex(rr, gg, bb);
    const hsl = rgbToHsl(rr, gg, bb);
    if (source !== "native") native.value = hx;
    if (source !== "hex") hex.value = hx;
    if (source !== "sliders") {
      r.value = rr;
      g.value = gg;
      b.value = bb;
    }
    document.getElementById("r-val").textContent = rr;
    document.getElementById("g-val").textContent = gg;
    document.getElementById("b-val").textContent = bb;
    document.getElementById("rgb-out").textContent = "rgb(" + rr + ", " + gg + ", " + bb + ")";
    document.getElementById("hsl-out").textContent = "hsl(" + hsl.h + ", " + hsl.s + "%, " + hsl.l + "%)";
    preview.style.background = hx;
    renderPalette(hsl);
    lock = false;
  }

  function current() {
    return { r: +r.value, g: +g.value, b: +b.value };
  }

  function renderPalette(hsl) {
    const colors = [];
    for (let i = 1; i <= 5; i++) colors.push(hslToRgb(hsl.h, hsl.s, 12 * i));
    for (let i = 1; i <= 4; i++) colors.push(hslToRgb(hsl.h, hsl.s, 50 + 10 * i));
    colors.push(hslToRgb(hsl.h + 180, hsl.s, hsl.l));
    colors.push(hslToRgb(hsl.h + 30, hsl.s, hsl.l));
    colors.push(hslToRgb(hsl.h - 30, hsl.s, hsl.l));
    palette.innerHTML = "";
    colors.forEach(function (c) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch";
      btn.style.background = rgbToHex(c.r, c.g, c.b);
      btn.title = rgbToHex(c.r, c.g, c.b);
      btn.addEventListener("click", function () {
        apply(c.r, c.g, c.b, "palette");
      });
      palette.appendChild(btn);
    });
  }

  native.addEventListener("input", function () {
    const p = parseHex(native.value);
    if (p) apply(p.r, p.g, p.b, "native");
  });

  hex.addEventListener("input", function () {
    const p = parseHex(hex.value);
    if (p) apply(p.r, p.g, p.b, "hex");
  });

  [r, g, b].forEach(function (el) {
    el.addEventListener("input", function () {
      apply(+r.value, +g.value, +b.value, "sliders");
    });
  });

  document.getElementById("copy-hex").addEventListener("click", function () {
    ax6.copyText(hex.value.toLowerCase(), hint, ax6.t("color.hexCopied"));
  });
  document.getElementById("copy-rgb").addEventListener("click", function () {
    ax6.copyText(document.getElementById("rgb-out").textContent, hint, ax6.t("color.rgbCopied"));
  });
  document.getElementById("copy-hsl").addEventListener("click", function () {
    ax6.copyText(document.getElementById("hsl-out").textContent, hint, ax6.t("color.hslCopied"));
  });

  apply(61, 214, 198, "init");
})();
