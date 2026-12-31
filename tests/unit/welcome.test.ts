import { expect, it } from "vitest";
import { welcomeBody } from "../../src/lib/welcome";

it("sends the platform for the beta only and the language when it is not Spanish, and nothing else from the form", () => {
  const beta = { kind: "beta", email: "ana@example.com", platform: "ios", region: "Piura", hasRoutes: true } as const;
  expect(welcomeBody(beta, "es", "t")).toEqual({ kind: "beta", email: "ana@example.com", platform: "ios", turnstileToken: "t" });
  expect(welcomeBody({ kind: "news", email: "ana@example.com" }, "en", "t")).toEqual({
    kind: "news",
    email: "ana@example.com",
    language: "en",
    turnstileToken: "t",
  });
});
