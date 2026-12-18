// What an amount of money in one year is worth in other years, using the yearly inflation rates.
import type { Series } from './series';

export interface Equivalent {
  period: string;
  value: number;
}

export interface Estimate {
  /** Latest month with data, e.g. "2026-11". */
  period: string;
  /** Multiply the last completed year's value by this to reach the latest month. */
  factor: number;
  /** Average year-over-year rate of the months used, in percent. */
  rate: number;
  months: number;
  /** First month used, e.g. "2025-07". */
  from: string;
}

/**
 * The amount needed in each year to buy what `amount` bought in `baseYear`.
 * A price index is chained from the yearly rates; the first year's rate (its change from the year before) is not used.
 */
export function equivalentSeries(yearly: Series, amount: number, baseYear: string): Equivalent[] {
  let level = 1;
  const index = yearly.map(([period, rate], i) => {
    if (i > 0) level *= 1 + rate / 100;
    return { period, level };
  });
  const base = index.find(({ period }) => period === baseYear)?.level;
  if (base === undefined) return [];
  return index.map(({ period, level }) => ({ period, value: (amount * level) / base }));
}

/**
 * Carries the last completed year's price level forward to the latest month. A yearly average sits near the middle
 * of its year, so the months from July onwards are used, at the average of their year-over-year rates.
 * Null when there is no month after June of the last completed year.
 */
export function latestEstimate(yearly: Series, monthly: Series): Estimate | null {
  const lastYear = yearly.at(-1)?.[0];
  if (!lastYear) return null;
  const recent = monthly.filter(([period]) => period > `${lastYear}-06`);
  if (recent.length === 0) return null;
  const rate = recent.reduce((sum, [, value]) => sum + value, 0) / recent.length;
  return {
    period: recent[recent.length - 1][0],
    factor: (1 + rate / 100) ** (recent.length / 12),
    rate,
    months: recent.length,
    from: recent[0][0],
  };
}
