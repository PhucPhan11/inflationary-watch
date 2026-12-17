# inflationary-watch

A small website showing Vietnam's inflation rate, from the latest figure back to 1980. It runs on your own computer, in Vietnamese or English.

## Open it

Double-click `index.html`. No installation or internet connection is needed.

## Refresh the data

With [Node.js](https://nodejs.org/) 20 or newer:

```
node scripts/update-data.mjs
```

Then reload the page. If the download fails, the existing data is kept.

## Data

| View | Meaning | Source | From |
|---|---|---|---|
| Monthly | Change from the same month a year earlier | [IMF Consumer Price Index](https://data.imf.org/) | December 2002 |
| Yearly | Change in the yearly average from the year before | [IMF World Economic Outlook](https://www.imf.org/external/datamapper/PCPIPCH@WEO/VNM) | 1980 |

The IMF's yearly series also contains forecasts. The update script drops the current year and later, so only completed years are shown. The most recent years may still be estimates that the IMF revises.
