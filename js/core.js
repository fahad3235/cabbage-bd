/* Cabbage BD — pure logic + verified data. UMD: browser global CabbageCore, Node require(). */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CabbageCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  function toBnDigits(value) {
    return String(value).replace(/[0-9]/g, function (d) { return BN_DIGITS[+d]; });
  }
  function fmt(value, lang, decimals) {
    var n = Number(value);
    if (!isFinite(n)) return "—";
    var s = decimals == null ? String(Math.round(n * 100) / 100) : n.toFixed(decimals);
    // thousands separators on the integer part
    var parts = s.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    s = parts.join(".");
    return lang === "bn" ? toBnDigits(s) : s;
  }
  function localise(text, lang) { return lang === "bn" ? toBnDigits(text) : text; }

  /* ---- Verified facts only. Every card carries its source label. ---- */
  var FACTS = [
    { id: "identity", source: "Botanical identity / উদ্ভিদ পরিচিতি",
      en: { title: "What cabbage is", body: "Cabbage is Brassica oleracea var. capitata, a cole crop in the family Brassicaceae. In Bangladesh it is mainly a rabi (winter) crop, grown roughly October to February." },
      bn: { title: "বাঁধাকপি কী", body: "বাঁধাকপি হলো Brassica oleracea var. capitata — Brassicaceae পরিবারের একটি কোল ফসল। বাংলাদেশে এটি মূলত রবি (শীতকালীন) ফসল, মোটামুটি অক্টোবর থেকে ফেব্রুয়ারি পর্যন্ত চাষ হয়।" } },
    { id: "bbs-total", source: "BBS Yearbook of Agricultural Statistics 2025",
      en: { title: "Production, BBS count", body: "BBS reports 636,000 tonnes of cabbage from about 21,853 hectares in 2024-25 — an average of roughly 29.1 tonnes per hectare." },
      bn: { title: "উৎপাদন, বিবিএস-এর হিসাব", body: "বিবিএস-এর হিসেবে 2024-25 সালে প্রায় 21,853 হেক্টর জমি থেকে 636,000 টন বাঁধাকপি উৎপাদিত হয়েছে — গড়ে হেক্টরপ্রতি প্রায় 29.1 টন।" } },
    { id: "honest-numbers", source: "DAE via Prothom Alo, vs BBS 2025",
      en: { title: "Honest numbers: two official counts disagree", body: "For the same year, DAE figures reported by Prothom Alo put production at 14.33 lakh tonnes from 44,000 hectares — far above the BBS count. Two official counts disagree, so treat any single national total with caution." },
      bn: { title: "সৎ সংখ্যা: দুটি সরকারি হিসাব মেলে না", body: "একই বছরের জন্য প্রথম আলোতে প্রকাশিত ডিএই-এর হিসেবে উৎপাদন 44,000 হেক্টর থেকে 14.33 লাখ টন — বিবিএস-এর হিসাবের চেয়ে অনেক বেশি। দুটি সরকারি হিসাব মেলে না, তাই যেকোনো একক জাতীয় মোট সংখ্যাকে সতর্কভাবে দেখুন।" } },
    { id: "calendar", source: "BBS crop calendar",
      en: { title: "Season calendar", body: "The BBS crop calendar puts main transplanting from late October to mid-November, and the main harvest from early January to early March." },
      bn: { title: "মৌসুমের ক্যালেন্ডার", body: "বিবিএস ফসল ক্যালেন্ডার অনুযায়ী প্রধান চারা রোপণের সময় অক্টোবরের শেষ থেকে নভেম্বরের মাঝামাঝি, আর প্রধান ফসল তোলার সময় জানুয়ারির শুরু থেকে মার্চের শুরু পর্যন্ত।" } },
    { id: "yield-goal", source: "BARC Fertilizer Recommendation Guide 2024; BBS 2025",
      en: { title: "Yield goal vs farm average", body: "The BARC Fertilizer Recommendation Guide 2024 sets a cabbage yield goal of 90 tonnes per hectare — about three times the BBS national average of roughly 29 tonnes per hectare. The gap shows how far typical fields sit below the guide's target." },
      bn: { title: "ফলন লক্ষ্য বনাম খামারের গড়", body: "বার্ক সার সুপারিশ নির্দেশিকা 2024-এ বাঁধাকপির ফলন লক্ষ্য হেক্টরপ্রতি 90 টন — বিবিএস জাতীয় গড় প্রায় 29 টনের প্রায় তিন গুণ। এই ব্যবধান দেখায় সাধারণ জমি নির্দেশিকার লক্ষ্য থেকে কতটা পিছিয়ে।" } },
    { id: "districts", source: "BBS 2024-25 district table",
      en: { title: "Leading districts", body: "In the BBS 2024-25 district table, Chattogram ranks first with 39,310 tonnes (about 6.2% of the BBS national total), followed by Mymensingh, Dinajpur, Rangpur, Jashore and Jhenaidah." },
      bn: { title: "শীর্ষ জেলাসমূহ", body: "বিবিএস 2024-25 জেলা টেবিলে চট্টগ্রাম প্রথম — 39,310 টন (বিবিএস জাতীয় মোটের প্রায় 6.2%)। এরপর ময়মনসিংহ, দিনাজপুর, রংপুর, যশোর ও ঝিনাইদহ।" } },
    { id: "varieties-named", source: "BARC Fertilizer Recommendation Guide 2024",
      en: { title: "Varieties named in the guide", body: "The BARC Fertilizer Recommendation Guide 2024 names K-K Cross, Atlas-70 and BARI Badhacopy-2, along with hybrids, among the cabbage varieties it covers." },
      bn: { title: "নির্দেশিকায় নাম থাকা জাত", body: "বার্ক সার সুপারিশ নির্দেশিকা 2024-এ যেসব বাঁধাকপির জাতের নাম আছে তার মধ্যে রয়েছে K-K Cross, Atlas-70 ও বারি বাঁধাকপি-2, পাশাপাশি হাইব্রিড জাত।" } },
    { id: "nutrition", source: "USDA FoodData Central, FDC 169975 & 169977",
      en: { title: "Nutrition per 100 g (raw)", body: "USDA FoodData Central lists raw cabbage (FDC 169975) per 100 g at 25 kcal, 1.28 g protein, 5.8 g carbohydrate, 2.5 g fibre, 36.6 mg vitamin C, 76 µg vitamin K, 43 µg folate, 170 mg potassium and 40 mg calcium. Red cabbage (FDC 169977) has 57 mg vitamin C and 38.2 µg vitamin K per 100 g." },
      bn: { title: "পুষ্টি প্রতি 100 গ্রামে (কাঁচা)", body: "USDA FoodData Central অনুযায়ী কাঁচা বাঁধাকপিতে (FDC 169975) প্রতি 100 গ্রামে আছে 25 কিলোক্যালরি, 1.28 গ্রাম প্রোটিন, 5.8 গ্রাম শর্করা, 2.5 গ্রাম আঁশ, 36.6 মি.গ্রা. ভিটামিন C, 76 মাইক্রোগ্রাম ভিটামিন K, 43 মাইক্রোগ্রাম ফোলেট, 170 মি.গ্রা. পটাশিয়াম ও 40 মি.গ্রা. ক্যালসিয়াম। লাল বাঁধাকপিতে (FDC 169977) প্রতি 100 গ্রামে ভিটামিন C 57 মি.গ্রা. ও ভিটামিন K 38.2 মাইক্রোগ্রাম।" } }
  ];

  /* ---- Varieties. Generic types: typical traits only. Named ones: FRG 2024 naming only. ---- */
  var VARIETIES = [
    { id: "green-head", type: "green", en: "Green head cabbage", bn: "সবুজ বাঁধাকপি", sci: "Brassica oleracea var. capitata",
      tag: "typical",
      enDesc: "The familiar type: smooth green outer leaves wrapped into a firm, round head. Typical guidance — heads are cut when firm and full-sized for the variety.",
      bnDesc: "পরিচিত ধরন: মসৃণ সবুজ বাইরের পাতা শক্ত গোল মাথায় মোড়ানো। সাধারণ নির্দেশনা — মাথা শক্ত ও পূর্ণ আকারের হলে কাটা হয়।" },
    { id: "red", type: "red", en: "Red cabbage", bn: "লাল বাঁধাকপি", sci: "Brassica oleracea var. capitata f. rubra",
      tag: "typical",
      enDesc: "Deep red-purple leaves in a dense head; often used raw in salads and slaws. USDA lists 57 mg vitamin C per 100 g for red cabbage (FDC 169977).",
      bnDesc: "গাঢ় লাল-বেগুনি পাতার ঘন মাথা; সালাদে কাঁচা ব্যবহার হয়। USDA অনুযায়ী লাল বাঁধাকপিতে প্রতি 100 গ্রামে ভিটামিন C 57 মি.গ্রা. (FDC 169977)।" },
    { id: "savoy", type: "savoy", en: "Savoy cabbage", bn: "স্যাভয় বাঁধাকপি", sci: "Brassica oleracea var. sabauda",
      tag: "typical",
      enDesc: "Crinkled, blistered leaves and a looser head than green cabbage. Typical guidance — the tender crinkled leaves suit wraps and light cooking.",
      bnDesc: "কুঁচকানো, ফোস্কা-ধরনের পাতা এবং সবুজ বাঁধাকপির চেয়ে ঢিলা মাথা। সাধারণ নির্দেশনা — নরম কুঁচকানো পাতা মোড়ানো ও হালকা রান্নায় ভালো।" },
    { id: "atlas-70", type: "hybrid", en: "Atlas-70", bn: "অ্যাটলাস-70", sci: "Brassica oleracea var. capitata",
      tag: "frg",
      enDesc: "Named among the cabbage varieties covered by the BARC Fertilizer Recommendation Guide 2024. This app makes no yield claim for it — follow the guide and your seed packet.",
      bnDesc: "বার্ক সার সুপারিশ নির্দেশিকা 2024-এ নাম থাকা বাঁধাকপির জাতগুলোর একটি। এই অ্যাপ এর ফলন নিয়ে কোনো দাবি করে না — নির্দেশিকা ও বীজের প্যাকেট অনুসরণ করুন।" },
    { id: "kk-cross", type: "hybrid", en: "K-K Cross", bn: "কে-কে ক্রস", sci: "Brassica oleracea var. capitata",
      tag: "frg",
      enDesc: "Named among the cabbage varieties covered by the BARC Fertilizer Recommendation Guide 2024. This app makes no yield claim for it — follow the guide and your seed packet.",
      bnDesc: "বার্ক সার সুপারিশ নির্দেশিকা 2024-এ নাম থাকা বাঁধাকপির জাতগুলোর একটি। এই অ্যাপ এর ফলন নিয়ে কোনো দাবি করে না — নির্দেশিকা ও বীজের প্যাকেট অনুসরণ করুন।" },
    { id: "bari-2", type: "hybrid", en: "BARI Badhacopy-2", bn: "বারি বাঁধাকপি-2", sci: "Brassica oleracea var. capitata",
      tag: "frg",
      enDesc: "A BARI-released variety named in the BARC Fertilizer Recommendation Guide 2024. This app makes no yield claim for it — follow the guide and your seed packet.",
      bnDesc: "বার্ক সার সুপারিশ নির্দেশিকা 2024-এ নাম থাকা বারি-উদ্ভাবিত জাত। এই অ্যাপ এর ফলন নিয়ে কোনো দাবি করে না — নির্দেশিকা ও বীজের প্যাকেট অনুসরণ করুন।" }
  ];

  function filterVarieties(query, type) {
    var q = String(query || "").trim().toLowerCase();
    return VARIETIES.filter(function (v) {
      if (type && type !== "all" && v.type !== type) return false;
      if (!q) return true;
      return (v.en + " " + v.bn + " " + v.sci).toLowerCase().indexOf(q) !== -1;
    });
  }

  /* ---- Planner: yield estimate (labelled estimate in UI) ---- */
  var DECIMAL_M2 = 40.47;
  function yieldEstimate(input) {
    input = input || {};
    var decimal = Number(input.decimal), rowCm = Number(input.rowCm),
        plantCm = Number(input.plantCm), headKg = Number(input.headKg);
    var errors = [];
    if (!isFinite(decimal) || decimal <= 0 || decimal > 10000) errors.push("decimal");
    if (!isFinite(rowCm) || rowCm < 20 || rowCm > 200) errors.push("rowCm");
    if (!isFinite(plantCm) || plantCm < 15 || plantCm > 150) errors.push("plantCm");
    if (!isFinite(headKg) || headKg < 0.1 || headKg > 10) errors.push("headKg");
    if (errors.length) return { ok: false, errors: errors };
    var areaM2 = decimal * DECIMAL_M2;
    var perPlantM2 = (rowCm / 100) * (plantCm / 100);
    var plants = Math.floor(areaM2 / perPlantM2);
    var totalKg = plants * headKg;
    return { ok: true, errors: [], areaM2: areaM2, plants: plants,
             totalKg: totalKg, kgPerDecimal: totalKg / decimal,
             plantsPerDecimal: plants / decimal,
             tonnesPerHa: (totalKg / 1000) / (areaM2 / 10000) };
  }
  // Reference bands derived from verified figures (29.1 t/ha BBS avg; 90 t/ha FRG goal).
  function kgPerDecimalFromTHa(tPerHa) { return (tPerHa * 1000) / (10000 / DECIMAL_M2); }

  /* ---- Planner: transplant-date checker ---- */
  function parseDate(s) {
    if (typeof s !== "string") return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim());
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
    return d;
  }
  function isoOf(d) { return d.toISOString().slice(0, 10); }
  // BBS windows, read as: transplant late Oct–mid Nov => Oct 21–Nov 15;
  // harvest early Jan–early Mar => Jan 1–Mar 10. Bands are labelled estimates in UI.
  function dateWindow(dateStr, todayStr) {
    var d = parseDate(dateStr);
    if (!d) return { ok: false, errors: ["date"] };
    var today = parseDate(todayStr) || new Date();
    var todayUTC = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
    var daysFromToday = Math.round((d.getTime() - todayUTC) / 86400000);
    var md = (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
    var inTransplant = md >= 1021 && md <= 1115;
    var inHarvest = md >= 101 && md <= 310;
    var h60 = new Date(d.getTime() + 60 * 86400000);
    var h90 = new Date(d.getTime() + 90 * 86400000);
    return { ok: true, errors: [], daysFromToday: daysFromToday,
             inTransplant: inTransplant, inHarvest: inHarvest,
             harvestFrom: isoOf(h60), harvestTo: isoOf(h90) };
  }

  /* ---- Kitchen: USDA nutrition scaling ---- */
  var NUTRITION = {
    raw: { fdc: "169975", per100: { kcal: 25, protein: 1.28, carb: 5.8, fibre: 2.5,
           vitC: 36.6, vitK: 76, folate: 43, potassium: 170, calcium: 40 } },
    red: { fdc: "169977", per100: { vitC: 57, vitK: 38.2 } }
  };
  function nutrition(grams, kind) {
    var g = Number(grams);
    if (!isFinite(g) || g < 1 || g > 5000) return { ok: false, errors: ["grams"] };
    var src = NUTRITION[kind === "red" ? "red" : "raw"];
    var values = {};
    Object.keys(src.per100).forEach(function (k) { values[k] = src.per100[k] * g / 100; });
    return { ok: true, errors: [], grams: g, kind: kind === "red" ? "red" : "raw",
             fdc: src.fdc, values: values };
  }

  var TIPS = [
    { en: { t: "Keep the head whole", b: "Typical guidance: store a whole head unwashed in the fridge crisper; cut only what you need, since cut surfaces dry out faster." },
      bn: { t: "মাথা আস্ত রাখুন", b: "সাধারণ নির্দেশনা: আস্ত মাথা না ধুয়ে ফ্রিজের সবজির বাক্সে রাখুন; যতটুকু দরকার ততটুকুই কাটুন, কারণ কাটা অংশ দ্রুত শুকায়।" } },
    { en: { t: "Wrap cut cabbage", b: "Typical guidance: wrap a cut head tightly and refrigerate; use it within a few days and trim any dried or discoloured surface before cooking." },
      bn: { t: "কাটা বাঁধাকপি মুড়িয়ে রাখুন", b: "সাধারণ নির্দেশনা: কাটা মাথা ভালো করে মুড়িয়ে ফ্রিজে রাখুন; কয়েক দিনের মধ্যে ব্যবহার করুন এবং রান্নার আগে শুকনো বা বিবর্ণ অংশ কেটে ফেলুন।" } },
    { en: { t: "Shred just before use", b: "Typical guidance: remove damaged outer leaves, rinse, then shred or chop just before cooking or serving so it stays crisp." },
      bn: { t: "ব্যবহারের ঠিক আগে কুচি করুন", b: "সাধারণ নির্দেশনা: ক্ষতিগ্রস্ত বাইরের পাতা ফেলে ধুয়ে নিন, তারপর রান্না বা পরিবেশনের ঠিক আগে কুচি করুন যাতে মুচমুচে থাকে।" } },
    { en: { t: "Cook briefly for crunch", b: "Typical guidance: stir-frying or steaming shredded cabbage briefly keeps some crunch; long cooking softens it and deepens the flavour." },
      bn: { t: "মুচমুচে রাখতে অল্প রাঁধুন", b: "সাধারণ নির্দেশনা: কুচি বাঁধাকপি অল্প সময় ভাজলে বা ভাপে দিলে মুচমুচে ভাব থাকে; বেশিক্ষণ রাঁধলে নরম হয় ও স্বাদ গভীর হয়।" } }
  ];

  /* ---- Harvest log ---- */
  function validateLogEntry(entry, todayStr) {
    entry = entry || {};
    var errors = [];
    var d = parseDate(entry.date);
    if (!d) errors.push("date");
    else {
      var today = parseDate(todayStr) || new Date();
      var todayUTC = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
      if (d.getTime() > todayUTC) errors.push("date-future");
    }
    var heads = Number(entry.heads);
    if (!isFinite(heads) || Math.floor(heads) !== heads || heads < 1 || heads > 100000) errors.push("heads");
    var kg = Number(entry.kg);
    if (!isFinite(kg) || kg <= 0 || kg > 1000000) errors.push("kg");
    var note = entry.note == null ? "" : String(entry.note);
    if (note.length > 200) errors.push("note");
    if (errors.length) return { ok: false, errors: errors };
    return { ok: true, errors: [], entry: { date: entry.date, heads: heads, kg: kg, note: note.trim() } };
  }
  function logTotals(entries) {
    var t = { count: 0, heads: 0, kg: 0, avgHeadKg: 0 };
    (entries || []).forEach(function (e) { t.count++; t.heads += Number(e.heads) || 0; t.kg += Number(e.kg) || 0; });
    t.avgHeadKg = t.heads > 0 ? t.kg / t.heads : 0;
    return t;
  }
  function validateImport(data, todayStr) {
    if (!Array.isArray(data)) return { ok: false, errors: ["not-array"] };
    if (data.length > 1000) return { ok: false, errors: ["too-many"] };
    var out = [];
    for (var i = 0; i < data.length; i++) {
      var v = validateLogEntry(data[i], todayStr);
      if (!v.ok) return { ok: false, errors: ["entry-" + i].concat(v.errors) };
      out.push(v.entry);
    }
    return { ok: true, errors: [], entries: out };
  }

  /* ---- Quiz: 8 questions, all from the verified facts above ---- */
  var QUIZ = [
    { en: { q: "Cabbage belongs to which plant family?", o: ["Solanaceae", "Brassicaceae", "Fabaceae", "Cucurbitaceae"] },
      bn: { q: "বাঁধাকপি কোন উদ্ভিদ পরিবারের?", o: ["Solanaceae", "Brassicaceae", "Fabaceae", "Cucurbitaceae"] }, a: 1 },
    { en: { q: "In Bangladesh, cabbage is mainly which season's crop?", o: ["Kharif (monsoon)", "Rabi (winter)", "Year-round equally", "Summer only"] },
      bn: { q: "বাংলাদেশে বাঁধাকপি মূলত কোন মৌসুমের ফসল?", o: ["খরিফ (বর্ষা)", "রবি (শীত)", "সারা বছর সমান", "শুধু গ্রীষ্ম"] }, a: 1 },
    { en: { q: "What production does BBS report for 2024-25?", o: ["14.33 lakh tonnes", "636,000 tonnes", "39,310 tonnes", "90 tonnes"] },
      bn: { q: "2024-25 সালে বিবিএস কত উৎপাদন জানিয়েছে?", o: ["14.33 লাখ টন", "636,000 টন", "39,310 টন", "90 টন"] }, a: 1 },
    { en: { q: "Why should a single national cabbage total be treated with caution?", o: ["No one grows cabbage", "BBS and DAE counts for the same year disagree", "Cabbage is imported only", "The season is unknown"] },
      bn: { q: "একক জাতীয় বাঁধাকপির মোট সংখ্যাকে সতর্কভাবে দেখা উচিত কেন?", o: ["কেউ বাঁধাকপি চাষ করে না", "একই বছরে বিবিএস ও ডিএই-এর হিসাব মেলে না", "বাঁধাকপি শুধু আমদানি হয়", "মৌসুম জানা নেই"] }, a: 1 },
    { en: { q: "Per the BBS crop calendar, main transplanting is…", o: ["Early January", "Late October to mid-November", "June to July", "Early March"] },
      bn: { q: "বিবিএস ফসল ক্যালেন্ডার অনুযায়ী প্রধান চারা রোপণ…", o: ["জানুয়ারির শুরু", "অক্টোবরের শেষ থেকে নভেম্বরের মাঝামাঝি", "জুন থেকে জুলাই", "মার্চের শুরু"] }, a: 1 },
    { en: { q: "The BARC FRG 2024 cabbage yield goal is…", o: ["29 tonnes per hectare", "90 tonnes per hectare", "6.2 tonnes per hectare", "25 tonnes per hectare"] },
      bn: { q: "বার্ক FRG 2024-এ বাঁধাকপির ফলন লক্ষ্য…", o: ["হেক্টরপ্রতি 29 টন", "হেক্টরপ্রতি 90 টন", "হেক্টরপ্রতি 6.2 টন", "হেক্টরপ্রতি 25 টন"] }, a: 1 },
    { en: { q: "Which district ranks first in the BBS 2024-25 cabbage table?", o: ["Rangpur", "Jashore", "Chattogram", "Dinajpur"] },
      bn: { q: "বিবিএস 2024-25 বাঁধাকপি টেবিলে কোন জেলা প্রথম?", o: ["রংপুর", "যশোর", "চট্টগ্রাম", "দিনাজপুর"] }, a: 2 },
    { en: { q: "USDA lists raw cabbage vitamin C per 100 g as…", o: ["57 mg", "36.6 mg", "76 mg", "170 mg"] },
      bn: { q: "USDA অনুযায়ী কাঁচা বাঁধাকপিতে প্রতি 100 গ্রামে ভিটামিন C…", o: ["57 মি.গ্রা.", "36.6 মি.গ্রা.", "76 মি.গ্রা.", "170 মি.গ্রা."] }, a: 1 }
  ];
  function scoreQuiz(answers) {
    var correct = QUIZ.map(function (q, i) { return answers && answers[i] === q.a; });
    return { score: correct.filter(Boolean).length, total: QUIZ.length, correct: correct };
  }

  return { toBnDigits: toBnDigits, fmt: fmt, localise: localise, FACTS: FACTS,
           VARIETIES: VARIETIES, filterVarieties: filterVarieties,
           DECIMAL_M2: DECIMAL_M2, yieldEstimate: yieldEstimate,
           kgPerDecimalFromTHa: kgPerDecimalFromTHa,
           parseDate: parseDate, dateWindow: dateWindow,
           NUTRITION: NUTRITION, nutrition: nutrition, TIPS: TIPS,
           validateLogEntry: validateLogEntry, logTotals: logTotals,
           validateImport: validateImport, QUIZ: QUIZ, scoreQuiz: scoreQuiz };
});
