# V3 Build Log

## 2026-12-01

- Decision: Create the `v3` branch from the current repository commit because no `backup/pre-v3` ref was available locally or on the visible remote refs.
- Reason: Preserve the existing implementation and branch history without overwriting or reverting the user's current work.
- Decision: Use the supplied DG PNG in `public/brand/dg-primary.png` as a temporary primary mark.
- Reason: The supplied asset is a raster PNG, not an SVG. The master requires no invented logo and specifies a supplied SVG preferred. A T is not added because the supplied wording did not confirm a final mark change.
- Decision: Set the opening backdrop to static navy with grain.
- Reason: This is the document's default until William supplies or approves a video.

## Phase gates

- [PASS] Baseline: `npm run build` completed successfully before V3 edits.
- [PASS] V3 build: `npm run build` completed successfully after the implementation pass.
- [PASS] Copy guard: `npm run copy-guard` returned zero banned matches.
- [PASS] Rendered public QA: public routes passed text, accordion, and horizontal-overflow checks at 360, 375, 390, 430, 768, 1024, and 1440px.

## 2026-12-01

- Decision: Replace the raster DG lockup with an inline SVG DG monogram.
- Reason: Preserve crisp rendering across header, opening, and footer without a white image box or blurred scaling.
- Decision: Keep the mobile low-power fallback only at 768px and above.
- Reason: Preserve the 4D opening movement on 360–430px devices while retaining a low-power desktop fallback.
- Decision: Use the supplied institutional copy without turning strategic goals into historical performance claims.
- Reason: The 5x–10x mandate is presented as a future operating playbook, not a result already achieved.

## V3.1 Revision - 2026-12-01

- [PASS] Repository: branch `v3`; baseline build passed.
- [PASS] Rendered opening: descriptor was 225px wide at 390px and remained within 16px side margins.
- [PASS] Scroll: wrapper revised from 420vh desktop and 260vh mobile to 200vh desktop and 170vh mobile.
- [PASS] Opening scale: mark reduced from 2.4x to 1.25x; pass-through words reduced from 1.8x to 1.10x.
- [PASS] Page density: updated to 1120px content width, 3.5rem–6rem section padding, 15px mobile and 16px desktop body copy.
- [PASS] Page order: About, Our story, Strategies, How we grow, Compounding, Diligence, Principles, Marketplace, Escrow, Investors, Team, Contact.
- [PASS] Story: removed the earlier time/money slogan and corny origin language.
- [PASS] How we grow: old operate ladder and commission language replaced with six scroll chapters.
- [PASS] Diligence: rewritten in plain English.
- [PASS] Marketplace: drawer target width is 420px at 100vw maximum; titles wrap and prices stay on one line.
- [PASS] Escrow: preview flag `ESCROW_COPY_LIVE` is on; production account confirmation remains with William.
- [PASS] Live preview: `http://127.0.0.1:5173/` answered `HTTP/1.1 200 OK`.

Before/after measurements:
- Opening wrapper: desktop 420vh → 200vh.
- Opening wrapper: mobile 260vh → 170vh.
- Opening mark max scale: 2.4 → 1.25.
- Opening word max scale: 1.8 → 1.10.
- Descriptor at 390px: 225px wide, 75px to 300px, at least 16px clear.
- Drawer: 560px old target → 420px new maximum.

Reference:
- No Jesko Jets screenshots were supplied in `docs/reference/jesko/`; section 5 pacing defaults were used.
