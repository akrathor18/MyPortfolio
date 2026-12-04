# Engineering guidelines

## Baseline
The portfolio uses Next.js 16.1.3 App Router under `src/app`, React 19.2.3, JavaScript and JSX, Tailwind CSS 4.1.18 through PostCSS, Geist and Geist Mono through `next/font`, and Lucide and React Icons. npm manages dependencies through `package-lock.json`. Homepage and detail routes assemble UI from `src/components` and use structured project records from `src/data/projects.js`.

## Hosting and release
Next.js exports static files to `out` with trailing-slash routes. Firebase Hosting serves that directory. The GitHub Actions workflow on `master` runs `npm ci`, lint, the production build and static export validation before deploying. The five detail URLs use lowercase `/projects/`. Public screenshot URLs use uppercase `/Projects/` and case-sensitive filenames. Linux CI checks both path trees with exact casing. The build fetches fonts through `next/font/google`.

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
