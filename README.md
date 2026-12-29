# Rawwitit Dezignz n Werrz

React (Vite) site with a small Node API for drop-alert signups. Styling is plain CSS.

## Run it

Needs Node 22.9 or newer.

```bash
npm install
cp .env.example .env   # fill in what you have
npm run dev            # site on http://localhost:5173, API on 3001
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server and API together |
| `npm run build` | Production build in `dist/`, one prerendered HTML file per page |
| `npm start` | Serves `dist/` and the API on `PORT` (default 3001) |
| `npm test` | API tests |

## Environment variables

| Name | Needed for |
| --- | --- |
| `SITE_URL` | Canonical URLs, social images, JSON-LD, sitemap. Read at build time. On Vercel it defaults to the production domain |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Sending signup emails. Port 465 uses TLS from the start, others use STARTTLS |
| `MAIL_FROM`, `MAIL_TO` | Sender, and who receives each signup |

Until all six mail settings are set, the signup form shows "That didn't go through" and the server logs what is missing.

## Deploy to Vercel

1. Push the repository and import it in Vercel. The Vite preset, `npm run build` and `dist` are picked up from `vercel.json`.
2. Add the variables above under Settings → Environment Variables.
3. Deploy. `api/drop-signup.js` becomes a serverless function.

## Where things are

| Path | Contents |
| --- | --- |
| `src/data/` | Products, page copy, contact details, SEO text |
| `src/pages/`, `src/sections/` | One file per page, one per homepage section |
| `src/components/`, `src/hooks/` | Shared UI, cart, quick view |
| `src/styles/` | `base.css` has the colours and fonts, `components.css` the buttons, dialogs and labels |
| `server/`, `api/` | Signup endpoint, shared by Express and Vercel |
| `reference/` | Capture of the original site. Not deployed |

`src/styles/utilities.css` is a fixed set of single-purpose classes taken from the original stylesheet. No CSS framework is
installed, so a class that is not in that file has to be added there first.

To add a photo, put `name-320.webp`, `name-640.webp` and so on (width in pixels) in `public/images/` and describe it in `src/data/images.json`.

## Differences from the original

`/shop` and `/drops` are extra pages. On the original those menu items scroll to homepage sections.

## Not connected

- **Payments:** checkout is a demo, as on the original. Apple Pay, Cash App Pay and the card fields do nothing.
- **Accounts:** the account button shows an information dialog only.
- **Social links:** they open the Instagram and TikTok homepages, because the original has no profile URLs.
- **Rate limiting:** signups are limited to 5 per 10 minutes per visitor, counted per server instance.
