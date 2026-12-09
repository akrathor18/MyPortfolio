# Implementation roadmap

**Phase 4.5 owner decision.** Place industrial training between Projects and Skills. Preserve the original four skills categories, two equal desktop columns, icon-and-label lists and two Core badges. Use a left-aligned heading and accessible technology descriptions. Follow with About and a compact education record.

**Approved Phase 4.4 showcase.** The owner selected equal-width project cards with real application previews, retained feature lists and shared filter state across grid and chronological views. Two columns begin at 960 px. Narrower layouts stack in source order. This decision supersedes the asymmetric project spans, editorial layout and interactive explorer proposals. Use the approved hero's emerald accents, browser-frame details and restrained lighting.

Phase 4.3R is authorized against the [owner-approved visual reference](design/hero-reference.png). The owner rejected the earlier boxed monochrome hero for feeling like a dashboard and lacking developer identity. Phase 4.3R uses an open creative hero, a dark neutral foundation with emerald and teal accents, a corresponding proposed light palette and selective bento layouts. The owner approved the repaired hero and authorized Phase 4.4.

Each subsequent phase requires approval before implementation. Deployment requires explicit approval.

| Phase | Scope | Status | Acceptance |
|---|---|---|---|
| 0 | Repository audit | Completed | Evidence-based review of source, UI, hosting and content |
| 1 | Technical foundation | Completed | Clean Linux lint, build and exact-case export validation passed |
| 2 | Content modernization | Completed | Updated profile, approved skills, source-verified project summaries and matching metadata |
| 3 | UI/UX design planning | Completed (documentation) | Owner-approved design direction recorded, semantic tokens calculated, responsive wireframes and implementation plan prepared |
| 4 | UI/UX implementation | Owner approved Phase 4.8. | Visual refinement complete from owner perspective. |
| 5 | Project case study audit and completion | In progress | Verify five case studies against repository source and document claim classifications and validation status. |
| 5.2 | Daily GitHub activity release | Implemented locally, activation awaits owner approval | Verify first master release, manual dispatch, scheduled run and live timestamp |
| 6 | Performance, accessibility and SEO | Pending approval | Measured checks and documented limitations |
| 7 | Final testing and deployment | Pending approval | Regression and Hosting checks, then approved release |

Phase 4.5 and 4.6 received owner approval, including confirmation that the actual contribution calendar is visible. The owner approved Phase 4.8. Activity refreshes were manual through Phase 4.8. Phase 5.2 prepares the daily production workflow.

To repeat export validation without deploying, use a clean Linux checkout on a case-sensitive filesystem with Node.js 22. Run `npm ci`, `npm run lint`, `npm run test:github-activity`, `npm run build` and `npm run validate:export -- --exact-case`. A push to `master` triggers the production workflow.

## Pre-release technical task

Reconcile the Linux dependency audit findings from Phase 1 (17 advisories, including 2 critical and 11 high) with the earlier Windows audit. Record package-level findings, static-hosting applicability, and approved remediation before production release. Dependency upgrades require separate approval.

## Phase 3 handoff

The owner approved monochrome bento layouts, light and dark themes, restrained motion, dedicated experience, a compact education card, homepage project screenshots, case studies and architecture diagrams, GitHub activity, project filters, grid and timeline views, sticky navigation and back-to-top. The education timeline is excluded. The detailed layouts and technical choices are proposals for the implementation review.

Use the [design system](DESIGN_SYSTEM.md), [interaction specification](UI_UX.md), [responsive blueprint](UI_BLUEPRINT.md), [engineering proposals](ARCHITECTURE.md) and [Phase 4 delivery plan](IMPLEMENTATION_PLAN.md) together. Phase 6 includes measured accessibility, performance and SEO review. Phase 7 retains non-deploying release checks and explicit deployment approval.

## Open decisions

- Confirm official training title, dates, publishable responsibilities, availability and project metrics.
- Phase 4.1 established the theme and typography foundations. Phase 4.2 added the shared shell and selector integration. Phase 4.3R browser testing confirmed that Space opens the mobile disclosure, Tab reaches its section links and Escape closes it with focus returned to the trigger.
- The owner authorized aggregate contribution visibility. The daily cadence is approved for implementation. Production activation awaits explicit approval.
- Keep the Gmail compose action unless the owner approves a provider-independent email action.
- Approve any dependency upgrades or deployment infrastructure changes separately.

The GitHub-hosted resume is a permanent project requirement. See [Architecture](ARCHITECTURE.md).
