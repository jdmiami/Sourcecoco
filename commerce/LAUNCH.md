# Source Coco · Square connection

The film checkout has two independent environments. The existing storefront and invitation-only checkout continue to operate separately. Never send access tokens, webhook signature keys, staff keys or screenshots of credentials in a message. Do not commit them to this repository.

## 1 · Optional Square Sandbox setup

Open the Source Coco application in [Square Developer](https://developer.squareup.com/apps) and select **Sandbox**. In [Cloudflare](https://dash.cloudflare.com), open **Workers & Pages → source-coco-film-sandbox → Settings → Variables and Secrets**. Use **Add** and choose **Secret** to set `SQUARE_ACCESS_TOKEN` from the Sandbox credentials for the test seller, then deploy. With that token, the Worker can be provisioned to check the application ID, look up the Sandbox location and register a webhook. If multiple test locations are active, confirm the intended one. Never reuse the production access token here.

### Manual setup reference

The following table lists the completed settings. Skip any values already provisioned.

| Worker setting | Where to find its value in Square |
|---|---|
| `SQUARE_APPLICATION_ID` | Credentials → Sandbox Application ID |
| `SQUARE_LOCATION_ID` | Locations → Location ID for the Sandbox test seller |
| `SQUARE_ACCESS_TOKEN` | Credentials → Sandbox Access Token for the same seller |
| `SQUARE_WEBHOOK_SIGNATURE_KEY` | Webhooks → Subscriptions → the new Sandbox subscription's signature key |

If setting up manually, check for an existing subscription with this URL before creating one in the selected Square application. Use the four events below and this exact notification URL, with no trailing slash.

```
https://source-coco-film-sandbox.jdmiami.workers.dev/api/square/webhook
```

* `payment.created`
* `payment.updated`
* `refund.created`
* `refund.updated`

Save and deploy the changes in Cloudflare. Keep the current `GATEWAY_KEY` and database binding. Leave `TEST_ONLY` enabled. To use the staff dispatch board in Sandbox, save an independent random password of at least 32 characters as the `ADMIN_KEY` secret and keep it in your password manager.

## 2 · Check the private build

Use test cards from [Square Sandbox](https://developer.squareup.com/docs/devtools/sandbox/payments). Check the denied transaction, a successful one-time checkout, the first stored-card charge and a refund. Verify the matching order and webhook in Square, and the scheduled dates on the dispatch board. Confirm the cancellation link retains paid dates and stops future billing. Test browser language selection and both voices. Apple Pay is available only for one-time purchases on eligible devices with [domain registration](https://developer.squareup.com/docs/web-payments/apple-pay) in Square. The merchant must accept Apple's terms. The association file must be accessible at the registered domain without a login or redirect.

## 3 · Prepare live payments

The **source-coco-film-production** Worker has the verified application and Miami location IDs and the encrypted `SQUARE_ACCESS_TOKEN` and `SQUARE_WEBHOOK_SIGNATURE_KEY`. The production webhook subscription is active for the four events above. Square test notifications returned HTTP 200 for all four types. A request with an invalid signature returned HTTP 403. These tests do not create orders or verify an actual charge. Do not duplicate the subscription.

```
https://source-coco-film-production.jdmiami.workers.dev/api/square/webhook
```

Use a fresh `ADMIN_KEY` secret for dispatch. With `RECEIPT_MODE=portal`, customers can save receipts and cancellation links in My deliveries. They can recover access at /manage.html with the 27-character batch code and their checkout email. To switch to automatic email, configure `RESEND_API_KEY` and a verified sender address in `MAIL_FROM` and remove the portal setting after testing. Past portal receipts are not queued for email. Confirm the customer hostname in `SITE` before sending receipts. The configured public origin is `https://www.sourcecoco.com`. Verify Apple Pay domain registration on that host.

Verify the 7% inclusive tax on all three film catalog items, the service ZIP codes, the limit of three deliveries a day, one per window, across all five zones and the 8 PM Miami cutoff. Keep `LIVE_ENABLED=no` until portal recovery or email delivery and production settings are verified. Set `TAX_CONFIRMED=yes` only after checking tax treatment.

## 4 · Release

The release branch is `release/square-film` on the Vercel project `source-coco-interactive`. The public film and checkout should go live together. Confirm the production endpoint returns production mode and that a private browser can load the film, select a real slot and see the correct checkout total. Release the test hold. Do not run a live card charge for this check. The preview with simulated payments must never be promoted.

## 5 · Production checks

Use the film at www.sourcecoco.com. Open /dispatch.html with the staff key to see scheduled deliveries by Miami date and review exceptions. Rotate the staff key by replacing the ADMIN_KEY secret on the production Worker. A rotation signs out existing dispatch clients. Retain the old Square storefront until the cutover has been confirmed. The DNS rollback is a DNS-only CNAME from www to sourcecoco.com. Preserve receipt and cancellation access when servicing any paid orders.

The live item SKUs are SC-FILM-64, SC-FILM-4X64 and SC-FILM-MEAT-8. Square applies 7% inclusive tax at the item level. Two weekly jars with meat cost $900 every four weeks. Never add the 7% a second time.

## 6 · Wallets, invoice collection and handoff

For Apple Pay, check the merchant association file against the current Square file. The authorized merchant can open /dispatch.html, enter the staff key and use the Apple Pay section to review and accept the terms for www.sourcecoco.com. Confirm VERIFIED and test on an eligible device. Treat PENDING as incomplete. Domain registration uses Square's production RegisterDomain API. Never put the staff key or payment tokens in a URL.

Single Harvest customers can use an eligible wallet, card, Source Coco gift card covering the order, or an emailed Square invoice. Payment methods are initialized independently. Cash App uses Square's redirect back to the same browser, with a temporary checkout snapshot in session storage. No wallet token or card number is stored in that snapshot. Elite Reserve needs explicit consent and a reusable card.

Apply the invoice_jobs table in schema.sql before deploying the Worker. Square emails only on a customer's explicit invoice request. A pending invoice reserves capacity without adding a paid dispatch stop. Every ten minutes the existing scheduler reconciles outstanding invoices and requests cancellation of unpaid invoices past 30 minutes. A payment in progress retains its slot. The scheduler only releases the claim after Square confirms cancellation or failure. A lost publish response must never create a duplicate invoice. Afterpay is subject to Square eligibility. Bank payments are requested only with six full intervening weekdays. Check pending invoices in Square and exceptions in dispatch before preparing deliveries.

Run node commerce/test.mjs, node commerce/schedule.test.mjs, node commerce/wallets.test.mjs, node --test commerce/gateway.test.cjs and node source/run-tests.cjs. No test uses live charges or sends invoices. On a phone check both temperature choices, the transition from idle-barrow, and a single confirm tap while turning to a different destination. The default handoff has no open text input.
