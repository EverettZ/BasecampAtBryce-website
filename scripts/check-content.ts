import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { activities, bedrooms, photos, property, recommendations, soundtrack } from '../src/content';
import { getSiteUrl } from '../src/seo';

assert.equal(property.bookingUrl, 'https://airbnb.com/h/thebasecampatbryce');
assert.equal(bedrooms.length, 4);
const required = ['exterior', 'living', 'deck', 'kitchen', 'coffee', 'game-room', 'kids', 'lake', ...bedrooms.map(room => room.id)];
for (const id of required) assert(photos.some(photo => photo.id === id), `Required photo missing: ${id}`);
assert.equal(new Set(photos.map(photo => photo.id)).size, photos.length, 'Duplicate photo IDs');
for (const photo of photos) {
  assert(photo.alt && photo.caption && photo.width > 0 && photo.height > 0, `Photo metadata incomplete: ${photo.id}`);
  await access(`public/${photo.src.replace(/^\.\//, '')}`);
  for (const source of photo.srcSet.split(',')) {
    const asset = source.trim().split(' ')[0];
    await access(`public/${asset.replace(/^\.\//, '')}`);
  }
}
for (const item of [...activities, ...recommendations]) assert.equal(new URL(item.url).protocol, 'https:');
const soundPath = soundtrack.src.replace(/^\.\//, '');
await access(`public/${soundPath}`);
await access(`dist/${soundPath}`);
const html = await readFile('dist/index.html', 'utf8');
assert(/<audio\b[^>]*preload="none"/.test(html), 'Soundtrack must use preload=none before playback is attempted');
assert(!/<audio\b[^>]*autoplay/.test(html), 'Autoplay must be coordinated in JavaScript so gain and rejected permission are handled');
assert(html.includes('Slow mornings.'), 'Production HTML must contain prerendered page content');
assert(html.includes('id="lake-laura"'));
assert(!html.includes('<!--app-html-->'));
assert(!html.includes('Original photography coming soon'), 'Production must not contain missing-photo placeholders');
assert.equal((html.match(/<h1[ >]/g) || []).length, 1, 'Exactly one primary heading');
assert(html.includes('name="google-site-verification"'), 'Search Console verification must remain published');
const head = html.split('</head>')[0];
assert(/<meta charset="UTF-8"\s*\/?>/.test(Buffer.from(html).subarray(0, 1024).toString('utf8')), 'Encoding must be declared within the first 1024 bytes');
const canonical = getSiteUrl(process.env.SITE_URL).href;
assert.equal((head.match(/<title>/g) || []).length, 1, 'Exactly one search title');
assert.equal((head.match(/name="description"/g) || []).length, 1, 'Exactly one search description');
assert.equal((head.match(/rel="canonical"/g) || []).length, 1, 'Exactly one canonical URL');
assert(head.includes(`rel="canonical" href="${canonical}"`), 'Canonical must identify the configured public homepage');
assert(!/noindex/i.test(head), 'Production homepage must remain indexable');
const mainHeading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, ' ').toLowerCase();
assert(mainHeading?.includes('bryce resort') && mainHeading.includes('vacation rental'), 'Primary heading must identify the rental and its location');
for (const tag of ['og:url', 'og:image', 'twitter:image']) {
  const value = head.match(new RegExp(`(?:property|name)="${tag}" content="([^"]+)"`))?.[1];
  assert(value && value.startsWith(canonical), `${tag} must use the public site URL, including its deployment path`);
}
const jsonScripts = [...head.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
assert.equal(jsonScripts.length, 1, 'Structured data must be present in the initial HTML');
const data = JSON.parse(jsonScripts[0][1]);
assert.equal(data['@context'], 'https://schema.org');
const rental = data['@graph'].find((node: { '@type': string }) => node['@type'] === 'House');
const page = data['@graph'].find((node: { '@type': string }) => node['@type'] === 'WebPage');
assert(rental && page, 'Structured data must describe the page and the property');
assert.equal(page.url, canonical);
assert.equal(page.mainEntity['@id'], rental['@id']);
assert.equal(rental.occupancy.value, 8);
assert.equal(rental.numberOfBedrooms, bedrooms.length);
assert.equal(rental.numberOfBathroomsTotal, 4, 'Schema bathroom total counts rooms, including the half bath');
assert.equal(rental.numberOfFullBathrooms + rental.numberOfPartialBathrooms / 2, property.capacity.bathrooms, 'Structured bathroom counts must match the visible 3.5 baths');
assert.equal(rental.bed.reduce((total: number, bed: { numberOfBeds: number }) => total + bed.numberOfBeds, 0), property.capacity.beds);
assert.equal(rental.address.addressLocality, 'Basye');
assert(rental.sameAs.includes(property.bookingUrl));
assert(!rental.aggregateRating && !rental.offers && !rental.geo, 'Do not invent ratings, prices, or precise location data');
for (const image of rental.image) {
  assert(image.startsWith(canonical), 'Structured images must use the public site URL');
  await access(`dist/${new URL(image).pathname.slice(new URL(canonical).pathname.length)}`);
}
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
assert(sitemap.includes(`<loc>${canonical.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</loc>`), 'Sitemap and canonical must agree');
assert((await readFile('dist/robots.txt', 'utf8')).includes(`Sitemap: ${new URL('sitemap.xml', canonical).href}`), 'Robots must point to the matching sitemap');
assert(!html.includes('adsbygoogle'), 'This site promotes the rental and must not load AdSense');
console.log(`Content, SEO, and production checks passed: ${photos.length} photos, 4 bedrooms, ${activities.length + recommendations.length} activity links, canonical and structured data.`);
