import { useLanguage } from '../i18n/LanguageContext';

export function About() {
  const { text } = useLanguage();
  return (
    <footer>
      <h2>{text.aboutTitle}</h2>
      <p>{text.aboutMonthly}</p>
      <p>{text.aboutYearly}</p>
      <p>
        {text.source} <a href="https://data.imf.org/">{text.sourceMonthly}</a>
        {' · '}
        <a href="https://www.imf.org/external/datamapper/PCPIPCH@WEO/VNM">{text.sourceYearly}</a>
      </p>
    </footer>
  );
}
