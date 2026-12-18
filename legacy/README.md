# OurTemples

Static, multilingual (EN / తె / த / हि) sacred-heritage directory. No backend; deploy the folder as-is to any static host.

## Structure

Multi-page static site — one HTML file per page, all at the root so relative asset paths work everywhere.

```
index.html            Home: hero search, stats, deities, featured temples, regions, festivals
temples.html          Temple directory, filter by deity / region   (?deity=Shiva&region=south)
search.html           Free-text search + deity / region filters     (?q=madurai&d=Devi&r=south)
temple.html           Temple detail page                            (?id=tirupati)
deities.html          Temples grouped by deity
regions.html          Temples grouped by region
festivals.html        Festival calendar, panchang, festivals at each temple
about.html            About us
contact.html          Contact form + FAQ
submit.html           Submit a temple form
404.html              Not-found page (configure your host to serve it)

assets/js/i18n.js     UI translations (EN / TE / TA / HI) + deity/region/schedule labels
assets/js/data.js     Temple + festival data
assets/js/core.js     Shared helpers, templates, nav/footer (injected into every page), language switching
assets/js/pages/*.js  One script per page — sets Page.init / Page.render
assets/css/app.css    Compiled Tailwind CSS (committed — do not edit by hand)
assets/fonts/         Self-hosted WOFF2 variable fonts (OFL, see LICENSE-OFL.txt)
assets/img/           Favicon
src/css/app.css       Tailwind source: design tokens, @font-face, base + components
```

Every page loads `i18n.js → data.js → core.js → pages/<page>.js`. To add a page: copy an inner page (e.g. `about.html`), set `data-page` / `data-title` on `<body>`, add `assets/js/pages/<page>.js`, and add it to `NAV_ITEMS` in `core.js` if it belongs in the nav.

Old single-page links (`index.html#/temple/<id>`) redirect to `temple.html?id=<id>`.

The contact and submit forms are client-side only for now (they show a confirmation toast). Set the real inbox in `CONTACT_EMAIL` in `assets/js/pages/contact.js`.

## Styling

Tailwind CSS v4 (CLI build). After changing classes in any `*.html` / `assets/js/**` or tokens in `src/css/app.css`:

```bash
npm install
npm run build   # minified → assets/css/app.css
npm run dev     # watch mode
```

Design tokens (colors `brand`, `saffron`, `gold`, `sand`; fonts `font-sans` / `font-display`; shadows; `lang-en:` / `lang-indic:` / `lang-south:` variants) live in the `@theme` block of `src/css/app.css`.
