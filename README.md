# aynzenix

Aynzenix trading website built with Next.js, Tailwind CSS, JavaScript, and Three.js.

## Run locally

Requires Node.js 20.9 or newer and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build` and then `npm start`.

On PowerShell systems that block npm.ps1, use `npm.cmd` for these commands.

## Project layout

- `app/` — Next.js App Router. One catch-all route renders every page.
- `components/layout/` — shared header and footer (React and Tailwind). Menu labels come from `site-map.cjs`.
- `content/` — homepage markup.
- `pages/` — one HTML fragment per designed route (not the Next.js Pages Router).
- `src/` — stylesheets and browser scripts. `npm run assets` builds them into `public/`.
- `public/images/` — images; credits are in `docs/image-credits.md`.

`npm run dev` watches Tailwind CSS. HTML edits show after a browser refresh. After changing a file in
`src/` other than `input.css`, run `npm run assets`.

Navigation is configured in `site-map.cjs`. All registered page URLs work with shared
navigation and footer. Page designs can be added individually as HTML fragments;
see `pages/README.md`. Unfinished pages display a clear coming-soon placeholder.

The shared logo palette and component colors live in `src/brand-theme.css`, loaded
after the layout stylesheet on every page. The 3D academy chart reads its candle
colors from the same CSS variables.

The first batch of 12 additional hero designs is mapped in
`pages/HERO-REFERENCE-MAP.md`, in the supplied reference order.

Generated build files, dependencies, and the local npm cache are excluded from Git.
Image credits are listed in `docs/image-credits.md`. Market prices, charts, and account
balances displayed on the website are illustrative demo data.

## Vercel deployment

`vercel.json` uses the Next.js preset with `npm run build`. Every route is prerendered.
