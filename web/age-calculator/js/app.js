(function () {
  "use strict";

  const birth = document.getElementById("birth");
  const asof = document.getElementById("asof");
  const yearsEl = document.getElementById("years");
  const ymd = document.getElementById("ymd");
  const stats = document.getElementById("stats");

  function todayISO() {
    const d = new Date();
    return d.getFullYear() + "-" + ax6.pad(d.getMonth() + 1) + "-" + ax6.pad(d.getDate());
  }

  function parseISO(s) {
    const p = s.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }

  function ymdDiff(from, to) {
    let y = to.getFullYear() - from.getFullYear();
    let m = to.getMonth() - from.getMonth();
    let d = to.getDate() - from.getDate();
    if (d < 0) {
      m -= 1;
      const prev = new Date(to.getFullYear(), to.getMonth(), 0).getDate();
      d += prev;
    }
    if (m < 0) {
      y -= 1;
      m += 12;
    }
    return { y: y, m: m, d: d };
  }

  function nextBirthday(from, to) {
    let next = new Date(to.getFullYear(), from.getMonth(), from.getDate());
    if (next <= to) next = new Date(to.getFullYear() + 1, from.getMonth(), from.getDate());
    const ms = next - to;
    return Math.round(ms / 86400000);
  }

  function calc() {
    if (!birth.value || !asof.value) {
      yearsEl.textContent = "-";
      ymd.textContent = "";
      stats.innerHTML = "";
      return;
    }
    const from = parseISO(birth.value);
    const to = parseISO(asof.value);
    if (to < from) {
      yearsEl.textContent = "-";
      ymd.textContent = ax6.t("age.before");
      stats.innerHTML = "";
      return;
    }
    const diff = ymdDiff(from, to);
    const days = Math.round((to - from) / 86400000);
    const hours = days * 24;
    const weeks = Math.floor(days / 7);
    const next = nextBirthday(from, to);
    const loc = ax6.prefs ? ax6.prefs.locale() : undefined;
    const weekday = from.toLocaleDateString(loc, { weekday: "long" });
    yearsEl.textContent = diff.y;
    ymd.textContent = ax6.t("age.ymd", { y: diff.y, m: diff.m, d: diff.d });
    const items = [
      { v: days.toLocaleString(loc), l: ax6.t("age.days") },
      { v: weeks.toLocaleString(loc), l: ax6.t("age.weeks") },
      { v: hours.toLocaleString(loc), l: ax6.t("age.hours") },
      { v: next + "d", l: ax6.t("age.next") },
      { v: weekday, l: ax6.t("age.born") },
    ];
    stats.innerHTML = items
      .map(function (i) {
        return '<div class="stat"><span class="stat-value">' + i.v + '</span><span class="stat-label">' + i.l + "</span></div>";
      })
      .join("");
  }

  asof.value = todayISO();
  birth.addEventListener("change", calc);
  asof.addEventListener("change", calc);
  document.addEventListener("ax6:prefs", calc);
  calc();
})();
