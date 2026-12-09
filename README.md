# Personal Portfolio Website

A personal portfolio showcasing Ashish Kumar's projects and skills.

[Live portfolio](https://ashish-codes.web.app/)

## Development

The repository uses Next.js 16.1.3 App Router, React 19.2.3, JavaScript and JSX, Tailwind CSS 4.1.18, Geist fonts, Lucide, and React Icons. The deployment workflow uses Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open <http://localhost:3000> for development.

## Build and preview the static export

```sh
npm run lint
npm run build
npm run validate:export
python -m http.server 4173 --bind 127.0.0.1 --directory out
```

Open <http://127.0.0.1:4173/>. This preview uses Python 3 and serves the generated `out/` files. Its fallback behavior differs from Firebase Hosting. For a Firebase-specific preview, use the Firebase Hosting emulator if the CLI is already available (`firebase emulators:start --only hosting`). The build fetches Geist fonts at build time. The exported site does not require a Next.js server.

GitHub Actions validates exact casing on Linux before deploying to Firebase Hosting. Project pages live under `/projects/`. Screenshot URLs retain the existing `/Projects/` prefix and exact filenames. Windows can merge these directories locally. For a deployment-equivalent artifact, build on a case-sensitive filesystem and run `npm run validate:export -- --exact-case`.

## GitHub activity releases

The production workflow refreshes the calendar on pushes to `master`, on manual dispatch from `master`, and daily at 06:30 IST (01:00 UTC, `0 1 * * *`). GitHub may delay scheduled runs. Every run attempts a refresh, selects a validated calendar, runs lint and activity tests, builds the site and checks the export before any Firebase deployment. Local `npm run build` reads the available snapshot without a GitHub credential.

### Calendar selection during release

While holding the production release lock, the workflow compares the validated workspace calendar with a cache-busted read of the public Firebase snapshot. The later retrieval time wins. Hosting wins ties. Only a 404 establishes that Hosting has no calendar. An unreadable or invalid Hosting response stops the release because the workflow cannot verify what it would replace.

- A successful refresh normally publishes the refreshed calendar.
- A failed refresh logs a warning. Push and manual releases may use the newest validated saved calendar, including its original bytes, counts and retrieval time. A scheduled run skips Firebase deployment when Hosting already serves that calendar. It can deploy a newer saved calendar or restore one when Hosting returns 404.
- If neither source supplies a valid calendar, the release stops. Lint, tests, build and export checks remain required for every deployment. The selection step logs the source and timestamp. The deploy step also names the source.

### Owner activation and rotation

1. Wait for explicit production approval. In GitHub account **Settings > Developer settings > Personal access tokens > Tokens (classic)**, create an expiring token for `akrathor18` with only `read:user` selected. GitHub uses this scope for private and internal contribution counts. [GitHub contribution permissions](https://docs.github.com/en/graphql/reference/users#contributionscollection)
2. In repository **Settings > Secrets and variables > Actions > New repository secret**, store it as `ACTIVITY_TOKEN`. Keep the existing `FIREBASE_TOKEN`. Enter credentials only in the secret field.
3. Confirm Actions is enabled, `master` is the default branch, and any earlier production run has finished. After approval, merge the reviewed workflow into `master`. That push starts the first production release and enables the schedule.
4. To run again, open **Actions > Deploy to Firebase Hosting > Run workflow**, select **master**, then **Run workflow**. Manual runs publish a production release. Use a new dispatch for retries of releases that predate Phase 5.2, since those older workflow revisions lack the shared lock. Verify the successful deploy step and compare the live calendar's last-updated time with `fetchedAt` in the public snapshot. [Live calendar](https://ashish-codes.web.app/#github-activity) and [Live snapshot](https://ashish-codes.web.app/data/github-activity.json)
5. Before expiration, create a replacement with the same single scope, update the repository secret, run and verify a manual release, then revoke the old token.

### Troubleshooting a missed refresh

- **Missing credential or denied access**. Check the repository secret name, token expiration, owner and scope. Keep `repo` unchecked. The workflow supplies the existing script's `ACTIVITY_TOKEN` variable only during refresh.
- **Scope validation failure**. The refresh log reports whether GitHub supplied the granted-scope header, returned it empty, or listed permissions. Only recognized permission names are printed. If GraphQL omits the header, the script checks the same credential using an authenticated REST `HEAD /user`. An empty list, any additional scope, or missing evidence from both endpoints rejects the refresh and invokes calendar selection. For excess permissions, replace the secret with an owner classic PAT granting only `read:user`. HTTP 401 means GitHub rejected authentication before scope verification. [GitHub scope headers](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps)
- **Rate limit, network or GraphQL failure**. Allow the limit to reset or GitHub to recover, then run the workflow on `master`. For a persistent identity or calendar validation failure, check the token owner and the returned calendar contract. Errors omit upstream response bodies.
- **Lint, test, build or export failure**. Open the first failed step, fix its cause and rerun. The previously deployed release continues serving its original timestamp.
- **Schedule missing**. Check the default branch and Actions status. GitHub can delay top-of-hour jobs and can disable schedules after 60 days of inactivity in a public repository. Re-enable the workflow if needed. [GitHub scheduled events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)
- **Old calendar after success**. Reload the homepage and JSON with browser cache bypassed. Both live endpoints returned `Cache-Control: max-age=3600` during implementation. Firebase clears static CDN content on redeploy, while a browser may reuse a previously cached response for up to one hour. [Firebase cache behavior](https://firebase.google.com/docs/hosting/manage-cache)

## Resume

The portfolio links directly to the owner-managed PDF on GitHub. Updating the PDF requires no portfolio rebuild or deployment. See [Architecture](docs/ARCHITECTURE.md) for the permanent resume requirements.
