# Deployment guide

## Before you start
You need Node 22+, Git, and free accounts at GitHub, clerk.com, neon.com and vercel.com.
- **Vercel Hobby is for non-commercial use only.** Before charging anyone, move to Vercel Pro (paid) or another host.
- **Clerk production needs a domain you own.** `*.vercel.app` only works with Clerk development keys. A domain usually costs money.
- The app code and libraries are open source. Clerk, Neon and Vercel are hosted services with free tiers, and Clerk's and Vercel's services are proprietary.

## Create the database tables (do this once per Neon branch)
The app does not create tables by itself. The easiest way:
1. Neon console > your project > **SQL Editor**.
2. Check the **branch** and database shown at the top. Tables exist only on the branch where you create them, so repeat this for your `production` branch.
3. Paste the script below and click **Run**.
4. Open **Tables** in the sidebar and refresh. You should see `runs`.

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

The same script is in `schema.sql`, and `npm run db:setup` runs it for the database in your `.env`. The script is safe to run twice.

## A. Development
1. `npm install`
2. Clerk: Create application, choose Email (add Google if you like). Open **API keys** and copy both keys into `.env`.
3. Neon: New project, region Singapore. Click **Connect**, keep connection pooling on, copy the string into `DATABASE_URL` in `.env`.
4. Create the tables using the section above, or run `npm run db:setup` (prints "Database ready").
5. `npm run dev`, then open http://localhost:3000. Sign in, create a run, leave the endpoint blank and click **Run scenarios**.

## B. Deploy to Vercel (preview-grade, free)
1. Create an empty private repo on GitHub, then in this folder:
   `git init && git add . && git commit -m "Pushback" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
   `.env` is git-ignored. Never commit it.
2. Neon: keep the branch in your `.env` for development. Under **Branches**, create one named `production`, choosing schema only if offered, and copy its pooled connection string.
3. Create the tables on the `production` branch with the SQL Editor (select that branch first).
4. Vercel: **Add New > Project**, import the repo (Next.js is detected).
5. Under Environment Variables add the three names from `.env.example`: your Clerk **development** keys and the Neon **production** string.
6. Deploy. Test on the `vercel.app` URL. Use test data only.

## C. Real production (your own domain)
1. Vercel: Project > Settings > Domains, add your domain and set the DNS records shown.
2. Clerk: switch the instance toggle to **Create production instance**, enter the domain, add the DNS records Clerk lists, and wait for all checks to pass.
3. If you use Google sign-in, add your own Google OAuth credentials in Clerk.
4. Vercel: Settings > Environment Variables. For **Production** only, replace the Clerk keys with `pk_live_…` and `sk_live_…`. Keep test keys for Preview and Development.
5. **Redeploy** (public keys are baked in at build time).
6. Decide who may sign up. In Clerk, restrict sign-ups (Restrictions) while piloting.

## Troubleshooting
- Build error about the publishable key: the Clerk variables are missing in Vercel.
- `relation "runs" does not exist`: run `db:setup` against that database.
- Bot errors: the endpoint must be public HTTPS and reply in OpenAI chat-completions format.

## Updating the live site
Push to `main` on GitHub and Vercel rebuilds automatically. Changing an environment variable needs a **Redeploy** from the Deployments tab.

## No-login simulator
`/chat` works without sign-in, a database or any API key. Use it to demo the idea.
