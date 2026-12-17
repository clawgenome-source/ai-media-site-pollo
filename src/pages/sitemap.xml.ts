import type { APIRoute } from 'astro';
import { SITE_CONFIG, SITE_STATIC_PATHS } from '../config/site.config';

export const GET: APIRoute = () => {
  const lastmod = '2024-12-10';
  const urls = SITE_STATIC_PATHS.map((entry) => {
    const loc = new URL(entry.path, SITE_CONFIG.url).toString();
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`;
  }).join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
