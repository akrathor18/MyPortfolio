# Design system

Status: proposed direction; obtain approval before replacing the existing visual identity.

## Principles
Minimal, premium, engineering-focused. Use typography, whitespace and hierarchy rather than decoration. Avoid generic AI-looking gradients, excessive glass effects and nested cards.

## Proposed semantic tokens
| Token | Light | Dark |
|---|---|---|
| Background | #FAFAFA | #09090B |
| Surface | #FFFFFF | #18181B |
| Text | #18181B | #FAFAFA |
| Muted text | #52525B | #A1A1AA |
| Border | #D4D4D8 | #3F3F46 |
| Accent/link | #1D4ED8 | #93C5FD |

These are starting values, not a mandate. Validate contrast for actual foreground/background combinations. Interactive controls need visible focus and sufficient boundaries.

## Typography
Use the existing optimized font if suitable; otherwise prefer a readable sans-serif with monospace reserved for technical labels or code. Body 16px minimum as a default, line height 1.5–1.7. Suggested heading scale: 40–56px hero desktop, 32–40px mobile, 28–36px section, 20–24px card. Use fluid sizing where helpful.

## Layout
Use a 4px spacing base: 4, 8, 12, 16, 24, 32, 48, 64, 96. Suggested content width 1120–1200px, reading width 65–75 characters, gutters 16px mobile and 24–32px desktop. Prefer subtle 8–12px radii and restrained shadows.

## Components
Primary buttons have one clear emphasis; secondary actions use outline or text treatments. Project cards emphasize title, problem, outcome and stack. Use consistent icon sizing and accessible names. Badges communicate meaningful status rather than decoration. Define hover, focus, active and disabled states.

## Implementation
Inspect existing CSS variables and Tailwind v4 setup. Centralize semantic tokens using compatible CSS/theme configuration. Avoid duplicate hardcoded palettes and introducing a second component library. Preserve existing theme behavior unless a change is approved.
