// src/app/dashboard/layout.tsx
import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/server";

// Metadata-only layout: the page is a client component and cannot export metadata.
export function generateMetadata(): Metadata {
  const isSpanish = getLocale() === "es";
  return {
    // Root layout applies the "%s | Faith Companion AI" title template — no brand here.
    title: isSpanish ? "Mi panel" : "Dashboard",
    description: isSpanish
      ? "Tu panel de Faith Companion AI: lo que guardaste, tu racha y tu cuenta."
      : "Your Faith Companion AI dashboard — saved items, streaks, and account overview.",
    // Signed-in / per-browser page with no public content — keep it out of search results,
    // but let crawlers follow its links.
    robots: { index: false, follow: true },
  };
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
