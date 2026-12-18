# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page React 19 + TypeScript + Vite + Recharts site showing Vietnam's inflation rate (monthly since Dec 2002, yearly since 1980), in Vietnamese or English. The build produces **one self-contained file**, `dist/index.html` (via `vite-plugin-singlefile`), meant to be opened by double-click and to work offline. There is no backend and no runtime fetching: data is baked in at build time.

Requires Node.js 22.12+.

## Commands

- `npm run dev`: Vite dev server
- `npm run build`: `tsc --noEmit` type check, then `vite build` to `dist/index.html`
- `npm test`: Vitest, run once (`vitest run`)
- Single test: `npx vitest run -t "keeps the latest months"` (match by test name), or `npx vitest run src/lib/lib.test.ts`
- `npm run update-data`: download IMF data into `src/data/inflation.json`
- `npm run refresh`: `update-data` followed by `build`

There is no linter configured; `tsc` runs in strict mode with `noUnusedLocals`/`noUnusedParameters`, so unused code fails the build. The same commands exist as IntelliJ/WebStorm run configs in `.run/`.

## Architecture

**Data pipeline.** `scripts/update-data.mjs` fetches two IMF sources (monthly CPI year-over-year via the SDMX XML API; yearly averages via the WEO DataMapper JSON API), validates them (period format, finite numbers, no duplicates), rounds to 2 decimals, sorts oldest first, and writes `src/data/inflation.json` atomically through a temp file. Nothing is written if either download or validation fails, so the existing data is kept. Yearly figures for the current year and later are IMF forecasts and are dropped. `App.tsx` imports the JSON and casts it to `InflationData` without runtime checks: the script is the only validation layer. Don't hand-edit `inflation.json` or `dist/`.

**Data shape.** `Series` is `[period, rate][]`, where period is `"YYYY-MM"` (monthly) or `"YYYY"` (yearly). String comparison of periods is used for ordering and for `since(year)` lookups.

**`src/lib/` holds the pure logic, all tested in `lib.test.ts`:**
- `series.ts`: views (`monthly` | `yearly`), `RANGES` per view (each range is a function that finds the first visible index), `DEFAULT_RANGE`, `DECIMALS` per view (yearly source only publishes 1 decimal), and `visiblePoints()`, which computes the period-over-period `change`. The first visible point is compared with the point *before* the range when one exists, and is null only for the first figure on record.
- `axis.ts`: tick generation for the chart (`rateTicks`, `timeTicks`).
- `format.ts`: `createFormat(language)` for locale-aware number and period formatting.

**i18n.** `src/i18n/en.ts` defines the `Messages` type; `vi.ts` is typed as `Messages`, so a missing or extra key fails the build. Some messages are functions taking formatted arguments. `LanguageContext.tsx` provides `{ language, setLanguage, text, format }` through `useLanguage()`. The language is persisted in `localStorage` (failures are tolerated), defaults to the browser language, and syncs `<html lang>` and `document.title`.

**UI.** `App.tsx` owns the state: the current view, plus a separate selected range per view. Chart and table are keyed by `${view}-${range}` so they remount fresh on each selection change. Theme colours (light, then dark) are CSS variables at the top of `src/styles.css`.

## Change recipes (from README)

- Add a time range: add it to `RANGES` in `src/lib/series.ts` and to the `RangeId` type, then add a label under `ranges` in both `en.ts` and `vi.ts`.
- Change the data source: edit `scripts/update-data.mjs`; keep the output shape and the all-or-nothing write.
