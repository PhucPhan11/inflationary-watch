import { useState, type KeyboardEvent } from 'react';
import {
  CartesianGrid, Line, LineChart, ReferenceDot, ReferenceLine, ResponsiveContainer, Tooltip,
  useChartWidth, XAxis, YAxis, type TooltipContentProps,
} from 'recharts';
import { useLanguage } from '../i18n/LanguageContext';
import { labelsMonths, rateTicks, timeTicks } from '../lib/axis';
import { DECIMALS, type Point, type View } from '../lib/series';

export const RIGHT_MARGIN = 24;
export const AXIS_LINE = { stroke: 'var(--axis)' };
export const AXIS_TEXT = { fill: 'var(--text-muted)' };

interface Props {
  points: Point[];
  view: View;
}

export function InflationChart({ points, view }: Props) {
  const { text, format } = useLanguage();
  const [keyIndex, setKeyIndex] = useState<number>(); // point chosen with the keyboard

  const last = points.length - 1;
  const rates = points.map(({ rate }) => rate);
  const ticks = rateTicks(rates);
  const top = ticks[ticks.length - 1];
  const axisWidth = top >= 100 ? 46 : 38;
  const tickDecimals = ticks.every(Number.isInteger) ? 0 : 1;
  const percent = (rate: number) => format.percent(rate, DECIMALS[view]);

  // Label only the latest point and the peak, unless the peak is too close to the latest.
  const peak = rates.indexOf(Math.max(...rates));
  const labelled = peak < last * 0.9 ? [peak, last] : [last];

  const focused = points[keyIndex ?? last];

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') setKeyIndex(undefined);
    const current = keyIndex ?? last;
    const target = {
      ArrowLeft: current - 1,
      ArrowDown: current - 1,
      ArrowRight: current + 1,
      ArrowUp: current + 1,
      PageDown: current - 12,
      PageUp: current + 12,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setKeyIndex(Math.min(Math.max(target, 0), last));
  }

  function renderTooltip({ active, payload }: TooltipContentProps) {
    const point = payload?.[0]?.payload as Point | undefined;
    if (!active || !point) return null;
    return (
      <div className="tooltip">
        <strong>{percent(point.rate)}</strong>
        <span>{format.period(point.period)}</span>
      </div>
    );
  }

  return (
    <section className="card" aria-labelledby="chart-title">
      <h2 id="chart-title">{text.chartTitle[view]}</h2>
      <p className="muted">{text.chartSubtitle[view]}</p>
      <div
        className="chart"
        tabIndex={0}
        role="slider"
        aria-labelledby="chart-title"
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={keyIndex ?? last}
        aria-valuetext={`${format.period(focused.period)}: ${percent(focused.rate)}`}
        onKeyDown={onKeyDown}
        onFocus={(event) => { if (event.target.matches(':focus-visible')) setKeyIndex(last); }}
        onBlur={() => setKeyIndex(undefined)}
        onPointerMove={() => setKeyIndex(undefined)}
      >
        <ResponsiveContainer>
          <LineChart
            // Recharts ignores defaultIndex once the mouse has been over the chart, so
            // keyboard reading starts with a fresh one.
            key={keyIndex === undefined ? 'pointer' : 'keyboard'}
            data={points}
            margin={{ top: 12, right: RIGHT_MARGIN, bottom: 0, left: 0 }}
            accessibilityLayer={false}
          >
            <CartesianGrid vertical={false} stroke="var(--grid)" />
            <ReferenceLine y={0} {...AXIS_LINE} />
            <TimeAxis periods={points.map(({ period }) => period)} axisWidth={axisWidth} />
            <YAxis
              width={axisWidth}
              domain={[ticks[0], top]}
              ticks={ticks}
              interval={0}
              tickFormatter={(rate: number) => format.percent(rate, tickDecimals)}
              axisLine={false}
              tickLine={false}
              tick={AXIS_TEXT}
              tickSize={0}
              tickMargin={8}
            />
            <Line
              dataKey="rate"
              type="linear"
              stroke="var(--series)"
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
              dot={false}
              activeDot={{ r: 5 }}
              isAnimationActive={false}
            />
            {labelled.map((i) => (
              <ReferenceDot
                key={i}
                x={points[i].period}
                y={rates[i]}
                r={5}
                label={
                  <PointLabel
                    value={percent(rates[i])}
                    // When the line falls into this point, the space above is taken by the line.
                    below={i > 0 && rates[i - 1] > rates[i] && (rates[i] - ticks[0]) / (top - ticks[0]) > 0.1}
                    minX={axisWidth}
                  />
                }
              />
            ))}
            <Tooltip
              content={renderTooltip}
              defaultIndex={keyIndex}
              cursor={AXIS_LINE}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export function TimeAxis({ periods, axisWidth }: { periods: string[]; axisWidth: number }) {
  const { format } = useLanguage();
  const width = (useChartWidth() ?? 0) - axisWidth - RIGHT_MARGIN;
  const byMonth = labelsMonths(periods);
  return (
    <XAxis
      dataKey="period"
      ticks={timeTicks(periods, width)}
      interval={0}
      tickFormatter={(period: string) => (byMonth ? format.period(period, 'short') : period.slice(0, 4))}
      axisLine={false}
      tickLine={false}
      tick={AXIS_TEXT}
      tickSize={0}
      tickMargin={13}
      height={28}
    />
  );
}

interface PointLabelProps {
  value: string;
  below: boolean;
  minX: number;
  viewBox?: { x: number; y: number; width: number; height: number }; // supplied by Recharts
}

export function PointLabel({ value, below, minX, viewBox }: PointLabelProps) {
  const chartWidth = useChartWidth() ?? 0;
  if (!viewBox) return null;
  const half = value.length * 3.8; // approximate half-width, keeps the label inside the chart
  const x = viewBox.x + viewBox.width / 2;
  const y = viewBox.y + viewBox.height / 2;
  return (
    <text
      className="point-label"
      x={Math.min(Math.max(x, minX + half), chartWidth - half)}
      y={y + (below ? 20 : -11)}
      textAnchor="middle"
    >
      {value}
    </text>
  );
}
