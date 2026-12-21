# Pushback

Pressure-test a chatbot with scripted conversations, then have a person mark each transcript pass or fail.

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS 4, shadcn-style components
- **Auth**: Clerk (Email and optional Google OAuth)
- **Database**: Neon (Serverless PostgreSQL)
- **Hosting**: Vercel

## Limits of this version

- Seven **sample** scenarios, not expert-reviewed. A pass is not a safety certificate.
- Scoring is manual. Data is private per user; there are no shared team workspaces.
- Each scenario must finish within 60 seconds.
- The endpoint check does not defend against DNS rebinding. Invite only trusted users.
- Do not paste real personal or patient data.

## Features

- **Scenario Runner**: Create evaluation runs and execute predefined scenarios against your bot endpoint (or leave it blank to use the built-in test mode).
- **Review Interface**: Inspect run results and review bot responses in a structured dashboard.
- **Authentication & Storage**: Per-user private data secured with Clerk and stored in Neon.

## Project Structure

```text
pushback/
├── app/
│   ├── api/runs/         # API routes for creating and fetching runs
│   ├── runs/[id]/        # Dynamic route for viewing a specific run
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── new-run.tsx       # Form to create a new evaluation run
│   ├── review.tsx        # Scenario review UI
│   └── ui.tsx            # Shared UI components
├── lib/
│   ├── bot.ts            # Bot endpoint communication logic
│   ├── bot.test.ts       # Unit tests for bot logic
│   ├── db.ts             # Neon database client
│   └── scenarios.ts      # Scenario definitions
├── scripts/
│   └── setup-db.mjs      # Database initialization script
├── schema.sql            # PostgreSQL schema
├── .env.example          # Environment variable template
├── DEPLOYMENT.md         # Detailed deployment instructions
└── LICENSE               # License file
```

## Prerequisites

- **Node.js**: v22+
- **Git**
- Free accounts at [Clerk](https://clerk.com), [Neon](https://neon.com), and [Vercel](https://vercel.com) (for deployment)

## Local Development

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your credentials:
   - **Clerk**: Create an application in Clerk, enable Email (and optionally Google), then copy your API keys into `.env`.
   - **Neon**: Create a new project, click **Connect** (keep connection pooling enabled), and copy the connection string into `DATABASE_URL` in `.env`.

3. **Initialize the database:**

   ```bash
   npm run db:setup
   ```

   You should see `Database ready`.

4. **Start the development server:**

   ```bash
   npm run dev
   ```

5. **Run scenarios:**
   Open http://localhost:3000, sign in, create a run, leave the endpoint blank (or provide a public HTTPS OpenAI chat-completions endpoint), and click **Run scenarios**.

## Testing

`npm test` checks the endpoint guard and demo bot.

## Deployment

For step-by-step instructions on deploying a preview-grade app to Vercel or setting up a production environment with a custom domain, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## Troubleshooting

- **Build error about the publishable key**: Ensure your Clerk environment variables are configured in your hosting provider (e.g., Vercel).
- **`relation "runs" does not exist`**: Run `npm run db:setup` against the target database.
- **Bot errors**: Verify that your bot endpoint uses public HTTPS and responds in the OpenAI chat-completions format.

## License

MIT licensed. See the [LICENSE](./LICENSE) file for details.