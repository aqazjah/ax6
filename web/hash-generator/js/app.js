(function () {
  "use strict";

  const text = document.getElementById("text");
  const results = document.getElementById("results");
  const hint = document.getElementById("hint");
  const drop = document.getElementById("drop");
  const file = document.getElementById("file");
  const fileName = document.getElementById("file-name");

  const ALGOS = [
    { id: "MD5", web: null },
    { id: "SHA-1", web: "SHA-1" },
    { id: "SHA-256", web: "SHA-256" },
    { id: "SHA-384", web: "SHA-384" },
    { id: "SHA-512", web: "SHA-512" },
  ];

  let fileBytes = null;
  let timer = null;

  function hex(buf) {
    return Array.from(new Uint8Array(buf), function (b) {
      return ("0" + b.toString(16)).slice(-2);
    }).join("");
  }

  async function hashBytes(bytes) {
    const out = [];
    out.push({ id: "MD5", value: ax6Md5(bytes) });
    for (let i = 1; i < ALGOS.length; i++) {
      const digest = await crypto.subtle.digest(ALGOS[i].web, bytes);
      out.push({ id: ALGOS[i].id, value: hex(digest) });
    }
    return out;
  }

  function render(items) {
    results.innerHTML = items
      .map(function (item, i) {
        return (
          '<div class="field"><div class="field-head"><label>' +
          item.id +
          '</label><button type="button" class="btn btn-ghost btn-sm" data-i="' +
          i +
          '">' +
          ax6.t("common.copy") +
          '</button></div><input type="text" class="mono" readonly id="h-' +
          i +
          '" value="' +
          item.value +
          '" /></div>'
        );
      })
      .join("");
  }

  results.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-i]");
    if (!btn) return;
    const input = document.getElementById("h-" + btn.getAttribute("data-i"));
    ax6.copyText(input.value, hint, ax6.t("hash.copied", { id: ALGOS[btn.getAttribute("data-i")].id }));
  });

  async function run() {
    const bytes = fileBytes || new TextEncoder().encode(text.value);
    if (!bytes.length) {
      results.innerHTML = "";
      return;
    }
    const items = await hashBytes(bytes);
    render(items);
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(run, 80);
  }

  text.addEventListener("input", function () {
    fileBytes = null;
    fileName.textContent = "";
    schedule();
  });

  function loadFile(f) {
    const reader = new FileReader();
    reader.onload = function () {
      fileBytes = new Uint8Array(reader.result);
      fileName.textContent = ax6.t("hash.bytes", {
        name: f.name,
        n: fileBytes.length.toLocaleString(ax6.prefs ? ax6.prefs.locale() : undefined),
      });
      text.value = "";
      run();
    };
    reader.readAsArrayBuffer(f);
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
  document.addEventListener("ax6:prefs", function () {
    if (results.children.length) run();
  });
})();
