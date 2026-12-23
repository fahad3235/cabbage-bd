# Cabbage BD — বাঁধাকপি

An offline, bilingual (English / বাংলা) guide to cabbage in Bangladesh — verified
production figures with their sources shown, an honest note where two official
counts disagree, a field planner, a kitchen nutrition calculator, a harvest
log, and a quiz. Muse Project Factory run **#722** (2026-12-23, 13:00 slot).

## Problem

Cabbage is a major rabi (winter) vegetable in Bangladesh, but the numbers a
grower or student finds are scattered — and, for national production, the two
official counts (BBS vs DAE) disagree sharply for the same year. This app puts
the verified figures in one place, labels every figure with its source, flags
the disagreement instead of hiding it, and adds practical tools (spacing/yield
estimate, transplant-date check, nutrition scaling, harvest log) that work
fully offline in Bangla or English.

## Features

- **Guide** — 8 source-labelled fact cards: botanical identity and season;
  BBS 2024-25 production (636,000 t from ~21,853 ha, ~29.1 t/ha); the
  honest-numbers note (DAE via Prothom Alo: 14.33 lakh t from 44,000 ha — the
  two official counts disagree); BBS crop calendar; BARC FRG 2024 yield goal
  (90 t/ha) vs the BBS average; leading districts (Chattogram first,
  39,310 t, ~6.2%); varieties named in FRG 2024; USDA nutrition per 100 g.
- **Varieties** — 6 cards (green head, red, savoy, Atlas-70, K-K Cross,
  BARI Badhacopy-2) with type filter (all / green / red / savoy /
  hybrid-or-released), search by English, Bangla, or scientific name, and
  favourites persisted in `localStorage`. Generic types describe typical
  traits only; named varieties claim only that FRG 2024 names them — no
  invented yield claims.
- **Planner** — (i) yield estimator: land in decimal (1 decimal = 40.47 m²),
  row and plant spacing, average head weight → plant count, expected kg, kg
  per decimal, t/ha, with BBS-average and FRG-goal reference bands, all
  labelled estimates, with inline validation; (ii) transplant-date checker:
  days from today, whether the date falls in the BBS main transplanting
  window (late Oct–mid Nov) or main harvest window (early Jan–early Mar),
  and a typical 60–90 day harvest range, labelled typical guidance.
- **Kitchen** — nutrition calculator scaling USDA FoodData Central values
  (raw cabbage FDC 169975; red cabbage FDC 169977 for vitamin C and K) for
  1–5,000 g, plus 4 storage/preparation tip cards labelled typical guidance.
- **Harvest log** — entries (date, heads 1–100,000, total kg, note) stored in
  `localStorage`, with future dates rejected, list/delete, totals with
  average head weight, JSON export/import with validation, and an empty state.
- **Quiz** — 8 bilingual questions drawn only from the Guide's verified
  facts, instant feedback per answer, best score persisted.
- **Bilingual throughout** — EN/বাংলা toggle persisted in `localStorage`,
  Bengali digits in Bangla mode, responsive down to 390 px with no
  horizontal overflow, zero network requests, no external assets, fonts, or CDN.

## Stack

Plain HTML, CSS, and vanilla JavaScript. No build step, no dependencies.
Pure logic and data live in `js/core.js` (UMD, so Node can `require()` it for
tests); the UI is in `js/app.js`; styles in `css/style.css`; `index.html` is
the shell.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

No install. Either open `index.html` directly in a browser, or serve the
folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Testing

```bash
node tests/unit.test.js   # pure-logic tests (yield, nutrition, dates, log, quiz, digits)
node tests/smoke.js       # headless-Chromium smoke at 1280px and 390px (needs a
                          # Playwright chromium_headless_shell in ~/.cache/ms-playwright)
```

See `TEST_RESULTS.md` for the recorded results of the delivery run.

## Deployment

Static site — deploy as-is to GitHub Pages (publish the repository root) or
any static host. No environment variables, no secrets, no server code.

## Limitations

- Figures are only as current as their sources (BBS Yearbook of Agricultural
  Statistics 2025, BARC FRG 2024, USDA FoodData Central entries cited on the
  cards). National totals should be read with the BBS-vs-DAE disagreement in
  mind — the app shows both counts rather than picking one.
- Planner outputs are estimates from your spacing and head-weight inputs;
  reference bands are conversions of the BBS average and FRG goal, not
  predictions for a specific field. Date windows read "late October–mid
  November" as 21 Oct–15 Nov and "early January–early March" as 1 Jan–10 Mar.
- Red-cabbage nutrition in this source set covers only vitamin C and K, so
  the calculator shows only those two for red cabbage.
- The harvest log lives in one browser's `localStorage`; use JSON export to
  move or back it up. No prices, no medical claims, no accounts.

## Sources

- BBS, *Yearbook of Agricultural Statistics 2025* (2024-25 production, area,
  district table, crop calendar).
- DAE figures as reported by *Prothom Alo* (2024-25: 14.33 lakh tonnes from
  44,000 ha).
- BARC, *Fertilizer Recommendation Guide 2024* (90 t/ha yield goal; named
  varieties K-K Cross, Atlas-70, BARI Badhacopy-2 and hybrids).
- USDA FoodData Central: raw cabbage FDC 169975; red cabbage FDC 169977
  (per-100 g values shown in the app).

## Status

Complete local build for Muse Project Factory run #722 (2026-12-23).
Unit and smoke suites pass — see `TEST_RESULTS.md`. Publication (GitHub repo
+ Pages) is handled by the factory parent run.
