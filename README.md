# Personal Portfolio Website

A personal portfolio showcasing Ashish Kumar's projects and skills.

[Live portfolio](https://ashish-codes.web.app/)

## Development

The repository uses Next.js 16.1.3 App Router, React 19.2.3, JavaScript and JSX, Tailwind CSS 4.1.18, Geist fonts, Lucide, and React Icons. The deployment workflow uses Node.js 20.11.1 and npm.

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

## Resume

The portfolio links directly to the owner-managed PDF on GitHub. Updating the PDF requires no portfolio rebuild or deployment. See [Architecture](docs/ARCHITECTURE.md) for the permanent resume requirements.
