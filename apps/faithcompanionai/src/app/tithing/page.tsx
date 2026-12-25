import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { hreflangAlternates, withLocale } from "@/lib/i18n/config";
import { tithing } from "@/lib/i18n/dictionaries/tithing";
import { localizedHref } from "@/lib/i18n/links";
import { getLocale } from "@/lib/i18n/server";

const BASE_URL = "https://faithcompanionai.com";

const ES_OG_IMAGE = {
  url: "/brand/og-tithe-es.png",
  width: 1200,
  height: 630,
  alt: "Calculadora de diezmo de Faith Companion AI",
};

const localizedMeta = {
  en: {
    title: "How Much Is a Tithe? Tithing Calculator & Bible Meaning",
    description:
      "How much is a tithe on $1,000, $10,000, or your weekly pay? Calculate 10% of your income and learn what the Bible says about tithing vs. offerings.",
  },
  es: {
    // The calculator targets "cuánto es el diezmo"; the guide targets the meaning.
    title: "¿Qué es el diezmo? Qué dice la Biblia y cuánto se da",
    description:
      "Qué es el diezmo según la Biblia, cuánto se da y sobre qué ingresos. Versículos clave, diferencia entre diezmo y ofrenda, y si los cristianos deben diezmar hoy.",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = getLocale();
  const { title, description } = localizedMeta[locale];
  const path = withLocale("/tithing", locale);

  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}${path}`,
      languages: hreflangAlternates("/tithing", BASE_URL),
    },
    openGraph: {
      title,
      description,
      url: `${BASE_URL}${path}`,
      siteName: "Faith Companion AI",
      type: "article",
      ...(locale === "es" ? { locale: "es_LA", images: [ES_OG_IMAGE] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(locale === "es" ? { images: [ES_OG_IMAGE.url] } : {}),
    },
  };
}

const TOOLS = [
  { key: "tithe", href: "/tools/tithe", accent: "text-orange-300" },
  { key: "prayer", href: "/tools/prayer", accent: "text-purple-300" },
  { key: "verse", href: "/tools/verse", accent: "text-orange-300" },
] as const;

/** Render *word* in dictionary text as <em>. */
function emphasize(text: string) {
  return text.split("*").map((part, i) =>
    i % 2 === 1 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>,
  );
}

export default function TithingPage() {
  const locale = getLocale();
  const t = tithing[locale];

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-0">

      {/* ── 1. HERO ── */}
      <section
        className="rounded-[32px] p-8 shadow-2xl md:p-12"
        style={{
          background:
            "linear-gradient(135deg, rgba(109,40,217,0.18) 0%, rgba(234,88,12,0.10) 100%)",
          border: "1px solid rgba(139,92,246,0.25)",
        }}
      >
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="inline-flex rounded-full px-3 py-1 text-xs font-semibold text-white/70"
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {t.hero.eyebrow}
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white md:text-5xl">
            {t.hero.heading}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 md:text-base">
            {t.hero.intro}
          </p>

          <div className="mt-8">
            <Link
              href={localizedHref("/tools/tithe", locale)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-8 py-3 text-sm font-semibold text-white transition hover:opacity-95"
            >
              {t.hero.cta}
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-white/50 sm:text-sm">
            {t.hero.points.map((point, i) => (
              <Fragment key={point}>
                {i > 0 && <span>•</span>}
                <span>{point}</span>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. WHAT IS TITHING ── */}
      <section
        className="rounded-[30px] p-8 md:p-10"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">
          {t.definition.eyebrow}
        </div>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">
          {t.definition.heading}
        </h2>

        <div className="mt-5 space-y-4 text-sm leading-7 text-white/75 md:text-base">
          {t.definition.paragraphs.map((paragraph) => (
            <p key={paragraph}>{emphasize(paragraph)}</p>
          ))}
        </div>
      </section>

      {/* ── 4. BIBLE VERSES ── */}
      <section>
        <div className="mb-6 text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-orange-400">
            {t.verses.eyebrow}
          </div>
          <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">
            {t.verses.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/60">
            {t.verses.intro}
          </p>
        </div>

        <div className="space-y-5">
          {t.verses.items.map((verse) => (
            <div
              key={verse.reference}
              className="rounded-[26px] p-6 md:p-8"
              style={{
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="inline-flex rounded-full bg-purple-500/20 px-3 py-1 text-xs font-bold text-purple-300">
                {verse.reference}
              </div>
              <blockquote className="mt-4 border-l-2 border-purple-400 pl-4 text-sm italic leading-7 text-white/85 md:text-base">
                {verse.verse}
              </blockquote>
              <p className="mt-4 text-sm leading-7 text-white/65">
                {emphasize(verse.explanation)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 5. TITHE VS OFFERING ── */}
      <section
        className="rounded-[30px] p-8 md:p-10"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          {t.versus.heading}
        </h2>
        <p className="mt-4 text-sm leading-7 text-white/70">
          {t.versus.intro}
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div
            className="rounded-[22px] p-6"
            style={{
              background: "rgba(109,40,217,0.12)",
              border: "1px solid rgba(139,92,246,0.2)",
            }}
          >
            <div className="text-xs font-bold uppercase tracking-wide text-purple-300">
              {t.versus.titheLabel}
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-white/75">
              {t.versus.tithePoints.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-[22px] p-6"
            style={{
              background: "rgba(234,88,12,0.10)",
              border: "1px solid rgba(251,146,60,0.2)",
            }}
          >
            <div className="text-xs font-bold uppercase tracking-wide text-orange-300">
              {t.versus.offeringLabel}
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-white/75">
              {t.versus.offeringPoints.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 text-sm leading-7 text-white/60">
          {t.versus.summary}
        </p>
      </section>

      {/* ── 6. GROSS OR NET ── */}
      <section
        className="rounded-[30px] p-8 md:p-10"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          {t.grossOrNet.heading}
        </h2>
        <p className="mt-4 text-sm leading-7 text-white/70">
          {t.grossOrNet.intro}
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div
            className="rounded-[22px] p-6"
            style={{
              background: "rgba(0,0,0,0.2)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <h3 className="text-lg font-bold text-white">{t.grossOrNet.grossHeading}</h3>
            <p className="mt-3 text-sm leading-7 text-white/70">
              {emphasize(t.grossOrNet.grossBody)}
            </p>
          </div>

          <div
            className="rounded-[22px] p-6"
            style={{
              background: "rgba(0,0,0,0.2)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <h3 className="text-lg font-bold text-white">{t.grossOrNet.netHeading}</h3>
            <p className="mt-3 text-sm leading-7 text-white/70">
              {t.grossOrNet.netBody}
            </p>
          </div>
        </div>

        <div
          className="mt-6 rounded-[20px] p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          style={{
            background: "rgba(109,40,217,0.12)",
            border: "1px solid rgba(139,92,246,0.2)",
          }}
        >
          <p className="text-sm leading-7 text-white/80">
            {t.grossOrNet.ctaText}
          </p>
          <Link
            href={localizedHref("/tools/tithe", locale)}
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
          >
            {t.grossOrNet.cta}
          </Link>
        </div>
      </section>

      {/* ── 8. DO CHRISTIANS STILL TITHE? ── */}
      <section
        className="rounded-[30px] p-8 md:p-10"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          {t.today.heading}
        </h2>
        <p className="mt-4 text-sm leading-7 text-white/70">
          {t.today.intro}
        </p>

        <div className="mt-6 space-y-5">
          <div
            className="rounded-[22px] p-6"
            style={{
              background: "rgba(0,0,0,0.2)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <h3 className="text-lg font-bold text-white">{t.today.oldHeading}</h3>
            <p className="mt-3 text-sm leading-7 text-white/70">
              {t.today.oldBody}
            </p>
          </div>

          <div
            className="rounded-[22px] p-6"
            style={{
              background: "rgba(0,0,0,0.2)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <h3 className="text-lg font-bold text-white">{t.today.newHeading}</h3>
            <p className="mt-3 text-sm leading-7 text-white/70">
              {t.today.newBody}
            </p>
            <blockquote className="mt-4 border-l-2 border-purple-400 pl-4 text-sm italic leading-7 text-white/85">
              {t.today.corinthians.verse}
              <span className="mt-2 block text-xs not-italic text-purple-300">
                — {t.today.corinthians.reference}
              </span>
            </blockquote>
            <p className="mt-4 text-sm leading-7 text-white/70">
              {t.today.jesusBody}
            </p>
            <blockquote className="mt-4 border-l-2 border-orange-400 pl-4 text-sm italic leading-7 text-white/85">
              {t.today.matthew.verse}
              <span className="mt-2 block text-xs not-italic text-orange-300">
                — {t.today.matthew.reference}
              </span>
            </blockquote>
          </div>

          <div
            className="rounded-[22px] p-5"
            style={{
              background: "rgba(109,40,217,0.10)",
              border: "1px solid rgba(139,92,246,0.18)",
            }}
          >
            <p className="text-sm leading-7 text-white/75">
              {t.today.summary}
            </p>
          </div>
        </div>
      </section>

      {/* ── 9. WHY PEOPLE TITHE ── */}
      <section>
        <div className="mb-6 text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-orange-400">
            {t.why.eyebrow}
          </div>
          <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">
            {t.why.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/60">
            {t.why.intro}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {t.why.items.map((item) => (
            <div
              key={item.title}
              className="rounded-[24px] p-6"
              style={{
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/70">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 10. FAITH TOOLS ── */}
      <section
        className="rounded-[30px] p-8 md:p-10"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-orange-400">
            {t.tools.eyebrow}
          </div>
          <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">
            {t.tools.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/60">
            {t.tools.intro}
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.key}
              href={localizedHref(tool.href, locale)}
              className="group flex flex-col rounded-[26px] p-6 transition hover:scale-[1.01]"
              style={{
                background: "rgba(0,0,0,0.2)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="inline-flex w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">
                {t.tools[tool.key].tag}
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{t.tools[tool.key].name}</h3>
              <p className="mt-2 flex-1 text-sm leading-7 text-white/65">
                {t.tools[tool.key].description}
              </p>
              <div className={`mt-5 text-sm font-semibold ${tool.accent}`}>
                {t.tools.open}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 12. FINAL CTA ── */}
      <section
        className="rounded-[32px] p-8 text-center md:p-12"
        style={{
          background:
            "linear-gradient(135deg, rgba(109,40,217,0.22) 0%, rgba(234,88,12,0.14) 100%)",
          border: "1px solid rgba(139,92,246,0.3)",
        }}
      >
        <div className="mx-auto max-w-2xl">
          <div className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">
            {t.next.eyebrow}
          </div>

          <h2 className="mt-5 text-2xl font-bold text-white md:text-4xl">
            {t.next.heading}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70 md:text-base">
            {t.next.body}
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href={localizedHref(t.next.primary.href, locale)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95 sm:w-auto"
            >
              {t.next.primary.label}
            </Link>

            <Link
              href={localizedHref("/tools/prayer", locale)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              {t.next.prayer}
            </Link>

            <Link
              href={localizedHref("/tools/verse", locale)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              {t.next.verse}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
