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

## Simple Purchase Orders: adapter refactor DONE 2026-12-04 (deploy still needs Avi's sign-in)
PO's `src/index.ts` used to call `app.listen(...)` at module top level, start a
digest scheduler, and fire webhook registration on boot — none of which a
serverless function can do. The refactor required before PO could deploy to
Vercel is now done and committed:
1. ✅ Express app extracted into `src/app.ts` exporting `app` (default) and
   `mockMode` (named); no listen, no scheduler in that module.
2. ✅ `app.listen`, `startDigestScheduler`, and `ensureWebhooksRegistered`
   guarded behind `if (!process.env.VERCEL)` in `src/index.ts`.
3. ✅ `api/index.ts` at the app root: `import app from '../src/app.js'; export default app;`
4. ✅ vercel.json buildCommand: `npx prisma generate && npm run build && npm run build:web`
   (web wiring verified against package.json: the root `build:web` script is
   `npm --prefix web install && npm --prefix web run build` — the install step
   is required because web/node_modules is not tracked in git). vercel.json
   also mirrors the Python apps: rewrites all routes to /api/index.ts,
   maxDuration 60.
5. ⚠️ Partially verified: vitest 68/68 green; `tsc` build clean; mock-mode
   boot serves /api/config, /privacy, / with scheduler + listen; VERCEL=1
   import of dist/index.js does not listen; api/index.ts exports a working
   Express app. Real-mode boot reaches listening and serves /api/config, but
   Prisma cannot complete a TLS handshake to Neon from the Link sandbox
   ("server does not support TLS" — the sandbox proxy breaks Postgres TLS),
   so DB-backed paths (session storage, webhook registration) are unverified
   until a boot from a network that can reach Neon directly. DEBUG_KEY was
   not set anywhere.
PO is now Vercel-ready pending that one DB-backed boot verification and
Avi's Vercel sign-in. Render (Docker) remains the primary path.
