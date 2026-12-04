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

### Remaining issues
- Browser download behavior for the existing resume link remains unverified. The PDF and download controls were preserved.
- Browser interaction, responsive layout, rendered contrast, lightbox keyboard behavior, SEO and performance checks remain for their designated phases. The 17 Linux dependency advisories remain a separate pre-release task.
