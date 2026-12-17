// Downloads Vietnam inflation data from the IMF and writes src/data/inflation.json.
// Usage: npm run refresh (download, then rebuild) or npm run update-data (download only)
// Nothing is written unless both series download and pass validation.
import { mkdir, rename, writeFile } from 'node:fs/promises';

const MONTHLY_URL = 'https://api.imf.org/external/sdmx/2.1/data/CPI/VNM.CPI._T.YOY_PCH_PA_PT.M';
const YEARLY_URL = 'https://www.imf.org/external/datamapper/api/v1/PCPIPCH/VNM';
const OUTPUT = new URL('../src/data/inflation.json', import.meta.url);

async function download(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  if (!response.ok) throw new Error(`HTTP ${response.status} from ${url}`);
  return response.text();
}

function parseMonthly(xml) {
  const points = [];
  for (const [tag] of xml.matchAll(/<Obs\b[^>]*>/g)) {
    const period = tag.match(/\bTIME_PERIOD="(\d{4})-M(\d{2})"/);
    const value = tag.match(/\bOBS_VALUE="([^"]*)"/);
    if (!period) throw new Error(`Unexpected monthly observation: ${tag}`);
    if (!value || value[1] === '' || value[1] === 'NaN') continue; // no figure published
    points.push([`${period[1]}-${period[2]}`, Number(value[1])]);
  }
  return points;
}

function parseYearly(json) {
  const values = JSON.parse(json).values?.PCPIPCH?.VNM ?? {};
  const currentYear = new Date().getFullYear();
  // The current year onwards is an IMF forecast, so keep completed years only.
  return Object.entries(values)
    .filter(([year]) => Number(year) < currentYear)
    .map(([year, value]) => [year, value]);
}

function validate(name, points, periodPattern) {
  if (points.length === 0) throw new Error(`${name}: no data returned`);
  const seen = new Set();
  for (const [period, value] of points) {
    if (!periodPattern.test(period)) throw new Error(`${name}: bad period "${period}"`);
    if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error(`${name}: bad value for ${period}`);
    if (seen.has(period)) throw new Error(`${name}: duplicate period ${period}`);
    seen.add(period);
  }
  return points
    .map(([period, value]) => [period, Math.round(value * 100) / 100])
    .sort(([a], [b]) => (a < b ? -1 : 1));
}

try {
  const [monthlyXml, yearlyJson] = await Promise.all([download(MONTHLY_URL), download(YEARLY_URL)]);
  const data = {
    updatedAt: new Date().toISOString(),
    monthly: validate('Monthly', parseMonthly(monthlyXml), /^\d{4}-(0[1-9]|1[0-2])$/),
    yearly: validate('Yearly', parseYearly(yearlyJson), /^\d{4}$/),
  };
  const body = `${JSON.stringify(data)}\n`;
  await mkdir(new URL('.', OUTPUT), { recursive: true });
  const temporary = new URL('inflation.json.tmp', OUTPUT);
  await writeFile(temporary, body);
  await rename(temporary, OUTPUT);
  for (const name of ['monthly', 'yearly']) {
    const [first, last] = [data[name][0], data[name].at(-1)];
    console.log(`${name}: ${data[name].length} points, ${first[0]} to ${last[0]} (latest ${last[1]}%)`);
  }
} catch (error) {
  console.error(`Update failed, existing data left unchanged.\n${error.message}${error.cause ? ` (${error.cause.message})` : ''}`);
  process.exitCode = 1;
}
