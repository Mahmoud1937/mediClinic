# Clinic design system

Extracted directly from the [System section](https://www.figma.com/design/MgG2BQvIX7A3YXclxP3gdh/CLINIC-SYSTEM?node-id=365-11965) on 2026-12-16. Scope is limited to this design system; no other application screens were reviewed.

## Colors

32 resolved color tokens for each mode. Original CSS token names are preserved.

| Token | Light | Dark |
| --- | --- | --- |
| `var(--ink)` | `#0f1623` | `#e9ecf1` |
| `var(--ink3)` | `#646e7f` | `#8d97a8` |
| `var(--bg)` | `#f4f5f7` | `#0d1015` |
| `var(--line)` | `#e3e6eb` | `#2a303a` |
| `var(--ink2)` | `#566070` | `#9ca5b4` |
| `var(--surf)` | `#ffffff` | `#151920` |
| `var(--surf2)` | `#f0f2f5` | `#1c212a` |
| `var(--surf3)` | `#e7eaef` | `#252b35` |
| `var(--neu-w)` | `#eef0f3` | `#232832` |
| `var(--scrim)` | `#0f16236b` | `#00000099` |
| `var(--line2)` | `#d2d7de` | `#363d49` |
| `var(--grid)` | `#e7e7e7` | `#2b3039` |
| `var(--focus)` | `#0059c8` | `#7cc8ff` |
| `var(--pri)` | `#0059c8` | `#4cb4ff` |
| `var(--pri-ink)` | `#ffffff` | `#04122e` |
| `var(--pri-w)` | `#e8f2ff` | `#10264a` |
| `var(--pri-l)` | `#bcdcff` | `#1f4a80` |
| `var(--good)` | `#0b7a26` | `#53c556` |
| `var(--good-w)` | `#e6f5e9` | `#15291a` |
| `var(--warn)` | `#8a5a00` | `#fbc04a` |
| `var(--warn-w)` | `#fff4d9` | `#2e2410` |
| `var(--ser)` | `#a4471b` | `#f6a27a` |
| `var(--ser-w)` | `#fdece3` | `#2f1c13` |
| `var(--crit)` | `#b42324` | `#ff7b7c` |
| `var(--crit-w)` | `#fde8e8` | `#33161a` |
| `var(--amber)` | `#f5b942` | `#e3a530` |
| `var(--s1)` | `#257de0` | `#338ced` |
| `var(--s2)` | `#f47230` | `#e76624` |
| `var(--s3)` | `#00b894` | `#00a888` |
| `var(--s4)` | `#f2a600` | `#d28e05` |
| `var(--s5)` | `#ee7fac` | `#e24d8b` |
| `var(--s0)` | `#b8bec8` | `#4a515d` |

## Brand

- `var(--brand-cyan)`: `#3ad9e9`
- `var(--brand-sky)`: `#03a6f3`
- `var(--brand-blue)`: `#0075d0`
- `var(--brand-royal)`: `#0045d5`
- `var(--brand-deep)`: `#0022c9`

The exact gradient stops and Figma transform are retained in `tokens.json`. Stop positions are 0%, 28%, 55%, 80%, and 100%. This is a paint style, not a missing color token. Use for logo, sign-in panel, and hero only, as documented in the design. The JSON preserves the original transform rather than guessing a CSS angle.

## Typography

English: Inter (code headings use Inter Tight). Arabic: IBM Plex Sans Arabic in code — Noto Sans Arabic is used here until IBM Plex Sans Arabic is installed in Figma. Sizes are bound to Clinic / Typography font-size variables.

Font sizes: 12, 13, 14, 16, 20, 28px. All 19 text style definitions are retained verbatim in `tokens.json`, including weight, line height, and letter spacing. Letter spacing units are not specified by the variable-definition response, so the raw values are preserved rather than converted to CSS units.

## Spacing and shape

- Spacing: 4, 8, 12, 16, 24, 32, 48px.
- Radius: small 6px, medium 10px, large 14px, pill 999px.
- Layout: sidebar 248px, collapsed rail 72px, top bar 60px. Arabic sidebar sits on the right.

## Shadows

- **Shadow/sm**: Effect(type: DROP_SHADOW, color: #0F16230F, offset: (0, 1), radius: 2, spread: 0)
- **Shadow/md**: Effect(type: DROP_SHADOW, color: #0F16231A, offset: (0, 4), radius: 16, spread: 0)
- **Shadow/lg**: Effect(type: DROP_SHADOW, color: #0F16232E, offset: (0, 18), radius: 48, spread: 0)

## Components

The JSON includes 203 component/variant entries inside System, with source node IDs and dimensions. This is an inventory, not a complete export of vector paths, interaction wiring, or every nested component property.

## Accuracy and scope

Colors, typography definitions, effects and gradient paint were read from Figma. Spacing and layout dimensions were read from the design system's own labels and geometry. No image color sampling was used. These are resolved design values; original primitive collections and variable alias relationships are not included. Nothing has been applied to the running app.

