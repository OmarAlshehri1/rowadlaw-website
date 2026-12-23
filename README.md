# Rowad Law bilingual website

Arabic-first Next.js App Router site with 38 public routes in Arabic and English, a cinematic photographic homepage and self-hosted Almarai Arabic typography.

Use Node 24 LTS (see .nvmrc). Install the pinned lockfile with `npm ci`.

```sh
npm ci
npx playwright install chromium firefox webkit
npm run lint
npm run typecheck
npm run build
npm test
```

For development, use `npm run dev`. For a production-build preview, use `npm run build` followed by `npm run start -- --hostname 127.0.0.1 --port 3001`. Set `PLAYWRIGHT_BASE_URL=http://127.0.0.1:3001` to test that running build.

Arabic starts at `/` and English at `/en`. Preview indexing is disabled by default. See `.env.example` for the production-only indexing gate. The canonical origin is https://rowadlaw.sa.

See `docs/IMPLEMENTED_ROUTE_INVENTORY.md` for the route inventory and `docs/TECHNICAL_ARCHITECTURE.md` for implementation details. Hosting configuration uses the Next.js preset, repository root, Node 24.x, `npm ci`, `npm run build`, and the framework default output. Git-triggered Vercel deployments are disabled in `vercel.json`. Keep `ROWAD_ALLOW_INDEXING=false` and deployment access restricted until authorized launch. Deployment, production-domain changes and indexing require separate approval.

Third-party font and GSAP notices are included in `public/licenses/` and served as public text files alongside the web assets.
