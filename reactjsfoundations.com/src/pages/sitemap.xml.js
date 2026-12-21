// A small sitemap of the site's main pages.
const pages = ['/', '/book/', '/javascript/', '/whats-new/', '/training/', '/about/', '/contact/', '/examples/'];

export function GET({ site }) {
  const urls = pages
    .map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
