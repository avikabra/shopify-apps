# URL plan — application_url and redirect_urls per app, per host

Rule: the `shopify.app.toml` files keep their current (dead Railway) URLs until
the chosen host's URLs actually answer. Then the toml values below AND the
Partner dashboard values are updated in the same pass (see
PARTNER_DASHBOARD_CHECKLIST.md). Prepared 2026-12-04.

## Primary: Render (service name = app dir → predictable onrender.com URL)

| App | application_url | redirect_urls |
|---|---|---|
| Simple Returns | `https://simple-returns.onrender.com` | `https://simple-returns.onrender.com/auth/callback` |
| Simple Purchase Orders | `https://simple-purchase-orders.onrender.com` | `https://simple-purchase-orders.onrender.com/api/auth/callback` |
| Agent-Ready Catalog Fixer | `https://agent-catalog-fixer.onrender.com` | `https://agent-catalog-fixer.onrender.com/auth/callback` |
| Agent Channel Manager | `https://agent-channel-manager.onrender.com` | `https://agent-channel-manager.onrender.com/auth/callback` |

Service settings per app: repo `https://github.com/avikabra/shopify-apps`, branch
`main`, rootDir = app dir, env docker, plan free, region virginia,
healthCheckPath `/health` (PO: `/api/config` — it has no /health route).
Full specs: each app dir's `render.yaml`. Env vars: ENV.md.

## Fallback: Vercel (project name = app dir → predictable vercel.app URL)

Same paths as the table above, on `https://<app-dir>.vercel.app`
(e.g. `https://simple-returns.vercel.app`, redirect
`https://simple-returns.vercel.app/auth/callback`; PO redirect keeps
`/api/auth/callback`). Readiness and caveats: VERCEL.md.

## Fallback: Hugging Face Spaces

URL shape `https://<hf-user>-<space-name>.hf.space` — cannot be predicted until
the account exists. Same paths as the table above.

## Notes
- Webhook URIs in the tomls are relative paths, so they follow application_url
  automatically on every host. No webhook changes are needed for a host move.
- Privacy policy URL for every listing: `<application_url>/privacy`.
- Screencast URL for every listing: `<application_url>/media/screencast.mp4`
  (the apps serve it themselves, so it never expires).
