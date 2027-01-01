import { SITE_CONFIG } from '../data.js';

const preferenceKey = 'sto-posto-language-v2';

// The English HTML is also the no-script page. Translate only leaf text and
// named attributes, leaving focus, dialogs and any provider iframe intact.
export function initPage(bs, onChange) {
  const buttons = document.querySelectorAll('[data-lang]');
  const entries = [];
  for (const [name, attr] of [['i18n', 'textContent'], ['label', 'aria-label'], ['alt', 'alt']]) {
    document.querySelectorAll('[data-' + name + ']').forEach(node => {
      const text = attr === 'textContent' ? node.textContent : node.getAttribute(attr);
      entries.push({ node, attr, text, key: node.dataset[name] });
    });
  }
  function apply(locale) {
    document.documentElement.lang = locale;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === locale)));
    for (const { node, attr, text, key } of entries) {
      const copy = locale === 'bs' ? bs[key] ?? text : text;
      if (attr === 'textContent') node.textContent = copy;
      else node.setAttribute(attr, copy);
    }
    onChange(locale);
  }
  function refresh() {
    let locale = SITE_CONFIG.defaultLocale;
    try {
      locale = localStorage.getItem(preferenceKey) || locale;
    } catch { /* Language still works with storage disabled. */ }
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
