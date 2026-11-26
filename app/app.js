// NusaStat app: hash router, page renderers and the working controls
// (year selector, chart toggle, sortable table, CSV download, indicator search).
import { META, SERIES, HEADLINES_2024, LABOUR, PROVINCES, RELEASES, SOURCES, METHODS } from './data.js';
import { barChart, lineChart, rankBars, fmt } from './charts.js';

const page = document.getElementById('page');
let state = { year: 2024, growthChart: 'bar', regionSort: 'pop-desc', query: '' };

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function kpiCard(label, value, sub, source) {
  return `<article class="kpi"><div class="kpi-value">${esc(value)}</div>
    <div class="kpi-label">${esc(label)}</div><div class="kpi-sub">${esc(sub)}</div>
    <div class="kpi-src">Source: ${esc(source)}</div></article>`;
}

function chartCard(title, svg, source, note) {
  return `<section class="card chart-card"><h2>${esc(title)}</h2>${svg}
    <p class="src">Source: ${esc(source)}</p>${note ? `<p class="note">${esc(note)}</p>` : ''}</section>`;
}

function yearOptions() {
  return META.years.map((y) => `<option value="${y}"${y === state.year ? ' selected' : ''}>${y}</option>`).join('');
}

// ---------- Overview ----------
function renderOverview() {
  const y = state.year;
  const cards = [
    kpiCard('Population', fmt(SERIES.population.values[y], 1) + 'M', SERIES.population.unit, SERIES.population.source),
    kpiCard('Real GDP growth', fmt(SERIES.gdpGrowth.values[y], 2) + '%', 'Annual change, real GDP', SERIES.gdpGrowth.source),
    kpiCard('Nominal GDP', '$' + fmt(SERIES.gdpNominal.values[y], 1) + 'B', 'Current US dollars', SERIES.gdpNominal.source),
    kpiCard('Inflation', fmt(SERIES.inflation.values[y], 1) + '%', 'Average CPI inflation', SERIES.inflation.source),
    kpiCard('Exports of goods', '$' + fmt(SERIES.exports.values[y], 1) + 'B', 'Merchandise, f.o.b.', SERIES.exports.source),
    kpiCard('GDP per capita (2024)', '$4,925', 'World Bank WDI, 2024', 'World Bank, World Development Indicators'),
  ].join('');
  const releases = RELEASES.map((r) =>
    `<li><span class="tag">${esc(r.tag)}</span><strong>${esc(r.title)}</strong><span class="date">${esc(r.date)}</span></li>`).join('');
  page.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Indonesia &middot; National statistics &middot; Updated ${esc(META.updated)}</p>
      <h1>Indonesia in numbers, <span>2020&ndash;2024</span></h1>
      <p class="lede">Population, the economy, work and welfare &mdash; the headline figures for
      281.6 million people, each with its source and year. Pick a year to see that year's numbers.</p>
      <label class="year-pick">Show year
        <select id="year-select" aria-label="Choose a year">${yearOptions()}</select>
      </label>
    </section>
    <section class="kpi-grid">${cards}</section>
    <div class="two-col">
      ${chartCard('Real GDP growth, % per year', barChart(SERIES.gdpGrowth.values, { label: 'Real GDP growth 2020 to 2024', decimals: 2 }), SERIES.gdpGrowth.source, SERIES.gdpGrowth.note)}
      ${chartCard('Population, million people', lineChart(SERIES.population.values, { label: 'Population 2020 to 2024', decimals: 1 }), SERIES.population.source, SERIES.population.note)}
    </div>
    <section class="card"><h2>Latest releases</h2>
      <ul class="releases">${releases}</ul>
      <p class="note">Full release calendar and methods: see <a href="#/sources">Sources &amp; methods</a>.</p>
    </section>`;
  document.getElementById('year-select').addEventListener('change', (e) => {
    state.year = Number(e.target.value);
    renderOverview();
  });
}

// ---------- Population ----------
function renderPopulation() {
  const facts = [
    kpiCard('Population density', '148.6 /km²', 'People per square kilometre, 2023', 'World Bank WDI'),
    kpiCard('Urban population', '58.8%', 'Share living in urban areas, 2024', 'World Bank WDI'),
    kpiCard('Fertility rate', '2.1', 'Children per woman, 2023', 'World Bank WDI'),
    kpiCard('Life expectancy', '73.6 years', 'At birth, 2024 estimate', 'CIA World Factbook'),
  ].join('');
  page.innerHTML = `
    <h1>Population</h1>
    <p class="lede">Indonesia is the world's fourth most populous country. The 2020 Census counted
    270.2 million people; the mid-year estimate for 2024 is 281.6 million.</p>
    <section class="kpi-grid">${facts}</section>
    <div class="two-col">
      ${chartCard('Population 2020-2024, million', lineChart(SERIES.population.values, { label: 'Population 2020 to 2024', decimals: 1 }), SERIES.population.source, SERIES.population.note)}
      ${chartCard('Largest provinces by population, 2024', rankBars(PROVINCES.map((p) => ({ name: p.name, value: p.pop / 1000 })), { label: 'Largest provinces by population 2024', decimals: 1 }), 'BPS, 2024 mid-year estimates (thousand people)', 'Jawa Barat alone holds 50.3 million people &mdash; more than most European countries.')}
    </div>
    <section class="card"><h2>Reading the numbers</h2>
      <p>Two counts of the same country differ on purpose. BPS runs the census every ten years
      and publishes projections in between (281.6 million for 2024). The UN World Population
      Prospects 2024 medium variant puts 2024 at 283.5 million. The civil registry counts
      registered residents, a different thing again. This site uses the BPS projection as its
      headline and names the UN figure here so you can see the gap.</p></section>`;
}

// ---------- Economy ----------
function renderEconomy() {
  const growth = state.growthChart === 'bar'
    ? barChart(SERIES.gdpGrowth.values, { label: 'Real GDP growth 2020 to 2024', decimals: 2 })
    : lineChart(SERIES.gdpGrowth.values, { label: 'Real GDP growth 2020 to 2024', decimals: 2 });
  page.innerHTML = `
    <h1>Economy</h1>
    <p class="lede">A US$1.40 trillion economy in 2024 &mdash; the 16th largest in the world &mdash;
    growing 5.03% in real terms, with average inflation back inside target at 2.3%.</p>
    <section class="card chart-card"><h2>Real GDP growth, % per year</h2>
      <div class="toggle" role="group" aria-label="Chart type">
        <button id="btn-bar" class="${state.growthChart === 'bar' ? 'active' : ''}">Bars</button>
        <button id="btn-line" class="${state.growthChart === 'line' ? 'active' : ''}">Line</button>
      </div>${growth}
      <p class="src">Source: ${esc(SERIES.gdpGrowth.source)}</p>
      <p class="note">${esc(SERIES.gdpGrowth.note)}</p></section>
    <div class="two-col">
      ${chartCard('Nominal GDP, US$ billion', lineChart(SERIES.gdpNominal.values, { label: 'Nominal GDP 2020 to 2024', decimals: 0, color: '#0e7c7b' }), SERIES.gdpNominal.source, SERIES.gdpNominal.note)}
      ${chartCard('Consumer price inflation, % average', lineChart(SERIES.inflation.values, { label: 'Inflation 2020 to 2024', decimals: 1, color: '#e36414' }), SERIES.inflation.source, SERIES.inflation.note)}
    </div>
    <div class="two-col">
      ${chartCard('Exports of goods, US$ billion', barChart(SERIES.exports.values, { label: 'Exports 2020 to 2024', decimals: 1, color: '#12355b' }), SERIES.exports.source, SERIES.exports.note)}
      <section class="card"><h2>Trade in 2024</h2>
        <dl class="facts">
          <div><dt>Exports of goods</dt><dd>$264.7 billion</dd></div>
          <div><dt>Imports of goods</dt><dd>$233.7 billion</dd></div>
          <div><dt>Trade balance</dt><dd>+$31.0 billion surplus</dd></div>
          <div><dt>Largest export market</dt><dd>China, 22.5% of goods exports</dd></div>
          <div><dt>Top export goods</dt><dd>Mineral fuels and oils, 20.8%</dd></div>
        </dl>
        <p class="src">Source: World Bank / EIU, from BPS trade statistics, 2024.</p></section>
    </div>`;
  document.getElementById('btn-bar').addEventListener('click', () => { state.growthChart = 'bar'; renderEconomy(); });
  document.getElementById('btn-line').addEventListener('click', () => { state.growthChart = 'line'; renderEconomy(); });
}

// ---------- Labour & welfare ----------
function renderLabour() {
  const cards = Object.values(LABOUR).map((d) =>
    kpiCard(d.label, fmt(d.value, d.decimals) + (d.unit ? ' ' + d.unit : ''), d.when, d.source)).join('');
  const notes = Object.values(LABOUR).map((d) => `<li><strong>${esc(d.label)}:</strong> ${esc(d.note)}</li>`).join('');
  page.innerHTML = `
    <h1>Work &amp; welfare</h1>
    <p class="lede">Unemployment fell to 4.91% in August 2024 and poverty to 8.57% in September 2024.
    Human development kept rising: the HDI reached 75.02 in 2024.</p>
    <section class="kpi-grid">${cards}</section>
    <section class="card"><h2>What the figures mean</h2><ul class="notes">${notes}</ul>
      <p class="note">Unemployment is the open unemployment rate: people without work who are
      looking for it, as a share of the labour force. The widest gap in the country is regional:
      in 2024 the rate ran from 1.32% in Papua Pegunungan to 6.75% in Jawa Barat (BPS).</p></section>`;
}

// ---------- Regions ----------
function sortedProvinces() {
  const list = [...PROVINCES];
  if (state.regionSort === 'pop-desc') list.sort((a, b) => b.pop - a.pop);
  if (state.regionSort === 'pop-asc') list.sort((a, b) => a.pop - b.pop);
  if (state.regionSort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderRegions() {
  const rows = sortedProvinces().map((p, i) => `<tr>
      <td>${i + 1}</td><td>${esc(p.name)}</td>
      <td class="num">${fmt(p.pop / 1000, 2)}</td>
      <td class="num">${p.unemployment === null ? '&mdash;' : fmt(p.unemployment, 2) + '%'}</td>
    </tr>`).join('');
  page.innerHTML = `
    <h1>Regions</h1>
    <p class="lede">38 provinces, one country. Five of the six largest provinces are on Java.
    Sort the table or compare the eight largest below.</p>
    <section class="card">
      <div class="table-bar">
        <h2>Population by province, 2024</h2>
        <label>Sort
          <select id="region-sort">
            <option value="pop-desc"${state.regionSort === 'pop-desc' ? ' selected' : ''}>Largest first</option>
            <option value="pop-asc"${state.regionSort === 'pop-asc' ? ' selected' : ''}>Smallest first</option>
            <option value="name"${state.regionSort === 'name' ? ' selected' : ''}>By name A-Z</option>
          </select>
        </label>
      </div>
      <table class="data-table">
        <thead><tr><th>#</th><th>Province</th><th class="num">Population (million)</th><th class="num">Unemployment (%)</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="src">Source: BPS, 2024 mid-year estimates. Unemployment: BPS 2024; only Jawa Barat's
      rate (6.75%) is printed here &mdash; the rest are published by BPS but were not re-checked
      for this site, so they show as a dash.</p>
    </section>
    ${chartCard('Eight largest provinces, million people, 2024', rankBars(PROVINCES.map((p) => ({ name: p.name, value: p.pop / 1000 })), { label: 'Eight largest provinces 2024', decimals: 1 }), 'BPS, 2024 mid-year estimates', 'Java holds about 56% of the national population on about 7% of its land.')}
    <section class="card"><h2>Where the gaps are</h2>
      <p>Unemployment in 2024 ran from 1.32% in Papua Pegunungan to 6.75% in Jawa Barat, and
      poverty from 4.0% in Bali to about 30% in Papua Pegunungan (BPS). The national
      averages &mdash; 4.91% unemployed, 8.57% poor &mdash; hide that spread, which is why this
      site shows the regions beside the national figure.</p></section>`;
  document.getElementById('region-sort').addEventListener('change', (e) => {
    state.regionSort = e.target.value;
    renderRegions();
  });
}

// ---------- Sources & methods ----------
function downloadCsv() {
  const lines = ['indicator,year,value,unit,source'];
  for (const [key, s] of Object.entries(SERIES)) {
    for (const y of META.years) lines.push(`"${s.label}",${y},${s.values[y]},"${s.unit}","${s.source}"`);
  }
  for (const p of PROVINCES) lines.push(`"Population of ${p.name}",2024,${(p.pop / 1000).toFixed(2)},"million people","BPS, 2024 mid-year estimates"`);
  const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'nusastat-indonesia-2020-2024.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}

function renderSources() {
  const query = state.query.trim().toLowerCase();
  const all = [
    ...Object.values(SERIES).map((s) => ({ label: s.label, source: s.source, note: s.note })),
    ...Object.values(LABOUR).map((d) => ({ label: d.label, source: d.source, note: d.note })),
  ];
  const shown = query ? all.filter((d) => (d.label + ' ' + d.source).toLowerCase().includes(query)) : all;
  const rows = shown.map((d) => `<tr><td>${esc(d.label)}</td><td>${esc(d.source)}</td><td>${esc(d.note)}</td></tr>`).join('')
    || '<tr><td colspan="3">No indicator matches that search.</td></tr>';
  page.innerHTML = `
    <h1>Sources &amp; methods</h1>
    <p class="lede">Every figure on this site names its source. Download the data, search the
    indicator list, or read how the numbers are made.</p>
    <section class="card">
      <div class="table-bar"><h2>Search indicators</h2>
        <input id="indicator-search" type="search" placeholder="Try &quot;unemployment&quot; or &quot;BPS&quot;" value="${esc(state.query)}" aria-label="Search indicators">
      </div>
      <table class="data-table">
        <thead><tr><th>Indicator</th><th>Source</th><th>Note</th></tr></thead><tbody>${rows}</tbody>
      </table>
      <p><button id="csv-btn" class="btn">Download all data as CSV</button></p>
    </section>
    <section class="card"><h2>Sources</h2>
      <ul class="notes">${SOURCES.map((s) => `<li><strong>${esc(s.name)}</strong> (${esc(s.url)}) &mdash; ${esc(s.what)}.</li>`).join('')}</ul></section>
    <section class="card"><h2>Methods</h2>
      <ol class="notes">${METHODS.map((m) => `<li>${esc(m)}</li>`).join('')}</ol>
      <p class="note">How to cite: NusaStat, Indonesia in numbers 2020-2024, accessed 26 November 2026.
      Cite the original source named on each figure for formal use.</p></section>`;
  const input = document.getElementById('indicator-search');
  input.addEventListener('input', (e) => { state.query = e.target.value; renderSources(); input.focus(); const v = input.value; input.setSelectionRange(v.length, v.length); });
  document.getElementById('csv-btn').addEventListener('click', downloadCsv);
}

// ---------- Router ----------
const ROUTES = {
  '': renderOverview,
  '/': renderOverview,
  '/population': renderPopulation,
  '/economy': renderEconomy,
  '/labour': renderLabour,
  '/regions': renderRegions,
  '/sources': renderSources,
};

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const fn = ROUTES[hash] || renderOverview;
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('current', a.getAttribute('href') === '#' + hash || (hash === '/' && a.getAttribute('href') === '#/'));
  });
  fn();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
