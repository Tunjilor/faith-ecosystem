"use client";
// src/components/BlogTranslateLink.tsx
// "Leer en español" button on blog pages. Spanish-only by design.
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isTranslatedRoute, splitLocale, withLocale } from "@/lib/i18n/config";
import { googleTranslateUrl, isGoogleTranslateHost } from "@/lib/i18n/googleTranslate";

export default function BlogTranslateLink() {
  const { locale, path } = splitLocale(usePathname() ?? "/blog");
  const [hidden, setHidden] = useState(false);

  // Already translated: the button would only reload the same page.
  useEffect(() => setHidden(isGoogleTranslateHost(window.location.hostname)), []);
  if (hidden) return null;

  // Posts with a real Spanish version link to it instead of Google's.
  const translated = isTranslatedRoute(path);
  if (translated && locale === "es") return null;

  return (
    <div lang="es" className="mb-6">
      <a
        href={translated ? withLocale(path, "es") : googleTranslateUrl(path)}
        rel={translated ? undefined : "nofollow"}
        className="inline-flex min-h-[44px] items-center rounded-full border border-orange-300/40 bg-orange-400/10 px-5 py-2 text-sm font-semibold text-white transition hover:bg-orange-400/20"
      >
        Leer en español
      </a>
      {!translated && (
        <p className="mt-2 text-xs text-white/60">Traducción automática de Google. Puede tener errores.</p>
      )}
    </div>
  );
}
