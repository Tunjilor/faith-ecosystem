// src/app/biblequiz/quiz-client.tsx
"use client";
import { useUser } from "@/context/UserContext";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContentDictionary, useContentLocale } from "@/context/LocaleContext";
import { withLocale } from "@/lib/i18n/config";
import { quiz } from "@/lib/i18n/dictionaries/quiz";
import { localizedHref } from "@/lib/i18n/links";
import { holidayCategories, isSeasonalCategory, type CategoryId } from "@/lib/quiz-categories";
import DenominationSelect, { readDenomination } from "@/components/DenominationSelect";

type Choice = "A" | "B" | "C" | "D";

type ServerQuestion = {
  id: string;
  prompt: string;
  choices: { A: string; B: string; C: string; D: string };
  chosen?: Choice | null;
};

type StartResponse = {
  ok?: boolean;
  attemptId: string;
  questions: ServerQuestion[];
  category?: CategoryId;
  error?: string;
  message?: string;
};

type CompletionScore = { score: number; total: number; resultsHref: string | null };

type ReviewItem = {
  questionId: string;
  prompt: string;
  category: string;
  chosen: Choice | null;
  correctAnswer: Choice;
  isCorrect: boolean;
  explanation: string | null;
  choices: Record<Choice, string>;
};

type SubmitResponse = {
  ok?: boolean;
  attemptId?: string;
  shareId?: string;
  score?: number;
  total?: number;
  redirectTo?: string;
  error?: string;
  review?: ReviewItem[];
};

function classNames(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

const QUESTIONS_PER_QUIZ = 10;

async function postJSON<T>(url: string, body?: unknown): Promise<{ ok: boolean; data: T | any; status: number }> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    cache: "no-store",
    body: body ? JSON.stringify(body) : "{}",
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, data, status: res.status };
}

// localStorage helpers for guest seen-question tracking
const LS_PREFIX = "fca_quiz_seen_";

function getLocalSeenIds(cat: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LS_PREFIX + cat);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch { return []; }
}

function addLocalSeenIds(cat: string, ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getLocalSeenIds(cat);
    const merged = [...new Set([...existing, ...ids])].slice(-300);
    localStorage.setItem(LS_PREFIX + cat, JSON.stringify(merged));
  } catch {}
}

// â"€â"€ Main component â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€â"€
export default function QuizClient() {
  const router = useRouter();
  const locale = useContentLocale();
  const { categories, play: t, review: r } = useContentDictionary(quiz);
  const loginHref = `${localizedHref("/login", locale)}?redirect=${encodeURIComponent(withLocale("/biblequiz", locale))}`;
  // Seen questions are tracked per language: "es-general" vs "general".
  const seenKey = (cat: string) => (locale === "es" ? `es-${cat}` : cat);
  const [busy, setBusy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [signedIn, setSignedIn] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userDisplayName, setUserDisplayName] = useState<string>("");

  const [category, setCategory] = useState<CategoryId>("general");
  const [showHolidays, setShowHolidays] = useState(false);
  const [fromLink, setFromLink] = useState(false);
  const [denomination, setDenomination] = useState("non-denominational");
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [questions, setQuestions] = useState<ServerQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Generic inline error
  const [inlineError, setInlineError] = useState<string | null>(null);

  // Completion state (replaces immediate redirect after submit)
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [completionScore, setCompletionScore] = useState<CompletionScore | null>(null);

  const [displayName, setDisplayName] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [reviewItems, setReviewItems] = useState<ReviewItem[]>([]);
  const [showInlineReview, setShowInlineReview] = useState(false);

  const quizAreaRef = useRef<HTMLDivElement>(null);

  const _me = useUser();
  useEffect(() => {
    setSignedIn(Boolean(_me.signedIn || _me.authed));
    setUserEmail(_me.email ?? null);
    setUserDisplayName(_me.displayName ?? "");
  }, [_me]);

  useEffect(() => {
    setDenomination(readDenomination());
    const onChanged = () => setDenomination(readDenomination());
    window.addEventListener("denomination-changed", onChanged);
    return () => window.removeEventListener("denomination-changed", onChanged);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Links such as /biblequiz?category=christmas (used by the holiday topic pages)
  // choose the category and show a Start button. They do not start the quiz, so
  // an attempt is recorded only when someone decides to play.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("category");
    const match = requested ? categories.find((c) => c.id === requested) : undefined;
    if (!match) return;
    setCategory(match.id as CategoryId);
    setFromLink(true);
    if (isSeasonalCategory(match.id)) setShowHolidays(true);
    const timer = window.setTimeout(() => quizAreaRef.current?.scrollIntoView({ block: "center" }), 80);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const holidays = holidayCategories(categories);

  const activeCategoryName = useMemo(
    () => categories.find((c) => c.id === category)?.name ?? categories[0].name,
    [categories, category]
  );

  const answeredCount = useMemo(
    () => questions.reduce((acc, q) => acc + (q.chosen ? 1 : 0), 0),
    [questions]
  );

  const currentQuestion = questions[currentIndex] ?? null;
  const allAnswered = questions.length > 0 && answeredCount === questions.length;

  // Questions remaining in this quiz session (for soft prompt)
  const questionsLeftInQuiz = questions.length > 0 ? questions.length - currentIndex - 1 : null;
  const showSoftPrompt =
    questions.length > 0 &&
    questionsLeftInQuiz !== null &&
    questionsLeftInQuiz <= 2 &&
    questionsLeftInQuiz > 0;

  function handleApiError(data: any) {
    if (!data) {
      setInlineError(t.genericError);
      return;
    }

    if (data.error === "reset_not_allowed") {
      setInlineError((locale === "en" && data.message) || t.resetError);
      return;
    }

    // The API answers in English; Spanish shows its own text for each case.
    if (locale === "es") {
      setInlineError(data.error === "db_waking" ? t.waking : t.genericError);
      return;
    }

    setInlineError(data.message || data.error || t.genericError);
  }

  async function startQuiz(nextCategory?: CategoryId) {
    const cat = nextCategory ?? category;

    setBusy(true);
    setInlineError(null);
    setAttemptId(null);
    setQuestions([]);
    setCurrentIndex(0);
    setQuizCompleted(false);
    setCompletionScore(null);
    setReviewItems([]);
    setShowInlineReview(false);

    const clientSeenIds = !signedIn ? getLocalSeenIds(seenKey(cat)) : [];

    const { ok, data } = await postJSON<StartResponse>("/api/quiz/start", {
      category: cat,
      ...(locale === "es" ? { locale } : {}),
      ...(clientSeenIds.length > 0 ? { clientSeenIds } : {}),
    });

    if (!ok) {
      handleApiError(data);
      setBusy(false);
      return;
    }

    const attempt = data as StartResponse;

    if (!attempt?.attemptId || !Array.isArray(attempt?.questions)) {
      setInlineError(t.unexpected);
      setBusy(false);
      return;
    }

    // Deduplicate by ID in-memory — guarantees zero repeats within this session
    // regardless of what the server returned.
    const seenInSession = new Set<string>();
    const dedupedQuestions = attempt.questions.filter((q) => {
      if (seenInSession.has(q.id)) return false;
      seenInSession.add(q.id);
      return true;
    });

    if (!signedIn && dedupedQuestions.length > 0) {
      addLocalSeenIds(seenKey(cat), dedupedQuestions.map((q) => q.id));
    }

    setAttemptId(attempt.attemptId);
    setQuestions(dedupedQuestions);
    setCurrentIndex(0);
    setBusy(false);
    setTimeout(() => quizAreaRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }

  async function restartQuiz() {
    const prevAttemptId = attemptId;
    setBusy(true);
    setInlineError(null);
    setAttemptId(null);
    setQuestions([]);
    setCurrentIndex(0);
    setQuizCompleted(false);
    setCompletionScore(null);

    const reset = await postJSON("/api/quiz/reset", { attemptId: prevAttemptId });
    if (!reset.ok) {
      handleApiError(reset.data);
      setBusy(false);
      return;
    }

    await startQuiz(category);
  }

  async function saveGuestName() {
    const name = displayName.trim();
    if (!name) { setToast(t.enterName); return; }

    setSavingName(true);
    const { ok, data } = await postJSON("/api/guest/name", { name });
    setSavingName(false);

    if (!ok) { setToast(data?.message || t.nameFailed); return; }
    setToast(t.nameSaved);
  }

  function setChoice(qid: string, choice: Choice) {
    setQuestions((prev) => prev.map((q) => (q.id === qid ? { ...q, chosen: choice } : q)));
  }

  function renderCategory(c: (typeof categories)[number]) {
    const isActive = c.id === category;
    return (
      <button
        key={c.id}
        title={c.hover || c.name}
        disabled={busy}
        onClick={async () => {
          setCategory(c.id as CategoryId);
          await startQuiz(c.id as CategoryId);
        }}
        className={classNames(
          "rounded-2xl border px-5 py-4 text-left transition",
          "border-white/10 bg-white/5 hover:bg-white/10",
          isActive && "border-white/30 bg-white/10",
          busy && "opacity-60"
        )}
      >
        <div className="font-semibold text-white">{c.name}</div>
        {c.hover && <div className="mt-1 text-sm text-white/60">{c.hover}</div>}
      </button>
    );
  }

  async function submitQuiz() {
    if (!attemptId) { setToast(t.startFirst); return; }
    if (!allAnswered) { setToast(t.answerAll); return; }

    setSubmitting(true);

    const answers = questions.map((q) => ({ questionId: q.id, chosen: q.chosen ?? null }));

    const { ok, data } = await postJSON<SubmitResponse>("/api/quiz/submit", { attemptId, answers });

    setSubmitting(false);

    if (!ok) { handleApiError(data); return; }

    const score = typeof data?.score === "number" ? data.score : 0;
    const total = typeof data?.total === "number" ? data.total : QUESTIONS_PER_QUIZ;
    const shareId = data?.shareId ?? null;

    // The API already returns the canonical results path; only build one ourselves
    // if it is absent. Either way it must be /biblequiz/results/<shareId> — that is
    // what the submit, leaderboard, and share routes all link to.
    const resultsHref = data?.redirectTo ?? (shareId ? withLocale(`/biblequiz/results/${shareId}`, locale) : null);

    if (Array.isArray(data?.review)) setReviewItems(data.review);
    setCompletionScore({ score, total, resultsHref });
    setQuizCompleted(true);
  }

  return (
    <>
      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        {/* â"€â"€ Header â"€â"€ */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl font-extrabold text-white">{t.heading}</h1>
            <div className="mt-1 text-white/70">{t.intro}</div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DenominationSelect className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-white/80 border-0 outline-none" />

            <button
              onClick={restartQuiz}
              disabled={busy}
              className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15 disabled:opacity-60"
              title={t.restartTitle}
            >
              {t.restart}
            </button>
          </div>
        </div>

        {/* â"€â"€ Toast â"€â"€ */}
        {toast && (
          <div className="mb-4 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white">
            {toast}
          </div>
        )}

        {/* â"€â"€ Inline error (non-limit errors) â"€â"€ */}
        {inlineError && (
          <div className="mb-6 rounded-2xl border border-yellow-500/20 bg-yellow-500/10 px-4 py-4 text-white">
            <div className="font-semibold">⚠️ {inlineError}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={() => setInlineError(null)} className="rounded-md bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15">
                {t.close}
              </button>
            </div>
          </div>
        )}

        {/* â"€â"€ Player info strip â"€â"€ */}
        <div className="mb-4 rounded-2xl bg-white/5 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {signedIn ? (
              <div className="text-white/80">
                {t.playingAs}{" "}
                <span className="font-semibold text-white">{userDisplayName || userEmail || t.member}</span>
                <span className="ml-2 text-white/40 text-sm">• {answeredCount}/{QUESTIONS_PER_QUIZ} {t.answered}</span>
              </div>
            ) : (
              <div className="text-white/80">
                {t.playingAs} <span className="font-semibold text-white">{t.guest}</span>
                <span className="ml-2 text-white/50 text-sm">• {answeredCount}/{QUESTIONS_PER_QUIZ} {t.answered}</span>
              </div>
            )}

            {!signedIn && (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full sm:w-56 rounded-md border border-white/10 bg-black/30 px-3 py-2 text-white outline-none"
                />
                <button
                  onClick={saveGuestName}
                  disabled={savingName}
                  className="rounded-md bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15 disabled:opacity-60"
                >
                  {savingName ? t.saving : t.saveName}
                </button>
                <Link
                  href={loginHref}
                  className="rounded-md bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15"
                >
                  {t.signIn}
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* â"€â"€ Category grid â"€â"€ */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {categories.filter((c) => !isSeasonalCategory(c.id)).map(renderCategory)}
          {holidays.length > 0 && (
            <button
              type="button"
              aria-expanded={showHolidays}
              aria-controls="holiday-quizzes"
              onClick={() => setShowHolidays((open) => !open)}
              className={classNames(
                "flex items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left transition",
                "border-white/10 bg-white/5 hover:bg-white/10",
                isSeasonalCategory(category) && "border-white/30 bg-white/10"
              )}
            >
              <span>
                <span className="block font-semibold text-white">{t.holidays}</span>
                <span className="mt-1 block text-sm text-white/60">{t.holidaysHint}</span>
              </span>
              <span aria-hidden="true" className={classNames("text-white/60 transition", showHolidays && "rotate-180")}>
                ▾
              </span>
            </button>
          )}
          {showHolidays && holidays.length > 0 && (
            <div id="holiday-quizzes" className="rounded-2xl border border-white/10 bg-black/20 p-4 sm:col-span-2">
              <div className="mb-3 text-sm font-semibold text-white/80">{t.chooseHoliday}</div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{holidays.map(renderCategory)}</div>
            </div>
          )}
        </div>

        {/* â"€â"€ Quiz area â"€â"€ */}
        <div ref={quizAreaRef} className="rounded-2xl bg-white/5 p-5">
          <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-white/80">
              {t.category} <span className="font-semibold text-white">{activeCategoryName}</span>
            </div>
          </div>

          {busy ? (
            <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-white/80">
              {t.loading}
            </div>
          ) : quizCompleted && completionScore ? (
            <div className="space-y-5">
              {/* Score */}
              <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-center">
                <div className="text-5xl font-extrabold text-white">
                  {completionScore.score}/{completionScore.total}
                </div>
                <div className="mt-2 text-lg font-semibold text-white/70">
                  {completionScore.score === completionScore.total
                    ? t.perfect
                    : completionScore.score >= completionScore.total * 0.8
                    ? t.excellent
                    : completionScore.score >= completionScore.total * 0.6
                    ? t.good
                    : t.keepGoing}
                </div>
                <div className="mt-1 text-sm text-white/50">{activeCategoryName}</div>
              </div>

              {/* Guest warm CTA */}
              {!signedIn && (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-sm font-semibold text-white">{t.greatJob}</div>
                  <p className="mt-2 text-sm text-white/70">
                    {t.accountPitch}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      href={loginHref}
                      className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:opacity-90"
                    >
                      {t.createAccount}
                    </Link>
                    {completionScore.resultsHref && (
                      <button
                        type="button"
                        onClick={() => {
                          // Same destination as "View Results" below. Capture the href
                          // before touching state so it cannot be nulled out from under us.
                          const resultsHref = completionScore.resultsHref;
                          if (resultsHref) router.push(resultsHref);
                        }}
                        className="rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                      >
                        {t.continueGuest}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                {completionScore.resultsHref && (
                  <Link
                    href={completionScore.resultsHref}
                    className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:opacity-90"
                  >
                    {t.viewResults}
                  </Link>
                )}
                <button
                  type="button"
                  onClick={async () => { await startQuiz(category); }}
                  disabled={busy}
                  className="rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-60"
                >
                  {t.playAgain}
                </button>
              </div>

              {/* See Correct Answers — inline per-question review */}
              {completionScore.score < completionScore.total && (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowInlineReview((v) => !v)}
                    className="rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    {showInlineReview ? t.hideAnswers : t.seeAnswers}
                  </button>

                  {showInlineReview && (
                    <div className="mt-5 space-y-3">
                      {reviewItems.length > 0 ? reviewItems.map((item, idx) => (
                        <div
                          key={item.questionId}
                          className={`rounded-2xl border p-4 ${
                            item.isCorrect
                              ? "border-green-500/40 bg-green-900/10"
                              : "border-red-500/40 bg-red-900/10"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="text-sm font-semibold text-white">
                              {idx + 1}. {item.prompt}
                            </div>
                            <span className={`shrink-0 text-xs font-bold ${item.isCorrect ? "text-green-400" : "text-red-400"}`}>
                              {item.isCorrect ? r.correct : r.incorrect}
                            </span>
                          </div>
                          <div className="mt-3 space-y-1 text-sm">
                            <div className="text-white/70">
                              {r.yourAnswer}{" "}
                              <span className={item.isCorrect ? "text-green-300" : "text-red-300"}>
                                {item.chosen ? `${item.chosen}. ${item.choices[item.chosen]}` : "—"}
                              </span>
                            </div>
                            {!item.isCorrect && (
                              <div className="text-white/70">
                                {r.correctAnswer}{" "}
                                <span className="text-green-300">
                                  {item.correctAnswer}. {item.choices[item.correctAnswer]}
                                </span>
                              </div>
                            )}
                            {item.explanation && (
                              <div className="mt-2 rounded-xl bg-white/5 px-3 py-2 text-xs leading-6 text-white/70">
                                <span className="font-semibold text-white/85">{r.explanation}</span>
                                {item.explanation}
                              </div>
                            )}
                          </div>
                        </div>
                      )) : (
                        <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/60">
                          {t.noReview}
                        </div>
                      )}
                    </div>
                  )}

                </div>
              )}
            </div>
          ) : !attemptId || questions.length === 0 || !currentQuestion ? (
            <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-white/70">
              {fromLink ? (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span>{t.readyToStart}</span>
                  <button
                    type="button"
                    onClick={() => startQuiz()}
                    className="rounded-md bg-gradient-to-r from-purple-600 to-orange-500 px-5 py-3 text-sm font-semibold text-white hover:opacity-95"
                  >
                    {t.startQuiz}
                  </button>
                </div>
              ) : (
                t.selectCategory
              )}
            </div>
          ) : (
            <div className="space-y-5">
              {/* Gentle progress note near the end of a quiz */}
              {showSoftPrompt && (
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
                  {questionsLeftInQuiz === 1
                    ? t.lastQuestion
                    : t.questionsLeft(questionsLeftInQuiz ?? 0)}
                </div>
              )}

              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-sm text-white/60">
                  {t.question(currentIndex + 1, questions.length)}
                </div>

                <div className="mt-2 font-semibold text-white">{currentQuestion.prompt}</div>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {(["A", "B", "C", "D"] as Choice[]).map((ch) => (
                    <button
                      key={ch}
                      onClick={() => setChoice(currentQuestion.id, ch)}
                      className={classNames(
                        "rounded-xl border px-4 py-3 text-left transition",
                        "border-white/10 bg-white/5 hover:bg-white/10",
                        currentQuestion.chosen === ch && "border-white/30 bg-white/10"
                      )}
                    >
                      <div className="font-semibold text-white/90">{ch}</div>
                      <div className="text-sm text-white/70">{currentQuestion.choices[ch]}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm text-white/60">
                  {t.answeredCount} {answeredCount}/{questions.length}
                </div>

                <div className="flex gap-2">
                  <button
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((i) => i - 1)}
                    className="rounded-md bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15 disabled:opacity-40"
                  >
                    {t.previous}
                  </button>

                  {currentIndex < questions.length - 1 ? (
                    <button
                      onClick={() => setCurrentIndex((i) => i + 1)}
                      className="rounded-md bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15"
                    >
                      {t.next}
                    </button>
                  ) : (
                    <button
                      onClick={submitQuiz}
                      disabled={!allAnswered || submitting}
                      className="rounded-md bg-gradient-to-r from-purple-600 to-orange-500 px-5 py-3 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60"
                    >
                      {submitting ? t.submitting : t.submit}
                    </button>
                  )}
                </div>
              </div>

              {!allAnswered && currentIndex === questions.length - 1 && (
                <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-3 text-sm text-yellow-100">
                  {t.answerToUnlock}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}


