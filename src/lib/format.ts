// Numbers and dates written the way each language expects.

export type Language = 'vi' | 'en';

export function createFormat(language: Language) {
  function number(value: number, decimals: number, { signed = false } = {}) {
    return new Intl.NumberFormat(language === 'vi' ? 'vi-VN' : 'en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      signDisplay: signed ? 'exceptZero' : 'negative',
    }).format(value).replace('-', '\u2212');
  }

  return {
    number,
    percent: (value: number, decimals: number) => `${number(value, decimals)}%`,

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
