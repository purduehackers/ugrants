import type { APIRoute } from "astro";

export const prerender = true;

const SITE = "https://grants.purduehackers.com";

// Public HTML routes on this site. Keep in sync when pages are added.
const publicRoutes = ["/"];

export const GET: APIRoute = () => {
  const urls = publicRoutes
    .map((path) => {
      const loc = new URL(path, SITE).href;
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
