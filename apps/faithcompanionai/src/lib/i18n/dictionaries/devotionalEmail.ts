// src/lib/i18n/dictionaries/devotionalEmail.ts
// Text for the daily devotional email (src/lib/email.ts) and its unsubscribe
// page. Values go into HTML as they are, so escape anything that needs it.
import { defineDictionary, type Translation } from "../dictionary";

const en = {
  subject: (date: Date) =>
    `${date.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" })} devotional — Faith Companion AI`,
  label: "Today&rsquo;s Devotional",
  prayerButton: "Get a prayer for your day",
  forwardBefore: "Know someone who&rsquo;d be encouraged by this? Forward this email, or invite them to",
  forwardAfter: "for their own free daily devotional.",
  reason: "You&rsquo;re receiving this because you opted in to daily devotional emails.",
  unsubscribe: "Unsubscribe",
  manage: "Manage preferences",
  textPrayer: "Get a prayer for your day",
  textForward: (url: string) =>
    `Know someone who'd be encouraged by this? Forward this email, or invite them to ${url} for their own free daily devotional.`,
  page: {
    title: "Unsubscribe",
    done: "Unsubscribed",
    invalidHeading: "Invalid link",
    missing: "Invalid unsubscribe link.",
    invalid: "This unsubscribe link is invalid or has expired.",
    leadDone: "You have been unsubscribed from the daily devotional email.",
    userDone: "You have been unsubscribed from daily devotional emails.",
    leadAgain: " Changed your mind? You can sign up again anytime on our homepage.",
    userAgain: " You can re-enable emails anytime from your dashboard.",
    toDashboard: "Back to dashboard",
    toHome: "Back to Faith Companion",
  },
};

const es: Translation<typeof en> = {
  subject: (date: Date) =>
    `Devocional del ${date.toLocaleDateString("es", { weekday: "long", timeZone: "UTC" })} — Faith Companion AI`,
  label: "Devocional de hoy",
  prayerButton: "Recibe una oración para tu día",
  forwardBefore: "¿Conoces a alguien a quien le haría bien leer esto? Reenvíale este correo o invítale a",
  forwardAfter: "para recibir gratis su propio devocional diario.",
  reason: "Recibes este correo porque te suscribiste al devocional diario.",
  unsubscribe: "Cancelar suscripción",
  manage: "Cambiar preferencias",
  textPrayer: "Recibe una oración para tu día",
  textForward: (url: string) =>
    `¿Conoces a alguien a quien le haría bien leer esto? Reenvíale este correo o invítale a ${url} para recibir gratis su propio devocional diario.`,
  page: {
    title: "Cancelar suscripción",
    done: "Suscripción cancelada",
    invalidHeading: "Enlace no válido",
    missing: "El enlace para cancelar no es válido.",
    invalid: "Este enlace para cancelar no es válido o ya venció.",
    leadDone: "Ya no recibirás el devocional diario por correo.",
    userDone: "Ya no recibirás el devocional diario por correo.",
    leadAgain: " ¿Cambiaste de opinión? Puedes suscribirte de nuevo cuando quieras en nuestra página de inicio.",
    userAgain: " Puedes activarlo de nuevo cuando quieras desde tu panel.",
    toDashboard: "Volver a mi panel",
    toHome: "Volver a Faith Companion",
  },
};

export const devotionalEmail = defineDictionary(en, es);
