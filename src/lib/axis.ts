// Axis marks for the chart: round percentages, and evenly spaced dates that fit the width.

function niceStep(span: number, count: number) {
  const rough = span / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  return ([1, 2, 5, 10].find((factor) => factor * power >= rough) ?? 10) * power;
}

/** Round values covering all rates and zero, with headroom for the label above the peak. */
export function rateTicks(rates: number[]): number[] {
  const high = Math.max(...rates, 0);
  const low = Math.min(...rates, 0);
  const step = niceStep(high - low || 1, 5);
  const top = Math.ceil((high + (high - low) * 0.08) / step) || 1;
  const bottom = Math.floor(low / step);
  return Array.from({ length: top - bottom + 1 }, (_, i) => Number(((bottom + i) * step).toFixed(6)));
}

/** Short monthly ranges label single months; everything else labels years. */
export const labelsMonths = (periods: string[]) => periods[0].includes('-') && periods.length <= 24;

export function timeTicks(periods: string[], width: number): string[] {
  const byMonth = labelsMonths(periods);
  const candidates = byMonth ? periods : periods.filter((period) => !period.includes('-') || period.endsWith('-01'));
  const room = Math.max(2, Math.floor(width / (byMonth ? 76 : 52)));
  const step = [1, 2, 3, 5, 10, 20].find((size) => candidates.length / size <= room) ?? 20;
  return candidates.filter((period, i) => (byMonth ? i : Number(period.slice(0, 4))) % step === 0);
}
