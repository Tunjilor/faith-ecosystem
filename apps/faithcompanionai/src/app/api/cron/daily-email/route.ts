// src/app/api/cron/daily-email/route.ts
//
// Runs once daily via Vercel Cron (vercel.json: "0 9 * * *").
//
// Each daily run sends ONE general devotional (verse + short reflection +
// closing encouragement), generated once per day via the shared devotional
// generator (the same openai-ts path as /tools/devotional) using public-domain
// WEB/KJV scripture. The same body is mailed to every recipient that day —
// all opted-in users and email-only leads. Only the per-recipient unsubscribe
// link differs.
//
// People who signed up in Spanish get a separate Spanish devotional (RV1909
// verse from a fixed list, reflection by the model: lib/devotional-es.ts).
//
// Generation is cached per day (one model call/day, reused on same-day re-runs);
// sends are guarded per day so a re-run never double-mails. If generation fails
// or is empty, the run skips sending and logs it.
//
// Safety valve: set TEST_EMAIL_OVERRIDE to divert ALL daily devotional mail to
// that single address (one review email/day, or any time with ?force=1) so
// output can be reviewed before real subscribers receive it.

import { NextResponse } from "next/server";
import { db, withDbRetry } from "@/lib/db";
import { sendDevotionalEmail } from "@/lib/email";
import { generateDailyDevotional } from "@/lib/devotional";
import { generateDailyDevotionalEs } from "@/lib/devotional-es";
import { extractReference } from "@/lib/devotional-format";
import { makeUnsubscribeToken, makeLeadUnsubscribeToken } from "@/lib/email-prefs";
import { getSpanishEmailUserIds, leadLocale } from "@/lib/email-locale";
import type { Locale } from "@/lib/i18n/config";
import { devotionalEmail } from "@/lib/i18n/dictionaries/devotionalEmail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Without this, Next saves the replies to our OpenAI and Resend calls and reuses
// them for an identical request, so a repeat could count as sent without sending.
export const fetchCache = "force-no-store";

type DailyEmailUser = {
  id: string;
  email: string;
};

type Recipient = {
  email: string;
  unsubscribeUrl: string;
  kind: "user" | "lead" | "test";
  locale: Locale;
};

function unsubscribeLink(
  baseUrl: string,
  who: { uid: string } | { lead: string },
  token: string,
  locale: Locale
): string {
  const id = "uid" in who ? `uid=${who.uid}` : `lead=${encodeURIComponent(who.lead)}`;
  return `${baseUrl}/api/email/unsubscribe?${id}&token=${token}${locale === "es" ? "&lang=es" : ""}`;
}

/** Today's shared devotional for one language, written at most once a day. */
async function getOrCreateDevotional(locale: Locale, dayKey: string, now: Date): Promise<string> {
  // The English key and kind are also read by lib/daily-devotionals.ts.
  const kind = locale === "es" ? "daily-devotional-es" : "daily-devotional";
  const cacheKey = `${kind}:${dayKey}`;

  const cached = await db.aiCache.findUnique({
    where: { cacheKey },
    select: { outputText: true },
  });
  if (cached) return cached.outputText;

  let body: string;
  if (locale === "es") {
    body = await generateDailyDevotionalEs(dayKey);
  } else {
    // Verses used in the last 30 days, so the model doesn't repeat them.
    const recent = (await withDbRetry(() =>
      db.aiCache.findMany({
        where: {
          kind,
          createdAt: { gte: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000) },
        },
        select: { reference: true, outputText: true },
        orderBy: { createdAt: "desc" },
      })
    )) as Array<{ reference: string | null; outputText: string }>;
    const recentRefs = recent
      .map((r) => r.reference || extractReference(r.outputText))
      .filter((r): r is string => Boolean(r));
    body = await generateDailyDevotional(recentRefs);
  }
  if (!body) return "";

  // Store the day's devotional so it's visible and reused (no regeneration).
  await db.aiCache.create({
    data: {
      cacheKey,
      kind,
      translation: "",
      reference: extractReference(body) || null,
      inputJson: JSON.stringify({ dayKey }),
      outputText: body,
    },
  });
  return body;
}

/** Sends today's devotional to everyone who gets it in one language. */
async function sendCohort(
  locale: Locale,
  recipients: Recipient[],
  run: { now: Date; dayKey: string; testMode: boolean; force: boolean }
): Promise<Record<string, unknown>> {
  const { now, dayKey, testMode, force } = run;
  const tag = locale === "es" ? "[daily-email:es]" : "[daily-email]";

  // ── Idempotency: skip if today's send already went out ──────────────────
  // ?force bypasses the guard in test mode so reviews can be re-triggered.
  const sentGuardKey =
    testMode && force
      ? null
      : `daily-devotional-sent:${dayKey}${testMode ? ":test" : ""}${locale === "es" ? ":es" : ""}`;
  if (sentGuardKey) {
    const alreadySent = await db.aiCache.findUnique({
      where: { cacheKey: sentGuardKey },
      select: { id: true },
    });
    if (alreadySent) return { ok: true, sent: 0, reason: "already sent today", dayKey };
  }

  // ── Generate (or reuse) today's ONE general devotional ──────────────────
  let body: string;
  try {
    body = await getOrCreateDevotional(locale, dayKey, now);
  } catch (err) {
    console.error(`${tag} devotional generation failed for ${dayKey} — skipping send:`, err);
    return { ok: false, error: "generation_failed", sent: 0, dayKey };
  }
  if (!body) {
    console.error(`${tag} devotional generation returned empty for ${dayKey} — skipping send.`);
    return { ok: false, error: "generation_empty", sent: 0, dayKey };
  }

  if (recipients.length === 0) {
    return {
      ok: true,
      sent: 0,
      reason: "no recipients (devotional generated for the site)",
      dayKey,
    };
  }

  // ── Send the shared body; per-recipient unsubscribe link ────────────────
  const subject = devotionalEmail[locale].subject(now);
  let sent = 0;
  let failed = 0;

  for (const r of recipients) {
    try {
      await sendDevotionalEmail({
        to: r.email,
        subject,
        contentType: "devotional",
        contentText: body,
        unsubscribeUrl: r.unsubscribeUrl,
        audience: r.kind === "user" ? "user" : "lead",
        locale,
      });
      sent++;
    } catch (err) {
      console.error(`${tag} send failed for ${r.email}:`, err);
      failed++;
    }
  }

  // Mark this cohort sent (only when something succeeded, so a total failure can retry).
  if (sentGuardKey && sent > 0) {
    await db.aiCache
      .create({
        data: {
          cacheKey: sentGuardKey,
          kind: "daily-devotional-sent",
          translation: "",
          inputJson: JSON.stringify({ dayKey, testMode, recipients: recipients.length }),
          outputText: `sent=${sent} failed=${failed}`,
        },
      })
      .catch(() => {});
  }

  return {
    ok: true,
    sent,
    failed,
    testMode,
    forced: force && testMode,
    recipientCount: recipients.length,
    dayKey,
  };
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const expected = process.env.CRON_SECRET;

    if (!expected) {
      return NextResponse.json({ ok: false, error: "CRON_SECRET not set" }, { status: 500 });
    }

    // Accept secret via Authorization header (Vercel cron) or ?secret= (manual testing)
    const authHeader = req.headers.get("authorization") ?? "";
    const querySecret = url.searchParams.get("secret") ?? "";
    const authorized =
      authHeader === `Bearer ${expected}` || querySecret === expected;

    if (!authorized) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const sessionSecret = process.env.SESSION_SECRET;
    if (!sessionSecret) {
      return NextResponse.json({ ok: false, error: "SESSION_SECRET not set" }, { status: 500 });
    }

    const now = new Date();
    const dayKey = now.toISOString().slice(0, 10); // "2025-04-20"
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://faithcompanionai.com";

    // ── Safety valve ────────────────────────────────────────────────────────
    const overrideTo = process.env.TEST_EMAIL_OVERRIDE?.trim();
    const testMode = !!overrideTo;
    const force = url.searchParams.get("force") === "1";

    // ── Build the recipient list ─────────────────────────────────────────────
    let recipients: Recipient[] = [];

    if (testMode) {
      // Only ever mail the override address, once in each language.
      const token = makeLeadUnsubscribeToken(overrideTo!, sessionSecret);
      recipients = (["en", "es"] as const).map((locale) => ({
        email: overrideTo!,
        kind: "test" as const,
        locale,
        unsubscribeUrl: unsubscribeLink(baseUrl, { lead: overrideTo! }, token, locale),
      }));
    } else {
      // All opted-in users.
      // withDbRetry: Neon scales to zero, so the first query of the day can
      // hit a cold compute (this failed on 2026-10-25).
      const users = (await withDbRetry(() =>
        db.user.findMany({
          where: { emailOptIn: true },
          select: { id: true, email: true },
        })
      )) as DailyEmailUser[];
      const spanishUserIds = await withDbRetry(() => getSpanishEmailUserIds());

      for (const u of users) {
        const token = makeUnsubscribeToken(u.id, sessionSecret);
        const locale = spanishUserIds.has(u.id) ? "es" : "en";
        recipients.push({
          email: u.email,
          kind: "user",
          locale,
          unsubscribeUrl: unsubscribeLink(baseUrl, { uid: u.id }, token, locale),
        });
      }

      // Leads, deduped against opted-in user emails.
      const optedInEmails = new Set(users.map((u) => u.email.toLowerCase()));
      const leads = (await withDbRetry(() =>
        db.lead.findMany({
          select: { email: true, source: true },
        })
      )) as Array<{ email: string; source: string | null }>;
      for (const l of leads) {
        if (optedInEmails.has(l.email.toLowerCase())) continue;
        const token = makeLeadUnsubscribeToken(l.email, sessionSecret);
        const locale = leadLocale(l.source);
        recipients.push({
          email: l.email,
          kind: "lead",
          locale,
          unsubscribeUrl: unsubscribeLink(baseUrl, { lead: l.email }, token, locale),
        });
      }
    }

    const run = { now, dayKey, testMode, force };

    // English always runs, even with nobody subscribed: its devotional also
    // powers /daily/[date] and the feed that posts to social media.
    const en = await sendCohort("en", recipients.filter((r) => r.locale === "en"), run);

    // Spanish runs only when someone gets it, and can't affect the English result.
    const spanish = recipients.filter((r) => r.locale === "es");
    let es: Record<string, unknown> = { ok: true, sent: 0, reason: "no recipients" };
    if (spanish.length > 0) {
      try {
        es = await sendCohort("es", spanish, run);
      } catch (err) {
        console.error("[daily-email] Spanish send error:", err);
        es = { ok: false, error: "send_error", sent: 0 };
      }
    }

    return NextResponse.json({ ...en, es });
  } catch (err: any) {
    console.error("[daily-email] cron error:", err);
    return NextResponse.json(
      { ok: false, error: err?.message ?? "Server error" },
      { status: 500 }
    );
  }
}
