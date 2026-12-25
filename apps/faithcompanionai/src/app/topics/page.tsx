// src/app/topics/page.tsx — the /topics hub / library index.
import type { Metadata } from "next";
import Link from "next/link";
import { TOPICS, TOPIC_SLUGS, TOPIC_GROUPS, getTopic } from "./data";
import { SPANISH_TOPIC_GROUPS, getSpanishTopic } from "./data.es";
import { hreflangAlternates, withLocale } from "@/lib/i18n/config";
import { topics } from "@/lib/i18n/dictionaries/topics";
import { localizedHref } from "@/lib/i18n/links";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { getLocale } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  if (getLocale() === "es") {
    const page = {
      title: "Versículos y oraciones por tema",
      description:
        "Versículos y oraciones para la ansiedad, el miedo, la paz, la esperanza, la fortaleza y la sanidad, además del Salmo 23 y el Salmo 91 explicados.",
      ogTitle: "Versículos y oraciones por tema | Faith Companion AI",
      image: "/brand/og-default-es.png",
      imageAlt: "Faith Companion AI: versículos y oraciones por tema",
    };
    return localizedMetadata("/topics", "es", { en: page, es: page });
  }
  return {
    title: "Prayer & Bible Verse Library",
    description:
      "Browse the full Faith Companion library — public-domain Bible verses, written prayers, and Scripture passage guides for anxiety, grief, marriage, money, faith, and more.",
    alternates: { canonical: "/topics", languages: hreflangAlternates("/topics") },
    openGraph: {
      title: "Prayer & Bible Verse Library | Faith Companion AI",
      description:
        "Scripture, prayers, and passage guides for life's hardest moments — grouped by theme. All free, all grounded in God's Word.",
      url: "https://faithcompanionai.com/topics",
      type: "website",
      images: [{ url: "/brand/og-quiz.png", width: 1200, height: 630, alt: "Faith Companion AI — Prayer & Bible Verse Library" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Prayer & Bible Verse Library | Faith Companion AI",
      description: "Bible verses, prayers, and passage guides for every season — grouped by theme.",
      images: ["/brand/og-quiz.png"],
    },
  };
}

/** Sections built from the data so the hub never drifts out of date. */
function englishSections() {
  // Made of:
  //  - the editorial groups (TOPIC_GROUPS),
  //  - "Scripture Passages" derived from any page with a `passage` field,
  //  - "More Topics" — any remaining page, so nothing can ever be orphaned.
  const placed = new Set(TOPIC_GROUPS.flatMap((g) => g.slugs));
  const passageSlugs = TOPIC_SLUGS.filter((s) => TOPICS[s]?.passage && !placed.has(s));
  passageSlugs.forEach((s) => placed.add(s));
  const moreSlugs = TOPIC_SLUGS.filter((s) => !placed.has(s));

  const sections: Array<{ title: string; slugs: string[] }> = [
    ...TOPIC_GROUPS.map((g) => ({ title: g.title, slugs: g.slugs })),
    ...(passageSlugs.length ? [{ title: "Scripture Passages", slugs: passageSlugs }] : []),
    ...(moreSlugs.length ? [{ title: "More Topics", slugs: moreSlugs }] : []),
  ];

  return sections;
}

export default function TopicsHubPage() {
  const locale = getLocale();
  const t = topics[locale].hub;
  const sections = locale === "es" ? SPANISH_TOPIC_GROUPS : englishSections();
  const topicFor = (slug: string) => (locale === "es" ? getSpanishTopic(slug) : getTopic(slug));

  const allSlugs = sections.flatMap((s) => s.slugs);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.schemaName,
    description: t.schemaDescription,
    url: `https://faithcompanionai.com${withLocale("/topics", locale)}`,
    ...(locale === "es" ? { inLanguage: "es" } : {}),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: allSlugs.length,
      itemListElement: allSlugs.map((slug, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `https://faithcompanionai.com${withLocale(`/topics/${slug}`, locale)}`,
        name: topicFor(slug)?.title ?? slug,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <header className="mb-10">
        <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/60">
          {t.eyebrow}
        </div>
        <h1 className="mt-4 text-4xl font-extrabold text-white md:text-5xl">
          {t.heading}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 md:text-base">
          {t.intro}
        </p>
      </header>

      {/* Themed sections */}
      <div className="space-y-12">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-bold text-white md:text-3xl">{section.title}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {section.slugs.map((slug) => {
                const data = topicFor(slug);
                if (!data) return null;
                return (
                  <Link
                    key={slug}
                    href={localizedHref(`/topics/${slug}`, locale)}
                    className="group flex flex-col rounded-[22px] border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
                  >
                    <div className="text-base font-bold text-white group-hover:text-orange-200">
                      {data.title}
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-6 text-white/55">{data.description}</p>
                    <span className="mt-3 text-sm font-semibold text-orange-300">{t.read}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <section className="mt-14 rounded-[28px] border border-white/10 bg-white/5 p-8 text-center">
        <h2 className="text-xl font-bold text-white">{t.ctaHeading}</h2>
        <p className="mt-2 max-w-xl mx-auto text-sm text-white/60">
          {t.ctaBody}
        </p>
        <div className="mt-6">
          <Link
            href={localizedHref("/tools/prayer", locale)}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95"
          >
            {t.ctaButton}
          </Link>
        </div>
      </section>
    </>
  );
}
