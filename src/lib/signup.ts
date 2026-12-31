import { FORM_COPY } from "../i18n/form";
import type { Locale } from "../i18n/locale";

export const PLATFORMS = { android: "Android", ios: "iPhone" } as const;

export const MODES = ["foot", "motorcycle", "car", "offroad", "bicycle"] as const;

export type SignupKind = "beta" | "news";

/** One document of the `signups` collection, except for the server-set `createdAt`. */
export interface Signup {
  kind: SignupKind;
  email: string;
  platform?: keyof typeof PLATFORMS;
  mode?: (typeof MODES)[number];
  region?: string;
  hasRoutes?: boolean;
  /** Exact text the person accepted, kept as proof of consent. */
  betaConsent?: string;
  newsConsent?: string;
}

export type FieldErrors = Partial<Record<"email" | "platform" | "consent", string>>;

export type ParsedSignup =
  | { ok: true; signup: Signup }
  | { ok: false; errors: FieldErrors };

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function isKeyOf<T extends object>(options: T, value: string): value is Extract<keyof T, string> {
  return Object.hasOwn(options, value);
}

export function parseSignup(form: FormData, locale: Locale): ParsedSignup {
  const { consent, errors: messages } = FORM_COPY[locale];
  const text = (name: string) => String(form.get(name) ?? "").trim();
  const kind: SignupKind = form.get("kind") === "news" ? "news" : "beta";
  const email = text("email").toLowerCase();
  const platform = text("platform");
  const errors: FieldErrors = {};

  if (email.length > 254 || !EMAIL.test(email)) {
    errors.email = messages.email;
  }

  if (kind === "news") {
    if (!form.has("newsOnlyConsent")) errors.consent = messages.newsConsent;
    if (Object.keys(errors).length > 0) return { ok: false, errors };
    return { ok: true, signup: { kind, email, newsConsent: consent.news } };
  }

  if (!isKeyOf(PLATFORMS, platform)) {
    errors.platform = messages.platform;
  }
  if (!form.has("betaConsent")) {
    errors.consent = messages.betaConsent;
  }
  if (Object.keys(errors).length > 0 || !isKeyOf(PLATFORMS, platform)) return { ok: false, errors };

  const signup: Signup = {
    kind,
    email,
    platform,
    hasRoutes: form.has("hasRoutes"),
    betaConsent: consent.beta,
  };
  const mode = MODES.find((option) => option === text("mode"));
  const region = text("region").slice(0, 60);
  if (mode) signup.mode = mode;
  if (region) signup.region = region;
  if (form.has("newsConsent")) signup.newsConsent = consent.news;
  return { ok: true, signup };
}
