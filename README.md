# Hotel Benizia website concept

An independent website concept for Hotel Benizia in Asaba, Delta State.

The demo includes four illustrated room pages, a filterable gallery, hotel information, an enquiry draft, Google Maps directions and a booking walkthrough.

## Run the preview

Requires Node.js 22 or later.

```sh
npm ci
npm run dev
```

Use `npm run lint`, `npm run build` and `npm run typecheck` to check the project. The site uses the Next.js preset on Vercel. The default demo requires no secrets. The proposal carries noindex metadata.

## Property and image sources

The [Google Maps listing](https://www.google.com/maps?cid=15803113367548651248) supplies 1 Kingsley Emu Street, Central Area, Asaba and +234 813 406 2487. The directions link uses the property's place ID. Room categories and prices await hotel confirmation. The enquiry form prepares a copyable draft in the browser.

All images are identified as illustrative. The arrival façade, arrival salon, City Room, Deluxe Room and Executive Room images are original generated concepts. The [Suite image](https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf) and [interior detail](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0) are downloaded under the [Unsplash License](https://unsplash.com/license). Obtain permission before publishing the hotel's actual photographs.

## Booking and payments

The room names, occupancies and nightly rates are illustrative. Dates, guest count and number of rooms determine the sample quote. Guest details stay in the current tab. The default card and bank transfer simulations create a downloadable sample receipt and take no payment.

For an optional hosted Paystack test checkout, set `PAYSTACK_TEST_SECRET_KEY` to a test secret. Set `BOOKING_DEMO_ORIGIN` to the canonical deployment origin when using a custom domain or local test server. Vercel deployments can use the generated deployment URL by default. The integration checks the request origin, validates the requested stay, and calculates the amount in kobo on the server. It sends a sample email address to checkout and verifies the returned transaction in test mode. Live keys are rejected.

A live release requires approved room inventory and pricing, reservation storage, an authorised merchant account, verified payment webhooks, and the hotel's booking and refund policies.
