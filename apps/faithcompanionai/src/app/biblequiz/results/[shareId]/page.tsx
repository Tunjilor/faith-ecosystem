// src/app/biblequiz/results/[shareId]/page.tsx
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import ShareButtons from "./share-buttons";
import LeaderboardBlock from "@/components/quiz/LeaderboardBlock";
import GuestEmailCapture from "@/components/GuestEmailCapture";
import MobileInstallBanner from "@/components/MobileInstallBanner";
import { withLocale, type Locale } from "@/lib/i18n/config";
import { quiz } from "@/lib/i18n/dictionaries/quiz";
import { localizedHref } from "@/lib/i18n/links";
import { getLocale } from "@/lib/i18n/server";
import { quizResultsPath, splitQuizCategory } from "@/lib/quiz-locale";

type AttemptWithQuestions = Prisma.QuizAttemptGetPayload<{
  include: {
    questions: {
      include: { question: true };
      orderBy: { id: "asc" };
    };
  };
}>;

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type PageProps = {
  params: { shareId: string };
};

type Choice = "A" | "B" | "C" | "D";

function titleCase(s: string) {
  return s.replace(/[-_]/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
}

function pct(score: number, total: number) {
  if (!total) return 0;
  return Math.round((score / total) * 100);
}

function getResultTier(percent: number, locale: Locale) {
  const { tiers } = quiz[locale].results;
  if (percent >= 90) return tiers.scholar;
  if (percent >= 70) return tiers.growing;
  if (percent >= 50) return tiers.seeker;
  return tiers.beginner;
}

/** English keeps its title-cased slug; Spanish has real category names. */
function categoryLabel(category: string | null) {
  const { locale, base } = splitQuizCategory(category || "general");
  if (locale === "en") return titleCase(base);
  return quiz.es.categories.find((c) => c.id === base)?.name ?? titleCase(base);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const shareId = String(params.shareId || "").trim();
  const attempt = await db.quizAttempt.findFirst({
    where: { shareId },
    select: { category: true, score: true, total: true },
  });
  if (!attempt) {
    return { title: "Quiz Results", description: "Quiz results not found.", robots: { index: false, follow: false } };
  }
  const scoreText = `${attempt.score}/${attempt.total} (${pct(attempt.score, attempt.total)}%)`;
  const categoryName = categoryLabel(attempt.category);
  const isSpanish = splitQuizCategory(attempt.category).locale === "es";
  const urlPath = quizResultsPath(shareId, attempt.category);
  const title = isSpanish ? `Resultado de la trivia bíblica: ${scoreText}` : `Bible Quiz Results - ${scoreText}`;
  const invite = isSpanish
    ? `Categoría: ${categoryName}. ¿Puedes superar este puntaje?`
    : `Category: ${categoryName}. Can your friends beat this score?`;
  const ogImage = `https://faithcompanionai.com/api/og/quiz-results/${shareId}`;
  return {
    title,
    description: isSpanish
      ? `Categoría: ${categoryName}. Puntaje: ${scoreText}.`
      : `Category: ${categoryName}. Score: ${scoreText}.`,
    alternates: { canonical: urlPath },
    // Shareable by link, but each result is a thin per-user page — keep it out of search results.
    robots: { index: false, follow: true },
    openGraph: {
      title,
      description: invite,
      url: `https://faithcompanionai.com${urlPath}`,
      images: [{ url: ogImage, width: 1200, height: 630, alt: isSpanish ? `Puntaje ${scoreText}` : `Bible quiz score ${scoreText}` }],
      ...(isSpanish ? { locale: "es_LA" } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: invite,
      images: [ogImage],
    },
  };
}

export default async function Page({ params }: PageProps) {
  const shareId = String(params.shareId || "").trim();
  if (!shareId) return notFound();

  const dbTimeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), 5000));
  const attempt = (await Promise.race([
    db.quizAttempt.findFirst({
      where: { shareId },
      include: {
        questions: {
          include: { question: true },
          orderBy: { id: "asc" },
        },
      },
    }),
    dbTimeout,
  ])) as AttemptWithQuestions | null;

  if (!attempt) return notFound();

  // A result reads in the language it was taken in, whichever URL was opened.
  const { locale } = splitQuizCategory(attempt.category);
  if (locale !== getLocale()) redirect(quizResultsPath(shareId, attempt.category));

  const { results: t, review: r } = quiz[locale];
  const categoryName = categoryLabel(attempt.category);
  let correctCount = 0;
  attempt.questions.forEach((aq: AttemptWithQuestions["questions"][number]) => {
    if (aq.chosen && aq.chosen === aq.question.answer) correctCount++;
  });

  const total = attempt.questions.length || attempt.total || 0;
  const percent = total ? Math.round((correctCount / total) * 100) : 0;
  const scoreText = `${correctCount}/${total}`;
  const tier = getResultTier(percent, locale);
  const shareUrl = `https://faithcompanionai.com${quizResultsPath(shareId, attempt.category)}`;
  const shareText = t.shareText(tier.label, percent);

  return (
    <main className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-16 pt-8 md:px-6">
      <section className="rounded-3xl bg-gradient-to-r from-purple-600 to-orange-500 p-[1px]">
        <div className="rounded-3xl bg-black/35 px-6 py-10 text-center backdrop-blur">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">{t.heading}</h1>
          <p className="mt-2 text-white/80">{t.intro}</p>
        </div>
      </section>

      <div className="fc-surface rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-sm text-white/70">{t.category}</div>
            <div className="text-xl font-bold text-white">{categoryName}</div>
            <div className="mt-1 text-xs text-white/50">{t.completed} {attempt.createdAt.toLocaleString(locale === "es" ? "es-419" : undefined)}</div>
          </div>
          <div className="text-center sm:text-right">
            <div className="text-sm text-white/70">{t.score}</div>
            <div className="text-3xl font-extrabold text-white">{scoreText}</div>
            <div className="text-sm text-white/70">{percent}%</div>
          </div>
        </div>
        <div className="mt-6">
          <ShareButtons shareUrl={shareUrl} shareText={shareText} tierLabel={tier.label} />
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href={withLocale("/biblequiz", locale)} className="rounded-md bg-gradient-to-r from-purple-600 to-orange-500 px-5 py-3 text-center text-sm font-semibold text-white hover:opacity-95">
            {t.another}
          </Link>
        </div>
      </div>

      {/* Result meaning + emotional support + next steps + CTA */}
      {(() => {
        return (
          <>
            <section className="fc-surface rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="inline-flex rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-4 py-1 text-xs font-bold text-white">
                {tier.label}
              </div>
              <h2 className="text-xl font-extrabold text-white">{t.meaning}</h2>
              <p className="text-sm leading-7 text-white/75">{tier.meaning}</p>
              <p className="text-sm leading-7 text-white/75">{tier.encouragement}</p>
            </section>

            <section className="fc-surface rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-white mb-4">{t.nextSteps}</h2>
              <ol className="space-y-3">
                {tier.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-orange-500 text-xs font-extrabold text-white">
                      {i + 1}
                    </span>
                    <span className="text-sm leading-7 text-white/80">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-col items-center gap-3">
                <Link
                  href={localizedHref("/tools/devotional", locale)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95 sm:max-w-sm"
                >
                  {t.guidance}
                </Link>
              </div>

              <MobileInstallBanner />
            </section>
          </>
        );
      })()}

      {/* Gated on the viewer's session, not on who owns the attempt */}
      {/* The daily emails are English-only, so Spanish leaves the signup out. */}
      {locale === "en" && <GuestEmailCapture source="quiz-results" />}

      <LeaderboardBlock category={attempt.category} currentShareId={shareId} title={t.beatThis} />

      <section className="space-y-4">
        <div className="text-xl font-extrabold text-white">{t.review}</div>
        {attempt.questions.map((aq: AttemptWithQuestions["questions"][number], i: number) => {
          const q = aq.question;
          const chosen = (aq.chosen ?? null) as Choice | null;
          const correct = (q.answer ?? null) as Choice | null;
          const isCorrect = !!chosen && !!correct && chosen === correct;
          const chosenText = chosen === "A" ? q.optionA : chosen === "B" ? q.optionB : chosen === "C" ? q.optionC : chosen === "D" ? q.optionD : null;
          const correctText = correct === "A" ? q.optionA : correct === "B" ? q.optionB : correct === "C" ? q.optionC : correct === "D" ? q.optionD : null;
          return (
            <div key={aq.id} className={`rounded-2xl border p-5 ${chosen ? isCorrect ? "border-green-500/60 bg-green-900/15" : "border-red-500/60 bg-red-900/15" : "border-white/10 bg-white/5"}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="font-semibold text-white">{i + 1}. {q.prompt}</div>
                <div className="text-xs font-bold">
                  {chosen ? isCorrect ? <span className="text-green-400">{r.correct}</span> : <span className="text-red-400">{r.incorrect}</span> : <span className="text-white/50">{r.notAnswered}</span>}
                </div>
              </div>
              <div className="mt-3 space-y-2 text-sm">
                <div className="text-white/80">{r.yourAnswer} <span className={chosen ? isCorrect ? "text-green-300" : "text-red-300" : "text-white/50"}>{chosen ? `${chosen}. ${chosenText}` : "-"}</span></div>
                <div className="text-white/80">{r.correctAnswer} <span className="text-green-300">{correct ? `${correct}. ${correctText}` : "-"}</span></div>
                {q.explanation ? <div className="mt-2 text-xs text-white/70"><span className="font-semibold text-white/80">{r.explanation}</span>{q.explanation}</div> : null}
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}