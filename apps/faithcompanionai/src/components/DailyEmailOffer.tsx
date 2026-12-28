// src/components/DailyEmailOffer.tsx
//
// Offers the daily devotional right after a tool gives its result, when the
// visitor has just received value. Render it only once there is a result.
//   - Guests get the signup form (source "<tool>-result").
//   - Members get a link to the dashboard, but only while the one-time question
//     there is unanswered: we promise not to ask again after "No thanks".
// While this is on the page, globals.css hides the footer signup, so a guest
// never sees two forms.
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import GuestEmailCaptureClient from "@/components/GuestEmailCaptureClient";
import { useDictionary, useLocale } from "@/context/LocaleContext";
import { useUser } from "@/context/UserContext";
import { tools } from "@/lib/i18n/dictionaries/tools";
import { localizedHref } from "@/lib/i18n/links";

type Props = { tool: "prayer" | "verse" | "devotional" | "tithe" };

export default function DailyEmailOffer({ tool }: Props) {
  const user = useUser();
  const locale = useLocale();
  const { daily: t } = useDictionary(tools);
  const [askMember, setAskMember] = useState(false);

  useEffect(() => {
    if (!user.signedIn) return;
    let cancelled = false;
    fetch("/api/me/email-prefs", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((prefs) => {
        if (!cancelled) setAskMember(prefs?.askInvite === true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [user.signedIn]);

  return (
    <div data-daily-email-offer className="mt-8 empty:hidden">
      {user.signedIn ? (
        askMember && (
          <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 text-sm text-white/80">
            {t.memberAsk}{" "}
            <Link href={localizedHref("/dashboard", locale)} className="font-semibold text-white underline">
              {t.memberLink}
            </Link>
            .
          </div>
        )
      ) : (
        <GuestEmailCaptureClient source={`${tool}-result`} heading={t.heading[tool]} subtext={t.subtext} />
      )}
    </div>
  );
}
