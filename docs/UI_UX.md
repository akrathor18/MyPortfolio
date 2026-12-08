# Portfolio interaction specification

**Phase 4.5 owner decision.** Place industrial training between Projects and Skills. Preserve the original four skills categories, two equal desktop columns, icon-and-label lists and two Core badges. Use a left-aligned heading and accessible technology descriptions. Follow with About and a compact education record.

**Approved Phase 4.4 showcase.** The owner selected equal-width project cards with real application previews, retained feature lists and shared filter state across grid and chronological views. Two columns begin at 960 px. Narrower layouts stack in source order. This decision supersedes the asymmetric project spans, editorial layout and interactive explorer proposals. Use the approved hero's emerald accents, browser-frame details and restrained lighting.

Phase 4.3R adopts the [owner-approved visual reference](design/hero-reference.png). Use open typography beside a static editor illustration, emerald accents and a compact native theme control. Keep the editor and orbital icons out of keyboard and screen-reader navigation. The Projects section follows the introduction. The card treatments below apply selectively, as the earlier boxed hero was rejected for looking like a dashboard.

The owner approved an asymmetric monochrome bento layout, both themes, restrained motion, a dedicated experience section, homepage screenshots, case studies with architecture diagrams, GitHub activity, project filters, grid and timeline views, sticky navigation and back-to-top. Education belongs in a compact card. The page order, control behavior and measurements below are recommendations for implementation approval. [Wireframes by viewport](UI_BLUEPRINT.md) · [Current component evidence and delivery plan](IMPLEMENTATION_PLAN.md)

## Recruiter paths and content

| Intent | Path | What must be available |
|---|---|---|
| Screen an applicant | Name and role → featured projects → training → skills | The first HTML shows Ashish Kumar, Full-Stack Developer and the approved introduction. A project and the resume are one action away. |
| Evaluate engineering evidence | Project screenshot or filter → detail → source or demo | Product name, a representative screen, verified summary, stack, coherent technical narrative and working links |
| Check background and follow up | Experience → About and education → Contact | Distinguish training from employment. Preserve public contact and professional profile links. |

Adopt the owner's homepage order. Keep the focus on real work before the longer background. Maintain the hero introduction from Phase 2 (“I build web applications with React, Next.js, and Node.js, connecting interfaces to APIs and databases such as MongoDB and PostgreSQL.”). The supporting hero card can group these technologies without a repeated paragraph or metrics. Keep the existing contact CTA and social links. Three resume anchors have a permanent markup contract. [Approved facts](CONTENT.md) · [Resume contract](ARCHITECTURE.md)

Give IndyBytes, Mohali its own section with “approximately six months of industrial training.” Keep the owner's full-stack career focus distinct from training duties. The official title, exact dates, attributable technologies, responsibilities and outcomes require owner confirmation. Preserve the approved diploma, institution, year and percentage in an education card. Keep the inactive personal Journey out of both sections. Move existing facts without duplicating the training paragraph in About.

Use the four approved groups in their existing order. Use the skill name as text beside a recognizable icon. Show descriptions inline, or use native `details` / `summary` in normal flow for longer descriptions. Keyboard Enter/Space and a single tap must reach the same description as the mouse. Support independent expansion, wrapping and valid `ul > li`. Omit proficiency scores.

Preserve the existing Gmail compose and GitHub, LinkedIn and X destinations. Keep the published email selectable and allow it to wrap. A provider-independent `mailto:` action would use the visitor's mail handler and requires separate owner approval. Keep the footer's home, section and profile links. A contact form requires a separately approved submission service.

## Navigation and return to top

- Keep the current wordmark linked to `/`. Use a single primary navigation landmark and an opaque sticky header. Give named links to Projects, Experience, Skills, About and Contact. Use `/#projects`, `/#experience`, `/#skills`, `/#about` and `/#contact` from all routes. Give the activity section `id="activity"` for direct linking. Preserve current anchors. Assign each ID once, on the section with its visible heading.
- Put “Skip to content” first in tab order, visible on focus, targeting each route's single `main#main-content` with `tabindex="-1"`. Provide a separate top target before the page introduction. Use root scroll padding equal to the actual collapsed header height plus 8px. If the bar grows with zoom, update that offset. Aim for 56px mobile, 64px tablet, 72px desktop as minimums. Avoid applying the same offset twice.
- Mark the current homepage section with an underline and `aria-current="location"`. An IntersectionObserver can track the section crossing the header edge, including the initial hash. Keep a deterministic document-order tie break. On project and 404 routes leave homepage links unselected. Anchor navigation, browser history and deep links work without the observer.
- Below 1200px use an in-flow disclosure with ordinary links. A native `details/summary` labeled “Menu” provides a keyboard and no-script baseline. With a button implementation, require a stable panel ID, `aria-controls`, truthful `aria-expanded` and a usable native fallback. Closed items leave the tab sequence. Enter/Space toggles, Tab navigates, Escape closes and returns focus to the trigger. Choosing a link closes the panel and directs focus to the destination heading. At breakpoint changes preserve focus on a visible equivalent when necessary. Allow the panel to scroll on short viewports. The two existing navigation resume anchors retain their exact markup and appear only in the appropriate navigation variant.
- Provide a regular footer link named “Back to top” to a programmatically focusable top target on each route. On desktops with a free side gutter, enhance it to a fixed trailing-edge control after the top sentinel has scrolled one viewport away. Reserve 44px plus clearance and return it to footer flow near the footer. On mobile or at high zoom keep it in footer flow, above the safe-area inset. Avoid covering text, focus indicators or dialog controls. Keep a focused control available until focus moves. Enter or touch moves focus to the top target. Respect reduced motion and use immediate native scrolling by default.

## Projects and canonical filters

The initial HTML contains every project and its detail link in grid mode. Feature StudyHub, ChatSpark and UrbanMart in that order, followed by InventLab and ShopHub. Bind the screenshot, approved summary, display tags, case study, live and source links to the same record in both views. Omit an unavailable optional action. Include the project name in each action's accessible name. Use one control per action and keep card surfaces free of nested clickable wrappers. [Screenshot selection](UI_BLUEPRINT.md)

Use a local lookup shared by chips, clickable card tags and the predicate. Map current data labels to these stable keys at the project-browser boundary. Keep project records, routes and technology claims intact.

| Source label(s) | Filter ID | Visible chip |
|---|---|---|
| React | react | React |
| Next.js | nextjs | Next.js |
| Tailwind CSS | tailwindcss | Tailwind CSS |
| JavaScript / TypeScript | javascript / typescript | JavaScript / TypeScript (separate chips) |
| Node.js | nodejs | Node.js |
| Express, Express.js | express | Express.js |
| MongoDB / PostgreSQL / SQLite | mongodb / postgresql / sqlite | MongoDB / PostgreSQL / SQLite (separate chips) |
| Prisma ORM | prisma | Prisma |
| Zustand | zustand | Zustand |
| JWT Authentication | jwt | JWT authentication |
| Socket.IO | socketio | Socket.IO |
| Google OAuth / GitHub OAuth | google-oauth / github-oauth | Google OAuth / GitHub OAuth (separate chips) |

- Keep one active filter, initially `all`, and one view, initially `grid`. Derive counts and visible records from the five records. Keep `All` first followed by distinct labels in alphabetical order. Match whole canonical IDs. Never infer project tags from the profile skill list.
- Use groups with accessible names “Filter projects by technology” and “Project view”. Use native buttons with stable labels and `aria-pressed`. Tab/Shift+Tab moves between buttons, Enter/Space activates them. Selected chips and the selected Grid/Timeline segment use inverse fill plus a check. Unselected chips have a visible border. Keep focus on the activated control. If a result tag disappears on reset, move focus to its matching toolbar chip or All.
- Clicking All or a clearly named reset clears the filter. Activating the selected technology again also clears it. Explain this through the control's accessible description. Chips wrap, keeping all choices reachable at 320px. A polite status reports the new count and filter once per change. Empty results show a clear reset in either view. Keep focus in the toolbar after reset.
- Timeline uses the same filtered records, grouped by the displayed year or year range, sorted by end year descending with original project order for ties. Use chronological headings and lists, a short rail on mobile, and labeled actions identical to the grid. Switching views preserves the selected technology. No URL parameters, persistence or separate filter state are needed. Show interactive controls when enhancement is ready. With scripting unavailable the linked grid and project pages remain browsable.

## GitHub activity

Show “GitHub activity”, the actual period, a labeled zero-to-high intensity legend, an honest “Updated” date in UTC and the owner's profile link. Use the reported per-day level and count. Use seven weekday rows and chronological week columns with month markers. Provide a date/count view grouped by month, available with a keyboard or tap. Each actual day has a full date and a count, including zero. Use one readable view for screen readers, with the visual duplicate hidden from them. Avoid a focus stop per square or hover-only data. If cells have pointer tooltips, the same values stay available in the date list. [Owner's GitHub profile](https://github.com/akrathor18)

On phones show the most recent 12 weeks, explicitly label that period, and keep the full returned range in the date view. Render a stored snapshot in HTML with no loading animation. If a future approved client refresh is pending, keep existing content and announce “Updating activity” once. A successful all-zero response shows “No contributions in this period.” Missing, malformed or failed data gets “Activity unavailable” with the profile link. Retain a valid prior snapshot and its real timestamp on failure. Mark it as potentially out of date after a proposed 30 days. Never infer zeroes for missing days, report fabricated totals or treat activity as a hiring score. [Data options](ARCHITECTURE.md)

## Case studies, gallery and recovery

Keep introduction, overview/screenshots, problem, solution, features, stack, architecture, decisions/trade-offs, challenges/solutions, verified outcomes, live/source and previous/next in reading order. Use the current project record where verified and defer new detailed narratives to Phase 5. Group screenshots and compact facts visually. Write decisions as paragraphs with headings. Each architecture figure needs a caption and text describing the same nodes and connections. [Detail wireframes](UI_BLUEPRINT.md)

Each thumbnail has a meaningful feature-specific alt or adjacent accessible label and a real link to its original for the no-script path. Enhance ordinary activation to a native modal dialog. Give it an accessible name, initial focus on Close, and labeled Previous/Next controls. Trap Tab/Shift+Tab with modal semantics and make background content inert. Escape, Close and intentional backdrop activation close it. Restore focus to the invoking thumbnail. Preserve wrapped previous/next cycling and announce image title and position once per change. Omit navigation for a single image. Keep controls visible on a solid surface. Scale the full image with contain and let long captions scroll inside the dialog at 200% zoom. On image failure keep caption, controls and original link available. Shared 404 presentation retains useful links to home and projects through the exported 404 route.

## Motion and accessibility acceptance

Use 150ms for button border/fill feedback, 180ms for menu/lightbox opening and 200ms for optional theme-color transitions after explicit user input. Use ease-out `cubic-bezier(.2,0,0,1)` for entry and ease-in for dismissal. Optional elevation is at most 2px for fine pointers. Keep essential content visible in initial HTML. Replace the continuous animated hero with static typography and layout. With `prefers-reduced-motion: reduce` remove scroll smoothing, movement, scale and nonessential transitions, including legacy resume hover effects through surrounding CSS. Keep state changes immediate.

Target WCAG 2.2 AA. During Phase 4, check keyboard-only and touch flows, landmarks and one h1 per route, sequential headings, lists, meaningful image descriptions, forced colors, text scaling and 200% browser zoom. Test reflow at 320 CSS pixels, focus visibility/obscuration below the sticky header, touch targets aimed at 44×44px, reduced motion and both themes. Inspect accessible names and states for menu, theme, filters, view switch, dialog, data views and back-to-top using a screen reader. Verify the exported HTML with JavaScript disabled. Test composite colors and visible focus at runtime against the calculated token pairs. [Contrast and control states](DESIGN_SYSTEM.md) · [Phase 4 test matrix](IMPLEMENTATION_PLAN.md) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Implemented case-study interactions

Visitors can return directly to the homepage showcase, open the demo or source, read a selected engineering path and explore the original screenshots. Each thumbnail is a named button. Enter or Space opens its modal dialog. Left and right arrows and the visible controls cycle through images. The dialog shows its current position and caption. Escape and Close return focus to the opening thumbnail. Case studies end with adjacent project names and projects/contact exits.
