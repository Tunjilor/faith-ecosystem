// src/app/login/LoginClient.tsx
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { safeRedirectPath } from "@/lib/safeRedirect";
import { account, apiErrorText } from "@/lib/i18n/dictionaries/account";
import { useDictionary, useLocale } from "@/context/LocaleContext";
import { localizedHref } from "@/lib/i18n/links";

type Tab = "magic" | "password";

export default function LoginClient() {
  const locale = useLocale();
  const { login: t, common } = useDictionary(account);
  const searchParams = useSearchParams();

  const [tab, setTab] = useState<Tab>("magic");

  // Magic link state
  const [email, setEmail] = useState("");
  const [magicLoading, setMagicLoading] = useState(false);
  const [magicMessage, setMagicMessage] = useState<string | null>(null);
  const [devMagicLink, setDevMagicLink] = useState<string | null>(null);

  // Password login state
  const [pwEmail, setPwEmail] = useState("");
  const [pwPassword, setPwPassword] = useState("");
  const [pwLoading, setPwLoading] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);

  // Forgot password state
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotMessage, setForgotMessage] = useState<string | null>(null);
  const [forgotError, setForgotError] = useState<string | null>(null);
  const [devResetLink, setDevResetLink] = useState<string | null>(null);

  const error = searchParams.get("error");
  const resetSuccess = searchParams.get("reset") === "success";
  // Where to land after sign-in. Validated to an in-app path (never an
  // external URL); falls back to /dashboard.
  const redirectTo = localizedHref(safeRedirectPath(searchParams.get("redirect")), locale);

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setMagicLoading(true);
    setMagicMessage(null);
    setDevMagicLink(null);
    try {
      const res = await fetch("/api/auth/magic/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, redirect: redirectTo, locale }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(apiErrorText(data?.error, locale, common.genericError));
      setMagicMessage(t.magicSent);
      if (data?.devMagicLink) setDevMagicLink(data.devMagicLink);
    } catch (err: any) {
      setMagicMessage(err.message || t.loginFailed);
    } finally {
      setMagicLoading(false);
    }
  }

  async function handlePasswordLogin(e: React.FormEvent) {
    e.preventDefault();
    setPwError(null);
    setPwLoading(true);
    try {
      const res = await fetch("/api/auth/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: pwEmail, password: pwPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPwError(apiErrorText(data?.error, locale, `${t.loginFailed}.`));
        return;
      }
      // Full page load (not router.push) so the root-layout UserProvider refetches
      // /api/me and the header / client-side guest gates see the new session.
      // Matches what logout and the magic-link callback already do.
      window.location.assign(redirectTo);
    } catch {
      setPwError(common.networkError);
    } finally {
      setPwLoading(false);
    }
  }

  async function handleForgotPassword(e: React.FormEvent) {
    e.preventDefault();
    setForgotError(null);
    setForgotMessage(null);
    setDevResetLink(null);
    setForgotLoading(true);
    try {
      const res = await fetch("/api/auth/password/reset/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail, locale }),
      });
      const data = await res.json();
      if (!res.ok) {
        setForgotError(apiErrorText(data.error, locale, common.genericError));
        return;
      }
      setForgotMessage(t.resetSent);
      if (data?.devResetLink) setDevResetLink(data.devResetLink);
    } catch {
      setForgotError(common.networkError);
    } finally {
      setForgotLoading(false);
    }
  }

  const errorText =
    error && error in t.linkErrors ? t.linkErrors[error as keyof typeof t.linkErrors] : null;

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur md:p-8">
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70">
            {t.eyebrow}
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-white md:text-4xl">
            {t.heading}
          </h1>

          {/* Tabs */}
          <div className="mt-6 flex rounded-2xl border border-white/10 bg-black/30 p-1">
            <button
              type="button"
              onClick={() => setTab("magic")}
              className={`flex-1 rounded-xl py-2 text-sm font-semibold transition ${tab === "magic" ? "bg-white/10 text-white" : "text-white/50 hover:text-white/80"}`}
            >
              {t.magicTab}
            </button>
            <button
              type="button"
              onClick={() => setTab("password")}
              className={`flex-1 rounded-xl py-2 text-sm font-semibold transition ${tab === "password" ? "bg-white/10 text-white" : "text-white/50 hover:text-white/80"}`}
            >
              {common.password}
            </button>
          </div>

          {errorText && (
            <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {errorText}
            </div>
          )}

          {resetSuccess && (
            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
              {t.resetDone}
            </div>
          )}

          {/* Magic link form */}
          {tab === "magic" && (
            <form onSubmit={handleMagicLink} className="mt-6 space-y-4">
              <p className="text-sm leading-6 text-white/70">
                {t.magicIntro}
              </p>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white/80">
                  {common.emailLabel}
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={common.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/20 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <button
                type="submit"
                disabled={magicLoading}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 to-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {magicLoading ? t.sending : t.sendMagic}
              </button>
              {magicMessage && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                  {magicMessage}
                </div>
              )}
              {devMagicLink && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                  <div className="font-semibold">Development shortcut</div>
                  <a href={devMagicLink} className="mt-2 block break-all font-medium underline">
                    {devMagicLink}
                  </a>
                </div>
              )}
            </form>
          )}

          {/* Password form */}
          {tab === "password" && !forgotMode && (
            <form onSubmit={handlePasswordLogin} className="mt-6 space-y-4">
              <p className="text-sm leading-6 text-white/70">
                {t.passwordIntroBefore}{" "}
                <Link href={localizedHref("/profile", locale)} className="text-orange-300 hover:text-orange-200 underline">
                  {t.passwordIntroLink}
                </Link>{" "}
                {t.passwordIntroAfter}
              </p>
              <div>
                <label htmlFor="pw-email" className="block text-sm font-medium text-white/80">
                  {common.emailLabel}
                </label>
                <input
                  id="pw-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={common.emailPlaceholder}
                  value={pwEmail}
                  onChange={(e) => setPwEmail(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/20 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="pw-password" className="block text-sm font-medium text-white/80">
                    {common.password}
                  </label>
                  <button
                    type="button"
                    onClick={() => { setForgotEmail(pwEmail); setForgotMode(true); setForgotMessage(null); setForgotError(null); setDevResetLink(null); }}
                    className="text-xs text-orange-300 hover:text-orange-200 underline"
                  >
                    {t.forgot}
                  </button>
                </div>
                <input
                  id="pw-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={pwPassword}
                  onChange={(e) => setPwPassword(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/20 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <button
                type="submit"
                disabled={pwLoading}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 to-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {pwLoading ? t.signingIn : t.signInButton}
              </button>
              {pwError && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {pwError}
                </div>
              )}
              <p className="text-center text-xs text-white/40">
                {t.noPassword}{" "}
                <button type="button" onClick={() => setTab("magic")} className="underline hover:text-white/60">
                  {t.useMagic}
                </button>
              </p>
            </form>
          )}

          {/* Forgot password form */}
          {tab === "password" && forgotMode && (
            <form onSubmit={handleForgotPassword} className="mt-6 space-y-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setForgotMode(false)}
                  className="text-sm text-white/50 hover:text-white/80"
                >
                  {t.back}
                </button>
                <h2 className="text-sm font-semibold text-white">{t.resetHeading}</h2>
              </div>
              <p className="text-sm leading-6 text-white/70">
                {t.resetIntro}
              </p>
              <div>
                <label htmlFor="forgot-email" className="block text-sm font-medium text-white/80">
                  {common.emailLabel}
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={common.emailPlaceholder}
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/20 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <button
                type="submit"
                disabled={forgotLoading}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 to-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {forgotLoading ? t.sending : t.sendReset}
              </button>
              {forgotMessage && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                  {forgotMessage}
                </div>
              )}
              {devResetLink && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                  <div className="font-semibold">Development shortcut</div>
                  <a href={devResetLink} className="mt-2 block break-all font-medium underline">
                    {devResetLink}
                  </a>
                </div>
              )}
              {forgotError && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {forgotError}
                </div>
              )}
            </form>
          )}

          <p className="mt-6 text-xs leading-6 text-white/50">
            {t.footnote}
          </p>
        </section>

        <aside className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur md:p-8">
          <h2 className="text-2xl font-bold text-white">{t.whyHeading}</h2>
          <div className="mt-6 space-y-4">
            {t.why.map((item) => (
              <div key={item.title} className="rounded-[22px] border border-white/10 bg-black/15 p-5">
                <div className="text-base font-semibold text-white">{item.title}</div>
                <p className="mt-2 text-sm leading-7 text-white/70">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-[22px] border border-white/10 bg-white/5 p-5">
            <div className="text-sm font-semibold text-white/80">{t.newHere}</div>
            <p className="mt-2 text-sm leading-7 text-white/70">
              {t.newHereBody}
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Link href={localizedHref("/tools/verse", locale)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:opacity-90">
                {t.tryVerse}
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
