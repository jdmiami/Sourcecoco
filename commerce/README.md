# Source Coco checkout

The film, order controls and dispatch board are deployed from the static preview branch. The customer follows the same film regardless of quantity. This repository holds their source and the Cloudflare Worker. The same Worker serves the public site (`site.mjs`), the browser-facing API at `/api/commerce` (`gateway.mjs`), sign-in emails through Gmail (`mail.mjs`) and the order API. Films and sounds are in the R2 bucket `source-coco-media`. `api/` and `lib/` are the previous Vercel gateway, kept until that host is retired. Square sends signed webhooks directly to the Worker. D1 is the delivery and billing ledger. Square is the payment system of record.

## Local verification

Use Node 22.13 or newer and esbuild. Run these from the root.

```sh
node commerce/test.mjs
node commerce/schedule.test.mjs
node --test commerce/gateway.test.cjs commerce/site.test.mjs
node source/run-tests.cjs
esbuild source/app.js --bundle --minify --outfile=bundle.js
esbuild source/manage.js --bundle --minify --outfile=desk.js
esbuild commerce/worker.mjs --bundle --minify --format=esm --outfile=/tmp/commerce-worker.mjs
```

The commerce tests use temporary in-memory SQLite and intercept Square HTTP calls. They exercise 48 prices, simultaneous holds, one-shot and recurring orders, capacity, DST, expired holds, refunds, declines, signatures, duplicate callbacks and a lost charge response. They do not require a real card.

## Billing and availability

* A single order costs $100 per 64 oz jar. Elite Reserve costs $350 per jar for four weekly deliveries. Each delivery includes the selected number of jars. Fresh meat adds one 8 oz portion per stop for $50, so four weekly deliveries add $200 regardless of jar count. Prices are stored in integer US cents.
* The first payment is taken at checkout. Square does not offer a native 28-day subscription cadence. A Worker cron runs every ten minutes and creates at most one Square order and charge for each cycle using a saved Square card and a stable idempotency key. Renewal dates advance by 28 Miami calendar days from authorization. A date becomes due at midnight in Miami. Renewals require the recorded terms version. The scheduled task never charges a canceled series. A decline stops future billing. Investigate a pending payment in Square before retrying or refunding.
* A customer may cancel future billing at the personal link in the receipt, under My deliveries. Already paid deliveries remain scheduled. The unguessable link is a bearer credential. Keep it private. The browser stores the latest link in session storage for recovery in that tab. The user can open it from Journal. Card numbers and CVVs stay within Square.
* Dispatch limits live in `rules.mjs`: three deliveries a day (`dayCap`), one per window (`windowCap`), shared among the five zones, fourteen upcoming dates, and an 8 PM cutoff for next-day scheduling in Miami. Both limits are checked inside the booking INSERT. Confirm service ZIPs and cutoff with operations. A hold lasts ten minutes. A paid weekly service blocks the same weekday and window indefinitely while active. A staff move affects just one stop and gives its old place back for that date only. A weekly customer keeps the same window in every other week. Bookings made under an older, higher limit stay in place and their day takes no more.
* Dispatch uses `/dispatch.html`. **Calendar** shows two weeks with the count out of three for each day. **Close day** stops new bookings on a day off, including weekly plans with one of their first four deliveries on it. Stops already booked stay until staff move them. A later week of an existing plan can still fall on a closed day, and the calendar flags it. U.S. federal holidays and December 24 are closed every year without any action (`holiday()` in `rules.mjs`). **Reopen day** opens one of them. Changes are rows in `reservations` with the state `closed` or `open`, so no database migration is needed. For a delivery, pick the date, check address and order details, schedule, mark progress, record jar returns or move a stop. **Refund** shows the amount before anything is sent. A single order is refunded in full, delivered or not. A weekly bill refunds its unused deliveries, plus the latest delivery if the customer is unhappy with it, at a quarter of the bill each. The remaining deliveries on that bill are canceled. `bills.refund` holds the agreed cents while Square works, then `cents:refund id`. Stop recurring billing first. **Check refund** repeats the same request with the same key, so it cannot refund twice. Verify exceptions and unresolved email notices. No SMS service is connected.

## Environments

Use separate D1 databases, gateway keys, staff keys, webhook signatures and Square credentials per environment. Never repoint the fixture database at a real seller. Keep merchant secrets out of the repository, static files and client code.

1. For a new environment create a D1 database, apply `schema.sql`, and bind it to the Worker as `DB`. Deploy the ESM bundle with the ten-minute cron `*/10 * * * *`. Set two independent, high-entropy secrets `GATEWAY_KEY` and `ADMIN_KEY`. Set `SQUARE_ENV` to `sandbox` or `production`.
2. In Square Developer, use the application and location for the same environment. Bind `SQUARE_APPLICATION_ID`, `SQUARE_LOCATION_ID`, `SQUARE_ACCESS_TOKEN` and `SQUARE_WEBHOOK_SIGNATURE_KEY`. Subscribe to payment.created, payment.updated, refund.created and refund.updated. Set `SQUARE_WEBHOOK_URL` to the exact HTTPS notification URL ending in `/api/square/webhook`. Configure Apple Pay for the customer hostname in Square. Card verification and eligible one-time Apple Pay use the Web Payments SDK. Recurring orders require a card on file.
3. For Vercel set `COMMERCE_MODE` to `sandbox` in the dedicated sandbox preview and `production` in production. Set `COMMERCE_API` to the matching HTTPS Worker URL ending in `/api/` and `SOURCE_GATEWAY` to its gateway key. Supply the separate staff key in the dispatch UI. For a fixture preview only, omit COMMERCE_API and set preview-only SOURCE_TEST_GATEWAY and SOURCE_TEST_OPS. That preview can manipulate sample orders. Use fictitious data. The fixture overwrites names, phones, addresses and emails on payment. It does not charge, deliver or email.
4. Production uses `SQUARE_PRICING=catalog`. Bind `SQUARE_SINGLE`, `SQUARE_FOUR` and `SQUARE_MEAT` to the new Miami variation IDs, and `SQUARE_INCLUSIVE_TAX` to the dedicated 7% inclusive Square tax ID. Attach the tax to each of these three items. The checkout checks each line, its included tax and the total on both calculation and order creation. If the loaded prices or tax change, checkout stops before the payment call. The charge is $100 for a single jar or $350 per jar for four weekly deliveries, plus $50 for meat per delivery. The customer pays the displayed total.
5. Configure verified transactional mail via `RESEND_API_KEY`, `MAIL_FROM` and `SITE` (public HTTPS origin without a trailing slash). Confirm that authorizations, delivery details, renewal dates and cancellation links reach the recipient. Production mode also requires `TAX_CONFIRMED=yes` and `LIVE_ENABLED=yes`, no TEST_ONLY flag and a dedicated production deployment. Keep the film preview separate from the public store until these checks pass.

## Publishing on Cloudflare

`wrangler.jsonc` records the Worker, its bindings and routes. `node commerce/pack.mjs <site checkout> dist` makes `dist/public` (static assets) and `dist/media.json` (files for R2, with checksums). Upload new or changed media first, then the Worker with its assets. Keep existing variables and secrets. Apply `counts.sql` once: it holds a daily number per order step and no visitor details.

Set `GMAIL_USER` and `GMAIL_APP_PASSWORD` as Worker secrets to turn on sign-in codes. Sign-in stays hidden without them. `/api/square/webhook` and the order API answer only on the workers.dev address.
