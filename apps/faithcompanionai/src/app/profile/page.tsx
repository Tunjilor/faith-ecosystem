"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import Link from "next/link";
import { account, apiErrorText } from "@/lib/i18n/dictionaries/account";
import { useDictionary, useLocale } from "@/context/LocaleContext";
import { localizedHref } from "@/lib/i18n/links";

export default function ProfilePage() {
  const locale = useLocale();
  const { profile: t, common } = useDictionary(account);
  const me = useUser();
  const router = useRouter();

  const [displayName, setDisplayName] = useState("");
  const [hasPassword, setHasPassword] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Display name form
  const [nameInput, setNameInput] = useState("");
  const [nameSaving, setNameSaving] = useState(false);
  const [nameMsg, setNameMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Password form
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Load current profile
  useEffect(() => {
    fetch("/api/me/profile", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.error) return;
        setDisplayName(d.displayName ?? "");
        setNameInput(d.displayName ?? "");
        setHasPassword(!!d.hasPassword);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  // Redirect unauthenticated users once context loads
  useEffect(() => {
    if (me.authed === false && me.userId === null && loaded) {
      router.replace(localizedHref("/login", locale));
    }
  }, [me.authed, me.userId, loaded, router, locale]);

  async function saveDisplayName(e: React.FormEvent) {
    e.preventDefault();
    setNameMsg(null);
    setNameSaving(true);
    try {
      const res = await fetch("/api/me/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ displayName: nameInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNameMsg({ ok: false, text: apiErrorText(data.error, locale, common.failedToSave) });
      } else {
        setDisplayName(data.displayName ?? "");
        setNameMsg({ ok: true, text: t.nameSaved });
      }
    } catch {
      setNameMsg({ ok: false, text: common.networkErrorShort });
    } finally {
      setNameSaving(false);
    }
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwMsg(null);
    if (newPw !== confirmPw) {
      setPwMsg({ ok: false, text: common.passwordMismatch });
      return;
    }
    if (newPw.length < 8) {
      setPwMsg({ ok: false, text: common.passwordTooShort });
      return;
    }
    setPwSaving(true);
    try {
      const res = await fetch("/api/me/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: newPw, currentPassword: currentPw || undefined }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPwMsg({ ok: false, text: apiErrorText(data.error, locale, common.failedToSave) });
      } else {
        setHasPassword(true);
        setCurrentPw("");
        setNewPw("");
        setConfirmPw("");
        setPwMsg({ ok: true, text: t.passwordSaved });
      }
    } catch {
      setPwMsg({ ok: false, text: common.networkErrorShort });
    } finally {
      setPwSaving(false);
    }
  }

  if (!loaded) {
    return (
      <main className="mx-auto max-w-xl px-4 py-12">
        <div className="text-sm text-white/50">{t.loading}</div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-10 md:px-6 md:py-12">
      <div className="mb-6">
        <Link href={localizedHref("/dashboard", locale)} className="text-sm text-orange-300 hover:text-orange-200">
          {t.back}
        </Link>
        <h1 className="mt-3 text-3xl font-bold text-white">{t.heading}</h1>
        <p className="mt-1 text-sm text-white/60">{me.email}</p>
      </div>

      {/* ── Display Name ─────────────────────────────────────────── */}
      <section className="rounded-[24px] border border-white/10 bg-white/5 p-6">
        <h2 className="text-lg font-semibold text-white">{t.nameHeading}</h2>
        <p className="mt-1 text-sm text-white/60">
          {t.nameIntro}
        </p>

        <form onSubmit={saveDisplayName} className="mt-4 space-y-3">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder={t.namePlaceholder}
            maxLength={32}
            className="w-full rounded-2xl border border-white/20 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-purple-500"
          />
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={nameSaving}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
            >
              {nameSaving ? t.saving : t.saveName}
            </button>
            {displayName && (
              <span className="text-xs text-white/50">{t.current} <span className="text-white/80">{displayName}</span></span>
            )}
          </div>
          {nameMsg && (
            <p className={`text-sm ${nameMsg.ok ? "text-emerald-400" : "text-red-400"}`}>{nameMsg.text}</p>
          )}
        </form>
      </section>

      {/* ── Password Login ───────────────────────────────────────── */}
      <section className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-6">
        <h2 className="text-lg font-semibold text-white">
          {hasPassword ? t.changePassword : t.setPasswordHeading}
        </h2>
        <p className="mt-1 text-sm text-white/60">
          {hasPassword
            ? t.changeIntro
            : t.setIntro}
        </p>

        <form onSubmit={savePassword} className="mt-4 space-y-3">
          {hasPassword && (
            <div>
              <label className="block text-xs font-medium text-white/60 mb-1">{t.currentPassword}</label>
              <input
                type="password"
                value={currentPw}
                onChange={(e) => setCurrentPw(e.target.value)}
                autoComplete="current-password"
                className="w-full rounded-2xl border border-white/20 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-white/60 mb-1">
              {hasPassword ? common.newPassword : common.password} <span className="text-white/40">{common.minChars}</span>
            </label>
            <input
              type="password"
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              autoComplete="new-password"
              className="w-full rounded-2xl border border-white/20 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/60 mb-1">{common.confirmPassword}</label>
            <input
              type="password"
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              autoComplete="new-password"
              className="w-full rounded-2xl border border-white/20 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <button
            type="submit"
            disabled={pwSaving || !newPw}
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
          >
            {pwSaving ? t.saving : hasPassword ? t.updatePassword : t.setPassword}
          </button>
          {pwMsg && (
            <p className={`text-sm ${pwMsg.ok ? "text-emerald-400" : "text-red-400"}`}>{pwMsg.text}</p>
          )}
        </form>
      </section>

      <p className="mt-6 text-center text-xs text-white/30">
        {t.footnote}
      </p>
    </main>
  );
}
