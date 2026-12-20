(function () {
  "use strict";

  const drop = document.getElementById("drop");
  const file = document.getElementById("file");
  const preview = document.getElementById("preview");
  const info = document.getElementById("info");
  const width = document.getElementById("width");
  const height = document.getElementById("height");
  const lock = document.getElementById("lock");
  const format = document.getElementById("format");
  const quality = document.getElementById("quality");
  const qualityVal = document.getElementById("quality-val");
  const qualityWrap = document.getElementById("quality-wrap");
  const btn = document.getElementById("btn-download");
  const hint = document.getElementById("hint");

  let img = null;
  let name = "image";
  let ratio = 1;

  function loadFile(f) {
    if (!f || !f.type.indexOf || f.type.indexOf("image/") !== 0) {
      ax6.setHint(hint, ax6.t("img.choose"), "error");
      return;
    }
    name = f.name.replace(/\.[^.]+$/, "") || "image";
    const url = URL.createObjectURL(f);
    const image = new Image();
    image.onload = function () {
      img = image;
      ratio = image.naturalWidth / image.naturalHeight;
      width.value = image.naturalWidth;
      height.value = image.naturalHeight;
      preview.src = url;
      preview.classList.remove("hidden");
      info.textContent = image.naturalWidth + " × " + image.naturalHeight + " · " + f.type;
      btn.disabled = false;
      ax6.setHint(hint, "");
    };
    image.onerror = function () {
      ax6.setHint(hint, ax6.t("img.bad"), "error");
    };
    image.src = url;
  }

  drop.addEventListener("click", function () { file.click(); });
  file.addEventListener("change", function () { if (file.files[0]) loadFile(file.files[0]); });
  drop.addEventListener("dragover", function (e) { e.preventDefault(); drop.classList.add("over"); });
  drop.addEventListener("dragleave", function () { drop.classList.remove("over"); });
  drop.addEventListener("drop", function (e) {
    e.preventDefault();
    drop.classList.remove("over");
    if (e.dataTransfer.files[0]) loadFile(e.dataTransfer.files[0]);
  });

  width.addEventListener("input", function () {
    if (lock.checked && ratio) {
      const w = parseInt(width.value, 10);
      if (w > 0) height.value = Math.max(1, Math.round(w / ratio));
    }
  });
  height.addEventListener("input", function () {
    if (lock.checked && ratio) {
      const h = parseInt(height.value, 10);
      if (h > 0) width.value = Math.max(1, Math.round(h * ratio));
    }
  });

  function toggleQuality() {
    qualityWrap.classList.toggle("hidden", format.value === "image/png");
  }
  format.addEventListener("change", toggleQuality);
  quality.addEventListener("input", function () {
    qualityVal.textContent = Number(quality.value).toFixed(2);
  });

  btn.addEventListener("click", function () {
    if (!img) return;
    const w = parseInt(width.value, 10);
    const h = parseInt(height.value, 10);
    if (!w || !h) {
      ax6.setHint(hint, ax6.t("img.size"), "error");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, w, h);
    const type = format.value;
    const q = type === "image/png" ? undefined : Number(quality.value);
    canvas.toBlob(
      function (blob) {
        if (!blob) {
          ax6.setHint(hint, ax6.t("img.fail"), "error");
          return;
        }
        const ext = type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpg";
        ax6.downloadBlob(name + "-" + w + "x" + h + "." + ext, blob);
        ax6.setHint(hint, ax6.t("img.done", { n: Math.round(blob.size / 1024) }), "success");
      },
      type,
      q
    );
  });
})();
