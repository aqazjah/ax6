(function () {
  "use strict";

  const text = document.getElementById("text");
  const hint = document.getElementById("hint");
  const actions = document.getElementById("actions");

  function words(s) {
    return s
      .replace(/[_\-]+/g, " ")
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  }

  const FNS = {
    UPPER: function (s) { return s.toUpperCase(); },
    lower: function (s) { return s.toLowerCase(); },
    Title: function (s) {
      return s.toLowerCase().replace(/(^|[^\p{L}\p{N}])(\p{L})/gu, function (_, a, b) {
        return a + b.toUpperCase();
      });
    },
    Sentence: function (s) {
      return s.toLowerCase().replace(/(^\s*\p{L})|([.!?]\s+\p{L})/gu, function (m) {
        return m.toUpperCase();
      });
    },
    camelCase: function (s) {
      const w = words(s);
      return w
        .map(function (p, i) {
          const low = p.toLowerCase();
          return i === 0 ? low : low.charAt(0).toUpperCase() + low.slice(1);
        })
        .join("");
    },
    PascalCase: function (s) {
      return words(s)
        .map(function (p) {
          const low = p.toLowerCase();
          return low.charAt(0).toUpperCase() + low.slice(1);
        })
        .join("");
    },
    snake_case: function (s) { return words(s).map(function (p) { return p.toLowerCase(); }).join("_"); },
    "kebab-case": function (s) { return words(s).map(function (p) { return p.toLowerCase(); }).join("-"); },
    CONSTANT: function (s) { return words(s).map(function (p) { return p.toUpperCase(); }).join("_"); },
    Inverse: function (s) {
      return Array.from(s)
        .map(function (ch) {
          const up = ch.toUpperCase();
          return ch === up ? ch.toLowerCase() : up;
        })
        .join("");
    },
  };

  Object.keys(FNS).forEach(function (name) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-ghost btn-sm";
    btn.textContent = name;
    btn.addEventListener("click", function () {
      text.value = FNS[name](text.value);
      ax6.setHint(hint, ax6.t("case.converted", { name: name }), "success");
    });
    actions.appendChild(btn);
  });

  document.getElementById("btn-copy").addEventListener("click", function () {
    ax6.copyText(text.value, hint);
  });
})();
