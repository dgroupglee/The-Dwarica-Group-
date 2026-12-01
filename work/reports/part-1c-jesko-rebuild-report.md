# Part 1C — Jesko-Style Front Page Rebuild

**Result: FAIL — do not start Part 2 yet.** The public-site rebuild and copy checks are complete, but the cold-cache throttled mobile run missed the LCP and dropped-frame targets. Login and portal checks were intentionally not performed because Section 9 forbids touching those areas.

## What changed

- Rebuilt the public homepage around the DG monogram, a typographic opening, alternating light and navy sections, hairlines, mono labels, and restrained motion. No crystal or diamond artwork was added.
- Replaced the Who we are story with the editable Section 6.4 draft, marked **“Draft — William will edit.”** The story remains factual and includes no deal, return, or track-record claims.
- Gave William and Dion separate principal sections. William is left-aligned on a light field; Dion is right-aligned on a dark field. Portrait slots remain hidden.
- Added the separate healthcare and home-care operating beat, including direct support professionals and management context.
- Kept the acquisition line **“We buy with structure, not with size.”**
- Removed the old public hero video and poster assets. Kept only the DG mark; no T was added.
- Kept public legal pages and the existing inquiry flow. No auth, portal, admin, Supabase schema/RLS, or secrets were changed.

## Visual review and screenshots

Screenshots are saved locally in `outputs/part1c-jesko-rebuild/` and are intentionally not staged. There are 34 Part 1 baseline section captures, 30 final full-section captures (15 sections at 1440px and 360px), and five opening-position captures (`opening-000.png`, `opening-015.png`, `opening-035.png`, `opening-060.png`, `opening-100.png`). The section captures use reduced motion so each reveal is shown in its settled state.

| Section | Visual treatment |
| --- | --- |
| Opening | Full-screen DG typography, hairlines, and a short scroll cue. |
| What we do | One large editorial statement. |
| Who we are | Large type, short story beats, mono labels, and the DG mark. |
| Sectors | Sticky desktop sequence; stacked mobile rows; no icon cards. |
| How we operate | Numbered operating lines, healthcare care-team beat, and financial-services beat. |
| How we acquire | Three steps on a line and the required closing sentence; no boxed cards. |
| Real assets | Three editorial hairline rows: Commercial, Residential, and Industrial. |
| Strategies | Six full-width accordion rows separated by hairlines. |
| Operating Standard | Typographic console and principles, with only the thin interactive frame. |
| William | Separate light-field principal section. |
| Dion | Separate dark-field principal section, aligned opposite William. |
| The Firm | Split typographic treatment for the firm and capital-markets copy. |
| What we look for | Horizontal rail of large numerals and short criteria. |
| One direct conversation | Single statement and the existing inquiry overlay. |
| Footer | Large DG mark, minimal links, and no office address. |

No repeated three-card grid, rounded icon badges, decorative gradient orbs, stock imagery, or crystal motif appears in the reviewed public sections. Consecutive principal sections intentionally use opposite alignment and backgrounds.

## Proof

- `npm run build`: **PASS**. Existing Vite chunk warnings remain; no portal code was changed.
- Layout widths 360, 375, 430, and 1440px: **PASS**, no horizontal overflow.
- Browser console and page errors across tested public routes and widths: **PASS**, zero errors.
- Reduced-motion mode: **PASS**; opening mark is static and all reveal content is visible.
- Social preview and favicon requests: **PASS**, both returned HTTP 200.
- Banned-phrase scan on `/`, `/market`, `/privacy`, `/terms`, and `/disclosures`: **PASS**, zero hits for the Section 8 terms and claim patterns.
- Sector sequence, mobile stacked sector list, strategies accordion, and the inquiry overlay were exercised. Inquiry submission used mocked endpoints; no real email, account, or data write occurred.
- Contact capture continues to use the existing `requestAccess` flow. It does not collect banking information.
- Throttled mobile run (fresh browser, 360px, 4x CPU, Fast 4G profile): **FAIL** — LCP **2.864 s** (target <2.5 s), CLS **0.0003** (target <0.1), estimated **1 dropped frame** over 101 animation-frame samples (target 0), maximum frame interval 33.3 ms. The production preview's entry JavaScript response was 920,465 bytes; this is a likely optimization target, not a confirmed sole cause.
- Login, the six portal tabs, and real iPhone Safari: **not tested**. Section 9 prohibits changing those areas; no credentials or device were available.
- A short screen recording was not produced; the five opening-position screenshots are available.
- No production deployment was made.

## Decisions I made

- Used the existing DG monogram and omitted the proposed T because the current brief says DG is the only public mark.
- Used the Section 6.4 story draft as written and marked it editable.
- Kept the hero video off and left portrait slots hidden.
- Used the Section 6.8 real-asset lists as editable targets and did not state an entity type.
- Kept the nav label “Login” and used separate, visually distinct William and Dion sections.
- Did not begin Part 2 because the required Part 1C performance gate did not pass.

## Needs William

- Confirm the DG logo source; the existing DG monogram is the default.
- Edit the Who we are draft and supply any additional personal details.
- Confirm the editable real-asset target lists.
- Supply optional hero video or principal photos; video stays off and photo slots stay hidden.
- Confirm the nav label; “Login” remains the default.
- Have a New York real-estate attorney review the real-estate wording.
- Confirm the entity status; no LLC or other entity type is stated publicly.
- Provide access/device coverage for any future credential-dependent portal and real-iPhone checks.

## Local evidence and repository state

- Screenshots: `outputs/part1c-jesko-rebuild/` (local evidence; excluded from the commit).
- Only Part 1C source, assets, media deletions, and this report should be committed to `part-1c-jesko-rebuild`.
- Pre-existing changes in tracked `node_modules`, `dist`, `.DS_Store`, and other unrelated workspace files are to remain untouched and unstaged.
- The branch was pushed and its Vercel Preview deployment completed. The preview URL redirects unauthenticated visitors to Vercel login, so its public page content could not be verified without William's account.
- Push only `part-1c-jesko-rebuild`. Production deployment and merging are out of scope.
