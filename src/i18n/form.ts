import type { Locale } from "./locale";

/** Texts the sign-up form needs in the browser, apart from the rest of the page to keep it light. */
const es = {
  /** Each sign-up stores the exact text, which also tells the language the person used. */
  consent: {
    beta: "Tengo 18 años o más y acepto que Poray use mis datos para invitarme a la beta y organizarla, según la Política de privacidad.",
    news: "Quiero recibir por correo novedades y promociones de Poray. Puedo darme de baja cuando quiera.",
  },
  errors: {
    email: "Escribe un correo válido, como nombre@ejemplo.com.",
    platform: "Elige Android o iPhone para saber qué versión enviarte.",
    betaConsent: "Para entrar a la beta, confirma tu edad y acepta el uso de tus datos.",
    newsConsent: "Para recibir novedades, marca esta casilla.",
    botCheck: "Falta un pasito: marca la casilla de arriba y vuelve a tocar el botón.",
    save: "No pudimos guardar tu registro. Revisa tu conexión e inténtalo otra vez.",
  },
  button: { beta: "Quiero probarla", news: "Quiero recibir novedades", sending: "Enviando…" },
  done: {
    beta: (email: string) => `Apenas abramos las pruebas te escribimos a ${email}. ¿Está mal escrito? Regístrate otra vez y listo.`,
    news: (email: string) => `Te escribimos a ${email} cuando haya algo bueno que contar. ¿Está mal escrito? Regístrate otra vez y listo.`,
  },
};

const en: typeof es = {
  consent: {
    beta: "I am 18 or older and I agree that Poray may use my data to invite me to the beta and run it, as explained in the Privacy Policy.",
    news: "I want to get news and promotions from Poray by email. I can unsubscribe at any time.",
  },
  errors: {
    email: "Please enter a valid email, like name@example.com.",
    platform: "Choose Android or iPhone so we know which version to send you.",
    betaConsent: "To join the beta, confirm your age and agree to the use of your data.",
    newsConsent: "To get our news, tick this box.",
    botCheck: "One last step: tick the box above and press the button again.",
    save: "We couldn't save your sign-up. Check your connection and try again.",
  },
  button: { beta: "I want to try it", news: "Send me the news", sending: "Sending…" },
  done: {
    beta: (email: string) => `We'll write to ${email} as soon as testing opens. Is there a typo? Just sign up again.`,
    news: (email: string) => `We'll write to ${email} when there's something good to share. Is there a typo? Just sign up again.`,
  },
};

export const FORM_COPY: Record<Locale, typeof es> = { es, en };
