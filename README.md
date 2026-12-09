# Bayes Data Analytics — website

Single-page site (`index.html`) with four scrolling sections: About,
Founders, Projects, Contact. Plain HTML/CSS/JS, no build step, so it deploys
to Cloudflare Pages as-is.

## Structure

```
index.html        page content/sections (Dutch — the default language)
css/styles.css     house style — colors, type, layout (tokens documented in STYLEGUIDE.md)
js/i18n.js         English translations + NL/EN toggle logic
js/main.js         mobile nav toggle + active-section highlighting
404.html           page Cloudflare Pages serves for unknown URLs
robots.txt         allows all crawlers
_headers           Cloudflare Pages response headers (security + font caching)
assets/            favicon, founder photos, self-hosted fonts, og-image.png
                   (link-preview image for LinkedIn/WhatsApp, 1200×630)
STYLEGUIDE.md      house style reference (moss green + platinum)
```

## Editing content

Dutch is the default language and the single source of truth for copy: all
Dutch text lives directly in `index.html`, marked with `<!-- PLACEHOLDER -->`
comments for the about text, founder bios and project descriptions — replace
those with real content. Duplicate a founder/project `<article class="card">`
to add more entries.

Each translatable element has a `data-i18n="key"` attribute. When you change
Dutch text in `index.html`, update the matching key in the `en` dictionary in
`js/i18n.js` too, so the English version stays in sync. The NL/EN buttons in
the top-right of the nav swap between them and remember the visitor's choice
(`localStorage`); Dutch is shown by default for first-time visitors.

## Local preview

No build tooling required. Either:

- VS Code: install the recommended "Live Server" extension (prompted
  automatically via `.vscode/extensions.json`), then right-click
  `index.html` → "Open with Live Server".
- Or from a terminal: `npx serve .` and open the printed localhost URL.

## Working with Claude Code

This repo has `.vscode/extensions.json` recommending the Claude Code VS Code
extension. Open the folder in VS Code, accept the extension prompt (or
install "Claude Code" from the Extensions panel), and it will pick up this
project's context automatically.

## Deployment

Intended host: **Cloudflare Pages**, connected to this GitHub repo.

- Build command: none
- Build output directory: `/` (repo root)
- Custom domain: `bayesda.nl` (DNS managed in Cloudflare, domain registered
  at TransIP)

### Launch checklist

1. Cloudflare → Workers & Pages → Create → Pages → connect the
   `Bayes-Data-Analytics/website` repo (no build command, output `/`).
   It goes live on a `*.pages.dev` URL first.
2. Add `bayesda.nl` as a site in Cloudflare (free plan), then at TransIP
   replace the nameservers with the two Cloudflare shows.
3. Pages project → Custom domains → add `bayesda.nl` and `www.bayesda.nl`.
4. Email → Email Routing → forward `info@bayesda.nl` to a personal inbox;
   send a test mail.
5. Check the link preview with LinkedIn's Post Inspector once live.
6. **To do once registered:** add the KvK number (and BTW number, if any)
   to the footer — legally required for a Dutch business website.

### On/off switch

To keep the site private until launch (or take it offline later), put
**Cloudflare Access** in front of it: Zero Trust → Access → Applications →
add a self-hosted app for `bayesda.nl` (and the `*.pages.dev` URL) with a
policy allowing only your own email addresses. Removing/disabling that
application makes the site public again. No code changes either way.
