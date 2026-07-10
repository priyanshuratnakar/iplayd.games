---
name: verify
description: How to run and visually verify the iPlayd landing page (Vite + React + Tailwind v4)
---

# Verifying iplayd.games

Single-page Vite app; everything observable lives at `/` on the dev server.

## Launch
- `preview_start` with config `dev` (`.claude/launch.json` → `npm run dev`, port 5173, autoPort on).
- HMR is active — edits usually apply without reload; `window.location.reload()` if styles look stale.

## Drive
- The whole app is `src/App.jsx` (Header, HeroCollage, features, waitlist form, footer).
- Check `preview_console_logs` + `preview_network failed` — a clean run has zero of both.
- Responsive: the `sm:` breakpoint matters (navbar sizes differ); test with `preview_resize` mobile (375px) and desktop.

## Gotchas
- Static assets are served from `public/` at the root (e.g. `/assets/logo.svg`, `/og-image.jpg`).
- OG images (`public/og-*.{jpg,png}`) have no runtime surface in the app — verify by opening the files, and remember X/Facebook cache them by URL after deploy.
