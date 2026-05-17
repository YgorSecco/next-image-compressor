# image-compressor

Private, browser-only image compressor for secco.tech. No server uploads, no accounts, no limits.

Built on Next.js App Router + Tailwind v4 + [jSquash](https://github.com/jamsinclair/jSquash) codecs running in a Web Worker.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build      # static export to out/
npm run lint
npm test
```

Deploys via AWS Amplify using `amplify.yml`.

## Conventions

- App Router under `src/app/`.
- Domain logic in `src/lib/` — pure, framework-agnostic.
- Compression runs in a Web Worker — never on the main thread, never on a server.
- All Tailwind tokens reference `--theme-*` CSS variables (see `src/app/globals.css`).
- Both Next.js dev and build use Webpack (`--webpack`) so the `@jsquash` WASM workers load correctly.
