# Udho Farm Website

The website for **Udho Farm**, a professionally managed contract broiler farm in Badehar, Una, Himachal Pradesh. It presents the farm, its services (contract broiler farming, training, consulting, farm visits and upcoming poultry feed) and turns visitors into enquiries.

**Stack:** Next.js 16 (App Router, React Server Components, Turbopack) · React 19 · TypeScript (strict) · Tailwind CSS 4 · three.js + React Three Fiber (3D hero) · Motion · React Hook Form + Zod 4 · Resend (email) · Vitest

---

## Quick start

Requires **Node.js 20.9 or newer**.

```bash
npm install
cp .env.example .env.local   # optional for local development
npm run dev                  # http://localhost:3000
```

Without a `RESEND_API_KEY`, enquiry forms still work locally: submissions are printed to the terminal instead of emailed.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build (`PORT=3100 npm start` for another port) |
| `npm run typecheck` | TypeScript, strict mode |
| `npm run lint` | ESLint (Next.js core-web-vitals and TypeScript rules) |
| `npm test` | Unit tests (Vitest) |
| `npm run check` | All of the above, then a production build. Run before deploying |

---

## Configuration

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production | Public URL, used for canonical links, sitemap, Open Graph and structured data. Defaults to `https://www.udhofarm.com`. |
| `RESEND_API_KEY` | Production | API key from [resend.com](https://resend.com) for delivering enquiry emails. |
| `ENQUIRY_FROM_EMAIL` | Production | Sender address on a domain verified in Resend, e.g. `Udho Farm Website <enquiries@udhofarm.com>`. |
| `ENQUIRY_TO_EMAIL` | Optional | Inbox that receives enquiries. Defaults to the email in `config/site.ts`. |

Secrets belong in `.env.local` (git-ignored) locally and in your host's environment settings in production. Never commit them.

**Production without email configured:** forms do not pretend to succeed. Visitors see an error that gives the phone number, WhatsApp and email address, so no enquiry is silently lost.

---

## Updating content (no React knowledge needed)

All business information and copy live in `config/`. Change it there, and every page, the footer, structured data and the sitemap update together.

| To change… | Edit |
| --- | --- |
| Phone, WhatsApp, email, address, hours, social links | `config/site.ts` → `site` |
| Statistics band (shows **only** entries with a value) | `config/site.ts` → `stats` |
| Navigation | `config/site.ts` → `navigation`, `footerNavigation` |
| Products / services (each gets its own page automatically) | `config/offerings.ts` |
| Story, values, strengths, process, infrastructure, sustainability, FAQ | `config/content.ts` |
| Photographs and their captions / alt text | `config/media.ts` (files in `public/images/gallery/`) |

**Adding a photo:** put the file in `public/images/gallery/`, import it in `config/media.ts`, write an accurate `alt` and `caption`, and add it to `galleryPhotos`. Images are resized and served as AVIF/WebP automatically.

**Adding a service:** add an entry to `offerings` in `config/offerings.ts`, and map its slug to an enquiry topic in `app/products/[slug]/page.tsx` (`topicFor`).

---

## Implemented vs. needs business input

### Implemented and working

- 14 page types: Home, About, Our Farm, Products, 5 product detail pages, Infrastructure, Quality & Standards, Sustainability, Partnerships, Gallery, Contact, FAQ, Privacy Policy, Terms, custom 404, and an error page
- Enquiry forms (contact, partnership/quote, per-service) with client and server validation from one shared Zod schema
- Server-side processing in `app/api/enquiry/route.ts`: same-origin check, body size limit, rate limit (5 per 10 minutes per IP), honeypot, minimum fill time, link-spam filter, header-injection-safe and HTML-escaped emails
- WhatsApp links with prefilled messages per service, click-to-call, `mailto:` links
- Google Maps embed and directions link (no API key needed)
- Gallery with category filter and keyboard-accessible lightbox
- **Interactive 3D homepage hero**: a stylised model of the farm (poultry house, entrance annex, blue wall vents, terraced banks, wooded hill) built from the farm's photographs. See "3D hero" below
- SEO: unique metadata and canonical URLs per page, Open Graph and Twitter cards with a generated share image, `LocalBusiness`, `WebSite`, `Service`, `FAQPage` and `BreadcrumbList` structured data, `sitemap.xml`, `robots.txt`, web manifest
- Redirects from the previous site's URLs (`/what-we-do`, `/blog`, `/careers`, `/schedule/*`)
- Security headers (HSTS, `nosniff`, frame and referrer policies, permissions policy)
- Accessibility: skip link, landmarks, visible focus styles, focus-trapped mobile menu with Escape, labelled form errors (`aria-invalid` / `aria-describedby`), reduced-motion support, AA colour contrast for text

### Needs the farm's input before launch

| Item | Where | Why |
| --- | --- | --- |
| **Confirm the domain** | `NEXT_PUBLIC_SITE_URL` | `www.udhofarm.com` is assumed. |
| **Email delivery** | env vars above | Needs a Resend account and a verified sender domain. |
| **Farm GPS coordinates** | `config/site.ts` → `address.geo` | Gives a precise map pin and better local SEO. The map currently searches by village and PIN code. |
| **Business figures** | `config/site.ts` → `stats` | Bird capacity, number of integration partners and farmers trained are left empty on purpose and hidden until confirmed. |
| **Practices on the site** | `config/content.ts` | Wording comes from the farm's previous website (rainwater harvesting, litter to fertiliser, vet partnership, etc.). Please confirm each is current. |
| **Founder background** | `config/content.ts` → `founderMessage` | The old site described the founder's 30-year South Africa career as both "education" and "mining". The new copy avoids naming a sector until confirmed. |
| **More photography** | `config/media.ts` | Six genuine photos exist. Team at work, feeding and watering lines, training sessions and a better founder portrait would strengthen the site. Captions describe only what is visible. |
| **Training dates and fees** | `config/offerings.ts` | Currently "ask for current dates and pricing". |
| **Legal review** | `app/privacy-policy`, `app/terms` | Written for this site's actual data handling. Have them reviewed before launch. |

### Deliberately not included

- **Retail products** (eggs, layers, chicks for sale): Udho Farm grows broilers under contract and does not sell retail. The site says so plainly, and the partnership section targets integrators, institutions and farmers rather than hotels or supermarkets.
- **Testimonials, certifications, partner logos**: none were provided, so none are shown. Add real ones only.
- **Old blog and careers pages**: the previous blog was generic placeholder content (including articles about egg production). Careers enquiries now go through the contact form ("Careers and employment" topic). Old URLs redirect.
- **AI-generated imagery**: the previous hero (brown layer hens, which this farm does not raise), the feed bag mockup and the cartoon logo are not used. The logo is now a typographic wordmark (`components/layout/logo.tsx`). The originals remain in `public/images/`.

---

## Project structure

```
app/                     Routes (App Router). Each folder is a page.
  api/enquiry/route.ts   Server-side enquiry handling
  sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx, icon.svg
components/
  layout/                Header, footer, logo
  home/                  Homepage sections
  sections/              Sections shared by pages (intro, CTA, stats, process, map)
  ui/                    Primitives (button, photo, reveal, counter, breadcrumbs)
  legal/                 Legal page layout
config/                  Business data and copy (single source of truth)
features/
  enquiry/               Schema, spam checks, rate limiter, email builder, delivery, form
  gallery/               Gallery and lightbox
lib/                     SEO helpers, contact-link builders, utilities
public/images/           Photographs
```

**Design tokens** (colours, type scale, radii, easing) are defined once in `app/globals.css` under `@theme` and used as Tailwind classes (`bg-forest`, `text-headline`, `rounded-xs`…). Fonts are self-hosted through `next/font`: Fraunces for headings, Inter for body text.

---

## 3D hero

`features/farm-scene/` contains the homepage's 3D scene (three.js via React Three Fiber, no extra helper libraries).

- **Performance:** the hero photo is server-rendered as the instant first paint and LCP element. The 3D bundle (~240 KB gzipped) is a separate chunk, requested only on the homepage, only after the browser is idle, and only on capable devices. The canvas fades in over the photo and stops rendering when scrolled out of view.
- **Fallbacks:** visitors with reduced motion, data saver, under 2 GB of device memory or no WebGL 2 keep the photograph.
- **Interaction:** the camera drifts slowly and follows the cursor on desktop. The canvas ignores pointer events, so it never blocks clicks, text selection or scrolling. On phones the scene gets its own band above the headline.
- **Adjusting it:** colours are in `palette`, building dimensions in `HOUSE`, the hill in `HILL`, and framing in `CameraRig` (`radius`, camera height, `target`), all in `farm-scene.tsx`. To switch the 3D off, remove `<HeroScene />` from `components/home/hero.tsx`.
- The model is an interpretation of the photographs, not a survey. Proportions and the number of piers and vents are approximate.

---

## Deployment

### Vercel (recommended)

1. Import the repository at [vercel.com/new](https://vercel.com/new). The framework is detected automatically.
2. Add the environment variables listed above.
3. Deploy, then point the domain's DNS at Vercel.

### Any Node.js host

```bash
npm ci
npm run build
PORT=3000 npm start
```

Put it behind a reverse proxy (Nginx, Caddy) or CDN that terminates HTTPS and applies gzip/brotli compression.

### After deploying

- Submit `https://<domain>/sitemap.xml` in Google Search Console.
- Create or claim the **Google Business Profile** with the same name, address, phone and hours as `config/site.ts`.
- Send a test enquiry and confirm it arrives.
- Check the share preview with a link-preview tool.

---

## Maintenance notes

- **Rate limiting** is in memory: effective per server instance. For multi-region or high-traffic hosting, swap the store in `features/enquiry/rate-limit.ts` for a shared one (e.g. Upstash Redis), and consider adding Cloudflare Turnstile.
- **Dependencies:** run `npm outdated` and `npm audit` periodically, then `npm run check` before deploying.
- **Tests** cover validation, spam detection, rate limiting, email escaping and contact-link building (`*.test.ts`). Add a test with any change to `features/enquiry`.
- **Measured performance** (production build, throttled mobile: 4× CPU, Slow 4G): LCP 0.6–1.2s and CLS ≤ 0.03 across key pages.
