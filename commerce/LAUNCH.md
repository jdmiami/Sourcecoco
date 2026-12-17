# Source Coco · Square connection

The film checkout has two independent environments. The existing storefront and invitation-only checkout continue to operate separately. Never send access tokens, webhook signature keys, staff keys or screenshots of credentials in a message. Do not commit them to this repository.

## 1 · Connect Square Sandbox

Open the Source Coco application in [Square Developer](https://developer.squareup.com/apps) and select **Sandbox**. In [Cloudflare](https://dash.cloudflare.com), open **Workers & Pages → source-coco-film-sandbox → Settings → Variables and Secrets**. Use **Add** and choose **Secret** for each value in the table.

| Worker setting | Where to find its value in Square |
|---|---|
| `SQUARE_APPLICATION_ID` | Credentials → Sandbox Application ID |
| `SQUARE_LOCATION_ID` | Locations → Location ID for the Sandbox test seller |
| `SQUARE_ACCESS_TOKEN` | Credentials → Sandbox Access Token for the same seller |
| `SQUARE_WEBHOOK_SIGNATURE_KEY` | Webhooks → Subscriptions → the new Sandbox subscription's signature key |

For the webhook, create a subscription in the selected Square application. Use the four events below and this exact notification URL, with no trailing slash.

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

Switch the same Square application to **Production**. In the **source-coco-film-production** Worker, the public application and Miami location IDs are set. Verify they match the application and location you use. Add a production `SQUARE_ACCESS_TOKEN` and `SQUARE_WEBHOOK_SIGNATURE_KEY` as secrets, using the same four events with this URL.

```
https://source-coco-film-production.jdmiami.workers.dev/api/square/webhook
```

Use a fresh `ADMIN_KEY` secret for dispatch. Configure `RESEND_API_KEY` and a verified sender address in `MAIL_FROM` for customer receipts and private cancellation links. Confirm the customer hostname in `SITE` before sending receipts. The default is `https://coco-interactive.vercel.app`. Verify Apple Pay domain registration on that host.

Confirm the sales tax treatment for the two products, the service ZIP codes, the default two stops per window across all five zones and the 8 PM Miami cutoff. Keep `LIVE_ENABLED=no` until the Sandbox tests, email delivery and production settings are verified. Set `TAX_CONFIRMED=yes` only after checking tax treatment.

## 4 · Release

The release branch is `release/square-film` on the Vercel project `source-coco-interactive`. The public film and checkout should go live together. Confirm the production endpoint returns production mode and that a private browser can load the film, select a real slot and see the correct checkout total. Release the test hold. Do not run a live card charge for this check. The preview with simulated payments must never be promoted.
