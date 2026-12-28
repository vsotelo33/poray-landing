export const CONSENT = {
  beta: "Tengo 18 años o más y acepto que Poray use mis datos para invitarme a la beta y organizarla, según la Política de privacidad.",
  news: "Quiero recibir por correo novedades y promociones de Poray. Puedo darme de baja cuando quiera.",
} as const;

export const PLATFORMS = { android: "Android", ios: "iPhone" } as const;

export const MODES = {
  foot: "A pie",
  motorcycle: "En moto",
  car: "En auto",
  offroad: "En 4x4",
  bicycle: "En bicicleta",
} as const;

export type SignupKind = "beta" | "news";

/** One document of the `signups` collection, except for the server-set `createdAt`. */
export interface Signup {
  kind: SignupKind;
  email: string;
  platform?: keyof typeof PLATFORMS;
  mode?: keyof typeof MODES;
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

export function parseSignup(form: FormData): ParsedSignup {
  const text = (name: string) => String(form.get(name) ?? "").trim();
  const kind: SignupKind = form.get("kind") === "news" ? "news" : "beta";
  const email = text("email").toLowerCase();
  const platform = text("platform");
  const errors: FieldErrors = {};

  if (email.length > 254 || !EMAIL.test(email)) {
    errors.email = "Escribe un correo válido, como nombre@ejemplo.com.";
  }

  if (kind === "news") {
    if (!form.has("newsOnlyConsent")) errors.consent = "Para recibir novedades, marca esta casilla.";
    if (Object.keys(errors).length > 0) return { ok: false, errors };
    return { ok: true, signup: { kind, email, newsConsent: CONSENT.news } };
  }

  if (!isKeyOf(PLATFORMS, platform)) {
    errors.platform = "Elige Android o iPhone para saber qué versión enviarte.";
  }
  if (!form.has("betaConsent")) {
    errors.consent = "Para entrar a la beta, confirma tu edad y acepta el uso de tus datos.";
  }
  if (Object.keys(errors).length > 0 || !isKeyOf(PLATFORMS, platform)) return { ok: false, errors };

  const signup: Signup = {
    kind,
    email,
    platform,
    hasRoutes: form.has("hasRoutes"),
    betaConsent: CONSENT.beta,
  };
  const mode = text("mode");
  const region = text("region").slice(0, 60);
  if (isKeyOf(MODES, mode)) signup.mode = mode;
  if (region) signup.region = region;
  if (form.has("newsConsent")) signup.newsConsent = CONSENT.news;
  return { ok: true, signup };
}
