// src/app/profile/layout.tsx
import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/server";

// Metadata-only layout: the page is a client component and cannot export metadata.
export function generateMetadata(): Metadata {
  const isSpanish = getLocale() === "es";
  return {
    // Root layout applies the "%s | Faith Companion AI" title template — no brand here.
    title: isSpanish ? "Perfil y configuración" : "Profile & Settings",
    description: isSpanish
      ? "Administra tu perfil, tu nombre visible y tu contraseña en Faith Companion AI."
      : "Manage your Faith Companion AI profile, display name, and password.",
    // Signed-in / per-browser page with no public content — keep it out of search results,
    // but let crawlers follow its links.
    robots: { index: false, follow: true },
  };
}

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
