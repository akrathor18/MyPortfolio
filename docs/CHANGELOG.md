# Changelog

Record significant changes under Added, Changed, Fixed, Removed or Security. Include validation results and any known limitations. Use release dates and versions only when established by the repository.

## Unreleased

### Added
- Proposed agent instructions, project context, design system, UI/UX guidelines, architecture standards, content reference and implementation roadmap.

### Changed
- Aligned project documentation and the roadmap with the verified static-export architecture. Recorded Phase 0 as complete.
- Documented the permanent GitHub-hosted resume contract. Reclassified the Phase 0 resume finding as an intentional architecture decision. The three source anchors match the baseline verbatim.
- Updated the deployment workflow to use `npm ci` and require lint, production build and static artifact validation before deploying. Documented local static preview in the README.
- Changed screenshot rendering to unoptimized Next Image. Thumbnails use lazy loading and the lightbox uses their original image dimensions and URLs.

### Fixed
- Escaped JSX text without changing the rendered wording, removed confirmed unused imports, corrected list and thumbnail button markup, and removed the duplicate About ID.

### Security
- Reviewed the locked dependency tree with npm audit and cross-checked published Next.js advisories. Dependency versions and the lockfile were preserved. Firebase serves the export without a request-time Next.js server or image optimizer.

### Validation
- ESLint went from 18 errors and 2 warnings to zero errors and zero warnings. No rules were suppressed.
- The first production build could not fetch Geist from Google Fonts. The network-enabled retry succeeded and generated all five project detail pages.
- Windows static export validation passed for the homepage, five detail routes, custom 404, sitemap, robots and 51 referenced assets. Strict casing failed on Windows at the merged top-level `Projects` directory. Linux CI requires exact casing before deployment. Docker's Linux engine was unavailable locally.
- npm audit returned zero findings, including when explicitly using the public npm registry. Maintainer advisories still cover the installed Next.js version. Examples include [server component denial of service](https://github.com/vercel/next.js/security/advisories/GHSA-q4gf-8mx6-v5v3), [image optimizer code execution on Linux](https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw) and [SVG rejection bypass](https://github.com/vercel/next.js/security/advisories/GHSA-7qx7-33qx-rqx2). These request-time features are absent from the Firebase export. Evaluate Next.js 16.5.0 or a newer patched 16.x release with owner approval.
- Git diff whitespace checks passed. GitHub Actions, the Firebase emulator and browser interactions were not run.

### Linux export finalization
- Passed a clean build in a disposable Linux container using Node.js 20.11.1 and the lockfile. `npm ci`, lint, the production build and `npm run validate:export -- --exact-case` all completed successfully.
- Next.js copied the uppercase public screenshot tree and generated the lowercase project route tree separately. The strict validator checked the homepage, all five project detail pages, custom 404, sitemap, robots and 51 referenced assets. A recursive comparison confirmed that `out/Projects/` matched `public/Projects/` byte for byte.
- Windows lint, build and normal export validation also passed. The strict Windows run reproduced the expected merged-directory failure at `/projects/studyhub/index.html`.
- Verified that the production workflow runs only on pushes to `master`. Validation ran locally without Firebase or deployment credentials.
- Linux `npm ci` reported 17 advisories (1 low, 3 moderate, 11 high and 2 critical), whereas the earlier Windows audit reported none. No dependency changes were made.

### Phase 2 content modernization
- Rendered the Full-Stack Developer role in the initial homepage HTML and aligned search descriptions, social metadata and the Person JSON-LD with the visible profile.
- Updated About with the completed diploma, 81.9% overall and approximately six months of industrial training at IndyBytes, Mohali. Exact dates, official title and publishable responsibilities remain pending. Journey stays inactive.
- Updated skill categories, contact copy and the StudyHub, ChatSpark and UrbanMart summaries. Recorded source evidence in CONTENT.md. Removed stale student and availability copy, unsupported profile counts, production-readiness claims in the featured summaries and UrbanMart's development-hours estimate.
- Preserved all three GitHub resume anchors, project routes, source and live links, and asset references. No dependencies changed. The unresolved Linux dependency advisories remain a separate pre-release task in the roadmap.

- Phase 2 Windows lint, production build, static export validation and whitespace checks passed. The export validated all five project routes and 51 assets. Generated HTML checks confirmed the visible role, education, training, skills, featured summaries, metadata and JSON-LD. A fresh Linux exact-case build and browser interaction checks were outside this validation run.

### Phase 3 UI/UX planning

- Completed the documentation phase for the owner-approved monochrome bento direction and both themes. Specified color roles with calculated contrast, Geist type, spacing, motion and component states in [Design system](DESIGN_SYSTEM.md).
- Recorded the recruiter journey, interaction contracts and accessibility requirements in [UI/UX](UI_UX.md). Added desktop, tablet and mobile homepage and detail wireframes in [Layout blueprint](UI_BLUEPRINT.md).
- Compared contribution data sources, theme implementations and diagram rendering approaches in [Architecture](ARCHITECTURE.md). Recommended a build-time public-visibility calendar snapshot, native theme controls and static SVG with equivalent text. New credentials, collection and publishing are pending separate decisions.
- Documented source findings, component reuse, Phase 4 batches, acceptance criteria and rollback in [Implementation plan](IMPLEMENTATION_PLAN.md). Updated the [roadmap](ROADMAP.md) with the approval gate and Phase 5 verification scope.
- Reviewed repository sources, screenshot paths and sizes, and calculated contrast for the proposed solid color pairs. No application implementation, build, export, browser session or assistive-technology test was part of this documentation phase. Phase 4 awaits explicit owner approval.
- Validation passed for `git diff --check`, the new documents' whitespace, relative documentation links and all five selected preview paths with exact spelling and case. A working-tree checksum comparison against the start of Phase 3 found changes only to the seven requested documents, preserving earlier Phase 2 edits.

### Phase 4.1 design foundation and theme

The starting working tree was clean at `4104ad3`. Baseline ESLint and the static production build passed. The shared layout loaded Geist and Geist Mono. Both root palettes were dark with emerald actions. There was no preference control, saved choice, system-mode CSS or pre-paint initializer.

| Baseline inventory | Evidence and regression concern |
|---|---|
| Colors | `src/app/globals.css` defined background/foreground, card, popover, primary, secondary, muted, accent and destructive pairs, border, input, ring, fadePrimary, chart 1–5 and sidebar surface/foreground, primary, accent, border and ring. Root white on emerald was about 2.54:1. Selection used #0AAD9D on #04201B and the scrollbar used #6B7280 on black. |
| Literal colors in components | Footer used `bg-black`. Gallery overlays used black at 0/10/50/70/85%, white text and a 10% white border. Gradients used transparent stops and the hero used transparent gradient text. AnimatedBackground contains technology-specific icon/glow colors. Screenshot pixels and original image URLs are independent of the theme. |
| Motion | Global utilities provided float-up (infinite) and fade-in. Components used bounce, pulse, menu enter/slide, opacity/color/transform/all transitions, hover scaling/rotation/translation and 200/300/500ms durations. AnimatedBackground ran a pointer-responsive animation frame loop. Contrast, sticky layers, transforms used for positioning and visible focus require regression checks across themes. |
| Resume | Hero and both Navigation variants use the same owner-managed GitHub URL and `download="Ashish Resume.pdf"`. Each has its own class string, Download icon and label. The baseline source for all three complete anchors is versioned at the revision above. |

- Implemented the documented light/dark palette, action states, text, borders, focus, statuses, five activity levels, Geist type roles, spacing, gutters, radii, reading/content widths and motion tokens in `src/app/globals.css`. Existing component color utilities map to the semantic roles. Removed unused chart/sidebar mappings and float-up styling. The footer now uses the surface token in `src/components/Footer.jsx`.
- Added a static head initializer in `src/app/layout.js` and `src/lib/theme.js`. CSS follows OS changes in System mode. Explicit Light/Dark overrides use a namespaced local storage key. Clearing the override restores System. Blocked storage permits a document-local choice. Only the root attribute can differ before hydration.
- Added the native labeled control in `src/components/ThemeSelect.jsx`. Phase 4.2 owns public navigation integration. Reduced-motion settings disable decorative CSS movement and pause the frame loop in `src/components/AnimatedBackground.jsx`. Project screenshots, layouts and resume markup were preserved.
- A 320px browser check found that a long contact address pushed its trailing icon beyond the viewport with the new font binding. Allowing long link text to wrap fixed the overflow. The rebuilt homepage fit at 320, 375, 768, 1024 and 1440px. Its existing JavaScript background also held still with reduced motion enabled.
- Before and after foundation changes, lint and production build passed. The Windows export validator found the homepage, all five project routes, the custom 404, robots, sitemap and 51 assets. Compared exported text, headings, buttons, link/image attributes and metadata against baseline. All three complete resume anchors match the baseline source.
- Headless Chrome exercised OS light/dark changes, saved override on reload, reset to System, cross-document storage changes, unavailable storage, native selector keyboard input, visible focus, forced-colors focus and reduced-motion CSS. The exported homepage filter and timeline worked. No hydration or runtime errors were observed on the exercised homepage and detail page. Computed contrast was 19.06:1 for body text and the primary action in both themes, and 6.04:1 light / 6.21:1 dark for muted text on the footer. These are sampled pairs, not a site-wide WCAG conformance audit.
- Phase 4.1 is complete. The final diff passed whitespace checks. The documented palette and dependencies were preserved. Selector integration, existing component-specific hover styles and later layout work remain pending. This batch did not repeat Linux exact-case validation, manual screen-reader checks, cross-browser testing or a remote resume download.

### Phase 4.2 shared shell

- Preserved the Phase 4.1 working-tree changes. Baseline lint, production build and export checks passed. The original navigation linked to Home, About, Skills, Projects and Contact. The project return path was `/#projects`, and both 404 recovery links used Home and Projects.
- Added a monochrome sticky header, AK. home link, active homepage section, native theme selector and an accessible mobile disclosure. Below 1200px, the disclosure closes on Escape, destination selection or focus leaving the header. Without JavaScript, compact navigation links remain available in document flow.
- Added a shared skip link and distinct main and top targets. Section links land on named, focusable regions. The global scroll offset accounts for the measured header height. The project return bar now scrolls with the page so only the global header sticks.
- Rebuilt the footer around the existing identity, copyright, section and social destinations. The email action uses the same Gmail compose URL. The Back to top link remains in the footer on smaller screens and can float in the desktop gutter away from the footer.
- Added the shared content container and icon action styles. Preserved all three complete resume anchors against the baseline. Their existing classes remain in place, with a minimum target height provided by the navigation wrapper.
- Experience navigation remains pending Phase 4.5. Phase 4.3 onward requires owner approval.

### Remaining issues
- Browser download behavior for the existing resume link remains unverified. The PDF and download controls were preserved.
- Browser interaction, responsive layout, rendered contrast, lightbox keyboard behavior, SEO and performance checks remain for their designated phases. The 17 Linux dependency advisories remain a separate pre-release task.
