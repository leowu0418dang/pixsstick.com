import type { APIRoute } from "astro";
import { PRODUCTS } from "../data/site";

export const prerender = true;

export const GET: APIRoute = ({ site, url }) => {
  const origin = (site ?? url).origin.replace(/\/$/, "");
  const paths = [
    "/",
    "/products/",
    "/applications/",
    "/about/",
    "/support/",
    "/contact/",
    "/catalog/",
    ...PRODUCTS.map((p) => `/products/${p.slug}/`),
  ];
  const urls = [...new Set(paths)]
    .map((p) => `  <url><loc>${origin}${p}</loc></url>`)
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
