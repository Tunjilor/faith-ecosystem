// src/lib/email-invite.ts
//
// Remembers that a member has answered the one-time "want the daily devotional?"
// question on the dashboard, so it is never asked twice, on any device.
// Stored as a marker row in AiCache (like the daily send guard), so no
// migration is needed. The answer itself lives in User.emailOptIn.
import { db } from "@/lib/db";

const keyFor = (userId: string) => `email-invite-answered:${userId}`;

export async function hasAnsweredEmailInvite(userId: string): Promise<boolean> {
  const row = await db.aiCache.findUnique({
    where: { cacheKey: keyFor(userId) },
    select: { id: true },
  });
  return row !== null;
}

export async function markEmailInviteAnswered(userId: string): Promise<void> {
  await db.aiCache.upsert({
    where: { cacheKey: keyFor(userId) },
    update: {},
    create: {
      cacheKey: keyFor(userId),
      kind: "email-invite-answered",
      translation: "",
      inputJson: "{}",
      outputText: "",
    },
  });
}
