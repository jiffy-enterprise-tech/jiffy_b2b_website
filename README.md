# Jiffy B2B — Static Business Page

Standalone HTML/CSS/JS version of the Next.js business page (`website/src/app/business/page.tsx`).

## Structure

```text
b2b/
  index.html          # Full business landing page
  css/styles.css      # Styles (no Tailwind build required)
  js/main.js          # Header, FAQ accordion, smooth scroll
  assets/             # Images
  fonts/              # Helvetica Now Text
```

## Run locally

Assets and fonts require a local HTTP server (not `file://`):

```bash
cd b2b
npx serve .
# or: python3 -m http.server 8080
```

Open `http://localhost:3000` (or the port shown).

## External links

| Link | URL |
|---|---|
| Login (header) | https://jiffy.ae |
| Jiffy for Business CTA | https://jiffy.ae |
| Jiffy APP (nav/footer) | https://jiffyplatforms.com |
| Email | hello@jiffy.ae |

## Syncing with Next.js site

This is a static mirror. Content lives in `website/src/config/content.ts` and `website/src/config/site.ts`. Update `index.html` manually when the React business page changes, or add a sync script later.

## Deploy

Upload the entire `b2b/` folder to any static host (S3, Netlify, nginx, etc.). No build step required.
