# Ronnie's Retro Bits — concept shop

A static concept site by [HW3D](https://hw3d.uk), showing how Ronnie's Retro Bits could look and work. It is not a live shop. Buy now and Message us are demos: they take no payment and send nothing.

Open `index.html` directly, or from any static host with the site at the root (GitHub Pages and similar). There is no build step and no server.

## Edit in one place

Shop name, products, prices, colour chips and the featured pair live at the top of `js/shop.js`.

- `SHOP_NAME` is written into every spot marked `data-shop-name`.
- `PRODUCTS` is the catalogue, including coming-soon items. Prices are whole pounds. Each product has a `platform` of `commodore`, `spectrum` or `next`.
- `FEATURED_BUNDLE` points at two product ids, shown together at the listed prices.

## Product photos

Photos live in `images/` and are referenced from `js/shop.js` (`image` and `imageAlt` on each product). Cards without a photo keep the drawn placeholder. The catalogue is grouped by machine: Commodore, ZX Spectrum and Spectrum Next.
