# Phase 4 implementation plan

**Phase 4.5 owner decision.** Place industrial training between Projects and Skills. Preserve the original four skills categories, two equal desktop columns, icon-and-label lists and two Core badges. Use a left-aligned heading and accessible technology descriptions. Follow with About and a compact education record.

**Approved Phase 4.4 showcase.** The owner selected equal-width project cards with real application previews, retained feature lists and shared filter state across grid and chronological views. Two columns begin at 960 px. Narrower layouts stack in source order. This decision supersedes the asymmetric project spans, editorial layout and interactive explorer proposals. Use the approved hero's emerald accents, browser-frame details and restrained lighting.

Phase 4.3R applies the [approved visual reference](design/hero-reference.png) in place of the rejected Phase 4.3 boxed hero. Sequence the work through accent tokens, the server-rendered hero and decorative editor, navigation refinements and the Projects transition. Keep the existing section order and controls from Phase 4.3. Capture both themes and compact navigation in a real browser. The owner reviews those captures before Phase 4.4.

This is a proposed sequence for the approved feature set. Phase 4 requires explicit owner approval. Use the Phase 2 working tree as the content baseline. Keep each batch independently reviewable and retain the existing static export path. [Interaction requirements](UI_UX.md) · [Layout blueprint](UI_BLUEPRINT.md) · [Technical options](ARCHITECTURE.md)

## Source review and component disposition

These observations come from repository inspection. Layout failure modes below should be reproduced in the Phase 4 browser matrix before claiming a fix. Line numbers refer to the planning baseline.

| File and evidence | Proposed treatment | Preserve or verify |
|---|---|---|
| `src/app/layout.js` loads both font variables, renders Navigation and Footer. `src/app/globals.css` lines 38, 57, 85, 122 and 157 include fixed scrollbar/selection colors, dark canvas in both themes and literal font names. The default white-on-emerald primary pair (#FFFFFF on #10B981) is about 2.54:1. | Reuse root layout, Geist and Tailwind. Introduce semantic variables, native theme handling, color-scheme and a consistent focus treatment. Audit legacy opacity utilities. | Root metadata, HTML language, font pipeline, original resume class strings and visible states in both themes |
| `src/app/page.js` renders Hero, About, Skills, Projects, Contact with Journey commented out. It owns Person JSON-LD and wraps Skills in its anchor. | Reorder the existing sections, add experience and activity. Keep one main and assign each ID at a single level. | Phase 2 initial HTML, schema, skip target and all old working fragment links |
| `src/components/Hero.jsx` lines 9, 32, 47–93 use a viewport-height section, a fixed role slot, project/contact/resume links, social links and a bouncing non-action. | Reuse identity, copy, action markup and links in compact 8+4 bento. Remove the decorative scroll cue and let the role wrap. Render static content on the server. | Role in initial HTML, location, project/contact anchors and full GitHub resume anchor |
| `src/components/AnimatedBackground.jsx` lines 121–246 track pointer movement and a recurring animation frame. Pulsing blurred layers follow at line 254. | Retire the hero import in Phase 4. Remove the component only after checking for other references. Static surfaces and a visible stack card carry the identity. | Confirm every meaningful technology label still has an accessible textual home |
| `src/components/Navigation.jsx` lines 11–40 measure sections on scroll, including inactive Journey. The mobile trigger near line 82 has a name but lacks expanded state/panel association. Desktop and mobile use separate resume anchors. | Keep sticky shared nav, wordmark and home-linked fragments. Use a native menu disclosure, active-section observer, skip link and labeled theme selector. | Freeze both anchors including icon/child markup, class strings, href and download. Keep deep links useful from details and 404. |
| `src/components/About.jsx` lines 39–80 combines education/training with three visually interactive static cards inside a client boundary. `src/components/Journey.jsx` maps learning milestones separately for desktop and mobile. | Reuse the approved prose, place training in a dedicated static entry and education in a compact card. Leave Journey inactive. Its chronology and duplicate render trees offer little reuse for one confirmed placement. | Diploma, year, 81.9%, institution, training duration/location. Confirm duties/title/dates before expansion. |
| `src/components/Skills.jsx` lines 125–151 use mouse enter/leave, absolute positioning and `whitespace-nowrap` for descriptions. Lists use two inner columns even on small screens. | Retain names, descriptions, icons and four groups. Use inline text or native disclosures and allow single-column labels at narrow widths. | Real `li` children, keyboard/touch access, long labels and no 320px overflow |
| `src/components/Projects.jsx` lines 10–26 hold view/filter state and match raw strings. Grid cards have no screenshot or source action, use `hover:scale-105` and present equal columns. `src/data/projects.js` uses both Express and Express.js. | Keep one state owner. Add canonical alias lookup, pressed states, visible reset, shared action rendering, real previews and equal-width cards. Project card tags retain filtering. | Five records, original summaries, current features and links, featured order and reset across both views |
| `src/components/ProjectTimeline.jsx` sorts a copied array by the end of a year range and groups filtered records. Timeline has source links, a decorative rail, large left insets and small tags. | Keep year grouping, chronology and same input. Reuse project actions, simplify the rail and allow one-column mobile entries. | Matching results and actions across views, full year range labels and stable ties |
| `src/components/Contact.jsx` lists Gmail compose, GitHub, LinkedIn and X, then repeats the email action. `src/components/Footer.jsx` uses a fixed black background, three columns, h4 labels and small icon links with accessible names. | Reuse destinations and text. A static contact block and a compact footer can share spacing and token styles. Wrap the email and provide adequate hit areas and a return-to-top link. | Keep Gmail behavior until separate approval, preserve all profiles, use headings coherent with the page outline |
| `src/app/projects/[projectId]/page.js` uses static params, metadata and five detail records. A second `sticky top-0` bar at line 119 competes with the global nav. Line 279 passes the whole record to the gallery. Previous/next controls near 411 share two columns and truncate at small widths. | Preserve routing and content. Use an in-flow return link, editorial reading column, full-width figures and stacked mobile adjacent links. Pass only gallery fields across the client boundary. | Canonicals, role, responsibilities, feature lists, stack documentation links, learnings, source/demo, neighboring projects and contact/project exits |
| `src/components/projectDetails/ImagesPreview.jsx` opens thumbnails by index. The fixed overlay has click handlers, 90vh limits and unnamed icon buttons. Its state has no dialog, Escape or focus-return logic. | Reuse screenshot records, dimensions, original URLs and cycling. Enhance ordinary original-image links with a named modal, inert background and sensible focus management. | First/last cycling, feature captions, one/zero-image behavior, keyboard, touch, 200% zoom and no-script direct access |
| `src/app/not-found.jsx` and `src/components/Projecet404.jsx` repeat animated recovery markup. The latter is used by the project lookup branch. Firebase serves `out/404.html` for missing paths. | Reuse one static visual recovery block with per-entry wording and keep both entry points. Drop duplicate decoration and unnecessary client rendering where safe. | Existing global 404 h1 “404”, “Page Not Found”, home/projects links, and correct status for an unknown exported URL |
| `src/data/projects.js` has a slug index, full project records and case-sensitive media paths. `scripts/validate-export.mjs` verifies both lists, the exported HTML, exact screenshot sources and static assets. | Use the data as the source for both views. Derive a slim homepage projection. Keep original `img src` as a picture fallback on detail pages. Add verification for derivative `srcset` candidates in Phase 4. | `/projects/` routes and `/Projects/` assets coexist on Linux. Preserve `.PNG` casing and `inventlab` slug versus `inventlabs` screenshot directory. |

The existing navigation, grouped chronology, original screenshots, export validator and metadata are the most valuable structures to retain. The design work concentrates on readability, real product evidence, keyboard access and smaller client boundaries. Phase 1 already corrected duplicate About IDs and invalid list markup. Include both regressions in acceptance testing.

## Proposed file structure

Keep the current route tree and existing component names where practical. Paths below describe possible additions, not files created in Phase 3.

~~~text
src/app/
  layout.js, globals.css, page.js, not-found.jsx
  projects/[projectId]/page.js
src/components/
  Navigation.jsx, ThemeSelect.jsx, BackToTop.jsx
  Hero.jsx, Experience.jsx, Skills.jsx, About.jsx, Contact.jsx, Footer.jsx
  Projects.jsx, ProjectTimeline.jsx, ProjectActions.jsx, GitHubActivity.jsx
  projectDetails/ImagesPreview.jsx
src/data/
  projects.js, projectFilters.js
public/
  Projects/                        original screenshots at current URLs
  previews/                        new static size variants only
~~~

Place shared 404 presentation with the existing 404 components. Keep a short helper local when it has one caller. Add a build-only activity generator and a validated snapshot input only after source and credential approval. Keep generated assets distinct from the original screenshot directory. Introduce inline architecture figures inside the detail presentation in Phase 5 after source review. No new UI framework, font, theme provider, animation library or diagram renderer is required by the base plan.

## Delivery batches and exit criteria

| Batch | Work after approval | Accept when |
|---|---|---|
| 1. Capture baseline | Save current static-route, metadata, screenshot-path and resume-markup inventories locally. Inspect desktop/mobile before changing presentation. Establish representative page weight and keyboard paths. | Five slugs and all three complete resume source anchors can be compared byte for byte with the owner's current tree. Pre-existing work is identified. |
| 2. Tokens and theme | Land opaque theme pairs, mapped legacy utilities, font bindings, 4px scale, grid, focus and motion rules. Add native System/Light/Dark with a pre-paint initializer. | Both themes handle first paint, reload, OS changes, blocked storage, forced colors and reduced motion. No unexpected hydration warning. |
| 3. Navigation and homepage | Add skip target and header disclosure, back-to-top, compact hero, confirmed experience, grouped skills, About/education, contact and footer. Retire decorative motion only after content has a static home. | Role and links are in HTML, heading order matches tab order, all legacy links work, protected anchor text/markup matches baseline and there is one training entry and one education card. |
| 4. Project browsing | Introduce static thumbnails, group aliases, pressed states, reset, matched controls and conditional actions in both views. Keep original source records and chronology. | All five projects open. Express.js selects both spellings. Every chip yields the same set of IDs in each view. Empty, single, reset, switching and no-script default grid are usable. |
| 5. Detail shell and gallery | Apply editorial geometry with existing approved material. Make the lightbox modal accessible, stack previous/next on mobile, share recovery presentation. | All five exports, original screenshots, section links, adjacent links and custom 404 function. Dialog can be opened, traversed and dismissed entirely with a keyboard, with focus restored. |
| 6. GitHub activity | Render the static profile link and data states. Populate real calendar data only after approval of trusted credential scope, public visibility and refresh cadence. Keep the honest fallback available independently. | Verified dated snapshot or clearly identified unavailable state. Stale, zero and failed retrieval are distinct. Human-readable text equivalents cover the displayed dates. An unconfigured source remains a recorded open integration task. |
| 7. Cross-page acceptance | Review both themes at all five widths, reflow/zoom, reduced motion, accessibility and asset budgets. Run non-deploying Linux validation and compare baseline inventories. | Record actual results, regressions and pending approvals before requesting implementation acceptance. Phase 5 owns new case-study claims and diagrams. |

## Regression tests and rollback

| Risk | Phase 4 test | Recovery if it fails |
|---|---|---|
| Lost route, content or resume action | Review the generated homepage with scripts disabled. Verify five detail paths, `404.html`, sitemap, robots and case-sensitive public URLs. Compare all three full resume anchors to baseline, then exercise both navigation variants and hero in a browser. Treat remote PDF availability and browser download handling as separate observations. | Restore the affected wrapper/route presentation from the batch baseline. Preserve the original anchor and metadata. |
| Layout, focus or theme regression | Use 320, 375, 768, 1024 and 1440px, light/dark plus System, phone landscape and 200% zoom. Walk the skip link, disclosure, theme, filters, grid/timeline, gallery, activity, contact and return-to-top. Inspect headings, focus order and names with a screen reader. Check touch-only access and sticky offsets. | Retain native links/disclosures, in-flow footer link and single-column layout while correcting the enhancement. |
| Filter or project action drift | Exercise All, the Express alias, an exclusive tag such as SQLite, and an empty input in an isolated fixture. Compare IDs across views. Check button focus after selection and verify conditional source/live links. | Revert the browser batch together without changing project IDs, data or URL contracts. |
| Heavy images or client bundles | Inspect the export's selected images by viewport/DPR, transferred bytes, dimensions and CLS, plus JS sent to home/detail. Compare to Phase 4 baseline under the same conditions. Check that browsers receive a single appropriate preview and load full-size originals only as needed. | Roll back problematic preview variants, retaining original URLs and readable links. Adjust sizes or compression and remeasure. |
| Stale activity or failed generation | Exercise a real validated snapshot and isolated zero, stale, invalid, denied and rate-limited test responses. Check displayed timestamps, profile fallback and exported files for leaked credentials. Keep test inputs out of published content. | Retain an explicitly available last-good public snapshot with its original fetch time, or show unavailable with profile link. |
| Static host regression | On a case-sensitive Linux filesystem with the pinned CI Node version run `npm ci`, `npm run lint`, `npm run build` and `npm run validate:export -- --exact-case`. Preview the exported site independently of the Next.js dev server. Inspect every candidate in `srcset` and all recovery links. | Hold the batch from release, restore affected changes in isolation and rerun the same checks. Keep the strict validator intact. |

Check `git diff --check` and scope per batch. The repository has no dedicated test or typecheck npm scripts. Add targeted tests where a new failure mode requires them. Do not trigger a `master` push for testing. A local rollback means reversing only the affected Phase 4 edits in a review workspace while preserving owner work. Production release and any infrastructure change require separate approval.

## Decisions and release dependencies

The baseline design can use existing packages and platform APIs. Installing `next-themes`, Mermaid tooling, an image conversion package or any other dependency requires owner approval. External graph services, credentials, scheduled publication or a contact-provider change need separate decisions. While those decisions are pending, keep the existing contact action and show the public GitHub profile with an accurate data state. Training details and metrics require verified facts before publication. Resolve the 17 Linux dependency advisories in the separate pre-release task. [Roadmap and approval gates](ROADMAP.md)

## Phase 4.7 delivery

Owner authorization brought the five engineering articles, source verification and architecture figures into this batch. The route template, static SVG and native gallery dialog share one implementation across all five URLs. Review both themes, thumbnail focus restoration, diagrams and navigation in the screenshot set before visual sign-off. Phase 4.8 awaits separate authorization.

## Phase 5.2 release acceptance

Use the existing Firebase job for the daily 06:30 IST run, master pushes and manual dispatch. Require the newest validated calendar available from the workspace and Hosting, activity tests, lint, production build and exact-case export validation before publishing. Serialize all releases from checkout through Firebase deployment. A failed refresh permits a validated fallback with its original timestamp. Block deployment if live freshness cannot be checked or no valid snapshot is available. Skip scheduled fallback deployments when Hosting already has the newest data. The [owner runbook](../README.md#github-activity-releases) covers credentials, activation and recovery.

Before activation, exercise success and failure in temporary workspaces and compare the generated export with its source snapshot. After approval, verify an Actions run on Linux, the first scheduled run, and the public timestamp after Firebase publication. Confirm a later ordinary push also advances the timestamp. Phase 6 requires separate approval.
