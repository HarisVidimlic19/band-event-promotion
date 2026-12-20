import { SITE_CONFIG } from '../data.js';

const preferenceKey = 'sto-posto-language-v2';

// Keep seasonal content separate from the year-round box office.
export function initPage(render) {
  const buttons = document.querySelectorAll('[data-lang]');
  function apply(locale) {
    document.documentElement.lang = locale;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === locale)));
    render(locale);
  }

  function refresh() {
    const now = Date.now();
    document.querySelectorAll('[data-event-end]').forEach(element => {
      const ended = now >= Date.parse(element.dataset.eventEnd);
      element.hidden = element.hasAttribute('data-after-event') ? !ended : ended;
    });
    let locale = SITE_CONFIG.defaultLocale;
    try {
      locale = localStorage.getItem(preferenceKey) || locale;
    } catch { /* Optional preference. */ }
    apply(locale === 'bs' ? 'bs' : 'en');
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    apply(button.dataset.lang);
    try {
      localStorage.setItem(preferenceKey, button.dataset.lang);
    } catch { /* Optional preference. */ }
  }));
  refresh();
  window.addEventListener('pageshow', event => {
    if (event.persisted) refresh();
  });
}
