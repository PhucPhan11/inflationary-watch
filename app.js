(() => {
  'use strict';

  const TEXT = {
    en: {
      title: 'Vietnam inflation',
      freshness: (through, updated) => `Data through ${through} · Updated ${updated}`,
      latest: (period) => `Latest inflation rate, ${period}, compared with a year earlier`,
      latestChange: (points, period) =>
        points === 0 ? `Unchanged from ${period}`
          : `${points > 0 ? 'Up' : 'Down'} ${number(Math.abs(points), 2)} percentage points from ${period}`,
      view: 'Data', monthly: 'Monthly', yearly: 'Yearly',
      range: 'Time range',
      '1y': '1 year', '5y': '5 years', '10y': '10 years', all: 'All',
      since2000: 'Since 2000', since1990: 'Since 1990',
      chartMonthly: 'Inflation by month', chartYearly: 'Inflation by year',
      subMonthly: 'Change in consumer prices from the same month a year earlier, %',
      subYearly: 'Change in average consumer prices from the previous year, %',
      tableTitle: 'Figures, latest first',
      colMonth: 'Month', colYear: 'Year', colRate: 'Inflation rate',
      colChangeMonthly: 'Change from previous month (points)',
      colChangeYearly: 'Change from previous year (points)',
      aboutTitle: 'About these figures',
      aboutMonthly: 'Monthly: how much consumer prices rose compared with the same month one year earlier.',
      aboutYearly: 'Yearly: how much the average price level for the whole year rose compared with the year before. Only completed years are shown. The most recent years may be IMF estimates that are revised later.',
      sources: 'Source: International Monetary Fund.',
      sourceMonthly: 'Consumer Price Index (monthly)',
      sourceYearly: 'World Economic Outlook (yearly)',
      noData: 'No data found. Run "node scripts/update-data.mjs" in the project folder, then reload this page.',
    },
    vi: {
      title: 'Lạm phát Việt Nam',
      freshness: (through, updated) => `Dữ liệu đến ${through} · Cập nhật ngày ${updated}`,
      latest: (period) => `Lạm phát mới nhất, ${period}, so với cùng kỳ năm trước`,
      latestChange: (points, period) =>
        points === 0 ? `Không đổi so với ${period}`
          : `${points > 0 ? 'Tăng' : 'Giảm'} ${number(Math.abs(points), 2)} điểm phần trăm so với ${period}`,
      view: 'Dữ liệu', monthly: 'Theo tháng', yearly: 'Theo năm',
      range: 'Khoảng thời gian',
      '1y': '1 năm', '5y': '5 năm', '10y': '10 năm', all: 'Tất cả',
      since2000: 'Từ 2000', since1990: 'Từ 1990',
      chartMonthly: 'Lạm phát theo tháng', chartYearly: 'Lạm phát theo năm',
      subMonthly: 'Mức thay đổi giá tiêu dùng so với cùng tháng năm trước, %',
      subYearly: 'Mức thay đổi giá tiêu dùng bình quân so với năm trước, %',
      tableTitle: 'Số liệu, mới nhất trước',
      colMonth: 'Tháng', colYear: 'Năm', colRate: 'Tỷ lệ lạm phát',
      colChangeMonthly: 'Thay đổi so với tháng trước (điểm %)',
      colChangeYearly: 'Thay đổi so với năm trước (điểm %)',
      aboutTitle: 'Về số liệu này',
      aboutMonthly: 'Theo tháng: giá tiêu dùng tăng bao nhiêu so với cùng tháng của năm trước.',
      aboutYearly: 'Theo năm: mức giá bình quân cả năm tăng bao nhiêu so với năm trước. Chỉ hiển thị những năm đã kết thúc. Số liệu các năm gần nhất có thể là ước tính của IMF và được điều chỉnh sau.',
      sources: 'Nguồn: Quỹ Tiền tệ Quốc tế (IMF).',
      sourceMonthly: 'Chỉ số giá tiêu dùng (theo tháng)',
      sourceYearly: 'Triển vọng Kinh tế Thế giới (theo năm)',
      noData: 'Không có dữ liệu. Hãy chạy "node scripts/update-data.mjs" trong thư mục dự án rồi tải lại trang.',
    },
  };

  // Each range maps the full series to the index of its first visible point.
  const sinceYear = (year) => (series) => series.findIndex(([period]) => period >= year);
  const lastPoints = (count) => (series) => Math.max(0, series.length - count);
  const RANGES = {
    monthly: { '1y': lastPoints(12), '5y': lastPoints(60), '10y': lastPoints(120), all: () => 0 },
    yearly: { since2000: sinceYear('2000'), since1990: sinceYear('1990'), all: () => 0 },
  };
  const DECIMALS = { monthly: 2, yearly: 1 }; // the yearly source publishes one decimal

  const $ = (id) => document.getElementById(id);
  const data = window.INFLATION_DATA;
  const state = { language: savedLanguage(), view: 'monthly', range: { monthly: '10y', yearly: 'since2000' } };
  let chart = null; // geometry of the drawn chart, used by the tooltip
  let active = null; // index of the highlighted point

  function savedLanguage() {
    try {
      const saved = localStorage.getItem('language');
      if (saved === 'vi' || saved === 'en') return saved;
    } catch { /* storage can be blocked; fall through */ }
    return navigator.language.toLowerCase().startsWith('vi') ? 'vi' : 'en';
  }

  const t = (key) => TEXT[state.language][key];

  function number(value, decimals, signed = false) {
    return new Intl.NumberFormat(state.language === 'vi' ? 'vi-VN' : 'en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      signDisplay: signed ? 'exceptZero' : 'negative',
    }).format(value).replace('-', '\u2212');
  }
  const rate = (value) => `${number(value, DECIMALS[state.view])}%`;

  function periodName(period, style = 'long') {
    if (period.length === 4) return period;
    const [year, month] = period.split('-').map(Number);
    if (state.language === 'vi') return `${style === 'long' ? 'tháng ' : ''}${month}/${year}`;
    return new Date(year, month - 1, 1).toLocaleDateString('en-US', { month: style, year: 'numeric' });
  }

  function visible() {
    const series = data[state.view];
    const start = RANGES[state.view][state.range[state.view]](series);
    return { points: series.slice(start), start, series };
  }

  function drawButtons(container, options, selected, onSelect) {
    const focused = container.contains(document.activeElement) ? document.activeElement.dataset.value : null;
    container.replaceChildren(...options.map((value) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.value = value;
      button.textContent = t(value);
      button.setAttribute('aria-pressed', String(value === selected));
      button.addEventListener('click', () => onSelect(value));
      return button;
    }));
    if (focused) container.querySelector(`[data-value="${focused}"]`)?.focus();
  }

  function render() {
    document.documentElement.lang = state.language;
    document.title = t('title');
    for (const element of document.querySelectorAll('[data-i18n]')) element.textContent = t(element.dataset.i18n);
    for (const button of $('language').children) {
      button.setAttribute('aria-pressed', String(button.dataset.value === state.language));
    }
    if (!data?.monthly?.length || !data?.yearly?.length) {
      $('error').textContent = t('noData');
      $('error').hidden = false;
      return;
    }
    $('content').hidden = false;

    const [previous, latest] = data.monthly.slice(-2);
    const updated = state.language === 'vi'
      ? new Date(data.updatedAt).toLocaleDateString('vi-VN')
      : new Date(data.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    $('freshness').textContent = t('freshness')(periodName(latest[0]), updated);
    $('latest-label').textContent = t('latest')(periodName(latest[0]));
    $('latest-value').textContent = `${number(latest[1], 2)}%`;
    $('latest-change').textContent = t('latestChange')(Number((latest[1] - previous[1]).toFixed(2)), periodName(previous[0]));

    const monthly = state.view === 'monthly';
    $('view').setAttribute('aria-label', t('view'));
    $('range').setAttribute('aria-label', t('range'));
    drawButtons($('view'), ['monthly', 'yearly'], state.view, (value) => { state.view = value; render(); });
    drawButtons($('range'), Object.keys(RANGES[state.view]), state.range[state.view], (value) => {
      state.range[state.view] = value;
      render();
    });
    $('chart-title').textContent = t(monthly ? 'chartMonthly' : 'chartYearly');
    $('chart-subtitle').textContent = t(monthly ? 'subMonthly' : 'subYearly');
    $('col-period').textContent = t(monthly ? 'colMonth' : 'colYear');
    $('col-change').textContent = t(monthly ? 'colChangeMonthly' : 'colChangeYearly');
    drawTable();
    drawChart();
  }

  function drawTable() {
    const { points, start, series } = visible();
    const rows = points.map(([period, value], i) => {
      const before = series[start + i - 1];
      const row = document.createElement('tr');
      const heading = document.createElement('th');
      heading.scope = 'row';
      heading.textContent = periodName(period, 'short');
      row.append(heading);
      row.insertCell().textContent = rate(value);
      row.insertCell().textContent = before ? number(value - before[1], DECIMALS[state.view], true) : '–';
      return row;
    });
    $('rows').replaceChildren(...rows.reverse());
    $('rows').closest('.table-scroll').scrollTop = 0;
  }

  function svg(name, attributes, text) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function niceStep(span, count) {
    const rough = span / count;
    const power = 10 ** Math.floor(Math.log10(rough));
    return [1, 2, 5, 10].find((factor) => factor * power >= rough) * power;
  }

  // Points that get a label on the time axis: each January, or single months on short ranges.
  function timeTicks(points, plotWidth) {
    const byMonth = state.view === 'monthly' && points.length <= 24;
    const candidates = points
      .map(([period], i) => ({ i, period }))
      .filter(({ period }) => byMonth || period.length === 4 || period.endsWith('-01'));
    const room = Math.max(2, Math.floor(plotWidth / (byMonth ? 76 : 52)));
    const step = [1, 2, 3, 5, 10, 20].find((size) => candidates.length / size <= room) ?? 20;
    return candidates
      .filter(({ period }, index) => (byMonth ? index : Number(period.slice(0, 4))) % step === 0)
      .map(({ i, period }) => ({ i, label: byMonth ? periodName(period, 'short') : period.slice(0, 4) }));
  }

  function drawChart() {
    const { points } = visible();
    const root = $('chart').querySelector('svg');
    const { width, height } = root.getBoundingClientRect();
    if (!width) return;

    const values = points.map(([, value]) => value);
    const last = points.length - 1;
    const high = Math.max(...values, 0);
    const low = Math.min(...values, 0);
    const step = niceStep(high - low || 1, 5);
    const top = Math.ceil((high + (high - low) * 0.08) / step) * step || step;
    const bottom = Math.floor(low / step) * step;
    const margin = { top: 12, right: 24, bottom: 28, left: top >= 100 ? 46 : 38 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;
    const x = (i) => margin.left + (i / Math.max(last, 1)) * plotWidth;
    const y = (value) => margin.top + ((top - value) / (top - bottom)) * plotHeight;

    const parts = [];
    for (let k = Math.round(bottom / step); k <= Math.round(top / step); k += 1) {
      const value = k * step;
      const line = { x1: margin.left, x2: width - margin.right, y1: y(value), y2: y(value) };
      parts.push(svg('line', { class: k === 0 ? 'zero' : 'grid', ...line }));
      parts.push(svg('text', { x: margin.left - 8, y: y(value) + 4, 'text-anchor': 'end' }, `${number(value, step < 1 ? 1 : 0)}%`));
    }
    for (const { i, label } of timeTicks(points, plotWidth)) {
      const half = label.length * 3.4;
      const position = Math.min(Math.max(x(i), half), width - half);
      parts.push(svg('text', { x: position, y: height - 6, 'text-anchor': 'middle' }, label));
    }
    const path = points.map(([, value], i) => `${x(i).toFixed(1)},${y(value).toFixed(1)}`).join('L');
    parts.push(svg('path', { class: 'line', d: `M${path}` }));

    // Label only the latest point and the peak; drop the peak label if the two would touch.
    const labelPoint = (i) => {
      const text = rate(values[i]);
      const half = text.length * 3.8;
      // When the line falls into this point, the space above is taken by the line itself.
      const below = i > 0 && values[i - 1] > values[i] && y(values[i]) + 24 < height - margin.bottom;
      parts.push(svg('circle', { class: 'dot', cx: x(i), cy: y(values[i]), r: 5 }));
      parts.push(svg('text', {
        class: 'direct-label',
        'text-anchor': 'middle',
        x: Math.min(Math.max(x(i), margin.left + half), width - half),
        y: y(values[i]) + (below ? 20 : -11),
      }, text));
    };
    const peak = values.indexOf(high);
    labelPoint(last);
    if (peak >= 0 && x(last) - x(peak) > 64) labelPoint(peak);

    const crosshair = svg('line', { class: 'crosshair', y1: margin.top, y2: height - margin.bottom });
    const marker = svg('circle', { class: 'dot', r: 5 });
    root.replaceChildren(...parts, crosshair, marker);
    chart = { points, x, y, margin, plotWidth, width, crosshair, marker };

    const host = $('chart');
    host.setAttribute('aria-label', t(state.view === 'monthly' ? 'chartMonthly' : 'chartYearly'));
    host.setAttribute('aria-valuemin', 0);
    host.setAttribute('aria-valuemax', last);
    describe(last);
    hidePoint();
  }

  function describe(i) {
    const [period, value] = chart.points[i];
    $('chart').setAttribute('aria-valuenow', i);
    $('chart').setAttribute('aria-valuetext', `${periodName(period)}: ${rate(value)}`);
  }

  function setHighlight(visibility) {
    chart.crosshair.setAttribute('visibility', visibility);
    chart.marker.setAttribute('visibility', visibility);
  }

  function showPoint(i) {
    active = Math.min(Math.max(i, 0), chart.points.length - 1);
    const [period, value] = chart.points[active];
    const px = chart.x(active);
    const py = chart.y(value);
    chart.crosshair.setAttribute('x1', px);
    chart.crosshair.setAttribute('x2', px);
    chart.marker.setAttribute('cx', px);
    chart.marker.setAttribute('cy', py);
    setHighlight('visible');
    describe(active);

    const tooltip = $('tooltip');
    tooltip.querySelector('strong').textContent = rate(value);
    tooltip.querySelector('span').textContent = periodName(period);
    tooltip.style.transform = 'none';
    tooltip.hidden = false;
    const fitsRight = px + 14 + tooltip.offsetWidth <= chart.width;
    const left = fitsRight ? px + 14 : Math.max(0, px - 14 - tooltip.offsetWidth);
    tooltip.style.transform = `translate(${left}px, ${Math.max(0, py - tooltip.offsetHeight - 14)}px)`;
  }

  function hidePoint() {
    active = null;
    $('tooltip').hidden = true;
    setHighlight('hidden');
  }

  function pointAt(event) {
    const offset = event.clientX - $('chart').getBoundingClientRect().left - chart.margin.left;
    showPoint(Math.round((offset / chart.plotWidth) * (chart.points.length - 1)));
  }

  function onKey(event) {
    if (event.key === 'Escape') hidePoint();
    const last = chart.points.length - 1;
    const current = active ?? last;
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
    showPoint(target);
  }

  $('language').addEventListener('click', (event) => {
    const language = event.target.closest('button')?.dataset.value;
    if (!language) return;
    state.language = language;
    try { localStorage.setItem('language', language); } catch { /* choice just won't be remembered */ }
    render();
  });

  render();

  if (chart) {
    const host = $('chart');
    host.addEventListener('pointermove', pointAt);
    host.addEventListener('pointerdown', pointAt);
    // After a tap, keep the reading on screen until the reader touches elsewhere.
    host.addEventListener('pointerleave', (event) => { if (event.pointerType !== 'touch') hidePoint(); });
    document.addEventListener('pointerdown', (event) => { if (!host.contains(event.target)) hidePoint(); });
    host.addEventListener('focus', () => {
      if (host.matches(':focus-visible')) showPoint(active ?? chart.points.length - 1);
    });
    host.addEventListener('blur', hidePoint);
    host.addEventListener('keydown', onKey);
    new ResizeObserver(() => {
      if (host.querySelector('svg').getBoundingClientRect().width !== chart.width) drawChart();
    }).observe(host);
  }
})();
