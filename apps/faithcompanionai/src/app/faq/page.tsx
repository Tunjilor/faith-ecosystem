// src/app/faq/page.tsx
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { infoPages } from "@/lib/i18n/dictionaries/infoPages";
import { simpleLocalizedMetadata } from "@/lib/i18n/metadata";
import { getLocale } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  return simpleLocalizedMetadata("/faq", getLocale(), {
    en: {
      title: "FAQ",
      description:
        "Frequently asked questions about Faith Companion AI, including free access and how the tools work.",
    },
    es: {
      title: "Preguntas frecuentes",
      description:
        "Respuestas sobre Faith Companion AI: si es gratis, cómo iniciar sesión, qué Biblia usamos y cómo funcionan las herramientas.",
    },
  });
}

export default function FAQPage() {
  const locale = getLocale();
  const t = infoPages[locale].faq;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(locale === "es" ? { inLanguage: "es" } : {}),
    mainEntity: t.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={schema} />

      <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur md:p-10">
        <h1 className="text-3xl font-bold text-white md:text-4xl">{t.heading}</h1>

        <div className="mt-8 space-y-4">
          {t.items.map((item) => (
            <details
              key={item.q}
              className="rounded-[22px] border border-white/10 bg-black/15 p-5"
            >
              <summary className="cursor-pointer list-none text-sm font-semibold text-white md:text-base">
                {item.q}
              </summary>
              <p className="mt-3 text-sm leading-7 text-white/70 md:text-base">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </main>
  );
}