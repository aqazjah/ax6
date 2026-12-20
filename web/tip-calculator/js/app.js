(function () {
  "use strict";

  const bill = document.getElementById("bill");
  const tip = document.getElementById("tip");
  const people = document.getElementById("people");

  function money(n) {
    return "$" + (isFinite(n) ? n.toFixed(2) : "0.00");
  }

  function calc() {
    const amount = parseFloat(bill.value) || 0;
    const pct = parseFloat(tip.value) || 0;
    const n = parseInt(people.value, 10) || 1;
    document.getElementById("tip-val").textContent = pct + "%";
    document.getElementById("people-val").textContent = String(n);
    const tipAmt = amount * (pct / 100);
    const total = amount + tipAmt;
    document.getElementById("tip-amt").textContent = money(tipAmt);
    document.getElementById("total").textContent = money(total);
    document.getElementById("each").textContent = money(total / n);
    document.getElementById("each-tip").textContent = money(tipAmt / n);
  }

  [bill, tip, people].forEach(function (el) {
    el.addEventListener("input", calc);
  });
  calc();
})();
