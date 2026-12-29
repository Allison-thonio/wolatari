# Mobile UI/UX Upgrade Report (`improve/mobile-ui`)

> **Branch:** `improve/mobile-ui` (branched from `fix/prompt1-corrections` at `c8d48f8`; **not pushed to `main`**).  
> **Phase 0 Critique:** [mobile_critique.md](file:///c:/Users/MYPC/Desktop/WORK%20SHII/wolatari-farms/docs/audit/mobile_critique.md) (commit `38d4a9f`).  
> **Missing Prerequisites:** `AGENTS.md`, `docs/wolatari_farms_build_prompt.md`, `.env.local`, real farm/product photography, and `lighthouse` CLI are not present in this workspace.

## Summary Table (Items 1–7)

| # | Item | Status | Commit(s) | Notes |
|---|---|---|---|---|
| 0 | Phase 0 critique at 360×800, 390×844, 430×932 (+ 1440×900 baseline) | **Done** | `38d4a9f` | 32 PNGs in `screenshots/mobile-before/`; identified 24–70 nodes `< 16px`, 15–31 small targets, bloated 3-row header, cropped hero placeholder, hidden product CTAs. |
| 1 | Navigation (slim 56 px bar + full-screen `--forest-950` overlay + 3 outlet Call/WhatsApp rows) | **Done** | `87db714` | Transparent over mobile hero, solid `--forest-950` past 8 px, hides on scroll down / returns on scroll up (`transform`, 250 ms). Overlay has staggered serif links, secondary `Privacy`/`Terms`, body scroll lock, Escape + back-button (`popstate`) close, focus trap, focus return to `Menu`, reduced-motion fade fallback, and all 3 outlets' Call/WhatsApp buttons. |
| 2 | Sticky thumb-zone bottom action bar (64 px + safe-area) | **Done** | `59017d5`, `4556e00` | `Order now` (with ready `basketCount` prop slot for `Basket (n)`), `Call`, `WhatsApp`. Opens accessible bottom sheets listing all 3 outlets with formatted display numbers and remembers selection via `wolatari_outlet` cookie. Hides when keyboard opens (`visualViewport`) and on `/order` and product detail routes. Widened WhatsApp column at 360 px (`1.5fr 0.9fr 1.2fr`) to prevent clipping. |
| 3 | Hero (`100svh` minus bottom bar, lower-third anchored, deliberate placeholder) | **Done** | `0586324` | Replaced cropped gray placeholder box on mobile with deep-green topographic surface + subtle wordmark watermark (`// REPLACE WITH REAL PHOTO`), 2-line `clamp(40px, 11vw, 44px)` headline, one sentence, and full-width thumb-zone CTA. Desktop hero untouched (`.desktop-only`). |
| 4 | Browsing (Shop sticky chips + outlet sheet + 2-col 4:5 grid; Product sticky bar; Outlet cards) | **Done** | `55b515a` | Snap-scrolling category chips + outlet pill bottom sheet on `/shop` and `/shop/[category]`; 2-column 4:5 product cards with format chips, `"Call for price"`, availability status, and single stretched accessible link. Product detail pages get sticky `Order` / `Call` / `WhatsApp` bar. Mobile outlet cards show name, address, `"Hours coming soon"`, and 48 px `Call`, `WhatsApp`, `Directions` buttons. |
| 5 | Typography (`>= 16px`), spacing, 48 px targets, ergonomic forms | **Done** | `f09ca31`, `4556e00` | Verified **`smallText = 0`** across all 3 checked routes at 360 px (`home`, `shop`, `broiler-chicken`). Form inputs set to `16px` (no iOS zoom) with `inputmode="tel"`, `autoComplete`, `autoCapitalize="words"`, `enterKeyHint`, inline `role="alert"` errors, and sticky submit bar. |
| 6 | Data-light & speed (bundle check, no GSAP/Lenis/Motion on mobile) | **Partial** | `4556e00` | Verified `.next/static` contains **zero** references to `gsap`, `ScrollTrigger`, `lenis`, `framer-motion`, or `service_role`. Real portrait AVIF/WebP `srcset` image sets and `Save-Data` image skipping are **NOT VERIFIED** because no real photos exist yet. |
| 7 | Acceptance checks | **Partial** | verified via CDP | See exact results below. |

## Verification Results

### Automated & Build Checks
- `pnpm run typecheck` → exit `0`
- `pnpm test` → **13 / 13 pass**, exit `0`
- `pnpm run build` → exit `0` (Next.js `16.5.3` Turbopack)
- Bundle grep across `.next/static` → **CLEAN** (no `gsap`, `ScrollTrigger`, `lenis`, `framer-motion`, or `service_role`)
- Console errors & failed requests → **`0` / `0`** across all 32 `mobile-after` captures and 3 `mobile-final` captures

### Interactive Overlay & Bottom-Sheet Checks (`qa-mobile-interactions.mjs`)
- **Menu overlay open:** `dialogPresent: true`, `bodyOverflow: "hidden"`, initial focus on `"Close menu"` button.
- **Outlet links inside overlay:**
  - `tel:+2349068766623`, `tel:+2349037922467`, `tel:+2349130237801`
  - `https://wa.me/2349068766623?text=...`, `https://wa.me/2349037922467?text=...`, `https://wa.me/2349130237801?text=...`
- **Escape close:** `dialogPresent: false`, `bodyOverflow: "visible"`, **`focusReturnedToMenu: true`**.
- **Call sheet:** `open: true`, `bodyOverflow: "hidden"`, all 3 `tel:` numbers exact.
- **WhatsApp sheet:** `open: true`, all 3 digits-only `wa.me` links exact.
- **Desktop parity (`/order` @ 1440×900):** `formCount: 1`, `mobileNavVisible: false`, `desktopHeaderVisible: true`. Visually confirmed `mobile-after/home_1440x900.png` matches `prompt1-after/home_1440x900.png`.

### Viewport & Target Audit (`mobile-final` @ 360×800)
- **Horizontal overflow:** `false` on every checked route at `360×800`, `390×844`, and `430×932`.
- **Text `< 16px`:** **`0`** on `/`, `/shop`, and `/shop/poultry/broiler-chicken`.
- **Flagged DOM rects `< 44px`:**
  - On `/` and `/shop`, the `<a>` text inside `.m-product-title` (`h3`) reports `25px` height, though its actual tappable surface fills the full card via `::after { content: ''; position: absolute; inset: 0; }`.
  - On `/shop/poultry/broiler-chicken`, the `"Shop"` breadcrumb link is `38×48px` (narrow text width, full 48 px height).
- **Lighthouse mobile & CLS measurement:** **NOT VERIFIED** (`lighthouse` CLI not installed in this environment).
- **Physical iOS Safari / low-end Android & keyboard-open `visualViewport` hide:** **NOT VERIFIED** on physical device.
- **Popstate (browser back gesture) close:** Implemented in `components/mobile/mobile-nav.tsx`; **NOT VERIFIED** manually on physical mobile browser.

## Screenshot Directories
- Phase 0 before: `C:\Users\MYPC\.gemini\antigravity\brain\31c9896b-c11c-4b77-b9b3-6a8d721e5654\screenshots\mobile-before\` (32 PNGs)
- After (all 4 sizes): `C:\Users\MYPC\.gemini\antigravity\brain\31c9896b-c11c-4b77-b9b3-6a8d721e5654\screenshots\mobile-after\` (32 PNGs + `menu-overlay_390x844.png`, `call-sheet_390x844.png`)
- Final 360 px polish: `C:\Users\MYPC\.gemini\antigravity\brain\31c9896b-c11c-4b77-b9b3-6a8d721e5654\screenshots\mobile-final\` (3 PNGs)

## Needs Owner Decision
1. Real portrait mobile photography (`480/720/960` AVIF/WebP) to replace `MobileHero` and `MobileProductCard` placeholders (`// REPLACE WITH REAL PHOTO`).
2. Confirm whether to add `min-width: 48px` to breadcrumb links on mobile product detail pages.
3. Merge order: review `fix/prompt1-corrections` and `improve/mobile-ui`, then merge into your chosen v0 branch before running v0 Prompts 2–3 and **Mission 3 (Motion A)**.
4. Note git remotes currently point to **two** repos (`main` → `https://github.com/Allison-thonio/wolatari`, `origin` → `https://github.com/Allison-thonio/wolatari-farms.git`) — confirm which remote/branch should be pushed.
