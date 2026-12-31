export type Locale = "es" | "en";

/** Address of each page in each language. */
export const ROUTES = {
  home: { es: "/", en: "/en/" },
  privacy: { es: "/privacidad/", en: "/en/privacy/" },
} as const;

export type Page = keyof typeof ROUTES;
