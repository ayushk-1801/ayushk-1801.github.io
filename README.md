# Portfolio

A Next.js App Router project configured with TypeScript, Tailwind CSS v4, and Coss UI.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app. The starter page is in `app/page.tsx` and the shared layout and metadata are in `app/layout.tsx`.

## Coss UI

The Coss style preset provides the theme tokens and component primitives in `components/ui`. Add more components with:

```bash
pnpm dlx shadcn@latest add @coss/ui
```

Use the shared `cn` helper from `lib/utils.ts` to compose Tailwind classes.
