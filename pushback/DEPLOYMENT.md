# Deployment guide

## Before you start
You need Node 22+, Git, and free accounts at GitHub, clerk.com, neon.com and vercel.com.
- **Vercel Hobby is for non-commercial use only.** Before charging anyone, move to Vercel Pro (paid) or another host.
- **Clerk production needs a domain you own.** `*.vercel.app` only works with Clerk development keys. A domain usually costs money.
- The app code and libraries are open source. Clerk, Neon and Vercel are hosted services with free tiers, and Clerk's and Vercel's services are proprietary.

## A. Development
1. `npm install`
2. Clerk: Create application, choose Email (add Google if you like). Open **API keys** and copy both keys into `.env`.
3. Neon: New project, region Singapore. Click **Connect**, keep connection pooling on, copy the string into `DATABASE_URL` in `.env`.
4. `npm run db:setup` (prints "Database ready").
5. `npm run dev`, then open http://localhost:3000. Sign in, create a run, leave the endpoint blank and click **Run scenarios**.

## B. Deploy to Vercel (preview-grade, free)
1. Create an empty private repo on GitHub, then in this folder:
   `git init && git add . && git commit -m "Pushback" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
   `.env` is git-ignored. Never commit it.
2. Neon: keep the branch in your `.env` for development. Under **Branches**, create one named `production`, choosing schema only if offered, and copy its pooled connection string.
3. Temporarily put that string in `.env`, run `npm run db:setup`, then restore your dev string.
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
