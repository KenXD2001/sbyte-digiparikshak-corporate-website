# Brand assets — `public/logos/`

Everything the site uses for the Digi Parikshak identity lives here. **Drop a
replacement file in with the same name and the site picks it up automatically**
— no code changes required.

## Files

| File | Purpose | Used by |
|---|---|---|
| `logo-text-default.png` | The **stacked lockup** — a 230×230 rounded DP mark sitting above the "digi parikshak" wordmark, both centred on the same axis. Canvas is 870×423 with generous transparent margins. | Navbar, footer (`brandAssets.logo`) |
| `logo-only-default.png` | The **mark on its own** — a 342×340 rounded square tile in brand blue with the white DP glyph. Same artwork as the mark inside the lockup. | Favicon, browser tab, PWA icons (`brandAssets.mark` / `brandAssets.favicon`) |

Both files are PNG with a transparent background and are painted in a single
brand blue — `rgb(36, 106, 244)`, an exact match for `primary-600` — so they
sit correctly on every light surface in the site.

### The lockup is stacked, not horizontal

`logo-text-default.png` puts the mark **above** the wordmark rather than beside
it. That makes it taller than it is wide in practice (611×342 of actual
artwork), so it is sized by **height** in the UI — the `Logo` component takes a
`heightClass` prop and the image keeps its 870:423 aspect ratio via `w-auto`.
If a horizontal lockup is ever needed for a tighter space, ask the designer for
an export with the mark and wordmark side by side.

## Adding your own artwork

1. Export the artwork as **PNG** with a transparent background, at 2× the size
   it will be displayed at.
2. Keep the same filenames, or update the paths in `src/lib/brand.ts` — that
   file is the single place the site reads asset paths from.
3. If you change the lockup's dimensions, update `LOGO_LOCKUP_WIDTH` and
   `LOGO_LOCKUP_HEIGHT` in the same file so `next/image` reserves the correct
   space and the image does not shift while loading.
4. Keep the artwork in the brand blue (`rgb(36, 106, 244)`) so the lockup and
   the favicon stay visually identical.

## Brand colours

The palette is defined in `src/app/globals.css` as `--color-primary-*`.

| Token | Hex | RGB |
|---|---|---|
| `primary-600` (base) | `#246AF4` | `rgb(36, 106, 244)` |
| `primary-500` | `#4280F8` | `rgb(66, 128, 248)` |
| `primary-700` | `#0850D7` | `rgb(8, 80, 215)` |
| `primary-800` | `#0D43AD` | `rgb(13, 67, 173)` |
| `primary-900` | `#173D86` | `rgb(23, 61, 134)` |
| `primary-950` | `#122751` | `rgb(18, 39, 81)` |

Regenerate the full ramp with:

```bash
node scripts/generate:palette
```

## Typography

| Role | Family |
|---|---|
| Headings | Plus Jakarta Sans |
| Body & UI | Inter |

Both are self-hosted through `next/font` in `src/app/layout.tsx`.

> The wordmark inside the lockup is artwork, not live text, so it does not use
> these fonts. The site's own headings and body copy still do.
