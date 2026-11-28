# Paritosh Raikar — portfolio

Static site built with [Astro](https://astro.build). Self-hosted fonts (Newsreader, Inter Tight, JetBrains Mono via `@fontsource`), no external requests, no client JavaScript.

## Local development

```bash
npm install
npm run dev       # http://localhost:4321/
npm run build     # outputs to dist/
npm run preview   # serves the built site
```

Defaults match the intended target, a root user-site repo `Paritosh25102000.github.io`: `SITE_URL=https://paritosh25102000.github.io` and `BASE_PATH=/`. (GitHub Pages hostnames are lowercase.) To preview as a project repo locally: `BASE_PATH=/my-repo npm run dev`.

## Filling in placeholders

All content lives in **`src/data/site.ts`**. Anything in `[square brackets]` is a placeholder and renders visibly (dashed, monospace) on the site. Find them all with:

```bash
grep -n "TODO:" src/data/site.ts
```

Also: add `public/og.png` (1200×630) and set `ogImage` in `site.ts`; put your résumé in `public/resume.pdf` and set `contact.resume` to `'/resume.pdf'`.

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
src/pages/index.astro   single-page home
src/pages/writing.astro newsletter editions
src/pages/404.astro
src/layouts/Base.astro  head/meta/OG, header, footer
src/styles/global.css   12-column grid, type, palette
public/                 favicon.svg, .nojekyll
```
