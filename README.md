# Ronnie's RetroPrintz

A static shop site. No build step, no server. Open `index.html`, or publish the folder with GitHub Pages.

```
index.html      the shop
shipping.html   Delivery & returns
privacy.html    Privacy notice
thanks.html     Stripe success page
css/styles.css  styling
js/shop.js      settings, products and shop logic
images/         photos, logos and favicon artwork
```

The site is a concept demo until the switch below is flipped. Nothing is paid and nothing is sent while `SHOP_LIVE` is `false`.

## Going live

All settings are in one block at the very top of `js/shop.js`.

1. In Stripe, create one **Payment Link** per product (see the checklist below). Paste each URL into `STRIPE_LINKS`. The SD Cassette has two: `sd-cassette-without-case` (£6) and `sd-cassette-with-case` (£7).
2. Create a free Web3Forms access key for `retroprintz@icloud.com` at web3forms.com and paste it into `WEB3FORMS_KEY`.
3. Optional: paste Ronnie's Messenger link (`https://m.me/...`) into `MESSENGER_URL`.
4. Set `SHOP_LIVE = true;`.
5. Open each page and search for `[Ronnie to confirm]` (also in HTML comments). Check each line with Ronnie, edit it, then delete the marker. Pages: `shipping.html`, `privacy.html`, `thanks.html`.
6. Remove the concept banner. It hides itself when `SHOP_LIVE` is true, but you can also delete the `<div class="concept">` block in each HTML file.
7. Remove `<meta name="robots" content="noindex">` from each HTML file when you want search engines to find the site.

### What each setting does

| Setting | Effect |
| --- | --- |
| `SHOP_LIVE` | `false`: demo only. `true`: Buy now opens Stripe, Message us really sends. Banner and "demo only" notes hide. |
| `STRIPE_LINKS` | One Payment Link per product. A product with no link shows "Online checkout is not available for this item yet" and points to Message us. |
| `WEB3FORMS_KEY` | Set: enquiries post to Web3Forms. Empty and `SHOP_LIVE` true: the form opens a prefilled email to `CONTACT_EMAIL` instead. |
| `CONTACT_EMAIL` | `retroprintz@icloud.com`, used across the site. |
| `MESSENGER_URL` | Optional link for the Facebook Messenger mentions. |

Buy now adds `?client_reference_id=<product-colour>` to the Payment Link, for example `nexthub-black`, so Ronnie can see the colour the shopper had selected. Stripe cannot prefill the colour field, so the dialog tells the shopper they pick or confirm their colour at checkout.

## Stripe checklist (for Ronnie)

- A Stripe account with a bank account attached.
- One Payment Link per product, priced as on the site. Add a **custom field** called Colour (dropdown) listing that product's colours.
- Turn on shipping address collection and set the postage options. UK postage is included in the price of the NextHub, NextRack and N-GO Case; the other items need a postage rate.
- Set the success page after payment to `thanks.html` on the live site, for example `https://harrywood04.github.io/ronnies-retro-bits/thanks.html`.
- Send postage with Royal Mail Click & Drop (Tracked).

## Products and prices

Products are in the `PRODUCTS` list in `js/shop.js`. Each has a name, price, points, colours and a photo. Prices are whole pounds, except the NextHub at £33.50, which is Ronnie's price. A colour with an `image` swaps the photo when picked. A colour without one keeps the main photo, and the card's `photoNote` says so.

## Photos still needed

- SD Cassette: Red, Black, Cyan, White (Purple, Yellow, Green and Blue exist).
- NextHub: all four colours (current photo is one colour).
- NextRack: Solid Magenta and Translucent Magenta.
- The Microdrive: Black, Red, Green.
- N-GO Case: current photos show the translucent purple finish.

Put photos in `images/` (JPEG, longest side up to about 1200px) and add `image` and `imageAlt` to the colour in `PRODUCTS`.

## Rules for the copy

UK English. No delivery dates or timeframes, and no promises beyond what the pages say. The footer disclaimer stays: the products are not official or endorsed by Commodore, Sinclair or Spectrum Next (SpecNext).
