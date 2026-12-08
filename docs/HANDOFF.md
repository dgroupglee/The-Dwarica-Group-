# V3.4 Handoff

Updated: 2026-12-04

## Branch and sync

- Work branch: `v3-will`, based on `v3` at `087c82380137496cdce83f45107b9319e81500f2`.
- Latest pushed commit: `2ab626a` (`feat: begin V3.4 navy website implementation`).
- V3.4 application work is pushed to `origin/v3-will`; this tier adds poster-first backgrounds, pillar interludes, and placeholder cleanup.
- The V3.4 delegation copy differs from the original attachment only by removal of one trailing space at line 102. Its embedded sample secret-scan regex triggers the strict staged-diff scan, so the push gate is blocked pending William's decision. No exception is assumed.
- Unrelated existing worktree changes in `.DS_Store`, `master-prompt.md`, `supabase/.temp/cli-latest`, `.continue/`, and `Luxury Platform Development Brief - Google Gemini.html` are not part of this work and must not be staged or modified.

## Completed and checked

- Stopped tracking `node_modules/`, `dist/`, `qa-output/`, `outputs/`, and `work/` without deleting local files.
- Confirmed `.env` is not tracked. The public repository's pack is 76.55 MiB; history was not rewritten.
- `.gitignore` covers generated folders, environment files while allowing `.env.example`, logs, `.DS_Store`, and ignored public reference files.
- `AGENTS.md` and `.github/copilot-instructions.md` are identical. Dion's workflow and ownership boundaries are in `docs/TEAM_LOG.md`.
- `http://127.0.0.1:5173/` and `http://127.0.0.1:8123/` both returned HTTP 200. Leave the existing 5173 server running.
- The previously recorded baseline `npm run build` and `npm run copy-guard` passed. A fresh `npm run verify` was started before this handoff refresh; its result must be checked or rerun before the next tier boundary.

## Decisions and blockers

- `docs/BUILD_LOG.md` records V3.4 contradictions: keep the guard required by sections 7.1 and 11; omit a standalone Leaders slide and “In development” labels; use the second numbered principles list; derive the page counter from the actual sections.
- No V3.3 delegation was found in `docs/` or William's Downloads. V3.3-specific requirements are not verified.
- No PE transcripts, Jesko screenshots, motion GIFs, licensed clips, or rendered pillar art are present in the checkout. `docs/reference/` stays ignored because the GitHub repository is public.
- Protected auth, portal, `/admin`, and Supabase code remains out of scope.

## Resume commands

```bash
git fetch origin
git checkout v3-will
npm install
npm run build
npm run copy-guard
npm run dev -- --host 127.0.0.1 --port 5173
```

Required dev URL: `http://127.0.0.1:5173/`. Verify it returns HTTP 200 before reporting.

## Next work

1. Commit and push the poster-first backgrounds and pillar interludes.
2. Run `npm run verify` at the Tier 1 boundary and refresh the V3.2 axe/Lighthouse evidence without editing protected code.
3. Run the V3.4 motion, accessibility, performance, and visual proof suite.
4. Update public copy and hide the home-page marketplace behind the required flag.
5. Add licensed/original footage and credits when supplied by William/Dion.
6. Create `docs/V3_4_REPORT.md` after the proof suite.

## Waiting on William and Dion

- V3.3 delegation, PE transcripts, Jesko screenshots, licensed/original clips and credits, optional rendered pillar assets.
- Bios and factual details, copy/motto approval, verification of historical references, counsel review, and the iPhone Safari check.
- Direction on the strict push-gate collision described above; do not deploy production.
# V3.5 boundary handoff

Previous pre-V3.4 main commit: `cfead97dd059ca8a3a68271aaf3936425ad867a9`.

Rollback command: `git push origin rollback/pre-v34-main`.

If rollback is approved: Vercel dashboard, Deployments, previous production deployment, Promote to Production.

V3.5 preview: not verified; no branch preview URL was available in this sandbox.

# V3.6 current handoff

Latest branch: `v3-will`.

Scene plates and the first SceneStage/HorizontalTrack implementation are in the current milestone. Supplied clips are staged for dev/preview and excluded by the production prebuild hook. No production deployment or main merge occurred.
- 2026-12-07: Latest runtime correction is on `v3-will`: `SceneStage` now advances a three-plate window through the complete sequence with one document ScrollTrigger; public copy bands use rotating supplied clips in preview/dev and production exclusion remains enforced. Build and guards pass locally. CI/Vercel URLs still require external service access.
- 2026-12-08 verification: GitHub Actions run 14 for `c1729c0` reached the QA server and failed inside `qa:ci`; build and guards completed first. Vercel Preview deployment succeeded at `https://dwaricagroup-j5xoseu1o-dgroup-s-projects.vercel.app` but is protected by Vercel login, so rendered preview inspection and Preview env-variable confirmation require authenticated access.
