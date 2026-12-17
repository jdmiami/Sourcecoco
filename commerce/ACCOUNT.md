# Source Coco customer accounts

## 1. Turn on the email sender

Use the Google account that sends Source Coco email. In [Google Account security](https://myaccount.google.com/security), enable 2-Step Verification. Open [App passwords](https://myaccount.google.com/apppasswords), create one named Source Coco and copy the new 16-character password directly into Vercel. If this option is unavailable, check the Google Workspace policy with the account administrator.

In [the admin project's environment variables](https://vercel.com/jdmiamis-projects/source-coco/settings/environment-variables), check that **GMAIL_USER** is the full address of that same Google account. Update **GMAIL_APP_PASSWORD** for Production with the new app password. Keep it sensitive. Never put it in a chat, git, the film project or a client-side variable.

From [the admin deployments](https://vercel.com/jdmiamis-projects/source-coco/deployments) redeploy the latest production deployment containing the restricted sender and the SMTP check. Use the same source with the new production environment. Confirm the build shows “SMTP authentication verified”. A failed authentication keeps the sign-in links hidden. Allow a minute for the readiness cache, then visit [My account](https://www.sourcecoco.com/account.html) to test a code with your own address.

The relay requires the same sensitive FILM_MAIL_KEY in production on both projects. It is already configured. It only accepts authenticated, time-limited requests for a fixed English or Spanish sign-in message. The build publishes a signed readiness marker after SMTP verification. Preserve the relay and check on future admin releases.

## 2. Google

1. Open [Google Auth Platform](https://console.cloud.google.com/auth/clients). Select or create the Source Coco project.
2. Set up Branding, including a support email, the public homepage, privacy notice and the authorized domain `sourcecoco.com`. Select External for the audience. Use testing accounts until the sign-in works, then publish for customers.
3. Create a **Web application** client. Add `https://www.sourcecoco.com` to **Authorized JavaScript origins**. The film uses the Google Identity Services popup with an ID token callback in JavaScript. No OAuth client secret or redirect endpoint is used.
4. Copy the public client ID ending in `.apps.googleusercontent.com`.

## 3. Apple

1. In [Certificates, Identifiers & Profiles](https://developer.apple.com/account/resources/identifiers/list), use a primary App ID with Sign in with Apple enabled. This requires an Apple Developer Program team.
2. Register a [Services ID](https://developer.apple.com/account/resources/identifiers/list/serviceId) for the website. Choose a unique identifier such as `com.sourcecoco.web`. Enable Sign in with Apple and configure it with your primary App ID.
3. Under Website URLs enter domain `www.sourcecoco.com` and Return URL `https://www.sourcecoco.com/account.html`. Save the configuration and register it. Copy the Services ID.
4. Register the exact sending email or domain for [Apple Private Email Relay](https://developer.apple.com/help/account/capabilities/configure-private-email-relay-service/). Check SPF or DKIM and test Hide My Email. If an existing order used another address, sign in with that checkout address to see it.

## 4. Connect public IDs

In the [film project's environment variables](https://vercel.com/jdmiamis-projects/source-coco-interactive/settings/environment-variables) add **GOOGLE_WEB_CLIENT_ID** and **APPLE_SERVICES_ID** for Production. Use each public identifier as the value. Do not add any Google password or Apple key. Redeploy the latest film production deployment. Each provider button appears when its ID is set and email delivery is enabled. The popup alone never starts a customer session. Both providers require the additional code delivered to the verified email. Email-only access uses a one-time code.

## Checkout and invoices

The account shows film orders associated with the verified checkout email. It does not import unrelated Square transactions. Open invoices can be paid through Square. Company edits change the billing note on an eligible unpaid invoice only. The original recipient, line items, tax, balance and paid receipts stay unchanged. Save a default company in the profile for new invoices. The guest order lookup remains available at [My deliveries](https://www.sourcecoco.com/manage.html).

## Release checks

Run `node commerce/account.test.mjs`, `node commerce/test.mjs`, `node --test commerce/gateway.test.cjs`, `node commerce/wallets.test.mjs` and `node source/run-tests.cjs`. Apply `commerce/accounts.sql` to the commerce D1 after the main schema. Deploy the Worker with the production secret bindings retained. Bundle `source/app.js` to `bundle.js` and `source/account.js` to `account.js` with esbuild using `--bundle --minify`. Ship the account HTML, CSS and JS with the film, management page, API and `lib/customer.cjs`. Keep the separate admin project and its private source files out of the public release branch.
