// src/app/blog/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPost, getPublishedPosts, isPublished } from "../content";
import { getSpanishPost } from "../content.es";
import { hreflangAlternates, withLocale } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/server";

// Dynamic so the publishDate check runs at request time, not build time.
export const dynamic = "force-dynamic";

type Props = { params: { slug: string } };

const TEXT = {
  en: { home: "Home", blog: "Blog", back: "← Back to all articles" },
  es: { home: "Inicio", blog: "Blog (en inglés)", back: "← Ver todos los artículos (en inglés)" },
};

/** The post in the page's language; Spanish falls back to English when untranslated. */
function loadPost(slug: string) {
  const english = getPost(slug);
  if (!english || !isPublished(english)) return null;
  const spanish = getLocale() === "es" ? getSpanishPost(slug) : undefined;
  return { post: { ...english, ...spanish }, locale: spanish ? ("es" as const) : ("en" as const) };
}

export function generateStaticParams() {
  // Only pre-render posts that are already published.
  return getPublishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const loaded = loadPost(params.slug);
  if (!loaded) return { title: "Post not found" };
  const { post, locale } = loaded;
  const path = `/blog/${post.slug}`;
  const url = withLocale(path, locale);
  const languages = hreflangAlternates(path);
  const image = locale === "es" ? "/brand/og-default-es.png" : "/brand/og-quiz.png";

  return {
    // Root layout applies the "%s | Faith Companion AI" title template — no brand here.
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://faithcompanionai.com${url}`,
      ...(locale === "es" ? { locale: "es_LA" } : {}),
      type: "article",
      publishedTime: post.dateISO,
      authors: ["Faith Companion AI"],
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const loaded = loadPost(params.slug);
  // 404 if post doesn't exist or publishDate is in the future
  if (!loaded) notFound();
  const { post, locale } = loaded;
  const t = TEXT[locale];
  // Related posts are English-only, so the Spanish page leaves them out.
  const related = locale === "es" ? [] : getPublishedPosts().filter((p) => p.slug !== post.slug).slice(0, 2);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.dateISO,
    author: { "@type": "Organization", name: "Faith Companion AI" },
    publisher: {
      "@type": "Organization",
      name: "Faith Companion AI",
      url: "https://faithcompanionai.com",
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://faithcompanionai.com${withLocale(`/blog/${post.slug}`, locale)}` },
    ...(locale === "es" ? { inLanguage: "es" } : {}),
  };

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-white/40">
        <Link href={withLocale("/", locale)} className="hover:text-white">{t.home}</Link>
        <span>›</span>
        <Link href="/blog" className="hover:text-white">{t.blog}</Link>
        <span>›</span>
        <span className="text-white/60 line-clamp-1">{post.title}</span>
      </nav>

      {/* Header */}
      <header className="mb-8 max-w-3xl">
        <div className="flex items-center gap-3 text-xs text-white/40">
          <time dateTime={post.dateISO}>{post.date}</time>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white md:text-4xl">
          {post.title}
        </h1>

        <p className="mt-4 text-base leading-7 text-white/65">{post.excerpt}</p>
      </header>

      {/* Body */}
      <div className="max-w-3xl">
        {post.body}
      </div>

      {/* Footer nav */}
      <div className="mt-12 border-t border-white/10 pt-8">
        <Link href="/blog" className="text-sm font-semibold text-orange-300 hover:text-orange-200">
          {t.back}
        </Link>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {related.map((other) => (
            <Link
              key={other.slug}
              href={`/blog/${other.slug}`}
              className="rounded-[20px] border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
            >
              <div className="text-xs text-white/40">{other.readTime}</div>
              <div className="mt-2 text-sm font-semibold text-white leading-snug">{other.title}</div>
              <div className="mt-2 text-xs text-orange-300">Read →</div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
