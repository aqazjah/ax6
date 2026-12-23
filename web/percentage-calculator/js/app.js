(function () {
  "use strict";

  function num(id) {
    return parseFloat(document.getElementById(id).value);
  }

  function fmt(n) {
    if (!isFinite(n)) return "-";
    return parseFloat(n.toPrecision(10)).toString();
  }

  function calc() {
    const a1 = num("a1");
    const a2 = num("a2");
    document.getElementById("a-out").textContent = isFinite(a1) && isFinite(a2) ? fmt((a1 / 100) * a2) : "-";

    const b1 = num("b1");
    const b2 = num("b2");
    document.getElementById("b-out").textContent = isFinite(b1) && isFinite(b2) && b2 !== 0 ? fmt((b1 / b2) * 100) + "%" : "-";

    const c1 = num("c1");
    const c2 = num("c2");
    if (!isFinite(c1) || !isFinite(c2) || c1 === 0) {
      document.getElementById("c-out").textContent = "-";
    } else {
      const ch = ((c2 - c1) / Math.abs(c1)) * 100;
      document.getElementById("c-out").textContent = (ch > 0 ? "+" : "") + fmt(ch) + "%";
    }
  }

  ["a1", "a2", "b1", "b2", "c1", "c2"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
})();
