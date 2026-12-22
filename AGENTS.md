# Rowad Law engineering and design requirements

- Arabic is primary; English is an equivalent LTR experience. Use semantic HTML, logical CSS, approved translations, proper lang/dir and reciprocal hreflang.
- Preserve the original Rowad identity with an expanding photographic hero, deliberate negative space, brand-appropriate typography and restrained motion.
- Owner approval is required for final creative direction and before complete implementation. Obtain approval before GitHub pushes, purchases, production changes, WordPress modifications or DNS changes.
- Preserve official business facts. Never invent staff, qualifications, outcomes, testimonials, clients, services or awards. Flag questionable or outdated material. Obtain owner approval of legal content and image rights.
- Keep private assets, reference screenshots, recordings and review archives outside Git. Only approved optimized production derivatives belong in public assets.
- Next App Router, strict TypeScript, Server Components by default, narrowly scoped client interactivity, no unnecessary infrastructure. Pin compatible dependencies and commit lockfile when implementation is authorized.
- Standard quality gates: lint, typecheck, build, browser smoke tests, keyboard and reduced-motion checks, responsive Arabic/English layouts, SEO metadata and migration verification.
- Preserve existing URLs or map permanent redirects. Never modify live WordPress during discovery. Staging and launch require owner review.
- Avoid fabricated test or browser results. Document actual evidence, limitations and outstanding verification.

## Approved creative direction and current scope

- Direction A — Ink and Gold is approved as the overall creative direction. Phase 05 homepage design approved; full website implementation is now authorized for local review.
- Preserve the desktop Arabic lettered hero source and use the supplied text-free portrait for narrow Arabic viewports. Maintain the expanding aperture, readable early headline and reversible native scroll behavior.
- Homepage includes the full twelve published practice categories through the expandable service list. Keep team names in verified Arabic spelling until official English spellings are provided. Show only authentic photo assets and published roles.
- Contact uses published telephone and WhatsApp links. Legal policy pages contain complete locally restored Arabic text and English translations awaiting legal approval. Any actual inquiry form needs a verified delivery destination and testing.

## Phase 06 scope and routing

- Phase 05 homepage design and continued full website development are approved. Phase 06 implements the bilingual public sitemap locally for comprehensive visual and functional approval before production preparation.
- Use the shared route inventory in lib/routes.ts and localized metadata; both languages have equivalent pages. The English route keeps published Arabic staff names until official Roman spellings are verified.
- Preserve published policy substance and original-source attribution, obtain owner/legal approval of exact Arabic policy text and English translation before replacing production. No new policy is approved by this implementation.
- The contact page uses both published phone/WhatsApp destinations and the official site's linked map. A form requires a tested delivery endpoint, privacy review and approved credentials. Never claim delivery is operational before verification.
- Preview indexing is disabled by default. Only authorized production configuration may set ROWAD_ALLOW_INDEXING=true.

## Phase 07 production preparation

- Preserve the approved homepage and localized reusable service layouts. Full policy translations require owner/legal approval.
- Keep preview indexing disabled and protected. Production indexing is an explicit separate approval.
- Follow the explicit approval gates and verified production configuration. No push, staging deployment, live migration or DNS changes without owner authorization.
- Run npm ci, lint, typecheck, build, full Playwright suite, audit, secret scan and performance checks on the final candidate.

## Release candidate handoff

- Keep local owner decisions, overnight reports, raw logs, archive files and historical discovery audits out of Git. Essential project docs are explicitly allowed in .gitignore. Review the candidate file manifest before staging.
- Treat storage-based locale position restoration as optional; navigation and the hero must remain functional if browser storage is blocked.
