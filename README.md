# Paritosh Raikar — portfolio

Static site built with [Astro](https://astro.build). Self-hosted fonts (Newsreader, Inter Tight, JetBrains Mono via `@fontsource`), no external requests, a few lines of vanilla JS for the audience switcher and section index.

## Local development

```bash
npm install
npm run dev       # http://localhost:4321/
npm run build     # outputs to dist/
npm run preview   # serves the built site
```

Defaults match the intended target, a root user-site repo `Paritosh25102000.github.io`: `SITE_URL=https://paritosh25102000.github.io` and `BASE_PATH=/`. (GitHub Pages hostnames are lowercase.) To preview as a project repo locally: `BASE_PATH=/my-repo npm run dev`.

## Editing content

All content lives in **`src/data/site.ts`**. Optional project fields (`year`, `role`, `link`) are hidden when left empty. Anything left in `[square brackets]` would render visibly as a placeholder.

To add a social-share image, put a 1200×630 `public/og.png` in place and set `ogImage` to `'/og.png'` in `site.ts` (empty omits it). The résumé lives at `public/Paritosh-Raikar-Resume.pdf`.

## Deploying to GitHub Pages

1. Push this repo to GitHub (default branch `main`).
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which builds and deploys.

The workflow computes the config automatically:
- `SITE_URL` = `https://<repo owner, lowercased>.github.io`
- `BASE_PATH` = `/` if the repo name ends in `.github.io` (case-insensitive), otherwise `/<repo-name>`

`astro.config.mjs` reads these two env vars; every link and asset respects `BASE_URL`.

### Intended setup: user-site repo

Name the repository `Paritosh25102000.github.io`. The site is then served at `https://paritosh25102000.github.io/` with base `/`, which is also the local default.

### Deploying as a project repo instead

Use any other repo name, e.g. `portfolio`. The workflow detects this and sets `BASE_PATH=/portfolio`, so the site is served at `https://paritosh25102000.github.io/portfolio/`. For local builds that match, run `SITE_URL=https://paritosh25102000.github.io BASE_PATH=/portfolio npm run build`.

### Custom domain

1. Create `public/CNAME` containing only your domain, e.g. `example.com`.
2. Set DNS: an `A`/`ALIAS` record to GitHub Pages IPs (apex) or a `CNAME` to `paritosh25102000.github.io` (subdomain), then set the domain under Settings → Pages.
3. In the workflow, replace the computed values with `SITE_URL=https://example.com` and `BASE_PATH=/`.

## Structure

```
src/data/site.ts        all copy, links, placeholders
src/pages/index.astro   single-page home (audience switcher, section index)
src/pages/writing.astro newsletter editions (bare title + date list)
src/pages/404.astro
src/layouts/Base.astro  head/meta/OG, header, footer
src/styles/global.css   12-column grid, type, palette
public/                 favicon.svg, .nojekyll
```
