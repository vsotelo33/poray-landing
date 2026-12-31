import { WELCOME, WELCOME_ON } from "../config/site";
import type { Signup } from "./signup";

interface Turnstile {
  render(container: HTMLElement, options: Record<string, unknown>): string | undefined;
  execute(widget: string): void;
  reset(widget: string): void;
}

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export function welcomeBody({ kind, email, platform }: Signup, turnstileToken: string) {
  return { kind, email, ...(platform && { platform }), turnstileToken };
}

/**
 * Asks the backend for the welcome email. The sign-up is already saved by then,
 * so a failure here is never shown to the person.
 */
export class Welcome {
  #container: HTMLElement;
  #widget?: Promise<string | undefined>;
  #pending?: Signup;

  constructor(container: HTMLElement) {
    this.#container = container;
  }

  /** Loads the bot check. Called when the person starts filling the form, not with the page. */
  prepare() {
    if (WELCOME_ON) this.#widget ??= this.#load().catch(() => undefined);
  }

  async send(signup: Signup) {
    this.prepare();
    const widget = await this.#widget;
    if (!widget) return;
    this.#pending = signup;
    const { turnstile } = window as unknown as { turnstile: Turnstile };
    turnstile.reset(widget);
    turnstile.execute(widget);
  }

  async #load() {
    await new Promise((resolve, reject) => {
      const script = Object.assign(document.createElement("script"), { src: SCRIPT, async: true });
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
    const { turnstile } = window as unknown as { turnstile: Turnstile };
    return turnstile.render(this.#container, {
      sitekey: WELCOME.turnstileSiteKey,
      action: "welcome",
      theme: "dark",
      language: "es",
      execution: "execute",
      appearance: "interaction-only",
      callback: (token: string) => this.#post(token),
      "error-callback": () => true,
    });
  }

  #post(token: string) {
    const signup = this.#pending;
    this.#pending = undefined;
    if (!signup) return;
    fetch(WELCOME.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(welcomeBody(signup, token)),
      keepalive: true,
    }).catch(() => {});
  }
}
