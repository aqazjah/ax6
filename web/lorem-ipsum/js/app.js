(function () {
  "use strict";

  const WORDS = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum".split(" ");
  const OPEN = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

  const kind = document.getElementById("kind");
  const count = document.getElementById("count");
  const countVal = document.getElementById("count-val");
  const start = document.getElementById("start");
  const html = document.getElementById("html");
  const output = document.getElementById("output");
  const hint = document.getElementById("hint");

  function pick(n) {
    const out = [];
    for (let i = 0; i < n; i++) out.push(WORDS[Math.floor(Math.random() * WORDS.length)]);
    return out;
  }

  function sentence(n) {
    const w = pick(n || 6 + Math.floor(Math.random() * 10));
    w[0] = w[0].charAt(0).toUpperCase() + w[0].slice(1);
    return w.join(" ") + ".";
  }

  function paragraph() {
    const n = 3 + Math.floor(Math.random() * 3);
    const parts = [];
    for (let i = 0; i < n; i++) parts.push(sentence());
    return parts.join(" ");
  }

  function generate() {
    const n = parseInt(count.value, 10);
    const mode = kind.value;
    let items = [];
    if (mode === "words") {
      const w = start.checked ? OPEN.replace(/[.,]/g, "").split(/\s+/).slice(0, n) : pick(n);
      while (w.length < n) w.push(WORDS[w.length % WORDS.length]);
      output.value = w.slice(0, n).join(" ");
      ax6.setHint(hint, "");
      return;
    }
    if (mode === "sentences") {
      for (let i = 0; i < n; i++) items.push(i === 0 && start.checked ? OPEN : sentence());
      output.value = items.join(" ");
      ax6.setHint(hint, "");
      return;
    }
    for (let i = 0; i < n; i++) {
      let p = i === 0 && start.checked ? OPEN + " " + paragraph() : paragraph();
      if (html.checked) p = "<p>" + p + "</p>";
      items.push(p);
    }
    output.value = items.join(html.checked ? "\n" : "\n\n");
    ax6.setHint(hint, "");
  }

  count.addEventListener("input", function () {
    countVal.textContent = count.value;
  });
  document.getElementById("btn-gen").addEventListener("click", generate);
  [kind, start, html].forEach(function (el) {
    el.addEventListener("change", generate);
  });
  document.getElementById("btn-copy").addEventListener("click", function () {
    ax6.copyText(output.value, hint);
  });
  generate();
})();
