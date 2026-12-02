# Bayes Data Analytics website

Current stack: plain static HTML/CSS/JS (`index.html`, `css/styles.css`,
`js/*.js`), no build step, deployed as-is to Cloudflare Pages. House style
is documented in [STYLEGUIDE.md](STYLEGUIDE.md); the NL/EN language toggle
setup is documented in [README.md](README.md).

This was a deliberate choice while the site was a single scrolling landing
page with four static sections — a build step and framework would have been
pure overhead for that scope.

## When to migrate to Astro

Revisit this decision and migrate to [Astro](https://astro.build) once the
site actually needs what it provides — don't migrate preemptively. Concrete
triggers, any one of which is reason enough:

- The site grows beyond one page (multiple routes to manage).
- Content becomes data-driven rather than hand-edited HTML — e.g. a blog,
  case studies, or a projects list that should come from Markdown/MDX
  content collections instead of copy-pasted `<article class="card">` blocks.
- Real interactive components are added (widgets, forms with client-side
  logic, anything stateful) — Astro's islands architecture keeps JS scoped
  to just those components instead of hand-rolling more vanilla JS modules
  like `js/i18n.js`/`js/main.js`.
- The NL/EN i18n setup outgrows the current hand-rolled approach (duplicate
  dictionaries, more languages, or translated routes) — Astro has first-class
  i18n routing.

If/when migrating: preserve the palette and component rules in
STYLEGUIDE.md exactly (don't redesign while also changing frameworks), carry
over the Dutch-default/English-toggle behavior, and note that this
environment had no Node.js installed as of the vanilla build — confirm a
Node toolchain is available (or set one up) before introducing an Astro
build step, since Cloudflare Pages will need `npm install && npm run build`
to work in CI.
