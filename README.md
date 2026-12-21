# Pushback
Pressure-test a chatbot with scripted conversations, then have a person mark each transcript pass or fail.
Next.js 16, React 19, Tailwind 4, shadcn-style components, Clerk, Neon. MIT licensed. See DEPLOYMENT.md.

Limits of this version:
- Seven **sample** scenarios, not expert-reviewed. A pass is not a safety certificate.
- Scoring is manual. Data is private per user; there are no shared team workspaces.
- Each scenario must finish within 60 seconds.
- The endpoint check does not defend against DNS rebinding. Invite only trusted users.
- Do not paste real personal or patient data.

The `/chat` page is a no-login simulator (rule-based, no model). `npm test` checks the endpoint guard, demo bot and simulator.
