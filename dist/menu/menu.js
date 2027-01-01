import { initPage } from '../lib/page.js';

const bs = {
  date: '31. decembra 2026. · Oakville Legacy',
  ended: 'Naš novogodišnji doček je završen. Hvala vam što ste s nama dočekali 2027. godinu.',
  shows: 'Naredni nastupi',
  book: 'Rezervišite bend'
};

const englishTitle = document.title;
initPage(bs, locale => {
  document.title = locale === 'bs' ? 'Hvala, Oakville! | Sto Posto Live Band' : englishTitle;
});
