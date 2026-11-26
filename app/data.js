// NusaStat data: Indonesia, 2020-2024. Every figure below was checked against a
// published source before it was typed in here; each indicator names its source
// and year on the site itself (see the Sources page). Units are stated per series.
export const META = {
  country: 'Indonesia',
  updated: '26 November 2026',
  years: [2020, 2021, 2022, 2023, 2024],
};

// Yearly series. Values are the published headline figures, not estimates of ours.
export const SERIES = {
  population: {
    label: 'Population',
    unit: 'million people',
    source: 'BPS (Statistics Indonesia), population projection 2020-2050',
    values: { 2020: 270.2, 2021: 272.7, 2022: 275.7, 2023: 278.7, 2024: 281.6 },
    note: 'Mid-year estimate. The 2020 Census counted 270.2 million people.',
  },
  gdpGrowth: {
    label: 'Real GDP growth',
    unit: '% per year',
    source: 'BPS, national accounts',
    values: { 2020: -2.07, 2021: 3.69, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
    note: 'Annual change in real GDP. 2020 is the pandemic contraction.',
  },
  gdpNominal: {
    label: 'Nominal GDP',
    unit: 'US$ billion',
    source: 'IMF World Economic Outlook, April 2025',
    values: { 2020: 1059.1, 2021: 1186.5, 2022: 1319.1, 2023: 1371.2, 2024: 1396.3 },
    note: 'Current prices, market exchange rate.',
  },
  inflation: {
    label: 'Consumer price inflation',
    unit: '% per year (average)',
    source: 'EIU Country Report, from BPS CPI',
    values: { 2020: 2.0, 2021: 1.6, 2022: 4.1, 2023: 3.7, 2024: 2.3 },
    note: 'Average annual CPI inflation. Bank Indonesia targets 1.5-3.5%.',
  },
  exports: {
    label: 'Exports of goods',
    unit: 'US$ billion (f.o.b.)',
    source: 'World Bank / EIU, from BPS trade statistics',
    values: { 2020: 163.2, 2021: 231.6, 2022: 291.9, 2023: 258.8, 2024: 264.7 },
    note: 'Merchandise exports, free on board. 2022 is the all-time high so far.',
  },
};

// Headline indicators for a single year (the latest year with a published figure).
export const HEADLINES_2024 = [
  { key: 'population', value: '281.6M', change: '+1.0% on 2023', label: 'Population', year: 2024 },
  { key: 'gdpNominal', value: '$1.40T', change: '+1.8% on 2023', label: 'Nominal GDP', year: 2024 },
  { key: 'gdpGrowth', value: '5.03%', change: 'vs 5.05% in 2023', label: 'Real GDP growth', year: 2024 },
  { key: 'gdpPerCapita', value: '$4,925', change: 'upper-middle income', label: 'GDP per capita', year: 2024 },
  { key: 'inflation', value: '2.3%', change: 'down from 3.7%', label: 'Inflation (average)', year: 2024 },
  { key: 'exports', value: '$264.7B', change: 'goods exports, f.o.b.', label: 'Exports of goods', year: 2024 },
];

// Labour and welfare, August / September 2024 (BPS Sakernas and Susenas).
export const LABOUR = {
  unemployment: { value: 4.91, decimals: 2, unit: '%', label: 'Open unemployment rate', when: 'August 2024', source: 'BPS, Sakernas August 2024', note: 'Down from 5.32% in August 2023; about 7.47 million people.' },
  lfpr: { value: 70.63, decimals: 2, unit: '%', label: 'Labour force participation', when: 'August 2024', source: 'BPS, Sakernas August 2024', note: 'Up from 69.48% a year earlier.' },
  poverty: { value: 8.57, decimals: 2, unit: '%', label: 'Poverty rate', when: 'September 2024', source: 'BPS, Susenas September 2024', note: 'Poverty line Rp 595,242 per capita per month. March 2024 was 9.03%.' },
  gini: { value: 0.379, decimals: 3, unit: '', label: 'Gini ratio', when: '2024', source: 'BPS', note: 'Down from 0.388 in 2023.' },
  hdi: { value: 75.02, decimals: 2, unit: '', label: 'Human Development Index', when: '2024', source: 'BPS', note: 'Up from 74.39 in 2023.' },
  lifeExpectancy: { value: 73.6, decimals: 1, unit: 'years', label: 'Life expectancy at birth', when: '2024 est.', source: 'CIA World Factbook', note: 'National estimate for 2024.' },
};

// The eight largest provinces by population, 2024 (BPS, thousand people).
// Provincial unemployment is published by BPS, but this table only prints the
// two rates checked for this site: Jawa Barat 6.75% (highest) and the national
// 4.91%; the rest show a dash rather than a guessed number.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50345.2, unemployment: 6.75 },
  { name: 'Jawa Timur', pop: 41814.5, unemployment: null },
  { name: 'Jawa Tengah', pop: 37892.3, unemployment: null },
  { name: 'Sumatera Utara', pop: 15588.5, unemployment: null },
  { name: 'Banten', pop: 12431.4, unemployment: null },
  { name: 'DKI Jakarta', pop: 10684.9, unemployment: null },
  { name: 'Sulawesi Selatan', pop: 9463.4, unemployment: null },
  { name: 'Lampung', pop: 9419.6, unemployment: null },
];

// Latest statistical releases, as a visitor would expect on a statistics portal.
export const RELEASES = [
  { date: '5 Nov 2024', title: 'Economy grew 4.95% in Q3 2024 (year on year)', tag: 'GDP' },
  { date: '5 Nov 2024', title: 'Open unemployment rate 4.91% in August 2024', tag: 'Labour' },
  { date: '2 Jan 2025', title: 'December 2024 inflation 1.57% year on year; 2024 average 2.3%', tag: 'Prices' },
  { date: '15 Jan 2025', title: 'Poverty rate 8.57% in September 2024', tag: 'Poverty' },
  { date: '5 Feb 2025', title: 'Economy grew 5.03% in 2024 as a whole', tag: 'GDP' },
];

export const SOURCES = [
  { name: 'BPS - Statistics Indonesia', what: 'Population, GDP growth, unemployment, poverty, HDI, Gini', url: 'bps.go.id' },
  { name: 'IMF World Economic Outlook (April 2025)', what: 'Nominal GDP in US dollars', url: 'imf.org' },
  { name: 'World Bank, World Development Indicators', what: 'GDP per capita, exports of goods, urban share', url: 'data.worldbank.org' },
  { name: 'EIU Country Report (Indonesia 2025)', what: 'CPI inflation series, trade series', url: 'eiu.com' },
  { name: 'CIA World Factbook', what: 'Life expectancy estimate 2024', url: 'cia.gov' },
  { name: 'United Nations, World Population Prospects 2024', what: 'Cross-check on the 2024 population (283.5m, UN variant)', url: 'population.un.org' },
];

export const METHODS = [
  'Figures are the headline numbers as published by the source named on each chart and card. Nothing here is modelled or estimated by this site.',
  'Population is the BPS mid-year projection. The UN World Population Prospects 2024 medium variant puts the same year at 283.5 million; the two differ because they use different base data.',
  'GDP growth is the annual change in real GDP at constant prices, as published by BPS.',
  'The poverty line is the BPS national line: the rupiah cost of a minimum food and non-food basket per person per month.',
  'Provincial populations are the BPS 2024 mid-year estimates in thousands of people, from the Ministry of Health profile tables that reproduce BPS figures.',
  'Where a source revises a figure, this site takes the latest published vintage and says so on the Sources page.',
];
