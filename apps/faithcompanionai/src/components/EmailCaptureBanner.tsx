// src/components/EmailCaptureBanner.tsx
//
// Presentational + submit half of the daily-verse email capture. Has no idea
// who is viewing — wrap it in <GuestEmailCapture /> (server, dynamic routes)
// or <GuestEmailCaptureClient /> (client, static routes / footer) to show it
// only to logged-out visitors. `source` is stored on the Lead row so we can
// tell which placement converts.
//
// variant "card"    — full gradient-bordered section with heading (in-content)
// variant "compact" — single row: glyph + short copy + input + button (footer)
"use client";

import { useState } from "react";
import { useContentLocale } from "@/context/LocaleContext";

type Props = {
  source?: string;
  variant?: "card" | "compact";
  /** Card variant only: override the default heading / subtext for context. */
  heading?: string;
  subtext?: string;
};

const COPY = {
  en: {
    defaultHeading: "Get your daily Bible verse by email — free forever",
    defaultSubtext: "A Bible verse and a short devotional every morning. No spam. Unsubscribe anytime.",
    emailPlaceholder: "your@email.com",
    emailAriaLabel: "Email address",
    subscribe: "Subscribe",
    loading: "…",
    cardDoneHeading: "You’re in!",
    cardDoneBody: "Your first daily verse arrives with the next daily send.",
    compactDone: "✅ You’re in — your first verse arrives with the next daily send.",
    compactStrong: "Daily Bible verse by email",
    compactRest: " — free, unsubscribe anytime.",
    cardError: "Something went wrong. Please try again.",
    compactError: "Something went wrong, please try again.",
  },
  es: {
    defaultHeading: "Recibe tu versículo bíblico diario por correo — gratis para siempre",
    defaultSubtext: "Un versículo bíblico y un breve devocional cada mañana. Sin spam. Cancela cuando quieras.",
    emailPlaceholder: "tu@correo.com",
    emailAriaLabel: "Correo electrónico",
    subscribe: "Suscribirme",
    loading: "…",
    cardDoneHeading: "¡Listo!",
    cardDoneBody: "Tu primer versículo diario llega con el próximo envío diario.",
    compactDone: "✅ ¡Listo! Tu primer versículo llega con el próximo envío diario.",
    compactStrong: "Versículo bíblico diario por correo",
    compactRest: " — gratis, cancela cuando quieras.",
    cardError: "Algo salió mal. Inténtalo de nuevo.",
    compactError: "Algo salió mal, inténtalo de nuevo.",
  },
} as const;

export default function EmailCaptureBanner({
  source = "quiz-results",
  variant = "card",
  heading,
  subtext,
}: Props) {
  const locale = useContentLocale();
  const t = COPY[locale];

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source, locale }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  const form = (
    <form
      onSubmit={handleSubmit}
      className={
        variant === "compact"
          ? "flex w-full flex-wrap gap-2 sm:w-auto sm:flex-nowrap"
          : "flex w-full flex-col gap-2 sm:flex-row md:w-auto md:shrink-0"
      }
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t.emailPlaceholder}
        required
        aria-label={t.emailAriaLabel}
        className={
          variant === "compact"
            ? "min-h-[40px] min-w-0 flex-1 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/40 sm:w-56 sm:flex-none"
            : "min-h-[48px] w-full rounded-xl border border-white/20 bg-black/40 px-4 py-2 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/50 sm:w-64"
        }
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className={
          variant === "compact"
            ? "inline-flex min-h-[40px] items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-orange-500 px-4 py-2 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-50"
            : "inline-flex min-h-[48px] items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-orange-500 px-6 py-2 text-sm font-bold text-white hover:opacity-95 disabled:opacity-50"
        }
      >
        {status === "loading" ? t.loading : t.subscribe}
      </button>
    </form>
  );

  if (variant === "compact") {
    if (status === "done") {
      return (
        <p className="text-sm text-emerald-300">{t.compactDone}</p>
      );
    }
    return (
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/70">
          <span className="mr-2">📖</span>
          <span className="font-semibold text-white">{t.compactStrong}</span>{t.compactRest}
          {status === "error" && <span className="ml-2 text-red-400">{t.compactError}</span>}
        </p>
        {form}
      </div>
    );
  }

  if (status === "done") {
    return (
      <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-6 py-6 text-center">
        <div className="text-2xl">✅</div>
        <h2 className="mt-2 text-xl font-extrabold text-white">{t.cardDoneHeading}</h2>
        <p className="mt-1 text-sm text-emerald-200/80">{t.cardDoneBody}</p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl bg-gradient-to-r from-purple-600 to-orange-500 p-[1px]">
      <div className="rounded-2xl px-6 py-6 sm:px-8" style={{ background: "rgba(11,10,20,0.96)" }}>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-2xl">📖</div>
            <h2 className="mt-2 text-xl font-extrabold text-white">
              {heading ?? t.defaultHeading}
            </h2>
            <p className="mt-1 text-sm leading-6 text-white/70">
              {subtext ?? t.defaultSubtext}
            </p>
          </div>

          {form}
        </div>

        {status === "error" && (
          <p className="mt-3 text-xs text-red-400">{t.cardError}</p>
        )}
      </div>
    </section>
  );
}
export { EmailCaptureBanner };
