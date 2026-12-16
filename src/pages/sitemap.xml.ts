import type { APIRoute } from "astro";
import { CHANNELS } from "../lib/channels";

// Resolve against each deployment’s incoming domain, never a build-time host.
const STATIC_PAGES = [
  { path: "", priority: 1.0, freq: "hourly" },
  { path: "/deportes", priority: 0.9, freq: "daily" },
  { path: "/nosotros", priority: 0.5, freq: "monthly" },
  { path: "/contacto", priority: 0.5, freq: "monthly" },
  { path: "/politica-de-privacidad", priority: 0.3, freq: "yearly" },
  { path: "/terminos-y-condiciones", priority: 0.3, freq: "yearly" },
  { path: "/dmca", priority: 0.3, freq: "yearly" },
];

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const base = url.origin;

  const entries = [
    ...STATIC_PAGES.map((p) => ({
      loc: `${base}${p.path || "/"}`,
      changefreq: p.freq,
      priority: p.priority.toFixed(1),
    })),
    ...CHANNELS.map((c) => ({
      loc: `${base}/en-vivo/${c.slug}`,
      changefreq: "daily",
      priority: "0.8",
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
