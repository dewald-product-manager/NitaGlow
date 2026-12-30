# Payments and delivery: what's built and how to switch it on

Shoppers see all of these options at checkout today. Each one goes live when you add its credentials as server environment variables in your hosting settings, or in `site/.env.local` for local testing. Never commit keys to git.

| Option | Status in the code | What you need |
|---|---|---|
| PayFast: card, Instant EFT, Capitec Pay, Apple/Samsung Pay, SnapScan, Zapper | **Working**, sandbox by default | PayFast merchant ID, key and passphrase |
| Payflex: 4 payments over 6 weeks | **Working** through PayFast | Ask PayFast to enable Payflex on your account |
| PayJustNow: 3 interest-free payments | **Built; needs their spec checked**. Runs as a preview until then | PayJustNow merchant account and API credentials |
| Direct bank transfer (EFT) | **Working** | Your banking details in the confirmation email |
| The Courier Guy, to your door (economy and overnight) | **Selectable at checkout**; booked by you in Bob Go | Bob Go, as today |
| Pudo locker | **Picker built** | Pudo API key; otherwise shoppers type the locker name |
| Pargo pickup point | **Picker built**: Pargo's own map | Pargo map token; otherwise shoppers type the store name |

Delivery prices in `site/src/data/site.ts` (`SHIPPING.methods`) are **placeholders**. Replace them with your negotiated rates before launch.

---

## Payments

### PayFast (main gateway)

- **Code:**
  - `site/src/lib/payfast.ts` builds the signed form.
  - `site/src/app/api/payfast/notify/route.ts` checks PayFast's payment notification (ITN). It verifies four things: the signature, the amount, PayFast's validate call, and the order.
- **Orders are only marked paid by the ITN**, never by the shopper returning to the site.

### Homepage trending items

The home page ranks in-stock products by unit quantity in confirmed, non-demo orders. A valid PayFast ITN that marks an order paid revalidates the home page; the ranking also refreshes on its five-minute cache interval. The current order ledger is file-based and explicitly for development. Before production, move orders to a durable shared database and point this aggregation at that store; container-local files can disappear on deploy or differ between instances. EFT and PayJustNow orders only count after a verified process marks them paid.

```bash
PAYFAST_MODE=live              # leave out to use the sandbox
PAYFAST_MERCHANT_ID=...
PAYFAST_MERCHANT_KEY=...
PAYFAST_PASSPHRASE=...         # set the same passphrase in your PayFast dashboard
SITE_URL=https://nitaglow.co.za
```

**Turn on other methods.** In the PayFast dashboard (Settings → Payment methods), enable these. Shoppers then see them on PayFast's page:
- Capitec Pay
- Apple Pay
- Samsung Pay
- SnapScan
- Zapper
- Mobicred
- Payflex

**Fees** (excl. VAT, check payfast.io/fees):

| Method | Fee |
|---|---|
| Card | about 3.2% + R2 |
| Instant EFT | about 2% + R2 |
| Payflex | about 5.45% + R5 |

### Payflex (4 payments over 6 weeks)

- Payflex runs inside PayFast, so there is nothing to code.
- When a shopper chooses "Payflex" at checkout, they go to PayFast and pick Payflex there.
- Ask PayFast support to enable Payflex on your account.

### PayJustNow (3 interest-free payments)

**How shoppers pay**
- The first third is paid at checkout, and the order ships once it clears.
- The second is debited on the shopper's next payday, and the third a month later.
- Shoppers see the split on product pages ("or 3 interest-free payments of R…"), in the bag, and in the checkout plan: Today / Next payday / A month later.

**Code**
- `site/src/lib/payjustnow.ts` creates the checkout and redirects the shopper.
- `site/src/app/checkout/actions.ts` handles the redirect.
- `site/src/components/instalment-note.tsx` shows the messaging.

**Until credentials are added**
- The option still shows, and the order is saved as a **preview**: it is marked `demo`, stays `pending-payment`, and nothing ships.
- The order page says "Preview only".
- If you'd rather hide the option until you go live, remove `payjustnow` from `PAYMENT_METHODS` in `site/src/data/site.ts`.

**To go live**
1. Apply at payjustnow.com (merchant sign-up). There is no setup or monthly fee; the per-sale fee is agreed with them.
2. Ask them for:
   - their **v2 online checkout API spec**: the create-checkout request, auth and callback signing;
   - their **minimum and maximum order value**;
   - their **brand assets** (logo and approved wording).
3. Check `createPayJustNowCheckout()` against the spec. The fields marked `CONFIRM` are the request path, amount units and redirect field names.
4. Add `site/src/app/api/payjustnow/callback/route.ts`. It should verify the callback the way their spec says, then call `updateOrder(id, o => ({ ...o, status: "paid" }))`. **Don't mark orders paid without that verification.**
5. Set the minimum in `InstalmentNote`, which currently hides the note below R100.

```bash
PAYJUSTNOW_MODE=live           # leave out for sandbox
PAYJUSTNOW_MERCHANT_ID=...
PAYJUSTNOW_API_KEY=...
PAYJUSTNOW_CREATE_PATH=/...    # from their spec
```

**Alternative:** Peach Payments offers PayJustNow, Payflex, Happy Pay and Mobicred through one integration. This is worth it if you later want several BNPL brands without separate contracts.

### Other options considered

| Provider | Verdict |
|---|---|
| **Ozow** | Instant EFT; PayFast already covers this. |
| **Happy Pay** | Zero-deposit BNPL, through Peach or Ozow. Add later if PayJustNow uptake is good. |
| **Yoco Online** | Cards only, no EFT or BNPL. Not needed alongside PayFast. |
| **Mobicred** | Credit account, available inside PayFast. Just enable it there. |

---

## Delivery

### How it fits with Bob Go

You already book parcels with **Bob Go**. Keep doing that: Bob Go connects to The Courier Guy and other couriers, Pargo, and its own Bob Box lockers.

The checkout now records which option the shopper chose, plus the chosen locker or point:
- `order.shipping.method` is one of `door`, `express`, `pudo` or `pargo`;
- `order.pickupPoint` holds `{ provider, code, name, address }`.

You book that in Bob Go as today. The order JSON files are in `site/.data/orders/` until a database replaces them.

**Next step (optional, saves manual work):** live rates and automatic booking through Bob Go's API.
- Ask Bob Go for their **rates-at-checkout API spec** for a custom site. The endpoint seen in their plugins is `api.bobgo.co.za/v2/rates-at-checkout`.
- Ask them to confirm:
  1. whether **Pudo lockers** can be booked through Bob Go;
  2. whether they accept a **Pargo point code** from Pargo's map;
  3. the per-parcel rates on your plan.
- If Bob Go can do Pudo and Pargo, everything stays in one account. If it can't do Pudo, book Pudo directly with the Pudo API (below).

### The Courier Guy (to your door)

- Shown as "Delivered to your door" (economy) and "Express to your door" (overnight to main centres).
- Booked through Bob Go as today.
- If you ever leave Bob Go, The Courier Guy's own API (ShipLogic) provides rates, booking and tracking. Ask TCG for API keys.

### Pudo lockers

- **Code:**
  - `site/src/app/api/pudo/lockers/route.ts` fetches the locker list once a day.
  - `site/src/components/pickup-picker.tsx` shows a searchable list at checkout.
- **Without a key:** shoppers type the locker name, with a link to Pudo's locator, and you confirm it with them before dispatch.
- **To go live:** ask The Courier Guy / Pudo for an API key (api-pudo.co.za), then add:

  ```bash
  PUDO_API_KEY=...
  # PUDO_API_URL=https://api-tcg.co.za   (default)
  ```

- **Check the response shape.** The route reads `code`/`terminal_id`, `name`, `address` and `latitude`/`longitude`. Adjust it if Pudo's response differs.
- **Box sizes:** XS (up to 2 kg) fits most orders. Locker-to-locker starts around R50, and door-to-locker costs a little more. Set the price you charge in `SHIPPING`.

### Pargo pickup points

- **Code:** `pickup-picker.tsx` opens Pargo's map (`map.pargo.co.za`) in a dialog. Pargo sends the chosen point back to the page (`pargoPointCode`, store name, address), and it's saved on the order.
- **Without a token:** shoppers type the store name.
- **To go live:** ask Pargo Integration for a **map token**, then add:

  ```bash
  NEXT_PUBLIC_PARGO_MAP_TOKEN=...   # public on purpose: the map runs in the browser
  ```

  Rebuild after adding it.
- **Booking:** book the parcel through Bob Go (confirm they accept the Pargo code) or through Pargo's own portal.

---

## Before launch checklist

- [ ] Real delivery prices and transit times in `SHIPPING.methods`
- [ ] PayFast live credentials, `SITE_URL`, and a test purchase with a real card (refund it afterwards)
- [ ] Payflex enabled in PayFast
- [ ] PayJustNow approved, spec checked, callback route added (or the option removed)
- [ ] Pudo key and Pargo token, or decide to keep manual entry
- [ ] Order emails (see the `TODO` in `checkout/actions.ts`) and a database in place of `.data/orders`
- [ ] Privacy policy updated for payment providers, couriers and Nita's AI provider
