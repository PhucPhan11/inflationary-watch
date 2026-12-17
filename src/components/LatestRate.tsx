import { useLanguage } from '../i18n/LanguageContext';
import { DECIMALS, difference, type Series } from '../lib/series';

/** The headline figure. It always shows the latest month, whatever view is selected. */
export function LatestRate({ monthly }: { monthly: Series }) {
  const { text, format } = useLanguage();
  const [period, rate] = monthly[monthly.length - 1];
  const previous = monthly[monthly.length - 2];

  return (
    <section className="latest" aria-labelledby="latest-label">
      <h2 id="latest-label">{text.latest(format.period(period))}</h2>
      <p className="hero">{format.percent(rate, DECIMALS.monthly)}</p>
      {previous && <p>{describeChange(difference(rate, previous[1]), format.period(previous[0]))}</p>}
    </section>
  );

  function describeChange(change: number, previousPeriod: string) {
    if (change === 0) return text.latestUnchanged(previousPeriod);
    const points = format.number(Math.abs(change), DECIMALS.monthly);
    return change > 0 ? text.latestUp(points, previousPeriod) : text.latestDown(points, previousPeriod);
  }
}
