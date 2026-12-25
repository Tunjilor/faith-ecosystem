// src/lib/i18n/googleTranslate.ts
// Blog posts have no Spanish version, so the blog offers Google's machine
// translation instead. Google serves the translated page from its own domain.
const SITE_ORIGIN = "https://faithcompanionai.com";
const TRANSLATE_ORIGIN = "https://faithcompanionai-com.translate.goog";

export { SITE_ORIGIN };

export function isBlogPath(path: string) {
  return path === "/blog" || path.startsWith("/blog/");
}

/** Google Translate (English to Spanish) address for an English site path. */
export function googleTranslateUrl(path: string) {
  return `${TRANSLATE_ORIGIN}${path}?_x_tr_sl=en&_x_tr_tl=es&_x_tr_hl=es`;
}

/** True when the page is being viewed inside Google Translate. */
export function isGoogleTranslateHost(hostname: string) {
  return hostname.endsWith(".translate.goog");
}
