# test cases

Start the server with `npm start` and open `http://127.0.0.1:3000`. Use the unmodified `sql/sample.sql` dataset, the default sort (`Default order`), and refresh before each case.

These five procedures are designed for a human tester. The fields below are currently populated with **automated Playwright results** from [qa/execution.md](qa/execution.md) (explicitly labeled as automated, not manual). Replace them with your own observations when you execute the steps manually.

## 1. TC01 — Open the directory

- **Preconditions:** Server is running at `http://127.0.0.1:3000`. Browser storage is empty or reset. Default sort is selected.
- **Inputs:** None.
- **Actions:**
  1. In a separate tab or Postman, send `GET http://127.0.0.1:3000/api/providers` and note the ten returned records in ID order.
  2. Open `http://127.0.0.1:3000/#providers` in the browser.
  3. Scroll through all provider cards and compare each card's name, category, city, and starting price against the API response.
- **Expected result:** `GET /api/providers` returns HTTP `200` and a bare JSON array of 10 distinct IDs (1–10). The page shows `10 results` and all 10 cards in default API order, from `Spark & Shine` (ID 1) to `Woodline` (ID 10), with matching names, categories, cities, and INR starting prices.
- **Actual result:** 10 results displayed; names, categories, cities, and INR prices match `GET /api/providers` order (IDs 1–10).
- **Status:** PASS 
  
## 2. TC02 — Search with padded mixed-case city

- **Preconditions:** On `#providers` with default sort and `All categories` selected.
- **Inputs:** Search text `  MySuRu  ` (two leading spaces and two trailing spaces).
- **Actions:**
  1. Confirm the search box is empty and `All categories` is selected.
  2. Paste `  MySuRu  ` (including both leading and trailing spaces) into the search box.
  3. Inspect the displayed cards and live result count.
- **Expected result:** Exactly `Volt Works`, `Chill Point`, and `Fresh Floor` appear. The live result count reads `3 results`. No additional `/api/providers` request is sent when typing or pasting.
- **Actual result:**  Returned `Volt Works`, `Chill Point`, `Fresh Floor` (`3 results`).
- **Status:** PASS 
  
## 3. TC03 — Filter by category only

- **Preconditions:** On `#providers` with default sort.
- **Inputs:** Search text empty (`""`); category `Cleaning`.
- **Actions:**
  1. Clear the search box completely.
  2. Open the Category dropdown and select `Cleaning`.
  3. Inspect the displayed cards and live result count.
- **Expected result:** Only `Spark & Shine` and `Fresh Floor` appear. The live result count reads `2 results`.
- **Actual result:**  Returned `Spark & Shine`, `Fresh Floor` (`2 results`).
- **Status:** PASS 
  
## 4. TC04 — Combine city search and category

- **Preconditions:** On `#providers` with default sort.
- **Inputs:** Search text `Mysuru`; category `Cleaning`.
- **Actions:**
  1. Enter `Mysuru` in the search box.
  2. Select `Cleaning` from the Category dropdown.
  3. Inspect the displayed cards and live result count.
- **Expected result:** Only `Fresh Floor` appears. The live result count reads `1 result` (singular).
- **Actual result:**  Returned `Fresh Floor` alone with live count `"1 result"`.
- **Status:** PASS 
  
## 5. TC05 — Empty state and reset

- **Preconditions:** On `#providers` with default sort.
- **Inputs:** Search text `zzzx`; category `Cleaning`.
- **Actions:**
  1. Select `Cleaning` in the Category dropdown.
  2. Enter `zzzx` in the search box.
  3. Confirm zero cards and the empty-state message appear.
  4. Click the `Reset filters` (or inline `Reset`) button.
  5. Inspect both filter controls, the live count, and the provider grid.
- **Expected result:** Before reset, `0 results` and the `No matching providers` message appear with zero cards. After reset, the search input is empty, the Category dropdown returns to `All categories`, the live count reads `10 results`, and all 10 provider cards are displayed in default order.
- **Actual result:**  Zero cards and empty state shown before reset; Reset cleared both controls and restored all 10 cards.
- **Status:** PASS 
  
---

## BUG-01 — Leading and trailing spaces around a city hide matching providers

- **ID:** BUG-01
- **Severity:** Medium. Pasting a valid city name with surrounding spaces hides every matching result. Manually removing spaces acts as a workaround.
- **Original environment:** Chromium 143, local production build, original sample database.
- **Steps to reproduce:**
  1. Open the directory with `All categories` selected.
  2. Search for `Mysuru` and note the three matching providers.
  3. Replace the search text by pasting `  MySuRu  ` (two spaces before and two spaces after).
- **Expected behaviour:** Both `Mysuru` and `  MySuRu  ` return the same three providers (`Volt Works`, `Chill Point`, and `Fresh Floor`).
- **Observed behaviour before fix:** The padded search returned zero cards. Reproduced in the local browser prior to the fix.
- **Root cause:** The search comparison converted case to lowercase but retained leading and trailing whitespace instead of trimming the input.
- **Fix:** Normalize the search term with `String(search ?? '').trim().toLowerCase()` in `src/filter.js`.
- **Status:** Fixed and retested.
- **Regression evidence:**
  - Node test `BUG-01: pasted spaces and mixed case do not hide Mysuru results` in `tests/providers.test.js` verifies `'  MySuRu  '` returns `['Volt Works', 'Chill Point', 'Fresh Floor']` and `'   '` returns all 10 providers.
  - Automated Playwright test `TC02` in `qa/run-ui.mjs` retests pasting `'  MySuRu  '` in the live production build (see `qa/execution.md`).

---

## Automated test results (summary)

> These entries summarize automated runs separately from manual human verification (see the `Automated — Playwright` labels on `TC01`–`TC05` above).

| Suite | Command | Date | Result | Details |
| --- | --- | --- | --- | --- |
| Node unit & API tests | `npm test` | 2026-12-27 | PASS (5/5, 0 failures) | API contract & JSON 404, SQL city-grouping count, immutable filter/sort logic, `BUG-01` whitespace search, and `localStorage` integer-ID persistence/recovery in [tests/providers.test.js](tests/providers.test.js). |
| SQL city aggregation check | `npm run counts` | 2026-12-27 | PASS (total = 10) | Bengaluru (4), Mysuru (3), Hubballi (2), Mangaluru (1) — matches `GET /api/providers` count. |
| Playwright automated UI | `npm run test:ui` | 2026-12-27T04:53:06.585Z | PASS (18/18, 0 failures) | TC01–TC05 (5/5 PASS) and ADD-01–ADD-13 (13/13 PASS) across Chromium 122.0.6261.112 on Node v22.23.1 (win32 x64) and viewports 1920×1080 down to 320×720. Full report and screenshots in [qa/execution.md](qa/execution.md). |

### Breakdown of automated Playwright UI checks

- **TC01–TC05 (automated mirror of manual cases):** all **PASS** — initial 10 ordered records, padded `"  MySuRu  "` search (3 results), `Cleaning` filter (2 results), `Mysuru` + `Cleaning` (1 result), and `zzzx` empty state + reset.
- **Additional checks (`ADD-01`–`ADD-13`):** all **PASS** — brand splash rules, 3D homepage fold/CTA/carousel/hotspot routing, hash routing & Back, sorting, `localStorage` persistence & malformed-storage recovery, native `<dialog>` focus return & Contact preselection, Contact form validation (required phone, optional email, no persistence/writes), HTTP 500 error & retry recovery, zero API calls while filtering & zero write requests, WebGL SVG fallback & mobile drawer, zero horizontal overflow across 6 viewports, loading transition & custom 404 views (`/unavailable-page`, `#unknown-section`, JSON `/api/missing`), and zero page/console errors.

See [qa/execution.md](qa/execution.md) for per-case observed results and captured screenshots under `qa/screenshots/`.

