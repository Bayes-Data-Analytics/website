# Bayes Data Analytics — House Style

Single source of truth for colors, type and spacing. The CSS tokens in
[`css/styles.css`](css/styles.css) (`:root` block) implement exactly these
values — change the look of the whole site by editing them there.

## Palette

| Token | Hex | Name | Use |
|---|---|---|---|
| `--green-900` | `#273a20` | — | Darkest green, hover/emphasis states |
| `--green-700` | `#344d2a` | Dark Spruce | Primary brand color — header/nav, buttons, headings, contact card |
| `--green-500` | `#71826a` | — | Mid accents, hover borders |
| `--green-300` | `#aeb8aa` | — | Soft tint — chips, founder photo circles |
| `--platinum` | `#eef0f2` | Platinum | Page background, light text on green |
| `--platinum-tint`| `#e4e8e7` | — | Alternating section background (green-tinted platinum) |
| `--silver` | `#b2aca9` | Silver | Borders, dividers, muted elements, email-link hover on the contact card — **not used in the header** |
| `--ink` | `#20261b` | — | Primary text |
| `--white` | `#ffffff` | — | Cards, contrast text on green |

Green (Dark Spruce) is the dominant brand color — it carries the header/nav,
buttons, headings and the contact section, not just small accents. Platinum
and silver are the neutrals it sits on. Three colors, no fourth accent.
The header uses only green and platinum: no silver there. State changes in
the header (active/hovered nav link, selected language) are shown with
platinum — an underline on nav links, a platinum fill on the language switch.

## Type

- Headings: **Schibsted Grotesk** (sans, Google Fonts, 600/700) — a
  newspaper grotesk: precise and plain, with enough character that the
  green/platinum palette doesn't read as purely corporate.
- Body/UI: **Instrument Sans** (sans, Google Fonts, 400–700) — slightly
  narrower and warmer than a default UI sans, legible at small sizes; use
  `font-variant-numeric: tabular-nums` for figures in tables/KPIs.
- Brand: **Source Serif 4** (serif, Google Fonts, 600) — **only** for the
  company name/wordmark in the nav and the "B" monogram (`--font-brand`).
  Not for headings or body text.
- All three are **self-hosted** (latin subset, `.woff2` in `assets/fonts/`,
  declared via `@font-face` at the top of `styles.css`) — don't link Google
  Fonts directly, since that sends visitors' IP addresses to Google (GDPR).
  Adding a new weight/style means downloading that file too.
- Scale: `--step-0` (16px body) up to `--step-5` (hero), defined as CSS
  variables in `styles.css` using a ~1.2 ratio. Don't hardcode font sizes in
  component rules — reference the step variables.

## Spacing & shape

- Spacing scale is in multiples of `--space-1` (8px): `--space-2` (16px),
  `--space-3` (24px), `--space-4` (32px), `--space-6` (48px), `--space-8` (64px).
- Corner radius: `--radius` (12px) for cards/buttons, `--radius-sm` (6px) for
  small chips/tags.
- Max content width: `--content-width` (1120px), centered with side padding
  `--space-3`/`--space-4` depending on viewport.

## Components

- **Header/nav**: solid `--green-700` background (sticky), light platinum
  text and logo. Active/hover nav links get a platinum underline (no silver
  anywhere in the header). Mobile dropdown uses
  `--green-900` for contrast against the lighter header.
- **Buttons**: green-700 fill, platinum text, `--radius`, no drop shadow —
  flat, confident, not skeuomorphic. Hover deepens to green-900.
- **Cards** (founders, projects): white background, 1px silver border, no
  shadow by default; subtle lift (`translateY(-2px)` + border color to
  green-500) on hover.
- **Language switch**: top-right of the nav, a two-segment pill (`NL`/`EN`),
  green-300 border on the green header; the active segment fills platinum
  with dark green text.
- **Contact card**: green-700 fill, white heading/email; email hover turns
  silver.

## Logo

Placeholder wordmark/monogram lives inline in `index.html` (`<svg class="logo-mark">`,
a Dark-Spruce circle with a 1.5px platinum edge and a platinum "B" in
Source Serif 4 — the edge keeps it defined against the green header) and `assets/favicon.svg` (green circle, platinum
"B", for the browser tab where the background isn't green). Swap in a real
logo file when the organisation has one — keep the same green/platinum
relationship.

## Voice

Plain, precise, understated — the house style favours clarity over flourish
(matches a data-analytics practice). Avoid marketing superlatives; prefer
concrete statements about what the firm does.
