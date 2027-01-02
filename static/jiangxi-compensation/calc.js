/* 江西省道路交通事故损害赔偿计算核心（2026—2027年度，2025年统计数据）
 * 纯函数，可同时在浏览器与 Node 中运行。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.JXCalc = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var P = {
    disposal: 49580,      // 城镇居民人均可支配收入
    consumption: 30249,   // 城镇居民人均消费支出
    nonPrivate: 99446,    // 城镇非私营单位就业人员年平均工资
    onPost: 101263,       // 在岗职工年平均工资
    privateAvg: 57223,    // 城镇私营单位就业人员年平均工资
    privateFarm: 43529,   // 私营：农林牧渔业
    privateService: 47889,// 私营：居民服务、修理和其他服务业
    funeral: 50631.5,     // 丧葬费
    hospitalNursing: 130,
    afterNursing: 120,
    hospitalFood: 60,
    nutrition: 30,
    transport: 30,
    lodgingCity: 220,
    lodgingCapital: 320,
    stopLoss: 150,
    mental: { 1: 50000, 2: 40000, 3: 30000, 4: 25000, 5: 20000, 6: 17000, 7: 14000, 8: 11000, 9: 8000, 10: 5000 },
    limits: { med: 18000, dis: 180000, prop: 2000, nMed: 1800, nDis: 18000, nProp: 100 },
    nonMedRate: 0.10
  };

  var RATIO = {
    vehicle: { full: 1, main: 0.7, equal: 0.5, minor: 0.3, none: 0 },
    ped: { full: 1, main: 0.8, equal: 0.6, minor: 0.4, none: 0.1 }
  };

  function num(v, d) {
    var n = typeof v === 'number' ? v : parseFloat(v);
    return isFinite(n) ? n : (d || 0);
  }
  function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  function defaultRatio(accidentType, liability) {
    var table = accidentType === 'vehicle' ? RATIO.vehicle : RATIO.ped;
    return table[liability] !== undefined ? table[liability] : 1;
  }

  function compensationYears(age) {
    age = num(age, 0);
    if (age <= 60) return 20;
    if (age < 75) return 80 - age;
    return 5;
  }

  function disabilityIndex(level, extra) {
    level = num(level, 0);
    if (level < 1 || level > 10) return 0;
    return clamp((11 - level) / 10 + num(extra, 0), 0, 1);
  }

  function dailyIncome(input) {
    var type = input.incomeType || 'fixed';
    if (type === 'farm') return P.privateFarm / 365;
    if (type === 'other') return P.privateService / 365;
    if (type === 'custom') return num(input.customDaily, 0);
    return num(input.monthlyIncome, 0) / 30;
  }

  function compute(raw) {
    var input = raw || {};
    var accidentType = input.accidentType || 'ped';
    var liability = input.liability || 'full';
    var ratio = input.ratio === '' || input.ratio === undefined || input.ratio === null
      ? defaultRatio(accidentType, liability)
      : clamp(num(input.ratio, defaultRatio(accidentType, liability)), 0, 1);

    var age = num(input.age, 30);
    var injury = input.injury || 'none';
    var level = num(input.disabilityLevel, 0);
    var idx = injury === 'disability' ? disabilityIndex(level, input.extraIndex) : 0;
    var years = compensationYears(age);

    var medical = Math.max(0, num(input.medical, 0));
    var futureMedical = Math.max(0, num(input.futureMedical, 0));
    var hospitalDays = Math.max(0, num(input.hospitalDays, 0));
    var outpatientVisits = Math.max(0, num(input.outpatientVisits, 0));
    var restDays = Math.max(0, num(input.restDays, 0));

    var hospitalFood = hospitalDays * P.hospitalFood;

    var nutritionDays = 0;
    var nutritionFee = 0;
    if (input.nutrition) {
      nutritionDays = hospitalDays + Math.max(0, num(input.nutritionDays, 0));
      nutritionFee = nutritionDays * P.nutrition;
    }

    var lostWorkDays = (input.lostWorkDays === '' || input.lostWorkDays === undefined || input.lostWorkDays === null)
      ? hospitalDays + restDays
      : Math.max(0, num(input.lostWorkDays, 0));
    var daily = dailyIncome(input);
    var lostWork = lostWorkDays * daily;

    var nursingDaysAfter = 0;
    var nursingAfterFee = 0;
    if (input.nursingAfter) {
      nursingDaysAfter = Math.max(0, num(input.nursingDays, 0));
      nursingAfterFee = nursingDaysAfter * P.afterNursing;
    }
    var dependency = input.nursingDependency || 'none';
    var depCoef = dependency === 'full' ? 1 : dependency === 'most' ? 0.8 : dependency === 'partial' ? 0.5 : 0;
    var depYears = Math.max(0, num(input.dependencyYears, 0));
    var longTermNursing = depCoef > 0 && depYears > 0 ? P.afterNursing * 365 * depYears * depCoef : 0;
    var nursing = hospitalDays * P.hospitalNursing + nursingAfterFee + longTermNursing;

    var transport = P.transport * (hospitalDays + outpatientVisits) + Math.max(0, num(input.extraTransport, 0));
    var lodging = Math.max(0, num(input.lodging, 0));

    var disabilityComp = injury === 'disability' ? P.disposal * years * idx : 0;
    var deathComp = injury === 'death' ? P.disposal * years : 0;
    var funeral = injury === 'death' ? P.funeral : 0;

    // 被扶养人生活费
    var deps = Array.isArray(input.dependents) ? input.dependents : [];
    var depSum = 0, maxDepYears = 0, depFactor = 0;
    for (var i = 0; i < deps.length; i++) {
      var d = deps[i] || {};
      var dy = Math.max(0, num(d.years, 0));
      var dn = Math.max(1, Math.floor(num(d.persons, 1)));
      if (dy > 0) {
        depSum += P.consumption * dy / dn;
        if (dy > maxDepYears) maxDepYears = dy;
        depFactor += 1 / dn;
      }
    }
    var depMultiplier = injury === 'disability' ? idx : (injury === 'death' ? 1 : 0);
    var dependentLiving = 0;
    if (depMultiplier > 0 && depSum > 0) {
      dependentLiving = Math.min(depSum * depMultiplier, P.consumption * maxDepYears * depMultiplier);
    }

    // 精神损害抚慰金
    var autoMental = 0;
    if (injury === 'death') autoMental = 50000;
    else if (injury === 'disability' && level >= 1 && level <= 10) autoMental = P.mental[level];
    // 伤者负主要以上责任（机动车方次责/无责）一般不支持
    if (liability === 'minor' || liability === 'none') autoMental = 0;
    var mental = (input.mental === '' || input.mental === undefined || input.mental === null) ? autoMental : Math.max(0, num(input.mental, 0));

    var appraisalFee = Math.max(0, num(input.appraisalFee, 0));
    var propertyLoss = Math.max(0, num(input.propertyLoss, 0));
    var stopLossDays = Math.max(0, num(input.stopLossDays, 0));
    var stopLoss = stopLossDays * P.stopLoss;

    var medicalCategory = medical + futureMedical + hospitalFood + nutritionFee;
    var disabilityCategory = lostWork + nursing + transport + lodging + disabilityComp + dependentLiving + mental + deathComp + funeral;
    // 停运损失属于间接损失，交强险与商业三者险通常不予赔付，由侵权人按责任比例承担
    var propertyCategory = propertyLoss;
    var total = medicalCategory + disabilityCategory + propertyCategory + stopLoss + appraisalFee;

    // 交强险（有责/无责限额；不分责任比例）
    var noFault = liability === 'none';
    var limitMed = noFault ? P.limits.nMed : P.limits.med;
    var limitDis = noFault ? P.limits.nDis : P.limits.dis;
    var limitProp = noFault ? P.limits.nProp : P.limits.prop;

    var cMed = Math.min(medicalCategory, limitMed);
    var cDis = Math.min(disabilityCategory, limitDis);
    var cProp = Math.min(propertyCategory, limitProp);
    var cDue = cMed + cDis + cProp;
    var hasCompulsory = input.hasCompulsory !== false;
    var cPaid = hasCompulsory ? cDue : 0;

    var exMed = Math.max(0, medicalCategory - cMed);
    var exDis = Math.max(0, disabilityCategory - cDis);
    var exProp = Math.max(0, propertyCategory - cProp);

    var hasCommercial = input.hasCommercial !== false;
    var commercialLimit = Math.max(0, num(input.commercialLimit, 1000000));
    var deductNonMed = input.deductNonMed !== false;
    var nonMedDeduct = (hasCommercial && deductNonMed)
      ? Math.max(0, medical - limitMed) * ratio * P.nonMedRate
      : 0;

    var commMedDue = hasCommercial ? Math.max(0, exMed * ratio - nonMedDeduct) : 0;
    var commDisDue = hasCommercial ? exDis * ratio : 0;
    var commPropDue = hasCommercial ? exProp * ratio : 0;
    var commercialDue = commMedDue + commDisDue + commPropDue;
    var commercialPaid = hasCommercial ? Math.min(commercialLimit, commercialDue) : 0;
    var commercialShortfall = Math.max(0, commercialDue - commercialPaid);

    var uninsuredCommercial = hasCommercial ? 0 : (exMed + exDis + exProp) * ratio;
    var uninsuredCompulsory = hasCompulsory ? 0 : cDue;
    var appraisalBorne = appraisalFee * ratio;
    var stopLossBorne = stopLoss * ratio;

    var tortfeasor = nonMedDeduct + commercialShortfall + uninsuredCommercial + uninsuredCompulsory + appraisalBorne + stopLossBorne;
    var received = cPaid + commercialPaid + tortfeasor;
    var selfBorne = Math.max(0, total - received);

    var items = [
      { key: 'medical', name: '医疗费', amount: medical, note: '据实计算（以票据、费用清单为准）' },
      { key: 'futureMedical', name: '后续治疗费、康复费、整容费', amount: futureMedical, note: '医嘱或鉴定意见确定必然发生的费用' },
      { key: 'hospitalFood', name: '住院伙食补助费', amount: hospitalFood, note: hospitalDays + '天 × 60元/天' },
      { key: 'nutrition', name: '营养费', amount: nutritionFee, note: input.nutrition ? (nutritionDays + '天 × 30元/天') : '未主张（无医嘱加强营养）' },
      { key: 'lostWork', name: '误工费', amount: lostWork, note: lostWorkDays + '天 × ' + round2(daily) + '元/天' },
      { key: 'nursing', name: '护理费', amount: nursing, note: hospitalDays + '天×130元 + 出院护理' + nursingDaysAfter + '天×120元' + (longTermNursing > 0 ? ' + 长期护理' : '') },
      { key: 'transport', name: '交通费', amount: transport, note: '30元 ×（住院' + hospitalDays + '天 + 门诊' + outpatientVisits + '次）+ 异地交通' },
      { key: 'lodging', name: '住宿费', amount: lodging, note: '据实计算，地级市≤220元/天、省会≤320元/天' },
      { key: 'disabilityComp', name: '残疾赔偿金', amount: disabilityComp, note: injury === 'disability' ? ('49580 × ' + years + '年 × ' + round2(idx * 100) + '%') : '未构成伤残' },
      { key: 'dependentLiving', name: '被扶养人生活费', amount: dependentLiving, note: dependentLiving > 0 ? ('30249 × 年限 ÷ 扶养人数 × ' + round2(depMultiplier * 100) + '%') : '无' },
      { key: 'mental', name: '精神损害抚慰金', amount: mental, note: '按伤残等级量化，受害人过错可酌减' },
      { key: 'deathComp', name: '死亡赔偿金', amount: deathComp, note: injury === 'death' ? ('49580 × ' + years + '年') : '未死亡' },
      { key: 'funeral', name: '丧葬费', amount: funeral, note: injury === 'death' ? '101263 ÷ 12 × 6 = 50631.5' : '未死亡' },
      { key: 'appraisalFee', name: '鉴定费', amount: appraisalFee, note: '据实计算，通常由侵权人按责任比例负担' },
      { key: 'propertyLoss', name: '财产损失（车辆维修等）', amount: propertyLoss, note: '据实或按定损/鉴定' },
      { key: 'stopLoss', name: '经营性车辆停运损失', amount: stopLoss, note: stopLossDays ? (stopLossDays + '天 × 150元/天') : '无' }
    ];

    return {
      params: P,
      ratio: ratio,
      years: years,
      disabilityIndex: idx,
      dailyIncome: daily,
      lostWorkDays: lostWorkDays,
      nutritionDays: nutritionDays,
      items: items,
      medicalCategory: medicalCategory,
      disabilityCategory: disabilityCategory,
      propertyCategory: propertyCategory,
      appraisalFee: appraisalFee,
      total: total,
      limitsApplied: { med: limitMed, dis: limitDis, prop: limitProp },
      insurance: {
        compulsoryMedical: cMed,
        compulsoryDisability: cDis,
        compulsoryProperty: cProp,
        compulsoryDue: cDue,
        compulsoryPaid: cPaid,
        excessMedical: exMed,
        excessDisability: exDis,
        excessProperty: exProp,
        nonMedDeduct: nonMedDeduct,
        commercialMedical: commMedDue,
        commercialDisability: commDisDue,
        commercialProperty: commPropDue,
        commercialDue: commercialDue,
        commercialPaid: commercialPaid,
        commercialShortfall: commercialShortfall,
        uninsuredCommercial: uninsuredCommercial,
        uninsuredCompulsory: uninsuredCompulsory,
        appraisalBorne: appraisalBorne,
        stopLossBorne: stopLossBorne,
        tortfeasor: tortfeasor,
        received: received,
        selfBorne: selfBorne
      }
    };
  }

  return { compute: compute, defaultRatio: defaultRatio, compensationYears: compensationYears, disabilityIndex: disabilityIndex, P: P };
});

(function(){
  "use strict";
  var $ = function(id){ return document.getElementById(id); };
  var fmt = function(n){
    n = Number(n) || 0;
    return "¥" + n.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  var fmtPct = function(n){ return (n * 100).toFixed(1) + "%"; };
  var esc = function(s){ return String(s).replace(/[&<>]/g, function(c){ return c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;"; }); };

  var defaults = {
    accType: "ped", liability: "main", ratio: "80", age: "35", injury: "disability", level: "10", extra: "0",
    medical: "86000", futureMedical: "0", hospitalDays: "45", outpatientVisits: "3", restDays: "90",
    nutrition: true, nutritionDays: "30", nursingAfter: true, nursingDays: "30",
    incomeType: "fixed", monthlyIncome: "8000", customDaily: "0", lostWorkDays: "135",
    dependency: "none", depYears: "0", mental: "", appraisalFee: "2000", propertyLoss: "0", stopLossDays: "0",
    extraTransport: "0", lodging: "0", dep1Years: "8", dep1Persons: "2", dep2Years: "0", dep2Persons: "1",
    dep3Years: "0", dep3Persons: "1", commercialLimit: "1000000", hasCommercial: true, hasCompulsory: true, deductNonMed: true
  };

  var ratioTouched = false, lwTouched = false;

  var accType = $("accType"), liability = $("liability"), ratio = $("ratio");
  var injury = $("injury"), level = $("level"), extra = $("extra");
  var medical = $("medical"), futureMedical = $("futureMedical"), hospitalDays = $("hospitalDays");
  var outpatientVisits = $("outpatientVisits"), restDays = $("restDays"), nutrition = $("nutrition");
  var nutritionDays = $("nutritionDays"), nursingAfter = $("nursingAfter"), nursingDays = $("nursingDays");
  var incomeType = $("incomeType"), monthlyIncome = $("monthlyIncome"), customDaily = $("customDaily");
  var lostWorkDays = $("lostWorkDays"), dependency = $("dependency"), depYears = $("depYears");
  var mental = $("mental"), appraisalFee = $("appraisalFee"), propertyLoss = $("propertyLoss");
  var stopLossDays = $("stopLossDays"), extraTransport = $("extraTransport"), lodging = $("lodging");
  var dep1Years = $("dep1Years"), dep1Persons = $("dep1Persons"), dep2Years = $("dep2Years"), dep2Persons = $("dep2Persons");
  var dep3Years = $("dep3Years"), dep3Persons = $("dep3Persons");
  var commercialLimit = $("commercialLimit"), hasCommercial = $("hasCommercial"), hasCompulsory = $("hasCompulsory"), deductNonMed = $("deductNonMed");

  var form = $("calcForm");

  function nval(el){ var v = parseFloat(el.value); return isFinite(v) ? v : 0; }
  function syncRatio(){
    if (!ratioTouched) {
      var r = JXCalc.defaultRatio(accType.value, liability.value);
      ratio.value = Math.round(r * 1000) / 10;
    }
  }
  function syncLostWork(){
    if (!lwTouched) {
      lostWorkDays.value = nval(hospitalDays) + nval(restDays);
    }
  }
  function updateDisabled(){
    var dis = injury.value !== "disability";
    level.disabled = dis;
    extra.disabled = dis;
    nutritionDays.disabled = !nutrition.checked;
    nursingDays.disabled = !nursingAfter.checked;
    depYears.disabled = dependency.value === "none";
    customDaily.disabled = incomeType.value !== "custom";
    monthlyIncome.disabled = incomeType.value !== "fixed";
  }

  function readInput(){
    return {
      accidentType: accType.value,
      liability: liability.value,
      ratio: (ratio.value === "" ? "" : nval(ratio) / 100),
      age: nval($("age")),
      injury: injury.value,
      disabilityLevel: nval(level),
      extraIndex: nval(extra) / 100,
      medical: nval(medical),
      futureMedical: nval(futureMedical),
      hospitalDays: nval(hospitalDays),
      outpatientVisits: nval(outpatientVisits),
      restDays: nval(restDays),
      nutrition: nutrition.checked,
      nutritionDays: nval(nutritionDays),
      nursingAfter: nursingAfter.checked,
      nursingDays: nval(nursingDays),
      nursingDependency: dependency.value,
      dependencyYears: nval(depYears),
      incomeType: incomeType.value,
      monthlyIncome: nval(monthlyIncome),
      customDaily: nval(customDaily),
      lostWorkDays: lostWorkDays.value === "" ? null : nval(lostWorkDays),
      mental: mental.value === "" ? null : nval(mental),
      appraisalFee: nval(appraisalFee),
      propertyLoss: nval(propertyLoss),
      stopLossDays: nval(stopLossDays),
      extraTransport: nval(extraTransport),
      lodging: nval(lodging),
      dependents: [
        { years: nval(dep1Years), persons: nval(dep1Persons) },
        { years: nval(dep2Years), persons: nval(dep2Persons) },
        { years: nval(dep3Years), persons: nval(dep3Persons) }
      ],
      commercialLimit: nval(commercialLimit),
      hasCommercial: hasCommercial.checked,
      hasCompulsory: hasCompulsory.checked,
      deductNonMed: deductNonMed.checked
    };
  }

  function renderStack(r){
    var segs = [
      { label: "交强险", val: r.insurance.compulsoryPaid, color: "#0f5f63" },
      { label: "商业三者险", val: r.insurance.commercialPaid, color: "#3f7f93" },
      { label: "侵权人个人", val: r.insurance.tortfeasor, color: "#c39a52" },
      { label: "伤者自行承担", val: r.insurance.selfBorne, color: "#c9c2b4" }
    ];
    var total = r.total || 1;
    var bar = $("stackBar"), legend = $("stackLegend");
    bar.innerHTML = "";
    legend.innerHTML = "";
    segs.forEach(function(s){
      var pct = Math.max(0, s.val / total * 100);
      var sp = document.createElement("span");
      sp.style.width = pct + "%";
      sp.style.background = s.color;
      bar.appendChild(sp);
      var item = document.createElement("span");
      item.innerHTML = '<i style="background:' + s.color + '"></i>' + s.label + " " + fmt(s.val) + "（" + pct.toFixed(1) + "%）";
      legend.appendChild(item);
    });
  }

  function render(){
    var r = JXCalc.compute(readInput());
    $("totalLoss").textContent = fmt(r.total);
    $("received").textContent = fmt(r.insurance.received);
    $("tortfeasor").textContent = fmt(r.insurance.tortfeasor);
    $("selfBorne").textContent = fmt(r.insurance.selfBorne);
    $("ratioNote").textContent = "当前按机动车方 " + fmtPct(r.ratio) + " 计算 · 赔偿年限 " + r.years + " 年" +
      (r.disabilityIndex > 0 ? " · 伤残赔偿指数 " + fmtPct(r.disabilityIndex) : "") +
      " · 误工 " + r.lostWorkDays + " 天 × " + fmt(r.dailyIncome) + "/天";

    var itemsBody = $("itemsBody");
    itemsBody.innerHTML = "";
    r.items.forEach(function(it){
      var tr = document.createElement("tr");
      if (it.amount === 0) tr.className = "zero";
      tr.innerHTML = "<td>" + esc(it.name) + "</td><td class='amount'>" + fmt(it.amount) + "</td><td>" + esc(it.note) + "</td>";
      itemsBody.appendChild(tr);
    });
    var subRows = [
      ["小计：医疗类", r.medicalCategory, "医疗费＋后续治疗费＋住院伙食补助费＋营养费"],
      ["小计：伤残/死亡类", r.disabilityCategory, "误工、护理、交通、住宿、残疾/死亡赔偿、被扶养人、精神抚慰金等"],
      ["小计：财产类", r.propertyCategory, "仅财产损失；停运损失属间接损失，另由侵权人按责任承担"],
      ["损失总额", r.total, "含鉴定费、停运损失；以下按赔付结构分摊"]
    ];
    subRows.forEach(function(sr, idx){
      var tr = document.createElement("tr");
      tr.className = idx === subRows.length - 1 ? "total" : "sub";
      tr.innerHTML = "<td>" + sr[0] + "</td><td class='amount'>" + fmt(sr[1]) + "</td><td>" + esc(sr[2]) + "</td>";
      itemsBody.appendChild(tr);
    });

    var ins = r.insurance;
    var rows = [
      ["交强险—医疗费用项", ins.compulsoryMedical, "限额 " + r.limitsApplied.med.toLocaleString("zh-CN") + " 元，限额内不扣非医保"],
      ["交强险—死亡伤残项", ins.compulsoryDisability, "限额 " + r.limitsApplied.dis.toLocaleString("zh-CN") + " 元，限额内不分责任比例"],
      ["交强险—财产损失项", ins.compulsoryProperty, "限额 " + r.limitsApplied.prop.toLocaleString("zh-CN") + " 元"],
      ["交强险实际赔付", ins.compulsoryPaid, r.insurance.compulsoryPaid === 0 && ins.compulsoryDue > 0 ? "未投保交强险，由侵权人在限额内先行赔偿" : "已投保交强险"],
      ["商业三者险赔付", ins.commercialPaid, "应赔 " + fmt(ins.commercialPaid + ins.commercialShortfall) + " 元（超出交强险部分 × " + fmtPct(r.ratio) + "，扣非医保后，以商业险限额为限）"],
      ["侵权人个人承担", ins.tortfeasor, "非医保扣减 " + fmt(ins.nonMedDeduct) + " ＋ 商业险不足 " + fmt(ins.commercialShortfall) + " ＋ 未投保部分 " + fmt(ins.uninsuredCommercial + ins.uninsuredCompulsory) + " ＋ 鉴定费 " + fmt(ins.appraisalBorne) + " ＋ 停运损失 " + fmt(ins.stopLossBorne)],
      ["伤者自行承担", ins.selfBorne, "超出交强险且按责任比例由伤者自负的部分"],
      ["核对：交强险＋商业险＋侵权人＋自行承担", ins.received + ins.selfBorne, "应等于损失总额"]
    ];
    var body = $("insuranceBody");
    body.innerHTML = "";
    rows.forEach(function(row, i){
      var tr = document.createElement("tr");
      if (i === 5) tr.className = "sub";
      if (i === 6) tr.className = "zero";
      tr.innerHTML = "<td>" + esc(row[0]) + "</td><td class='amount'>" + fmt(row[1]) + "</td><td>" + esc(row[2]) + "</td>";
      body.appendChild(tr);
    });

    $("calcFoot").textContent = "核对：损失总额 " + fmt(r.total) + " ＝ 交强险 " + fmt(ins.compulsoryPaid) +
      " ＋ 商业险 " + fmt(ins.commercialPaid) + " ＋ 侵权人 " + fmt(ins.tortfeasor) + " ＋ 自行承担 " + fmt(ins.selfBorne) +
      "。本结果为估算，实际以证据、鉴定意见和法院裁判为准。";
  }

  form.addEventListener("input", function(){ updateDisabled(); render(); });
  form.addEventListener("change", function(){ updateDisabled(); render(); });
  accType.addEventListener("change", function(){ if (!ratioTouched) { syncRatio(); } render(); });
  liability.addEventListener("change", function(){ if (!ratioTouched) { syncRatio(); } render(); });
  ratio.addEventListener("input", function(){ ratioTouched = true; });
  hospitalDays.addEventListener("input", function(){ if (!lwTouched) { syncLostWork(); } });
  restDays.addEventListener("input", function(){ if (!lwTouched) { syncLostWork(); } });
  lostWorkDays.addEventListener("input", function(){ lwTouched = true; });

  $("resetBtn").addEventListener("click", function(){
    Object.keys(defaults).forEach(function(id){
      var el = $(id);
      if (!el) return;
      if (el.type === "checkbox") el.checked = defaults[id];
      else el.value = defaults[id];
    });
    ratioTouched = false; lwTouched = false;
    syncRatio(); syncLostWork(); updateDisabled(); render();
  });

  // 初次渲染
  syncRatio(); syncLostWork(); updateDisabled(); render();
})();
