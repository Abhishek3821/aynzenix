# aynzenix

Aynzenix trading website built with HTML, Tailwind CSS, JavaScript, and Three.js.

## Run locally

Requires Node.js and npm.

```sh
npm install
npm run build
npm start
```

Open http://localhost:3000.

On PowerShell systems that block npm.ps1, use `npm.cmd` for these commands.

## Development

`npm run dev` watches and rebuilds Tailwind CSS. Run `npm run build` after changing
JavaScript modules. The local server serves files directly from the project.

`node scripts/generate-platform-previews.cjs` regenerates the local demo platform images.

Navigation is configured in `site-map.cjs`. All registered page URLs work with shared
navigation and footer. Page designs can be added individually as HTML fragments;
see `pages/README.md`. Unfinished pages display a clear coming-soon placeholder.

The shared logo palette and component colors live in `src/brand-theme.css`, loaded
after the layout stylesheet on every page. The 3D academy chart reads its candle
colors from the same CSS variables.

The first batch of 12 additional hero designs is mapped in
`pages/HERO-REFERENCE-MAP.md`, in the supplied reference order.

Generated build files, dependencies, and the local npm cache are excluded from Git.
Image credits are listed in `images/CREDITS.md`. Market prices, charts, and account
balances displayed on the website are illustrative demo data.

## Vercel deployment

`vercel.json` selects the static deployment build: `npm run build:vercel`.
This builds the browser assets, then exports the homepage and every route in
`site-map.cjs` to `public/`, including the shared navigation, footer, and page styles.
Vercel serves this output directly, with clean page URLs and no Node function.
The generated `public/` folder is ignored by Git. `npm start` continues to run
the existing local Node server.

When importing this repository, use the repository root as Root Directory.
The checked-in build command and output directory override Vercel's defaults.
