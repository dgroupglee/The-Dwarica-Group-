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

- Log a line here before changing `App.jsx`, `Navigation.jsx`, `index.css`, or `package.json`.
- Never work in the same file concurrently. Push only `v3` or `v3-will`; Dion pushes `v3-dion` from his own workflow.
- Tier 1 handoff docs are committed locally on `v3-will` but not pushed. The exact V3.4 delegation contains the literal secret-scan regex and causes the required staged-diff scan to match; `docs/BUILD_LOG.md` records the blocked push. Unrelated existing worktree changes are excluded.
