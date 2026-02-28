# KnowledgeHub Website

Multilingual (`DE/EN`) member website with:

- Public homepage with free content
- Member area restricted to authenticated + email-verified users
- Register, login, logout
- Email verification workflow
- Forgot password + reset password via email link
- Footer with Impressum page placeholder content
- Backend/API included in the same Next.js app, ready for Railway

## Documentation

- [Architecture](./ARCHITECTURE.md)
- [Test Strategy](./TEST_STRATEGY.md)

## Architecture Overview

- **Application style**: Next.js monolith (App Router) containing both frontend and backend routes
- **Frontend**: localized pages under `src/app/[locale]/*` for `EN/DE`
- **Backend**: API route handlers under `src/app/api/auth/*`
- **Data**: Prisma ORM + PostgreSQL
- **Email**: Resend-based verification and reset workflows
- **Security model**: JWT session cookie + verified-email gate for member area

For full details, see [`ARCHITECTURE.md`](./ARCHITECTURE.md).

## Testing Strategy Overview

- **Unit tests (Vitest)** validate utility logic in `src/lib/*`
- **E2E tests (Playwright)** validate critical browser journeys and localization routes
- **Core gate**: lint + build + unit + E2E should pass before release

For complete strategy details, see [`TEST_STRATEGY.md`](./TEST_STRATEGY.md).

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
