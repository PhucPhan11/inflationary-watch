import { describe, expect, it } from 'vitest';
import { rateTicks, timeTicks } from './axis';
import { createFormat } from './format';
import { equivalentSeries, latestEstimate } from './purchasing';
import { visiblePoints, type Series } from './series';

const years = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => String(from + i));
const months = (from: number, to: number) =>
  years(from, to).flatMap((year) => Array.from({ length: 12 }, (_, i) => `${year}-${String(i + 1).padStart(2, '0')}`));

describe('visiblePoints', () => {
  const monthly: Series = months(2020, 2026).map((period, i) => [period, i / 10]);
  const yearly: Series = years(1980, 2025).map((period, i) => [period, i]);

  it('keeps the latest months of a range', () => {
    const points = visiblePoints(monthly, 'monthly', '1y');
    expect(points).toHaveLength(12);
    expect(points.at(-1)?.period).toBe('2026-12');
  });

  it('starts yearly ranges at the named year', () => {
    expect(visiblePoints(yearly, 'yearly', 'since1990')[0].period).toBe('1990');
    expect(visiblePoints(yearly, 'yearly', 'all')).toHaveLength(46);
  });

  it('compares the first visible figure with the one before it, if there is one', () => {
    expect(visiblePoints(monthly, 'monthly', '1y')[0].change).toBe(0.1);
    expect(visiblePoints(monthly, 'monthly', 'all')[0].change).toBeNull();
  });
});

describe('createFormat', () => {
  const en = createFormat('en');
  const vi = createFormat('vi');

  it('writes numbers for each language', () => {
    expect(en.percent(3.14, 2)).toBe('3.14%');
    expect(vi.percent(3.14, 2)).toBe('3,14%');
    expect(vi.number(-1.94, 2, { signed: true })).toBe('\u22121,94');
    expect(en.number(0.2, 2, { signed: true })).toBe('+0.20');
    expect(en.number(0, 2, { signed: true })).toBe('0.00');
  });

  it('writes periods for each language', () => {
    expect(en.period('2026-11')).toBe('November 2026');
    expect(en.period('2026-11', 'short')).toBe('Nov 2026');
    expect(vi.period('2026-11')).toBe('tháng 11/2026');
    expect(vi.period('2026-11', 'short')).toBe('11/2026');
    expect(vi.period('2025')).toBe('2025');
  });

  it('writes amounts in dong for each language', () => {
    const plain = (text: string) => text.replace(/\u00a0/g, ' ');
    expect(plain(vi.money(10_000_000))).toBe('10.000.000 ₫');
    expect(en.money(10_701_880.4)).toBe('₫10,701,880');
    expect(en.money(0.0123)).toBe('₫0.012');
    expect(en.money(0)).toBe('₫0');
    expect(en.grouped(1234567)).toBe('1,234,567');
    expect(vi.grouped(1234567)).toBe('1.234.567');
  });
});

describe('axis ticks', () => {
  it('uses round rates that cover the data and zero', () => {
    expect(rateTicks([6.43, -0.97, 3.14])).toEqual([-2, 0, 2, 4, 6, 8]);
    expect(rateTicks([453.5, -1.8])).toEqual([-100, 0, 100, 200, 300, 400, 500]);
    expect(rateTicks([0, 0])[0]).toBe(0);
  });

  it('labels fewer years when space is tight', () => {
    expect(timeTicks(years(2000, 2025), 2000)).toHaveLength(26);
    expect(timeTicks(years(2000, 2025), 320)).toEqual(['2000', '2005', '2010', '2015', '2020', '2025']);
  });

  it('labels Januaries on long monthly ranges and months on short ones', () => {
    expect(timeTicks(months(2022, 2026), 800)).toEqual(['2022-01', '2023-01', '2024-01', '2025-01', '2026-01']);
    expect(timeTicks(months(2026, 2026), 2000)).toHaveLength(12);
  });
});

describe('purchasing power', () => {
  const yearly: Series = [['2022', 3.2], ['2023', 3.3], ['2024', 3.6], ['2025', 3.3]];

  it('chains the yearly rates forward from the chosen year', () => {
    const values = equivalentSeries(yearly, 10_000_000, '2023');
    expect(values.map(({ period }) => period)).toEqual(['2022', '2023', '2024', '2025']);
    expect(values[2].value).toBeCloseTo(10_360_000, 4);
    expect(values[3].value).toBeCloseTo(10_000_000 * 1.036 * 1.033, 4);
  });

  it('divides going back, and keeps the amount in the chosen year', () => {
    const values = equivalentSeries(yearly, 10_000_000, '2023');
    expect(values[0].value).toBeCloseTo(10_000_000 / 1.033, 4);
    expect(values[1].value).toBe(10_000_000);
    expect(equivalentSeries(yearly, 500, '2025')[3].value).toBe(500);
  });

  it('returns nothing for a year without data', () => {
    expect(equivalentSeries(yearly, 1, '1999')).toEqual([]);
  });

  it('estimates the latest month from the months after June of the last year', () => {
    const monthly: Series = [['2025-06', 9], ['2025-07', 3], ['2025-08', 5], ['2026-01', 4]];
    const estimate = latestEstimate(yearly, monthly);
    expect(estimate).toMatchObject({ period: '2026-01', months: 3, rate: 4, from: '2025-07' });
    expect(estimate?.factor).toBeCloseTo(1.04 ** 0.25, 10);
  });

  it('has no estimate without a month after June of the last year', () => {
    expect(latestEstimate(yearly, [['2025-05', 3], ['2025-06', 3]])).toBeNull();
    expect(latestEstimate([], [['2025-07', 3]])).toBeNull();
  });
});
