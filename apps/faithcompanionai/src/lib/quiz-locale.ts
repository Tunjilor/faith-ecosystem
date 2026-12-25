// src/lib/quiz-locale.ts
// Which language a stored quiz category belongs to. Safe for client and server.
import type { Locale } from "@/lib/i18n/config";

export const SPANISH_CATEGORY_PREFIX = "es-";

/** "es-general" -> { locale: "es", base: "general" }. */
export function splitQuizCategory(category: string): { locale: Locale; base: string } {
  return category.startsWith(SPANISH_CATEGORY_PREFIX)
    ? { locale: "es", base: category.slice(SPANISH_CATEGORY_PREFIX.length) }
    : { locale: "en", base: category };
}

/** Results page for a finished quiz, in the language it was taken in. */
export function quizResultsPath(shareId: string, category: string) {
  const path = `/biblequiz/results/${shareId}`;
  return splitQuizCategory(category).locale === "es" ? `/es${path}` : path;
}
