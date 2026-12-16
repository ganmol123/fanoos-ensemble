# Fanoos Ensemble website

A clean Next.js rebuild of https://www.fanoosensemble.com, which was built on Framer.
It exports to plain static files, and `.github/workflows/deploy.yml` publishes them to
GitHub Pages. The Framer site is the visual reference: same pages, same layout at desktop
(1200px and up), tablet (810-1199px) and phone (below 810px).

## Commands

```bash
npm install
npm run dev        # http://localhost:3000, hot reload
npm run build      # static export into out/
npm run preview    # serve out/ at http://localhost:4173
```

Screenshot comparison against the live site (Playwright; `npx playwright install chromium` once):

```bash
npm run shots:live    # capture live pages into reference/live (gitignored)
npm run shots:local   # capture the preview build into reference/local
npm run diff          # pixel diff per page and width, images in reference/diff
```

## Editing content

- Concerts (upcoming and past): `src/data/concerts.ts`. Upcoming cards are in display
  order. Use `\n` in a venue name to break the line where the card should.
- Band members (bios and The Ensemble page): `src/data/members.ts`.
- Nav, social links, album link and the contact form endpoint: `src/data/site.ts`.
- Images: `public/images/`.

## Contact form

The form posts JSON to the URL in `NEXT_PUBLIC_CONTACT_ENDPOINT`, for example
`https://formspree.io/f/<formspree-form-id>`. Copy `.env.example` to `.env.local`
for local builds. For deploys it is a repository variable (Settings > Secrets and
variables > Actions > Variables). It is read at build time, so rebuild after changing it. Without it the form shows an error on submit.

## Layout

- `src/app/(site)/`: every page with the shared header. `src/app/coming-soon/` has none.
- `src/components/`: header, footer, scroll-in `Reveal`, `Marquee` (tickers), `BioPage`,
  `YouTubeFacade` (click-to-load player); `components/home/` holds the Home sections.
- `src/fonts/inter/`: self-hosted Inter. Framer mixes two Inter versions (the 600 weight
  is Inter 3.19); both are needed for text widths to match. See the README there.
- `scripts/`: screenshot capture, pixel diff and layout comparison tools.

## Known differences from live (on purpose)

- Phone Home (below 810px): the album cover is stacked above a centred title; the Past
  Concerts carousel starts in line with the upcoming-concert cards; the whole Contact
  section (text and form) has 24px side margins, with the booking line and the
  "Alternatively..." sentence at 13px so they fit.
- Home concerts, all widths: upcoming concerts come before Past Concerts. The upcoming
  cards are a row of four on desktop (1200px and up) and 2x2 on tablet, with equal heights and the Get Tickets buttons along the bottom;
  live stacks them in one column. On phone they stay stacked, with a 120px photo strip
  (each photo's focal point is `imagePosition` in `src/data/concerts.ts`).
  Everything else on tablet and desktop still matches live.
- Home, 810px and up: 60px from the past-concert cards to the Contact heading; live
  leaves 37px.
- Nav, every page, 810-879px: links at 14px with 16px gaps instead of 15px/20px, so
  "Home" no longer sits on top of the logo as it does on live below 855px. From 880px up
  the nav matches live.
- News & Press at 864-1203px and Videos: live's fixed page heights clip a few pixels;
  here nothing clips.
- URLs end in a slash (`/gallery/`, set by `trailingSlash` in `next.config.ts`); the
  old form (`/gallery`) redirects there.
- Gallery tickers and the press ticker run on CSS animations. Speeds and directions
  match live; the start position can differ.

See `CUTOVER.md` for going live.
