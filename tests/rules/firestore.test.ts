import { describe, expect, it } from "vitest";
import { buildCommit, saveSignup } from "../../src/lib/firestore";
import { FORM_COPY } from "../../src/i18n/form";
import type { Signup } from "../../src/lib/signup";

// Runs against the local emulator: npm run test:rules
const origin = `http://${process.env.FIRESTORE_EMULATOR_HOST}`;
const target = { projectId: "demo-poray", apiKey: "demo", origin };
const documents = `${origin}/v1/projects/demo-poray/databases/(default)/documents`;

const beta: Signup = {
  kind: "beta",
  email: "ana@example.com",
  platform: "android",
  hasRoutes: false,
  betaConsent: FORM_COPY.es.consent.beta,
};
const news: Signup = { kind: "news", email: "ana@example.com", newsConsent: FORM_COPY.en.consent.news };

const post = (url: string, body: unknown) =>
  fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

describe("sign-ups the website sends", () => {
  it.each<[string, Signup]>([
    ["minimal beta", beta],
    ["complete beta", { ...beta, mode: "offroad", region: "Cusco", hasRoutes: true, newsConsent: FORM_COPY.en.consent.news }],
    ["news", news],
  ])("accepts a %s sign-up", async (_, signup) => {
    await expect(saveSignup(target, signup)).resolves.toBeUndefined();
  });
});

describe("sign-ups that must be rejected", () => {
  it.each<[string, object]>([
    ["no consent", { ...beta, betaConsent: undefined }],
    ["empty consent", { ...beta, betaConsent: "" }],
    ["no platform", { ...beta, platform: undefined }],
    ["unknown platform", { ...beta, platform: "windows" }],
    ["invalid email", { ...beta, email: "ana" }],
    ["very long email", { ...beta, email: `${"a".repeat(260)}@b.pe` }],
    ["very long region", { ...beta, region: "x".repeat(61) }],
    ["unknown field", { ...beta, admin: true }],
    ["unknown kind", { ...beta, kind: "vip" }],
    ["news with extra data", { ...news, region: "Cusco" }],
    ["news without consent", { ...news, newsConsent: undefined }],
  ])("rejects %s", async (_, signup) => {
    await expect(saveSignup(target, signup as Signup)).rejects.toThrow("403");
  });

  it("rejects a date chosen by the visitor", async () => {
    const commit = buildCommit("demo-poray", crypto.randomUUID(), news);
    const [write] = commit.writes;
    const { updateTransforms: _, ...rest } = write;
    const fields = { ...write.update.fields, createdAt: { timestampValue: "2020-01-01T00:00:00Z" } };
    const response = await post(`${documents}:commit`, { writes: [{ ...rest, update: { ...write.update, fields } }] });
    expect(response.status).toBe(403);
  });
});

describe("stored sign-ups", () => {
  it("cannot be read, listed, changed or deleted from outside", async () => {
    const id = crypto.randomUUID();
    expect((await post(`${documents}:commit`, buildCommit("demo-poray", id, news))).status).toBe(200);

    expect((await fetch(`${documents}/signups/${id}`)).status).toBe(403);
    expect((await fetch(`${documents}/signups`)).status).toBe(403);
    expect((await fetch(`${documents}/signups/${id}`, { method: "DELETE" })).status).toBe(403);

    const { currentDocument: _, ...overwrite } = buildCommit("demo-poray", id, news).writes[0];
    expect((await post(`${documents}:commit`, { writes: [overwrite] })).status).toBe(403);
  });

  it("does not allow writing to other collections", async () => {
    expect((await post(`${documents}/other`, { fields: {} })).status).toBe(403);
  });
});
