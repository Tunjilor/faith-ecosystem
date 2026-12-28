// src/lib/email-locale.ts
//
// Which language each subscriber gets the daily devotional in.
//
// Members: a marker row in AiCache, like the one-time invite answer
// (lib/email-invite.ts). No row means English.
// Email-only leads: the signup placement in Lead.source is prefixed with "es:"
// ("es:footer"), so it also shows which Spanish placements convert. Signing up
// again from the other language switches them.
import { db } from "@/lib/db";
import type { Locale } from "@/lib/i18n/config";

const KIND = "email-locale";
const KEY_PREFIX = "email-locale:";
const SPANISH_SOURCE_PREFIX = "es:";

export async function getEmailLocale(userId: string): Promise<Locale> {
  const row = await db.aiCache.findUnique({
    where: { cacheKey: `${KEY_PREFIX}${userId}` },
    select: { outputText: true },
  });
  return row?.outputText === "es" ? "es" : "en";
}

export async function setEmailLocale(userId: string, locale: Locale): Promise<void> {
  const cacheKey = `${KEY_PREFIX}${userId}`;
  await db.aiCache.upsert({
    where: { cacheKey },
    update: { outputText: locale },
    create: { cacheKey, kind: KIND, translation: "", inputJson: "{}", outputText: locale },
  });
}

/** Ids of every member who chose Spanish. */
export async function getSpanishEmailUserIds(): Promise<Set<string>> {
  const rows = (await db.aiCache.findMany({
    where: { kind: KIND, outputText: "es" },
    select: { cacheKey: true },
  })) as Array<{ cacheKey: string }>;
  return new Set(rows.map((r) => r.cacheKey.slice(KEY_PREFIX.length)));
}

export function leadSource(source: string | null, locale: Locale): string | null {
  return locale === "es" ? `${SPANISH_SOURCE_PREFIX}${source ?? "unknown"}` : source;
}

export function leadLocale(source: string | null): Locale {
  return source?.startsWith(SPANISH_SOURCE_PREFIX) ? "es" : "en";
}
