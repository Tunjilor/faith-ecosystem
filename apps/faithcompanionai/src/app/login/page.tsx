// src/app/login/page.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import LoginClient from "./LoginClient";
import { withLocale } from "@/lib/i18n/config";
import { account } from "@/lib/i18n/dictionaries/account";
import { getLocale } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  const locale = getLocale();
  return {
    title: locale === "es" ? "Iniciar sesión" : "Sign In",
    description:
      locale === "es"
        ? "Inicia sesión en Faith Companion AI para guardar tus versículos, oraciones, devocionales y diario de fe."
        : "Sign in to Faith Companion AI to save your verses, prayers, devotionals, and faith journal.",
    alternates: {
      canonical: withLocale("/login", locale),
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-md px-4 py-12 md:px-6 md:py-16">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-white/70 shadow-2xl backdrop-blur md:p-8">
            {account[getLocale()].login.loading}
          </div>
        </main>
      }
    >
      <LoginClient />
    </Suspense>
  );
}