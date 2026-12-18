# Project memory

## Product intent & audience

- OpenMind is a B2B website/company selling custom web builds, positioned against generic template marketplaces (ThemeForest, Webflow templates like B2Bizz and Tafix).
- Messaging angle: "You're not buying a website template" — differentiation by origin, content, ownership, changeability, and buyer signal.
- Target audience: B2B buyers/decision-makers scoping projects ("Scope Your Problem" CTA).

## Brand personality & voice

- Confident, contrarian, professionally edgy (e.g., "Don't sell like you did").
- Anti-template stance: custom craft over off-the-shelf.

## Visual design & UX direction

- Inspired by B2Bizz (unifato) and Tafix (Webflow) templates: modern B2B SaaS look.
- Logo: head silhouette with open top + accent dot, used in header, footer, favicon.
- Theme system: CSS-variable tokens for light (default) and dark mode; theme choice persisted, applied pre-paint to avoid flash; smooth color transitions on toggle.
- Header: logo + sun/moon toggle + primary CTA.
- Deliberate always-dark navy sections (footer, pipeline teardown, night CTA) keep `white`/`slate-` colors in both themes; subtle borders added so they read on dark backgrounds.
- Hover states on industry chips and cards; content includes hero link to template-positioning section, TrustStrip, Marquee, BuyerSwitcher, contact form, 404.

## Decisions, constraints & rationale

- Framework: Next.js.
- Theme script inlined into page head (not server component) since `document` doesn't exist server-side; avoids wrong-theme flash.
- All colors converted to themeable tokens so dark mode covers every page, including forms, cards, menus, tables.
- Homepage includes a comparison section (bought template vs. OpenMind build) plus a hero line referencing template marketplaces.

## Open questions & assumptions

- Dark palette not visually verified in preview; awaiting user confirmation on the toggle and dark theme look.
- No authoritative `.bolt/prompt` instructions exist yet.