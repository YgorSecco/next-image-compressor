# image-compressor — Claude conventions

This project is a sibling of `/home/ysecco/projects/secco/resume/` and `/home/ysecco/projects/secco/next-investor-calculator-app/`. It shares the secco.tech design system and deploys to AWS Amplify via static export.

## Hard rules

- **No server image processing.** Compression must run in the browser. No API routes, no server actions for image bytes, no upload endpoints.
- **No tracking by default.** AdSense is env-gated on `NEXT_PUBLIC_ADSENSE_CLIENT`. Without it, only the visual placeholder ships.
- **Tailwind v4 token form:** `bg-[var(--theme-surface)]` or semantic `bg-surface`. Never `bg-[--theme-surface]`.
- **Use Webpack, not Turbopack** for both `dev` and `build` (`next dev --webpack` / `next build --webpack`). Reason: `@jsquash` codecs use WASM in a Web Worker, and Turbopack has known WASM-in-worker issues.
- **Static export.** `next.config.ts` has `output: 'export'`. Build artifacts land in `out/`.

## Layout

- `src/app/` — App Router (route segments + globals.css).
- `src/components/` — UI, grouped by feature (`compressor/`, `layout/`, `sections/`, `ads/`, `providers/`).
- `src/lib/` — pure domain logic + utilities. `lib/compression/` houses the worker + client adapter + types.
- `src/i18n/` — locale config, dictionaries, types. 16 languages; Arabic and Urdu are RTL.
- `src/hooks/` — small React hooks (e.g., `useReducedMotion`).

## Implementation plan

Lives at `/home/ysecco/.claude/plans/leverage-the-frontend-product-implementa-breezy-porcupine.md` (durable across sessions). The full architecture, dependency list, risk log, and step-by-step build order are there.
