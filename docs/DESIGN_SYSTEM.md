# Creative developer design system

**Phase 4.5 owner decision.** Place industrial training between Projects and Skills. Preserve the original four skills categories, two equal desktop columns, icon-and-label lists and two Core badges. Use a left-aligned heading and accessible technology descriptions. Follow with About and a compact education record.

**Approved Phase 4.4 showcase.** The owner selected equal-width project cards with real application previews, retained feature lists and shared filter state across grid and chronological views. Two columns begin at 960 px. Narrower layouts stack in source order. This decision supersedes the asymmetric project spans, editorial layout and interactive explorer proposals. Use the approved hero's emerald accents, browser-frame details and restrained lighting.

Phase 4.3R supersedes the earlier monochrome visual direction. The owner rejected the boxed hero because it resembled a dashboard and lacked a distinctive developer identity. Follow the [approved reference](design/hero-reference.png) for the open hero, neutral navy surfaces, emerald and teal accents, orbital editor illustration and quiet sticky header. Use bento grids selectively where they improve browsing. Preserve the typography, geometry, accessibility and theme contracts below.

| Role | Proposed light | Dark |
|---|---|---|
| Canvas / surface / elevated | #F6FAF8 / #FFFFFF / #E8F3EE | #080C10 / #0D141A / #141C24 |
| Foreground / secondary / border | #14251F / #405A50 / #CEDFD7 | #F5F7FA / #A1AAB8 / #26343D |
| Accent background / on accent | #00684E / #FFFFFF | #34E8A5 / #082018 |
| Accent foreground / teal | #00684E / #087367 | #34E8A5 / #14B8A6 |
| Accent hover / active | #005A43 / #004A38 | #64F2BC / #21CE91 |
| Accent border / focus | #347D68 / #00684E | #3D9B80 / #34E8A5 |
| Accent muted / glow | #DBF1E8 / translucent teal | #112A24 / translucent teal |

Use dark text on bright emerald fills. Keep the reference’s high-contrast neutral project action. The monochrome palette and ratios below document the Phase 4.1 baseline. Validate updated token pairs and actual controls separately.

For the revised palette, the lowest contrast across canvas, surface and elevated backgrounds is 5.43:1 light and 6.02:1 dark for muted text, 5.98:1 and 10.83:1 for accent text, and 4.32:1 and 5.08:1 for accent borders. Accent action labels reach at least 6.80:1 light and 8.37:1 dark across default, hover and active fills. Reserve the softer decorative borders for visual dividers.

**Decision status.** The owner approved a monochrome, asymmetric bento portfolio, light and dark themes, and restrained motion. The values and component treatments below are Phase 3 recommendations for Phase 4 review. Existing Phase 2 copy is the content source. [Wireframes](UI_BLUEPRINT.md) · [Interaction specifications](UI_UX.md)

## Color roles

Each name below denotes a semantic CSS custom property. Values are opaque sRGB. Apply them to the page, both project views, detail pages, overlay and 404s. Screenshots retain their original colors. Use technology logos at their normal proportions, with a visible text label.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--background` | #FAFAFA | #09090B | Canvas and sticky header |
| `--surface` | #FFFFFF | #18181B | Cards and reading panels |
| `--elevated` | #F4F4F5 | #27272A | Disclosures, dialog and secondary hover |
| `--foreground` | #09090B | #FAFAFA | Headings, body, meaningful icons and underlined links |
| `--secondary-foreground` | #52525B | #A1A1AA | Supporting prose |
| `--muted-foreground` | #62626B | #9898A3 | Captions and metadata |
| `--border` | #D4D4D8 | #3F3F46 | Decorative separators |
| `--control-border` | #707079 | #85858E | Essential control and diagram boundaries |
| `--input` / `--input-foreground` | surface / foreground | surface / foreground | Fields or selectors with control-border |
| `--primary` / `--on-primary` | #09090B / #FAFAFA | #FAFAFA / #09090B | Primary action |
| `--primary-hover` / `--primary-active` | #27272A / #3F3F46 | #E4E4E7 / #D4D4D8 | Same on-primary label |
| `--secondary` / `--on-secondary` | surface / foreground | surface / foreground | Outlined action |
| `--secondary-hover` / `--secondary-active` | elevated / background | elevated / background | Active adds inset 2px control-border |
| `--selected` / `--on-selected` | primary / on-primary | primary / on-primary | Selected filter or view plus checkmark |
| `--disabled` / `--on-disabled` | elevated / muted-foreground | elevated / muted-foreground | Native disabled state, no hover or opacity fade |
| `--focus-ring` | #18181B | #FAFAFA | 2px solid outline, 3px offset exposing underlying surface |
| `--success` | #166534 | #86EFAC | Confirmed success with check and text |
| `--warning` | #784500 | #FCD34D | Stale data with clock and text |
| `--error` | #991B1B | #FCA5A5 | Failure with alert icon and text |
| `--activity-0…4` in ascending order | #F4F4F5, #D4D4D8, #A1A1AA, #52525B, #18181B | #27272A, #52525B, #71717A, #A1A1AA, #FAFAFA | GitHub's reported NONE through FOURTH_QUARTILE. Missing data is a separate labeled state |

### Contrast evidence

Calculated from (lighter relative luminance + 0.05) / (darker relative luminance + 0.05), using linearized sRGB. Values below are the **lowest** across canvas, surface and elevated backgrounds unless stated. Normal text target 4.5:1, large text and essential non-text boundaries 3:1. These are token calculations. Phase 4 must check actual composited states, focus visibility, overlays and forced colors in a browser. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

| Pair or state | Light ratio | Dark ratio |
|---|---:|---:|
| Foreground on neutral surfaces, including secondary action states | 18.10 | 14.27 |
| Secondary text | 7.03 | 5.81 |
| Muted text, including disabled labels | 5.49 | 5.22 |
| Control border on neutral surfaces | 4.46 | 4.07 |
| Focus ring against offset surface | 16.12 | 14.27 |
| On-primary on default / hover / active | 19.06 / 14.27 / 10.01 | 19.06 / 15.68 / 13.46 |
| Success / warning / error text | 6.49 / 7.21 / 7.56 | 10.61 / 10.33 / 7.85 |
| Decorative border | 1.34 | 1.43 |

The extra control-border token fixes the low contrast of the starting divider colors. Selected controls inherit the primary pair. A focus outline around image controls needs a solid surface backplate. Heatmap levels are tonal encodings accompanied by an equivalent date/count view and a labeled legend. Status text supplies meaning when color is unavailable.

## Type

Retain Geist for reading and Geist Mono for dates, diagram edge labels and technical identifiers. Both already ship via `next/font`. Map Tailwind's font-sans and font-mono to the actual generated CSS variables. Use sentence case and normal wrapping. Measurements below assume a 16px root. Implement sizes as rem and bounded fluid values that respond to browser text resizing.

| Role | 320–375px → 1440px | Weight | Line height | Tracking |
|---|---|---:|---:|---:|
| Display / hero name (single display use) | 36 → 60px | 650 | 1.08 | −0.035em |
| Project page h1 | 32 → 48px | 650 | 1.12 | −0.025em |
| Section h2 / hero role | 26 → 36px | 600 | 1.18 | −0.02em |
| Card h3 | 20 → 24px | 600 | 1.3 | −0.01em |
| Body / introduction | 16 → 18px | 400 | 1.6 | normal |
| Secondary body | 16px | 400 | 1.55 | normal |
| Control label | 14 → 16px | 550 | 1.4 | normal |
| Caption / metadata | 14px | 450 | 1.45 | normal |
| Technical label / code | 14 → 16px mono | 450 | 1.5 | normal |

Example hero size is `clamp(2.25rem, 1.82rem + 2.15vw, 3.75rem)`. Size headings for their semantic role independently of the column span. Long titles may take multiple lines.

## Geometry

Use a 4px base. Spacing steps are 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 and 96px. Max grid content width 1200px, centered inside viewport gutters. Limit prose to 68ch. Align headings, metadata, and action groups to the same column edges.

| Viewport | Columns | Min gutter | Grid gap | Card padding | Between sections |
|---|---:|---:|---:|---:|---:|
| Below 768px | 1 | 16px | 16px | 16px at 320, 20px at 375 | 48px |
| 768–1023px | 6 | 24px | 20px | 24px | 64px |
| 1024px and up | 12 | 32px | 24px | 24px, 32px for lead cards | 80px |

Use `repeat(n,minmax(0,1fr))` and natural-height rows. Give grid and flex children `min-width:0`. Nested inline groups wrap in source order. Avoid dense auto-placement. Use 8px radii for buttons/images, 12px for framed cards, 4px for technical labels. Cards have a single 1px divider. Reserve a soft shadow for the lightbox or open navigation overlay. In dark mode use the surface change and outline for separation.

## Component treatments

- **Hero.** Set the introduction flush left. Pair an 8-column name/role block with a quieter stack block. Group the primary project link, current resume action and contact link, then social links. Preserve the three resume anchors verbatim, including class strings. Scope theme token mappings and outer layout to accommodate them.
- **Project cards.** Put the real screenshot above title, summary, a wrapping technology list and actions. Underline inline source/demo links. The title or named case-study link is the main target. Avoid whole-card click handlers around nested links. Secondary entries use compact previews.
- **Controls.** Minimum target 44×44px, padding 8px vertically and 16px inline, with space to wrap. Chips use an outline in the rest state and a check plus inverse fill when pressed. View buttons share an outlined group with an explicit group name. Disabled controls retain legible labels. Text links retain an underline in prose at rest, thicker on hover.
- **Information blocks.** Use open text for experience and narrative sections, a quiet border for education and genuine grouping for skills. A single 20px icon may identify a group. Use 16px icons in labeled buttons. Decorative icons are hidden from accessibility APIs.
- **Gallery and data.** Captions live on opaque surfaces. The dialog uses elevated surface, wrap-capable caption and text-labeled controls or accessible icon buttons. Heatmap cells use 2px separation and a limited legend. Diagrams use control-border arrows, foreground labels and neutral shape fills.

## Theme contract

Default mode is System. Resolve via `prefers-color-scheme`. Persist an explicit Light or Dark override and restore System by clearing it. Use an accessible three-choice native control labeled “Color theme”. Match browser controls with `color-scheme`. Render theme-neutral DOM in both modes. Bootstrap timing, hydration and storage failure behavior are specified in [Architecture](ARCHITECTURE.md).

## Project detail presentation

Case studies reuse existing surface, foreground, border and emerald focus tokens in both themes. Give the product name the strongest typographic emphasis and identify the project category in Geist Mono. Use a single framed screenshot in the introduction, a compact metadata strip and open editorial sections with a 68-character reading measure. Separate diagram nodes with labeled, directional arrows. Use contained screenshot images and static feedback without decorative motion.
