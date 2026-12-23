(function () {
  "use strict";

  const textEl = document.getElementById("text");
  const statsEl = document.getElementById("stats");

  function t(key, vars) {
    return window.ax6 && ax6.t ? ax6.t(key, vars) : key;
  }

  function items() {
    return [
      { key: "words", label: t("wc.words") },
      { key: "chars", label: t("wc.chars") },
      { key: "charsNoSpace", label: t("wc.charsNoSpace") },
      { key: "sentences", label: t("wc.sentences") },
      { key: "paragraphs", label: t("wc.paragraphs") },
      { key: "lines", label: t("wc.lines") },
      { key: "reading", label: t("wc.reading") },
      { key: "speaking", label: t("wc.speaking") },
    ];
  }

  function count(text) {
    const trimmed = text.replace(/^\s+|\s+$/g, "");
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, "").length;
    const sentences = trimmed ? (trimmed.match(/[.!?…]+(?:\s|$)/g) || []).length || 1 : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter(Boolean).length : 0;
    const lines = text ? text.split(/\n/).length : 0;
    return {
      words,
      chars,
      charsNoSpace,
      sentences,
      paragraphs,
      lines,
      reading: formatMinutes(words / 230),
      speaking: formatMinutes(words / 150),
    };
  }

  function formatMinutes(n) {
    if (!n) return t("wc.0s");
    const totalSec = Math.max(1, Math.round(n * 60));
    if (totalSec < 60) return t("wc.s", { n: totalSec });
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return s ? t("wc.ms", { m: m, s: s }) : t("wc.m", { m: m });
  }

  function render() {
    const data = count(textEl.value);
    statsEl.innerHTML = items().map(function (item) {
      return (
        '<div class="stat"><span class="stat-value">' +
        data[item.key] +
        '</span><span class="stat-label">' +
        item.label +
        "</span></div>"
      );
    }).join("");
  }

  textEl.addEventListener("input", render);
  document.addEventListener("ax6:prefs", render);
  render();
})();
