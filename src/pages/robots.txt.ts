import type { APIRoute } from "astro";
import { href } from "../lib/url";

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *
Allow: /

Sitemap: ${new URL(href("sitemap-index.xml"), site)}
`);
