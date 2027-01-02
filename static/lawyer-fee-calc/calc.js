/* 律师费在线计算器：与文中三套分段累进速算公式一一对应 */
(function () {
  "use strict";

  var root = document.getElementById("lf-calc");
  if (!root) return;

  var amountInput = root.querySelector("#lf-amount");
  var errorBox = root.querySelector("#lf-error");
  var detailBody = root.querySelector("#lf-detail");
  var footEl = root.querySelector("#lf-foot");

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }
  function fmt(n) {
    return round2(n).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function yuan(n) {
    return "¥" + fmt(n);
  }

  var SCHEMES = [
    {
      id: "jiangxi",
      name: "江西最低标准",
      flat: 1000,
      bounds: [50000, 100000, 1000000, 5000000, 10000000, 50000000, Infinity],
      rates: [0, 0.015, 0.012, 0.01, 0.005, 0.002, 0.001],
      add: [0, 250, 550, 2550, 27550, 57550, 107550],
      quick: [
        "每件 1,000 元",
        "金额 × 1.5% + 250",
        "金额 × 1.2% + 550",
        "金额 × 1% + 2,550",
        "金额 × 0.5% + 27,550",
        "金额 × 0.2% + 57,550",
        "金额 × 0.1% + 107,550"
      ],
      ranges: [
        "5 万元及以下", "5 万—10 万元", "10 万—100 万元", "100 万—500 万元",
        "500 万—1,000 万元", "1,000 万—5,000 万元", "5,000 万元以上"
      ],
      note: "《江西省律师服务收费指导价标准（暂行）》最低标准"
    },
    {
      id: "standard1",
      name: "律师费标准之一",
      flat: 6000,
      bounds: [50000, 100000, 1000000, 5000000, 10000000, 50000000, Infinity],
      rates: [0, 0.05, 0.04, 0.03, 0.02, 0.015, 0.01],
      add: [0, 3500, 4500, 14500, 64500, 114500, 364500],
      quick: [
        "每件 6,000 元",
        "金额 × 5% + 3,500",
        "金额 × 4% + 4,500",
        "金额 × 3% + 14,500",
        "金额 × 2% + 64,500",
        "金额 × 1.5% + 114,500",
        "金额 × 1% + 364,500"
      ],
      ranges: [
        "5 万元及以下", "5 万—10 万元", "10 万—100 万元", "100 万—500 万元",
        "500 万—1,000 万元", "1,000 万—5,000 万元", "5,000 万元以上"
      ],
      note: "5,000 元起，按各档最低比例计算"
    },
    {
      id: "standard2",
      name: "律师费标准之二",
      flat: 5000,
      bounds: [62500, 100000, 500000, 1000000, 5000000, 10000000, 50000000, 100000000, Infinity],
      rates: [0, 0.08, 0.07, 0.06, 0.05, 0.04, 0.03, 0.02, 0.01],
      add: [0, 0, 1000, 6000, 16000, 66000, 166000, 666000, 1666000],
      quick: [
        "每件 5,000 元（起收费）",
        "金额 × 8%",
        "金额 × 7% + 1,000",
        "金额 × 6% + 6,000",
        "金额 × 5% + 16,000",
        "金额 × 4% + 66,000",
        "金额 × 3% + 166,000",
        "金额 × 2% + 666,000",
        "金额 × 1% + 1,666,000"
      ],
      ranges: [
        "62,500 元及以下", "62,500 元—10 万元", "10 万—50 万元", "50 万—100 万元",
        "100 万—500 万元", "500 万—1,000 万元", "1,000 万—5,000 万元",
        "5,000 万—1 亿元", "1 亿元以上"
      ],
      note: "按各档区间下限比例计算（8%—10% 等取下限）"
    }
  ];

  function bracketOf(scheme, x) {
    for (var i = 0; i < scheme.bounds.length; i++) {
      if (x <= scheme.bounds[i]) return i;
    }
    return scheme.bounds.length - 1;
  }

  function calc(scheme, x) {
    var i = bracketOf(scheme, x);
    return i === 0 ? scheme.flat : x * scheme.rates[i] + scheme.add[i];
  }

  function row(name, formula, result) {
    var tr = document.createElement("tr");
    var c1 = document.createElement("td"); c1.textContent = name;
    var c2 = document.createElement("td"); c2.textContent = formula;
    var c3 = document.createElement("td"); c3.className = "lf-num"; c3.textContent = result;
    tr.appendChild(c1); tr.appendChild(c2); tr.appendChild(c3);
    return tr;
  }

  function render() {
    var raw = String(amountInput.value || "").trim();
    detailBody.innerHTML = "";
    errorBox.hidden = true;
    errorBox.textContent = "";

    for (var k = 0; k < SCHEMES.length; k++) {
      var card = root.querySelector("#lf-" + SCHEMES[k].id);
      var note = root.querySelector("#lf-" + SCHEMES[k].id + "-note");
      card.textContent = "—";
      note.textContent = SCHEMES[k].note;
    }

    if (raw === "") {
      footEl.textContent = "输入案件标的额后，自动按文中三套收费标准计算律师费。";
      return;
    }

    var x = Number(raw);
    if (!isFinite(x) || x < 0 || x > 1e12) {
      errorBox.hidden = false;
      errorBox.textContent = "请输入 0 至 1,000,000,000,000 之间的有效金额。";
      footEl.textContent = "";
      return;
    }

    for (var i = 0; i < SCHEMES.length; i++) {
      var s = SCHEMES[i];
      var idx = bracketOf(s, x);
      var fee = round2(calc(s, x));
      root.querySelector("#lf-" + s.id).textContent = yuan(fee);
      root.querySelector("#lf-" + s.id + "-note").textContent = s.ranges[idx];
      detailBody.appendChild(row(s.name + "（" + s.ranges[idx] + "）", s.quick[idx], yuan(fee)));
    }

    footEl.textContent = "上述结果与文中 Excel 公式、速算公式一致，按分段累进方式计算。江西最低标准为依据《江西省律师服务收费指导价标准（暂行）》的最低收费；标准之一、标准之二按文中各档下限比例计算（标准之二 10 万元以下不足 5,000 元的按 5,000 元起收）。实际收费受地区、律所、案件复杂程度等因素影响，以委托合同及当地收费规定为准，本结果仅供参考。";
  }

  amountInput.addEventListener("input", render);

  var quickButtons = root.querySelectorAll("[data-lf-amount]");
  for (var q = 0; q < quickButtons.length; q++) {
    quickButtons[q].addEventListener("click", function () {
      amountInput.value = this.getAttribute("data-lf-amount");
      render();
      amountInput.focus();
    });
  }

  var clearBtn = root.querySelector("#lf-clear");
  if (clearBtn) clearBtn.addEventListener("click", function () {
    amountInput.value = "";
    render();
    amountInput.focus();
  });

  render();
})();
