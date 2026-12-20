(function () {
  "use strict";

  const input = document.getElementById("input");
  const output = document.getElementById("output");
  const hint = document.getElementById("hint");
  const urlsafe = document.getElementById("urlsafe");
  const drop = document.getElementById("drop");
  const file = document.getElementById("file");

  function bytesToB64(bytes) {
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    let b64 = btoa(bin);
    if (urlsafe.checked) b64 = b64.replace(/\+/g, "-").replace(/\//g, "_");
    return b64;
  }

  function encodeText() {
    const bytes = new TextEncoder().encode(input.value);
    output.value = bytesToB64(bytes);
    ax6.setHint(hint, ax6.t("b64.encoded", { n: bytes.length }), "success");
  }

  function decodeText() {
    try {
      let s = input.value.replace(/\s+/g, "");
      if (urlsafe.checked || /[-_]/.test(s)) s = s.replace(/-/g, "+").replace(/_/g, "/");
      while (s.length % 4) s += "=";
      const bin = atob(s);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      output.value = new TextDecoder("utf-8", { fatal: false }).decode(bytes);
      ax6.setHint(hint, ax6.t("b64.decoded", { n: bytes.length }), "success");
    } catch {
      ax6.setHint(hint, ax6.t("b64.invalid"), "error");
    }
  }

  document.getElementById("btn-encode").addEventListener("click", encodeText);
  document.getElementById("btn-decode").addEventListener("click", decodeText);
  document.getElementById("btn-swap").addEventListener("click", function () {
    const a = input.value;
    input.value = output.value;
    output.value = a;
  });
  document.getElementById("btn-copy").addEventListener("click", function () {
    ax6.copyText(output.value, hint);
  });

  function readFile(f) {
    const reader = new FileReader();
    reader.onload = function () {
      const bytes = new Uint8Array(reader.result);
      output.value = bytesToB64(bytes);
      input.value = "";
      ax6.setHint(hint, ax6.t("b64.file", { name: f.name, n: bytes.length }), "success");
    };
    reader.readAsArrayBuffer(f);
  }

  drop.addEventListener("click", function () {
    file.click();
  });
  file.addEventListener("change", function () {
    if (file.files[0]) readFile(file.files[0]);
  });
  drop.addEventListener("dragover", function (e) {
    e.preventDefault();
    drop.classList.add("over");
  });
  drop.addEventListener("dragleave", function () {
    drop.classList.remove("over");
  });
  drop.addEventListener("drop", function (e) {
    e.preventDefault();
    drop.classList.remove("over");
    if (e.dataTransfer.files[0]) readFile(e.dataTransfer.files[0]);
  });
})();
