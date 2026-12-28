// src/app/api/email/unsubscribe/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { markEmailInviteAnswered } from "@/lib/email-invite";
import { withLocale, type Locale } from "@/lib/i18n/config";
import { devotionalEmail } from "@/lib/i18n/dictionaries/devotionalEmail";
import { verifyUnsubscribeToken, verifyLeadUnsubscribeToken } from "@/lib/email-prefs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const uid = searchParams.get("uid") ?? "";
  const leadEmail = searchParams.get("lead") ?? "";
  const token = searchParams.get("token") ?? "";

  const locale: Locale = searchParams.get("lang") === "es" ? "es" : "en";
  const t = devotionalEmail[locale].page;

  const secret = process.env.SESSION_SECRET;
  if (!secret || !token || (!uid && !leadEmail)) {
    return htmlResponse(locale, t.missing, false);
  }

  // Email-only lead (no account): verify token, then remove from the send list.
  if (leadEmail) {
    if (!verifyLeadUnsubscribeToken(leadEmail, token, secret)) {
      return htmlResponse(locale, t.invalid, false);
    }
    await db.lead.deleteMany({ where: { email: leadEmail.trim().toLowerCase() } });
    return htmlResponse(locale, t.leadDone, true, "lead");
  }

  // Registered user.
  if (!verifyUnsubscribeToken(uid, token, secret)) {
    return htmlResponse(locale, t.invalid, false);
  }

  await db.user.update({
    where: { id: uid },
    data: { emailOptIn: false },
  });
  // Don't invite someone back who has just unsubscribed.
  await markEmailInviteAnswered(uid).catch((err) =>
    console.error("[unsubscribe] could not store invite answer:", err)
  );

  return htmlResponse(locale, t.userDone, true, "user");
}

function htmlResponse(locale: Locale, message: string, success: boolean, audience: "user" | "lead" = "lead") {
  const t = devotionalEmail[locale].page;
  // Email-only leads have no account, so point them home, not to the dashboard.
  const followUp = !success
    ? ""
    : audience === "user"
    ? t.userAgain
    : t.leadAgain;
  const button =
    success && audience === "user"
      ? { href: `https://faithcompanionai.com${withLocale("/dashboard", locale)}`, label: t.toDashboard }
      : { href: `https://faithcompanionai.com${locale === "es" ? "/es" : ""}`, label: t.toHome };
  const color = success ? "#10b981" : "#ef4444";
  const icon = success ? "&#10003;" : "&#10007;";
  const html = `<!DOCTYPE html>
<html lang="${locale}">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${t.title} &mdash; Faith Companion AI</title>
<style>
  body{margin:0;padding:0;background:#07070a;font-family:Arial,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;}
  .card{max-width:420px;width:90%;background:#111;border:1px solid rgba(255,255,255,.1);border-radius:24px;padding:40px 32px;text-align:center;}
  .icon{font-size:48px;color:${color};margin-bottom:16px;}
  h1{color:#fff;font-size:22px;margin:0 0 12px;}
  p{color:rgba(255,255,255,.65);font-size:14px;line-height:1.6;margin:0 0 24px;}
  a{display:inline-block;padding:12px 24px;background:linear-gradient(to right,#7c3aed,#f97316);color:#fff;text-decoration:none;border-radius:999px;font-size:14px;font-weight:600;}
</style>
</head>
<body>
  <div class="card">
    <div class="icon">${icon}</div>
    <h1>${success ? t.done : t.invalidHeading}</h1>
    <p>${message}${followUp}</p>
    <a href="${button.href}">${button.label}</a>
  </div>
</body>
</html>`;

  return new NextResponse(html, {
    status: success ? 200 : 400,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
