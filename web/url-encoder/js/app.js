(function () {
  "use strict";

  const input = document.getElementById("input");
  const output = document.getElementById("output");
  const hint = document.getElementById("hint");
  const plus = document.getElementById("plus");

  function mode() {
    return document.querySelector("input[name=mode]:checked").value;
  }

  document.getElementById("btn-encode").addEventListener("click", function () {
    let s = mode() === "uri" ? encodeURI(input.value) : encodeURIComponent(input.value);
    if (plus.checked) s = s.replace(/%20/g, "+");
    output.value = s;
    ax6.setHint(hint, ax6.t("url.encoded"), "success");
  });

  document.getElementById("btn-decode").addEventListener("click", function () {
    try {
      const raw = input.value.replace(/\+/g, " ");
      output.value = decodeURIComponent(raw);
      ax6.setHint(hint, ax6.t("url.decoded"), "success");
    } catch {
      try {
        output.value = decodeURI(input.value);
        ax6.setHint(hint, ax6.t("url.decodedUri"), "success");
      } catch {
        ax6.setHint(hint, ax6.t("url.invalid"), "error");
      }
    }
  });

  document.getElementById("btn-swap").addEventListener("click", function () {
    const a = input.value;
    input.value = output.value;
    output.value = a;
  });

  document.getElementById("btn-copy").addEventListener("click", function () {
    ax6.copyText(output.value, hint);
  });
})();
