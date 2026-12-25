// src/app/contact/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import ContactClient from "./contact-client";
import { infoPages } from "@/lib/i18n/dictionaries/infoPages";
import { localizedHref } from "@/lib/i18n/links";
import { simpleLocalizedMetadata } from "@/lib/i18n/metadata";
import { getLocale } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  return simpleLocalizedMetadata("/contact", getLocale(), {
    en: {
      title: "Contact",
      description:
        "Contact Faith Companion AI for support, account help, billing questions, or general feedback.",
    },
    es: {
      title: "Contacto",
      description:
        "Escríbenos si necesitas ayuda con tu cuenta, tienes una pregunta o quieres darnos tu opinión sobre Faith Companion AI.",
    },
  });
}

export default function ContactPage() {
  const locale = getLocale();
  const t = infoPages[locale].contact;
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14">
      <section className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur md:p-10">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold text-white md:text-4xl">{t.heading}</h1>

          <p className="mt-4 text-sm leading-7 text-white/75 md:text-base">
            {t.intro}
          </p>

          <div className="mt-6 rounded-[22px] border border-white/10 bg-black/15 p-5">
            <div className="text-sm font-semibold text-white/70">{t.emailLabel}</div>
            <a
              href={`mailto:support@faithcompanionai.com?subject=${encodeURIComponent(t.emailSubject)}`}
              className="mt-2 inline-block text-base font-semibold text-white underline underline-offset-4 hover:text-orange-300"
            >
              support@faithcompanionai.com
            </a>
            <p className="mt-3 text-sm leading-7 text-white/65">
              {t.includeIntro}
            </p>
            <ul className="mt-2 space-y-1 text-sm text-white/65">
              {t.include.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 shrink-0 text-white/30">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-8 md:p-10">
        <h2 className="text-2xl font-bold text-white md:text-3xl">{t.formHeading}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">
          {t.formIntro}
        </p>
        <div className="mt-6">
          <ContactClient />
        </div>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-2">
        {t.topics.map((item) => (
          <div
            key={item.title}
            className="rounded-[24px] border border-white/10 bg-white/5 p-6"
          >
            <h2 className="text-lg font-bold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/70">
              {item.description}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-8 md:p-10">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          {t.beforeHeading}
        </h2>

        <div className="mt-6">
          <div className="rounded-[22px] border border-white/10 bg-black/15 p-5">
            <h3 className="text-base font-semibold text-white">{t.faqHeading}</h3>
            <p className="mt-2 text-sm leading-7 text-white/70">
              {t.faqBody}
            </p>
            <p className="mt-1 text-xs text-white/40">{t.faqHint}</p>
            <Link
              href={localizedHref("/faq", locale)}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:opacity-90"
            >
              {t.faqButton}
            </Link>
          </div>
        </div>
      </section>

      <p className="mt-8 text-center text-sm text-white/50">
        {t.closing}
      </p>
    </main>
  );
}