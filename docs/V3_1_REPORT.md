# V3.1 Revision Report

## Summary

- [PASS] The whole page is tighter and uses the V3.1 type and spacing scale.
- [PASS] The opening is shorter, has no scale above 1.25, and uses a 200vh desktop / 170vh mobile wrapper.
- [PASS] The origin story now focuses on growth and legacy.
- [PASS] How we operate was replaced by a six-chapter growth flow.
- [PASS] The diligence and secondary copy was rewritten into direct, plain language.
- [PASS] The marketplace drawer, escrow preview, and long-title guards were added.

## Checklist

- [PASS] V3.1 build: `npm run build`.
- [PASS] Copy guard: zero banned matches.
- [PASS] UI guard: no marketplace ellipsis or line-clamp rules.
- [PASS] Descriptor assertion: 320–430px in 10px steps.
- [PASS] Rendered horizontal overflow: 360, 390, 430, and 1440px.
- [PASS] Blank-scroll DOM detector: 390px and 1440px.
- [PASS] Escrow shown in marketplace top, product detail, and cart.
- [FAIL] Lighthouse thresholds: not yet measured in this pass.
- [FAIL] Full Playwright trace with 4x CPU: not yet measured in this pass.
- [FAIL] Axe serious/critical scan: not yet measured in this pass.
- [FAIL] Real iPhone Safari check: requires William and a preview URL.
- [FAIL] Google Search Console reindex: William action.
- [FAIL] Real escrow account: waiting on William.
- [FAIL] Jesko screenshots: not supplied in the repository.
- [FAIL] Vercel deploy: deliberately not performed.

## Dev server

PASS: `http://127.0.0.1:5173/` answered `HTTP/1.1 200 OK` and remains in a detached process.
