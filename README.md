# Compress

Private, browser-only image compressor for secco.tech. No server uploads, no accounts, no limits.

Built on Next.js App Router + Tailwind v4 + [jSquash](https://github.com/jamsinclair/jSquash) codecs running in a Web Worker.

## How it works

Compress runs entirely in your browser. There's no upload, no server, and no account. Your images stay on your device.

### The simple version

When you drop an image into Compress, your browser opens it directly. It never travels across the internet, and nothing is sent to our servers.

We then re-save the image using a tighter recipe — the kind of careful repacking that makes a file much smaller without making it look obviously worse. You pick the quality and the output format, and your browser does the rest. When it's done, you download the smaller file straight from your own device.

### Under the hood

Compression runs on a set of open-source codecs ported from the [Squoosh](https://github.com/GoogleChromeLabs/squoosh) project to WebAssembly. They ship in the [jSquash](https://github.com/jamsinclair/jSquash) family of packages:

- **`@jsquash/jpeg`** — wraps MozJPEG, Mozilla's tuned JPEG encoder. Lossy. The quality slider maps directly to MozJPEG's 1–100 scale; 75 is a good default for photographs.
- **`@jsquash/png`** — wraps oxipng, a Rust-based lossless optimizer. PNG output is rewritten with the smallest matching deflate stream. The quality slider does not apply here — PNG is always lossless.
- **`@jsquash/webp`** — wraps Google's libwebp encoder. Lossy. Produces files around 25% smaller than equivalent-quality JPEG for most photos.
- **`@jsquash/avif`** — wraps libavif from the Alliance for Open Media. AV1 still encoder, producing the smallest files of the four formats. Slowest to encode — marked "experimental" in the UI for that reason.

Each codec is a WebAssembly module — compiled code running at near-native speed inside your browser. We load all four inside a dedicated Web Worker, so the encoding work happens off the main thread. That's why the page stays responsive when you compress a batch of large photos.

Nothing leaves the worker except the compressed bytes, which are wrapped into a Blob and offered to you as a download. No network request carries your image data at any point in this flow.

### Open source

The worker, the codec adapter, the dictionary of 16 languages, and the privacy-first UI all live in one repository: [github.com/ygorsecco/image-compressor](https://github.com/ygorsecco/image-compressor).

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
