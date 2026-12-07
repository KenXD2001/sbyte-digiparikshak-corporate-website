# Design System — Digi Parikshak

Tokens live in `src/app/globals.css` (`@theme` + `:root`). Components use
semantic utilities (`bg-paper`, `text-ink`, `border-line`, `bg-brand`) —
never raw hex in components.

## Colour

| Token | Value | Use |
|---|---|---|
| brand | `#246AF4` | Primary actions, links, markers (from logo artwork) |
| brand-deep | `#0D43AD` | Hover/pressed, text on light tints (AA) |
| brand-tint | `#EEF3FE` | Tinted bands, chips |
| navy | `#122751` | Footer + CTA band (only dark surfaces) |
| ink | `#0E1B33` | Headings |
| body | `#3D4E68` | Body copy |
| muted | `#5C6E88` | Captions, meta (AA on white) |
| paper | `#FFFFFF` | Page canvas |
| mist | `#F5F8FD` | Banded sections |
| line | `#DFE7F2` | Hairlines, borders |
| success / danger / warn | `#067647` / `#B42318` / `#93370D` | Form feedback only |

## Typography

- **Manrope** 400–800: headings (tracking −0.02em/−0.03em), UI, body.
- **Source Serif 4**: editorial pull-quotes only.
- Scale: display `clamp(2.6rem,5.2vw,4.3rem)` / h1 `clamp(2.1rem,4vw,3.2rem)` /
  h2 `clamp(1.7rem,3vw,2.4rem)` / h3 `1.25rem` / body `1.0625rem` / small `0.9375rem`.
- Measure ≤ 68ch for prose.

## Layout & shape

- Container 1240px, gutter `clamp(1.25rem,4vw,2.5rem)`; section padding `clamp(4rem,9vw,7.5rem)`.
- Radius: images/cards 12px, inputs/buttons 8px. Shadows: one soft token only.
- Hairline-ruled index rows for services/sectors; alternating editorial rows
  for products; sequence diagram for the lifecycle (numbered because it is a sequence).

## Interaction

- Reveal: opacity/translateY 280ms once, IO-based, disabled under reduced-motion.
- Links: underline offset grows on hover + arrow nudges. Buttons: solid brand,
  deepens on hover. Focus: 2px brand outline, 2px offset, everywhere.
- FAQ: native `<details>` (keyboard + SR free). Nav: hover/focus dropdowns on
  desktop, native disclosure drawer on mobile. No smooth-scroll hijacking.

## Imagery

Real photography in `public/images/` (Unsplash, exam/classroom subjects),
consistent cool treatment (`saturate(.85)` + navy overlay at low opacity),
alt text that describes content, fixed aspect ratios to prevent CLS.
Diagrams (OMR sheet, lifecycle) are inline SVG drawn from the subject matter.
