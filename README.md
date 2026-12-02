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
assets/            logo/favicon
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

See the project notes shared in chat for the Cloudflare/TransIP DNS and
`info@bayesda.nl` email routing setup steps.
