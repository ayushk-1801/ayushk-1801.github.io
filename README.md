# ayushk-1801.github.io

A Next.js App Router project configured with TypeScript, Tailwind CSS v4, and Coss UI.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app. The starter page is in `app/page.tsx` and the shared layout and metadata are in `app/layout.tsx`.

## Portfolio content

Edit [`data/portfolio.json`](data/portfolio.json) to update the profile, experience, education, projects, achievements, and links shown on the site. Sections with empty arrays are hidden automatically. Leave a work location empty when you do not want to show one.

## GitHub Pages

The site is configured for static export. Run `pnpm build` to generate the deployable site in `out/`.

The workflow in `.github/workflows/pages.yml` builds and deploys the `main` branch to GitHub Pages. It sets the correct base path automatically for both project sites (`/<repository>/`) and user or organization sites (`/`). Open the repository's **Settings → Pages** and set the source to **GitHub Actions** before the first deployment.

Open-source pull requests are included in the build as a fallback, then refreshed in the visitor's browser from GitHub. The browser stores the results in versioned local storage for one hour and refreshes them after the cache expires. If the live request fails, the build-time or cached list remains visible. GitHub Pages has no server runtime, so this live refresh happens in the browser.

## Coss UI

The Coss style preset provides the theme tokens and component primitives in `components/ui`. Add more components with:

```bash
pnpm dlx shadcn@latest add @coss/ui
```

Use the shared `cn` helper from `lib/utils.ts` to compose Tailwind classes.
