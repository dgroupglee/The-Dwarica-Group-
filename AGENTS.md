# DGroup agent instructions

## Precedence

Read the current documents in this order:

1. `docs/V3_4_Pillars_Sky_PE_Sync_Delegation.md` — active specification.
2. V3.3 — no V3.3 delegation is currently present in `docs/`; request it before relying on additional V3.3-only requirements.
3. V3.2 — `docs/V3_2_Legacy_Direction_Delegation.md` and `docs/SCROLL_MOTION_FIX.md`. `docs/V3_2_REPORT.md` is evidence, not a specification.
4. V3.1 — `docs/V3_1_REPORT.md` is evidence; the original master delegation is not present in this repository.
5. V3 — no original V3 delegation is currently present in `docs/`.

Supporting documents such as `docs/BUILD_LOG.md`, `docs/credits.md`, investor materials, and reports do not override the active delegation.

## Boundaries

- Do not change authentication, `AuthContext`, `ProtectedRoute`, session persistence, the six portal tabs or their data code, `/admin`, or Supabase schema/RLS.
- Never print or commit secrets or `.env` files. Never prefix a Supabase service-role key with `VITE_`.
- Do not deploy to production, push to `main`, or merge. Push only `v3` or `v3-will`.
- `v3` is the shared baseline. William works on `v3-will`; Dion works on `v3-dion`. Do not edit the same files concurrently.
- Before changing `App.jsx`, `Navigation.jsx`, `index.css`, or `package.json`, add a line to `docs/TEAM_LOG.md`.
- Do not copy files from `docs/reference/` into `public/`, `src/`, or build output.
- Log decisions and blockers in `docs/BUILD_LOG.md`. Do not invent bios, facts, footage licenses, or performance claims.

## Commands and proof

- Start development with `npm run dev`; for the requested port use `npm run dev -- --host 127.0.0.1 --port 5173`.
- Run `npm run build`, `npm run verify`, `npm run copy-guard`, `npm run ui-guard`, `npm run readability`, `npm run qa:v31`, and `npm run qa:blank` as applicable.
- Add and run `npm run quote-guard` when its script is implemented and both local reference transcripts are supplied.
- Run the targeted tests for each change. Follow the tier cadence and push routine in V3.4 section 1.
- Report PASS or FAIL with evidence. A passing build alone is never proof.
