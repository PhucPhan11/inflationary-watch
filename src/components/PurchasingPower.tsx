import { useId, useState } from 'react';
import {
  CartesianGrid, Line, LineChart, ReferenceDot, ResponsiveContainer, Tooltip, YAxis, type TooltipContentProps,
} from 'recharts';
import { useLanguage } from '../i18n/LanguageContext';
import { equivalentSeries, latestEstimate } from '../lib/purchasing';
import { DECIMALS, type Series } from '../lib/series';
import { AXIS_LINE, AXIS_TEXT, PointLabel, RIGHT_MARGIN, TimeAxis } from './InflationChart';

const DEFAULT_AMOUNT = 10_000_000;
const DEFAULT_YEAR = '2023';
const MAX_DIGITS = 15; // keeps amounts exact in floating point
const AXIS_WIDTH = 52;

interface Row {
  period: string;
  value: number;
  estimate: boolean;
}

interface ChartPoint {
  period: string;
  value?: number; // the yearly line
  estimated?: number; // the dashed line from the last year to the estimate
}

/** What an amount in a chosen year equals in every other year, plus an estimate for the latest month. */
export function PurchasingPower({ yearly, monthly }: { yearly: Series; monthly: Series }) {
  const { text, format } = useLanguage();
  const id = useId();
  const years = yearly.map(([period]) => period);
  const lastYear = years[years.length - 1];
  const [amount, setAmount] = useState(DEFAULT_AMOUNT);
  const [baseYear, setBaseYear] = useState(years.includes(DEFAULT_YEAR) ? DEFAULT_YEAR : lastYear);

  const values = equivalentSeries(yearly, amount, baseYear);
  const estimate = latestEstimate(yearly, monthly);
  const lastValue = values[values.length - 1]?.value ?? 0;
  const rows: Row[] = [
    ...values.map(({ period, value }) => ({ period, value, estimate: false })),
    ...(estimate ? [{ period: estimate.period, value: lastValue * estimate.factor, estimate: true }] : []),
  ];
  const now = rows[rows.length - 1];
  const amountText = format.money(amount);

  return (
    <section className="card" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{text.calcTitle}</h2>
      <p className="muted">{text.calcSubtitle}</p>

      <div className="calc-inputs">
        <label>
          <span>{text.amountLabel}</span>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={amount ? format.grouped(amount) : ''}
            onChange={(event) => setAmount(Number(event.target.value.replace(/\D/g, '').slice(0, MAX_DIGITS)))}
          />
        </label>
        <label>
          <span>{text.yearLabel}</span>
          <select value={baseYear} onChange={(event) => setBaseYear(event.target.value)}>
            {years.toReversed().map((year) => <option key={year} value={year}>{year}</option>)}
          </select>
        </label>
      </div>

      {amount === 0 || values.length === 0 ? (
        <p className="muted calc-result">{text.calcEmpty}</p>
      ) : (
        <>
          <div className="calc-result" aria-live="polite">
            <p>{text.calcHeadline(amountText, baseYear)}</p>
            <p className="calc-hero">
              {text.calcIn(format.money(now.value), format.period(now.period))}
              {now.estimate && <span className="tag">{text.estimateTag}</span>}
            </p>
            {now.estimate && baseYear !== lastYear && <p>{text.calcIn(format.money(lastValue), lastYear)}</p>}
          </div>
          {estimate && (
            <p className="muted calc-note">
              {text.estimateNote(
                format.period(estimate.period),
                lastYear,
                format.percent(estimate.rate, DECIMALS.monthly),
                estimate.months,
                format.period(estimate.from),
              )}
            </p>
          )}

          <h3 className="calc-subheading">{text.calcChartTitle}</h3>
          <p className="muted">{text.calcChartNote}</p>
          <EquivalentChart rows={rows} baseYear={baseYear} label={text.calcChartLabel(amountText, baseYear)} />

          <div className="table-scroll" tabIndex={0} role="region" aria-labelledby={`${id}-title`}>
            <table>
              <thead>
                <tr>
                  <th scope="col">{text.calcYearColumn}</th>
                  <th scope="col">{text.calcValueColumn}</th>
                  <th scope="col">{text.calcChangeColumn(baseYear)}</th>
                </tr>
              </thead>
              <tbody>
                {rows.toReversed().map(({ period, value, estimate: estimated }) => (
                  <tr key={period} className={period === baseYear ? 'selected' : undefined}>
                    <th scope="row">
                      {format.period(period, 'short')}
                      {estimated && <span className="tag">{text.estimateTag}</span>}
                    </th>
                    <td>{format.money(value)}</td>
                    <td>{period === baseYear ? '–' : `${format.number(changeFrom(value), 1, { signed: true })}%`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );

  function changeFrom(value: number) {
    const change = (value / amount - 1) * 100;
    return Math.abs(change) < 0.05 ? 0 : change;
  }
}

function EquivalentChart({ rows, baseYear, label }: { rows: Row[]; baseYear: string; label: string }) {
  const { text, format } = useLanguage();
  const lastYearIndex = rows.findLastIndex((row) => !row.estimate);
  const points: ChartPoint[] = rows.map((row, i) => ({
    period: row.period,
    value: row.estimate ? undefined : row.value,
    estimated: row.estimate || (i === lastYearIndex && rows.length > lastYearIndex + 1) ? row.value : undefined,
  }));
  const ticks = powerTicks(rows.map(({ value }) => value));
  const base = rows.find((row) => row.period === baseYear);
  const estimate = rows.find((row) => row.estimate);
  const baseNearEnd = estimate !== undefined && rows.length - rows.findIndex((row) => row.period === baseYear) <= rows.length * 0.15;

  function renderTooltip({ active, payload }: TooltipContentProps) {
    const point = payload?.[0]?.payload as ChartPoint | undefined;
    const row = point && rows.find(({ period }) => period === point.period);
    if (!active || !row) return null;
    return (
      <div className="tooltip">
        <strong>{format.money(row.value)}</strong>
        <span>{format.period(row.period)}{row.estimate ? ` (${text.estimateTag})` : ''}</span>
      </div>
    );
  }

  return (
    <div className="chart" role="img" aria-label={label}>
      <ResponsiveContainer>
        <LineChart data={points} margin={{ top: 20, right: RIGHT_MARGIN, bottom: 0, left: 0 }} accessibilityLayer={false}>
          <CartesianGrid vertical={false} stroke="var(--grid)" />
          <TimeAxis periods={rows.map(({ period }) => period)} axisWidth={AXIS_WIDTH} />
          <YAxis
            scale="log"
            domain={[ticks[0], ticks[ticks.length - 1]]}
            ticks={ticks}
            interval={0}
            allowDataOverflow
            tickFormatter={(value: number) => format.compact(value)}
            width={AXIS_WIDTH}
            axisLine={false}
            tickLine={false}
            tick={AXIS_TEXT}
            tickSize={0}
            tickMargin={8}
          />
          <Line
            dataKey="value"
            stroke="var(--series)"
            strokeWidth={2}
            strokeLinejoin="round"
            dot={false}
            activeDot={{ r: 5 }}
            connectNulls={false}
            isAnimationActive={false}
          />
          <Line
            dataKey="estimated"
            stroke="var(--series)"
            strokeWidth={2}
            strokeDasharray="4 4"
            dot={false}
            activeDot={{ r: 5 }}
            isAnimationActive={false}
          />
          {base && (
            <ReferenceDot
              x={base.period}
              y={base.value}
              r={5}
              // Near the end, the label above would collide with the estimate's label.
              label={<PointLabel value={format.compact(base.value)} below={baseNearEnd} minX={AXIS_WIDTH} />}
            />
          )}
          {estimate && (
            <ReferenceDot
              x={estimate.period}
              y={estimate.value}
              r={5}
              label={<PointLabel value={format.compact(estimate.value)} below={false} minX={AXIS_WIDTH} />}
            />
          )}
          <Tooltip content={renderTooltip} cursor={AXIS_LINE} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Powers of ten covering every value, thinned to at most seven labels. */
function powerTicks(values: number[]): number[] {
  const low = Math.floor(Math.log10(Math.min(...values)));
  const high = Math.ceil(Math.log10(Math.max(...values)) + 0.15); // headroom for the label above the top point
  const step = Math.ceil((high - low + 1) / 7);
  const ticks = [];
  for (let power = low; power <= high; power += step) ticks.push(10 ** power);
  if (Math.log10(ticks[ticks.length - 1]) < high) ticks.push(10 ** (low + step * ticks.length));
  return ticks;
}
