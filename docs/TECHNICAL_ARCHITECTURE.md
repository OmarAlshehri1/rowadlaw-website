# Current technical architecture

The release candidate is an Arabic-first, bilingual Next.js 16.5.3 App Router application using React 19.3.1, strict TypeScript 5.9.3, GSAP 3.15.1 and Node 24 LTS. Reproducible dependencies are pinned in package-lock.json. No database, account credentials, submission endpoint or remote scripts are required in the current implementation.

## Rendering and routing

Two localized root layouts supply the Arabic primary origin and the `/en` equivalent. Shared route definitions in lib/routes.ts enumerate 38 static pages, including 12 service pairs. Internal pages reuse shared visual components with typed content, local policy documents and localized breadcrumbs. Canonical metadata and structured data use the intended public domain. Locale links map to equivalent paths. Unknown URLs return a genuine localized 404 in a standard browser. The Next.js multiple-root error shell requires browser hydration to show its localized content on unmatched dynamic routes; the raw response still has HTTP 404. Preserve the direct legacy `/about-us/` to `/team` redirect and single-hop trailing slash normalization.

## Motion, accessibility and assets

The cinematic hero uses the owner-approved full-bleed original photograph, with responsive desktop and mobile crop and content positioning, native page scrolling, CSS line-mask entrance and subtle GSAP scroll-driven photo and type movement. The desktop navigation exposes all five primary destinations while narrow screens use the accessible dialog. Almarai is self-hosted for Arabic; English uses Instrument Serif and IBM Plex Sans. Responsive composition and editorial reveals use narrowly scoped client code, clean up on unmount and honor reduced motion. Locale scroll restoration uses optional session storage and gracefully continues if blocked. Keyboard skip links focus main landmarks, menu uses a native dialog, and semantic headings and image alternatives are localized. Images use compact source derivatives and Next's local responsive optimizer. Fonts are self-hosted.

## Security and preview

Preview builds use noindex/nofollow metadata, X-Robots-Tag and a crawl-disallowing robots file. Production indexing requires `ROWAD_ALLOW_INDEXING=true`, `NODE_ENV=production` and Vercel’s system-provided `VERCEL_ENV=production`. Preview and missing environment signals fail closed even when the flag is true. Index-enabled builds add an X-Robots-Tag noindex header on hosts other than the exact canonical apex. Standard Vercel Deployment Protection should restrict preview and generated deployment URLs while keeping production domains public. Static hydration and GSAP require inline script/style allowances in CSP. Production blocks eval and inline event attributes, third-party script origins, framing and remote image sources. HTTP security headers also enforce frame and MIME protections, referrer and permissions policies, and production HSTS. A later nonce-based architecture would require per-request rendering and new validation. No untrusted HTML or form input is processed. Contact links invoke user-initiated external destinations.

## Quality and release

Use npm ci, ESLint, TypeScript, production build, full Playwright with Chromium/Firefox/WebKit, axe, dependency and secret checks, and Lighthouse. Review actual physical devices and assistive technologies during protected staging. Lab measurements supplement real-world data. CI uses read-only permissions and pinned actions on Node 24. See README.md and the production launch blockers, Vercel and DNS guides. The production branch is main, and automatic Git deployments are enabled. Configure Vercel Production and Preview environment values separately; cutover and backups remain owner-controlled.

The gold emblem uses a traced vector silhouette of the supplied standalone brand mark, a shallow CSS extrusion with metallic shading, and a static vector fallback on mobile and in reduced-motion mode. The homepage uses the four owner-confirmed achievement values and the team directory renders all 13 documented members, with the verified chairman portrait and the original emblem for other members.
