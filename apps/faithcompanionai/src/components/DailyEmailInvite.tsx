// src/components/DailyEmailInvite.tsx
//
// One-time question at the top of the dashboard: would you like the daily
// devotional by email? Nothing is subscribed unless the member says yes.
// Either answer is remembered on the server (lib/email-invite.ts).
"use client";

import { useState } from "react";
import { useDictionary } from "@/context/LocaleContext";
import { account } from "@/lib/i18n/dictionaries/account";

type Props = {
  email?: string | null;
  /** Saves the answer; resolves to false when it could not be saved. */
  onAnswer: (wantsEmail: boolean) => Promise<boolean>;
};

export default function DailyEmailInvite({ email, onAnswer }: Props) {
  const t = useDictionary(account).dashboard.emailInvite;
  const [status, setStatus] = useState<"ask" | "saving" | "yes" | "no" | "error">("ask");

  async function answer(wantsEmail: boolean) {
    setStatus("saving");
    setStatus((await onAnswer(wantsEmail)) ? (wantsEmail ? "yes" : "no") : "error");
  }

  if (status === "yes" || status === "no") {
    return (
      <section
        role="status"
        className={`mt-8 rounded-[24px] border p-6 ${
          status === "yes" ? "border-emerald-500/30 bg-emerald-500/10" : "border-white/10 bg-white/5"
        }`}
      >
        <h2 className="text-xl font-bold text-white">{status === "yes" ? t.yesHeading : t.noHeading}</h2>
        <p className="mt-1 text-sm leading-6 text-white/70">
          {status === "yes" ? t.yesBody : t.noBody}{" "}
          <a href="#daily-email" className="font-semibold text-orange-300 hover:text-orange-200">
            {t.settingsLink}
          </a>
        </p>
      </section>
    );
  }

  return (
    <section className="mt-8 rounded-[24px] bg-gradient-to-r from-purple-600 to-orange-500 p-[1px]">
      <div className="rounded-[23px] p-6" style={{ background: "rgba(11,10,20,0.96)" }}>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">{t.heading}</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-white/70">{t.body}</p>
            {email && <p className="mt-1 text-xs text-white/50">{t.sentTo(email)}</p>}
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <button
              type="button"
              disabled={status === "saving"}
              onClick={() => answer(true)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-6 py-2 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60"
            >
              {t.yes}
            </button>
            <button
              type="button"
              disabled={status === "saving"}
              onClick={() => answer(false)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-2 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-60"
            >
              {t.no}
            </button>
          </div>
        </div>
        {status === "error" && (
          <p role="alert" className="mt-3 text-sm text-red-400">{t.error}</p>
        )}
      </div>
    </section>
  );
}
