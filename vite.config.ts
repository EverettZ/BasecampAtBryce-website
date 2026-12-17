import { defineConfig, type HtmlTagDescriptor } from 'vite';
import react from '@vitejs/plugin-react';
import { property } from './src/content.ts';
import { getSiteUrl, seo, structuredData } from './src/seo.ts';

const url = getSiteUrl(process.env.SITE_URL);
const image = new URL('images/social-cover.jpg', url).href;

export default defineConfig({
  plugins: [react(), {
    name: 'basecamp-site-metadata',
    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = [
        { tag: 'title', children: seo.title },
        { tag: 'meta', attrs: { name: 'description', content: seo.description } },
        { tag: 'link', attrs: { rel: 'canonical', href: url.href } },
        ...Object.entries({
          'og:type': 'website', 'og:locale': 'en_US', 'og:site_name': property.name,
          'og:title': seo.title, 'og:description': seo.description, 'og:url': url.href,
          'og:image': image, 'og:image:alt': 'The Basecamp at Bryce vacation home in Basye, Virginia',
        }).map(([name, content]) => ({ tag: 'meta', attrs: { property: name, content } })),
        ...Object.entries({
          'twitter:card': 'summary_large_image', 'twitter:title': seo.title,
          'twitter:description': seo.description, 'twitter:image': image,
          'twitter:image:alt': 'The Basecamp at Bryce vacation home in Basye, Virginia',
        }).map(([name, content]) => ({ tag: 'meta', attrs: { name, content } })),
        { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(structuredData(url)).replace(/</g, '\\u003c') },
      ];
      // Keep the encoding declaration within the first 1024 bytes of HTML.
      return tags.map(tag => ({ ...tag, injectTo: 'head' as const }));
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', url).href}\n` });
      const location = url.href.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${location}</loc></url>\n</urlset>\n` });
    },
  }],
  base: './',
});
