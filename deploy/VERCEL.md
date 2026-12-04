# Vercel readiness (fallback host, behind Render)

Vercel Hobby is $0 and card-free, but deploying needs Avi's one-time sign-in
(connector OAuth or CLI token). Config below is prepared so the deploy is
mechanical once signed in. Prepared 2026-12-04.

## Python apps (Returns, Catalog Fixer, Channel Manager): READY
Committed per app:
- `api/index.py` — entrypoint that puts the project root on `sys.path` and
  exports the FastAPI `app` from `app.main`. Import-verified locally with each
  app's venv on 2026-12-04.
- `vercel.json` — rewrites all routes to the entrypoint, `maxDuration: 60`
  (Hobby ceiling), and a buildCommand that reassembles the media binaries
  from `media-b64/` chunks into `app/static/` (same trick as the Dockerfiles;
  the GitHub repo stores media as base64 text only).
- `requirements.txt` at each app root is picked up by the Python runtime.

Deploy per app: `vercel link` (project name = app dir) → set env vars from
ENV.md → `vercel deploy --prod`. URLs: URL_PLAN.md.

Caveats:
- Returns: do NOT set SKIP_AUTO_CREATE_TABLES on Vercel (no Docker CMD runs
  alembic there). DATABASE_URL = Neon (ENV.md).
- Catalog Fixer / Channel Manager: SQLite lives on an ephemeral serverless
  filesystem — shop tokens do not persist across invocations reliably. Fine
  for a review install on the dev store; not for real merchants. Render's
  Docker path has the same disk caveat but keeps one long-lived process,
  which is why Render stays primary.
- Hobby functions are stateless and scale to zero; cold starts apply.

## Simple Purchase Orders: NOT serverless-ready (adapter refactor required)
PO's `src/index.ts` calls `app.listen(...)` at module top level, starts a
digest scheduler, and fires webhook registration on boot — none of which a
serverless function can do. Before PO can deploy to Vercel:
1. Extract the Express app into `src/app.ts` exporting `app` (no listen, no
   scheduler).
2. Guard `app.listen`, `startDigestScheduler`, and `ensureWebhooksRegistered`
   behind `if (!process.env.VERCEL)` in `src/index.ts`.
3. Add `api/index.ts` at the app root: `import app from '../src/app.js'; export default app;`
4. vercel.json buildCommand: `npx prisma generate && npm run build && npm --prefix web run build` (verify exact web build wiring against package.json scripts).
5. Boot-verify locally (needs a reachable Postgres — the sandbox cannot; use
   the Neon DB from a network that can reach port 5432) and re-run vitest.
Until that refactor is done and verified, PO deploys only via Docker hosts
(Render primary). Do not write a vercel.json for PO before step 5 passes —
a config that cannot boot helps no one.
