import { initPage } from '../lib/page.js';

const bs = {
  date: '31. DECEMBRA 2026. · OAKVILLE LEGACY',
  title: 'Novogodišnji švedski sto',
  intro: 'U cijenu ulaznice uključeni su večera, deserti, neograničena bezalkoholna pića, kafa i čaj te muzika uživo uz Sto Posto Live Band.',
  tickets: 'Kupi ulaznice',
  cashBar: 'Alkoholna pića se posebno plaćaju na šanku.',
  original: 'Originalni jelovnik',
  start: 'Peciva i predjela',
  bread: 'Svježe pečeni hljeb, peciva i krekeri.',
  antipasto: 'Domaći i uvozni sirevi, povrće s roštilja, pureći pršut i domaći prilozi.',
  salad: 'Tikvice pohovane u panko mrvicama i grčka salata.',
  pasta: 'Tjestenina',
  pastaItems: 'Casarecce s paradajzom i bosiljkom te penne alla vodka.',
  mains: 'Pečenje i glavna jela',
  beef: 'Polako pečena govedina klase AAA u vlastitom soku, s hrenom.',
  chicken: 'Pržena piletina na toskanski način, pečeni krompir sa začinskim biljem i sezonsko povrće.',
  dessert: 'Slatki sto',
  sweets: 'Domaće slastice, sitni kolači, torte i sezonski deserti.',
  drinks: 'Bezalkoholna pića',
  beverages: 'Neograničena bezalkoholna pića, svježe pripremljena kafa i čaj.',
  barTitle: 'Alkoholna pića',
  barDetails: 'Alkoholna pića možete kupiti zasebno na šanku.',
  details: 'Oakville Legacy · 31. decembra 2026. · 19:00 – 02:00',
  visit: 'Nastupi i ulaznice'
};

const elements = [...document.querySelectorAll('[data-i18n]')];
const en = Object.fromEntries(elements.map(el => [el.dataset.i18n, el.textContent]));
initPage(locale => {
  const copy = locale === 'bs' ? bs : en;
  document.title = copy.title + ' · Sto Posto Live Band';
  for (const el of elements) el.textContent = copy[el.dataset.i18n] ?? en[el.dataset.i18n];
});
