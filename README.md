# XRStep

Bilingual site for immersive training simulations, built in Next.js 15, TypeScript, Tailwind CSS 4 and next-intl. The production Vercel project and GitHub repository retain the name `sadeed`.

## Development

Use Node.js 22 or later with npm. Install with `npm ci`, copy `.env.example` to `.env.local` and start with `npm run dev`. The root opens English at `/en`. Arabic at `/ar` has its own typography, mirrored artwork and right-to-left layout. Explicit project URLs work in both languages.

Run `npm run lint` and `npm run build` before release. The build retrieves Manrope and Cairo from Google Fonts. Run `npm start`, then `node smoke.mjs http://localhost:3000` in a second terminal to check local pages. Run `node smoke.mjs https://xrstep.com` for the public site. The smoke test makes read-only requests.

## Content

- Edit English and Arabic page copy in `messages/`. Keep both sets of keys in sync.
- `data/projects.ts` publishes Dental Skills, HPLC and Tablet Manufacturing. `data/showcase.ts` controls home page order, cover keys and showreel positions. **View all** appears only when additional projects are published.
- Hajj & Umrah and Hijra are archived. To restore one, move its folder from `archive/projects/` back into `public/projects/`, clear its `archived` flag and update the expected public projects in `smoke.mjs`.
- `public/brand/` contains the XRStep mark and campaign artwork. The illustrations are distinct from the recordings, screenshots and patient audio in `public/projects/`. Keep the original footage on the detail pages.
- `public/brand/reel.mp4` is a 33.6-second edit with separate English and Arabic WebVTT files. The dental footage starts at 4.5 seconds into the showcase and lasts 12 seconds. The HPLC footage starts at 38.6 seconds into the lesson and lasts 9 seconds. The tablet press segment starts at 153 seconds and lasts 12.6 seconds. If recutting, update both caption files and the chapter offsets.
- `app/xrstep.css` contains the responsive landing page design. Common tokens live in `app/globals.css`. Social previews use the two 1200 × 630 JPEGs in `public/og/`.

## Search and lesson pages

- The medical simulation worksheet, headset calculator and VR/AR comparison live in `data/resources.ts`. The calculator processes the visitor’s figures in the browser.
- Set `lastModified` in `app/sitemap.ts` only for meaningful revisions. Preserve the previous dates of unchanged pages. After production passes the smoke test, preview the changed URLs with `node indexnow.mjs YYYY-MM-DD`. Add `--send` once to notify participating search engines. The public UTF-8 verification file belongs at the site root. Google uses the sitemap and its own URL inspection tool.

- `data/solutions.ts` contains six English and Arabic training guides. The three Gulf workshop plans and their independent references are in `data/guides.ts`. These are teaching examples. Keep business location and client claims accurate.
- The watch routes use the lesson records from `data/projects.ts`. If a video changes, review both WebVTT files and update the duration, publication date, poster and chapters. The transcript, timestamp links, video metadata and sitemap use those fields.
- The sitemap includes canonical locale pairs and an English fallback. Keep the Google verification TXT record when editing DNS. Use the [domain property](https://search.google.com/search-console?resource_id=sc-domain%3Axrstep.com) to check indexing of `https://xrstep.com/sitemap.xml`.
- Review query impressions, clicks and average position by country and page after data appears. Compare Saudi Arabia, Qatar and the United Arab Emirates separately. Use the `/ar/` and `/en/` page filters to compare language versions. Use actual queries to improve specific guides and avoid near-duplicate city pages.

## Production

Deployments follow the main branch. Set `NEXT_PUBLIC_SITE_URL=https://xrstep.com` in Vercel production. Metadata, alternate language URLs, the organisation schema, sitemap and robots directives all derive from it.

Vercel handles permanent HTTP 308 redirects from `www.xrstep.com`, `sadeedstudio.com` and `www.sadeedstudio.com` to `xrstep.com` on the existing project. Keep both domains registered to preserve older links and the original email address. Paths and query strings pass through unchanged.

The site publishes `info@xrstep.com` through `NEXT_PUBLIC_CONTACT_EMAIL`. Set the server-side `CONTACT_EMAIL` to the same address for form delivery. Forward Email routes this alias through two MX records and an encrypted TXT rule in Vercel DNS. Keep the destination private and verify the rule before changing either address.

The form sends through Resend using the server-side `RESEND_API_KEY`. Verify `xrstep.com` for sending in the same Resend team before setting `CONTACT_FROM_EMAIL` to `XRStep Website <website@xrstep.com>`. Keep the root MX records for forwarding. Replies go to the visitor. The POST endpoint checks Zod validation, a honeypot and a per-instance rate limit. Without credentials it logs locally in development and fails closed in production. Never commit real environment files.
