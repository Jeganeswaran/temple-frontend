# OurTemples

Multilingual (EN / తె / த / हि) sacred-heritage directory — Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4.

The original static site is kept in [`legacy/`](legacy/) for visual reference. Old URLs (`temple.html?id=…`, `search.html?q=…`, `*.html`) are 301-redirected by [`src/proxy.ts`](src/proxy.ts).

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (pre-renders every locale × page)
npm start          # serve the build
npm run lint       # ESLint (next/core-web-vitals + typescript)
npm run typecheck  # tsc --noEmit
```

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://ourtemples.org`) in production — it drives canonical URLs, hreflang, Open Graph and the sitemap.

## Architecture

```
src/
├── proxy.ts                 Locale prefixing (cookie → Accept-Language → en) + legacy URL redirects
├── app/
│   ├── globals.css          Design system: @theme tokens + component classes (.btn, .card, .surface…)
│   ├── sitemap.ts, robots.ts, icon.svg
│   └── [lang]/              Root layout per locale (html lang, fonts, header, footer, toast)
│       ├── page.tsx         Home
│       ├── temples/         Directory (filters in the URL) · [id]/ detail
│       ├── deities/ regions/ festivals/ about/ contact/ submit/
│       ├── not-found.tsx, error.tsx, [...rest]/ (localized 404 for unknown paths)
├── components/              Tier 1–3 shared UI
│   ├── ui/                  Primitives: Button, form controls, SectionHeading, FadeImage
│   ├── layout/              SiteHeader, NavShell, MegaMenu, LanguageSwitcher, SiteFooter, PageHero, Breadcrumbs
│   ├── common/              ToastForm, ShareButton, CountUp, RevealObserver, CtaBanner
│   ├── providers/           ToastProvider
│   └── icons.tsx            Brand artwork (logo, mandala, lotus, diya); generic icons come from lucide-react
├── features/                Domain modules
│   ├── temples/             data/ · services/ (repository, Wikimedia photos) · utils/ · components/ (+ detail/)
│   ├── festivals/           data/ · services/ · components/
│   └── home/                Home-only composition (hero, quick links, near you)
├── i18n/                    config, typed dictionaries (en is the source of truth), getI18n()
├── config/                  site constants, routes, navigation model, fonts
├── hooks/                   useIstMinutes (live open/closed clock)
└── lib/                     cn, time (IST), geo, metadata
```

Key decisions:

- **Server Components by default.** Client components are small islands: nav state, mega menu, language switcher, directory filters, open/closed status, favourite toggle, geolocation, gallery lightbox, Leaflet map, toast forms.
- **Locale in the URL** (`/en/…`, `/te/…`) so every language is pre-rendered and indexable; `<body class="lang-xx">` drives the `lang-indic:` / `lang-south:` typography variants.
- **Photos are resolved on the server** via the Wikipedia API (cached 24 h) and served through `next/image`. Add `coverImage: "https://…"` to a temple to override (allow its host in `next.config.ts`).
- **Time-dependent UI** (open now, today's date, upcoming festivals) uses IST. Live status renders on the client only to avoid hydration mismatches; date-based pages revalidate hourly.
- **Data access goes through `features/*/services`** — swap the static data for a CMS/API without touching components.

## Content

- Temples, groups, deities, regions: `src/features/temples/data/`
- Festivals and the sample panchang: `src/features/festivals/data/`
- Blog posts and topics: `src/features/blog/data/` (English required; add `hi` / `te` / `ta` translations per post — missing ones fall back to English with a notice)
- UI strings: `src/i18n/dictionaries/{en,hi,te,ta}.ts` (other locales are type-checked against `en`)

## Not yet connected

- Contact, submit and newsletter forms validate in the browser and show a confirmation toast; nothing is sent. Wire a backend in `src/components/common/toast-form.tsx`.
- `CONTACT_EMAIL` and `SOCIAL_LINKS` in `src/config/site.ts` are placeholders.
- The panchang is sample data (labelled as such in the UI).
