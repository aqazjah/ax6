(function () {
  "use strict";

  const input = document.getElementById("input");
  const indent = document.getElementById("indent");
  const hint = document.getElementById("hint");

  function parse() {
    const raw = input.value.trim();
    if (!raw) {
      ax6.setHint(hint, ax6.t("json.pasteFirst"), "error");
      return { ok: false };
    }
    try {
      return { ok: true, value: JSON.parse(raw) };
    } catch (err) {
      ax6.setHint(hint, err.message, "error");
      return { ok: false };
    }
  }

  function space() {
    return indent.value === "tab" ? "\t" : Number(indent.value);
  }

  document.getElementById("btn-format").addEventListener("click", function () {
    const data = parse();
    if (!data.ok) return;
    input.value = JSON.stringify(data.value, null, space());
    ax6.setHint(hint, ax6.t("json.formatted"), "success");
  });

  document.getElementById("btn-minify").addEventListener("click", function () {
    const data = parse();
    if (!data.ok) return;
    input.value = JSON.stringify(data.value);
    ax6.setHint(hint, ax6.t("json.minified"), "success");
  });

  document.getElementById("btn-validate").addEventListener("click", function () {
    const data = parse();
    if (!data.ok) return;
    const rawType = Array.isArray(data.value) ? "array" : typeof data.value;
    const type = ax6.t("json.type." + rawType);
    ax6.setHint(hint, ax6.t("json.valid", { type: type === "json.type." + rawType ? rawType : type }), "success");
  });

  document.getElementById("btn-copy").addEventListener("click", function () {
    ax6.copyText(input.value, hint);
  });
})();
