/**
 * Free Google Website Translator integration (no API key, no billing).
 *
 * The visitor's choice is stored in Google's own `googtrans` cookie ("/en/fr").
 * Changing language reloads the page; on load, the Google script is added ONLY
 * if a non-English language is stored, so English visitors never download it.
 * Arabic also flips the page direction to right-to-left.
 */
export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'it', label: 'Italiano', short: 'IT' },
  { code: 'tr', label: 'Türkçe', short: 'TR' },
  { code: 'vi', label: 'Tiếng Việt', short: 'VI' },
  { code: 'mn', label: 'Монгол', short: 'MN' },
  { code: 'ar', label: 'العربية', short: 'AR', rtl: true },
];

const COOKIE = 'googtrans';
const SCRIPT_ID = 'google-translate-script';

export function getCurrentLanguage() {
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=/[^/]*/([a-z-]+)`));
  const code = match?.[1];
  return LANGUAGES.some((l) => l.code === code) ? code : 'en';
}

function writeCookie(value, maxAge) {
  const base = `${COOKIE}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
  document.cookie = base;
  // Google may also have written a domain-scoped copy; clear/overwrite that one too.
  const host = window.location.hostname;
  if (host && host.includes('.')) document.cookie = `${base}; domain=${host}`;
}

export function setLanguage(code) {
  if (code === 'en') writeCookie('', 0);
  else writeCookie(`/en/${code}`, 60 * 60 * 24 * 365);
  window.location.reload();
}

/**
 * Google's translator rewrites text nodes React owns. When React later removes or
 * inserts one of those wrapped nodes it can throw and blank the page. This is the
 * widely used guard: skip the operation instead of crashing.
 */
function guardReactDom() {
  const { removeChild, insertBefore } = Node.prototype;
  Node.prototype.removeChild = function guardedRemove(child) {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child);
  };
  Node.prototype.insertBefore = function guardedInsert(newNode, ref) {
    if (ref && ref.parentNode !== this) return newNode;
    return insertBefore.call(this, newNode, ref);
  };
}

export function initTranslation() {
  const code = getCurrentLanguage();
  const lang = LANGUAGES.find((l) => l.code === code);
  document.documentElement.lang = code;
  document.documentElement.dir = lang?.rtl ? 'rtl' : 'ltr';
  if (code === 'en' || document.getElementById(SCRIPT_ID)) return;

  guardReactDom();
  const holder = document.createElement('div');
  holder.id = 'google_translate_element';
  holder.hidden = true;
  document.body.appendChild(holder);

  window.googleTranslateElementInit = () => {
    // eslint-disable-next-line no-new
    new window.google.translate.TranslateElement(
      { pageLanguage: 'en', includedLanguages: 'fr,es,ru,de,it,tr,vi,mn,ar', autoDisplay: false },
      'google_translate_element',
    );
  };
  const script = document.createElement('script');
  script.id = SCRIPT_ID;
  script.async = true;
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  document.body.appendChild(script);
}
