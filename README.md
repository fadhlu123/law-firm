# Emirates Elite Advocacy and Legal Consultants — Law Firm Website

A luxury, corporate marketing website for **Emirates Elite Advocacy and Legal
Consultants**, a full-service Dubai law firm, built as a modern Next.js
frontend with real, non-lorem-ipsum content across 34 static/dynamic pages.
Founding partner Edward Braham and the firm's real contact details are live;
the rest of the team and firm history are placeholder content (see "Known
Placeholders" below).

> This build is **Phase 1: Frontend**. It runs entirely on local content data
> (no database, no auth, no live forms) so it can be evaluated and deployed as
> a static/marketing site immediately. See [`NEXT_PHASE.md`](./NEXT_PHASE.md)
> for the backend, admin dashboard, and integrations roadmap.

## Tech Stack

- **Next.js 16** (App Router, Turbopack, React 19, TypeScript)
- **Tailwind CSS v4** (CSS-first theme config in `src/app/globals.css`)
- **Framer Motion** — scroll reveals, animated counters, menu/accordion transitions
- **next-themes** — light/dark mode (class-based, persisted, no flash)
- **react-hook-form + zod** — client-side validated forms (Contact, Book Consultation)
- **lucide-react** — iconography

No backend, database, or auth is wired up yet. Forms validate and show a
success state but do not persist data — see `NEXT_PHASE.md`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build (also generates sitemap.xml / robots.txt)
npm run start   # serve the production build
npm run lint    # ESLint
```

## Project Structure

```
src/
  app/                        Routes (App Router). One folder per page.
    practice-areas/[slug]/    20 practice area pages, statically generated
    lawyers/[slug]/           Attorney profile pages, statically generated
    news-insights/[slug]/     Article pages, statically generated
    sitemap.ts, robots.ts     SEO
  components/
    layout/                   Header, mega menu, footer, WhatsApp/back-to-top
                               buttons, cookie consent, theme toggle/provider
    sections/                 Home-page section blocks (Hero, Stats, etc.)
    forms/                    ContactForm, BookConsultationForm
    ui/                       Reusable primitives (Button, Card-likes, Reveal,
                               AnimatedCounter, Accordion, PageHero, icons...)
  data/                       Content as typed TypeScript modules — this is
                               the CMS for Phase 1. Edit these files to change
                               site content; no rebuild-breaking schema changes
                               needed for routine copy edits.
    firm.ts                   Firm identity, contact info, office hours, stats
    practiceAreas.ts          20 practice areas (overview, services, FAQs...)
    lawyers.ts                8 attorney profiles
    testimonials.ts, articles.ts, faqs.ts, caseResults.ts, jobs.ts
```

## Editing Content

Everything user-facing lives in `src/data/*.ts` as plain typed arrays/objects —
no CMS, no database. To change firm details (name, address, phone, social
links), edit `src/data/firm.ts`. To add a lawyer, article, testimonial, case
result, or job listing, add an object to the relevant array; pages and
sitemaps regenerate automatically since routes are driven by this data via
`generateStaticParams`.

## Photography & Video

Every image/video slot checks the filesystem at build time
(`src/lib/publicImage.ts`) and automatically shows the real file if present,
or a designed placeholder (initials avatar / icon motif) if not — no code
changes needed, just drop a file at the path and rebuild.

**Currently in place** (supplied by the site owner, currently sourced from an
`assets/` folder dropped into the project):

| Slot | Path | Used for |
|---|---|---|
| Homepage hero — main image | `public/images/hero/primary.jpg` | Dark moody lawyer-with-book photo |
| Homepage hero — small overlap video | `public/videos/firm-intro.mp4` | Looping muted clip of a brass scales-of-justice statue |
| About section — main image | `public/images/about/primary.jpg` | B&W scales/gavel/books still life |
| About section — small overlap image | `public/images/about/secondary.jpg` | Handshake-over-contract photo |
| Interior page header background (all Practice Area / Lawyer / etc. pages) | `public/images/page-headers/justice.jpg` | Sepia courtroom bench + scales, dimmed to 40% opacity behind the title |
| Each lawyer's photo (grid cards + profile page) | `public/images/lawyers/{slug}.jpg` | Not yet supplied — falls back to initials avatars. Slugs: `edward-braham`, `elizabeth-reeves`, `mariam-al-suwaidi`, `james-whitfield`, `omar-al-farsi`, `priya-nandakumar`, `faisal-al-zaabi`, `sofia-carvalho` |

`PhotoOrAvatar` (`src/components/ui/PhotoOrAvatar.tsx`) is the component
behind the lawyer photos; `resolvePublicImage()` is the underlying
existence-check used directly by `PageHero`, and by the Hero/About *pages*
(since Hero/About are client components, the check happens in the parent
server page and the resolved path is passed down as a prop).

⚠️ **Licensing check needed**: the original filenames in `assets/` (e.g.
referencing a named designer's branding portfolio piece, and another
referencing a real, unrelated law firm's name) suggest these were pulled from
a stock/inspiration site rather than shot for this firm. Confirm you have
commercial usage rights for each file before this goes to a public production
launch — swap in licensed or commissioned photography if not.

## Known Placeholders (replace before real launch)

- **Firm identity** — the firm name (Emirates Elite Advocacy and Legal
  Consultants), Edward Braham's profile, and the phone/WhatsApp/email in
  `src/data/firm.ts` are real. The rest of the team (Elizabeth Reeves and the
  other six lawyers), the firm's founding story and milestones, and the
  `emirateselitelegal.ae` email domain used for other lawyers are still
  fictional placeholders — update `src/data/firm.ts` and `src/data/lawyers.ts`
  as real details become available.
- **Photography** — see "Photography & Video" above, including the licensing
  flag. Lawyer photos specifically are still placeholders (initials avatars).
- **Google Maps embed** — `firm.mapEmbedSrc` in `src/data/firm.ts` uses a
  plain query-based embed URL. For production, generate a proper embed URL
  (ideally with a Maps Embed API key) for the firm's real address.
- **Social links** — placeholder URLs in `src/data/firm.ts`.
- **Legal content** — Privacy Policy and Terms & Conditions are original,
  realistic drafts referencing UAE PDPL, but a qualified lawyer should review
  them before publishing (this is, after all, a law firm's own site).

## Deployment

The site is a standard Next.js app — deploy to Vercel (zero-config), or any
Node host / Docker container that can run `npm run build && npm run start`.

```bash
vercel deploy
```

No environment variables are required for Phase 1. See `.env.example` for
variables anticipated in Phase 2.

## Accessibility & SEO

- Skip-to-content link, semantic headings, labeled form fields, visible focus
  states via default Tailwind/browser handling.
- Per-page `metadata` (title/description/OG), `sitemap.xml`, `robots.txt`.
- Dark mode respects a persisted user choice (`next-themes`, class strategy).

## Roadmap

See [`NEXT_PHASE.md`](./NEXT_PHASE.md) for the full plan to add a database,
authentication, admin dashboard, client portal, live form submission
(email/SMS/WhatsApp notifications), and the AI legal assistant chatbot
described in the original brief.
