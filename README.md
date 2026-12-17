# TonnenFest website

One-page site for TonnenFest, 29 May 2027, built with [Astro](https://astro.build) as static files.

| Command | What it does |
|---|---|
| `npm install` | Installs the packages |
| `npm run dev` | Runs the site at http://localhost:4321 |
| `npm run build` | Type-checks and builds to `dist/` |
| `npm run brand-images` | Regenerates the favicon, app icons and social image from the logo |

All texts are in `src/i18n/index.ts`, in Dutch (the original, at `/`), French (`/fr/`), English (`/en/`) and German (`/de/`). The address and social links are in `src/data/site.ts`. When a text changes, change it in all four languages.

## Going live

Publish `dist/` to any static host. Set `SITE_URL` to the public address when building, so that link previews and search engines get full URLs. If the site lives in a subfolder, set `BASE_PATH` too.
