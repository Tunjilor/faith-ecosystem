// src/app/dashboard/page.tsx
"use client";
import { account } from "@/lib/i18n/dictionaries/account";
import { useDictionary, useLocale } from "@/context/LocaleContext";
import { localizedHref } from "@/lib/i18n/links";

import Link from "next/link";
import DailyEmailInvite from "@/components/DailyEmailInvite";
import { useEffect, useMemo, useState } from "react";

// â”€â”€ Types â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

type MeResponse = {
  signedIn?: boolean;
  authed?: boolean;
  email?: string | null;
  userId?: string | null;
  actorKey?: string | null;
  referralCount?: number;
  guest?: {
    id?: string;
    createdAt?: number;
  } | null;
};

type SavedItem = {
  id: string;
  type: "answer" | "prayer" | "verse" | "plan_note";
  title: string | null;
  content: string;
  reference: string | null;
  createdAt: string;
  answeredAt: string | null;
  answerNote: string | null;
};

type StreakData = {
  currentStreak: number;
  longestStreak: number;
  isNewDay: boolean;
};

type EmailPrefs = {
  emailOptIn: boolean;
  emailTime: string;
  emailTimezone: string;
  emailLocale: "en" | "es";
};

// â”€â”€ Helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function formatDate(input: string, dateLocale?: string) {
  return new Date(input).toLocaleDateString(dateLocale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function truncate(text: string, max = 200) {
  if (!text) return "";
  if (text.length <= max) return text;
  return text.slice(0, max).trimEnd() + "...";
}

// â”€â”€ Prayer Journal card â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function PrayerCard({
  item,
  onAnswered,
}: {
  item: SavedItem;
  onAnswered: (id: string, answeredAt: string, answerNote: string | null) => void;
}) {
  const locale = useLocale();
  const { dashboard: t, common, dateLocale } = useDictionary(account);
  const [expanded, setExpanded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isAnswered = !!item.answeredAt;

  async function markAnswered() {
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/saved/${item.id}/answer`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ answerNote: note.trim() || null }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error((locale === "en" && data?.error) || common.failedToSave);
      onAnswered(item.id, data.item.answeredAt, data.item.answerNote);
      setShowForm(false);
      setNote("");
    } catch (e: any) {
      setError(e?.message || common.genericError);
    } finally {
      setSaving(false);
    }
  }

  async function unmarkAnswered() {
    setSaving(true);
    try {
      await fetch(`/api/saved/${item.id}/answer`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ unmark: true }),
      });
      onAnswered(item.id, "", null);
    } finally {
      setSaving(false);
    }
  }

  return (
    <article
      className={`rounded-[22px] border p-5 transition ${
        isAnswered
          ? "border-emerald-500/25 bg-emerald-900/10"
          : "border-white/10 bg-white/5"
      }`}
    >
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-white/45">
            {t.prayer}
          </span>
          {isAnswered && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-semibold text-emerald-300">
              {t.answeredTag}
            </span>
          )}
        </div>
        <span className="text-xs text-white/40">{formatDate(item.createdAt, dateLocale)}</span>
      </div>

      {/* Title */}
      <h3 className="mt-2 text-base font-semibold text-white">
        {item.title || t.prayer}
      </h3>

      {/* Content */}
      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-white/70">
        {expanded ? item.content : truncate(item.content)}
      </p>
      {item.content.length > 200 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 text-xs font-semibold text-white/40 hover:text-white/70"
        >
          {expanded ? t.showLess : t.readMore}
        </button>
      )}

      {/* Answered note */}
      {isAnswered && item.answerNote && (
        <div className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-900/15 px-4 py-3 text-sm text-emerald-200">
          <span className="font-semibold">{t.answerNote}</span>{item.answerNote}
        </div>
      )}
      {isAnswered && item.answeredAt && (
        <div className="mt-2 text-xs text-emerald-400/70">
          {t.answeredOn(formatDate(item.answeredAt, dateLocale))}
        </div>
      )}

      {/* Actions */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {!isAnswered && !showForm && (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70 hover:bg-white/10 hover:text-white"
          >
            {t.markAnswered}
          </button>
        )}
        {isAnswered && (
          <button
            type="button"
            onClick={unmarkAnswered}
            disabled={saving}
            className="rounded-full border border-white/10 px-4 py-1.5 text-xs font-semibold text-white/40 hover:text-white/70 disabled:opacity-50"
          >
            {saving ? t.saving : t.unmark}
          </button>
        )}
      </div>

      {/* Mark answered inline form */}
      {showForm && !isAnswered && (
        <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
          <label className="block text-xs font-semibold text-white/70">
            {t.addNote}
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t.notePlaceholder}
            rows={3}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none placeholder:text-white/30 focus:border-white/25"
          />
          {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={markAnswered}
              disabled={saving}
              className="rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-60"
            >
              {saving ? t.saving : t.recordAnswer}
            </button>
            <button
              type="button"
              onClick={() => { setShowForm(false); setNote(""); setError(""); }}
              className="rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-white/60 hover:text-white"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      )}
    </article>
  );
}

// â”€â”€ Main dashboard â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export default function DashboardPage() {
  const locale = useLocale();
  const { dashboard: t, common, saved: savedText, dateLocale } = useDictionary(account);
  const loadFailed = t.loadFailed;
  const [me, setMe] = useState<MeResponse | null>(null);
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [streak, setStreak] = useState<StreakData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");
  const [journalFilter, setJournalFilter] = useState<"all" | "unanswered" | "answered">("all");
  const [emailPrefs, setEmailPrefs] = useState<EmailPrefs | null>(null);
  const [emailPrefsDraft, setEmailPrefsDraft] = useState<EmailPrefs | null>(null);
  const [askEmailInvite, setAskEmailInvite] = useState(false);
  const [emailPrefsSaving, setEmailPrefsSaving] = useState(false);
  const [emailPrefsStatus, setEmailPrefsStatus] = useState<"" | "saved" | "error">("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setError("");

        const meRes = await fetch("/api/me", { cache: "no-store" });
        const meData = meRes.ok ? await meRes.json() : null;

        if (cancelled) return;
        setMe(meData);

        const signedIn = !!(meData?.signedIn ?? meData?.authed);

        if (signedIn) {
          const [savedRes, emailPrefsRes] = await Promise.all([
            fetch("/api/saved", { cache: "no-store" }),
            fetch("/api/me/email-prefs", { cache: "no-store" }),
          ]);
          const savedData = savedRes.ok ? await savedRes.json() : { items: [] };
          if (!cancelled) setSavedItems(savedData.items || []);

          if (emailPrefsRes.ok) {
            const { askInvite, ...prefs } = await emailPrefsRes.json();
            if (!cancelled) {
              setAskEmailInvite(askInvite === true);
              const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
              const withTz: EmailPrefs = (prefs.emailTimezone === "UTC" && tz)
                ? { ...prefs, emailTimezone: tz } : prefs;
              setEmailPrefs(withTz);
              setEmailPrefsDraft(withTz);
            }
          }

          // Ping streak fire-and-forget (don't block UI)
          fetch("/api/streak/ping", { method: "POST", cache: "no-store" })
            .then((r) => r.ok ? r.json() : null)
            .then((d) => { if (d && !cancelled) setStreak(d); })
            .catch(() => {});
        } else {
          setSavedItems([]);
        }
      } catch {
        if (!cancelled) {
          setError(loadFailed);
          setSavedItems([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [loadFailed]);

  async function handleLogout() {
    try {
      setLoggingOut(true);
      setError("");
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (!res.ok) throw new Error(t.logOutFailed);
      window.location.href = localizedHref("/login", locale);
    } catch (err: any) {
      setError(err?.message || t.logOutFailed);
      setLoggingOut(false);
    }
  }

  async function handleEmailPrefsSave(override?: EmailPrefs) {
    const toSave = override ?? emailPrefsDraft;
    if (!toSave) return;
    setEmailPrefsSaving(true);
    setEmailPrefsStatus("");
    try {
      const res = await fetch("/api/me/email-prefs", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(toSave),
      });
      if (!res.ok) throw new Error("Failed to save");
      const updated: EmailPrefs = await res.json();
      setEmailPrefs(updated);
      setEmailPrefsDraft(updated);
      setEmailPrefsStatus("saved");
      setTimeout(() => setEmailPrefsStatus(""), 3000);
    } catch {
      setEmailPrefsStatus("error");
    } finally {
      setEmailPrefsSaving(false);
    }
  }

  async function handleEmailInvite(wantsEmail: boolean) {
    try {
      const res = await fetch("/api/me/email-prefs", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(
          wantsEmail
            ? { emailOptIn: true, emailTimezone: emailPrefsDraft?.emailTimezone, emailLocale: locale }
            : { inviteDeclined: true }
        ),
      });
      if (!res.ok) return false;
      if (wantsEmail) {
        const updated: EmailPrefs = await res.json();
        setEmailPrefs(updated);
        setEmailPrefsDraft(updated);
      }
      return true;
    } catch {
      return false;
    }
  }

  // The switch saves immediately: previously it only changed the draft, so
  // users who flipped it on and left without pressing "Save preferences"
  // were never subscribed.
  function handleEmailPrefsToggle(on: boolean) {
    if (!emailPrefsDraft) return;
    // Turning it on from a Spanish page means Spanish emails, and so on.
    const next = { ...emailPrefsDraft, emailOptIn: on, ...(on ? { emailLocale: locale } : {}) };
    setEmailPrefsDraft(next);
    void handleEmailPrefsSave(next);
  }

  function handleEmailLocaleChange(emailLocale: "en" | "es") {
    if (!emailPrefsDraft) return;
    const next = { ...emailPrefsDraft, emailLocale };
    setEmailPrefsDraft(next);
    void handleEmailPrefsSave(next);
  }

  function handlePrayerAnswered(id: string, answeredAt: string, answerNote: string | null) {
    setSavedItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, answeredAt: answeredAt || null, answerNote }
          : item
      )
    );
  }

  const signedIn = !!(me?.signedIn ?? me?.authed);

  const counts = useMemo(() => ({
    total: savedItems.length,
    verses: savedItems.filter((x) => x.type === "verse").length,
    prayers: savedItems.filter((x) => x.type === "prayer").length,
    answers: savedItems.filter((x) => x.type === "answer").length,
  }), [savedItems]);

  const prayers = useMemo(
    () => savedItems.filter((x) => x.type === "prayer").sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ),
    [savedItems]
  );

  const filteredPrayers = useMemo(() => {
    if (journalFilter === "answered") return prayers.filter((p) => !!p.answeredAt);
    if (journalFilter === "unanswered") return prayers.filter((p) => !p.answeredAt);
    return prayers;
  }, [prayers, journalFilter]);

  const answeredCount = useMemo(() => prayers.filter((p) => !!p.answeredAt).length, [prayers]);

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 text-white/70 backdrop-blur">
          {t.loading}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 md:px-6">

      {/* â”€â”€ Welcome header â”€â”€ */}
      <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-sm font-medium text-white/60">{t.eyebrow}</div>
            <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">
              {signedIn ? t.welcomeBack : t.startHere}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70 md:text-base">
              {signedIn
                ? t.memberIntro
                : t.guestIntro}
            </p>
            {signedIn && me?.email && (
              <div className="mt-3 text-sm text-white/50">{me.email}</div>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href={localizedHref("/tools/verse", locale)} className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
              {t.newVerse}
            </Link>
            <Link href={localizedHref(t.tools.href, locale)} className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
              {t.tools.label}
            </Link>
            {signedIn ? (
              <button type="button" onClick={handleLogout} disabled={loggingOut}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90 disabled:opacity-60">
                {loggingOut ? t.loggingOut : t.logOut}
              </button>
            ) : (
              <Link href={localizedHref("/login", locale)} className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90">
                {common.signIn}
              </Link>
            )}
          </div>
        </div>
      </section>

      {error && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* One-time question */}
      {signedIn && askEmailInvite && (
        <DailyEmailInvite email={me?.email} onAnswer={handleEmailInvite} />
      )}

      {/* â”€â”€ Stats grid â”€â”€ */}
      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
          <div className="text-sm text-white/60">{t.account}</div>
          <div className="mt-2 text-2xl font-bold text-white">
            {signedIn ? t.member : t.guest}
          </div>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
          <div className="text-sm text-white/60">{t.savedItems}</div>
          <div className="mt-2 text-2xl font-bold text-white">{signedIn ? counts.total : "—"}</div>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
          <div className="text-sm text-white/60">{t.savedVerses}</div>
          <div className="mt-2 text-2xl font-bold text-white">{signedIn ? counts.verses : "—"}</div>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
          <div className="text-sm text-white/60">{t.savedPrayers}</div>
          <div className="mt-2 text-2xl font-bold text-white">{signedIn ? counts.prayers : "—"}</div>
        </div>
      </section>

      {/* â”€â”€ Daily Streak â”€â”€ */}
      <section className="mt-8">
        {signedIn && (
          <div className="rounded-[24px] border border-orange-500/25 bg-gradient-to-r from-orange-500/10 to-amber-500/10 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500/20 text-3xl">
                  🔥
                </div>
                <div>
                  {streak ? (
                    <>
                      <div className="text-2xl font-extrabold text-white">
                        {t.streakDay(streak.currentStreak)}
                      </div>
                      <div className="mt-0.5 text-sm text-white/65">
                        {streak.currentStreak === 1
                          ? t.streakFirst
                          : streak.currentStreak < 7
                          ? t.streakWeek
                          : streak.currentStreak < 30
                          ? t.streakMonth
                          : t.streakLong}
                      </div>
                      {streak.longestStreak > streak.currentStreak && (
                        <div className="mt-1 text-xs text-white/40">
                          {t.streakBest(streak.longestStreak)}
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="text-2xl font-extrabold text-white">{t.streak}</div>
                      <div className="mt-0.5 text-sm text-white/65">{t.streakLoading}</div>
                    </>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-2 text-center">
                <div className="rounded-2xl border border-orange-500/20 bg-black/20 px-5 py-3">
                  <div className="text-3xl font-extrabold text-orange-300">
                    {streak?.currentStreak ?? "—"}
                  </div>
                  <div className="text-xs text-white/50">{t.streakDays}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* â”€â”€ Support â”€â”€ */}
      {signedIn && (
        <section className="mt-8">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-bold text-white">{t.support}</h2>
            <div className="mt-4 space-y-3 text-sm text-white/75">
              <p>{t.supportNeed}</p>
              <p>{t.supportHow}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={localizedHref("/contact", locale)} className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:opacity-90">
                {t.contact}
              </Link>
              <Link href={localizedHref("/faq", locale)} className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                {t.faq}
              </Link>
            </div>
          </div>
        </section>
      )}

      {!signedIn && (
        <section className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-base font-bold text-white">{t.createHeading}</div>
          <p className="mt-2 text-sm leading-6 text-white/75">
            {t.createBody}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={localizedHref("/login", locale)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              {common.signIn}
            </Link>
          </div>
        </section>
      )}

      {/* â”€â”€ Referral section â”€â”€ */}
      {signedIn && me?.userId && (
        <section className="mt-8 rounded-[24px] p-6" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">{t.shareHeading}</h2>
              <p className="mt-1 text-sm text-white/60">
                {t.shareBody}
              </p>
              {typeof me.referralCount === "number" && (
                <div className="mt-2 text-sm font-semibold text-orange-300">
                  {t.invited(me.referralCount)}
                </div>
              )}
            </div>

            <div className="flex shrink-0 flex-col gap-2">
              <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-white/70 font-mono break-all">
                faithcompanionai.com?ref={me.userId}
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(`https://faithcompanionai.com?ref=${me!.userId}`);
                }}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition"
              >
                {t.copyLink}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* -- Daily Email Devotionals -- */}
      {signedIn && emailPrefsDraft && (
        <section id="daily-email" className="mt-8 scroll-mt-24 rounded-[24px] border border-white/10 bg-white/5 p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">{t.emailsHeading}</h2>
              <p className="mt-1 text-sm text-white/60">
                {t.emailsIntro}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleEmailPrefsToggle(!emailPrefsDraft.emailOptIn)}
              disabled={emailPrefsSaving}
              className={[
                "mt-3 sm:mt-0 flex h-8 w-14 shrink-0 items-center rounded-full transition-colors",
                emailPrefsDraft.emailOptIn
                  ? "bg-gradient-to-r from-purple-600 to-orange-500"
                  : "bg-white/10",
              ].join(" ")}
            >
              <span
                className={[
                  "ml-1 h-6 w-6 rounded-full bg-white shadow transition-transform",
                  emailPrefsDraft.emailOptIn ? "translate-x-6" : "translate-x-0",
                ].join(" ")}
              />
            </button>
          </div>

          {emailPrefsDraft.emailOptIn && (
            <>
              <label className="mt-5 flex flex-wrap items-center gap-3 text-sm text-white/70">
                {t.emailsLanguage}
                <select
                  value={emailPrefsDraft.emailLocale}
                  disabled={emailPrefsSaving}
                  onChange={(e) => handleEmailLocaleChange(e.target.value === "es" ? "es" : "en")}
                  className="min-h-[40px] rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-white/40"
                >
                  <option value="en" className="text-black">English</option>
                  <option value="es" className="text-black">Español</option>
                </select>
              </label>
              <p className="mt-4 text-xs text-white/50">
                {t.emailsTime}
              </p>
            </>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleEmailPrefsSave()}
              disabled={emailPrefsSaving}
              className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-5 py-2 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60"
            >
              {emailPrefsSaving ? t.saving : t.savePreferences}
            </button>
            {emailPrefsStatus === "saved" && (
              <span className="text-sm font-semibold text-emerald-400">{t.savedOk}</span>
            )}
            {emailPrefsStatus === "error" && (
              <span className="text-sm font-semibold text-red-400">{t.saveFailed}</span>
            )}
          </div>

          {!emailPrefsDraft.emailOptIn && (
            <p className="mt-4 text-xs text-white/35">
              {t.emailsOff}
            </p>
          )}
        </section>
      )}

      {/* â”€â”€ Prayer Journal â”€â”€ */}
      <section className="mt-8">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">{t.journalHeading}</h2>
            <p className="mt-1 text-sm text-white/60">
              {prayers.length > 0
                ? t.journalCount(prayers.length, answeredCount)
                : t.journalIntro}
            </p>
          </div>

          {prayers.length > 0 && (
            <div className="flex gap-2">
              {(["all", "unanswered", "answered"] as const).map((f) => (
                <button key={f} type="button" onClick={() => setJournalFilter(f)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    journalFilter === f
                      ? "bg-white text-black"
                      : "border border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                  }`}>
                  {t.filters[f]}
                </button>
              ))}
            </div>
          )}
        </div>

        {!signedIn ? (
          <div className="rounded-[24px] border border-dashed border-white/10 bg-black/10 p-6 text-sm text-white/60">
            {t.journalSignIn}
          </div>
        ) : prayers.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-white/10 bg-black/10 p-6 text-sm text-white/60">
            {t.journalEmpty}{" "}
            <Link href={localizedHref("/tools/prayer", locale)} className="font-semibold text-orange-400 hover:text-orange-300">
              {t.writePrayer}
            </Link>
          </div>
        ) : filteredPrayers.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-white/10 bg-black/10 p-6 text-sm text-white/60">
            {t.journalNoMatch(journalFilter)}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPrayers.map((item) => (
              <PrayerCard key={item.id} item={item} onAnswered={handlePrayerAnswered} />
            ))}
          </div>
        )}
      </section>

      {/* â”€â”€ Saved journey (all types) â”€â”€ */}
      <section className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">{t.journeyHeading}</h2>
            <p className="mt-2 text-sm leading-7 text-white/70">
              {t.journeyIntro}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={localizedHref("/tools/verse", locale)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15">
              {t.generateMore}
            </Link>
          </div>
        </div>

        {!signedIn ? (
          <div className="mt-6 rounded-[24px] border border-dashed border-white/10 bg-black/10 p-6 text-sm leading-7 text-white/70">
            {t.journeySignIn}
          </div>
        ) : savedItems.length === 0 ? (
          <div className="mt-6 rounded-[24px] border border-dashed border-white/10 bg-black/10 p-6 text-sm leading-7 text-white/70">
            {t.journeyEmpty}
          </div>
        ) : (
          <div className="mt-6 grid gap-4">
            {savedItems.slice(0, 10).map((item) => (
              <article key={item.id} className="rounded-[24px] border border-white/10 bg-black/15 p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-white/50">{savedText.types[item.type] ?? item.type}</span>
                    {item.type === "prayer" && item.answeredAt && (
                      <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">{t.answeredTag}</span>
                    )}
                  </div>
                  <div className="text-xs text-white/50">{formatDate(item.createdAt, dateLocale)}</div>
                </div>
                <h3 className="mt-3 text-base font-semibold text-white">{item.title || savedText.untitled}</h3>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-white/75">{truncate(item.content)}</p>
                {item.reference && <div className="mt-3 text-xs text-white/50">{item.reference}</div>}
              </article>
            ))}
            {savedItems.length > 10 && (
              <p className="text-center text-sm text-white/50">
                {t.showing(savedItems.length)}
              </p>
            )}
          </div>
        )}
      </section>
    </main>
  );
}



