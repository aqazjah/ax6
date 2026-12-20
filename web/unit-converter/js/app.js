(function () {
  "use strict";

  const CATS = {
    Length: {
      m: 1,
      km: 1000,
      cm: 0.01,
      mm: 0.001,
      µm: 1e-6,
      mile: 1609.344,
      yard: 0.9144,
      foot: 0.3048,
      inch: 0.0254,
      nautical_mile: 1852,
    },
    Weight: {
      kg: 1,
      g: 0.001,
      mg: 1e-6,
      tonne: 1000,
      lb: 0.45359237,
      oz: 0.028349523125,
      stone: 6.35029318,
    },
    Temperature: "temp",
    Volume: {
      L: 1,
      mL: 0.001,
      m3: 1000,
      gallon_US: 3.785411784,
      gallon_UK: 4.54609,
      quart_US: 0.946352946,
      pint_US: 0.473176473,
      cup_US: 0.2365882365,
      fl_oz_US: 0.0295735295625,
      tbsp: 0.01478676478125,
      tsp: 0.00492892159375,
    },
    Area: {
      m2: 1,
      km2: 1e6,
      cm2: 0.0001,
      hectare: 10000,
      acre: 4046.8564224,
      sq_mile: 2589988.110336,
      sq_foot: 0.09290304,
      sq_inch: 0.00064516,
    },
    Speed: {
      "m/s": 1,
      "km/h": 1000 / 3600,
      mph: 1609.344 / 3600,
      knot: 1852 / 3600,
      "ft/s": 0.3048,
    },
    Time: {
      second: 1,
      minute: 60,
      hour: 3600,
      day: 86400,
      week: 604800,
      millisecond: 0.001,
      year: 31557600,
    },
    Data: {
      byte: 1,
      bit: 0.125,
      KB: 1000,
      KiB: 1024,
      MB: 1e6,
      MiB: 1048576,
      GB: 1e9,
      GiB: 1073741824,
      TB: 1e12,
      TiB: 1099511627776,
    },
  };

  const category = document.getElementById("category");
  const fromValue = document.getElementById("from-value");
  const toValue = document.getElementById("to-value");
  const fromUnit = document.getElementById("from-unit");
  const toUnit = document.getElementById("to-unit");
  const hint = document.getElementById("hint");

  Object.keys(CATS).forEach(function (name) {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = ax6.t("unit." + name);
    category.appendChild(opt);
  });

  function unitNames() {
    const cat = CATS[category.value];
    return cat === "temp"
      ? ["C", "F", "K"]
      : Object.keys(cat);
  }

  function fillUnits() {
    const names = unitNames();
    const prevFrom = fromUnit.value;
    const prevTo = toUnit.value;
    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";
    names.forEach(function (name, i) {
      const a = document.createElement("option");
      a.value = name;
      a.textContent = name.replace(/_/g, " ");
      const b = a.cloneNode(true);
      fromUnit.appendChild(a);
      toUnit.appendChild(b);
      if (i === 1) b.selected = true;
    });
    if (names.indexOf(prevFrom) !== -1) fromUnit.value = prevFrom;
    if (names.indexOf(prevTo) !== -1) toUnit.value = prevTo;
    if (fromUnit.value === toUnit.value && names[1]) toUnit.value = names[1];
    convert();
  }

  function convertTemp(value, from, to) {
    let c;
    if (from === "C") c = value;
    else if (from === "F") c = (value - 32) * (5 / 9);
    else c = value - 273.15;
    if (to === "C") return c;
    if (to === "F") return c * (9 / 5) + 32;
    return c + 273.15;
  }

  function formatNum(n) {
    if (!isFinite(n)) return "-";
    const abs = Math.abs(n);
    if (abs !== 0 && (abs < 1e-6 || abs >= 1e9)) return n.toExponential(6);
    return parseFloat(n.toPrecision(10)).toString();
  }

  function convert() {
    const raw = parseFloat(fromValue.value);
    if (fromValue.value === "" || isNaN(raw)) {
      toValue.value = "";
      return;
    }
    const cat = CATS[category.value];
    let result;
    if (cat === "temp") {
      result = convertTemp(raw, fromUnit.value, toUnit.value);
    } else {
      result = (raw * cat[fromUnit.value]) / cat[toUnit.value];
    }
    toValue.value = formatNum(result);
  }

  category.addEventListener("change", fillUnits);
  fromValue.addEventListener("input", convert);
  fromUnit.addEventListener("change", convert);
  toUnit.addEventListener("change", convert);

  document.getElementById("btn-swap").addEventListener("click", function () {
    const a = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = a;
    const n = parseFloat(toValue.value);
    if (!isNaN(n)) fromValue.value = n;
    convert();
  });

  document.getElementById("btn-copy").addEventListener("click", function () {
    ax6.copyText(toValue.value, hint);
  });

  document.addEventListener("ax6:prefs", function () {
    const val = category.value;
    Array.prototype.forEach.call(category.options, function (opt) {
      opt.textContent = ax6.t("unit." + opt.value);
    });
    category.value = val;
  });
  fillUnits();
})();
