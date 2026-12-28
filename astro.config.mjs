import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// The deploy workflow sets both from the GitHub Pages settings, so switching
// from github.io to the custom domain needs no code change.
// GitHub reports http until "Enforce HTTPS" is on, but .app only opens over https.
const site = (process.env.SITE_URL || "https://poray.app").replace(/^http:/, "https:");
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  // The privacy policy is linked from every page and is not a search result we want.
  integrations: [sitemap({ filter: (page) => !page.endsWith("/privacidad/") })],
});
