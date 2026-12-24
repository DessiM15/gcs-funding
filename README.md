# Larkstone Funding (demo)

A design demo by [Smart Scale](https://smartscaleagent.com): a marketing site
and lead form for a business funding broker. **Larkstone Funding is not a real
business.** The name, logo, founder, phone number, email address, and street
address are all made up.

Built with Next.js App Router, TypeScript, Tailwind v4, and Motion.

## What makes it a demo

- **Not indexable.** `robots.ts` disallows everything and every page carries
  `noindex, nofollow`.
- **The form sends nothing.** `/api/lead` validates the submission and returns
  success. It does not email, store, log, or forward the data.
- **Analytics is off.** The GA4 layer only loads if `NEXT_PUBLIC_GA_ID` is set,
  and no ID is set or hard-coded.
- **One URL constant.** `SITE_URL` in `src/lib/site.ts` feeds every canonical,
  sitemap, and schema URL.

## Running it

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint
```

No environment variables are needed.

## How it is organised

```
src/
  app/                 routes; every page exports metadata via buildMetadata()
    api/lead/          the form endpoint: validates, then returns success
    sitemap.ts         generated from the data files
    robots.ts          disallows all
  components/          UI, motion primitives, header/footer, lead form, calculators
  content/blog/        markdown posts
  lib/
    site.ts            name, contact details, sample figures. Single source of truth.
    services.ts        the 5 service pages
    industries.ts      the 8 partner vertical pages
    locations.ts       the city pages
    schema.tsx         JSON-LD builders
    seo.ts             metadata helper (title, description, canonical, OG)
```

### Content is data, not markup

Adding a service, a partner vertical, or a city means adding one object to the
relevant file in `src/lib/`. The page, its metadata, its JSON-LD, its nav entry,
and its sitemap row all follow automatically.

Adding a blog post means adding one markdown file to `src/content/blog/` with
frontmatter (`title`, `description`, `date`, `targetKeyword`, `category`).

### Behaviour worth knowing

- **No phone in the header.** The number appears only in the footer, in JSON-LD,
  and on the thank-you page. See `showPhoneInHeader` in `src/lib/site.ts`.
- **Refresh returns to the top.** `ScrollReset` sets `history.scrollRestoration`
  to manual. Anchor links are exempt so deep links still work.
- **Logo always goes to the top.** Navigates home from any page; smooth-scrolls up
  when already home.
- **Intro animation shows once per session**, capped at 700ms, skipped entirely
  under `prefers-reduced-motion`.

Photos are stock. Credits are in `public/photos/CREDITS.md`.
