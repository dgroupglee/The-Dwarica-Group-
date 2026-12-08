# Team Log

## Dion: get the latest build

```bash
git fetch origin
git checkout v3-will
npm install
npm run dev
```

## Dion: start your work

```bash
git fetch origin
git checkout -b v3-dion origin/v3
git push -u origin v3-dion
```

To bring William's latest work into your branch:

```bash
git fetch origin
git merge origin/v3-will
```

Resolve conflicts on `v3-dion`. Do not merge into `v3`; William decides whether to merge through GitHub. Dion owns `/market`, its components, the cart drawer, and their mobile fixes. William owns the home page, scroll engine, pillars, backgrounds, and public copy. Coordinate before touching shared files.

## Push log

| Date | Branch | Commit | Change | Files / next |
|---|---|---|---|---|
| 2026-12-03 | `v3-will` | `e34cb05bac554c68d6723b848ef5b67d54941135` | Stopped tracking generated dependencies, build output, QA output, and work files without deleting local copies. | `.gitignore`, generated paths, `docs/BUILD_LOG.md`; next: finish shared instructions and handoff, then Tier 1 verification. |

## Coordination

- 2026-12-04: Planned additive legacy color guard and V3.4 cloud/pillar rail work; no auth, portal, Supabase, or environment files changed.

- Log a line here before changing `App.jsx`, `Navigation.jsx`, `index.css`, or `package.json`.
- 2026-12-04: Planned shared home-navigation change for V3.4 marketplace flag; `/market` routes and marketplace components remain untouched.
- 2026-12-04: Planned shared package change to add GSAP for the V3.4 scroll engine; authentication, portal, marketplace, and Supabase code remain untouched.
- 2026-12-04: Completed V3.4 home-page tier with poster-first backgrounds, GSAP pillar interludes, exact PE/LP/exit/GP copy, and public placeholder cleanup; protected systems remain untouched.
- Never work in the same file concurrently. Push only `v3` or `v3-will`; Dion pushes `v3-dion` from his own workflow.
- Tier 1 handoff docs are committed locally on `v3-will` but not pushed. The exact V3.4 delegation contains the literal secret-scan regex and causes the required staged-diff scan to match; `docs/BUILD_LOG.md` records the blocked push. Unrelated existing worktree changes are excluded.
| 2026-12-04 | `v3-will` | Additive Codex/Mac Mini sync handoff recorded; no shared source files changed. | `docs/V3_4_CODEX_SYNC_MINI_DELEGATION.md`, `docs/BUILD_LOG.md`, `docs/TEAM_LOG.md` | Next: push the pending local V3.4 handoff commits, then begin Tier 2 implementation. |
# 2026-12-05 — V3.5 finish pass

Changed `package.json` to add consolidated guard and CI QA entry points; removed prohibited public operating-manager/performance-pay copy and gated investor sections. No protected auth, portal, admin, or Supabase code changed.

# 2026-12-05 — visual cut rule

Removed the self-generated procession figures and procession background slot from `v3-will`; retained the navy atmosphere and Doric pillar motion. Audited remote branches; `origin/v3-dion` is absent.
# 2026-12-05 — V3.6 public claims guard

Added `scripts/public-claims-guard.mjs` and wired `guard:claims` into `verify`. This is an additive public-copy check; marketplace, portal, admin, authentication, and Supabase code remain untouched.
# 2026-12-05 — V3.6 checklist and pitch-deck support

Before changing `package.json`, recorded the V3.6 checklist/progress command, handoff files, glossary expansion, font tokens, video slot map, and local ffmpeg preparation script. Protected areas remain untouched.
# 2026-12-06 — V3.7 motif delegation

Added the whole-site motif/video delegation covering supplied GIF-derived videos, Doric pillar depth, PE acquisition/growth narrative, and counsel-reviewed M&A/advisory language. No protected systems changed.
# 2026-12-07 — V3.6 M2/M3 implementation pass

Added `SceneStage`, `HorizontalTrack`, supplied-clip staging, and production exclusion hooks. Removed the homepage render path's DOM pillar rail/interlude components. Protected auth, portal, admin, and Supabase logic untouched.
- 2026-12-07: V3.6 second pass corrected the whole-page plate window and added section-band clip rotation. No protected auth, portal, admin, or Supabase files were changed.
- 2026-12-08: CI/Preview audit completed for `c1729c0`; no main merge, production deployment, auth/portal/admin, or Supabase changes.
