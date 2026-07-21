# Phase 2 Roadmap: Backend, Admin Dashboard & Integrations

Phase 1 (this repo, as built) is a static-content marketing frontend. This
document specifies what a Phase 2 engagement would add: persistence, auth,
an admin dashboard, a client portal, and third-party integrations. It's
written to be handed to a backend engineer directly.

## 1. Data Layer → Database Migration

Each file in `src/data/*.ts` maps directly to a MongoDB collection. The
TypeScript types in `src/data/types.ts` are the starting point for schemas.

| Collection | Source of truth today | Notes |
|---|---|---|
| `practiceAreas` | `practiceAreas.ts` | slug unique index |
| `lawyers` | `lawyers.ts` | add `photoUrl`, `active` boolean |
| `testimonials` | `testimonials.ts` | add `published` boolean for moderation |
| `articles` | `articles.ts` | add `status: draft\|published`, `coverImageUrl` |
| `faqs` | `faqs.ts` | — |
| `caseResults` | `caseResults.ts` | add `published` boolean |
| `jobs` | `jobs.ts` | add `active` boolean, `postedAt` |
| `consultationRequests` | *(new)* | from Book Consultation form |
| `contactMessages` | *(new)* | from Contact form |
| `newsletterSubscribers` | *(new)* | from Footer form |
| `adminUsers` | *(new)* | see Auth below |
| `clients` | *(new)* | Client Portal |
| `cases` | *(new)* | Case Tracking Portal |
| `invoices` | *(new)* | Invoice Generation |

Suggested stack: **MongoDB Atlas + Mongoose**, or swap to Postgres + Prisma if
relational reporting (invoicing, analytics) is prioritized over document
flexibility — either is a reasonable call; Mongoose was requested in the
original brief.

### Example schema: `consultationRequests`

```ts
{
  _id: ObjectId,
  name: string,
  phone: string,
  email: string,
  nationality: string,
  country: string,
  practiceAreaSlug: string,
  preferredDate: Date,
  preferredTime: string,
  message: string,
  attachmentUrl?: string,       // uploaded to S3/Cloud Storage, not stored inline
  status: "new" | "contacted" | "scheduled" | "closed",
  assignedLawyerId?: ObjectId,
  createdAt: Date,
}
```

## 2. API Layer

Use Next.js Route Handlers (`src/app/api/**/route.ts`) rather than a separate
Express server — avoids CORS/deployment complexity while keeping the option
to extract to standalone Express later if the brief's "Node.js/Express"
requirement is contractually fixed.

Core endpoints:

```
POST   /api/consultations              (public — Book Consultation form)
POST   /api/contact                    (public — Contact form)
POST   /api/newsletter                 (public)
GET    /api/practice-areas             (admin)
POST   /api/practice-areas             (admin)
PUT    /api/practice-areas/:slug       (admin)
DELETE /api/practice-areas/:slug       (admin)
...same CRUD shape for lawyers, articles, testimonials, faqs, caseResults, jobs
GET    /api/admin/dashboard/summary    (admin — counts, recent activity)
POST   /api/uploads                    (admin + authenticated client — signed upload URL)
```

All mutating admin routes require a valid session (see Auth) and check
`role` before executing.

## 3. Authentication

**NextAuth.js (Auth.js)** with a Credentials provider backed by the
`adminUsers` collection (bcrypt-hashed passwords), plus a separate
Credentials/passwordless flow for the **Client Portal** (`clients`
collection) — kept as distinct auth realms since admins and clients should
never share a session boundary.

```ts
// adminUsers
{ _id, name, email, passwordHash, role: "super_admin" | "editor" | "partner", active, lastLoginAt }
```

### Role-based permissions

| Role | Can do |
|---|---|
| `super_admin` | Everything, including managing other admin users |
| `partner` | Manage own bio, view/assign consultation requests, view case tracking for own clients |
| `editor` | Manage blog posts, testimonials, FAQs, homepage content — no user management |

Enforce with middleware checking `session.role` against a per-route allowlist,
not ad hoc checks scattered in handlers.

## 4. Admin Dashboard (`/admin/**`, auth-gated)

- `/admin` — analytics dashboard: consultation requests this week, top
  practice areas by enquiry volume, newsletter growth, article performance.
- `/admin/lawyers`, `/admin/articles`, `/admin/testimonials`,
  `/admin/faqs`, `/admin/case-results`, `/admin/jobs` — CRUD tables backed
  by the API layer above, reusing the same Zod schemas as the public forms.
- `/admin/consultations` — kanban or table view of `consultationRequests`
  with status transitions, assignment to a lawyer, and a "send confirmation
  email" action.
- `/admin/homepage` — manage hero copy, stats, and which testimonials/
  articles/lawyers are "featured" on the homepage (today these are just
  `.slice(0, n)` in the section components — Phase 2 makes that
  editorially controlled instead of hardcoded).
- `/admin/seo` — per-page meta title/description overrides, stored in a
  `pages` collection and read by each route's `generateMetadata`.
- `/admin/users` — `super_admin` only; manage `adminUsers` and roles.

Build with the same design system already in `src/components/ui`, inside a
separate `(admin)` route group with its own layout (sidebar nav instead of
the public header/footer).

## 5. Client Portal

- Client login (magic link or password) at `/portal/login`.
- `/portal` — dashboard: open matters, upcoming appointments, documents.
- `/portal/cases/:id` — case tracking: status timeline, key dates, documents
  shared by the firm, secure messaging thread with assigned lawyer.
- `/portal/invoices` — list + PDF download (generate via `@react-pdf/renderer`
  or a templated HTML→PDF service; store metadata in `invoices`, files in
  object storage).
- `/portal/documents` — upload/download, backed by signed S3/Cloud Storage
  URLs, never storing files directly in MongoDB.

## 6. Integrations

| Integration | Use | Suggested provider |
|---|---|---|
| Email notifications | Consultation confirmations, contact replies, newsletter | Resend or SES |
| SMS notifications | Appointment reminders | Twilio |
| WhatsApp | Two-way — beyond the existing `wa.me` deep link, use the WhatsApp Business Cloud API for automated confirmations | Meta WhatsApp Business API |
| Google Calendar | Auto-create an event + Meet link when a consultation is confirmed by an admin | Google Calendar API (service account or per-lawyer OAuth) |
| Live chat | Real-time chat widget | Crisp, Intercom, or a custom Socket.io implementation |
| AI legal assistant chatbot | Answer general FAQ-style questions, hand off to a human/consultation booking for anything specific | Claude via the Anthropic API — **not** a substitute for legal advice; must include a clear disclaimer and hand-off path, matching the "no legal advice" language already in `terms-conditions/page.tsx` |

## 7. Suggested Build Order

1. Database + Mongoose models for existing content collections; migrate
   `src/data/*.ts` into seed scripts rather than deleting them (keep as
   fallback/seed data).
2. Auth (admin only) + minimal admin CRUD for one collection end-to-end,
   as the template for the rest.
3. Wire `ContactForm` / `BookConsultationForm` to real API routes + email
   notification — this is the highest-value, lowest-risk win since the UI
   already exists.
4. Remaining admin CRUD screens.
5. Client portal + case tracking.
6. Invoicing.
7. WhatsApp/SMS/Calendar integrations.
8. AI chatbot.

## 8. Environment Variables (anticipated)

See `.env.example` in the repo root.
