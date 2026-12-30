// src/lib/quiz-bank.ts
// Quiz questions that live in code instead of being seeded into the database.
// Server-only (uses node crypto).
//
//   Spanish: every category (quiz-questions-es.ts)
//   English: the newer categories (quiz-questions-en.ts); the older ones are
//            database-only and are not handled here
//
// Starting a quiz copies these rows into the Question table. Spanish rows go
// under categories prefixed "es-" ("es-general"), so everything keyed by
// category (seen questions, attempts, leaderboards) is separate per language
// without a schema change.
import crypto from "crypto";
import type { Locale } from "@/lib/i18n/config";
import { SPANISH_CATEGORY_PREFIX } from "./quiz-locale";
import { QUIZ_ROWS_EN } from "./quiz-questions-en";
import { QUIZ_ROWS_ES } from "./quiz-questions-es";

const LETTERS = ["A", "B", "C", "D"] as const;

type Row = readonly [string, string, string, string, string, string];

export type BankQuestion = {
  id: string;
  category: string;
  prompt: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  answer: (typeof LETTERS)[number];
  explanation: string;
};

const BANKS: Record<Locale, Readonly<Record<string, readonly Row[]>>> = {
  en: QUIZ_ROWS_EN,
  es: QUIZ_ROWS_ES,
};

/** Current questions for a base category ("general"), or null if it isn't in code. */
export function bankQuestions(locale: Locale, category: string): BankQuestion[] | null {
  const bank = BANKS[locale];
  if (!Object.prototype.hasOwnProperty.call(bank, category)) return null;

  return bank[category].map((row) => {
    const [prompt, correct, ...rest] = row;
    const wrong = rest.slice(0, 3);
    const explanation = rest[3];
    // The id is a hash of the content: an edited question becomes a new row, and
    // finished quizzes keep the wording the player actually saw.
    const hash = crypto.createHash("sha256").update(JSON.stringify(row)).digest("hex");
    const position = parseInt(hash.slice(0, 8), 16) % 4;
    const options = [...wrong.slice(0, position), correct, ...wrong.slice(position)];
    return {
      id: `${locale}-${category}-${hash.slice(0, 16)}`,
      category: locale === "es" ? `${SPANISH_CATEGORY_PREFIX}${category}` : category,
      prompt,
      optionA: options[0],
      optionB: options[1],
      optionC: options[2],
      optionD: options[3],
      answer: LETTERS[position],
      explanation,
    };
  });
}
