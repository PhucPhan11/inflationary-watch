// Numbers and dates written the way each language expects.

export type Language = 'vi' | 'en';

export function createFormat(language: Language) {
  const locale = language === 'vi' ? 'vi-VN' : 'en-US';

  function number(value: number, decimals: number, { signed = false } = {}) {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      signDisplay: signed ? 'exceptZero' : 'negative',
    }).format(value).replace('-', '\u2212');
  }

  return {
    number,
    percent: (value: number, decimals: number) => `${number(value, decimals)}%`,

    /** Vietnamese dong, whole dong; amounts under 1 ₫ keep two significant digits instead of showing 0. */
    money(value: number) {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'VND',
        ...(Math.abs(value) < 1 && value !== 0 ? { maximumSignificantDigits: 2 } : { maximumFractionDigits: 0 }),
      }).format(value);
    },

    /** Short form for axis labels: "10M" or "10 Tr". */
    compact: (value: number) =>
      new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value),

    /** Digit grouping only, for the amount field. */
    grouped: (value: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value),

    /** "2026-11" becomes "November 2026" or "tháng 11/2026"; a year stays as it is. */
    period(period: string, style: 'long' | 'short' = 'long') {
      const [year, month] = period.split('-').map(Number);
      if (month === undefined) return period;
      if (language === 'vi') return `${style === 'long' ? 'tháng ' : ''}${month}/${year}`;
      return new Date(year, month - 1, 1).toLocaleDateString('en-US', { month: style, year: 'numeric' });
    },

    date(iso: string) {
      return language === 'vi'
        ? new Date(iso).toLocaleDateString('vi-VN')
        : new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    },
  };
}

export type Format = ReturnType<typeof createFormat>;
