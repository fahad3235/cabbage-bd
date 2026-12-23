# Test Results — Cabbage BD (run #722)

Date: 2026-12-23 (Asia/Dhaka). Run from the project root
(`~/workspace/muse-project-factory/builds/cabbage-bd/`).

## Unit tests

Command: `node tests/unit.test.js`
Result: **67/67 unit tests passed**, exit code 0.

Coverage: Bengali digit conversion and number formatting; verified-data
shape (8 sourced bilingual fact cards, 6 varieties, 4 tips, 8 quiz
questions); variety filter/search (EN, বাংলা, scientific name); yield
estimate arithmetic (10 decimal, 60×45 cm, 1.2 kg heads → 1,498 plants,
1,797.6 kg, 179.76 kg/decimal) and range validation; BBS/FRG reference-band
conversions; transplant/harvest date-window checks and 60–90 day harvest
range; USDA nutrition scaling (raw and red) and gram-range validation;
harvest-log validation (future dates, heads/kg bounds, note length), totals,
and JSON import validation; quiz scoring.

## Smoke tests

Command: `node tests/smoke.js`
Result: **58/58 smoke tests passed** (29 checks × 2 viewport widths:
1280 px and 390 px), exit code 0.

Mechanism: headless Chromium (`chromium_headless_shell` from
`~/.cache/ms-playwright`) driven over CDP against `file://…/index.html`,
the same approach as brinjal-bd's smoke test.

Checks per width: title; 6 tabs; 8 fact cards incl. the honest-numbers
(14.33 lakh t) card; no horizontal overflow; 6 variety cards; variety
search and hybrid/released filter; favourite persisted; planner calculation
(1,498 plants) and validation error; date checker output; kitchen
calculation (36.60 mg vitamin C at 100 g) and validation error; 4 tip cards;
empty-log state; log add persisted with totals; 32 quiz options, instant
feedback, score, best score persisted; বাংলা toggle with Bengali digits and
persisted language; no overflow in Bangla mode; **0 page errors**;
**0 network requests**.

## Repairs

None needed — both suites passed on the first run.
