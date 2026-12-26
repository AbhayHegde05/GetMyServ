# GetMyServ — Service Providers

A compact, searchable directory of ten fictional home-service providers built for the GetMyServ Full-Stack Developer Intern assessment. The frontend uses React, Vite and plain CSS with a locally bundled typeface (`Plus Jakarta Sans`) and outline icons (`lucide-react`). Express serves both the built frontend and the JSON API on a single port, backed by an in-memory `node:sqlite` table populated from `sql/sample.sql` at startup.

No sign-in, onboarding, external database, API keys, email service or real personal data are required.

## Quick start (Windows PowerShell)

Use Node.js 24 LTS (also compatible with Node.js 22.13+ where `node:sqlite` is built in) and npm. From the folder containing `package.json`:

```powershell
npm ci
npm start
```

Open `http://127.0.0.1:3000` in your browser. Press `Ctrl+C` to stop the server. Restart `npm start` after editing source files.

To bind a different host or port:

```powershell
$env:HOST = "127.0.0.1"
$env:PORT = "3001"
npm start
```

## Available commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install exact dependencies from `package-lock.json` |
| `npm run build` | Build the React frontend into `dist/` |
| `npm start` | Build `dist/` and start Express + SQLite at `http://127.0.0.1:3000` |
| `npm test` | Run Node.js API, SQL, filter, immutability, BUG-01, and storage tests |
| `npm run counts` | Execute `sql/providers-by-city.sql` against the seeded SQLite database |
| `npm run test:ui` | Run Playwright browser automation (`qa/run-ui.mjs`) and write `qa/execution.md` |

### Browser setup for `npm run test:ui`

`npm run test:ui` uses `playwright-core` with an installed Chromium-based browser (no large bundled browser download is required). It automatically checks standard Chrome and Edge locations on Windows, macOS and Linux.

If Chrome is installed in a custom location, set `CHROME_PATH` before running:

```powershell
$env:CHROME_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"
npm run build
npm run test:ui
```

## Navigation

Hash routes work with page refreshes, deep links and browser Back/Forward using the same Express server:

- `#home` — Compact introduction (`Home services, close to you.`) with a local SVG neighbourhood illustration, followed immediately by the searchable directory and first cards. A restrained 650 ms brand splash appears only on the first direct home visit in a tab (skipped for direct section links, reduced motion, and repeat visits; click, key press or focus dismisses it immediately).
- `#providers` — Goes straight to the directory without the introduction panel.
- `#saved` — Displays providers saved in `localStorage` as an array of integer IDs only (safely recovers from malformed or blocked storage).
- `#contact` — Demonstration enquiry form with client-side validation and **Preview enquiry** only. Preselects a provider when opened from the details dialog. Clears stale previews on edit. Sends, logs and persists nothing.

## Architecture

```text
app.js                         Express app factory (API routes + static dist/)
server.js                      HTTP entrypoint with HOST and PORT support
database.js                    In-memory node:sqlite initializer using sql/sample.sql
counts.js                      CLI runner for sql/providers-by-city.sql
sql/
  sample.sql                   Single source of truth for schema and 10 fictional fixtures
  providers-by-city.sql        GROUP BY city aggregation query
src/
  main.jsx                     React mount + local font & stylesheet imports
  App.jsx                      Hash routing, splash state, API load, directory layout
  filter.js                    Immutable trim/lowercase search, category AND, and sort helpers
  storage.js                   Safe localStorage (saved IDs) and sessionStorage (splash flag)
  style.css                    Plain CSS design tokens and responsive rules (320 px–1366 px)
  neighbourhood.svg            Original locally stored SVG neighbourhood illustration
  components/
    Header.jsx                 Sticky white header with brand mark and aria-current nav
    SplashScreen.jsx           Restrained 650 ms first-visit brand splash
    ProviderCard.jsx           Service card with icon, rating, INR price, Save & View details
    ProviderDialog.jsx         Native <dialog> with Escape, close control and focus return
    ContactView.jsx            Validated fictional enquiry preview (no network writes)
postman/
  GetMyServ.postman_collection.json   Importable collection (baseUrl, 2 requests, 7 checks)
tests/
  providers.test.js            Node test suite (API, SQL, filter, immutability, BUG-01, storage)
qa/
  run-ui.mjs                   Playwright UI verification script (TC01–TC05 + extra checks)
  execution.md                 Latest automated run report and environment details
  screenshots/                 Captured screenshots across 1366, 768, 393 and 320 px
TESTING.md                     Five manual test procedures (blank actuals) and BUG-01 report
```

## API contract

| Method & path | Status | Response |
| --- | --- | --- |
| `GET /api/providers` | `200 OK` | Bare JSON array of 10 distinct provider objects ordered by `id` |
| `GET /api/missing` (any unknown `/api/*` path) | `404 Not Found` | `{"error":"Unknown endpoint"}` |

No query parameters, request body, authentication or write endpoints are used.

Each provider object contains: `id`, `name`, `category`, `city`, `rating`, `reviews`, `price` (whole INR) and `description`.

## SQL query

`sql/providers-by-city.sql`:

```sql
SELECT city, COUNT(*) AS provider_count
FROM providers
GROUP BY city
ORDER BY provider_count DESC, city ASC;
```

Expected output from `npm run counts` (total = 10, matching `GET /api/providers` length):

- Bengaluru: `4`
- Mysuru: `3`
- Hubballi: `2`
- Mangaluru: `1`

## Test records and Postman

- Manual procedures and `BUG-01` history: [TESTING.md](TESTING.md)
- Latest automated Playwright run: [qa/execution.md](qa/execution.md)
- Postman collection: [postman/GetMyServ.postman_collection.json](postman/GetMyServ.postman_collection.json) (uses `baseUrl = http://127.0.0.1:3000`, includes `List all providers` and `Unknown API route` with 7 test assertions covering status, JSON, array length, unique IDs, required fields, 404 and error text).

## Known limits

- The SQLite database runs in memory and resets to the 10 seeded fixtures on every restart.
- Filtering and sorting run client-side on the immutable fetched array. For a large production catalogue, move filtering, sorting and pagination into the API backed by a persistent indexed database.
- All provider listings, ratings, review counts and starting prices are fictional sample data. Availability and bookings are not implemented.
- The Contact form previews an enquiry in-browser only; no email or backend submission exists.
- The `ExperimentalWarning: SQLite` message appears on Node.js 22.x and 24.x because `node:sqlite` emits an experimental runtime notice.

## AI assistance disclosure

- Initial version: OpenAI ChatGPT (Codex) generated the initial implementation, sample fixtures, original styling, SQL, baseline tests, Postman collection and documentation, and identified and fixed the whitespace search bug (`BUG-01`).
- Current update: Antigravity (Gemini) updated the app to the calm green/sage design system, original SVG neighbourhood illustration, `#home`/`#providers`/`#saved`/`#contact` hash routing, restrained first-visit brand splash, `localStorage` integer-ID persistence with malformed-storage recovery, native dialog focus return, validated preview-only Contact view, `HOST`/`PORT` support, expanded Node tests, `qa/run-ui.mjs` Playwright automation, `qa/execution.md`, and updated documentation.
