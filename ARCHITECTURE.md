# Architecture

## 1. Purpose

This document describes the architecture of the website application:

- Public homepage (free content)
- Protected member area (registered + verified users only)
- Authentication (register, login, logout)
- Email verification
- Password reset via email link
- Multi-language support (EN/DE)
- Railway deployment target

---

## 2. High-Level Architecture

The system is a **Next.js monolith** (App Router) with:

- **Frontend**: Server/Client components in `src/app/[locale]/*`
- **Backend API**: Route handlers in `src/app/api/auth/*`
- **Database**: PostgreSQL via Prisma
- **Email**: Resend for verification/reset links
- **Session**: Signed JWT in HTTP-only cookie

```text
Browser
  -> Next.js pages (localized routes)
  -> Next.js API routes (/api/auth/*)
      -> Prisma ORM
          -> PostgreSQL (Railway)
      -> Resend API (email delivery)
```

```mermaid
flowchart LR
  U["User Browser"] --> P["Next.js Pages\n/src/app/{locale}"]
  U --> A["API Routes\n/src/app/api/auth/*"]
  P --> A
  A --> L["Business Logic\nsrc/lib/*"]
  L --> D[("PostgreSQL\nRailway")]
  L --> E["Resend Email API"]
```

---

## 3. Main Modules

- `src/app/[locale]/...`
  - Public pages (`/en`, `/de`)
  - Auth pages (`/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`)
  - Member page (`/member`)
  - Legal page (`/impressum`)
- `src/app/api/auth/*`
  - `register`, `login`, `logout`
  - `verify-email`, `forgot-password`, `reset-password`
  - `me`
- `src/lib/*`
  - `db.ts` Prisma client
  - `crypto.ts` password/token hashing helpers
  - `session.ts` JWT session cookie signing/verification
  - `email.ts` Resend integration
  - `i18n.ts` locale and dictionary helpers
  - `validation.ts` Zod schemas
- `prisma/schema.prisma`
  - Data models and relations

---

## 4. Data Model

Core entities:

- **User**
  - `id`, `email` (unique), `passwordHash`
  - `emailVerifiedAt`
  - timestamps
- **VerificationToken**
  - hashed token, expiry, used flag/time
  - relation to User
- **PasswordResetToken**
  - hashed token, expiry, used flag/time
  - relation to User

Design notes:

- Raw tokens are never stored; only hashes are persisted.
- Tokens are single-use and time-limited.

---

## 5. Authentication & Authorization Flow

### Registration

1. User submits email/password.
2. Password is hashed.
3. User record is created.
4. Verification token is generated (raw token emailed, hash stored).
5. User must verify before member access.

### Login

1. Credentials are validated.
2. Password hash is verified.
3. Session JWT is issued in HTTP-only cookie.
4. Access to `/[locale]/member` requires valid session + verified email.

### Email Verification

1. User opens `/[locale]/verify-email?token=...`.
2. API hashes token and looks up valid unused token.
3. User is marked verified; token marked used.

### Password Reset

1. User requests reset via email.
2. Reset token is created and emailed.
3. User submits new password with token.
4. Token is validated, password replaced, token marked used.

---

## 6. Localization (EN/DE)

- Locale prefix in URL: `/{locale}/...` where locale is `en` or `de`.
- Middleware redirects non-localized paths to default locale (`/en`).
- Text labels/messages come from dictionary helpers in `src/lib/i18n.ts`.

---

## 7. Security Considerations

- Passwords hashed with bcrypt.
- Session cookie is HTTP-only (and secure in production).
- Token storage uses SHA-256 hashes.
- Token expiry and single-use semantics enforced.
- Zod validation on API payloads.
- Protected routes checked in middleware and server logic.

---

## 8. Deployment (Railway)

- App hosted as Next.js service.
- PostgreSQL provided by Railway.
- Migrations executed via deploy/start script.
- Required environment variables:
  - `DATABASE_URL`
  - `AUTH_SECRET`
  - `NEXT_PUBLIC_APP_URL`
  - `RESEND_API_KEY`
  - `RESEND_FROM_EMAIL`

---

## 9. Testing Strategy

- **Unit tests (Vitest)**:
  - i18n helpers
  - crypto helpers
  - validation schemas
- **E2E tests (Playwright)**:
  - redirect and localized pages
  - auth page reachability
  - footer/impressum navigation

---

## 10. Future Enhancements

- Rate limiting (login/register/reset endpoints)
- Audit logging
- CSRF hardening for mutable endpoints
- Email template internationalization
- Optional 2FA for members

