(function () {
  "use strict";

  const text = document.getElementById("text");
  const ecc = document.getElementById("ecc");
  const scale = document.getElementById("scale");
  const scaleVal = document.getElementById("scale-val");
  const canvas = document.getElementById("canvas");
  const meta = document.getElementById("meta");
  const hint = document.getElementById("hint");

  function render() {
    const value = text.value;
    scaleVal.textContent = ax6.t("qr.px", { n: scale.value });
    try {
      const qr = ax6qr.encode(value || " ", ecc.value);
      ax6qr.drawCanvas(canvas, qr, parseInt(scale.value, 10), 4);
      meta.textContent = ax6.t("qr.meta", { v: qr.version, ecc: qr.ecl, size: qr.size });
      ax6.setHint(hint, "");
    } catch (err) {
      meta.textContent = "";
      const msg = /too long/i.test(err.message) ? ax6.t("qr.tooLong") : err.message;
      ax6.setHint(hint, msg, "error");
    }
  }

  text.addEventListener("input", render);
  ecc.addEventListener("change", render);
  scale.addEventListener("input", render);

  document.getElementById("btn-download").addEventListener("click", function () {
    canvas.toBlob(function (blob) {
      if (!blob) {
        ax6.setHint(hint, ax6.t("qr.exportFail"), "error");
        return;
      }
      ax6.downloadBlob("qr-code.png", blob);
      ax6.setHint(hint, ax6.t("common.downloaded"), "success");
    }, "image/png");
  });

  document.addEventListener("ax6:prefs", render);
  render();
})();
