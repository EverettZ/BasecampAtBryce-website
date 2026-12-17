# The Basecamp at Bryce

A static, mobile-friendly React + TypeScript website for The Basecamp at Bryce in Basye, Virginia. Bookings link to Airbnb. Vite builds the assets, then React renders the entire page into the production HTML so visitors and search engines can read it before JavaScript loads.

## Run locally

This project already has a project-local official Node.js runtime in `.tools/`. The wrapper uses it without changing your computer’s global Node installation:

```sh
sh scripts/npm run dev
```

For a fresh checkout, use an installed Node.js LTS version compatible with Vite (Node 22.19 or newer), or install the pinned official runtime locally on macOS/Linux:

```sh
sh scripts/setup-node.sh
sh scripts/npm ci
sh scripts/npm run dev
```

The setup script downloads Node.js from nodejs.org and verifies its SHA-256 checksum. Runtime files and dependencies are excluded from version control.

## Build and verify

```sh
sh scripts/npm run typecheck
sh scripts/npm run build
sh scripts/npm run check:content
sh scripts/npm run preview -- --port 4173
```

The preview is at http://127.0.0.1:4173/. Stop a terminal’s server with Ctrl+C. The `build` command includes type checking. `check:content` verifies the required photos, local image variants, booking URL, bedroom count, and prerendered production content.

To run the mobile Lighthouse audit with Google Chrome installed:

```sh
sh scripts/npm exec -- lighthouse http://127.0.0.1:4173/ --output=html --output-path=.cache/lighthouse-mobile.html --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless"
```

## Edit content and photos

- `src/content.ts`: property facts, bedroom descriptions, amenities, FAQs, navigation, activities, and recommendation links.
- `src/App.tsx`: page sections, navigation, and accessible photo gallery.
- `src/styles.css`: colors, typography, layouts, and responsive breakpoints.
- `photos/source-map.json`: the selected original filenames, captions, alt text, and crop positions.
- `src/photos.json`: generated image manifest. Regenerate rather than editing it manually.

The site uses 21 selected photos: 18 from the owner-provided `14-vickie-way-photo-download-1of1-webres` folder and three new outdoor photos from the owner’s Airbnb gallery (added December 14, 2026). Original copies are kept locally in ignored `photos/originals/`; they are never published. The supplied files are web-resolution images, mostly 1024 pixels wide; the new listing photos are 720 pixels wide. The optimizer preserves that limit rather than enlarging them. Replace them with higher-resolution matching originals to improve large-screen sharpness.

To regenerate image variants after changing originals or the selection:

```sh
sh scripts/npm run photos
```

Or supply a directory containing the source files:

```sh
sh scripts/npm run photos -- "/absolute/path/to/originals"
```

The script makes responsive WebP files, AVIF variants for the opening photo, a JPEG social cover, and the manifest. It strips image metadata. Optimized images live in `public/images/` and are included in the finished build. Keep the provided photos and photographer’s usage rights with the property owner.

Fonts are self-hosted from the Fontsource packages (DM Sans and Cormorant Garamond); there are no runtime requests to Google Fonts. Their licenses are included in `public/licenses/`.

## Static hosting

### GitHub Pages

The website is hosted at **https://basecamp.atbryce.com/** through GitHub Pages. The repository address, **https://everettz.github.io/BasecampAtBryce-website/**, redirects to this custom domain. Its DNS CNAME points to `everettz.github.io`, and HTTPS is enabled in the repository’s Pages settings.

The repository’s `.github/workflows/pages.yml` uses GitHub’s own actions to install dependencies, build the static website, check its content and photos, and publish only `dist/` to GitHub Pages. It runs automatically on pushes to `main`, or manually from **Actions → Deploy GitHub Pages → Run workflow**. In **Settings → Pages**, the publishing source must be **GitHub Actions**.

The build reads the public site URL from GitHub Pages to generate canonical and social-sharing metadata, structured data, robots.txt, and the sitemap. Relative asset paths support the repository’s URL subdirectory. No third-party hosting integration, custom secrets, or backend is required. Original photos, local tools, dependencies, and QA artifacts stay out of the published files.

If you configure a custom domain through GitHub Pages later, rerun the workflow to rebuild the metadata for that address.

### Other static hosts

Upload the contents of `dist/` to any static host. No Node process, backend, API keys, account system, or database is required in production. Relative asset paths support a subdirectory deployment. The site has one page with section anchors, so it needs no route rewrites.

When the final public URL is known, include it at build time to generate an absolute social image URL, canonical link, and Open Graph URL:

```sh
SITE_URL=https://your-domain.example/ sh scripts/npm run build
```

Use the full path if deploying in a subdirectory. Without `SITE_URL`, the build uses the established production domain, `https://basecamp.atbryce.com/`. `src/seo.ts` defines that default along with the search title, description, and structured data. The build generates `dist/sitemap.xml` and `dist/robots.txt` from the same URL, so they stay consistent with the canonical and social metadata. Section anchors are not separate pages. `SITE_URL` must use HTTPS and cannot contain credentials, query parameters, or a fragment. The local preview is only bound to this computer.

Suggested hosting settings: build command `npm run build`, output directory `dist`. Cache fingerprinted `assets/` files for one year with `immutable`; revalidate HTML. Revalidate stable image filenames when replacing photos, or purge the host’s image cache. Enable HTTPS and text compression through the host.

## Content sources and boundaries

Property amenities, sleeping arrangements, host introduction, and check-in (after 4 PM) / checkout (before 10 AM) were checked against the owner’s [Airbnb listing](https://www.airbnb.com/rooms/1809783027232604288).

The owner confirmed installation of the patio hot tub, mini putting green, and fire pit with Adirondack seating for six on December 14, 2026. The updated Airbnb gallery supplied the three outdoor photos used in the patio section and gallery. Photo IDs: hot tub `057d5ed5-c85d-452e-b4d7-19daca5a6d0c`, putting green `96ef1543-2d15-488d-814b-f7abcf8c0757`, and fire pit `0c4e19df-09ad-42ca-ab9a-7fa12d04d84f`. Matching source filenames are in `photos/source-map.json`. The indoor fireplaces remain decorative and cannot be used. The 6-person sauna remains planned for January 2027, with availability unconfirmed; only its FAQ retains the future estimate.

Family-focused copy highlights two families or a small group totaling up to 8 guests. Coffee equipment, flavored syrups, ping-pong, arcade games, play tent, and room locations were checked against the supplied original property photos. No dining seat count or baby-equipment inventory is claimed. There are no guest testimonials.

Activity and guide links:

- [Lake Laura](https://bryceresort.com/summer/lake-laura) — seasonal lake access, rentals, and trail information.
- [Lake Laura loop distance](https://gohikevirginia.com/lake-laura/) — approximately 2.5 miles; natural trail conditions vary.
- [Bryce skiing](https://bryceresort.com/winter/ski-and-snowboard), [bike park](https://bryceresort.com/summer/bike-park), and [golf](https://bryceresort.com/summer/golf-course).
- [Pale Fire Basye](https://www.palefirebrewing.com/basye/), [Shenandoah Caverns](https://shenandoahcaverns.com/tickets-and-tours/), [Cave Ridge Vineyard](https://www.caveridge.com/visitus), and [Shenandoah Valley Music Festival](https://musicfest.org/about/venue/).

No rates, availability, review scores, testimonials, exact travel times, or included resort privileges are invented. Airbnb remains the source for bookings and current house policies. External sites remain the source for activity operations.

## Search and optional measurement

The homepage title, visible heading, introductory copy, and FAQs describe the vacation rental, Basye, Bryce Resort, Lake Laura, and the confirmed amenities. `src/seo.ts` generates matching search and social metadata plus a linked WebSite, WebPage, and House JSON-LD graph. The graph uses the property facts and photo manifest from `src/content.ts`; keep them accurate when amenities or occupancy change. Schema.org counts the three full bathrooms and one half bathroom as four bathroom rooms; the visible copy continues to say 3.5 baths. No prices, ratings, exact coordinates, or unavailable sauna are asserted. Keep the `google-site-verification` meta tag in `index.html` to retain the owner's Search Console verification.

The standard House markup describes the accommodation. Google's special VacationRental markup is deferred until the site has an [eligible partner integration](https://developers.google.com/search/docs/appearance/structured-data/vacation-rental) and the required listing data, including precise coordinates and bathroom imagery. FAQ rich-result markup is not added to this vacation rental site.

After publishing, use the owner's Google Search Console account to inspect `https://basecamp.atbryce.com/`, request indexing, and submit `https://basecamp.atbryce.com/sitemap.xml` if it is not already submitted. Review impressions, clicks, search queries, and mobile Core Web Vitals as field data becomes available. A Lighthouse SEO score checks technical basics and does not measure rankings or guarantee search traffic. These code changes do not submit the sitemap or request indexing automatically.

Google Analytics is configured with the public GitHub Actions repository variable `GA_MEASUREMENT_ID`, exposed to the build as `VITE_GA_MEASUREMENT_ID`. For a local build, supply the same environment variable. Without a valid `G-…` ID, Analytics stays disconnected. A consent dialog opens on page load when the browser has no saved choice. Accept and Decline both save the choice and close the dialog; the footer's privacy control allows later changes. The visitor must accept optional analytics before the Google tag loads. Google signals and advertising personalization are disabled. Automatic enhanced measurement is off in the web stream; custom booking events are explicit. The site's privacy notice describes these choices and links to Google's explanation.

Every Airbnb button sends `airbnb_booking_click` only after consent, with `booking_button` set to `header`, `hero`, `closing`, or `mobile`. This is booking interest, not a completed reservation or revenue event. Do not assign it purchase revenue. Google Analytics cannot observe the Airbnb checkout through this site. Consent-based measurement will exclude visitors who decline or block tracking.

Campaign links may use `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, and `utm_term`; use campaign labels, never guest names, email addresses, or other personal details. Other query parameters and section fragments are removed from the page URL sent to Analytics (Google Ads' `gclid` is retained for attribution). Referrer query strings are also removed. Example: `https://basecamp.atbryce.com/?utm_source=instagram&utm_medium=social&utm_campaign=winter_family_stays`.

The supplied AdSense snippet is intentionally not installed: the owner wants to promote the home and measure interest, rather than display third-party advertising. No paid ad campaigns are created or funded by this code.
