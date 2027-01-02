/* 诉讼费用在线计算器：依据《诉讼费用交纳办法》（国务院令第481号）第十三条、第十四条 */
(function () {
  "use strict";

  var root = document.getElementById("sf-calc");
  if (!root) return;

  var amountInput = root.querySelector("#sf-amount");
  var halfInput = root.querySelector("#sf-half");
  var errorBox = root.querySelector("#sf-error");
  var acceptanceEl = root.querySelector("#sf-acceptance");
  var acceptanceNote = root.querySelector("#sf-acceptance-note");
  var preservationEl = root.querySelector("#sf-preservation");
  var executionEl = root.querySelector("#sf-execution");
  var detailBody = root.querySelector("#sf-detail");
  var footEl = root.querySelector("#sf-foot");

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function fmt(n) {
    return round2(n).toLocaleString("zh-CN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function yuan(n) {
    return "¥" + fmt(n);
  }

  // 财产案件受理费：分段累进（第十三条第一款第（一）项）
  var ACCEPT_BOUNDS = [10000, 100000, 200000, 500000, 1000000, 2000000, 5000000, 10000000, 20000000, Infinity];
  var ACCEPT_RATES = [0, 0.025, 0.02, 0.015, 0.01, 0.009, 0.008, 0.007, 0.006, 0.005];
  var ACCEPT_ADD = [0, -200, 300, 1300, 3800, 4800, 6800, 11800, 21800, 41800];
  var ACCEPT_QUICK = [
    "每件 50 元",
    "金额 × 2.5% − 200",
    "金额 × 2% + 300",
    "金额 × 1.5% + 1,300",
    "金额 × 1% + 3,800",
    "金额 × 0.9% + 4,800",
    "金额 × 0.8% + 6,800",
    "金额 × 0.7% + 11,800",
    "金额 × 0.6% + 21,800",
    "金额 × 0.5% + 41,800"
  ];
  var ACCEPT_RANGE = [
    "不超过 1 万元", "1 万—10 万元", "10 万—20 万元", "20 万—50 万元", "50 万—100 万元",
    "100 万—200 万元", "200 万—500 万元", "500 万—1,000 万元", "1,000 万—2,000 万元", "2,000 万元以上"
  ];

  // 与文中速算公式逐一对应，避免分段累加的浮点误差
  function calcAcceptance(x) {
    var i = acceptanceBracket(x);
    if (i === 0) return 50;
    return x * ACCEPT_RATES[i] + ACCEPT_ADD[i];
  }

  function acceptanceBracket(x) {
    for (var i = 0; i < ACCEPT_BOUNDS.length; i++) {
      if (x <= ACCEPT_BOUNDS[i]) return i;
    }
    return ACCEPT_BOUNDS.length - 1;
  }

  // 保全申请费：最高不超过 5000 元（第十四条第一款第（二）项）
  function calcPreservation(x) {
    var fee;
    if (x <= 1000) fee = 30;
    else if (x <= 100000) fee = x * 0.01 + 20;
    else fee = x * 0.005 + 520;
    return Math.min(fee, 5000);
  }

  function preservationQuick(x) {
    if (x <= 1000) return "每件 30 元（不涉及财产数额亦为 30 元）";
    if (x <= 100000) return "金额 × 1% + 20";
    if (x <= 896000) return "金额 × 0.5% + 520";
    return "5,000 元（封顶）";
  }

  // 执行申请费：分段累进（第十四条第一款第（一）项）
  var EXEC_BOUNDS = [10000, 500000, 5000000, 10000000, Infinity];
  var EXEC_RATES = [0, 0.015, 0.01, 0.005, 0.001];
  var EXEC_ADD = [0, -100, 2400, 27400, 67400];
  var EXEC_QUICK = [
    "每件 50 元",
    "金额 × 1.5% − 100",
    "金额 × 1% + 2,400",
    "金额 × 0.5% + 27,400",
    "金额 × 0.1% + 67,400"
  ];
  var EXEC_RANGE = [
    "不超过 1 万元", "1 万—50 万元", "50 万—500 万元", "500 万—1,000 万元", "1,000 万元以上"
  ];

  function calcExecution(x) {
    var i = executionBracket(x);
    if (i === 0) return 50;
    return x * EXEC_RATES[i] + EXEC_ADD[i];
  }

  function executionBracket(x) {
    for (var i = 0; i < EXEC_BOUNDS.length; i++) {
      if (x <= EXEC_BOUNDS[i]) return i;
    }
    return EXEC_BOUNDS.length - 1;
  }

  function row(name, formula, result, dim) {
    var tr = document.createElement("tr");
    if (dim) tr.className = "sf-dim";
    var c1 = document.createElement("td"); c1.textContent = name;
    var c2 = document.createElement("td"); c2.textContent = formula;
    var c3 = document.createElement("td"); c3.className = "sf-num"; c3.textContent = result;
    tr.appendChild(c1); tr.appendChild(c2); tr.appendChild(c3);
    return tr;
  }

  function render() {
    var raw = String(amountInput.value || "").trim();
    detailBody.innerHTML = "";
    errorBox.hidden = true;
    errorBox.textContent = "";

    if (raw === "") {
      acceptanceEl.textContent = acceptanceNote.textContent = preservationEl.textContent = executionEl.textContent = "—";
      footEl.textContent = "输入金额后，自动按分段累进标准计算案件受理费、保全申请费与执行申请费。";
      return;
    }

    var x = Number(raw);
    if (!isFinite(x) || x < 0 || x > 1e12) {
      acceptanceEl.textContent = acceptanceNote.textContent = preservationEl.textContent = executionEl.textContent = "—";
      errorBox.hidden = false;
      errorBox.textContent = "请输入 0 至 1,000,000,000,000 之间的有效金额。";
      footEl.textContent = "";
      return;
    }

    var acceptance = round2(calcAcceptance(x));
    var half = !!halfInput.checked;
    var shownAcceptance = half ? round2(acceptance / 2) : acceptance;
    var preservation = round2(calcPreservation(x));
    var execution = round2(calcExecution(x));
    var ai = acceptanceBracket(x);
    var ei = executionBracket(x);

    acceptanceEl.textContent = yuan(shownAcceptance);
    acceptanceNote.textContent = half ? "已减半（原 " + yuan(acceptance) + "）" : ACCEPT_RANGE[ai];
    preservationEl.textContent = yuan(preservation);
    executionEl.textContent = yuan(execution);

    detailBody.appendChild(row(
      "案件受理费（" + ACCEPT_RANGE[ai] + "）",
      ACCEPT_QUICK[ai],
      half ? yuan(acceptance) + " → 减半 " + yuan(shownAcceptance) : yuan(acceptance)
    ));
    var presRange = x <= 1000 ? "不超过 1,000 元" : (x <= 100000 ? "1,000 元—10 万元" : "10 万元以上");
    detailBody.appendChild(row(
      "保全申请费（" + presRange + (x > 896000 ? "，已封顶" : "") + "）",
      preservationQuick(x),
      yuan(preservation)
    ));
    detailBody.appendChild(row(
      "执行申请费（" + EXEC_RANGE[ei] + "）",
      EXEC_QUICK[ei],
      yuan(execution)
    ));

    footEl.textContent = "依据《诉讼费用交纳办法》（国务院令第481号）第十三条、第十四条计算。案件受理费一般由原告预交，适用简易程序审理、以调解方式结案或撤诉的减半交纳；保全申请费由申请人预交，最高不超过 5,000 元；执行申请费不由申请人预交，执行后由被执行人负担。以上为速算结果，仅供参考，具体以法院核定为准。";
  }

  amountInput.addEventListener("input", render);
  halfInput.addEventListener("change", render);

  var quickButtons = root.querySelectorAll("[data-sf-amount]");
  for (var i = 0; i < quickButtons.length; i++) {
    quickButtons[i].addEventListener("click", function () {
      amountInput.value = this.getAttribute("data-sf-amount");
      render();
      amountInput.focus();
    });
  }

  var clearBtn = root.querySelector("#sf-clear");
  if (clearBtn) clearBtn.addEventListener("click", function () {
    amountInput.value = "";
    halfInput.checked = false;
    render();
    amountInput.focus();
  });

  render();
})();
