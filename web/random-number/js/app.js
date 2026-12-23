(function () {
  "use strict";

  const minEl = document.getElementById("min");
  const maxEl = document.getElementById("max");
  const count = document.getElementById("count");
  const countVal = document.getElementById("count-val");
  const ints = document.getElementById("ints");
  const unique = document.getElementById("unique");
  const decimals = document.getElementById("decimals");
  const decWrap = document.getElementById("dec-wrap");
  const output = document.getElementById("output");
  const hint = document.getElementById("hint");

  function rand() {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] / 4294967296;
  }

  function randInt(min, max) {
    const span = max - min + 1;
    const buf = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / span) * span;
    let v;
    do {
      crypto.getRandomValues(buf);
      v = buf[0];
    } while (v >= limit);
    return min + (v % span);
  }

  function generate() {
    let min = Number(minEl.value);
    let max = Number(maxEl.value);
    if (!isFinite(min) || !isFinite(max)) {
      ax6.setHint(hint, ax6.t("rnd.bad"), "error");
      return;
    }
    if (min > max) {
      const t = min;
      min = max;
      max = t;
    }
    const n = parseInt(count.value, 10);
    const places = parseInt(decimals.value, 10) || 0;
    const list = [];

    if (ints.checked) {
      min = Math.ceil(min);
      max = Math.floor(max);
      const span = max - min + 1;
      if (span < 1) {
        ax6.setHint(hint, ax6.t("rnd.empty"), "error");
        return;
      }
      if (unique.checked && n > span) {
        ax6.setHint(hint, ax6.t("rnd.notEnough"), "error");
        return;
      }
      const used = {};
      while (list.length < n) {
        const v = randInt(min, max);
        if (unique.checked) {
          if (used[v]) continue;
          used[v] = true;
        }
        list.push(v);
      }
    } else {
      if (unique.checked) {
        ax6.setHint(hint, ax6.t("rnd.uniqueInts"), "error");
      }
      while (list.length < n) {
        const v = min + rand() * (max - min);
        list.push(Number(v.toFixed(places)));
      }
    }
    output.textContent = list.join(n === 1 ? "" : "\n");
    ax6.setHint(hint, "");
  }

  count.addEventListener("input", function () {
    countVal.textContent = count.value;
  });
  ints.addEventListener("change", function () {
    decWrap.classList.toggle("hidden", ints.checked);
  });
  document.getElementById("btn-gen").addEventListener("click", generate);
  document.getElementById("btn-copy").addEventListener("click", function () {
    ax6.copyText(output.textContent, hint);
  });
  decWrap.classList.add("hidden");
  generate();
})();
