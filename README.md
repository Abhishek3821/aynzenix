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

Generated build files, dependencies, and the local npm cache are excluded from Git.
Image credits are listed in `images/CREDITS.md`. Market prices, charts, and account
balances displayed on the website are illustrative demo data.
