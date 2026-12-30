// src/lib/i18n/config.ts
//
// Single source of truth for locales and for which routes have a real Spanish
// translation. Imported by middleware (Edge runtime), so keep this file free of
// Node/React/server-only imports.

export const LOCALES = ["en", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** Cookie the switcher writes. Informational only: the URL is the source of truth. */
export const LOCALE_COOKIE = "NEXT_LOCALE";
/** Request header the middleware sets for server components. */
export const LOCALE_HEADER = "x-locale";
/** Request header carrying the route path without its locale prefix ("/es/x" -> "/x"). */
export const ROUTE_PATH_HEADER = "x-route-path";

/**
 * Routes (English paths, no /es prefix) whose Spanish version is fully
 * translated and ready to index. Adding a route here:
 *   - stops middleware sending X-Robots-Tag: noindex on its /es version
 *   - adds the /es URL and hreflang alternates to the sitemap
 *   - makes localizedHref() keep Spanish readers on /es for links to it
 */
export const TRANSLATED_ROUTES: readonly string[] = [
  "/",
  "/tools/tithe",
  "/tools/prayer",
  "/tools/verse",
  "/tools/devotional",
  "/tithing",
  "/biblequiz",
  "/resources",
  "/faq",
  "/about",
  "/contact",
  // Blog posts with a Spanish version in src/app/blog/content.es.tsx.
  "/blog/bible-quiz-questions-and-answers",
  // Topic hub, and topics with a Spanish version in src/app/topics/data.es.ts.
  "/topics",
  "/topics/anxiety",
  "/topics/fear",
  "/topics/peace",
  "/topics/hope",
  "/topics/strength",
  "/topics/healing",
  "/topics/bible-verses-for-grief",
  "/topics/bible-verses-for-depression",
  "/topics/bible-verses-for-loneliness",
  "/topics/prayer-for-protection-over-my-family",
  "/topics/prayer-for-a-struggling-marriage",
  "/topics/prayer-for-financial-provision",
  "/topics/new-year",
  "/topics/easter",
  "/topics/psalm-23",
  "/topics/psalm-91",
  "/topics/psalm-121",
  "/topics/faith",
  "/topics/forgiveness",
  "/topics/gratitude",
  "/topics/bible-verses-for-when-you-cant-sleep",
  "/topics/prayer-for-a-sick-parent",
  // Account pages set their own robots noindex, so they never enter search.
  "/login",
  "/reset-password",
  "/dashboard",
  "/saved",
  "/profile",
];

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Normalise a path for registry lookups: no trailing slash (except "/"). */
function normalise(path: string) {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/** Dynamic routes with Spanish versions. Each sets its own robots tags. */
const TRANSLATED_PREFIXES: readonly string[] = ["/biblequiz/results/"];

export function isTranslatedRoute(path: string) {
  const route = normalise(path);
  return TRANSLATED_ROUTES.includes(route) || TRANSLATED_PREFIXES.some((prefix) => route.startsWith(prefix));
}

/**
 * hreflang alternates for a route (English path), or undefined when the route
 * has no real Spanish translation. Use this for `alternates.languages` in page
 * metadata so untranslated pages never point Google at a noindexed /es URL.
 * Pass `base` to get absolute URLs; relative paths resolve via metadataBase.
 */
export function hreflangAlternates(path: string, base = "") {
  if (!isTranslatedRoute(path)) return undefined;
  const en = normalise(path);
  return {
    en: `${base}${en}`,
    es: `${base}${withLocale(en, "es")}`,
    "x-default": `${base}${en}`,
  };
}

/** Split "/es/tools/tithe" into { locale: "es", path: "/tools/tithe" }. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  for (const locale of LOCALES) {
    if (pathname === `/${locale}`) return { locale, path: "/" };
    if (pathname.startsWith(`/${locale}/`)) return { locale, path: pathname.slice(locale.length + 1) };
  }
  return { locale: DEFAULT_LOCALE, path: pathname };
}

/** Prefix an English path for a locale: ("/tools/tithe", "es") -> "/es/tools/tithe". */
export function withLocale(path: string, locale: Locale) {
  if (locale === DEFAULT_LOCALE) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
