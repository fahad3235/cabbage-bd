/* Cabbage BD unit tests — plain Node: node tests/unit.test.js */
"use strict";
const C = require("../js/core.js");
let pass = 0, fail = 0;
function ok(name, cond) { cond ? pass++ : fail++; console.log(cond ? "ok" : "FAIL", name); }
function near(name, got, want, eps) { ok(name + ` (${got} ≈ ${want})`, Math.abs(got - want) <= (eps || 0.01)); }

// digits / formatting
ok("bn digits", C.toBnDigits("2024-25") === "২০২৪-২৫");
ok("bn digits leaves text", C.toBnDigits("FDC 169975") === "FDC ১৬৯৯৭৫");
ok("fmt en thousands", C.fmt(636000, "en", 0) === "636,000");
ok("fmt bn thousands", C.fmt(636000, "bn", 0) === "৬৩৬,০০০");
ok("fmt decimals", C.fmt(29.14, "en", 1) === "29.1");
ok("fmt NaN dash", C.fmt("x", "en", 1) === "—");
ok("localise en passthrough", C.localise("90 t/ha", "en") === "90 t/ha");

// verified data shape
ok("8 facts", C.FACTS.length === 8);
ok("every fact sourced + bilingual", C.FACTS.every(f => f.source && f.en.body && f.bn.body));
ok("honest-numbers fact present", C.FACTS.some(f => f.id === "honest-numbers" && /14\.33/.test(f.en.body)));
ok("6 varieties", C.VARIETIES.length === 6);
ok("4 tips", C.TIPS.length === 4);
ok("8 quiz questions", C.QUIZ.length === 8);
ok("quiz answers in range", C.QUIZ.every(q => q.a >= 0 && q.a < 4 && q.en.o.length === 4 && q.bn.o.length === 4));

// variety filter/search
ok("filter all", C.filterVarieties("", "all").length === 6);
ok("filter red", C.filterVarieties("", "red").length === 1);
ok("filter hybrid/released", C.filterVarieties("", "hybrid").length === 3);
ok("search EN", C.filterVarieties("atlas", "all").length === 1);
ok("search BN", C.filterVarieties("লাল", "all").length === 1);
ok("search scientific", C.filterVarieties("sabauda", "all").length === 1);
ok("search no match", C.filterVarieties("zzzz", "all").length === 0);
ok("search+filter mismatch", C.filterVarieties("atlas", "red").length === 0);

// yield estimate: 10 decimal, 60x45 cm, 1.2 kg heads
const y = C.yieldEstimate({ decimal: 10, rowCm: 60, plantCm: 45, headKg: 1.2 });
ok("yield ok", y.ok === true);
near("yield area m2", y.areaM2, 404.7, 0.001);
ok("yield plants floor", y.plants === 1498);
near("yield total kg", y.totalKg, 1797.6, 0.001);
near("yield kg/decimal", y.kgPerDecimal, 179.76, 0.001);
near("yield t/ha", y.tonnesPerHa, 44.42, 0.01);
ok("yield rejects 0 land", !C.yieldEstimate({ decimal: 0, rowCm: 60, plantCm: 45, headKg: 1 }).ok);
ok("yield rejects tight rows", C.yieldEstimate({ decimal: 1, rowCm: 10, plantCm: 45, headKg: 1 }).errors.includes("rowCm"));
ok("yield rejects huge head", C.yieldEstimate({ decimal: 1, rowCm: 60, plantCm: 45, headKg: 99 }).errors.includes("headKg"));
ok("yield rejects NaN", !C.yieldEstimate({ decimal: "x", rowCm: 60, plantCm: 45, headKg: 1 }).ok);
near("BBS band kg/decimal", C.kgPerDecimalFromTHa(29.1), 117.77, 0.05);
near("FRG band kg/decimal", C.kgPerDecimalFromTHa(90), 364.23, 0.05);

// date windows (today fixed for determinism)
const d1 = C.dateWindow("2026-11-01", "2026-10-01");
ok("date ok", d1.ok && d1.daysFromToday === 31);
ok("Nov 1 in transplant window", d1.inTransplant === true && d1.inHarvest === false);
ok("harvest range 60-90d", d1.harvestFrom === "2026-12-31" && d1.harvestTo === "2027-01-30");
ok("Jan 15 in harvest window", C.dateWindow("2027-01-15", "2026-10-01").inHarvest === true);
ok("Jun 1 in neither", (() => { const r = C.dateWindow("2026-06-01", "2026-10-01"); return !r.inTransplant && !r.inHarvest; })());
ok("past date negative days", C.dateWindow("2026-09-01", "2026-10-01").daysFromToday === -30);
ok("bad date rejected", !C.dateWindow("2026-02-30", "2026-10-01").ok);
ok("garbage date rejected", !C.dateWindow("hello", "2026-10-01").ok);

// nutrition
const n100 = C.nutrition(100, "raw");
ok("nutrition 100g kcal", n100.ok && n100.values.kcal === 25);
near("nutrition 100g vitC", n100.values.vitC, 36.6, 0.001);
near("nutrition 250g protein", C.nutrition(250, "raw").values.protein, 3.2, 0.001);
near("nutrition red vitC 200g", C.nutrition(200, "red").values.vitC, 114, 0.001);
ok("red only vitC/vitK", Object.keys(C.nutrition(100, "red").values).length === 2);
ok("nutrition rejects 0g", !C.nutrition(0, "raw").ok);
ok("nutrition rejects 5001g", !C.nutrition(5001, "raw").ok);
ok("nutrition accepts 5000g", C.nutrition(5000, "raw").ok);

// log validation / totals / import
ok("log valid entry", C.validateLogEntry({ date: "2026-12-20", heads: 50, kg: 60, note: " ok " }, "2026-12-23").ok);
ok("log note trimmed", C.validateLogEntry({ date: "2026-12-20", heads: 50, kg: 60, note: " ok " }, "2026-12-23").entry.note === "ok");
ok("log future rejected", C.validateLogEntry({ date: "2027-01-01", heads: 1, kg: 1 }, "2026-12-23").errors.includes("date-future"));
ok("log heads 0 rejected", !C.validateLogEntry({ date: "2026-12-20", heads: 0, kg: 1 }, "2026-12-23").ok);
ok("log heads fractional rejected", !C.validateLogEntry({ date: "2026-12-20", heads: 1.5, kg: 1 }, "2026-12-23").ok);
ok("log heads cap", !C.validateLogEntry({ date: "2026-12-20", heads: 100001, kg: 1 }, "2026-12-23").ok);
ok("log kg 0 rejected", !C.validateLogEntry({ date: "2026-12-20", heads: 1, kg: 0 }, "2026-12-23").ok);
ok("log long note rejected", !C.validateLogEntry({ date: "2026-12-20", heads: 1, kg: 1, note: "x".repeat(201) }, "2026-12-23").ok);
const totals = C.logTotals([{ heads: 50, kg: 60 }, { heads: 30, kg: 30 }]);
ok("log totals", totals.count === 2 && totals.heads === 80 && totals.kg === 90);
near("log avg head", totals.avgHeadKg, 1.125, 0.001);
ok("log totals empty", C.logTotals([]).avgHeadKg === 0);
ok("import valid", C.validateImport([{ date: "2026-12-20", heads: 5, kg: 6, note: "" }], "2026-12-23").ok);
ok("import non-array rejected", !C.validateImport({ nope: 1 }, "2026-12-23").ok);
ok("import bad entry rejected", !C.validateImport([{ date: "2999-01-01", heads: 5, kg: 6 }], "2026-12-23").ok);

// quiz scoring
ok("quiz all correct", C.scoreQuiz(C.QUIZ.map(q => q.a)).score === 8);
ok("quiz none answered", C.scoreQuiz([]).score === 0);
ok("quiz total", C.scoreQuiz([]).total === 8);

console.log(`${pass}/${pass + fail} unit tests passed`);
process.exit(fail ? 1 : 0);
