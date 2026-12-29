# Phase 0 — Mobile UI Critique (Before Upgrade)

> **Observed Viewports:** `360×800`, `390×844`, `430×932` (mobile emulation) plus `1440×900` desktop baseline.  
> **Routes Audited:** `/`, `/shop`, `/shop/poultry`, `/shop/poultry/broiler-chicken`, `/outlets`, `/outlets/farm`, `/about`, `/order`.  
> **Source Screenshots:** `C:\Users\MYPC\.gemini\antigravity\brain\31c9896b-c11c-4b77-b9b3-6a8d721e5654\screenshots\mobile-before\` (32 PNGs + `report.json`).

## Ranked Problems Observed

1. **Critical — Tiny text across every route (`24–70` nodes `< 16 px` per page):**
   - Topline `10px`, wordmark sublabel `9px`, nav links `12px`, buttons `12px`, body descriptions `12–14px`, outlet actions `11px`, footer bottom `10px`, form inputs `14px` (triggers iOS Safari zoom on focus).
   - *Fix:* Enforce `>= 16px` body/controls (`17px` body copy, `16px` inputs, `>= 16px` labels/actions) on mobile.

2. **Critical — Tiny tap targets (`15–31` elements `< 44 px` per page):**
   - Nav links, outlet card `Call`/`WhatsApp`/`Details` links, category pills, breadcrumb links, and header button (`40px`) are all undersized for one-thumb use.
   - *Fix:* Every mobile interactive target `>= 48×48px` with `>= 8px` spacing.

3. **High — Primary actions hidden below the fold (no thumb-zone bar):**
   - On `/shop/poultry/broiler-chicken` (`390×844`), the `Order this item`, `Call`, and `WhatsApp` buttons are completely pushed off the bottom of the screen.
   - On `/`, calling or WhatsApping requires scrolling past the hero or navigating away.
   - *Fix:* Add a fixed `64px + env(safe-area-inset-bottom)` sticky bottom action bar with **Order now** (~50% width), **Call**, and **WhatsApp** (with outlet selector bottom sheets when needed) and contextual Call/WhatsApp/Order actions on product pages.

4. **High — Bloated 3-row mobile header (~135–145 px tall):**
   - Dark topline + wordmark/CTA row + wrapped nav row eat ~18% of a `360×800` screen before any content starts.
   - *Fix:* Replace on mobile (`≤ 767px`) with a single slim `56px + env(safe-area-inset-top)` bar (wordmark left, `48px` `Menu` button right) opening a full-screen `--forest-950` overlay with large serif links and all 3 outlets' Call/WhatsApp rows.

5. **High — Awkward `"Farm photo coming soon"` hero block pushed below fold:**
   - At `360×800`, the hero text + buttons + `"Explore the farm"` link fill the screen, leaving the gray placeholder box and floating caption awkwardly cropped right at the fold.
   - *Fix:* Build a dedicated `100svh` mobile hero anchored to the lower third with a deliberate deep-green topographic/grain surface + subtle wordmark (marked `// REPLACE WITH REAL PHOTO`), headline `≤ 3 lines` at `40–44px`, one sentence, and CTA in thumb reach.

6. **Medium — Shop shows only 1 giant card per viewport:**
   - Single-column product cards with `225px` placeholder boxes require excessive scrolling across 7 products; the category pills and outlet selector stack awkwardly above the fold.
   - *Fix:* Sticky mobile toolbar under the bar (snap-scroll category chips + outlet pill triggering a bottom sheet) and a crisp **2-column product grid** with `4:5` portrait tiles, format chips, availability chip, and `"Call for price"`.

7. **Medium — Outlet cards lack thumb-friendly action buttons and Directions:**
   - `Call`, `WhatsApp ↗`, and `Details` sit as tiny `11px` inline text links; `Directions` isn't available without opening the detail page.
   - *Fix:* Give each mobile outlet card bold `48px` **Call**, **WhatsApp**, and **Directions** buttons in a clean 3-column/stacked action row plus hours (or `"Hours coming soon"`).

8. **Medium — Forms missing mobile keyboard hints & sticky submit:**
   - `OrderInquiryForm` inputs lack `inputmode`, `autocapitalize`, `enterkeyhint`, and use `14px` font (zooms iOS Safari).
   - *Fix:* Add proper mobile keyboard attributes, `16px` input font, inline validation messages, and a sticky submit button above the keyboard on mobile.

9. **Good / No Regression Observed:**
   - Horizontal overflow was `false` at `360`, `390`, and `430 px` across all 8 routes.
   - Console errors and failed requests were both `0`.
   - Note: `desktop` (`≥ 768px`) looks sharp already and **must remain visually identical** after the mobile upgrade.
