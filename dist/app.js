import { SITE_CONFIG } from './data.js';
import { validateSiteConfig } from './lib/events.js';
import { initPage } from './lib/page.js';

const bs = {
  skip: 'Preskoči na sadržaj',
  home: 'Sto Posto Live Band, početna stranica',
  nav: 'Glavni meni',
  band: 'O bendu',
  contact: 'Angažman',
  shows: 'Nastupi',
  groupAlt: 'Promotivni portret trojice muzičara grupe Sto Posto Live Band',
  location: 'Toronto, Kanada',
  intro: 'Bosanska muzika uživo za vaše proslave u Torontu i šire.',
  book: 'Rezervišite bend',
  next: 'Naredni nastupi',
  date: '31. decembra 2026.',
  thanks: 'Hvala vam što ste s nama uz pjesmu i ples dočekali 2027. godinu. Sva trojica vam želimo puno zdravlja i godinu punu muzike.',
  trio: 'Upoznajte nas',
  story: 'Nas trojicu vežu bosanski korijeni, a danas nam je dom u Torontu. Najdraže nam je kad cijela sala s nama zapjeva refren.',
  accordion: 'Harmonika',
  accordionOpen: 'Otvori portret harmonikaša',
  accordionAlt: 'Harmonikaš s crnom harmonikom',
  vocals: 'Vokal',
  vocalsOpen: 'Otvori portret pjevača',
  vocalsAlt: 'Pjevač u crnom sakou s uzorkom',
  bass: 'Bas gitara',
  bassOpen: 'Otvori portret basiste',
  bassAlt: 'Basista s bas gitarom',
  follow: 'Javne nastupe najavljujemo na Facebooku. Ulaznice ćete naći ovdje čim potvrdimo termine.',
  facebook: 'Pratite nas na Facebooku',
  listings: 'Termini i ulaznice',
  shop: 'Otvorite Ticket Tailor',
  help: 'Pomoć oko narudžbe',
  enquiry: 'Javite nam datum, grad ili naziv sale i šta slavite. Odgovorit ćemo vam da li smo slobodni.',
  message: 'Javite nam se na Facebooku',
  share: 'Podijelite stranicu',
  privacy: 'Privatnost',
  privacyCopy: 'Ova stranica pamti izbor jezika u vašem pregledniku. Otvaranjem termina učitava se Ticket Tailor, koji obrađuje kupovinu i podatke o ulaznicama. Facebook obrađuje poruke poslane putem njihove stranice. Naša stranica ne prikuplja podatke o plaćanju.',
  portrait: 'Portret člana benda',
  close: 'Zatvori',
  top: 'Na vrh stranice'
};

const $ = selector => document.querySelector(selector);
const config = validateSiteConfig(SITE_CONFIG);
if (config.valid) {
  if (SITE_CONFIG.facebookUrl) {
    document.querySelectorAll('[data-facebook]').forEach(link => link.href = SITE_CONFIG.facebookUrl);
  }
  const { email, phone, instagramUrl } = SITE_CONFIG;
  const channels = [
    [email, 'mailto:' + email],
    [phone, 'tel:' + phone?.replace(/[^+\d]/g, '')],
    ['Instagram', instagramUrl]
  ];
  for (const [label, href] of channels) {
    if (!label || !href) continue;
    const link = document.createElement('a');
    link.className = 'text-link';
    link.href = href;
    link.textContent = label;
    $('#more-contacts').append(link);
  }
}

// Keep the provider snippet inert until someone asks for listings. Importing
// the template runs the original script in the visible widget container once.
const office = $('#ticket-box-office');
function loadListings() {
  const template = $('#box-office-template');
  if (office.open && template) template.replaceWith(document.importNode(template.content, true));
}
function openDirectLink() {
  if (location.hash !== '#ticket-box-office') return;
  office.open = true;
  loadListings();
}
office.addEventListener('toggle', loadListings);
window.addEventListener('hashchange', openDirectLink);
openDirectLink();

const photo = $('#full-photo');
let source;
document.querySelectorAll('[data-photo]').forEach(button => {
  button.addEventListener('click', () => {
    source = button.querySelector('img');
    photo.alt = source.alt;
    photo.src = source.src;
    $('#photo-dialog').showModal();
  });
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
});
$('#privacy-button').hidden = false;
$('#privacy-button').addEventListener('click', () => $('#privacy-dialog').showModal());

const share = $('#share-button');
const status = $('#share-status');
share.hidden = !(navigator.share || navigator.clipboard);
share.addEventListener('click', async () => {
  const url = location.origin + location.pathname;
  const bosnian = document.documentElement.lang === 'bs';
  try {
    if (navigator.share) return await navigator.share({ title: SITE_CONFIG.bandName, url });
    await navigator.clipboard.writeText(url);
    status.textContent = bosnian ? 'Link je kopiran.' : 'Link copied.';
  } catch (error) {
    if (error.name !== 'AbortError') status.textContent = url;
  }
});
$('#year').textContent = new Date().getFullYear();
const englishTitle = document.title;
initPage(bs, locale => {
  document.title = locale === 'bs' ? 'Sto Posto Live Band | Bosanska muzika u Torontu' : englishTitle;
  if (source) photo.alt = source.alt;
  status.textContent = '';
});
