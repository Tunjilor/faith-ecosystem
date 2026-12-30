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
  | "new-year"
  | "easter";

type Season = readonly [first: string, last: string];

const DAY = 24 * 60 * 60 * 1000;

/** Western Easter Sunday (UTC midnight), by the anonymous Gregorian algorithm. */
export function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return new Date(Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1));
}

/** Ash Wednesday (46 days before Easter) to the Sunday after Easter. */
function easterSeason(year: number): Season {
  const easter = easterSunday(year).getTime();
  const monthDay = (time: number) => new Date(time).toISOString().slice(5, 10);
  return [monthDay(easter - 46 * DAY), monthDay(easter + 7 * DAY)];
}

/**
 * Holiday quizzes and their first and last day (month-day, inclusive; a range may
 * cross the new year). They are grouped under one "Holiday Quizzes" button that is
 * always available; the dates only decide which holiday is offered first.
 */
const SEASONS: Partial<Record<CategoryId, Season | ((year: number) => Season)>> = {
  thanksgiving: ["11-01", "11-30"],
  christmas: ["12-01", "01-06"],
  "new-year": ["12-26", "01-10"],
  easter: easterSeason,
};

export function isSeasonalCategory(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(SEASONS, id);
}

/** Uses the UTC date so the server and the browser always agree. */
function isInSeason(id: string, now: Date): boolean {
  const season = SEASONS[id as CategoryId];
  if (!season) return false;
  const [first, last] = typeof season === "function" ? season(now.getUTCFullYear()) : season;
  const today = now.toISOString().slice(5, 10);
  return first <= last ? today >= first && today <= last : today >= first || today <= last;
}

/** The holiday categories in a list, those in season first. */
export function holidayCategories<T extends { id: string }>(categories: readonly T[], now: Date = new Date()): T[] {
  return categories
    .filter((c) => isSeasonalCategory(c.id))
    .sort((a, b) => Number(isInSeason(b.id, now)) - Number(isInSeason(a.id, now)));
}
