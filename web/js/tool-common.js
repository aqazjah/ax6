(function (global) {
  "use strict";

  function $(id) {
    return document.getElementById(id);
  }

  function t(key, vars) {
    if (global.ax6 && typeof global.ax6.t === "function") return global.ax6.t(key, vars);
    return key;
  }

  function setHint(el, message, type) {
    if (!el) return;
    el.textContent = message || "";
    el.className = "hint" + (type ? " " + type : "");
  }

  async function copyText(text, hintEl, success) {
    if (text == null || text === "") {
      setHint(hintEl, t("common.nothing"), "error");
      return false;
    }
    try {
      await navigator.clipboard.writeText(String(text));
      setHint(hintEl, success || t("common.copied"), "success");
      return true;
    } catch {
      setHint(hintEl, t("common.copyFail"), "error");
      return false;
    }
  }

  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1500);
  }

  function downloadText(filename, text, mime) {
    downloadBlob(filename, new Blob([text], { type: mime || "text/plain;charset=utf-8" }));
  }

  function pad(n, w) {
    const s = String(n);
    return s.length >= (w || 2) ? s : ("000000" + s).slice(-(w || 2));
  }

  global.ax6 = Object.assign(global.ax6 || {}, {
    $,
    setHint,
    copyText,
    downloadBlob,
    downloadText,
    pad,
  });
})(window);
