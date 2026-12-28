// src/app/api/me/email-prefs/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getUserFromSession } from "@/lib/access";
import { getEmailLocale, setEmailLocale } from "@/lib/email-locale";
import { isLocale } from "@/lib/i18n/config";
import { hasAnsweredEmailInvite, markEmailInviteAnswered } from "@/lib/email-invite";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getUserFromSession();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const row = await db.user.findUnique({
    where: { id: user.id },
    select: { emailOptIn: true, emailTime: true, emailTimezone: true },
  });

  const prefs = row ?? { emailOptIn: false, emailTime: "07:00", emailTimezone: "UTC" };

  // Ask once, and never if we can't tell whether they were asked before.
  const askInvite =
    !prefs.emailOptIn && !(await hasAnsweredEmailInvite(user.id).catch(() => true));

  const emailLocale = await getEmailLocale(user.id).catch(() => "en" as const);

  return NextResponse.json({ ...prefs, emailLocale, askInvite });
}

export async function PATCH(req: Request) {
  const user = await getUserFromSession();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const { emailOptIn, emailTime, emailTimezone, emailLocale, inviteDeclined } = body as {
    emailOptIn?: boolean;
    emailTime?: string;
    emailTimezone?: string;
    emailLocale?: string;
    inviteDeclined?: boolean;
  };

  // "No thanks" to the one-time question: remember it, change nothing else.
  if (inviteDeclined === true) {
    await markEmailInviteAnswered(user.id);
    return NextResponse.json({ ok: true });
  }

  const data: Record<string, unknown> = {};
  if (typeof emailOptIn === "boolean") data.emailOptIn = emailOptIn;
  if (typeof emailTime === "string" && /^\d{2}:\d{2}$/.test(emailTime)) data.emailTime = emailTime;
  if (typeof emailTimezone === "string" && emailTimezone.length > 0 && emailTimezone.length < 80) {
    data.emailTimezone = emailTimezone;
  }

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
  }

  // Before the opt-in, so nobody is subscribed in the wrong language.
  if (isLocale(emailLocale)) await setEmailLocale(user.id, emailLocale);

  const updated = await db.user.update({
    where: { id: user.id },
    data,
    select: { emailOptIn: true, emailTime: true, emailTimezone: true },
  });

  // Using the switch also answers the question.
  if (typeof emailOptIn === "boolean") {
    await markEmailInviteAnswered(user.id).catch((err) =>
      console.error("[email-prefs] could not store invite answer:", err)
    );
  }

  return NextResponse.json({ ...updated, emailLocale: await getEmailLocale(user.id) });
}
