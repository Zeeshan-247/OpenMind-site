# Openmind website

Next.js (App Router) + TypeScript + Tailwind CSS. Fonts are self-hosted via Fontsource (Plus Jakarta Sans, JetBrains Mono).

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

Routes: `/`, `/services`, `/case-studies`, `/case-studies/[slug]`, `/engineering-proof`, `/about`, `/contact`, `/privacy`, `/404` (not-found), `/api/intake`, `/sitemap.xml`, `/robots.txt`.

All marketing copy lives in `src/lib/content.ts`; contact details and site URL in `src/lib/site.ts`.

## Before launch: replace every placeholder with verified real data

| # | Where | What to replace |
|---|-------|-----------------|
| 1 | `src/lib/site.ts` | `url` (set `NEXT_PUBLIC_SITE_URL`), `email`, `phone`, `location`, `hours` — all are placeholders |
| 2 | `src/components/TrustStrip.tsx` | 6 "Verified partner logo slot" boxes. Add only logos of partners who approved their use. No fake logos or quotes |
| 3 | `src/lib/content.ts` → `caseStudies` | All 4 case studies are **illustrative**. Replace challenge, solution, outcome metrics with approved client data, then set `illustrative: false` (removes the badge). Do not publish invented figures |
| 4 | `src/lib/content.ts` → `tracks` | `shape` strings contain `[Duration — confirm]` / `[Terms — confirm]` |
| 5 | `src/lib/content.ts` → `pipelineStages` | Module role/input/output text is general. **Verify each against the openmind-client-hunter repo** (especially `safety.py` behaviour and what `sources/` contains) |
| 6 | `src/lib/content.ts` → `cliSnippet` | Illustrative command. Confirm real entry point and flags |
| 7 | `src/lib/content.ts` → `sampleOutput` | Illustrative shape. Replace with a sanitized real `opportunities.json` excerpt (no personal or client data) |
| 8 | `src/lib/content.ts` → `guarantees`, `personas`, `method` | These are commitments (IP ownership, fixed scope, weekly status, handoff). Confirm Openmind will actually honour each before publishing |
| 9 | `src/lib/content.ts` → `industries` | Describes applicability, not client claims. Trim to sectors you can credibly serve |
| 10 | `src/app/privacy/page.tsx` | Template text only — needs legal review |
| 11 | `src/app/api/intake/route.ts` | Lead delivery is a `TODO`: wire to email provider / CRM / queue. Currently validates and discards |
| 12 | Analytics | `track()` in `src/lib/analytics.ts` pushes to `window.dataLayer` and fires a `openmind:track` DOM event. Events: `cta_click`, `intake_start`, `intake_submit`, `intake_success`, `intake_error`, `intake_validation_error`. Add GTM/GA4 or your tool |
| 13 | `src/app/layout.tsx` | Add real OG image, favicon and verify metadata |

Operational copy to double-check: footer "404" link is a utility link requested in the brief; remove if not wanted.
