# CC Remaps — Website

Static marketing website for **CC Remaps**, a Manchester car remapping and
ECU tuning business. 67 pages built to the Claude Code local-service
blueprint — home, service pages, area/region pages, testimonials, contact,
about, blog, and legal pages.

## Tech

Plain static HTML/CSS/JS. **No build step.**

```
/                                   home
/services/{service}-manchester/     service pages
/areas/car-remapping-{area}/        area + region pages
/testimonials/ /contact/ /about/    core pages
/blog/                              blog + posts
/thank-you/ /privacy-policy/ /terms-of-service/
assets/styles.css  assets/site.js  assets/favicon.svg  assets/og.png
content/pages.json                  page manifest (nav/footer source of truth)
sitemap.xml  robots.txt  _redirects
```

## Deploy (Cloudflare Pages)

- Connect this repo, deploy from `main`
- **Build command:** none
- **Output directory:** `/`

The pages use root-absolute paths (`/assets/…`), so the site must be served
over HTTP — opening a file directly via `file://` won't load the CSS.

See `BUILD-NOTES.md` for structure details, the redirect map, and the list of
placeholders to swap before launch (Google Place ID, social links, real
before/after photos, review figures, FormSubmit activation).
