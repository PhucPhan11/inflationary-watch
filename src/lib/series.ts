// Which figures are shown: the two data series, their time ranges, and changes between periods.

export type View = 'monthly' | 'yearly';
export type RangeId = '1y' | '5y' | '10y' | 'since2000' | 'since1990' | 'all';

/** A period ("2026-11" or "2025") and its inflation rate in percent, oldest first. */
export type Series = [period: string, rate: number][];

export interface InflationData {
  updatedAt: string;
  monthly: Series;
  yearly: Series;
}

export interface Point {
  period: string;
  rate: number;
  /** Difference from the previous period in percentage points; null for the first figure on record. */
  change: number | null;
}

export const VIEWS: View[] = ['monthly', 'yearly'];

/** Decimals shown. The yearly source publishes only one. */
export const DECIMALS: Record<View, number> = { monthly: 2, yearly: 1 };

const last = (count: number) => (series: Series) => Math.max(0, series.length - count);
const since = (year: string) => (series: Series) => {
  const index = series.findIndex(([period]) => period >= year);
  return index === -1 ? 0 : index;
};

/** Each range finds the first visible figure. To add one, also add its label in src/i18n. */
export const RANGES: Record<View, { id: RangeId; start: (series: Series) => number }[]> = {
  monthly: [
    { id: '1y', start: last(12) },
    { id: '5y', start: last(60) },
    { id: '10y', start: last(120) },
    { id: 'all', start: () => 0 },
  ],
  yearly: [
    { id: 'since2000', start: since('2000') },
    { id: 'since1990', start: since('1990') },
    { id: 'all', start: () => 0 },
  ],
};

// Yearly starts at 2000 because the 1986 peak (453.5%) flattens everything after it.
export const DEFAULT_RANGE: Record<View, RangeId> = { monthly: '10y', yearly: 'since2000' };

/** Difference between two rates, without floating-point noise. */
export const difference = (current: number, previous: number) => Number((current - previous).toFixed(2));

export function visiblePoints(series: Series, view: View, range: RangeId): Point[] {
  const start = RANGES[view].find(({ id }) => id === range)?.start(series) ?? 0;
  return series.slice(start).map(([period, rate], i) => {
    const previous = series[start + i - 1];
    return { period, rate, change: previous ? difference(rate, previous[1]) : null };
  });
}
