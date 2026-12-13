# NOIR / DIGITAL® — Arnav Bairagi

A responsive, editorial-style personal portfolio built with Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion, GSAP (ScrollTrigger), Lenis and Lucide React.

Motion: GSAP drives scroll-linked reveals and the intro; Lenis provides smooth scrolling; Framer Motion handles the mobile menu and form status. All motion is disabled under `prefers-reduced-motion`.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Personalise the content

Edit `lib/site-data.ts`:
- Update the personal profile and links (your email is intentionally not stored here).
- Add only verified technologies to `skillGroups`.
- All five projects live in `projects`. Each has a `group` (embedded / software / web / media) that places it on the project map, and appears as a card in the gallery below it. Clicking a map node or a card opens its detail view. Card positions are set in `components/project-collage.tsx` (`PLACE`), node positions in `components/project-map.tsx` (`POS`).
- To put a real screenshot on a card: add the file to `public/projects/<id>/`, then set `cover` and/or add `images` / `videos`. Cards without a photo use the illustrated covers in `components/project-art.tsx`.
- Fonts are self-hosted through `@fontsource` (no Google Fonts request).
- Empty skill groups are hidden automatically.
- `birthDate` is retained in configuration but is not rendered anywhere publicly.

## GitHub repositories

The portfolio fetches public repositories for `Arnavbairagi0AI` through `/api/github`. It filters forks and displays up to six recently updated repositories. GitHub API limits or network errors fall back gracefully; your featured projects always show.

## Contact form

Visitors fill in the form; the server sends it to your Gmail inbox, so your phone's Gmail app notifies you. Your address is never shown on the site or sent to the browser. Replying to the notification goes straight to the visitor.

Set up (about 3 minutes):
1. Turn on 2-Step Verification for your Google account.
2. Create an App Password at https://myaccount.google.com/apppasswords (pick "Mail").
3. Copy `.env.example` to `.env.local` and fill in `GMAIL_USER` and `GMAIL_APP_PASSWORD`. `CONTACT_TO` is optional (defaults to `GMAIL_USER`).
4. On your host (Vercel, Netlify, ...) add the same variables under Environment Variables, then redeploy.

Until those are set, the form tells visitors honestly that delivery isn't available yet; it never claims a message was sent. The route also has a hidden spam-trap field and a simple rate limit (5 messages per 10 minutes per visitor).

## Before deployment

- Replace `https://example.com` in `app/layout.tsx` metadata with the actual deployed domain.
- Add a real domain and hosting configuration.
- Replace project placeholders and add screenshots only for completed work.
- Review the skill list before publishing.
- Run `npm run build`.

## Structure

```text
app/
  api/contact/route.ts
  api/github/route.ts
  globals.css
  layout.tsx
  opengraph-image.tsx
  page.tsx
components/
  portfolio.tsx
  project-map.tsx
  project-collage.tsx
  project-art.tsx
lib/
  site-data.ts
```
