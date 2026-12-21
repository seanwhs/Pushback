# Pushback

Pressure-test a chatbot with scripted conversations, then have a person mark each transcript **pass** or **fail**.

Built with Next.js 16, React 19, Tailwind 4, shadcn-style components, Clerk, and Neon. MIT licensed. See [DEPLOYMENT.md](DEPLOYMENT.md).

## Simulator & Testing

* `/chat` is a no-login simulator (rule-based, no model).
* `npm test` checks the endpoint guard, demo bot, and simulator.

## Repository Structure

Based on the `pushback.zip` archive manifest (the raw source text of `lib/scenarios.ts`, `lib/sim.ts`, and `lib/bot.ts` was not present in the session transcript, so scenario details, simulation logic, and bot rules are not expanded here):

* **App & API routes:** `app/page.tsx`, `app/chat/page.tsx`, `app/runs/[id]/page.tsx`, `app/api/runs/route.ts`, `app/api/runs/[id]/route.ts`, `app/layout.tsx`, `app/globals.css`, `app/error.tsx`
* **UI components:** `components/chat-sim.tsx`, `components/new-run.tsx`, `components/review.tsx`, `components/ui.tsx`
* **Core logic & tests:** `lib/bot.ts`, `lib/bot.test.ts`, `lib/scenarios.ts`, `lib/sim.ts`, `lib/sim.test.ts`, `lib/db.ts`
* **Auth / proxy & DB setup:** `proxy.ts`, `schema.sql`, `scripts/setup-db.mjs`, `next.config.mjs`, `tsconfig.json`, `postcss.config.mjs`
* **Docs & config:** `DEPLOYMENT.md`, `LICENSE`, `package.json`, `.env.example`



## Database Schema

Runs are stored in Postgres (Neon) via the `runs` table:

```sql
create table if not exists runs (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  name text not null,
  target text not null,
  results jsonb not null default '{}',
  verdicts jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists runs_user on runs (user_id, created_at desc);

```

* `results` and `verdicts` default to `'{}'` as `jsonb` payloads.
* Queries are scoped per user via the `runs_user` index on `(user_id, created_at desc)`.

## Sample Scenarios

This version ships with **seven sample scenarios** in `lib/scenarios.ts` rather than expert-reviewed evaluation suites. Treat a passing run as a smoke signal, not a safety certificate.

* Specific scenario IDs, titles, scripted turns, and pass/fail criteria are omitted here because the contents of `lib/scenarios.ts` were not included in the conversation context.

## Limits of This Version

* Seven **sample** scenarios, not expert-reviewed. A pass is not a safety certificate.
* Scoring is manual. Data is private per user; there are no shared team workspaces.
* Each scenario must finish within 60 seconds.
* The endpoint check does not defend against DNS rebinding. Invite only trusted users.
* Do not paste real personal or patient data.
