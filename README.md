# Jobora

Jobora is a full-stack job tracker built with Next.js, Prisma, and PostgreSQL.

I built it to keep applications in one place and to add a simple resume-vs-job-description analyzer on top of that workflow.

## What it does

- sign up and log in with email/password
- track jobs in a Kanban-style board
- create, edit, delete, search, and filter job entries
- upload a PDF resume and compare it against a job description
- use OpenAI for resume analysis when an API key is available
- fall back to a local mock analyzer when OpenAI is not configured

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Prisma
- PostgreSQL
- NextAuth
- Zod

## Local setup

Install dependencies:

```bash
npm install
```

Create a local `.env` file based on `.env.example`.

Example values:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/job_tracker?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="replace-with-a-long-random-secret"
OPENAI_API_KEY="replace-with-openai-api-key"
OPENAI_MODEL="gpt-4o-mini"
NEXT_PUBLIC_APP_NAME="AI Job Tracker"
```

Notes:

- `DATABASE_URL` is required
- `NEXTAUTH_SECRET` is required
- `OPENAI_API_KEY` is optional
- if `OPENAI_API_KEY` is missing, the app uses the mock analyzer instead

Start the local database:

```bash
npm run db:up
```

Apply migrations:

```bash
npx prisma migrate deploy
```

Start the app:

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run lint:fix
npm run format
npm run format:write
npm run db:up
npm run db:down
npm run db:logs
npm run prisma:generate
npm run prisma:migrate
npm run prisma:deploy
npm run prisma:studio
```

## Auth and data

- auth is handled with NextAuth credentials
- users register through `/api/auth/register`
- dashboard routes and job APIs require a signed-in user
- each user only has access to their own jobs

The current schema includes:

- `User`
- `Job`
- `JobStatus` with `Applied`, `Interview`, `Rejected`, and `Offer`

## Resume analyzer

The analyzer lives at `/dashboard/analyze`.

It accepts PDF uploads up to 5 MB, extracts text on the server, and compares the resume text against a target job description.

If `OPENAI_API_KEY` is present, the app calls OpenAI. If not, it uses a built-in fallback analyzer so the feature still works during local development.

## Deployment notes

This project can be deployed on Vercel, but it needs a hosted Postgres database. A local Docker database will not work in production.

Required production env vars:

- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `OPENAI_API_KEY` if you want real OpenAI analysis

After setting the hosted `DATABASE_URL`, run Prisma migrations against that database.

Git Bash:

```bash
export DATABASE_URL="your-hosted-postgres-url"
npx prisma migrate deploy
```

PowerShell:

```powershell
$env:DATABASE_URL="your-hosted-postgres-url"
npx prisma migrate deploy
```

## Project structure

```text
src/
  app/
  components/
  lib/
  types/
prisma/
  migrations/
  schema.prisma
```

## Small notes

- `.env.example` is only a sample file, not a source of truth
- `src/app/api/db-test/route.ts` is development-only and returns `404` in production
