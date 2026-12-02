# Bayes Data Analytics — House Style

Single source of truth for colors, type and spacing. The CSS tokens in
[`css/styles.css`](css/styles.css) (`:root` block) implement exactly these
values — change the look of the whole site by editing them there.

## Palette

| Token | Hex | Use |
|---|---|---|
| `--moss-900` | `#2F3B2A` | Darkest moss, body text on light backgrounds |
| `--moss-700` | `#4A5D43` | Primary brand color — nav, headings, buttons |
| `--moss-500` | `#6E8363` | Mid accents, links, icon strokes |
| `--moss-300` | `#A9B99F` | Soft accents, hover tints |
| `--platinum-100`| `#F5F5F2` | Page background |
| `--platinum-300`| `#E5E4E2` | Platinum — card backgrounds, section dividers |
| `--platinum-500`| `#C7C6C3` | Borders, rules |
| `--ink` | `#1F241C` | Primary text |
| `--white` | `#FFFFFF` | Cards on dark sections, contrast text |

Moss green is the brand color (used for the logo mark, nav, buttons, section
labels); platinum is the neutral it sits on (backgrounds, cards, dividers).
Avoid introducing extra hues — tints/shades of the two above cover every use
case, which is what keeps the site feeling designed rather than decorated.

## Type

- Headings: **Fraunces** (serif, Google Fonts) — gives the moss/platinum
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

- **Buttons**: moss-700 fill, platinum-100 text, `--radius`, no drop shadow —
  flat, confident, not skeuomorphic.
- **Cards** (founders, projects): platinum-300 background, 1px platinum-500
  border, no shadow by default; subtle lift (`translateY(-2px)` + border
  color to moss-500) on hover.
- **Nav**: sticky, platinum-100 background with a bottom hairline border;
  active section link underlined in moss-700.
- **Language switch**: top-right of the nav, a two-segment pill (`NL`/`EN`),
  platinum-500 border, active segment filled moss-700 on platinum-100 text.

## Logo

Placeholder wordmark/monogram lives inline in `index.html` (`<svg class="logo-mark">`,
a moss-700 circle with a platinum "B" monogram) and `assets/favicon.svg`.
Swap in a real logo file when the organisation has one — keep the same moss/
platinum relationship (mark on a light platinum field, or inverted on moss).

## Voice

Plain, precise, understated — the house style favours clarity over flourish
(matches a data-analytics practice). Avoid marketing superlatives; prefer
concrete statements about what the firm does.
