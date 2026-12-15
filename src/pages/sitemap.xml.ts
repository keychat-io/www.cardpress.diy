import type { APIRoute } from "astro";
import { languages, articles } from "../data/content";
export const GET: APIRoute = ({ site }) => {
  // List content destinations. The root language selector is the HTML x-default.
  const paths = languages.flatMap((lang) => [
    `/${lang}/`,
    `/${lang}/learn/`,
    ...articles.map((a) => `/${lang}/learn/${a.slug}/`),
  ]);
  paths.push("/assets/privacy.html", "/assets/terms_conditions.html");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`).join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
