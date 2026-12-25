// src/lib/i18n/dictionaries/authEmails.ts
// Text for the sign-in and password reset emails (sent from src/lib/email.ts).
import { defineDictionary, type Translation } from "../dictionary";

const en = {
  fallback: "If the button does not work, copy and paste this link into your browser:",
  magic: {
    subject: "Your Faith Companion AI sign-in link",
    heading: "Sign in to Faith Companion AI",
    intro: "Click the button below to securely sign in:",
    button: "Sign in",
    note: "This link will expire soon for your security.",
  },
  reset: {
    subject: "Reset your Faith Companion AI password",
    heading: "Reset your password",
    intro: "Click the button below to set a new password for your Faith Companion AI account:",
    button: "Set new password",
    note: "This link expires in 20 minutes. If you did not request a password reset, you can ignore this email.",
  },
};

const es: Translation<typeof en> = {
  fallback: "Si el botón no funciona, copia y pega este enlace en tu navegador:",
  magic: {
    subject: "Tu enlace para iniciar sesión en Faith Companion AI",
    heading: "Inicia sesión en Faith Companion AI",
    intro: "Haz clic en el botón para iniciar sesión de forma segura:",
    button: "Iniciar sesión",
    note: "Por tu seguridad, este enlace vence en 20 minutos. Si no lo pediste, puedes ignorar este correo.",
  },
  reset: {
    subject: "Restablece tu contraseña de Faith Companion AI",
    heading: "Restablece tu contraseña",
    intro: "Haz clic en el botón para crear una nueva contraseña para tu cuenta de Faith Companion AI:",
    button: "Crear nueva contraseña",
    note: "Este enlace vence en 20 minutos. Si no pediste cambiar tu contraseña, puedes ignorar este correo.",
  },
};

export const authEmails = defineDictionary(en, es);
