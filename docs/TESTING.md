# Test Strategy

## 1. Goals

This strategy ensures the website remains reliable across:

- Public navigation and localization (`EN/DE`)
- Authentication-related UX entry points
- Core business utility behavior (validation, crypto, locale logic)
- Regressions during ongoing feature work and deployment

## 2. Scope

Included scope:

- Unit tests for pure logic in `src/lib/*`
- E2E smoke tests for critical user-facing routes and navigation
- Local and CI-friendly command-based execution

Out of scope for now:

- Full end-to-end email delivery assertions against external providers
- Full database integration test matrix
- Load/performance and security penetration automation

## 3. Test Pyramid

1. **Unit Tests (Vitest)**
   - Fast feedback
   - High volume
   - Logic-level correctness
2. **E2E Tests (Playwright)**
   - Lower volume
   - User-journey smoke validation in browser
   - Routing/localization and key page availability

## 4. Current Suites

### Unit Suite

Location: `tests/unit`

Coverage focus:

- `i18n.test.ts`: locale checks and dictionary access
- `crypto.test.ts`: hash/token behavior and password verification
- `validation.test.ts`: request payload schema rules and defaults

Command:

```powershell
npm run test:unit
```

Coverage command:

```powershell
npm run test:unit:coverage
```

### E2E Suite

Location: `tests/e2e`

Coverage focus:

- Root redirect to `/en`
- Localized homepage rendering (`/en`, `/de`)
- Login/register page reachability
- Footer → Impressum navigation

Command:

```powershell
npm run test:e2e
```

First-time browser install:

```powershell
npx playwright install chromium
```

## 5. Test Case Overview List

### Unit Test Cases

- **UT-001 Locale allow-list validation**: verifies `isLocale` accepts `en`/`de` and rejects unsupported locales.
- **UT-002 Dictionary lookup consistency**: verifies `getDictionary` returns expected key labels for both locales.
- **UT-003 Password hashing and verification**: verifies hashed passwords are not raw and that valid/invalid password checks behave correctly.
- **UT-004 Token hash determinism**: verifies token hash output is deterministic for same input and has expected length.
- **UT-005 Registration payload validation**: verifies valid registration payload is accepted.
- **UT-006 Login payload rejection**: verifies malformed login payload is rejected.
- **UT-007 Schema defaults and constraints**: verifies default locale assignment and reset token length constraints.

### E2E Smoke Test Cases

- **E2E-001 Root locale redirect**: verifies `/` redirects to `/en`.
- **E2E-002 EN homepage rendering**: verifies key EN landing page content appears.
- **E2E-003 DE homepage rendering**: verifies key DE landing page content appears.
- **E2E-004 Auth page reachability**: verifies `/en/login` and `/en/register` load correctly.
- **E2E-005 Impressum navigation**: verifies footer link routes to `/en/impressum` and legal placeholder content is visible.

## 6. Environments

- **Local developer run**: execute unit tests on each feature change; execute E2E before merge.
- **Pre-release verification**: run lint, build, unit, and E2E in sequence.

Recommended sequence:

```powershell
npm run lint
npm run build
npm run test:unit
npm run test:e2e
```

## 7. Quality Gates

Minimum acceptance criteria:

- Unit tests pass
- E2E smoke tests pass
- No failing lint/build checks

## 8. Expansion Plan

Future additions:

- API route integration tests (database-backed test environment)
- Auth flow E2E with deterministic seeded test users/tokens
- Negative-case E2E (invalid token, invalid login)
- CI pipeline job stages for parallelized unit and E2E execution
