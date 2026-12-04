# Partner dashboard checklist — exact steps once a host is live

Everything here needs the Partner dashboard (browser) or the Shopify CLI after
`shopify auth login` (also a browser sign-in). Nothing here can be done from
the API. Prepared 2026-12-04. Listing content: SUBMISSION_PACKAGES.md.
URLs: URL_PLAN.md. Env vars: ENV.md.

## Step 0 — hosting prereqs (automatable, no browser)
- [ ] Four services live on the chosen host; `/health` returns 200 on each
      (PO: `/api/config` returns 200).
- [ ] Env vars set per ENV.md (incl. APP_URL/HOST = the new public URLs).
- [ ] Returns: alembic migrations applied (automatic via Docker CMD on Render;
      on Vercel, startup table creation handles it — confirm tables exist).
- [ ] PO: `prisma db push` applied (automatic via Docker CMD on Render).

## Step 1 — app configuration, per app (dashboard or CLI)
CLI route (preferred, applies the toml as the source of truth):
`cd <app dir>` → update `application_url` + `redirect_urls` in
`shopify.app.toml` to the URL_PLAN values → `shopify app deploy`.
Dashboard route: Partner Dashboard → Apps → <app> → Configuration, paste the
same values into App URL and Redirect URLs, save, then create a new app version.

Confirm for EVERY app (this is the setting whose wrong value caused the
Nov 6 review failure — it lives in the dashboard/deployed version, not just
the local toml):
| App | use_legacy_install_flow | Why |
|---|---|---|
| Simple Returns | **true** | code implements the legacy authorization_code flow |
| Agent-Ready Catalog Fixer | **true** | same |
| Agent Channel Manager | **true** | same |
| Simple Purchase Orders | **false** | official @shopify/shopify-app-express library, managed installation + token exchange |

Scopes (unchanged, already in the tomls):
- Returns: read_orders, write_orders, read_returns, write_returns, read_customers, read_products, read_draft_orders, write_draft_orders, read_gift_cards, write_gift_cards
- PO: read_products, read_inventory, write_inventory, read_locations
- Catalog Fixer: read_products, write_products
- Channel Manager: read_products, read_product_listings, write_discounts, read_discounts

Webhook API version in all tomls: 2026-07. Webhook URIs are relative and
follow the App URL automatically.

## Step 2 — install test, per app (browser)
- [ ] Install the app on the dev store `simple-apps-dev.myshopify.com`
      (Apps → <app> → Test on development store, or open
      `<application_url>/auth?shop=simple-apps-dev.myshopify.com` and complete
      the consent click — the one step that cannot be automated).
- [ ] App home renders inside the admin with working controls, no error page.
- [ ] Uninstall + reinstall once; confirm clean state both times.
(Chain already verified server-side 2026-12-03 and re-verified 2026-12-04:
 /auth 302 with correct client_id/scopes, HMAC/state checks, clean 502 on a
 rejected exchange, bad-HMAC webhook 401.)

## Step 3 — resubmit Easy Returns Portal (app 141798)
- [ ] Open the existing submission; confirm every listing field against
      SUBMISSION_PACKAGES.md (the listing already exists — do not recreate).
- [ ] Paste this reviewer response (addresses requirement 2.1.1 and the
      reviewer's note about the OAuth callback 500):
      "Thank you for the review. The 500 error on the OAuth callback has been
      found and fixed. The cause was in the app's install configuration: the
      configuration disagreed with the OAuth flow the app implements, so
      Shopify's token endpoint rejected the exchange during installation. The
      configuration is corrected, the callback now returns a clean error
      instead of an error page if an exchange is ever rejected, and the full
      install flow (install, consent, callback, app home) has been re-tested
      end to end on a development store. The app is live at its App URL and
      ready for re-review."
- [ ] Submit for review.

## Step 4 — first submissions, in queue order, as the org limit frees
Order: Simple Purchase Orders → Agent-Ready Catalog Fixer → Agent Channel Manager.
For each: complete the listing from SUBMISSION_PACKAGES.md → pass Step 2 →
Submit for review. The org reached its submission limit in November; each
resolution (approval or a closed review) frees the next slot — check the
dashboard state before assuming a slot is open.

## Step 5 — after approvals
- [ ] Returns: set the optional production env (EasyPost, SMTP) if real
      labels/emails are wanted; watch the first real installs.
- [ ] All apps: confirm the app's own /privacy and /media/screencast.mp4
      URLs (used by the listings) stay up.
