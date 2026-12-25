// src/components/home/HomeCtaLayer.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useContentLocale } from "@/context/LocaleContext";
import { localizedHref } from "@/lib/i18n/links";

type MeResponse = {
  signedIn?: boolean;
  authed?: boolean;
  email?: string | null;
};

const COPY = {
  en: {
    start: "Start Your Faith Journey",
    createAccount: "Create Free Account",
    signedInAs: (email: string) => `Signed in as ${email}.`,
    signedIn: "Signed in.",
    openDashboard: "Open Dashboard",
    goDeeper: "Go Deeper with Devotional",
  },
  es: {
    start: "Comienza Tu Camino de Fe",
    createAccount: "Crea una Cuenta Gratis",
    signedInAs: (email: string) => `Sesión iniciada como ${email}.`,
    signedIn: "Sesión iniciada.",
    openDashboard: "Abrir Mi Panel",
    goDeeper: "Profundiza con el Devocional",
  },
} as const;

export default function HomeCtaLayer() {
  const locale = useContentLocale();
  const t = COPY[locale];

  const [me, setMe] = useState<MeResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadMe() {
      try {
        const res = await fetch("/api/me", { cache: "no-store" });
        const data = res.ok ? await res.json() : null;
        if (!cancelled) setMe(data);
      } catch {
        if (!cancelled) setMe(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadMe();
    return () => {
      cancelled = true;
    };
  }, []);

  const signedIn = !!(me?.signedIn ?? me?.authed);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href={localizedHref("/biblequiz", locale)}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90"
        >
          {t.start}
        </Link>
      </div>
    );
  }

  if (signedIn) {
    return (
      <div className="space-y-4">
        <div className="text-sm text-white/65">
          {me?.email ? t.signedInAs(me.email) : t.signedIn}
        </div>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={localizedHref("/dashboard", locale)}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90"
          >
            {t.openDashboard}
          </Link>

          <Link
            href={localizedHref("/tools/devotional", locale)}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            {t.goDeeper}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href={localizedHref("/biblequiz", locale)}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90"
        >
          {t.start}
        </Link>

        <Link
          href={localizedHref("/login", locale)}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          {t.createAccount}
        </Link>
      </div>
    </div>
  );
}
