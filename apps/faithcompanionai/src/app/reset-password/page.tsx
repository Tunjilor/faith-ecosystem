import type { Metadata } from "next";
import { Suspense } from "react";
import ResetPasswordClient from "./ResetPasswordClient";
import { account } from "@/lib/i18n/dictionaries/account";
import { getLocale } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  return {
    title: getLocale() === "es" ? "Restablecer contraseña" : "Reset Password",
    robots: { index: false, follow: false },
  };
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-md px-4 py-16">
          <div className="text-sm text-white/50">{account[getLocale()].reset.loading}</div>
        </main>
      }
    >
      <ResetPasswordClient />
    </Suspense>
  );
}
