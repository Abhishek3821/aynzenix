# Adding a page

All navigation labels, descriptions, preview images, and URLs live in `site-map.cjs`.
Run `npm run build` after changing that file to regenerate the homepage navbar.

The server shares the homepage header and footer with every registered page.
Until a design is added, each URL shows a simple page with its title and a
"Page design coming soon" message.

To design a page, create a UTF-8 HTML fragment at the matching path:

- `/turnkey/forex-broker` → `pages/turnkey/forex-broker.html`
- `/products/aynx-trader` → `pages/products/aynx-trader.html`
- `/platforms/mt5` → `pages/platforms/mt5.html`
- `/company/about-us` → `pages/company/about-us.html`
- `/contact` → `pages/contact.html`

Fragments contain a `<main>` element and page content. Use root-relative asset
paths such as `/images/example.jpg`. Shared CSS belongs in `src/input.css`.
Page-specific scripts can use `/dist/` bundles, added to the build command as needed.
Do not add another document shell, navbar, or footer to a fragment.

Page-specific CSS can be registered through the page's `styles` array in
`site-map.cjs`, for example `['/src/forex-broker.css']`. These styles load after
the shared brand palette and are served only when registered in that array.
The Forex Broker hero is the first completed fragment using this pattern.

Page-specific ES modules can be registered in the page's `scripts` array, such as
`['/dist/forex-sections.js']`. Add their source entry to `npm run build` first.

Rebuild CSS after adding new classes. HTML fragments are read on each request;
changes to routes or server code require restarting `npm start`.
