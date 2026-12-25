// src/app/resources/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { withLocale } from "@/lib/i18n/config";
import { infoPages } from "@/lib/i18n/dictionaries/infoPages";
import { localizedHref } from "@/lib/i18n/links";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { getLocale } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  return localizedMetadata("/resources", getLocale(), {
    en: {
      // Root layout applies the "%s | Faith Companion AI" title template — no brand here.
      // Title/description lead with "AI prayer" + "Bible verse" — the terms this page is
      // already surfacing for in Search Console ("prayer bible verses using ai").
      title: "Free AI Prayer & Bible Verse Tools",
      description:
        "Free Christian resources: AI prayer generator, Bible verse finder, devotionals, Bible quiz, and Scripture memory. Scripture-grounded, made for daily use.",
      ogTitle: "Free AI Prayer & Bible Verse Tools | Faith Companion AI",
      image: "/brand/og-quiz.png",
      imageAlt: "Faith Companion AI Resources",
      keywords: [
        "Christian resources",
        "Bible study tools",
        "AI prayer generator",
        "Christian devotional app",
        "Scripture memory",
        "daily Bible verse",
        "Bible quiz online",
        "faith tools online",
        "free Christian app",
      ],
    },
    es: {
      title: "Recursos cristianos gratis: oraciones, versículos y trivia",
      description:
        "Recursos cristianos gratis en español: crea oraciones, encuentra versículos, lee devocionales, juega la trivia bíblica y calcula tu diezmo.",
      ogTitle: "Recursos cristianos gratis | Faith Companion AI",
      image: "/brand/og-default-es.png",
      imageAlt: "Faith Companion AI",
      keywords: ["recursos cristianos", "recursos cristianos gratis", "herramientas cristianas", "oraciones y versículos"],
    },
  });
}

export default function ResourcesPage() {
  const locale = getLocale();
  const t = infoPages[locale].resources;
  const pageUrl = `https://faithcompanionai.com${withLocale("/resources", locale)}`;
  const homeUrl = locale === "es" ? "https://faithcompanionai.com/es" : "https://faithcompanionai.com/";
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: t.schema.name,
      url: pageUrl,
      description: t.schema.description,
      ...(locale === "es" ? { inLanguage: "es" } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.schema.home, item: homeUrl },
        { "@type": "ListItem", position: 2, name: t.schema.crumb, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={schema} />

      {/* ── Hero ── */}
      <section className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur md:p-10">
        <div className="max-w-3xl">
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70">
            {t.eyebrow}
          </div>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
            {t.heading}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 md:text-base">
            {t.intro}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={localizedHref("/tools/verse", locale)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90"
            >
              {t.startButton}
            </Link>
            <Link
              href={localizedHref("/biblequiz", locale)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {t.quizButton}
            </Link>
          </div>
        </div>
      </section>

      {/* ── Start Here Today ── */}
      <section className="mt-12">
        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-orange-400">
          {t.startEyebrow}
        </div>
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          {t.startHeading}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-white/65">
          {t.startIntro}
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {t.start.map((item) => (
            <Link
              key={item.label}
              href={localizedHref(item.href, locale)}
              className="group flex flex-col rounded-[24px] border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-white">{item.label}</h3>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">
                  {item.tag}
                </span>
              </div>
              <p className="mt-3 flex-1 text-sm leading-7 text-white/65">{item.description}</p>
              <div className="mt-5 text-sm font-semibold text-orange-300 group-hover:text-orange-200">
                {item.cta}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Go Deeper ── */}
      <section className="mt-12">
        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-orange-400">
          {t.deeperEyebrow}
        </div>
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          {t.deeperHeading}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-white/65">
          {t.deeperIntro}
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {t.deeper.map((item) => (
            <Link
              key={item.label}
              href={localizedHref(item.href, locale)}
              className="group flex flex-col rounded-[24px] border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-white">{item.label}</h3>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">
                  {item.tag}
                </span>
              </div>
              <p className="mt-3 flex-1 text-sm leading-7 text-white/65">{item.description}</p>
              <div className="mt-5 text-sm font-semibold text-orange-300 group-hover:text-orange-200">
                {item.cta}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Community ── */}
      <section className="mt-12 rounded-[28px] border border-white/10 bg-white/5 p-8 md:p-10">
        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-orange-400">
          {t.feature.eyebrow}
        </div>
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          {t.feature.heading}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">
          {t.feature.body}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={localizedHref(t.feature.primary.href, locale)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            {t.feature.primary.label}
          </Link>
          <Link
            href={localizedHref(t.feature.secondary.href, locale)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition hover:opacity-90"
          >
            {t.feature.secondary.label}
          </Link>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          {t.faqHeading}
        </h2>

        <div className="mt-6 space-y-4">
          {t.faqs.map((item) => (
            <details
              key={item.q}
              className="rounded-[20px] border border-white/10 bg-white/5 p-5"
            >
              <summary className="cursor-pointer list-none text-sm font-semibold text-white md:text-base">
                {item.q}
              </summary>
              <p className="mt-3 text-sm leading-7 text-white/70 md:text-base">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
