# Submission packages — listing content per app, verified against the code

Full listing copy (long description, features, FAQ) lives in each app's
`LISTING.md` — paste from there. This file is the per-app checklist of every
field the dashboard asks for, with prices verified against the billing code
on 2026-12-04. `<APP_URL>` = the live URL from URL_PLAN.md.

Common to all four:
- Privacy policy URL: `<APP_URL>/privacy` (served by the app itself)
- Screencast: `<APP_URL>/media/screencast.mp4` (served by the app itself)
- Support email: **not set anywhere in the repo.** Dashboard field — use the
  Partner account email (av3kabra@gmail.com) unless Avi designates another
  address. Entered at submission time; not a code blocker.

## 1. Simple Returns — RESUBMISSION (existing listing)
- Dashboard listing name: **Easy Returns Portal** (app 141798, submitted under
  this name on 2026-11-06). Keep it for the resubmission; the LISTING.md draft
  name "Simple Returns & Exchanges" is the in-app name. Renaming the listing
  is optional and separate — do not rename mid-review.
- Tagline: "Easy returns, no per-return fees"
- Pricing (verified vs `simple-returns/app/billing.py`): Starter $12/mo
  (up to 50 returns/mo), Growth $24/mo (unlimited), 14-day free trial on both.
- Icon: `assets/media-generation-returns-icon-1200-0-68ac2ab0-28e0-49a8-828b-90a261f21327-1200.png`
- Screenshots (1600x900, in `assets/screenshots/`): returns-dashboard, returns-settings, returns-billing
- Reviewer response text: PARTNER_DASHBOARD_CHECKLIST.md, Step 3.

## 2. Simple Purchase Orders — first submission
- Listing name: **Simple Purchase Orders & Stock Alerts**
- Tagline: "Purchase orders, minus the spreadsheet"
- Pricing (verified vs `simple-purchase-orders/src/lib/plans.ts`): Free $0
  (up to 50 SKUs), Starter $9/mo (up to 200 SKUs), Growth $19/mo (unlimited
  SKUs), 14-day free trial on paid plans. LISTING.md was updated 2026-12-04
  to add the Free tier (the code always had three tiers).
- Icon: `assets/media-generation-po-icon-1200-0-5b96de71-8f23-4001-b5bf-b336d4706c97-1200.png`
- Screenshots: po-dashboard, po-purchase-orders, po-suppliers (1600x900)

## 3. Agent-Ready Catalog Fixer — first submission
- Listing name: **Agent-Ready Catalog Fixer**
- Tagline: "Get found by AI shopping agents"
- Pricing (verified vs `agent-catalog-fixer/app/billing.py`): Free $0
  (audit up to 25 products), Pro $19/mo (unlimited), 14-day free trial on Pro.
- Icon: `assets/agent-catalog-fixer-icon-1200.png`
- Screenshots: cf-audit, cf-dashboard, cf-billing (1600x900)

## 4. Agent Channel Manager — first submission
- Listing name: **Agent Channel Manager**
- Tagline: "Control what AI agents sell"
- Pricing (verified vs `agent-channel-manager/app/billing.py`): Free $0
  (10 visibility rules, 2 pricing rules, 1 agent-only promotion), Pro $19/mo
  (unlimited), 14-day free trial on Pro.
- Icon: `assets/agent-channel-manager-icon-1200.png`
- Screenshots: cm-dashboard, cm-simulator, cm-billing (1600x900)
