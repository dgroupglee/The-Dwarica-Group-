# V3.4 Codex Sync Mini Delegation

This is an additive handoff for Codex, ChatGPT, Copilot, William, and Dion. It does not replace or rewrite `docs/V3_4_Pillars_Sky_PE_Sync_Delegation.md`. The full V3.4 delegation remains the source of truth.

## Purpose

Keep the local Mac Mini checkout, GitHub, and future Codex work sessions aligned while the V3.4 site is strengthened.

## Non-destructive copy rule

- Keep the full V3.4 delegation word for word.
- Keep approved GP, LP, and advising copy word for word.
- Add detail, tests, comments, structure, and implementation strength when useful.
- Do not remove, ban, shorten, rephrase, or “correct” approved copy unless William explicitly requests that exact change.
- Do not remove marketplace data or product descriptions merely because a product name contains “gold.” Those are inventory facts, not legacy branding.

## Navy visual cleanup

- The public site’s visual system is navy, steel, silver, and white.
- Remove or replace only confirmed legacy black-and-gold branding, logos, palettes, or unused visual components.
- Preserve functional black overlays used for modal legibility and preserve navy/obsidian shadows used for depth.
- Verify the result in the running site at desktop and mobile sizes before committing.
- Do not change authentication, portal data, `/admin`, Supabase, marketplace routes, or approved public copy as part of a visual cleanup.

## Local-to-GitHub routine

1. Work from `/Users/glee/Documents/Codex/2026-06-30/im` on `v3-will`.
2. Inspect `git status` before every commit and preserve unrelated user changes.
3. Never stage `.env`, secrets, `docs/reference/`, or unrelated untracked files.
4. Run the targeted checks, then `npm run build`, `npm run copy-guard`, and `npm run secret-scan` at a tier boundary. The secret scan excludes documentation examples, but scans all staged code and shipped assets.
5. Commit only the requested work with a clear message.
6. Push only `v3-will` to `origin`; never push `main` and never merge.
7. Record the commit, branch, files, checks, and next step in `docs/TEAM_LOG.md` and `docs/HANDOFF.md`.

## Working from the office

GitHub synchronization is the durable bridge between computers. A live Mac Mini checkout is available from another location only when the Mac Mini is powered on, connected, and configured for an approved remote path such as VS Code Remote SSH, Tailscale plus SSH, or another authorized remote-access tool. Codex should not assume that an offline Mac Mini is reachable.

When remote access is unavailable, continue from a fresh clone or checkout of `origin/v3-will`, then push commits back to `v3-will`. Before starting, compare `git status`, `git log`, and the current handoff note so local-only work is not overwritten.

## Handoff contract

Every handoff should state:

- current branch and commit;
- whether local is ahead of or behind GitHub;
- files changed and files deliberately left alone;
- checks run with PASS or FAIL evidence;
- the exact next task;
- anything requiring William, Dion, licensed footage, bios, or counsel.
