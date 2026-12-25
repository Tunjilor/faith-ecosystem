// src/lib/quiz-es.ts
// Spanish side of the Bible quiz. Server-only (uses node crypto).
//
// Spanish questions live in the same Question table as English ones, under
// categories prefixed "es-" ("es-general"). Everything keyed by category
// (seen questions, attempts, leaderboards) is therefore separate per language
// without a schema change.
import crypto from "crypto";
import { QUIZ_ROWS_ES, type SpanishQuizCategory } from "./quiz-questions-es";
import { SPANISH_CATEGORY_PREFIX } from "./quiz-locale";

const LETTERS = ["A", "B", "C", "D"] as const;

export type SpanishQuestion = {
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

function build(category: SpanishQuizCategory): SpanishQuestion[] {
  return QUIZ_ROWS_ES[category].map((row) => {
    const [prompt, correct, ...rest] = row;
    const wrong = rest.slice(0, 3);
    const explanation = rest[3];
    // The id is a hash of the content: an edited question becomes a new row, and
    // finished quizzes keep the wording the player actually saw.
    const hash = crypto.createHash("sha256").update(JSON.stringify(row)).digest("hex");
    const position = parseInt(hash.slice(0, 8), 16) % 4;
    const options = [...wrong.slice(0, position), correct, ...wrong.slice(position)];
    return {
      id: `es-${category}-${hash.slice(0, 16)}`,
      category: `${SPANISH_CATEGORY_PREFIX}${category}`,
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

export function isSpanishQuizCategory(category: string): category is SpanishQuizCategory {
  return Object.prototype.hasOwnProperty.call(QUIZ_ROWS_ES, category);
}

/** Current Spanish questions for a base category ("general"). */
export function spanishQuestions(category: SpanishQuizCategory) {
  return build(category);
}
