# CC Remaps — Full Site Rebuild (Claude Code blueprint)

Static site rebuilt to `CLAUDECODESITESPEC.md`, in CC Remaps' lime-on-dark brand.
67 HTML pages. No build step — it's plain static HTML/CSS/JS.

## Deploy
Serve from the web root (Cloudflare Pages: build command = none, output dir = `/`).
Must be served over HTTP — the pages use root-absolute paths (`/assets/…`), so
opening a file directly with `file://` won't load the CSS.

## Structure
```
/                                   home
/services/                          services index
/services/{service}-manchester/     × 10 service pages
/areas/                             areas index
/areas/car-remapping-{area}/        × 46 (43 towns + 3 region hubs)
/testimonials/ /contact/ /about/    core pages
/blog/ + /blog/dpf-cleaning-vs-removal/
/thank-you/ (noindex) /privacy-policy/ /terms-of-service/ (noindex)
assets/styles.css  assets/site.js  assets/favicon.svg  assets/og.png
content/pages.json                  page manifest (nav/footer/CMS source of truth)
sitemap.xml  robots.txt  _redirects
```

## URL change + redirects
Adopted the brief's nested URLs. `_redirects` has 100 × 301s from the old flat
slugs so existing links/SEO carry over:
- `/{service}-manchester/`            → `/services/{service}-manchester/`
- `/car-remapping-{area}/`            → `/areas/car-remapping-{area}/`
- `/dpf-cleaning-{area}/`             → `/areas/car-remapping-{area}/` (area page covers DPF)
- `/dpf-egr-adblue-solutions-manchester/` → `/services/dpf-egr-adblue-manchester/`

`_redirects` is Cloudflare Pages format. On Apache/Hostinger, convert to `.htaccess` 301s.

## PLACEHOLDERS — swap before / soon after launch
| What | Where | Current placeholder |
|---|---|---|
| Star rating | hero pill, testimonials, LocalBusiness schema | `5.0` |
| Review count | hero pill, testimonials | `150+` |
| Google Place ID | "View all reviews on Google" links | none (links are `#`) |
| Facebook / YouTube | footer social icons | `#` |
| Price-from figures | hero/service price anchors | ECU/most £199, DPF £129, diag £49, gearbox £249, stage-2 £279 (edit in `partials.py`/`content_data.py` if regenerating) |
| Before/after photos | every `.ba-slot` gallery tile | grey "photo slot" placeholders — drop in real images |
| Reviews text | testimonials + review cards | realistic sample reviews (`REVIEWS` in partials.py) |
| Form endpoint | all quote forms | `https://formsubmit.co/info@ccremaps.co.uk` (activate FormSubmit once) |

## Conversion elements (all present, per spec §4)
Promo bar (WhatsApp save-10%), sticky header + tap-to-call, hero quote form,
price anchor, trust ticks, sticky WhatsApp float, before/after galleries,
review cards + Google CTA, FAQ accordions, full-bleed CTA band, service pill
rows, footer with areas.

## SEO
Unique title/meta/canonical/OG per page, one H1, JSON-LD on every page
(`AutoRepair` + `AggregateRating`, plus `Service`/`Offer`, `BreadcrumbList`,
`FAQPage`, `City` on areas, `Article` on the blog post). All validated.

> Area copy is localised per town (roads, nearby towns, landmarks) but is a
> starting point — enrich the top-priority towns with real local detail and
> genuine photos to rank hardest.
