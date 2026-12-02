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
