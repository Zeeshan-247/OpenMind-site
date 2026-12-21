# Project memory

## Product intent & audience

- OpenMind is a B2B website/company selling custom web builds, positioned against generic template marketplaces (ThemeForest, Webflow templates like B2Bizz and Tafix).
- Messaging angle: "You're not buying a website template" — differentiation by origin, content, ownership, changeability, and buyer signal.
- Target audience: B2B buyers/decision-makers scoping projects ("Scope Your Problem" CTA).
- Contact details: location label is "Worldwide"; email is dept.openmind@gmail.com (replaced the older info@openmind.com). Contact form shows no phone, city, country, or response-window fields.
- Site URL in code is still a placeholder (`openmind.example`); real domain pending from user.

## Brand personality & voice

- Confident, contrarian, professionally edgy (e.g., "Don't sell like you did").
- Anti-template stance: custom craft over off-the-shelf.

## Visual design & UX direction

- Inspired by B2Bizz (unifato) and Tafix (Webflow) templates: modern B2B SaaS look.
- Logo: new custom OpenMind mark added to the header and favicon, replacing the earlier head-silhouette design. It adapts per theme with a brighter treatment in dark mode for visibility.
- Theme system: CSS-variable tokens for light (default) and dark mode; theme choice persisted, applied pre-paint to avoid flash; smooth color transitions on toggle.
- Header: logo + sun/moon toggle + primary CTA.
- Deliberate always-dark navy sections (footer, pipeline teardown, night CTA) keep `white`/`slate-` colors in both themes; subtle borders added so they read on dark backgrounds.
- CTA contrast rule: light-fill buttons in dark mode use a dark navy label for readability — applies to "Scope Your Problem" in header, hero, and night CTA section.
- Hover states on industry chips and cards; content includes hero link to template-positioning section, TrustStrip, Marquee, BuyerSwitcher, contact form.
- Footer navigation excludes a 404 link (removed per user request).
- Reveal-on-scroll animation pattern with a `<noscript>` fallback forcing `.reveal` visible.

## Decisions, constraints & rationale

- Framework: Next.js 15 (Webpack).
- Theme script inlined into page head (not server component) since `document` doesn't exist server-side; avoids wrong-theme flash.
- All colors converted to themeable tokens so dark mode covers every page, including forms, cards, menus, tables.
- Homepage includes a comparison section (bought template vs. OpenMind build) plus a hero line referencing template marketplaces.
- Contact email centralized in one place and reused across contact page, footer, privacy policy, and email links — update the single source when the address changes.
- Hydration mismatch on `<body>` was caused by browser extensions (Grammarly attributes), not a code bug; resolved with `suppressHydrationWarning` at the body element. Site-wide typecheck and build pass after the logo swap, email update, dark-mode CTA fix, "Worldwide" label change, and footer 404 removal.

## Open questions & assumptions

- Dark palette and new logo mark not visually verified in preview; awaiting user confirmation on the toggle, dark theme look, logo adaptation, and the new CTA label color.
- Real production domain not yet provided (placeholder `openmind.example` remains).
- No authoritative `.bolt/prompt` instructions exist yet.