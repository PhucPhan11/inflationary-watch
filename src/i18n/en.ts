import type { RangeId, View } from '../lib/series';

export const en = {
  title: 'Vietnam inflation',
  freshness: (through: string, updated: string) => `Data through ${through} · Updated ${updated}`,
  latest: (period: string) => `Latest inflation rate, ${period}, compared with a year earlier`,
  latestUp: (points: string, period: string) => `Up ${points} percentage points from ${period}`,
  latestDown: (points: string, period: string) => `Down ${points} percentage points from ${period}`,
  latestUnchanged: (period: string) => `Unchanged from ${period}`,

  viewLabel: 'Data',
  views: { monthly: 'Monthly', yearly: 'Yearly' } satisfies Record<View, string>,
  rangeLabel: 'Time range',
  ranges: {
    '1y': '1 year',
    '5y': '5 years',
    '10y': '10 years',
    since2000: 'Since 2000',
    since1990: 'Since 1990',
    all: 'All',
  } satisfies Record<RangeId, string>,

  chartTitle: { monthly: 'Inflation by month', yearly: 'Inflation by year' } satisfies Record<View, string>,
  chartSubtitle: {
    monthly: 'Change in consumer prices from the same month a year earlier, %',
    yearly: 'Change in average consumer prices from the previous year, %',
  } satisfies Record<View, string>,

  tableTitle: 'Figures, latest first',
  periodColumn: { monthly: 'Month', yearly: 'Year' } satisfies Record<View, string>,
  rateColumn: 'Inflation rate',
  changeColumn: {
    monthly: 'Change from previous month (points)',
    yearly: 'Change from previous year (points)',
  } satisfies Record<View, string>,

  calcTitle: 'What money is worth over time',
  calcSubtitle: 'The amount needed in other years to buy the same goods and services, based on yearly average inflation.',
  amountLabel: 'Amount (VND)',
  yearLabel: 'In year',
  calcEmpty: 'Enter an amount to see what it is worth in other years.',
  calcHeadline: (amount: string, year: string) => `${amount} in ${year} buys about as much as`,
  calcIn: (value: string, period: string) => `${value} in ${period}`,
  estimateTag: 'estimate',
  estimateNote: (period: string, year: string, rate: string, months: number, from: string) =>
    `The ${period} figure is an estimate: ${year} prices carried forward at ${rate} a year, the average rate of the ${months} months from ${from}.`,
  calcChartTitle: 'Equivalent amount by year',
  calcChartNote: 'Logarithmic scale: each step up is ten times the one below.',
  calcChartLabel: (amount: string, year: string) => `Chart of what ${amount} in ${year} equals in each year. The table below has every figure.`,
  calcYearColumn: 'Year',
  calcValueColumn: 'Equivalent amount',
  calcChangeColumn: (year: string) => `Change from ${year}`,

  aboutTitle: 'About these figures',
  aboutMonthly: 'Monthly: how much consumer prices rose compared with the same month one year earlier.',
  aboutYearly:
    'Yearly: how much the average price level for the whole year rose compared with the year before. Only completed years are shown. The most recent years may be IMF estimates that are revised later.',
  source: 'Source: International Monetary Fund.',
  sourceMonthly: 'Consumer Price Index (monthly)',
  sourceYearly: 'World Economic Outlook (yearly)',
  noData: 'No data found. Run "npm run refresh" in the project folder, then reload this page.',
};

/** Every language must provide the same entries; the build fails if one is missing. */
export type Messages = typeof en;
