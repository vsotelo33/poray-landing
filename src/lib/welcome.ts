import { WELCOME, WELCOME_ON } from "../config/site";
import type { Signup } from "./signup";

interface Turnstile {
  render(container: HTMLElement, options: Record<string, unknown>): string | undefined;
  reset(widget: string): void;
}

const turnstile = () => (window as unknown as { turnstile: Turnstile }).turnstile;
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export function welcomeBody({ kind, email, platform }: Signup, turnstileToken: string) {
  return { kind, email, ...(platform && { platform }), turnstileToken };
}

type Check = "passed" | "waiting-for-person" | "unavailable";

/**
 * Asks the backend for the welcome email. The bot check runs while the person
 * fills the form, so it is over, or on screen, by the time they send it.
 */
export class Welcome {
  #container: HTMLElement;
  #widget?: Promise<string | undefined>;
  #token?: string;
  #asking = false;
  #changed = new EventTarget();

  constructor(container: HTMLElement) {
    this.#container = container;
  }

  /** Loads the bot check. Called when the person starts filling the form, not with the page. */
  prepare() {
    if (WELCOME_ON) this.#widget ??= this.#load().catch(() => undefined);
  }

  /** Resolves as soon as the check passes or needs the person, or gives up after a few seconds. */
  async check(patience = 8000): Promise<Check> {
    if (!WELCOME_ON) return "unavailable";
    this.prepare();
    const giveUp = new Promise<void>((resolve) => setTimeout(resolve, patience));
    const settled = (async () => {
      if (!(await this.#widget)) return;
      while (!this.#token && !this.#asking) {
        await new Promise((resolve) => this.#changed.addEventListener("change", resolve, { once: true }));
      }
    })();
    await Promise.race([settled, giveUp]);
    if (this.#token) return "passed";
    return this.#asking ? "waiting-for-person" : "unavailable";
  }

  /** The sign-up is already saved by now, so a failure here is never shown to the person. */
  async send(signup: Signup) {
    const token = this.#token;
    if (!token) return;
    fetch(WELCOME.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(welcomeBody(signup, token)),
      keepalive: true,
    }).catch(() => {});
    // A token works once: get another in case they register one more address.
    this.#update({ token: undefined, asking: false });
    const widget = await this.#widget;
    if (widget) turnstile().reset(widget);
  }

  #update({ token, asking }: { token?: string; asking: boolean }) {
    this.#token = token;
    this.#asking = asking;
    this.#changed.dispatchEvent(new Event("change"));
  }

  async #load() {
    await new Promise((resolve, reject) => {
      const script = Object.assign(document.createElement("script"), { src: SCRIPT, async: true });
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
    return turnstile().render(this.#container, {
      sitekey: WELCOME.turnstileSiteKey,
      action: "welcome",
      theme: "dark",
      language: "es",
      size: "flexible",
      appearance: "interaction-only",
      callback: (token: string) => this.#update({ token, asking: false }),
      "before-interactive-callback": () => this.#update({ asking: true }),
      "expired-callback": () => this.#update({ asking: false }),
      "error-callback": () => {
        this.#update({ asking: false });
        return true;
      },
    });
  }
}
