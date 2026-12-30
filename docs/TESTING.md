# Testing payments and delivery on the test site

The test site runs on Google Cloud Run in Johannesburg:
- project: `nitaglow-store`
- service: `nitaglow`
- region: `africa-south1`

It shows a "Preview site" banner and is hidden from search engines. **No real money moves:** PayFast runs in its sandbox.

## Payments

| Option | What happens on the test site | How to test |
|---|---|---|
| Card / Instant EFT / wallet (PayFast) | Sends you to **PayFast's sandbox** | Complete the payment on the sandbox page; no real card is charged. PayFast then confirms the payment to the site, and the order is marked **paid**. |
| Payflex | PayFast sandbox (Payflex appears only once PayFast enables it on a live account) | Same as above |
| PayJustNow | Saves a **preview** order (not sent to PayJustNow yet) | You land on the order page with the "Preview only" note |
| Bank transfer | Order saved as awaiting EFT | You land on the order page with the EFT instructions |

**To test with your own PayFast account**, set these on the service, then pay with a real card for a small amount and refund it from the PayFast dashboard:

```bash
gcloud run services update nitaglow --project nitaglow-store --region africa-south1 \
  --update-env-vars PAYFAST_MODE=live,PAYFAST_MERCHANT_ID=...,PAYFAST_MERCHANT_KEY=...,PAYFAST_PASSPHRASE=...
```

For real use, store the passphrase in Secret Manager rather than as a plain environment variable.

**Checking an order:** orders are saved as files inside the running container, under `.data/orders`.
- They disappear when the container restarts or is redeployed.
- The test site is limited to **one instance** so PayFast's confirmation reaches the same container.
- Add a database (for example Firestore) before going live.

## Delivery

| Option | Without keys (now) | With keys |
|---|---|---|
| To your door / Express (The Courier Guy) | Address form; you book it in Bob Go | Same; live Bob Go rates later |
| Pudo locker | Shopper types the locker name | Add `PUDO_API_KEY` and shoppers search real lockers |
| Pargo point | Shopper types the store name | Add `NEXT_PUBLIC_PARGO_MAP_TOKEN` (needs a rebuild) and shoppers use Pargo's map |

`PUDO_API_KEY` is read at request time, so it doesn't need a rebuild; set it with `--update-env-vars`. The Pargo token is compiled into the page, so pass it as a build argument and redeploy.

Things to check on each test order:
- delivery price and dates;
- the chosen locker or point appears on the order;
- the total includes delivery;
- the PayJustNow plan (Today / Next payday / Month after) adds up to the total.

## Redeploying after changes

From `site/`:

```bash
gcloud run deploy nitaglow --source . --project nitaglow-store --region africa-south1
```

To go fully live later: build with `--build-arg NEXT_PUBLIC_SITE_PREVIEW=0` (or edit the Dockerfile default), add the live keys, then point the nitaglow.co.za domain at the service.
