import { useState } from 'react';
import { About } from './components/About';
import { Header } from './components/Header';
import { InflationChart } from './components/InflationChart';
import { InflationTable } from './components/InflationTable';
import { LatestRate } from './components/LatestRate';
import { PurchasingPower } from './components/PurchasingPower';
import { SegmentedControl } from './components/SegmentedControl';
import savedData from './data/inflation.json';
import { useLanguage } from './i18n/LanguageContext';
import { DEFAULT_RANGE, RANGES, VIEWS, visiblePoints, type InflationData, type View } from './lib/series';

const data = savedData as unknown as InflationData; // checked by scripts/update-data.mjs

export function App() {
  const { text } = useLanguage();
  const [view, setView] = useState<View>('monthly');
  const [ranges, setRanges] = useState(DEFAULT_RANGE);

  if (data.monthly.length === 0 || data.yearly.length === 0) {
    return <main><p role="alert">{text.noData}</p></main>;
  }

  const range = ranges[view];
  const points = visiblePoints(data[view], view, range);
  const selection = `${view}-${range}`; // a new selection starts with a fresh chart and table

  return (
    <main>
      <Header data={data} />
      <LatestRate monthly={data.monthly} />

      <div className="filters">
        <SegmentedControl
          label={text.viewLabel}
          options={VIEWS.map((value) => ({ value, label: text.views[value] }))}
          selected={view}
          onSelect={setView}
        />
        <SegmentedControl
          label={text.rangeLabel}
          options={RANGES[view].map(({ id }) => ({ value: id, label: text.ranges[id] }))}
          selected={range}
          onSelect={(id) => setRanges({ ...ranges, [view]: id })}
        />
      </div>

      <InflationChart key={`chart-${selection}`} points={points} view={view} />
      <InflationTable key={`table-${selection}`} points={points} view={view} />
      <PurchasingPower yearly={data.yearly} monthly={data.monthly} />
      <About />
    </main>
  );
}
