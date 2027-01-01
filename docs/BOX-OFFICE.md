# Website box office

The website uses the organiser-supplied **all-events Ticket Tailor widget** for `stopostoliveband`, embedded once in `dist/index.html` under `#shows`. The generated widget is in a template. Opening the listings or following the printed `#ticket-box-office` link activates it once. Ticket Tailor owns listings, prices, booking fees, capacity, checkout, confirmation emails and QR tickets.

## Publish future events

1. Create the event and ticket types in the **same Ticket Tailor box office**.
2. Confirm prices/fees, shared event capacity, dates/timezone, venue and policies.
3. Enable the intended live Stripe account for the event.
4. Publish the event and make it visible in the box office.
5. Open the band's website and expand **Show dates & tickets** to confirm the event appears. No website code edit is needed for ordinary future events.

The widget preserves the supplied search/date/sort options; Ticket Tailor controls when these are displayed. Its colours and layout are managed in Ticket Tailor's widget/box-office design settings. If a different generated snippet is needed, replace the complete widget block and keep the separate fallback link pointing to this box office. Retain `rel="noopener noreferrer"` on both links that open the ticket shop in a new tab.

## Checkout and fallback

- The **Open Ticket Tailor** link sits outside the widget inside the same disclosure and works even when the script is blocked or unavailable.
- Language switching translates the surrounding website. It does not recreate or translate the third-party checkout iframe, so an in-progress checkout is preserved.
- Browser cookie restrictions may cause Ticket Tailor to finish checkout in a new tab. This is supported provider behaviour.
- The site loads third-party Ticket Tailor content; its privacy notice has been updated accordingly.
- Do not add Stripe Products, payment keys, ticket inventories or custom payment forms to this repository.
- The legacy `events` and `checkoutHosts` fields in `dist/data.js` are not used to render this box office.

## After the Oakville show

The homepage includes a dated thank-you for the December 31, 2026 show. The old `/menu/` URL explains that the event ended. Neither page links to the old event checkout. The previous `#event-venue` anchor now reaches the thank-you, and `#ticket-questions` links to Ticket Tailor order help. Keep the live box office separate from concert memories. Closing ticket sales or managing orders still happens in Ticket Tailor.

The site keeps the supplied widget parameters. Choose checkout colours in Ticket Tailor. If the provider changes the generated snippet, replace the template contents and update the fallback URL to match. Test a direct link and a manual open on mobile.

## Registered partnership

Partnership registration does not change this frontend integration. The organiser should align the **live** Stripe business type, legal name, representative/partner information and payout-bank ownership with the registered partnership, using Stripe Support if the business-type field cannot be changed. Do not assume a bank account previously used for an individual or unrelated business remains suitable. No Stripe or bank-account changes are made by this repository.

## Checks

`npm run check` validates the source, referenced assets, translations, one approved widget script and a matching permanent ticket link. `npm test` covers the retained event-validation utilities.

Check that the widget is dormant until opened and that switching languages or reopening listings preserves its iframe. Check small screens and the direct link with JavaScript disabled. Test a published event when available without placing an order.

## Official references

- [Ticket Tailor box-office embed](https://help.tickettailor.com/en/articles/950997-how-to-embed-a-box-office-widget-on-your-website)
- [Apple Pay and Google Pay](https://help.tickettailor.com/en/articles/1668790-how-to-set-up-apple-pay-and-google-pay-for-ticket-sales)
- [Cloudflare Worker custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- [Stripe Canadian business types](https://support.stripe.com/questions/types-of-business-and-structure-guidelines-in-canada)
- [Stripe bank ownership](https://support.stripe.com/questions/verify-your-bank-account-ownership)
