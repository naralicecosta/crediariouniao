import type { APIRoute } from 'astro';
import { SITE } from '../data/site.js';

// Gerado no build a partir do domínio em src/data/site.js.
const body = `User-agent: *
Allow: /
Sitemap: ${SITE.url}/sitemap-index.xml
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
