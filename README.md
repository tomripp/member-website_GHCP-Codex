# KnowledgeHub Website

> **An experiment to find out what AI code generation can accomplish.**
>
> Here my prompt:
> *Help me to create a new website. It should have the following features: Homepage for free content · Navigation to an area for member content, only accessible for registered users · Login/logout functionality · Register functionality, with email verification workflow · Lost password reset functionality via reset link, sent to email · multi-language DE / EN · Clean, professional design · Footer with Impressum link, when clicked showing some random name and address · Needed backend code to be hosted on railway.com*
>
> **What it created:**
> A full-stack membership website with authentication, bilingual content (EN/DE), and a protected members area — built with Next.js and deployed on Railway.
>
> 🔗 Check out the result: *<!-- TODO: add deployed URL -->*
>
> 📐 For a deep dive into the system design, see [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
> 🧪 For a deep dive into the testing strategy, see [docs/TESTING.md](./docs/TESTING.md)

---

Multilingual (`DE/EN`) member website with:

- Public homepage with free content
- Member area restricted to authenticated + email-verified users
- Register, login, logout
- Email verification workflow
- Forgot password + reset password via email link
- Footer with Impressum page placeholder content
- Backend/API included in the same Next.js app, ready for Railway

## Documentation

- [Architecture](./docs/ARCHITECTURE.md)
- [Testing Strategy](./docs/TESTING.md)

## Architecture Overview

The application is a **Next.js monolith** using the App Router to serve both frontend pages and backend API routes from a single deployment.

| Layer | Technology | Location |
| ----- | ---------- | -------- |
| Frontend | Next.js Server/Client Components | `src/app/[locale]/*` |
| Backend API | Next.js Route Handlers | `src/app/api/auth/*` |
| Database | PostgreSQL via Prisma ORM | `prisma/schema.prisma` |
| Email | Resend transactional API | `src/lib/email.ts` |
| Session | Signed JWT in HTTP-only cookie | `src/lib/session.ts` |

**Key design decisions:**

- **Locale-prefixed routing** (`/en/…`, `/de/…`) with middleware-driven redirect from `/` to the default locale.
- **Token security** — verification and password-reset tokens are hashed (SHA-256) before storage; raw tokens are never persisted.
- **Password hashing** via bcrypt; session cookies are HTTP-only and secure in production.
- **Zod validation** on every API payload to ensure type-safe request handling.
- **Protected member area** gated by both a valid session *and* a verified email address, enforced in middleware and server-side logic.

```text
Browser → Next.js Pages (localized) → API Routes → Prisma → PostgreSQL
                                                  → Resend (email)
```

For full details, see [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).

## Testing Strategy Overview

Testing follows a **test-pyramid** approach with fast unit tests at the base and browser-level E2E smoke tests at the top.

### Unit Tests (Vitest)

Validate pure business logic in `src/lib/*`:

| Test | What it covers |
| ---- | -------------- |
| `i18n.test.ts` | Locale allow-list, dictionary lookup for EN/DE |
| `crypto.test.ts` | Password hashing & verification, token hash determinism |
| `validation.test.ts` | Zod schema acceptance/rejection, default locale assignment |

```powershell
npm run test:unit            # run unit suite
npm run test:unit:coverage   # with coverage report
```

### E2E Smoke Tests (Playwright)

Validate critical user-facing journeys in a real browser:

| Test | What it covers |
| ---- | -------------- |
| Root redirect | `/` → `/en` |
| Homepage rendering | EN and DE content appears correctly |
| Auth pages | `/en/login` and `/en/register` are reachable |
| Impressum | Footer link navigates to `/en/impressum` with legal content |

```powershell
npm run test:e2e
```

### Quality Gate

Before any release: **lint → build → unit tests → E2E tests** must all pass.

For complete strategy details, see [`docs/TESTING.md`](./docs/TESTING.md).

## Tech Stack

- `Next.js` App Router + TypeScript
- `Prisma` + PostgreSQL
- Cookie/JWT session handling
- `Resend` for transactional emails
- `zod` for request validation

## 1) Local Setup

Create environment file from template:

```powershell
Copy-Item .env.example .env
```

Install dependencies:

```powershell
npm install
```

Generate Prisma client:

```powershell
npm run db:generate
```

Create and apply initial migration (local development):

```powershell
npm run db:migrate -- --name init
```

Run dev server:

```powershell
npm run dev
```

Open:

- `http://localhost:3000/en`
- `http://localhost:3000/de`

## 2) Environment Variables

Required values in `.env`:

- `DATABASE_URL`
- `AUTH_SECRET`
- `NEXT_PUBLIC_APP_URL`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`

If `RESEND_API_KEY` is not set, email links are logged to the server console for development.

## 3) Railway Deployment

1. Create a Railway project and add:

   - one `PostgreSQL` service
   - one `Web Service` from this repository
2. Set environment variables in Railway (`DATABASE_URL`, `AUTH_SECRET`, `NEXT_PUBLIC_APP_URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`).
3. Use build/start commands:

```powershell
npm run build
npm run start:railway
```

`start:railway` runs `prisma migrate deploy` before starting the app.

## 4) Quality Checks

Run smoke check:

```powershell
npm run smoke
```

Run lint and production build:

```powershell
npm run lint
npm run build
```

## 5) Tests

Install Playwright browser (first time only):

```powershell
npx playwright install chromium
```

Run unit tests:

```powershell
npm run test:unit
```

Run unit test coverage:

```powershell
npm run test:unit:coverage
```

Run E2E tests:

```powershell
npm run test:e2e
```
