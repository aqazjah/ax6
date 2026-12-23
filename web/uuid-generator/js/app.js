(function () {
  "use strict";

  const count = document.getElementById("count");
  const countVal = document.getElementById("count-val");
  const output = document.getElementById("output");
  const hint = document.getElementById("hint");
  const upper = document.getElementById("upper");

  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const b = new Uint8Array(16);
    crypto.getRandomValues(b);
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const hex = Array.from(b, function (n) {
      return ("0" + n.toString(16)).slice(-2);
    }).join("");
    return hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
  }

  function format(id) {
    const fmt = document.querySelector("input[name=fmt]:checked").value;
    let s = id;
    if (fmt === "nodash") s = id.replace(/-/g, "");
    if (fmt === "braces") s = "{" + id + "}";
    if (fmt === "urn") s = "urn:uuid:" + id;
    if (upper.checked) s = s.toUpperCase();
    return s;
  }

  function generate() {
    const n = parseInt(count.value, 10);
    const list = [];
    for (let i = 0; i < n; i++) list.push(format(uuid()));
    output.textContent = list.join("\n");
    ax6.setHint(hint, "");
  }

  count.addEventListener("input", function () {
    countVal.textContent = count.value;
  });
  document.getElementById("btn-gen").addEventListener("click", generate);
  document.querySelectorAll("input[name=fmt], #upper").forEach(function (el) {
    el.addEventListener("change", generate);
  });
  document.getElementById("btn-copy").addEventListener("click", function () {
    ax6.copyText(output.textContent, hint);
  });
  generate();
})();
