# Implementation roadmap

Each subsequent phase requires approval before implementation. Deployment requires explicit approval.

| Phase | Scope | Status | Acceptance |
|---|---|---|---|
| 0 | Repository audit | Completed | Evidence-based review of source, UI, hosting and content |
| 1 | Technical foundation | Completed | Clean Linux lint, build and exact-case export validation passed |
| 2 | Content modernization | Pending approval | Verified profile, skills and project claims |
| 3 | UI/UX design planning | Pending approval | Approved visual direction and responsive component examples |
| 4 | UI/UX implementation | Pending approval | Approved recruiter journey and responsive interactions |
| 5 | Technical case studies | Pending approval | Verifiable decisions, outcomes and links |
| 6 | Performance, accessibility and SEO | Pending approval | Measured checks and documented limitations |
| 7 | Final testing and deployment | Pending approval | Regression and Hosting checks, then approved release |

To repeat export validation without deploying, use a clean Linux checkout on a case-sensitive filesystem with Node.js 20.11.1. Run `npm ci`, `npm run lint`, `npm run build` and `npm run validate:export -- --exact-case`. A push to `master` triggers the production workflow.

## Open decisions

- Confirm profile facts, training dates and project metrics.
- Approve the visual direction, experience placement, and whether both project views remain.
- Approve any dependency upgrades or deployment infrastructure changes separately.

The GitHub-hosted resume is a permanent project requirement. See [Architecture](ARCHITECTURE.md).
