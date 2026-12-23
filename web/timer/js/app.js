(function () {
  "use strict";

  const display = document.getElementById("display");
  const minEl = document.getElementById("min");
  const secEl = document.getElementById("sec");
  const fields = document.getElementById("timer-fields");
  const btnStart = document.getElementById("btn-start");
  const btnReset = document.getElementById("btn-reset");
  const btnLap = document.getElementById("btn-lap");
  const laps = document.getElementById("laps");
  const hint = document.getElementById("hint");

  let mode = "timer";
  let running = false;
  let leftover = 0;
  let startedAt = 0;
  let raf = 0;
  let lapCount = 0;

  function fmt(ms) {
    const neg = ms < 0;
    ms = Math.abs(ms);
    const total = Math.floor(ms / 1000);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const cs = Math.floor((ms % 1000) / 10);
    const core = (h ? ax6.pad(h) + ":" : "") + ax6.pad(m) + ":" + ax6.pad(s);
    return (neg ? "-" : "") + core + (mode === "stopwatch" ? "." + ax6.pad(cs) : "");
  }

  function remaining() {
    if (mode === "timer") {
      const base = leftover;
      return running ? Math.max(0, base - (performance.now() - startedAt)) : base;
    }
    return leftover + (running ? performance.now() - startedAt : 0);
  }

  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
      setTimeout(function () { ctx.close(); }, 600);
    } catch (_) {}
  }

  function frame() {
    const ms = remaining();
    display.textContent = fmt(ms);
    if (mode === "timer" && running && ms <= 0) {
      running = false;
      leftover = 0;
      btnStart.textContent = ax6.t("timer.start");
      ax6.setHint(hint, ax6.t("timer.up"), "success");
      beep();
      return;
    }
    if (running) raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running) {
      leftover = remaining();
      running = false;
      cancelAnimationFrame(raf);
      btnStart.textContent = ax6.t("timer.start");
      return;
    }
    if (mode === "timer" && leftover <= 0) {
      leftover = (Math.max(0, parseInt(minEl.value, 10) || 0) * 60 + Math.max(0, parseInt(secEl.value, 10) || 0)) * 1000;
      if (leftover <= 0) {
        ax6.setHint(hint, ax6.t("timer.setFirst"), "error");
        return;
      }
    }
    startedAt = performance.now();
    running = true;
    btnStart.textContent = ax6.t("timer.pause");
    ax6.setHint(hint, "");
    raf = requestAnimationFrame(frame);
  }

  function reset() {
    running = false;
    cancelAnimationFrame(raf);
    leftover = mode === "timer"
      ? (Math.max(0, parseInt(minEl.value, 10) || 0) * 60 + Math.max(0, parseInt(secEl.value, 10) || 0)) * 1000
      : 0;
    btnStart.textContent = ax6.t("timer.start");
    laps.innerHTML = "";
    lapCount = 0;
    display.textContent = fmt(leftover);
    ax6.setHint(hint, "");
  }

  function setMode(next) {
    mode = next;
    Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (t) {
      const on = t.getAttribute("data-mode") === next;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    fields.classList.toggle("hidden", next !== "timer");
    btnLap.classList.toggle("hidden", next !== "stopwatch");
    reset();
  }

  btnStart.addEventListener("click", start);
  btnReset.addEventListener("click", reset);
  btnLap.addEventListener("click", function () {
    const li = document.createElement("li");
    lapCount += 1;
    li.innerHTML = "<span>" + ax6.t("timer.lapN", { n: lapCount }) + "</span><span>" + fmt(remaining()) + "</span>";
    laps.insertBefore(li, laps.firstChild);
  });
  document.querySelector(".tabs").addEventListener("click", function (e) {
    const btn = e.target.closest("[data-mode]");
    if (btn) setMode(btn.getAttribute("data-mode"));
  });
  minEl.addEventListener("input", function () { if (!running && mode === "timer") reset(); });
  secEl.addEventListener("input", function () { if (!running && mode === "timer") reset(); });

  document.addEventListener("ax6:prefs", function () {
    btnStart.textContent = running ? ax6.t("timer.pause") : ax6.t("timer.start");
  });
  reset();
})();
