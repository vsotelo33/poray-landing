import type { Locale } from "./locale";
import en from "./en";
import es from "./es";

const COPY = { es, en };

/** Page texts for `Astro.currentLocale`. Server only: the form's own texts are in form.ts. */
export function copyFor(locale: string | undefined) {
  const language: Locale = locale === "en" ? "en" : "es";
  return { locale: language, copy: COPY[language] };
}
