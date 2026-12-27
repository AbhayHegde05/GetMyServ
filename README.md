# GetMyServ — Service Providers

A full-stack home-services discovery web application built for the **GetMyServ Full-Stack Developer Intern** assessment. It pairs an interactive Three.js cutaway miniature house landing experience with a dedicated, searchable directory of ten fictional service providers across six categories and four Karnataka cities.

The frontend uses **React 19**, **Vite 7**, **Three.js**, modular plain CSS, locally bundled typography (`Plus Jakarta Sans Variable` and `Instrument Serif`), and `lucide-react` outline icons. The backend uses **Express 5** and Node's built-in in-memory **`node:sqlite`**, seeded from `sql/sample.sql` at startup, serving both the built frontend and JSON API on a single port.

No sign-in, onboarding, external database, API keys, email service, or real personal data are required.

## Links

- **Live deployment (Render):** [https://getmyserv.onrender.com/](https://getmyserv.onrender.com/)
- **GitHub repository:** [https://github.com/AbhayHegde05/GetMyServ](https://github.com/AbhayHegde05/GetMyServ)

## Key features

- **Interactive 3D miniature house (`#home`):** Lazy-loaded orthographic Three.js two-story cutaway home with procedural canvas textures (oak flooring, ceramic tile, woven rug), studio `RoomEnvironment` lighting, soft PCF shadows, gentle pointer parallax, projected HTML room tooltips, and `IntersectionObserver` / tab-visibility pausing.
- **Six interactive service hotspots & micro-animations:** Hovering, focusing, or clicking a room on the 3D model or the accessible hotspot button strip highlights its service and triggers room-specific animations (`Cleaning` lift, `Electrical` lamp glow, `Plumbing` faucet droplet, `Carpentry` sliding drawer & stool, `AC Repair` vent flap & airflow ribbons, `Painting` gliding roller), then opens `#providers` pre-filtered to that category.
- **Graceful isometric SVG fallback:** Renders `MiniatureHouseFallback` while the 3D chunk lazy-loads and automatically falls back if WebGL is unavailable, fails to initialize, or loses context.
- **Editorial service carousel & guided story:** Horizontal scroll-snap `ServiceCarousel` (with mouse drag, keyboard arrow keys, and prev/next buttons) and an interactive 3-step `HowItWorks` section (`Discover`, `Compare`, `Save`).
- **Dedicated searchable directory (`#providers`):** Client-side search across name, city, and category (whitespace-trimmed and case-insensitive), category AND-filter, sorting (`Default order`, `Highest rated`, `Lowest price`), live result count (`aria-live`), skeleton shimmer loading state, error/retry UI, and instant reset.
- **Shortlist persistence (`#saved`):** Saves provider IDs in `localStorage` (`getmyserv.savedProviderIds`) as a deduplicated array of positive integers only, with safe recovery from malformed JSON, unexpected shapes, or blocked storage.
- **Native details dialog:** Uses `<dialog>` with `Escape`/backdrop/close dismissal, focus return to the triggering button, save toggle, and direct handoff to preselect the provider on `#contact`.
- **Preview-only enquiry form (`#contact`):** Client-side validation requiring provider, name, **phone number** (10–15 digits), and message (with live 500-character counter); email is optional and validated when provided. Renders an in-browser preview only and clears stale previews on edit.
- **Navigation, transitions & 404 handling:** Sticky scrolled-state header with `aria-current="page"`, live saved-count badge, responsive mobile drawer, subtle top progress bar, `document.startViewTransition` route transitions (respecting `prefers-reduced-motion`), and a custom `Page not available` view for both unknown hash routes and unavailable server paths (HTTP `404`).

## Quick start (Windows PowerShell)

Use **Node.js 24 LTS** (compatible with **Node.js 22.13+**, where `node:sqlite` is built in) and npm. From the folder containing `package.json`:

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
| `npm run build` | Build the React + Three.js frontend into `dist/` |
| `npm start` | Build `dist/` and start Express + SQLite at `http://127.0.0.1:3000` |
| `npm test` | Run Node.js unit, API, SQL, filter, immutability, `BUG-01`, and storage tests |
| `npm run counts` | Execute `sql/providers-by-city.sql` against the seeded SQLite database |
| `npm run test:ui` | Run Playwright browser automation (`qa/run-ui.mjs`) and update `qa/execution.md` |

### Browser setup for `npm run test:ui`

`npm run test:ui` uses `playwright-core` with an installed Chromium-based browser (no bundled browser download required). It automatically checks standard Chrome and Edge locations on Windows, macOS, and Linux.

If Chrome is installed in a custom location, set `CHROME_PATH` before running:

```powershell
$env:CHROME_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"
npm run build
npm run test:ui
```

## Navigation & routes

Hash routes work with page refreshes, deep links, and browser Back/Forward via the same Express server:

- `#home` — Editorial hero with the interactive Three.js cutaway miniature house (and SVG fallback), six room hotspot triggers, horizontal `ServiceCarousel`, interactive 3-step `HowItWorks` section, and closing CTA. Does not duplicate the provider grid. A brief architectural line-drawing splash (fading at `1500 ms`, removed at `1920 ms`) plays only on the first direct home visit in a tab (`sessionStorage` key `getmyserv.splashSeen`) and is skipped for repeat visits, direct section links, unknown paths, and `prefers-reduced-motion: reduce`; click, pointer down, key press, or focus dismisses it immediately.
- `#providers` — Dedicated searchable, filterable, and sortable provider directory.
- `#saved` — Displays shortlisted providers matched from `localStorage` integer IDs.
- `#contact` — Demonstration enquiry form with required phone number, optional email, client-side validation, and **Preview enquiry** only. Sends, logs, and persists nothing.
- Unknown `#hash` or server path (e.g. `/unavailable-page`) — Renders the custom `NotFoundView` (`Page not available`), returning HTTP `404` for unavailable server routes instead of Express's default `Cannot GET`.

## Tech stack & dependencies

From `package.json` (`"type": "module"`, `"engines": { "node": ">=22.13.0" }`):

- **UI & build:** `react` (`19.3.1`), `react-dom` (`19.3.1`), `vite` (`7.3.8`)
- **3D & icons:** `three` (`^0.188.0`), `lucide-react` (`0.468.0`)
- **Self-hosted fonts:** `@fontsource-variable/plus-jakarta-sans` (`6.0.0`), `@fontsource/instrument-serif` (`^6.0.0`)
- **Server & database:** `express` (`5.3.0`), built-in `node:sqlite` (in-memory)
- **Testing & automation:** built-in `node:test`, `playwright-core` (`^1.66.1`, devDependency)

## Architecture & project structure

```text
app.js                         Express app factory (API routes, static dist/, SPA 404 handler)
server.js                      HTTP entrypoint with HOST/PORT validation and graceful shutdown
database.js                    In-memory node:sqlite initializer seeded from sql/sample.sql
counts.js                      CLI runner for sql/providers-by-city.sql
index.html                     HTML shell with inline SVG favicon and title
sql/
  sample.sql                   Schema and 10 fictional provider fixtures (single source of truth)
  providers-by-city.sql        GROUP BY city aggregation query
src/
  main.jsx                     React mount + local font & stylesheet imports
  App.jsx                      Hash/path routing, splash, API fetch, filters, dialogs, transitions
  filter.js                    Immutable trim/lowercase search, category AND, and sort helpers
  storage.js                   Safe localStorage (saved IDs) and sessionStorage (splash flag)
  style.css                    Entry stylesheet importing modular layers from src/styles/
  styles/
    tokens.css                 Design tokens (porcelain, forest green, sage, terracotta, type, motion)
    base.css                   Reset, typography, focus styles, buttons, motion preferences
    layout.css                 Header, mobile drawer, footer, splash, loading bar, 404 view
    home.css                   Hero, 3D stage, tooltip, hotspot strip, carousel, how-it-works, CTA
    directory.css              Controls bar, provider cards, dialog, contact form, states
  data/
    services.js                Metadata for the 6 service categories matching sql/sample.sql
  components/
    layout/
      Header.jsx               Sticky header with aria-current nav, saved badge, mobile drawer
      Footer.jsx               Brand mark, navigation links, fictional-data notice
      SplashScreen.jsx         First-visit architectural SVG line-drawing intro
    home/
      HomeView.jsx             Hero, lazy-loaded 3D stage + hotspot strip, carousel, story, CTA
      ServiceCarousel.jsx      CSS scroll-snap carousel with drag, keyboard, and button controls
      HowItWorks.jsx           Interactive 3-step Discover / Compare / Save section
    three/
      MiniatureHouse.jsx       Orthographic Three.js viewer, raycasting, parallax, tooltip, WebGL guard
      houseBuilder.js          Procedural 2-story cutaway geometry, canvas textures, animation refs
    illustrations/
      MiniatureHouseFallback.jsx   Interactive isometric SVG fallback for lazy-load & no-WebGL states
      ServiceIllustration.jsx      Custom soft-shaded SVGs for all 6 categories (2 variants each)
      EditorialIllustrations.jsx   HowItWorks, Contact, Empty, Error, Closing CTA, and 404 SVGs
    providers/
      ProviderCard.jsx         Card with illustration, rating, INR price, Save, and View details
      ProviderDialog.jsx       Native <dialog> with Escape/backdrop close, focus return, Contact CTA
    contact/
      ContactView.jsx          Validated preview-only enquiry form (required phone, optional email)
    shared/
      BrandMark.jsx            Inline SVG brand emblem
      LoadingTransition.jsx    Top progress hairline + architectural loading indicator
      NotFoundView.jsx         Custom editorial 404 / "Page not available" view
postman/
  GetMyServ.postman_collection.json   Importable collection (2 requests, 7 assertions)
tests/
  providers.test.js            Node test suite (API, SQL, filter, immutability, BUG-01, storage)
qa/
  run-ui.mjs                   Playwright UI verification script (TC01–TC05 + ADD-01–ADD-13)
  execution.md                 Latest automated Playwright report and environment details
  screenshots/                 Captured screenshots across 1366, 768, 393, and 320 px viewports
TESTING.md                     Five test case procedures, BUG-01 report, and automated summary
```

## API contract

| Method & path | Status | Response |
| --- | --- | --- |
| `GET /api/providers` | `200 OK` | Bare JSON array of 10 distinct provider objects ordered by `id` |
| `GET /api/missing` (any unknown `/api/*` path) | `404 Not Found` | `{"error":"Unknown endpoint"}` |
| `GET`/`HEAD` missing `/assets/*` | `404 Not Found` | Plain text: `Asset not found` |
| `GET`/`HEAD` unknown non-API page route | `404 Not Found` | Serves `dist/index.html` so the app displays `NotFoundView` |

No query parameters, request body, authentication, or write endpoints are used. Express disables the `x-powered-by` header (`app.disable('x-powered-by')`).

Each provider object contains: `id`, `name`, `category`, `city`, `rating`, `reviews`, `price` (whole INR), and `description`.

## SQL query

`sql/providers-by-city.sql`:

```sql
SELECT city, COUNT(*) AS provider_count
FROM providers
GROUP BY city
ORDER BY provider_count DESC, city ASC;
```

Verified output from `npm run counts` (total = `10`, matching `GET /api/providers` length):

- Bengaluru: `4`
- Mysuru: `3`
- Hubballi: `2`
- Mangaluru: `1`

## Testing & verification

| Suite | Command | Latest result | Notes |
| --- | --- | --- | --- |
| Node unit & API tests | `npm test` | **PASS (5/5, 0 failures)** | Verified on Node `v22.23.1`: API contract & JSON 404, SQL city grouping, immutable filter/sort logic, `BUG-01` whitespace search, and `localStorage`/session storage recovery ([tests/providers.test.js](tests/providers.test.js)). |
| SQL city aggregation | `npm run counts` | **PASS (total = 10)** | Verified on Node `v22.23.1`: `4 + 3 + 2 + 1 = 10`. |
| Playwright UI automation | `npm run test:ui` | **PASS (18/18, 0 failures)** | Recorded in [qa/execution.md](qa/execution.md) (`2026-12-27T04:53:06.585Z`, Chromium `122.0.6261.112`, Node `v22.23.1`, win32 x64): `TC01`–`TC05` (5/5) and `ADD-01`–`ADD-13` (13/13) across viewports `1920×1080`, `1366×768`, `1366×900`, `768×1024`, `393×852`, and `320×720`, with zero uncaught page or console errors. |

- **Manual test cases & `BUG-01` report:** [TESTING.md](TESTING.md) documents `TC01`–`TC05` and the whitespace search defect (`BUG-01` — fixed via `String(search ?? '').trim().toLowerCase()` in `src/filter.js`). Note that `TESTING.md` currently displays the **automated Playwright observations** in the `Actual result` / `Status` fields rather than a separate human manual sign-off.
- **Automated Playwright report & screenshots:** [qa/execution.md](qa/execution.md) and `qa/screenshots/` cover splash rules, 3D homepage fold/CTA/carousel/hotspots, WebGL-disabled SVG fallback, mobile drawer, hash routing & Back, sorting, `localStorage` persistence & malformed-storage recovery, dialog focus return & Contact preselection, Contact validation (required phone, optional email, no writes/persistence), HTTP 500 error & retry, zero API calls while filtering, loading transition, custom 404 routes, and responsive layout checks.
- **Postman collection:** [postman/GetMyServ.postman_collection.json](postman/GetMyServ.postman_collection.json) includes `List all providers` and `Unknown API route` with **7 assertions** (status `200`, JSON, array length `10`, unique IDs, required keys, status `404`, and `{"error":"Unknown endpoint"}`). Its `baseUrl` variable defaults to `https://getmyserv.onrender.com/` (override to `http://127.0.0.1:3000` without a trailing slash when testing locally; remove any trailing slash before sending if needed).

## Known limitations

- The SQLite database runs in memory and resets to the 10 seeded fixtures on every server restart.
- Filtering and sorting run client-side on the immutable fetched array. For a large production catalogue, move filtering, sorting, and pagination into the API backed by a persistent indexed database.
- All provider listings, ratings, review counts, and starting prices are fictional sample data. Availability, bookings, and verified reviews are not implemented.
- The Contact form previews an enquiry in-browser only; no email or backend submission exists.
- The interactive 3D house relies on WebGL; when WebGL is unavailable, fails to initialize, or loses context, the app seamlessly displays the static isometric SVG fallback (`MiniatureHouseFallback`).
- In `postman/GetMyServ.postman_collection.json`, the default `baseUrl` variable includes a trailing slash (`https://getmyserv.onrender.com/`), which produces `//api/providers` unless trimmed by the client or overridden locally.
- Node.js 22.x and 24.x emit `ExperimentalWarning: SQLite` at startup because `node:sqlite` carries an experimental runtime notice.

## AI assistance disclosure

- **Initial version:** OpenAI ChatGPT (Codex) generated the initial implementation, sample fixtures, original styling, SQL, baseline tests, Postman collection, and documentation, and identified and fixed the whitespace search bug (`BUG-01`).
- **UI redesign & current architecture:** Antigravity (Gemini) updated the application with the calm porcelain/green/sage/terracotta design system, modular CSS tokens, local typography, `#home`/`#providers`/`#saved`/`#contact` hash routing, first-visit brand splash, `localStorage` integer-ID persistence with recovery, native `<dialog>` focus return, preview-only Contact form (with required phone and optional email validation), the interactive Three.js cutaway miniature house (`MiniatureHouse.jsx` and `houseBuilder.js`), isometric SVG fallback (`MiniatureHouseFallback.jsx`), horizontal service carousel, interactive `HowItWorks` section, custom loading transitions and 404/page-not-found handler (`app.js` and `NotFoundView.jsx`), expanded Node tests, Playwright automation (`qa/run-ui.mjs` and `qa/execution.md`), and updated documentation including this `README.md`.
- **Repository publishing & deployment:** Committed and pushed to GitHub by the project owner, with the Postman collection `baseUrl` updated to the live Render deployment URL.
