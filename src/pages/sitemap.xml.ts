import type { APIRoute } from "astro";
import { canonical, projectPath, site } from "@lib/site";
import { getCollection } from "astro:content";

export const GET: APIRoute = async () => {
  const projects = await getCollection("projects");
  const urls = [
    canonical,
    ...projects.map(({ id }) => new URL(projectPath(id), site).href),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `<url><loc>${url}</loc></url>`).join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
