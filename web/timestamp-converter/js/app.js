(function () {
  "use strict";

  const unix = document.getElementById("unix");
  const ms = document.getElementById("ms");
  const local = document.getElementById("local");
  const iso = document.getElementById("iso");
  const hint = document.getElementById("hint");
  const live = document.getElementById("live");
  const liveIso = document.getElementById("live-iso");
  let lock = false;

  function toLocalValue(d) {
    return (
      d.getFullYear() +
      "-" +
      ax6.pad(d.getMonth() + 1) +
      "-" +
      ax6.pad(d.getDate()) +
      "T" +
      ax6.pad(d.getHours()) +
      ":" +
      ax6.pad(d.getMinutes()) +
      ":" +
      ax6.pad(d.getSeconds())
    );
  }

  function applyDate(d) {
    if (!d || isNaN(d.getTime())) {
      ax6.setHint(hint, ax6.t("ts.invalid"), "error");
      return;
    }
    lock = true;
    const seconds = Math.floor(d.getTime() / 1000);
    unix.value = ms.checked ? String(d.getTime()) : String(seconds);
    local.value = toLocalValue(d);
    iso.value = d.toISOString();
    lock = false;
    ax6.setHint(hint, "");
  }

  function fromUnix() {
    if (lock) return;
    const n = Number(unix.value.trim());
    if (!isFinite(n)) return;
    const t = ms.checked || Math.abs(n) > 1e12 ? n : n * 1000;
    applyDate(new Date(t));
  }

  function tick() {
    const now = new Date();
    live.textContent = now.toLocaleTimeString(ax6.prefs ? ax6.prefs.locale() : undefined);
    liveIso.textContent = now.toISOString() + "  ·  " + Math.floor(now.getTime() / 1000);
  }

  unix.addEventListener("input", fromUnix);
  ms.addEventListener("change", fromUnix);
  local.addEventListener("input", function () {
    if (lock || !local.value) return;
    applyDate(new Date(local.value));
  });
  iso.addEventListener("change", function () {
    if (lock || !iso.value.trim()) return;
    applyDate(new Date(iso.value.trim()));
  });

  document.getElementById("btn-use-now").addEventListener("click", function () {
    applyDate(new Date());
  });
  document.getElementById("btn-copy-unix").addEventListener("click", function () {
    ax6.copyText(unix.value, hint, ax6.t("ts.unixCopied"));
  });
  document.getElementById("btn-copy-iso").addEventListener("click", function () {
    ax6.copyText(iso.value, hint, ax6.t("ts.isoCopied"));
  });

  applyDate(new Date());
  tick();
  setInterval(tick, 1000);
})();
