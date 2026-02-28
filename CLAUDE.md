# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test runner is configured yet.

## Architecture

This is a **Next.js 16 App Router** project using:
- **React 19** with TypeScript (strict mode)
- **Tailwind CSS v4** — configured via `@import "tailwindcss"` in `globals.css` and `@tailwindcss/postcss` plugin; no `tailwind.config` file is used
- **Geist** font family (sans + mono) loaded via `next/font/google` and exposed as CSS variables `--font-geist-sans` / `--font-geist-mono`

### Key conventions

- All routes live under `app/` using the App Router file conventions (`page.tsx`, `layout.tsx`, etc.)
- Path alias `@/*` maps to the project root (e.g., `@/app/...`, `@/components/...`)
- CSS custom properties `--background` / `--foreground` drive light/dark theming; dark mode is handled via `@media (prefers-color-scheme: dark)` in `globals.css`
- `app/layout.tsx` is the root layout; global styles are imported there
