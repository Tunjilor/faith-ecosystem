// src/lib/quiz-categories.ts
// Quiz category ids, and when the seasonal ones are listed. Safe for client and
// server. Names are in src/lib/i18n/dictionaries/quiz.ts.

export type CategoryId =
  | "general"
  | "jesus"
  | "heroes"
  | "women"
  | "parables"
  | "psalms-proverbs"
  | "theology"
  | "history"
  | "ai"
  | "christmas"
  | "thanksgiving"
  | "new-year";

/**
 * First and last day (month-day, inclusive) a seasonal category is listed. A
 * range may cross the new year. Out of season it can still be played from a
 * direct link (/biblequiz?category=christmas), which the holiday topic pages use.
 */
const SEASONS: Partial<Record<CategoryId, readonly [first: string, last: string]>> = {
  thanksgiving: ["11-01", "11-30"],
  christmas: ["12-01", "01-06"],
  "new-year": ["12-26", "01-10"],
};

export function isSeasonalCategory(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(SEASONS, id);
}

/** Uses the UTC date so the server and the browser always agree. */
export function isCategoryListed(id: string, now: Date = new Date()): boolean {
  if (!isSeasonalCategory(id)) return true;
  const [first, last] = SEASONS[id as CategoryId]!;
  const today = now.toISOString().slice(5, 10);
  return first <= last ? today >= first && today <= last : today >= first || today <= last;
}
