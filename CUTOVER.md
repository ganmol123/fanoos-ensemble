# Going live on GitHub Pages

The site is a static export (`npm run build` writes `out/`). `.github/workflows/deploy.yml`
builds it and publishes it to GitHub Pages on every push to `main`. DNS stays at GoDaddy;
only the website records change, and the Zoho email records are not touched.

Replace `OWNER` below with the GitHub account or organization that owns the repository.

Usage policy: GitHub Pages may not be used to run an online business or e-commerce site,
or a site "primarily directed at ... facilitating commercial transactions". This site is
informational, and tickets are sold on the venues' own sites. Keep it that way: no shop or
checkout here.

## 1. Repository

1. Create a **public** repository under `OWNER` and push `main`.
2. Settings > Secrets and variables > Actions > **Variables** > New repository variable:
   `NEXT_PUBLIC_CONTACT_ENDPOINT` = `https://formspree.io/f/mwvryjeq` (the existing form,
   so its notification emails keep going to the same people). The build fails if it's missing.
3. Settings > Pages > Build and deployment > Source: **GitHub Actions**.
4. Actions tab: run "Deploy to GitHub Pages" (Run workflow) and check it passes.
   Until a custom domain is set, `https://OWNER.github.io/<repo>/` shows unstyled pages,
   because the site loads its files from the domain root. That's expected.

## 2. Verify the domain (prevents takeover)

1. In the **owner's** settings, not the repository's (profile or organization
   Settings > Pages > Add a domain), add `fanoosensemble.com`.
2. At GoDaddy, add the TXT record GitHub shows: name `_github-pages-challenge-OWNER`,
   value as shown. Keep it for good.
3. Click Verify (DNS can take up to 24 hours). This also covers `www`.

## 3. Trial on a test subdomain (recommended)

This checks the site on GitHub Pages before anything on the live domain changes.

1. Repository Settings > Pages > Custom domain: `new.fanoosensemble.com` > Save.
2. GoDaddy: add `CNAME` `new` > `OWNER.github.io`.
3. When the DNS check passes and the certificate is issued, tick **Enforce HTTPS**.
4. Run the checks in step 6 on `https://new.fanoosensemble.com`.

## 4. Go live

1. A day ahead, at GoDaddy, set the TTL of the `www` CNAME to 600 seconds (the apex `A`
   records are already at 600), so a rollback takes effect quickly.
2. Repository Settings > Pages > Custom domain: `www.fanoosensemble.com` > Save.
   Use `www` as the primary domain: GitHub recommends it, and it is today's canonical
   address. With the apex records below, GitHub redirects `fanoosensemble.com` to `www`.
3. Make the DNS changes in step 5. Delete the `new` CNAME if you used it.
4. Wait for the DNS check and the certificate, then tick **Enforce HTTPS**. GitHub says
   this can take up to 24 hours; until then `https://` may show a certificate warning,
   so switch at a quiet time.
5. Run the checks in step 6.

## 5. DNS changes at GoDaddy

| Type | Name | Now | Change to |
|---|---|---|---|
| A | @ | 35.71.142.77 | delete |
| A | @ | 52.223.52.2 | delete |
| A | @ | (none) | add four: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |
| AAAA | @ | (none) | add four: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
| CNAME | www | sites.framer.app | `OWNER.github.io` (no repository name) |
| TXT | `_github-pages-challenge-OWNER` | (none) | value from GitHub (step 2) |
| CNAME | new | (none) | `OWNER.github.io` for the trial only; delete at go-live |

**Do not touch** (email and domain):

- `MX` @: mx.zoho.com (10), mx2.zoho.com (20), mx3.zoho.com (50)
- `TXT` @: `zoho-verification=...` and the SPF record `v=spf1 include:dc-8e814c8572._spfm...`
- `TXT` `dc-8e814c8572._spfm` (SPF include), `zmail._domainkey` (DKIM), `_dmarc` (DMARC)
- `NS` records, GoDaddy's `_domainconnect` CNAME, and anything else not in the table

No wildcard records (`*.fanoosensemble.com`): GitHub warns they allow takeovers. There are
no CAA records today; if one is added, it must allow `letsencrypt.org`, which issues
GitHub's certificates.

## 6. Checks

- `https://www.fanoosensemble.com` loads; `http://` and `https://fanoosensemble.com`
  redirect to it.
- All 11 pages: `/`, `/the-ensemble`, `/workshops`, `/news-press`, `/videos`, `/gallery`,
  `/bio-ahmadfanoos`, `/bio-mehranfanoos`, `/bio-elhamfanoos`, `/bio-sohailkarimi`,
  `/coming-soon`. Routes are exported as folders (`gallery/index.html`, from
  `trailingSlash: true` in `next.config.ts`), so `/gallery` redirects to `/gallery/` and
  old links keep working.
- `/no-such-page` shows the site's own 404 page (`404.html`).
- The nav's Concerts, Recordings and Contact links (`#tours-concerts`, `#albums`,
  `#contactt`), and the phone menu.
- Contact form: on Formspree, make sure the allowed domains (if restricted) include the
  domain being tested, and turn reCAPTCHA off if submissions fail (the site sends with
  JavaScript and has its own `_gotcha` spam trap). Send one test message; it goes to the
  band's inbox, so tell them first. Check the plan's monthly submission limit.
- Email: send a message to the band's address and reply from it.

## 7. Rollback (only while Framer is still paid)

At GoDaddy: delete the four GitHub `A` and four `AAAA` records, add back `A` @
35.71.142.77 and 52.223.52.2, and set `www` back to `sites.framer.app`. With 600-second
TTLs most visitors are back on Framer within about 10 minutes.

Keep the Framer site published and its domain connected until the new site has run for a
few days without problems; then cancel Framer before its next renewal. The contact form on
the Framer site goes through Framer, so it stops working once Framer is cancelled.

## Notes

- The SPF include at `dc-8e814c8572._spfm` includes itself, which SPF checkers usually
  flag. Worth checking with an SPF validator the next time DNS is touched.
- New concert dates go in `src/data/concerts.ts`; past ones move to the past list by hand.
