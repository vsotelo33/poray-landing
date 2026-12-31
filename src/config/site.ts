/** Everything that has to be filled in or may change lives in this file. */

export const SITE = {
  name: "Poray",
  domain: "poray.app",
  title: "Poray: crea, comparte y sigue rutas sin conexión",
  description:
    "Poray es la app peruana para crear rutas, compartirlas con un enlace y seguirlas sin señal, a pie, en moto, auto o 4x4. Regístrate y pruébala antes que nadie.",
};

/** Public contact details. Empty values are hidden from the page. */
export const CONTACT = {
  email: "privacidad@poray.app",
  social: [] as { label: string; url: string }[],
};

/**
 * Data controller details required by Peruvian law (Ley 29733).
 * The sign-up form stays closed until every value here is set.
 */
export const LEGAL = {
  controllerName: "LINK FAST S.A.",
  controllerAddress: "Calle Rey de Bahamonde 116, Urb. Vista Alegre, Santiago de Surco, Lima",
  /** Country of the mail server the controller writes from. */
  emailServerCountry: "Perú",
  /** Country of the Firestore location, e.g. "Chile" for southamerica-west1. */
  databaseCountry: "Estados Unidos",
  /** Last change to the privacy policy, as YYYY-MM-DD. */
  policyUpdated: "2026-12-28",
};

/**
 * Firebase web app settings. These identify the project and are public by
 * design: access is controlled by firestore.rules, not by keeping them secret.
 */
export const FIREBASE = {
  projectId: "poray-application",
  apiKey: "AIzaSyD5WzjJMz_Glks7Z0daiBmUb2PSasuzzO4",
};

/**
 * Welcome email, sent by the Poray backend after a sign-up is saved. The
 * Cloudflare Turnstile site key is public; its secret lives only in the backend.
 */
export const WELCOME = {
  endpoint: "https://api-dev.poray.app/v1/signups/welcome",
  turnstileSiteKey: "0x4AAAAAAHKo5oPtWXXzU-nd",
};

/** Turn on once the endpoint answers, and update LEGAL.policyUpdated with it. */
export const WELCOME_ON: boolean = false;

/**
 * Turn on once "Interesados en Poray" is filed with the national data protection
 * registry and the controller approves opening the form.
 */
const DATA_BANK_REGISTERED: boolean = true;

/** The form only opens when the law and the database are both covered. */
export const SIGNUPS_OPEN = DATA_BANK_REGISTERED && [
  CONTACT.email,
  ...Object.values(LEGAL),
  ...Object.values(FIREBASE),
].every((value) => value.trim() !== "");
