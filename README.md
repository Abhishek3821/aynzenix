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

- `app/` — Next.js App Router. Each designed page has its own `app/<route>/page.jsx`; `app/[...slug]` shows the coming-soon page for the other routes in `site-map.cjs`.
- `components/` — React components styled with Tailwind, grouped by page. `components/layout/` holds the header and footer.
- `site-map.cjs` — navigation menu and registered routes.
- `src/input.css` — the only stylesheet: Tailwind's entry file with animations and brand colour tokens.
- `src/*.js` — browser scripts. `npm run assets` builds them into `public/`.
- `public/images/` — images; credits are in `docs/image-credits.md`.

`npm run dev` watches Tailwind CSS. After changing a script in `src/`, run `npm run assets`.

To design a coming-soon page, add `app/<route>/page.jsx` that renders `SiteFrame`; the placeholder drops out for that route.

Market prices, charts, and account balances displayed on the website are illustrative demo data.

## Vercel deployment

`vercel.json` uses the Next.js preset with `npm run build`. Every route is prerendered.
