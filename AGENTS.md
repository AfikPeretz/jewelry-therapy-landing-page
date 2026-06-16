# Repository Guidelines

## Project Structure & Module Organization
This repository is a Next.js app for the P.R Jewelry Therapy landing page. App Router files live in `app/`: `layout.tsx` owns metadata, fonts, RTL settings, and global shell behavior, while `page.tsx` composes homepage sections. Reusable UI sections live in `components/`, shared content/configuration in `lib/site.ts`, static assets in `public/images/`, and Tailwind v4 theme tokens in `app/globals.css`.

## Build, Test, and Development Commands
- `npm run dev` starts the local Next.js development server.
- `npm run build` creates the production build and catches framework/runtime issues.
- `npm run start` serves a previously built production bundle.
- `npm run lint` runs ESLint using the Next.js ESLint config.
- `npx tsc --noEmit` runs TypeScript checks without writing build output.

Run commands from `pr-jewelry-therapy/`, not the parent asset folder.

## Coding Style & Naming Conventions
Use TypeScript and React Server Components by default; add `"use client"` only for interactivity or browser APIs. Component files use PascalCase, for example `Hero.tsx`; shared data modules use lower camel case exports, for example `site`. Keep section components small, declarative, and styled with colocated Tailwind utilities. Preserve Hebrew/RTL behavior.

## Testing Guidelines
No dedicated test framework is configured yet. For every change, run `npm run lint`, `npx tsc --noEmit`, and `npm run build`. For UI work, verify `http://localhost:3000` across desktop and mobile widths, especially sticky header spacing, mobile bottom bar behavior, image rendering, and RTL text flow.

## Commit & Pull Request Guidelines
Git history currently only contains the initial Create Next App commit, so use short imperative messages such as `Add workshop gallery section` or `Fix mobile contact bar spacing`. Pull requests should include a summary, screenshots for visual changes, notes about changed assets or copy, and confirmation that lint, TypeScript, and build passed.

## Security & Configuration Tips
Do not commit secrets, local `.env*` files, or generated `.next/` output. Keep public assets under `public/` and reference them with root-relative paths like `/images/logo-cream.jpg`. Before editing framework behavior, read the local Next.js 16 docs under `node_modules/next/dist/docs/`.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes -- APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
