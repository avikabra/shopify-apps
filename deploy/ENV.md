# Deployment env var lists (per app)

Secret VALUES are never in this repo. They live in `~/.jarvis-secrets/railway-env-inventory.json`
(keys `returns`, `po`, `cf`, `cm`) and `~/.jarvis-secrets/neon-shopify.json` (Neon).
Set them on the host at service-creation time. Prepared 2026-12-04.

WARNING: the `DATABASE_URL` values inside the Railway inventory point at
`postgres.railway.internal` — a dead Railway-only host. Do NOT use them.
Both database apps use the existing Neon database instead (see below).

## simple-returns
| Var | Value / source |
|---|---|
| SHOPIFY_API_KEY | inventory `returns` |
| SHOPIFY_API_SECRET | inventory `returns` |
| ENCRYPTION_KEY | inventory `returns` |
| SHOPIFY_CLIENT_MODE | `real` |
| APP_URL | the app's public URL on the chosen host (see URL_PLAN.md) |
| DATABASE_URL | Neon pooled URL from `neon-shopify.json`, with `?options=-csearch_path%3Dreturns` appended (schema `returns` in the shared `neondb`). Verify on first boot; fallback is a dedicated database in the same Neon project (console step). |
| SKIP_AUTO_CREATE_TABLES | `1` on Docker hosts (the Dockerfile CMD runs `alembic upgrade head` first). Leave UNSET on Vercel (no CMD there; startup table creation must stay on). |
| Optional | `SHIPPING_PROVIDER=real` + `EASYPOST_API_KEY`; `EMAIL_PROVIDER=smtp` + `SMTP_HOST`/`SMTP_USERNAME`/`SMTP_PASSWORD`. Defaults (mock shipping, console email) are safe for review. |

## simple-purchase-orders
| Var | Value / source |
|---|---|
| SHOPIFY_API_KEY | inventory `po` |
| SHOPIFY_API_SECRET | inventory `po` |
| DATABASE_URL | Neon pooled URL from `neon-shopify.json`, with the Prisma schema param added: `?schema=po` (or `&schema=po` if the URL already has query params). Dockerfile CMD runs `prisma db push` at startup. |
| HOST | the app's public URL on the chosen host (see URL_PLAN.md) |
| PORT | provided by the host (app defaults to 3000) |
| DEBUG_KEY | **DO NOT SET.** It was a debug backdoor in the old Railway deployment and is deliberately dropped. |

## agent-catalog-fixer
| Var | Value / source |
|---|---|
| SHOPIFY_API_KEY | inventory `cf` |
| SHOPIFY_API_SECRET | inventory `cf` |
| ENCRYPTION_KEY | inventory `cf` |
| SHOPIFY_CLIENT_MODE | `real` |
| APP_URL | the app's public URL on the chosen host (see URL_PLAN.md) |
| DATABASE_URL | none — SQLite on local disk. On ephemeral host disks, stored shop tokens reset on redeploy/restart. Acceptable for review; revisit before real merchant traffic. |

## agent-channel-manager
| Var | Value / source |
|---|---|
| SHOPIFY_API_KEY | inventory `cm` |
| SHOPIFY_API_SECRET | inventory `cm` |
| ENCRYPTION_KEY | inventory `cm` |
| SHOPIFY_CLIENT_MODE | `real` |
| APP_URL | the app's public URL on the chosen host (see URL_PLAN.md) |
| DATABASE_URL | none — SQLite on local disk; same ephemeral-disk caveat as Catalog Fixer. |
