(function () {
  "use strict";

  const CAT = [
    { max: 18.5, key: "bmi.underweight", color: "#5eb3ff" },
    { max: 25, key: "bmi.healthy", color: "#3dd6c6" },
    { max: 30, key: "bmi.overweight", color: "#ffb04a" },
    { max: 35, key: "bmi.ob1", color: "#ff8a4a" },
    { max: 40, key: "bmi.ob2", color: "#ff6b6b" },
    { max: Infinity, key: "bmi.ob3", color: "#ff4d6d" },]
  ];

  let unit = "metric";

  function classify(bmi) {
    for (let i = 0; i < CAT.length; i++) {
      if (bmi < CAT[i].max) return CAT[i];
    }
    return CAT[CAT.length - 1];
  }

  function calc() {
    let m, kg;
    if (unit === "metric") {
      m = parseFloat(document.getElementById("cm").value) / 100;
      kg = parseFloat(document.getElementById("kg").value);
    } else {
      const inches = parseFloat(document.getElementById("ft").value) * 12 + parseFloat(document.getElementById("inch").value);
      m = inches * 0.0254;
      kg = parseFloat(document.getElementById("lb").value) * 0.45359237;
    }
    const out = document.getElementById("bmi");
    const catEl = document.getElementById("category");
    const rangeEl = document.getElementById("range");
    if (!m || !kg || m <= 0 || kg <= 0) {
      out.textContent = "-";
      catEl.textContent = ax6.t("bmi.enter");
      rangeEl.textContent = "";
      return;
    }
    const bmi = kg / (m * m);
    const info = classify(bmi);
    out.textContent = bmi.toFixed(1);
    out.style.color = info.color;
    catEl.textContent = ax6.t(info.key);
    const lo = 18.5 * m * m;
    const hi = 24.9 * m * m;
    if (unit === "metric") {
      rangeEl.textContent = ax6.t("bmi.rangeKg", { lo: lo.toFixed(1), hi: hi.toFixed(1) });
    } else {
      rangeEl.textContent = ax6.t("bmi.rangeLb", {
        lo: (lo / 0.45359237).toFixed(1),
        hi: (hi / 0.45359237).toFixed(1),
      });
    }
  }

  document.querySelector(".tabs").addEventListener("click", function (e) {
    const btn = e.target.closest("[data-unit]");
    if (!btn) return;
    unit = btn.getAttribute("data-unit");
    Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (t) {
      const on = t === btn;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.getElementById("metric-fields").classList.toggle("hidden", unit !== "metric");
    document.getElementById("imperial-fields").classList.toggle("hidden", unit !== "imperial");
    calc();
  });

  ["cm", "kg", "ft", "inch", "lb"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", calc);
  });

  document.addEventListener("ax6:prefs", calc);
  calc();
})();
