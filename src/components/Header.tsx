import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../lib/format';
import type { InflationData } from '../lib/series';
import { SegmentedControl } from './SegmentedControl';

const LANGUAGES: { value: Language; label: string; lang: string; fullLabel: string }[] = [
  { value: 'vi', label: 'VI', lang: 'vi', fullLabel: 'Tiếng Việt (VI)' },
  { value: 'en', label: 'EN', lang: 'en', fullLabel: 'English (EN)' },
];

export function Header({ data }: { data: InflationData }) {
  const { language, setLanguage, text, format } = useLanguage();
  const [latestPeriod] = data.monthly[data.monthly.length - 1];

  return (
    <header>
      <div>
        <h1>{text.title}</h1>
        <p className="muted">{text.freshness(format.period(latestPeriod), format.date(data.updatedAt))}</p>
      </div>
      <SegmentedControl
        label="Ngôn ngữ / Language"
        options={LANGUAGES}
        selected={language}
        onSelect={setLanguage}
      />
    </header>
  );
}
