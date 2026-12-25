// src/app/about/page.tsx
import type { Metadata } from "next";
import { infoPages } from "@/lib/i18n/dictionaries/infoPages";
import { simpleLocalizedMetadata } from "@/lib/i18n/metadata";
import { getLocale } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  return simpleLocalizedMetadata("/about", getLocale(), {
    en: {
      title: "About",
      description:
        "Learn about Faith Companion AI and its mission to support daily spiritual encouragement, prayer, and growth.",
    },
    es: {
      title: "Quiénes somos",
      description:
        "Conoce Faith Companion AI: herramientas cristianas gratis para recibir ánimo cada día, orar y crecer en la fe.",
    },
  });
}

export default function AboutPage() {
  const t = infoPages[getLocale()].about;
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
      <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur md:p-10">
        <h1 className="text-3xl font-bold text-white md:text-4xl">{t.heading}</h1>

        <div className="mt-6 space-y-5 text-sm leading-7 text-white/75 md:text-base">
          {t.intro.map((text) => (
            <p key={text}>{text}</p>
          ))}

          <h2 className="text-xl font-bold text-white">{t.helpsHeading}</h2>
          <ul className="space-y-1 pl-4">
            {t.helps.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1 shrink-0 text-white/30">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {t.closing.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </main>
  );
}