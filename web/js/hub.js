(function () {
  "use strict";

  function t(key, vars) {
    return window.ax6 && ax6.t ? ax6.t(key, vars) : key;
  }

  var search = document.getElementById("tool-search");
  var grid = document.getElementById("tool-grid");
  var empty = document.getElementById("empty");
  var favHeading = document.getElementById("fav-heading");
  var allHeading = document.getElementById("all-heading");
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".tool-card"));
  var cat = "all";

  cards.forEach(function (card, i) {
    card.setAttribute("data-ord", String(i));
  });

  var dialog = document.getElementById("info-dialog");
  var dialogTitle = document.getElementById("info-title");
  var dialogBody = document.getElementById("info-body");
  var dialogClose = document.getElementById("info-close");
  var lastFocus = null;

  function prefs() {
    return window.ax6 && ax6.prefs ? ax6.prefs.get() : { favs: [] };
  }

  function isFav(id) {
    return window.ax6 && ax6.prefs ? ax6.prefs.isFav(id) : false;
  }

  function refreshFavButtons() {
    cards.forEach(function (card) {
      var id = card.getAttribute("data-id");
      var on = isFav(id);
      var name = t("tool." + id + ".name");
      card.classList.toggle("is-fav", on);
      var btn = card.querySelector(".fav-btn");
      if (btn) {
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.setAttribute("aria-label", on ? t("fav.remove") : t("fav.add"));
        btn.title = on ? t("fav.remove") : t("fav.add");
      }
      var info = card.querySelector(".info-btn");
      if (info) {
        info.setAttribute("aria-label", t("info.about", { name: name }));
      }
    });
  }

  function sortCards() {
    var favs = prefs().favs;
    var order = {};
    favs.forEach(function (id, i) {
      order[id] = i;
    });
    var favCards = [];
    var rest = [];
    cards.forEach(function (card) {
      if (isFav(card.getAttribute("data-id"))) favCards.push(card);
      else rest.push(card);
    });
    favCards.sort(function (a, b) {
      return (order[a.getAttribute("data-id")] || 0) - (order[b.getAttribute("data-id")] || 0);
    });
    rest.sort(function (a, b) {
      return Number(a.getAttribute("data-ord")) - Number(b.getAttribute("data-ord"));
    });
    grid.appendChild(favHeading);
    favCards.forEach(function (c) {
      grid.appendChild(c);
    });
    grid.appendChild(allHeading);
    rest.forEach(function (c) {
      grid.appendChild(c);
    });
  }

  function applyFilter() {
    var q = (search.value || "").trim().toLowerCase();
    var shown = 0;
    var shownFav = 0;
    var shownRest = 0;
    cards.forEach(function (card) {
      var id = card.getAttribute("data-id");
      var fav = isFav(id);
      var matchCat =
        cat === "all" ||
        (cat === "fav" && fav) ||
        (cat !== "fav" && card.getAttribute("data-cat") === cat);
      var keys =
        (card.getAttribute("data-keys") || "") +
        " " +
        card.textContent +
        " " +
        t("tool." + id + ".name") +
        " " +
        t("tool." + id + ".desc");
      var matchQ = !q || keys.toLowerCase().indexOf(q) !== -1;
      var on = matchCat && matchQ;
      card.hidden = !on;
      if (on) {
        shown++;
        if (fav) shownFav++;
        else shownRest++;
      }
    });
    var showFavHead = shownFav > 0 && cat !== "fav";
    var showAllHead = shownFav > 0 && shownRest > 0 && cat !== "fav";
    favHeading.classList.toggle("hidden", !showFavHead);
    allHeading.classList.toggle("hidden", !showAllHead);
    empty.classList.toggle("hidden", shown > 0);
  }

  function layout() {
    refreshFavButtons();
    sortCards();
    applyFilter();
  }

  function openInfo(id) {
    var title = t("tool." + id + ".name");
    var body = t("tool." + id + ".body");
    dialogTitle.textContent = title;
    dialogBody.innerHTML = body && body !== "tool." + id + ".body" ? body : "<p>" + t("info.missing") + "</p>";
    lastFocus = document.activeElement;
    dialog.classList.remove("hidden");
    dialog.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    dialogClose.focus();
  }

  function closeInfo() {
    if (dialog.classList.contains("hidden")) return;
    dialog.classList.add("hidden");
    dialog.setAttribute("aria-hidden", "true");
    if (!document.getElementById("ax6-settings") || document.getElementById("ax6-settings").classList.contains("hidden")) {
      document.body.classList.remove("modal-open");
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  search.addEventListener("input", applyFilter);
  document.getElementById("filters").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-cat]");
    if (!btn) return;
    cat = btn.getAttribute("data-cat");
    Array.prototype.forEach.call(document.querySelectorAll(".filter-btn"), function (b) {
      b.setAttribute("aria-pressed", b === btn ? "true" : "false");
    });
    applyFilter();
  });

  grid.addEventListener("click", function (e) {
    var fav = e.target.closest(".fav-btn");
    if (fav) {
      e.preventDefault();
      e.stopPropagation();
      if (window.ax6 && ax6.prefs) ax6.prefs.toggleFav(fav.getAttribute("data-id"));
      layout();
      return;
    }
    var btn = e.target.closest(".info-btn");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    openInfo(btn.getAttribute("data-id"));
  });

  dialogClose.addEventListener("click", closeInfo);
  dialog.querySelector(".info-backdrop").addEventListener("click", closeInfo);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeInfo();
  });

  document.addEventListener("ax6:prefs", layout);
  layout();
})();
