# DESIGN.md — Egg Shop (warm farm-fresh)

Direction: warm, natural, trustworthy. Cream backgrounds, golden yolk yellow for
warmth, deep leaf green for actions. Serif headings give a farm-market feel;
a clean sans keeps shopping easy to read. Not based on real example sites
(UXKIN was not connected); based on the brief.

## Color (light mode)

| Token | Value | Role |
|---|---|---|
| --cream | #FBF6EA | Page background |
| --shell | #F3EAD3 | Alternate section background, cards on cream |
| --white | #FFFFFF | Cards, inputs |
| --ink | #2B2A24 | Body text (contrast 13:1 on cream) |
| --ink-soft | #5E5A4C | Secondary text (contrast 6:1 on cream) |
| --line | #E4D9BC | Borders, dividers |
| --leaf | #2F5D3A | Primary: buttons, links, active states (white text 7.6:1) |
| --leaf-dark | #234A2D | Primary hover |
| --yolk | #F2B632 | Accent: highlights, badges, sale tags (use with ink text only) |
| --yolk-soft | #FCEBB9 | Accent tint backgrounds |
| --success | #2F7D46 | Success messages |
| --warning | #A66A00 | Warnings |
| --error | #B3261E | Errors |

Dark mode: not included in v1; the shop is light-only to keep product photos accurate.

## Typography

- Headings: Fraunces (serif), weights 600/700
- Body and UI: DM Sans, weights 400/500/700
- Scale: 14 / 16 / 18 / 22 / 28 / 40 / 56 px
- Line heights: body 1.6, headings 1.15
- Body 16px minimum; text blocks max ~68 characters

## Spacing and layout

- 8px base scale: 4, 8, 16, 24, 32, 48, 64, 96
- Section padding: 64px mobile, 96px desktop
- Content width: 1160px; text width: 680px

## Shape and depth

- Radius: 8px (inputs), 16px (cards), 999px (buttons, badges)
- One shadow: 0 6px 24px rgba(43,42,36,.08) on hover/raised cards
- Borders 1px --line on cards instead of heavy shadows

## Components

- Button primary: --leaf background, white text, pill; hover --leaf-dark; focus 3px yolk ring; disabled 50% opacity
- Button secondary: transparent, 2px --leaf border, leaf text
- Button quiet: text link with underline on hover
- Inputs: white, 1px --line, 8px radius, focus leaf border + yolk ring
- Product card: white, 16px radius, square image, name, price, add-to-cart
- Header: sticky, cream, logo left, nav center, cart right with count badge
- Footer: deep leaf background with cream text

## Imagery and icons

- Product photos: square crop, natural light, cream or wood backgrounds
- Icons: inline SVG line icons, 2px stroke, rounded caps. No emoji.
- Avoid: gradients on text, glass effects, identical three-card rows
