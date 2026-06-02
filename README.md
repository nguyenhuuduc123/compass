# Project Of Me

Next.js application built with App Router, TypeScript, Tailwind CSS, next-intl, Drizzle ORM, and PGlite for local development.

## Requirements

- Node.js 24+
- npm 11+

## Getting Started

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

The development command starts:

- Next.js dev server
- Local PGlite database server
- Database migrations before the app starts

## Useful Commands

```bash
npm run dev
npm run build-local
npm run build:staging
npm run build
npm run start
npm run check:types
npm run lint
npm run lint:fix
npm run test
npm run test:e2e
npm run db:generate
npm run db:migrate
npm run db:migrate:staging
npm run db:studio
```

## Project Structure

```text
src/app          App Router pages, layouts, and API routes
src/components   Shared UI components
src/libs         Shared app libraries and configuration
src/locales      Translation files
src/models       Database schema
src/templates    Page/layout templates
src/utils        Utility functions
src/validations  Zod validation schemas
migrations       Drizzle migration files
public           Static assets
```

## Database

The local database uses PGlite.

Schema lives in:

```text
src/models/Schema.ts
```

After changing the schema, generate a migration:

```bash
npm run db:generate
```

Apply migrations:

```bash
npm run db:migrate
```

## Internationalization

Translations live in:

```text
src/locales/en.json
src/locales/fr.json
```

Routing and navigation helpers live in:

```text
src/libs/I18n.ts
src/libs/I18nRouting.ts
src/libs/I18nNavigation.ts
```

## Local Debug Tools

Spotlight by Sentry is available but not started by default:

```bash
npm run dev:spotlight
```

It opens at:

```text
http://localhost:8969
```

## Environments

Local development uses:

```text
.env
.env.local
```

Staging uses:

```text
.env.staging
.env.staging.local
```

Production uses:

```text
.env.production
.env.production.local
```

Never commit real secrets. Keep local secrets in `*.local` files and CI secrets in GitHub Environments.

## CI/CD

GitHub Actions are configured in:

```text
.github/workflows/CI.yml
.github/workflows/deploy-staging.yml
```

CI runs on pull requests and pushes to `main` or `staging`.

Staging deploy runs on pushes to the `staging` branch or from manual `workflow_dispatch`.

Create a GitHub Environment named `staging` and configure:

```text
Variables:
STAGING_URL
STAGING_DEPLOY_COMMAND

Secrets:
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
CLERK_SECRET_KEY
DATABASE_URL
```

`STAGING_DEPLOY_COMMAND` is where the actual hosting command goes. For example, this can call a Vercel deploy command, SSH deploy script, Docker deploy command, or webhook command depending on where staging is hosted.
