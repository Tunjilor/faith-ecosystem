"use client";
// src/components/LanguageSwitcher.tsx
// EN | ES toggle that keeps the reader on the same page (and query/hash).
// The current locale comes from LocaleContext, which the server fills from the
// URL, so server and client render the same markup (no window access in render).
import { useLocale } from "@/context/LocaleContext";
import { LOCALES, LOCALE_COOKIE, isTranslatedRoute, splitLocale, withLocale, type Locale } from "@/lib/i18n/config";
import { SITE_ORIGIN, googleTranslateUrl, isBlogPath, isGoogleTranslateHost } from "@/lib/i18n/googleTranslate";
import { nav } from "@/lib/i18n/dictionaries/nav";

const LABELS: Record<Locale, string> = { en: "EN", es: "ES" };
const NAMES: Record<Locale, string> = { en: "English", es: "Español" };

export default function LanguageSwitcher() {
  const current = useLocale();

  function switchTo(code: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${code};path=/;max-age=${60 * 60 * 24 * 365};samesite=lax`;
    // Read the browser URL at click time (never during render).
    const { path } = splitLocale(window.location.pathname);
    // Blog pages without a Spanish version: ES opens Google's translation.
    if (code === "es" && isBlogPath(path) && !isTranslatedRoute(path)) {
      window.location.href = googleTranslateUrl(path);
      return;
    }
    // Inside Google Translate, go back to the real site and drop its parameters.
    if (isGoogleTranslateHost(window.location.hostname)) {
      window.location.href = `${SITE_ORIGIN}${withLocale(path, code)}`;
      return;
    }
    window.location.href = `${withLocale(path, code)}${window.location.search}${window.location.hash}`;
  }

  return (
    <div className="flex items-center gap-0.5 px-1 text-xs font-semibold" aria-label={nav[current].languageSwitcher}>
      {LOCALES.map((code, i) => (
        <span key={code} className="flex items-center gap-0.5">
          {i > 0 && <span className="text-white/20">|</span>}
          <button
            type="button"
            onClick={() => switchTo(code)}
            lang={code}
            aria-label={NAMES[code]}
            className={`inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-md px-1.5 ${
              code === current
                ? "text-white cursor-default"
                : "text-white/60 transition hover:bg-white/10 hover:text-white"
            }`}
            aria-current={code === current ? "true" : undefined}
            disabled={code === current}
          >
            {LABELS[code]}
          </button>
        </span>
      ))}
    </div>
  );
}
