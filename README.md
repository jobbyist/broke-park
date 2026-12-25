# BROKE PARK

The pre-order website for the 18+ animated series BROKE PARK: "Everybody wants out."

TanStack Start (React 19, Vite, Nitro), Vaul bottom sheets, PayPal, Supabase and web push. No UI framework; the styles are in `src/styles/app.css`.

## Run it

```bash
npm install
cp .env.example .env   # optional: the page works without any keys
npm run dev
npm test && npm run typecheck
npm run build && npm start
```

Node does not read `.env` for the built server. Use `node --env-file=.env .output/server/index.mjs`.

## Where things are

| Change | File |
| --- | --- |
| Cast copy, art and voice clips | `src/content/cast.ts` |
| Trailer file, captions and chapter times | `trailer` in `src/content/site.ts` |
| Extended scenes, places, merch and its prices, news | `src/content/site.ts` |
| Page sections and bottom sheets | `src/components/` |
| Server routes | `src/routes/api/` |
| PayPal, database, push, sessions | `src/server/` |
| Colours and type | `:root` in `src/styles/app.css` |

## How a pre-order works

1. The buyer confirms they are 18 or older, then PayPal's button asks `POST /api/orders` for an order. The price is fixed on the server at 9.99 USD.
2. After approval, `POST /api/orders/:id/capture` takes the payment, checks the amount, currency and product, saves it and sets a signed cookie that unlocks the extended scenes.
3. `POST /api/paypal/webhook` keeps records right after late payments, refunds and reversals. The signature is checked with PayPal.
4. `POST /api/orders/restore` unlocks another device with the order number and PayPal email.

Local prices come from ExchangeRate-API's open endpoint, updated daily. They are estimates; PayPal always charges US dollars. The country comes from Vercel or Cloudflare headers, then the browser's time zone and language, and visitors can change it.

The supporter count and amount raised are counted from completed payments. Nothing on the page shows an invented figure.

## Open pre-orders

Pre-orders stay closed until everything below is done.

1. Create a Supabase project and run `supabase/migrations/0001_preorders_and_push.sql`.
2. Create a PayPal REST app and a webhook for `<site>/api/paypal/webhook` with the events listed in `.env.example`.
3. Fill in the environment variables from `.env.example` in the host's settings.
4. Pay once in the PayPal sandbox and check the row in `preorders`.
5. Publish refund terms, a privacy notice and a contact address. The page has none yet.
6. Set `PAYPAL_ENV=live` with the live keys and `PREORDERS_OPEN=true`.

## Send a notification

```bash
curl -X POST https://<site>/api/push/send \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d '{"title":"Pre-orders are open","body":"Nine ninety-nine. No credit.","url":"/#preorder"}'
```

Add the same news to `updates` in `src/content/site.ts` so it also shows in the in-app list.

## Notes

- The cast art and logo come from the project's brand folder. `<id>-card.webp` and `<id>-full.webp` are 2:5 full-length cutouts, and `<id>.webp` is a waist-up crop.
- The voice clips are AI voices and are labelled that way on the page.
- Extended scene files do not exist yet. When they do, serve them from a route that checks `supporterOrder()` and the order's status, not from `public/`.
