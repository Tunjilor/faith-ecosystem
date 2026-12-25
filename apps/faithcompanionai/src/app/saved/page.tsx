// src/app/saved/page.tsx

"use client";
import { account } from "@/lib/i18n/dictionaries/account";
import { useDictionary, useLocale } from "@/context/LocaleContext";
import { localizedHref } from "@/lib/i18n/links";

import Link from "next/link";
import { useEffect, useState } from "react";

type SavedItem = {
  id: string;
  type: string;
  title: string | null;
  content: string;
  reference: string | null;
  createdAt: string;
};

type MeResponse = {
  signedIn?: boolean;
};

export default function SavedPage() {
  const locale = useLocale();
  const { saved: t, common, dateLocale } = useDictionary(account);
  const loadFailed = t.loadFailed;
  const [items, setItems] = useState<SavedItem[]>([]);
  const [me, setMe] = useState<MeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadPage() {
      try {
        const meRes = await fetch("/api/me", { cache: "no-store" });
        const meData = meRes.ok ? await meRes.json() : null;
        if (!cancelled) setMe(meData);

        const savedRes = await fetch("/api/saved", { cache: "no-store" });
        const savedText = await savedRes.text();

        let savedData: { items?: SavedItem[]; error?: string } = {};
        try {
          savedData = JSON.parse(savedText);
        } catch {
          savedData = { error: savedText || loadFailed };
        }

        if (!savedRes.ok) {
          throw new Error((locale === "en" && savedData.error) || loadFailed);
        }

        if (!cancelled) {
          setItems(savedData.items || []);
        }
      } catch (err: any) {
        if (!cancelled) {
          setError((locale === "en" && err?.message) || loadFailed);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPage();

    return () => {
      cancelled = true;
    };
  }, [locale, loadFailed]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white md:text-4xl">{t.heading}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-white/70 md:text-base">
          {t.intro}
        </p>
      </header>

      {!me?.signedIn && (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
          <div className="text-lg font-semibold">{t.signInHeading}</div>
          <p className="mt-2 text-sm text-white/70">
            {t.signInBody}
          </p>
          <div className="mt-4 flex gap-3">
            <Link
              href={localizedHref("/login", locale)}
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black"
            >
              {common.signIn}
            </Link>
          </div>
        </div>
      )}

      {me?.signedIn && (
        <div className="rounded-[28px] border border-white/10 bg-white p-6 shadow-2xl md:p-8">
          {loading ? (
            <div className="text-sm text-slate-600">{t.loading}</div>
          ) : error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 p-5">
              <div className="text-sm font-semibold text-slate-800">{t.emptyHeading}</div>
              <p className="mt-2 text-sm text-slate-600">
                {t.emptyBody}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href={localizedHref("/tools/verse", locale)}
                  className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white"
                >
                  {t.goToVerse}
                </Link>
                <Link
                  href={localizedHref("/tools/prayer", locale)}
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800"
                >
                  {t.goToPrayer}
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-base font-semibold text-slate-900">
                        {item.title || t.untitled}
                      </div>
                      <div className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                        {item.type in t.types ? t.types[item.type as keyof typeof t.types] : item.type}
                      </div>
                    </div>

                    <div className="text-xs text-slate-500">
                      {new Date(item.createdAt).toLocaleString(dateLocale)}
                    </div>
                  </div>

                  {item.reference && (
                    <div className="mt-3 text-sm font-medium text-slate-700">
                      {item.reference}
                    </div>
                  )}

                  <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-7 text-slate-700">
                    {item.content}
                  </pre>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  );
}

