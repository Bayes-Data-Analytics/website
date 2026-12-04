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
| `--silver` | `#b2aca9` | Silver | Borders, dividers, muted elements |
| `--accent` | `#355070` | Dusk Blue | Accent fill — lang-switch active pill. Used sparingly. |
| `--accent-light` | `#a4b0bf` | — | Lightened Dusk Blue — accent text/underlines on the dark green header, where the literal Dusk Blue lacks contrast |
| `--ink` | `#20261b` | — | Primary text |
| `--white` | `#ffffff` | — | Cards, contrast text on green |

Green (Dark Spruce) is the dominant brand color — it carries the header/nav,
buttons, headings and the contact section, not just small accents. Platinum
and silver are the neutrals it sits on. Dusk Blue is a deliberate highlight
color: reserved for state changes people should notice (the active nav link,
the selected language, an email-link hover) — if everything is accented,
nothing is. Because Dusk Blue is itself a dark color, text/underline uses on
the dark green header use `--accent-light` (a lightened tint) instead of the
literal brand hex, purely for legibility — fills (like the lang-switch pill)
use the literal `--accent`.

## Type

- Headings: **Fraunces** (serif, Google Fonts) — gives the green/platinum
  palette some warmth so it doesn't read as purely corporate.
- Body/UI: **Inter** (sans, Google Fonts) — neutral, highly legible at small
  sizes for data-heavy content.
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
  text and logo. Active/hover nav links turn `--accent-light`. Mobile
  dropdown uses `--green-900` for contrast against the lighter header.
- **Buttons**: green-700 fill, platinum text, `--radius`, no drop shadow —
  flat, confident, not skeuomorphic. Hover deepens to green-900.
- **Cards** (founders, projects): white background, 1px silver border, no
  shadow by default; subtle lift (`translateY(-2px)` + border color to
  green-500) on hover.
- **Language switch**: top-right of the nav, a two-segment pill (`NL`/`EN`),
  green-300 border on the green header; the active segment fills `--accent`
  with white text — the one place Dusk Blue carries a background, by design.
- **Contact card**: green-700 fill, white heading/email; email hover turns
  `--accent-light`.

## Logo

Placeholder wordmark/monogram lives inline in `index.html` (`<svg class="logo-mark">`,
a platinum circle with a Dark-Spruce "B" monogram — inverted from the green
header so it stays legible) and `assets/favicon.svg` (green circle, platinum
"B", for the browser tab where the background isn't green). Swap in a real
logo file when the organisation has one — keep the same green/platinum
relationship.

## Voice

Plain, precise, understated — the house style favours clarity over flourish
(matches a data-analytics practice). Avoid marketing superlatives; prefer
concrete statements about what the firm does.
