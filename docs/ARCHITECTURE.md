# Engineering guidelines

## Baseline
The portfolio uses Next.js 16.1.3 App Router under `src/app`, React 19.2.3, JavaScript and JSX, Tailwind CSS 4.1.18 through PostCSS, Geist and Geist Mono through `next/font`, and Lucide and React Icons. npm manages dependencies through `package-lock.json`. Homepage and detail routes assemble UI from `src/components` and use structured project records from `src/data/projects.js`.

## Hosting and release
Next.js exports static files to `out` with trailing-slash routes. Firebase Hosting serves that directory. The Phase 5.2 workflow on `master` installs locked dependencies with Node 22 and npm ci, refreshes activity, runs lint and activity tests, builds, and validates the Linux static export before the existing Firebase CLI deploy. The five detail URLs use lowercase `/projects/`. Public screenshot URLs use uppercase `/Projects/` and case-sensitive filenames. Linux CI checks both path trees with exact casing. The build fetches fonts through `next/font/google`.

## Resume
The owner updates the PDF independently on GitHub at `https://raw.githubusercontent.com/akrathor18/Resume/main/Ashish%20Kumar%20Resume.pdf`. Updates must reach the portfolio without a rebuild or redeployment. Preserve the exact URL, existing resume buttons, link attributes and download behavior. Resume hosting belongs exclusively on GitHub. Local copies, PDF changes or generation, alternate hosting, proxies and API endpoints are outside this architecture.

The Phase 0 resume finding is reclassified as an intentional architectural decision requiring no implementation changes. End-to-end PDF availability and browser download behavior are separate verification items.

## Components and data
Keep page composition separate from reusable UI and structured portfolio data where appropriate. Follow existing naming and import conventions. Prefer typed project/content models when TypeScript is available. Avoid duplicating content across pages. Keep state local unless shared state is justified.

## Next.js
Prefer server components for static content and client components only for browser APIs or interaction. Keep image delivery compatible with static export. The screenshot gallery uses unoptimized Next Image with existing public assets. Do not introduce server-only features, runtime image optimization, API routes or dynamic rendering incompatible with the hosting setup without an approved deployment change.

## Performance
Minimize client JavaScript and unnecessary dependencies. Optimize images and fonts, avoid layout shifts, lazy-load noncritical heavy features and measure before claiming improvement. Target LCP <= 2.5s, INP <= 200ms and CLS <= 0.1 at the 75th percentile when field data exists; lab results are not field data.

## SEO
Use unique titles and descriptions, canonical URLs, appropriate Open Graph metadata, sitemap and robots configuration. Ensure static routes are discoverable. Structured data must reflect visible verified facts. Preserve URL stability.

## Security and privacy
No secrets in client bundles or committed files. Validate external URLs and untrusted inputs. Avoid unsafe HTML injection. Use safe external-link handling. Do not add tracking or third-party services without approval.

## Validation
Use the existing lockfile and scripts. Run available lint, typecheck, tests and build. Inspect static output and hosting compatibility where applicable. Verify navigation, project routes, resume, contact and responsive layouts. Document checks that cannot be performed.

## Proposed redesign architecture · Phases 4 and 5

The sections above describe the current application and its engineering constraints. The approaches below are design recommendations. The owner has approved the features and visual direction. Package additions, a data credential, a refresh workflow, publishing changes and implementation still require their respective approvals.

### Rendering, routes and images

Keep the layout and route modules as App Router server components emitting static HTML. Keep all five lowercase project slugs, trailing-slash export, canonical metadata, sitemap, robots and Firebase's custom 404. Preserve the gallery's uppercase `/Projects/` public URLs byte-for-byte, including `inventlabs` and mixed extension case. Keep Phase 2 metadata, structured data and all three existing resume anchors (the complete anchor and its children in Hero, desktop Navigation and mobile Navigation). Both navigation variants must retain their current visibility functions. Style the wrappers or map existing color utilities without editing the anchors. The owner's external PDF remains independent of site releases.

Render hero, about/education, experience, skill descriptions, footer, GitHub snapshot and editorial content in the export. Keep client state limited to the menu/active section, theme selector, project filter/view and lightbox. The timeline receives filtered records. Send only listing fields to the project browser and only screenshot metadata to the gallery. Keep complete case studies in server-side route generation. Render details and navigation as ordinary links. Keep a useful default result without JavaScript. [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)

The current `public/Projects` tree contains 36 PNG files totaling 8,575,915 bytes. The five records reference 33 screenshots. UrbanMart's homepage original alone is 1,915,615 bytes. Its size makes using the original in a narrow homepage card an expensive default. For Phase 4, prepare static derivative previews (e.g. widths 320, 640 and 960, capped at original dimensions). Use existing tooling or separately approved offline conversion. Compare text legibility, compression and requested bytes against originals. Ship only useful widths. Use `picture/source` with WebP or AVIF and explicit `srcset`/`sizes` matched to the blueprint's actual column widths. Supply a normal image fallback, intrinsic dimensions and stable aspect ratio. Retain original URLs for direct viewing and the lightbox. Lazy-load below-fold previews. Preload only an image measured as LCP. Export and validate every generated source path on Linux. The static plan needs no runtime image optimizer, image CDN or remote loader.

### Native theme recommendation

The current stylesheet defines root and dark variables with similar dark surfaces. The layout loads Geist fonts but does not initialize a theme or render a mode control. Use native platform features for the proposed three modes. Bind Tailwind v4 utilities to semantic CSS properties using `@theme inline`, including `--font-geist-sans` and `--font-geist-mono`. Keep a compatibility map for existing utility names used by the frozen resume markup. Review their translucent fills separately. [Tailwind theme variables](https://tailwindcss.com/docs/theme) · [Design tokens](DESIGN_SYSTEM.md)

1. Emit the same HTML for every visitor. Define light values in `:root`, dark defaults under `prefers-color-scheme: dark` for roots without an explicit override, and explicit `html[data-theme="light"]` and `html[data-theme="dark"]` rules for saved choices. Set `color-scheme` accordingly. CSS follows the system even when scripts are disabled.
2. Before first paint, use a tiny deterministic head initializer to read an allowlisted `light` or `dark` value from a namespaced localStorage key. Set only the root data attribute, or leave it absent for System, invalid values or failed reads. Catch storage exceptions. No browser APIs during server render, tokens or user data inside the initializer. Check future CSP compatibility against the exact script, preserving existing hosting configuration.
3. Render an invariant accessible label and stable placeholder space for a native select with System, Light and Dark. Enable the selector with the correct value after hydration. Never render theme-specific label text by reading storage during the first React render. The initializer alone may change the root attribute ahead of hydration. If required, constrain React hydration warning suppression to that known root difference. Test for other mismatches and first-paint flashes with saved settings.
4. On selection, update the live root and `color-scheme` immediately. Persist explicit choices or delete the key for System. If a write fails keep the chosen mode in memory for the page. System follows OS changes through CSS. Use `matchMedia` only if a displayed resolved-mode indicator requires it. Handle cross-tab storage changes and dispose of any listeners. Theme switching keeps focus on the selector. Use the browser's native keyboard behavior.
5. A library such as `next-themes` could centralize initialization, storage and provider state, but adds a dependency and duplicates a small three-value contract. Recommend the native approach. Revisit only if tested requirements expand. Both approaches still require accessible controls, pre-paint handling and hydration tests. Static HTML needs no cookies or per-request rendering.

### GitHub contributions · data decision

Use GitHub's contribution calendar for the profile `akrathor18` if the owner approves a read credential for a trusted generation environment. Request a bounded annual period using `user(login:) → contributionsCollection(from:, to:) → contributionCalendar` with the total and weeks of `contributionDays { date contributionCount contributionLevel }`. Respect the returned calendar, reporting period and the account's contribution attribution/privacy rules. Validate profile identity, ISO dates, range, uniqueness, integer non-negative counts, completeness for the selected days and known levels. Store only dates, counts, intensity, range and actual UTC fetch time. Exclude repository, organization and commit details. A credential with private visibility could yield a different result from the public profile. Verify public-view parity before publishing. Private activity can also be shown as aggregate contributions depending on the owner's profile settings. Label what GitHub reports. [GitHub contribution calendar](https://docs.github.com/en/graphql/reference/objects#contributioncalendar) · [Contribution collections](https://docs.github.com/en/graphql/reference/objects#contributionscollection) · [GitHub profile](https://github.com/akrathor18)

| Approach | Accuracy and freshness | Authentication, browser access and quotas | Reliability, privacy, cost and static hosting |
|---|---|---|---|
| Build-time GraphQL snapshot **(recommended)** | Official daily counts/levels for the chosen period and visibility. Updates at the next approved release. Expose fetch time. | Authenticated build-side request. No browser CORS dependency. Budget one bounded query per release, check GraphQL errors, rate-limit remaining/reset and use a timeout. | Validate once, emit local static data/HTML. Visitors never contact GitHub. Native build-time fetch and existing build tooling suffice. An API failure can fall back to the last valid snapshot or profile link. |
| Client public fetch | Public REST activity events are a limited recent feed. Their event types, scope and retention do not reconstruct the annual calendar. Live retrieval only where a public endpoint explicitly supports the data. | Public REST supports CORS on supported endpoints. Anonymous primary rate limits generally use the visitor's IP. Official GraphQL requires authentication. Browser tokens and authenticated client calendar requests are ruled out. | Per-visit latency, limits, JS and an external request disclosing network metadata. Static hosting can serve a client, but cannot give it a secret. For a calendar this lacks a suitable official anonymous source. |
| Scheduled Actions generation | Same official calendar as the build path. A weekly job could refresh independently. Freshness on the website depends on **publishing** the new static file. | Secret available only to a trusted job with minimal permissions. No browser CORS. Account for GitHub limits, delayed jobs, retries and retention of the last good artifact. | Stable same-origin reads with no visitor API traffic. Needs a separate job and an approved publication path. A workflow artifact alone does not update Firebase. Builds can consume the verified snapshot at the next release. |
| External contribution graph service | Provider may cache, scrape or approximate counts. Verify source, time range, accessibility and update policy first. | Service manages upstream access and its quotas. Cross-origin image embeds may display without readable data. Fetching JSON or inspecting pixels requires suitable CORS headers. Never pass a project token to the provider. | Quick static embed, but adds a third-party request, visitor IP/referrer exposure, provider limits/outages, and less control over themes and date alternatives. Self-hosting an authorized snapshot still requires freshness and license review. |

GitHub authenticates GraphQL calls and applies point-based and secondary limits. REST CORS support governs browser access, independently of whether an endpoint has complete contribution data. [GraphQL authentication](https://docs.github.com/en/graphql/guides/forming-calls-with-graphql) · [GraphQL rate limits](https://docs.github.com/en/graphql/overview/rate-limits-and-query-limits-for-the-graphql-api) · [REST events](https://docs.github.com/en/rest/activity/events) · [REST limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · [REST CORS](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests)

Use a trusted generation step with a restricted secret, never a `NEXT_PUBLIC_` variable. Verify token scope and returned public visibility before enabling it. Keep credentials out of client imports, exported artifacts, logs and untrusted pull requests. Treat partial GraphQL responses as failed. An existing last-good snapshot must be available as an explicit build input to survive clean builds. If there is none, publish the honest unavailable state with the profile link. Never replace a validated snapshot with an empty result after failure. Check the export for unintended credential material without printing values. No credentials, integrations or workflows are part of Phase 3. A future scheduled job must be independent of production deployment. A push to `master` currently deploys. Owner approval is needed for any automated publication. [User-facing data states](UI_UX.md)

### Architecture figures · Phase 5

### GitHub activity snapshot · Phase 4.6

The homepage reads optional `public/data/github-activity.json` during static generation. No file means the truthful unavailable state. The production build never calls GitHub and never needs credentials. Manual refresh uses `npm run update:github-activity`, which reads `ACTIVITY_TOKEN` from its process environment, calls the official GraphQL contribution calendar, validates an allowlisted snapshot and atomically replaces the prior file. Failed calls retain an existing file and timestamp.

Schema version 1 contains only username, profile URL, ISO date range, successful UTC retrieval timestamp, total, and chronological calendar weeks. Each day contains ISO date, nonnegative count and GitHub contribution level. No repository, message, organization, email or token fields are represented. The owner authorized publishing daily counts, dates, levels and derived aggregate statistics including anonymized private/internal contribution counts. Classic PAT minimum is `read:user` for private contribution counts. Do not grant `repo`. Fine-grained PAT public repository access alone does not guarantee private contribution inclusion. Compare public profile counts before publication.

Refresh locally by setting `ACTIVITY_TOKEN` in the shell process, then run `npm run update:github-activity`. Inspect the generated JSON for schema, identity, date range, totals and fields. Run lint, tests and build, then validate the export. Updating the source snapshot alone does not update Firebase. The next separately authorized deployment must publish the newly built export.

Historical Phase 4.6 proposal, superseded by Phase 5.2: refresh manually monthly with a short-lived classic token limited to `read:user`, validate and inspect the snapshot, then perform the existing explicit release process. A scheduled workflow would need a protected Actions secret, trusted-branch-only execution, retention of the prior valid file, artifact validation and a separately approved Firebase publication mechanism. No scheduled workflow or automatic deployment is configured.

Statistics sum validated daily counts, count positive days, and compute the longest run of consecutive positive dates. Missing dates invalidate the snapshot rather than becoming zero. Snapshots older than 14 days are marked stale while preserving the original retrieval time. The mobile calendar displays twelve recent weeks, with the accessible full-range daily-list disclosure and full-range statistics; desktop shows the complete calendar. The repository now includes a verified snapshot for credential-free local builds.

Recommend small **inline static SVG** illustrations in server-rendered figures for the three featured studies. Use a `viewBox`, CSS variable fills and strokes, unique title/description IDs, and a caption with the equivalent ordered text flow. An embedded SVG element inherits theme variables. A file referenced through an image tag would require its own theme handling. Use a vertical arrangement at narrow widths or show the complete stacked text alternative when shrinking would make labels illegible.

| Option | Fit and cost |
|---|---|
| Hand-authored inline SVG | Precise anchors, arrows and layouts for three modest diagrams, no runtime library. Review IDs, labels, contrast and mobile variants. |
| Semantic HTML/CSS | Best for stacked, linear steps and accessible alternatives. Complex branching edges can become ambiguous when boxes wrap. |
| Build-time renderer, including Mermaid CLI | Produces static output from versioned descriptions. An option if diagram count grows. Adds a separate toolchain, theme handling, output review and dependency approval. |
| Browser-rendered Mermaid | Adds client parsing, JavaScript and layout work to otherwise static articles. Avoid for these three figures. |

Use labeled neutral boxes for frontends, rounded service boxes for backends, cylinders for persistent databases, and a labeled cache box for Redis. Mark authentication as a named step scoped to its actual service. Use a dashed outline for third-party services. A solid arrow with a verb labels an API request or write. A bidirectional arrow labeled Socket.IO represents verified two-way messaging. Name the underlying transport only when the source establishes it. Label return traffic when relevant. Make arrowheads, line styles, text and shapes carry meaning independent of color. Text equivalents name source, operation and destination in reading order. Use selectable text and sufficient stroke and text contrast in both themes.

| Study | Candidate subject based on Phase 2 evidence | Phase 5 verification gate |
|---|---|---|
| StudyHub | React interface, Express API, MongoDB, Redis note caching and authentication rate limiting, Cloudinary media | Check actual handlers, cache hit/miss paths and upload ownership before connecting nodes. |
| ChatSpark | Next.js client, Express, Socket.IO messaging, MongoDB and server-side encryption before storage | Check transport handlers, OAuth boundaries and encryption placement. Describe AES-256-GCM as server-side storage protection. |
| UrbanMart | React, Express, Prisma, PostgreSQL and Razorpay payment verification | Trace checkout, verification, order creation and stock mutation to their source. Verify order and transaction boundaries before diagramming. |

Phase 5 must map each drawn edge and claimed decision to source at a recorded revision or owner-confirmed evidence. Skip any unsupported node or flow, including assumed webhooks, deployments or encryption boundaries. Use the existing source pointers as a starting point. [Verified project evidence](CONTENT.md)

## Phase 5.2 production refresh

Push, daily and manual events share the same production job. The job accepts only the master ref, acquires the fixed `firebase-hosting-production` concurrency group before checkout, and checks out the current master tip. A running release finishes. GitHub may replace an older pending run, so the surviving job builds current source even when its triggering event is older. Every production run requests a new verified calendar while holding the lock. This costs one authenticated query per release and means a GitHub outage can delay unrelated site changes.

Only the refresh step receives the activity secret. The query checks the authenticated viewer and target login, reads aggregate calendar fields, and requires the owner token's single authorized scope. The writer validates every requested day and replaces the runner file atomically. No snapshot commit is made. Tests write mocks only under the OS temporary directory. The Linux export check compares the published JSON bytes with the build input and verifies the rendered homepage calendar, date and timestamp. Firebase receives the entire validated export. A failure before deployment leaves the last successful release serving.

The job has read-only repository contents permission and checkout disables persisted credentials. Firebase authentication remains confined to the final step. The site uses its existing static Hosting cache behavior. See the [release runbook](../README.md#github-activity-releases) for cache lifetime, token rotation and recovery.

## Implemented project case studies

The static project route owns metadata, route enumeration and a direct import of its scoped stylesheet. It passes a project record, neighboring records in the original detail-page sequence and a case-study record to a shared server component. The latter renders editorial content and an inline SVG from a short workflow with named operations. Each figure has a visible textual equivalent. Only the gallery receives client state, and its input is limited to the screenshot records. Its native dialog loads the selected original on open. The browser-frame lead image reuses the existing WebP preview.
