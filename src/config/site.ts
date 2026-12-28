/** Everything that has to be filled in or may change lives in this file. */

export const SITE = {
  name: "Poray",
  domain: "poray.app",
  title: "Poray: crea, comparte y sigue rutas sin conexión",
  description:
    "Poray es la app peruana para crear rutas, compartirlas con un enlace y seguirlas sin señal, a pie, en moto, auto o 4x4. Únete a la beta en Cusco.",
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
  /** Who sends the emails, e.g. "Google (Gmail)", and the country of its servers. */
  emailProvider: "",
  emailProviderCountry: "",
  /** Country of the Firestore location, e.g. "Chile" for southamerica-west1. */
  databaseCountry: "",
  /** Last change to the privacy policy, as YYYY-MM-DD. */
  policyUpdated: "",
};

/**
 * Firebase web app settings. These identify the project and are public by
 * design: access is controlled by firestore.rules, not by keeping them secret.
 */
export const FIREBASE = {
  projectId: "poray-application",
  apiKey: "AIzaSyD5WzjJMz_Glks7Z0daiBmUb2PSasuzzO4",
};

/** The form only opens when the law and the database are both covered. */
export const SIGNUPS_OPEN = [
  CONTACT.email,
  ...Object.values(LEGAL),
  ...Object.values(FIREBASE),
].every((value) => value.trim() !== "");
