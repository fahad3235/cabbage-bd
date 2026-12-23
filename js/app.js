/* Cabbage BD — UI. All data/logic from js/core.js (window.CabbageCore). No network. */
(function () {
  "use strict";
  var C = window.CabbageCore;
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var lang = store.get("cabbage-lang", "en") === "bn" ? "bn" : "en";
  var tab = "guide";
  var favs = store.get("cabbage-favs", []);
  var log = store.get("cabbage-log", []);
  if (!Array.isArray(favs)) favs = [];
  if (!Array.isArray(log)) log = [];

  var STR = {
    en: { title: "Cabbage BD — বাঁধাকপি", sub: "Offline bilingual guide to cabbage in Bangladesh: verified BBS, BARC and USDA figures, a field planner, kitchen calculator, harvest log and quiz.",
      tabs: { guide: "Guide", varieties: "Varieties", planner: "Planner", kitchen: "Kitchen", log: "Harvest log", quiz: "Quiz" },
      source: "Source", typical: "Typical guidance", frg: "Named in BARC FRG 2024",
      search: "Search name / বাংলা / scientific…", all: "All", green: "Green", red: "Red", savoy: "Savoy", hybrid: "Hybrid / released",
      noVariety: "No variety matches. Try another search or filter.", fav: "Favourite",
      plannerH: "Yield estimator (estimate)", plannerNote: "Estimate only — spacing and head weight are your inputs. 1 decimal = 40.47 m². Reference bands: BBS 2024-25 average ≈ 29.1 t/ha and BARC FRG 2024 goal 90 t/ha, converted to kg per decimal.",
      decimal: "Land (decimal)", rowCm: "Row spacing (cm)", plantCm: "Plant spacing (cm)", headKg: "Average head weight (kg)",
      calc: "Calculate", plants: "Plants", totalKg: "Expected total", kgDec: "Per decimal", tHa: "Tonnes per hectare",
      bbsBand: "BBS average band", frgBand: "FRG goal band",
      errDecimal: "Enter land above 0 and up to 10,000 decimal.", errRow: "Row spacing must be 20–200 cm.",
      errPlant: "Plant spacing must be 15–150 cm.", errHead: "Head weight must be 0.1–10 kg.",
      dateH: "Transplant-date checker", dateNote: "BBS crop calendar: main transplanting late October–mid November; main harvest early January–early March. The 60–90 day harvest range is typical guidance, not a guarantee.",
      pickDate: "Pick a date", check: "Check date", daysFrom: "Days from today", inTrans: "Inside the BBS main transplanting window (late Oct–mid Nov).",
      inHarv: "Inside the BBS main harvest window (early Jan–early Mar).", inNeither: "Outside both BBS main windows.",
      harvestRange: "Typical harvest range (60–90 days after this date)", errDate: "Pick a valid date.",
      kitchenH: "Nutrition calculator", kitchenNote: "Scaled from USDA FoodData Central per-100 g values. Red cabbage in this source set lists only vitamin C and K, so only those two are shown for red.",
      grams: "Amount (grams, 1–5000)", kind: "Type", raw: "Raw cabbage (FDC 169975)", redKind: "Red cabbage (FDC 169977)",
      errGrams: "Enter 1 to 5,000 grams.", tipsH: "Storage & preparation tips",
      nutrients: { kcal: "Energy (kcal)", protein: "Protein (g)", carb: "Carbohydrate (g)", fibre: "Fibre (g)", vitC: "Vitamin C (mg)", vitK: "Vitamin K (µg)", folate: "Folate (µg)", potassium: "Potassium (mg)", calcium: "Calcium (mg)" },
      logH: "Harvest log", logNote: "Saved only in this browser (localStorage). Export JSON to keep a copy.",
      date: "Date", heads: "Heads harvested", kg: "Total weight (kg)", note: "Note (optional)",
      add: "Add entry", del: "Delete", emptyLog: "No harvest entries yet. Add your first cutting above.",
      totals: "Totals", entries: "entries", headsT: "heads", avgHead: "average head",
      errLogDate: "Enter a valid date, not in the future.", errHeads: "Heads must be a whole number from 1 to 100,000.",
      errKg: "Total weight must be above 0 kg.", errNote: "Note must be 200 characters or fewer.",
      exportBtn: "Export JSON", importBtn: "Import JSON", importOk: "Import complete.", importErr: "Import failed: file is not a valid cabbage log.",
      quizH: "Quiz", quizNote: "Eight questions from the verified facts in the Guide. Pick an answer for instant feedback.",
      checkScore: "Check score", score: "Score", best: "Best score", correct: "Correct.", wrong: "Not quite — the highlighted answer is correct.",
      foot: "Cabbage BD · Run #722 · Works offline · Figures labelled with sources; planner bands are estimates." },
    bn: { title: "Cabbage BD — বাঁধাকপি", sub: "বাংলাদেশে বাঁধাকপির অফলাইন দ্বিভাষিক নির্দেশিকা: যাচাই করা বিবিএস, বার্ক ও USDA তথ্য, মাঠ পরিকল্পনা, রান্নাঘরের হিসাব, ফসল তোলার খাতা ও কুইজ।",
      tabs: { guide: "নির্দেশিকা", varieties: "জাত", planner: "পরিকল্পনা", kitchen: "রান্নাঘর", log: "ফসল খাতা", quiz: "কুইজ" },
      source: "উৎস", typical: "সাধারণ নির্দেশনা", frg: "বার্ক FRG 2024-এ নাম আছে",
      search: "নাম / English / বৈজ্ঞানিক নাম খুঁজুন…", all: "সব", green: "সবুজ", red: "লাল", savoy: "স্যাভয়", hybrid: "হাইব্রিড / উদ্ভাবিত",
      noVariety: "কোনো জাত মিলছে না। অন্য অনুসন্ধান বা ফিল্টার চেষ্টা করুন।", fav: "প্রিয়",
      plannerH: "ফলন অনুমান (আনুমানিক)", plannerNote: "শুধু আনুমানিক — দূরত্ব ও মাথার ওজন আপনার দেওয়া। 1 শতক = 40.47 বর্গমিটার। তুলনার ব্যান্ড: বিবিএস 2024-25 গড় ≈ 29.1 টন/হেক্টর ও বার্ক FRG 2024 লক্ষ্য 90 টন/হেক্টর, শতকপ্রতি কেজিতে রূপান্তরিত।",
      decimal: "জমি (শতক)", rowCm: "সারির দূরত্ব (সে.মি.)", plantCm: "গাছের দূরত্ব (সে.মি.)", headKg: "গড় মাথার ওজন (কেজি)",
      calc: "হিসাব করুন", plants: "গাছের সংখ্যা", totalKg: "প্রত্যাশিত মোট", kgDec: "শতকপ্রতি", tHa: "হেক্টরপ্রতি টন",
      bbsBand: "বিবিএস গড় ব্যান্ড", frgBand: "FRG লক্ষ্য ব্যান্ড",
      errDecimal: "0-এর বেশি ও 10,000 শতক পর্যন্ত জমি দিন।", errRow: "সারির দূরত্ব 20–200 সে.মি. হতে হবে।",
      errPlant: "গাছের দূরত্ব 15–150 সে.মি. হতে হবে।", errHead: "মাথার ওজন 0.1–10 কেজি হতে হবে।",
      dateH: "রোপণের তারিখ যাচাই", dateNote: "বিবিএস ফসল ক্যালেন্ডার: প্রধান রোপণ অক্টোবরের শেষ–নভেম্বরের মাঝামাঝি; প্রধান ফসল তোলা জানুয়ারির শুরু–মার্চের শুরু। 60–90 দিনের ফসল তোলার পরিসর সাধারণ নির্দেশনা, নিশ্চয়তা নয়।",
      pickDate: "তারিখ বাছুন", check: "তারিখ যাচাই", daysFrom: "আজ থেকে দিন", inTrans: "বিবিএস প্রধান রোপণের সময়ের মধ্যে (অক্টোবরের শেষ–নভেম্বরের মাঝামাঝি)।",
      inHarv: "বিবিএস প্রধান ফসল তোলার সময়ের মধ্যে (জানুয়ারির শুরু–মার্চের শুরু)।", inNeither: "বিবিএস-এর দুটি প্রধান সময়ের বাইরে।",
      harvestRange: "সাধারণ ফসল তোলার পরিসর (এই তারিখের 60–90 দিন পর)", errDate: "সঠিক তারিখ বাছুন।",
      kitchenH: "পুষ্টি হিসাব", kitchenNote: "USDA FoodData Central-এর প্রতি-100-গ্রাম মান থেকে হিসাব করা। এই উৎসে লাল বাঁধাকপির শুধু ভিটামিন C ও K আছে, তাই লালের ক্ষেত্রে শুধু ওই দুটিই দেখানো হয়।",
      grams: "পরিমাণ (গ্রাম, 1–5000)", kind: "ধরন", raw: "কাঁচা বাঁধাকপি (FDC 169975)", redKind: "লাল বাঁধাকপি (FDC 169977)",
      errGrams: "1 থেকে 5,000 গ্রাম দিন।", tipsH: "সংরক্ষণ ও প্রস্তুতির পরামর্শ",
      nutrients: { kcal: "শক্তি (কিলোক্যালরি)", protein: "প্রোটিন (গ্রাম)", carb: "শর্করা (গ্রাম)", fibre: "আঁশ (গ্রাম)", vitC: "ভিটামিন C (মি.গ্রা.)", vitK: "ভিটামিন K (মাইক্রোগ্রাম)", folate: "ফোলেট (মাইক্রোগ্রাম)", potassium: "পটাশিয়াম (মি.গ্রা.)", calcium: "ক্যালসিয়াম (মি.গ্রা.)" },
      logH: "ফসল তোলার খাতা", logNote: "শুধু এই ব্রাউজারেই সংরক্ষিত (localStorage)। কপি রাখতে JSON রপ্তানি করুন।",
      date: "তারিখ", heads: "তোলা মাথার সংখ্যা", kg: "মোট ওজন (কেজি)", note: "নোট (ঐচ্ছিক)",
      add: "যোগ করুন", del: "মুছুন", emptyLog: "এখনো কোনো ফসল তোলার তথ্য নেই। উপরে প্রথমটি যোগ করুন।",
      totals: "মোট", entries: "টি তথ্য", headsT: "টি মাথা", avgHead: "গড় মাথা",
      errLogDate: "সঠিক তারিখ দিন, ভবিষ্যতের নয়।", errHeads: "মাথার সংখ্যা 1 থেকে 100,000-এর মধ্যে পূর্ণসংখ্যা হতে হবে।",
      errKg: "মোট ওজন 0 কেজির বেশি হতে হবে।", errNote: "নোট 200 অক্ষর বা তার কম হতে হবে।",
      exportBtn: "JSON রপ্তানি", importBtn: "JSON আমদানি", importOk: "আমদানি সম্পন্ন।", importErr: "আমদানি ব্যর্থ: ফাইলটি সঠিক বাঁধাকপি খাতা নয়।",
      quizH: "কুইজ", quizNote: "নির্দেশিকার যাচাই করা তথ্য থেকে আটটি প্রশ্ন। তাৎক্ষণিক ফলাফলের জন্য উত্তর বাছুন।",
      checkScore: "স্কোর দেখুন", score: "স্কোর", best: "সেরা স্কোর", correct: "সঠিক।", wrong: "ঠিক নয় — চিহ্নিত উত্তরটি সঠিক।",
      foot: "Cabbage BD · রান #722 · অফলাইনে চলে · তথ্যের উৎস দেওয়া আছে; পরিকল্পনার ব্যান্ড আনুমানিক।" }
  };
  function t() { return STR[lang]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function L(text) { return esc(C.localise(String(text), lang)); }
  function N(v, dec) { return C.fmt(v, lang, dec); }
  function todayISO() { var d = new Date(); return d.getFullYear() + "-" +
    String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  var app = document.getElementById("app");

  function renderChrome() {
    document.documentElement.lang = lang;
    document.getElementById("title").textContent = t().title;
    document.getElementById("subtitle").textContent = C.localise(t().sub, lang);
    document.getElementById("langBtn").textContent = lang === "en" ? "বাংলা" : "English";
    document.getElementById("foot").textContent = C.localise(t().foot, lang);
    var nav = document.getElementById("tabs");
    nav.innerHTML = Object.keys(t().tabs).map(function (k) {
      return '<button type="button" data-tab="' + k + '"' + (k === tab ? ' class="active"' : "") + ">" + esc(t().tabs[k]) + "</button>";
    }).join("");
    Array.prototype.forEach.call(nav.querySelectorAll("button"), function (b) {
      b.addEventListener("click", function () { tab = b.getAttribute("data-tab"); render(); });
    });
  }

  function viewGuide() {
    app.innerHTML = '<div class="grid">' + C.FACTS.map(function (f) {
      var c = f[lang];
      return '<article class="card"><h3>' + L(c.title) + "</h3><p>" + L(c.body) +
        '</p><p class="src">' + esc(t().source) + ": " + L(f.source) + "</p></article>";
    }).join("") + "</div>";
  }

  function viewVarieties() {
    app.innerHTML =
      '<div class="row"><input id="q" type="search" placeholder="' + esc(t().search) + '" aria-label="' + esc(t().search) + '">' +
      '<select id="typeFilter" aria-label="type">' +
      ["all", "green", "red", "savoy", "hybrid"].map(function (k) {
        return '<option value="' + k + '">' + esc(t()[k]) + "</option>"; }).join("") +
      '</select></div><div id="list" class="grid" style="margin-top:1rem"></div>';
    function draw() {
      var items = C.filterVarieties(document.getElementById("q").value,
                                    document.getElementById("typeFilter").value);
      var list = document.getElementById("list");
      if (!items.length) { list.innerHTML = '<p class="empty">' + esc(t().noVariety) + "</p>"; return; }
      list.innerHTML = items.map(function (v) {
        var fav = favs.indexOf(v.id) !== -1;
        return '<article class="card"><button type="button" class="fav" data-fav="' + v.id +
          '" aria-label="' + esc(t().fav) + '" aria-pressed="' + fav + '">' + (fav ? "★" : "☆") + "</button>" +
          "<h3>" + L(lang === "bn" ? v.bn : v.en) + "</h3>" +
          '<p class="src"><em>' + esc(v.sci) + "</em> · " + esc(t()[v.type]) + " · " +
          esc(v.tag === "frg" ? t().frg : t().typical) + "</p><p>" +
          L(lang === "bn" ? v.bnDesc : v.enDesc) + "</p></article>";
      }).join("");
      Array.prototype.forEach.call(list.querySelectorAll("[data-fav]"), function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-fav"), i = favs.indexOf(id);
          if (i === -1) favs.push(id); else favs.splice(i, 1);
          store.set("cabbage-favs", favs); draw();
        });
      });
    }
    document.getElementById("q").addEventListener("input", draw);
    document.getElementById("typeFilter").addEventListener("change", draw);
    draw();
  }

  function field(id, label, value, step) {
    return '<div><label for="' + id + '">' + L(label) + '</label><input id="' + id +
      '" type="number" step="' + (step || "any") + '" value="' + value + '"></div>';
  }

  function viewPlanner() {
    app.innerHTML =
      '<section class="card"><h3>' + L(t().plannerH) + "</h3><p>" + L(t().plannerNote) + '</p><div class="row">' +
      field("decimal", t().decimal, 10) + field("rowCm", t().rowCm, 60) +
      field("plantCm", t().plantCm, 45) + field("headKg", t().headKg, 1.2) +
      '</div><p><button type="button" id="calc" class="primary">' + esc(t().calc) + '</button></p><div id="out"></div></section>' +
      '<section class="card" style="margin-top:1rem"><h3>' + L(t().dateH) + "</h3><p>" + L(t().dateNote) + "</p>" +
      '<label for="pickDate">' + esc(t().pickDate) + '</label><input id="pickDate" type="date" value="' + todayISO() + '">' +
      '<p><button type="button" id="checkDate" class="primary">' + esc(t().check) + '</button></p><div id="dout"></div></section>';

    document.getElementById("calc").addEventListener("click", function () {
      var r = C.yieldEstimate({ decimal: document.getElementById("decimal").value,
        rowCm: document.getElementById("rowCm").value, plantCm: document.getElementById("plantCm").value,
        headKg: document.getElementById("headKg").value });
      var out = document.getElementById("out");
      if (!r.ok) {
        var msgs = { decimal: t().errDecimal, rowCm: t().errRow, plantCm: t().errPlant, headKg: t().errHead };
        out.innerHTML = r.errors.map(function (e) { return '<p class="err">' + L(msgs[e]) + "</p>"; }).join("");
        return;
      }
      out.innerHTML = '<div class="out"><p>' + esc(t().plants) + ": <strong>" + N(r.plants, 0) + "</strong></p>" +
        "<p>" + esc(t().totalKg) + ": <strong>" + N(r.totalKg, 1) + " kg</strong></p>" +
        "<p>" + esc(t().kgDec) + ": <strong>" + N(r.kgPerDecimal, 1) + " kg</strong> · " +
        esc(t().tHa) + ": <strong>" + N(r.tonnesPerHa, 1) + "</strong></p>" +
        '<p class="src">' + esc(t().bbsBand) + ": " + N(C.kgPerDecimalFromTHa(29.1), 1) + " kg · " +
        esc(t().frgBand) + ": " + N(C.kgPerDecimalFromTHa(90), 1) + " kg</p></div>";
    });

    document.getElementById("checkDate").addEventListener("click", function () {
      var r = C.dateWindow(document.getElementById("pickDate").value, todayISO());
      var out = document.getElementById("dout");
      if (!r.ok) { out.innerHTML = '<p class="err">' + esc(t().errDate) + "</p>"; return; }
      var where = r.inTransplant ? t().inTrans : (r.inHarvest ? t().inHarv : t().inNeither);
      out.innerHTML = '<div class="out"><p>' + esc(t().daysFrom) + ": <strong>" + N(r.daysFromToday, 0) + "</strong></p>" +
        "<p>" + L(where) + "</p><p>" + esc(t().harvestRange) + ": <strong>" +
        L(r.harvestFrom) + " → " + L(r.harvestTo) + "</strong></p></div>";
    });
  }

  function viewKitchen() {
    app.innerHTML =
      '<section class="card"><h3>' + L(t().kitchenH) + "</h3><p>" + L(t().kitchenNote) + '</p><div class="row">' +
      field("grams", t().grams, 100) +
      '<div><label for="kind">' + esc(t().kind) + '</label><select id="kind">' +
      '<option value="raw">' + L(t().raw) + '</option><option value="red">' + L(t().redKind) + "</option></select></div>" +
      '</div><p><button type="button" id="kcalc" class="primary">' + esc(t().calc) + '</button></p><div id="kout"></div></section>' +
      "<h3 style=\"margin:1.2rem 0 .6rem\">" + esc(t().tipsH) + '</h3><div class="grid">' +
      C.TIPS.map(function (tip) {
        return '<article class="card"><h3>' + L(tip[lang].t) + "</h3><p>" + L(tip[lang].b) + "</p></article>";
      }).join("") + "</div>";
    document.getElementById("kcalc").addEventListener("click", function () {
      var r = C.nutrition(document.getElementById("grams").value, document.getElementById("kind").value);
      var out = document.getElementById("kout");
      if (!r.ok) { out.innerHTML = '<p class="err">' + L(t().errGrams) + "</p>"; return; }
      out.innerHTML = '<div class="out">' + Object.keys(r.values).map(function (k) {
        return "<p>" + L(t().nutrients[k]) + ": <strong>" + N(r.values[k], 2) + "</strong></p>";
      }).join("") + '<p class="src">' + esc(t().source) + ": USDA FoodData Central FDC " + L(r.fdc) + "</p></div>";
    });
  }

  function viewLog() {
    var totals = C.logTotals(log);
    app.innerHTML =
      '<section class="card"><h3>' + L(t().logH) + "</h3><p>" + L(t().logNote) + '</p><div class="row">' +
      '<div><label for="ldate">' + esc(t().date) + '</label><input id="ldate" type="date" value="' + todayISO() + '"></div>' +
      field("lheads", t().heads, 50, "1") + field("lkg", t().kg, 60) +
      '<div><label for="lnote">' + esc(t().note) + '</label><input id="lnote" type="text" maxlength="200"></div></div>' +
      '<p><button type="button" id="add" class="primary">' + esc(t().add) + "</button> " +
      '<button type="button" id="exportBtn">' + esc(t().exportBtn) + "</button> " +
      '<label class="filebtn">' + esc(t().importBtn) +
      '<input id="importFile" type="file" accept="application/json,.json" hidden></label></p>' +
      '<div id="lmsg"></div></section>' +
      '<section class="card" style="margin-top:1rem"><p><strong>' + esc(t().totals) + ":</strong> " +
      N(totals.count, 0) + " " + esc(t().entries) + " · " + N(totals.heads, 0) + " " + esc(t().headsT) +
      " · " + N(totals.kg, 1) + " kg · " + esc(t().avgHead) + " " + N(totals.avgHeadKg, 2) + " kg</p>" +
      (log.length ? '<div id="entries">' + log.map(function (e, i) {
          return '<p class="entry">' + L(e.date) + " — " + N(e.heads, 0) + " " + esc(t().headsT) + ", " +
            N(e.kg, 1) + " kg" + (e.note ? " · " + esc(e.note) : "") +
            ' <button type="button" data-del="' + i + '">' + esc(t().del) + "</button></p>";
        }).join("") + "</div>"
        : '<p class="empty">' + esc(t().emptyLog) + "</p>") + "</section>";

    document.getElementById("add").addEventListener("click", function () {
      var v = C.validateLogEntry({ date: document.getElementById("ldate").value,
        heads: document.getElementById("lheads").value, kg: document.getElementById("lkg").value,
        note: document.getElementById("lnote").value }, todayISO());
      if (!v.ok) {
        var msgs = { date: t().errLogDate, "date-future": t().errLogDate, heads: t().errHeads, kg: t().errKg, note: t().errNote };
        document.getElementById("lmsg").innerHTML = v.errors.map(function (e) {
          return '<p class="err">' + L(msgs[e] || e) + "</p>"; }).join("");
        return;
      }
      log.push(v.entry); store.set("cabbage-log", log); viewLog();
    });
    Array.prototype.forEach.call(app.querySelectorAll("[data-del]"), function (b) {
      b.addEventListener("click", function () {
        log.splice(+b.getAttribute("data-del"), 1); store.set("cabbage-log", log); viewLog();
      });
    });
    document.getElementById("exportBtn").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(log, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "cabbage-harvest-log.json"; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    document.getElementById("importFile").addEventListener("change", function (ev) {
      var file = ev.target.files[0]; if (!file) return;
      file.text().then(function (text) {
        var data; try { data = JSON.parse(text); } catch (e) { data = null; }
        var v = data && C.validateImport(data, todayISO());
        if (!v || !v.ok) {
          document.getElementById("lmsg").innerHTML = '<p class="err">' + esc(t().importErr) + "</p>";
          return;
        }
        log = v.entries; store.set("cabbage-log", log); viewLog();
        document.getElementById("lmsg").innerHTML = "<p>" + esc(t().importOk) + "</p>";
      });
    });
  }

  function viewQuiz() {
    var best = store.get("cabbage-best", null);
    app.innerHTML = '<section class="card"><h3>' + L(t().quizH) + "</h3><p>" + L(t().quizNote) + "</p>" +
      (best == null ? "" : "<p>" + esc(t().best) + ": <strong>" + N(best, 0) + " / " + N(C.QUIZ.length, 0) + "</strong></p>") +
      "</section>" +
      C.QUIZ.map(function (q, qi) {
        return '<fieldset><legend>' + N(qi + 1, 0) + ". " + L(q[lang].q) + "</legend>" +
          q[lang].o.map(function (o, oi) {
            return '<label class="opt"><input type="radio" name="q' + qi + '" value="' + oi + '"> ' + L(o) + "</label>";
          }).join("") + '<p class="feedback" id="fb' + qi + '"></p></fieldset>';
      }).join("") +
      '<p><button type="button" id="check" class="primary">' + esc(t().checkScore) + '</button></p><p id="score"></p>';

    C.QUIZ.forEach(function (q, qi) {
      Array.prototype.forEach.call(app.querySelectorAll('input[name="q' + qi + '"]'), function (r) {
        r.addEventListener("change", function () {
          var fb = document.getElementById("fb" + qi);
          var ok = +r.value === q.a;
          fb.textContent = ok ? t().correct : t().wrong + " " + C.localise(q[lang].o[q.a], lang);
          fb.className = "feedback " + (ok ? "ok" : "err");
        });
      });
    });
    document.getElementById("check").addEventListener("click", function () {
      var answers = C.QUIZ.map(function (_, qi) {
        var sel = app.querySelector('input[name="q' + qi + '"]:checked');
        return sel ? +sel.value : -1;
      });
      var r = C.scoreQuiz(answers);
      var prev = store.get("cabbage-best", null);
      if (prev == null || r.score > prev) store.set("cabbage-best", r.score);
      document.getElementById("score").innerHTML = "<strong>" + esc(t().score) + ": " +
        N(r.score, 0) + " / " + N(r.total, 0) + "</strong> · " + esc(t().best) + ": " +
        N(Math.max(r.score, prev || 0), 0) + " / " + N(r.total, 0);
    });
  }

  var VIEWS = { guide: viewGuide, varieties: viewVarieties, planner: viewPlanner,
                kitchen: viewKitchen, log: viewLog, quiz: viewQuiz };
  function render() { renderChrome(); VIEWS[tab](); }

  document.getElementById("langBtn").addEventListener("click", function () {
    lang = lang === "en" ? "bn" : "en";
    store.set("cabbage-lang", lang);
    render();
  });
  render();
})();
