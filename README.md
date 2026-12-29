# AIMORA

Turn Your Ambitions Into Achievements.

A responsive personal growth workspace with a React and Vite client, Express API and PostgreSQL database managed by Prisma. The application connects destinations, goals, tasks, study, skills, projects, habits and finances.

## Requirements

- Node.js 22.12 or newer and npm
- PostgreSQL 15 or newer, or Docker with Compose
- An email delivery webhook for production verification and password recovery

## Local setup

1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env` and set DATABASE_URL to your PostgreSQL connection string. For Compose, set POSTGRES_PASSWORD in your shell and use the matching password in DATABASE_URL.
3. Start PostgreSQL with `docker compose up -d postgres`, or use an existing database.
4. Run `npm run db:generate`, then `npm run db:deploy` and `npm run db:seed`.
5. Run `npm run dev` and open http://localhost:5173. The API listens on port 4000.

Development verification and password-reset links are printed to the API console when no email webhook is configured. Register, open the verification link, and finish onboarding. For an optional sample workspace, set DEMO_EMAIL and DEMO_PASSWORD in the local environment and run the seed command. Demo data is created only for a new account and is disabled in production.

For schema changes, use `npm run db:migrate -- --name descriptive_name` on a development database and commit the generated migration. Use db:deploy for deployed environments.

## Verification

- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `npx playwright install chromium`
- `npm run e2e` requires a migrated, disposable PostgreSQL database. The browser test creates and deletes its own account.

## Production

Build with `npm ci`, `npm run db:generate` and `npm run build`. Apply migrations with `npm run db:deploy` and initialize plans with `npm run db:seed`. Set NODE_ENV=production, DATABASE_URL, PORT and APP_URL to the public HTTPS origin. Set EMAIL_WEBHOOK_URL and EMAIL_WEBHOOK_SECRET. The webhook receives a JSON object containing to, kind and link, authenticated with a bearer token. Use a trusted delivery service and protect the endpoint and credentials.

Run `npm start`. Express serves the built client and API from the same origin. Terminate TLS at a trusted reverse proxy, restrict database access, configure backups and monitor process health. Run one or more API instances against the same database. Reminder claims use conditional updates to avoid duplicate in-app deliveries.

## Background notifications

Set VAPID_PRIVATE_KEY to a base64url-encoded 32-byte P-256 private key and VAPID_SUBJECT to a mailto or HTTPS contact URI. Generate a key with `node -e "const e=require('node:crypto').createECDH('prime256v1');e.generateKeys();console.log(e.getPrivateKey().toString('base64url'))"`. Keep it secret and stable. On HTTPS or localhost, users can grant browser permission and subscribe from Notifications. The worker creates in-app notifications and retries encrypted Web Push deliveries. Browser support and push service availability vary. Without VAPID configuration, in-app reminders continue to work.

## Architecture

The client contains a responsive shell, reusable record forms and specialized dashboard, calendar, study, finance, settings and reporting views. The API validates inputs with Zod, checks record ownership and validates linked record ownership. PostgreSQL foreign keys enforce deletion policies. Sessions and single-use email tokens are stored as hashes. Financial amounts are integer minor units and reports keep currencies separate. Habit changes are retained in an audit history.

See [API reference](docs/API.md) for routes. Prisma models and indexes are in prisma/schema.prisma. Personal records cascade on account deletion. Optional links are generally cleared when a parent is deleted.

## Administration and billing

Administrator roles must be assigned through a trusted database administration process. The protected admin area exposes account metadata, support requests and audit logs. It does not expose private workspace records.

Plans and subscription records are seeded. The billing provider interface deliberately returns an unavailable error until a real provider is integrated. Configure provider credentials, regional support and verified webhooks before enabling checkout or cancellation. No successful payment is simulated.

## Operational notes

The default rate limiter is process-local. Use a shared rate-limit store and trusted proxy configuration for a multi-instance deployment. Language preference is stored for future localization. The PWA caches the application shell and static assets, never private API responses. Offline editing is unavailable. Review retention, monitoring, email delivery, security headers and accessibility in your deployment environment before launch.


## Current scope and limits

The workspace includes Manzil milestones and reflections, linked goals and tasks, task history and recurrence, calendar views, semester and subject records, study activities, skill paths, project boards and issues, habit history, reminders, financial accounts and budgets, reports, settings, support and administration. Progress updates are recorded from the time the feature is enabled. Reports do not reconstruct earlier history.

Supported currencies are PKR, USD, EUR, GBP, AED and SAR. All use two decimal minor units. Add currency-specific precision rules before supporting currencies with a different number of decimal places. The overall CGPA summary normalizes semester scales to a four-point scale. Each semester also shows its credit-weighted result on its configured scale.

The payment provider is intentionally unconfigured. Checkout and cancellation return an unavailable response until a real provider is integrated. Browser push requires VAPID configuration, permission and a supported browser push service. Email delivery requires a configured webhook in production. Language preference is stored, while the interface currently uses English. Dashboard widget selection is stored in the current browser.

The repository is initialized locally with Git. Create a GitHub repository and add its remote when ready. No remote or deployment has been configured.

## Test database

For integration tests, point INTEGRATION_DATABASE_URL at a disposable migrated PostgreSQL database and run `npm test`. Without that variable, database integration tests are skipped. Browser tests use DATABASE_URL from the environment or .env and create and delete their own test account. Run them only against a disposable database.

On Windows, an installed Chrome can be used by setting PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH to the executable path before `npm run e2e`. Otherwise install Playwright Chromium as described above.

## Third-party assets

The shared Input, Textarea and Card components are adapted from the shadcn/ui New York v4 registry. Inter is bundled locally under the SIL Open Font License in client/public/fonts/OFL.txt.

