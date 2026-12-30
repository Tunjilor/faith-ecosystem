// src/lib/quiz-categories.ts
// Quiz category ids, and which ones are holiday quizzes. Safe for client and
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
 * Holiday quizzes and their first and last day (month-day, inclusive; a range may
 * cross the new year). They are grouped under one "Holiday Quizzes" button that is
 * always available; the dates only decide which holiday is offered first.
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
function isInSeason(id: string, now: Date): boolean {
  const season = SEASONS[id as CategoryId];
  if (!season) return false;
  const [first, last] = season;
  const today = now.toISOString().slice(5, 10);
  return first <= last ? today >= first && today <= last : today >= first || today <= last;
}

/** The holiday categories in a list, those in season first. */
export function holidayCategories<T extends { id: string }>(categories: readonly T[], now: Date = new Date()): T[] {
  return categories
    .filter((c) => isSeasonalCategory(c.id))
    .sort((a, b) => Number(isInSeason(b.id, now)) - Number(isInSeason(a.id, now)));
}
