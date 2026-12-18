# inflationary-watch

A small website showing Vietnam's inflation rate, from the latest figure back to 1980, in Vietnamese or English. Built with React, TypeScript, Vite and Recharts.

## Use it

You need [Node.js](https://nodejs.org/) 22.12 or newer. The first time, run:

```
npm install
npm run build
```

Then double-click `dist/index.html`. It is one self-contained file and works offline.

| Command | What it does |
|---|---|
| `npm run refresh` | Downloads the latest data and rebuilds `dist/index.html` |
| `npm run dev` | Opens a live preview that updates as you edit |
| `npm run build` | Checks the code and rebuilds `dist/index.html` |
| `npm test` | Runs the tests |

If a download fails, the existing data is kept.

In IntelliJ IDEA or WebStorm, the same commands are in the run menu at the top right: **Dev**, **Test**, **Build**, **Refresh data** and **Install**. They are stored in `.run/`.

## Change it

| To change | Edit |
|---|---|
| Wording | `src/i18n/en.ts` and `src/i18n/vi.ts` (the build fails if one is missing an entry) |
| Time ranges | `RANGES` in `src/lib/series.ts`, plus a label in both language files |
| Colours | The top of `src/styles.css` (light mode, then dark mode) |
| Chart | `src/components/InflationChart.tsx` |
| Money-value calculator | Maths in `src/lib/purchasing.ts`, page section in `src/components/PurchasingPower.tsx` |
| Page order and layout | `src/App.tsx` |
| Data source | `scripts/update-data.mjs` |

Don't edit `src/data/inflation.json` or `dist/` by hand; the commands above regenerate them.

## Data

| View | Meaning | Source | From |
|---|---|---|---|
| Monthly | Change from the same month a year earlier | [IMF Consumer Price Index](https://data.imf.org/) | December 2002 |
| Yearly | Change in the yearly average from the year before | [IMF World Economic Outlook](https://www.imf.org/external/datamapper/PCPIPCH@WEO/VNM) | 1980 |

The calculator chains the yearly rates into a price index. Its latest-month figure is an estimate: the last completed year's prices carried forward at the average monthly rate since July of that year.

The IMF's yearly series also contains forecasts. The update script drops the current year and later, so only completed years are shown. The most recent years may still be estimates that the IMF revises.
