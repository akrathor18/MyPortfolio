# Changelog

Record significant changes under Added, Changed, Fixed, Removed or Security. Include validation results and any known limitations. Use release dates and versions only when established by the repository.

## Unreleased

### Calendar fallback during production releases

- Select the newest validated workspace or deployed snapshot under the release lock. Preserve saved calendar bytes and skip scheduled fallback deployments when Hosting already has the newest snapshot.

### Phase 5.2 refresh credential diagnostics

- Parse comma-separated granted scopes, report sanitized scope metadata and verify via authenticated REST when GraphQL omits the header. Both paths require exactly the owner classic PAT permission `read:user`.

### Phase 5.2 daily GitHub activity

- Extended the Firebase release job with daily and manual triggers, a shared production lock, a single-step activity credential and a mandatory refresh on every release.
- Added contiguous range validation, isolated CLI failure and preservation tests, and verification of the JSON and rendered calendar in the static export.
- An isolated live request reached GitHub. The local credential did not report the required single scope, and the refresh stopped before writing. An owner token scoped only to `read:user` is required for activation.
- Windows lint, activity tests and workflow configuration checks passed. A clean temporary copy completed npm ci, the credential-free production build, and export validation for all five project routes and 56 assets. A deliberately mismatched export failed validation with exit 1. Both live activity JSON and homepage responses reported a one-hour cache lifetime. Hosted dispatch, scheduled execution, Linux exact-case behavior and post-deploy visibility await the owner's first approved release.

### Phase 5 case-study audit

- Reconciled InventLab and ShopHub against read-only repository revisions. Removed InventLab's unsupported real-time wording and documented the difference between repository README claims and inspected API/query behavior. Confirmed ShopHub checkout is simulated and orders are stored in the browser.
- Added repository revision references and explicit source-code, documentation, owner-confirmed and unverified claim categories to CONTENT.md. Existing project slugs, links and screenshot paths remain unchanged.
- Baseline lint completed. Build output reports Google Fonts fetch failures in this environment, so production build status requires an isolated rerun. Export validation reported five routes and 56 assets before the latest content updates. Linux exact-case and outstanding Phase 4.6 checks remain pending.

### Phase 4.8 visual consistency

- Refined Contact cards and calls to action with semantic surface, border, accent and focus tokens. Preserved verified destinations and the existing Gmail compose behavior. Fixed the malformed email text class and added safe external-link attributes.
- Replaced the pulsing, decorative 404 composition with a compact responsive error message and direct return and project actions. Static routing is unchanged.
- Lint, production build, export validation and diff check passed on Windows. Chrome, screenshot capture and detailed interactive browser verification remain pending. Linux exact-case validation and the Phase 4.6 follow-up backlog remain open.
- Phase 4.8 is implemented and awaits owner visual review.

### Phase 4.7 project case studies

- Reused the static project route and metadata generation for five engineering articles. Each includes project facts, a real screenshot, an annotated workflow, technical decisions, technology documentation links, gallery and adjacent project navigation. Source revisions and limits are recorded in CONTENT.md.
- The native gallery dialog supports image controls, arrow keys, Escape, named buttons and thumbnail focus restoration. CSS is imported directly by the project route. The lead image reuses a WebP preview and the gallery retains the original image URLs and lazy loading.
- Windows baseline lint, production build and export validation passed. The baseline export referenced 56 static assets. The redesigned export referenced 57. Owner confirmation of the actual calendar and authorization of this batch do not close earlier outstanding validation.
- Final Windows lint, production build, export validator, contribution tests and whitespace check exited 0. The export validator covered five project routes, custom 404, sitemap, robots and 57 assets. The existing contribution suite emitted a Node module-type warning. The only WSL distribution was Docker Desktop and its Linux engine was unavailable. Final Linux exact-case validation remains pending.
- Chrome computed styles showed a two-column development hero at 1440px and responsive grid styling in the production export. Browser review prompted a bounded lead preview for the tall UrbanMart storefront screenshot. Its original is available in full in the gallery.
- Owner visual review is pending. See [browser captures](design/4.7-review/README.md). The homepage implementation, the contribution snapshot and the three complete exported resume anchors were preserved.

### Phase 4.6 GitHub activity

- Retrieved and validated the owner-authorized contribution calendar using ACTIVITY_TOKEN. Public and anonymized private/internal aggregate counts are authorized. The exported snapshot contains dates, counts, GitHub intensity levels, range, total and retrieval time only.
- Added custom desktop heatmap, twelve-week mobile view, accessible date-list disclosure, statistics, profile link and unavailable/stale states. Displayed timestamps use India Standard Time.
- Added isolated validation/statistics tests and the manual refresh command. Production builds consume an existing valid snapshot or emit the unavailable state without network access.
- The owner subsequently confirmed the real calendar is visible. The earlier screenshot set is absent from this checkout. Phase 4.7 re-ran the existing contribution tests and checked homepage rendering. Generator failure injection, calendar-specific responsive captures, assistive technology and private-data export review remain on the final validation backlog.

### Phase 4.5 experience, skills and education

- Added a static experience section after Projects and linked it from desktop and mobile navigation. The owner confirmed industrial training in web development at IndyBytes in Mohali, Punjab during 2026 for approximately six months. Exact dates, an official title and responsibilities remain unconfirmed.
- Preserved the four skills groups, two equal desktop columns, icon-and-label lists, core badges and all 25 descriptions. Native disclosures expose descriptions to keyboard and touch users. About retains the diploma, institution, year, percentage and professional background. Training now has one dedicated home.
- Baseline and final Windows lint, production build and static export validation passed. The export includes all five project pages, the custom 404, sitemap, robots and 56 assets. All three resume anchors matched the entry snapshot.
- Chrome checks on the export covered compact and expanded navigation, Space activation, Escape focus restoration, the Experience fragment, theme persistence and a keyboard-operated skill disclosure. Reviewed desktop dark and mobile light [section captures](design/4.5-review/). Manual assistive-technology testing remains outstanding.

### Phase 4.4 project showcase

- Added shared screenshot frames, technology controls and project actions to the original equal-width grid and year-grouped timeline. The grid retains the five records in source order and displays their original descriptions, dates, roles and first three key features. Timeline cards retain duration. Express and Express.js share one filter across both views.
- Generated five 900 px WebP previews with the installed Sharp encoder. The 139,094 bytes of previews replace 2,508,575 bytes of source PNGs for homepage delivery. Original gallery images remain independently accessible. Pointer lighting and screenshot zoom use the existing theme tokens and respect reduced motion.
- Baseline and final Windows lint, production build and static export validation passed. Referenced asset count increased from 51 to 56. Clean-profile Chrome checked both views in both themes at 320, 375, 768, 1024, 1200, 1366, 1440 and 1920 px in development and on the export. Tested filter persistence across views, mobile menu keyboard activation, theme persistence and all five galleries.
- Review the [original and updated project sections](design/4.4-review/). Owner visual acceptance is pending. The Docker Desktop Linux engine was unavailable for a new exact-case build.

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
- The 4.3 entry baseline passed lint, a production build and Windows export validation. Browser screenshots from the preceding shell batch confirmed compact and expanded headers in both themes. The earlier synthetic keyboard run did not conclusively verify menu expansion. Recheck menu behavior during this phase.

### Phase 4.3 hero and homepage order

- Replaced the viewport-height hero and continuously animated technology background with a compact responsive bento introduction. Desktop spans 8+4 columns, tablet 4+2 and mobile stacks the introduction before the technical focus card. Cards use natural content height and existing semantic tokens.
- Preserved the approved introduction, visible static role, location, project and contact actions, social links and all three resume anchors. The supporting card summarizes approved frontend, backend and database focus with the existing React, Next.js, Node.js, MongoDB and PostgreSQL knowledge.
- Moved Projects directly after Hero. About, Skills and Contact retain their content and unique IDs. No experience placeholder or activity section was added.
- Removed AnimatedBackground after confirming it had no other consumers. Removed the bouncing hero scroll cue.
- ESLint, production build and Windows export validation passed. The validator confirmed the homepage, five project routes, custom 404, sitemap, robots and 51 referenced assets. Static HTML inspection confirmed the role and introduction render in the first document, the Projects section follows Hero, homepage IDs are unique, AnimatedBackground is absent from the export and all three resume anchors exactly match the entry baseline.
- Browser screenshots and interaction checks were not captured for this batch. The prior 4.2 synthetic keyboard test did not conclusively verify the mobile menu. Manual accessibility and Linux exact-case checks remain outstanding.

### Phase 4.3R creative hero

- The owner rejected the boxed monochrome hero from Phase 4.3 because it resembled a dashboard and lacked a distinctive developer identity. The approved reference replaces that visual direction with an open hero, emerald and teal accents and a code editor illustration. Phase 4.3 remains recorded above.
- Added the role-first introduction, static syntax-colored example of the homepage composition, five verified technology marks, SVG orbits and CSS lighting. The adjacent highlights use the project list length, a technical focus label and a GitHub profile link. The illustration is hidden from assistive technology and contains no controls.
- Added a tinted light palette and a compact native System, Light and Dark selector. Kept the section destinations, protected resume markup and existing project browser. Updated the heading and divider at the Projects transition.
- The browser checks cover seven viewport widths in both themes, keyboard navigation and focus restoration, the skip link and project offset, preference persistence, project filters and views, and all five gallery open and close paths. Browser captures await owner visual approval. Linux exact-case validation and manual assistive-technology review remain pending.
- Lint, the production build, Windows export validation and `git diff --check` passed. The export validator confirmed five project routes, the custom 404, sitemap, robots and 51 referenced assets. All three complete resume anchors matched the baseline. Chrome reported no console errors or hydration warnings during the tested flows.
- Compared the final desktop dark capture with the reference. The composition uses the same two-column hierarchy and five-logo orbit. Developer highlights use verified labels and a dynamic project count. The static illustration omits the decorative cursor and scroll cue. The existing project cards remain scheduled for Phase 4.4.

### Phase 4.3R development stylesheet repair

- Reproduced the owner's broken layout on the running development server. The HTML contained the new hero, but its CSS response still contained the earlier palette and omitted the hero, editor and theme-control rules. The prior static-export check missed this development-only failure.
- Imported the creative stylesheet directly from the root layout alongside the global Tailwind entry. Added intrinsic dimensions and a responsive width cap to the decorative underline. The same server picked up the current stylesheet without a cache purge.
- At 1440 × 900 the hero changed from block flow to a 537 px / 605 px grid, the heading from 16 px to 76 px, and the underline from 1200 × 105 px to 165 × 15 px. The editor moved from below the fold to y=190–512. [Development before](design/4.3r-repair/dev-before.png) · [Development after](design/4.3r-repair/dev-after.png)
- Checked Chrome in development and against the rebuilt static export at 1440 × 900 in both themes and at 1366 × 768, 768 × 1024 and 375 × 812 in dark mode. All five views fit horizontally. Checked the keyboard menu, Escape focus restoration, theme persistence and reduced motion. Clean-profile tests reported no console or hydration errors. The existing session log traced its hydration differences to attributes injected by browser extensions.
- Lint, production build and Windows export validation passed, including five project pages, the custom 404, sitemap, robots and 51 assets. All three complete resume anchors matched the Git baseline. The owner will review the [production captures](design/4.3r-repair/) before Phase 4.4.

### Remaining issues
- Browser download behavior for the existing resume link remains unverified. The PDF and download controls were preserved.
- Browser interaction, responsive layout, rendered contrast, lightbox keyboard behavior, SEO and performance checks remain for their designated phases. The 17 Linux dependency advisories remain a separate pre-release task.

## Hero developer profile

Replaced the JSX preview with a TypeScript profile, coordinated CSS motion, a pause control and a compact mobile layout.
