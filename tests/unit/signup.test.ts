import { describe, expect, it } from "vitest";
import { buildCommit } from "../../src/lib/firestore";
import { FORM_COPY } from "../../src/i18n/form";
import { parseSignup } from "../../src/lib/signup";

const CONSENT = FORM_COPY.es.consent;

function form(values: Record<string, string>): FormData {
  const data = new FormData();
  for (const [name, value] of Object.entries(values)) data.set(name, value);
  return data;
}

const beta = { kind: "beta", email: "ana@example.com", platform: "android", betaConsent: "on" };

describe("parseSignup", () => {
  it("accepts a minimal beta sign-up and keeps the accepted text", () => {
    expect(parseSignup(form(beta), "es")).toEqual({
      ok: true,
      signup: {
        kind: "beta",
        email: "ana@example.com",
        platform: "android",
        hasRoutes: false,
        betaConsent: CONSENT.beta,
      },
    });
  });

  it("keeps the optional answers and normalises the email", () => {
    const result = parseSignup(
      form({ ...beta, email: "  Ana@Example.COM ", mode: "foot", region: " Cusco ", hasRoutes: "on", newsConsent: "on" }),
      "es",
    );
    expect(result).toMatchObject({
      ok: true,
      signup: { email: "ana@example.com", mode: "foot", region: "Cusco", hasRoutes: true, newsConsent: CONSENT.news },
    });
  });

  it("reports every missing beta field", () => {
    const result = parseSignup(form({ kind: "beta", email: "ana" }), "es");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors)).toEqual(["email", "platform", "consent"]);
  });

  it("does not accept the beta checkbox as consent for news", () => {
    expect(parseSignup(form({ ...beta, kind: "news" }), "es").ok).toBe(false);
  });

  it("stores only the email and the consent for a news sign-up", () => {
    expect(parseSignup(form({ ...beta, kind: "news", region: "Puno", newsOnlyConsent: "on" }), "es")).toEqual({
      ok: true,
      signup: { kind: "news", email: "ana@example.com", newsConsent: CONSENT.news },
    });
  });

  it("keeps the English text for people who read the page in English", () => {
    expect(parseSignup(form(beta), "en")).toMatchObject({ ok: true, signup: { betaConsent: FORM_COPY.en.consent.beta } });
  });

  it("ignores a mode that is not on the list", () => {
    const result = parseSignup(form({ ...beta, mode: "toString" }), "es");
    expect(result.ok && "mode" in result.signup).toBe(false);
  });
});

describe("buildCommit", () => {
  it("lets the server set the date and refuses to overwrite", () => {
    const [write] = buildCommit("demo", "abc", { kind: "news", email: "a@b.pe", newsConsent: "ok" }).writes;
    expect(write.currentDocument).toEqual({ exists: false });
    expect(write.updateTransforms).toEqual([{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }]);
    expect(write.update.fields).not.toHaveProperty("createdAt");
  });
});
