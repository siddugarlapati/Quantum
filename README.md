# Quantum Audit — AI governance interface demo

A React/TypeScript portfolio prototype for a model-audit workflow. It uses synthetic reports, local SHA-256 file hashing, a mock audit history and illustrative charts. It is **not** an actual AI fairness test, quantum encryption system, security certificate or compliance product.

## Run and verify

Node 22.13+ recommended.

```sh
npm ci
npm test
npm run build
npm run dev
```

Tests verify SHA-256 against a known vector, local size limits, deterministic mock scores and lookup behavior. Real uploaded file content is never sent to a backend. Optional sample files are limited to 10 MiB; use only non-sensitive examples. Reports remain in memory and are lost on refresh. No external API, API key or model server is required.

## GitHub Pages

The Vite build uses relative asset paths and hash-based routes, so it can be hosted on a static project site without server rewrite rules. Enable GitHub Actions as the Pages source under repository Settings → Pages, then run the **Deploy Quantum demo** workflow from main. Only the built dist directory is published; the actual public URL is confirmed after a successful deployment.

A real audit service would require a secure backend, authenticated users, defined evaluation datasets, independently measured metrics, and cryptographic signing and verification. These are explicitly outside the demo's scope.
