// src/app/biblequiz/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { getLocale } from "@/lib/i18n/server";
import QuizClient from "./quiz-client";

export function generateMetadata(): Metadata {
  return localizedMetadata("/biblequiz", getLocale(), {
    en: {
      title: "Free Bible Quiz – Test Your Knowledge",
      description:
        "Take a free Bible quiz and test your Scripture knowledge across many categories: the Life of Jesus, Parables, Psalms, Theology, and more. Share your score with friends.",
      ogTitle: "Free Bible Quiz – Test Your Knowledge | Faith Companion AI",
      image: "/brand/og-quiz.png",
      imageAlt: "Faith Companion AI Bible Quiz",
      keywords: [
        "Bible quiz online",
        "free Bible quiz",
        "Bible trivia",
        "Christian quiz app",
        "Scripture knowledge test",
        "Bible knowledge quiz",
        "online Bible trivia",
        "Faith Companion AI quiz",
      ],
    },
    es: {
      title: "Trivia bíblica gratis: pon a prueba lo que sabes",
      description:
        "Juega una trivia bíblica gratis en español: 10 preguntas por partida sobre la Biblia, sus mujeres, las parábolas, teología e historia. Sin registrarte.",
      ogTitle: "Trivia bíblica gratis | Faith Companion AI",
      image: "/brand/og-default-es.png",
      imageAlt: "Faith Companion AI",
      keywords: ["trivia bíblica", "trivia bíblica gratis", "juego de preguntas bíblicas", "quiz bíblico"],
    },
  });
}

export default function Page() {
  const isSpanish = getLocale() === "es";
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 md:px-6">
      <QuizClient />
      {isSpanish && (
        <p className="mx-auto max-w-5xl px-4 text-sm text-white/70">
          ¿Preparas un juego en grupo? Mira nuestras{" "}
          <Link
            href="/es/blog/bible-quiz-questions-and-answers"
            className="text-orange-300 underline underline-offset-4 hover:text-orange-200"
          >
            60 preguntas bíblicas con respuestas
          </Link>
          .
        </p>
      )}
    </main>
  );
}
