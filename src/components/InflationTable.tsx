import { useLanguage } from '../i18n/LanguageContext';
import { DECIMALS, type Point, type View } from '../lib/series';

export function InflationTable({ points, view }: { points: Point[]; view: View }) {
  const { text, format } = useLanguage();
  const decimals = DECIMALS[view];

  return (
    <section className="card" aria-labelledby="table-title">
      <h2 id="table-title">{text.tableTitle}</h2>
      <div className="table-scroll" tabIndex={0} role="region" aria-labelledby="table-title">
        <table>
          <thead>
            <tr>
              <th scope="col">{text.periodColumn[view]}</th>
              <th scope="col">{text.rateColumn}</th>
              <th scope="col">{text.changeColumn[view]}</th>
            </tr>
          </thead>
          <tbody>
            {points.toReversed().map(({ period, rate, change }) => (
              <tr key={period}>
                <th scope="row">{format.period(period, 'short')}</th>
                <td>{format.percent(rate, decimals)}</td>
                <td>{change === null ? '–' : format.number(change, decimals, { signed: true })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
