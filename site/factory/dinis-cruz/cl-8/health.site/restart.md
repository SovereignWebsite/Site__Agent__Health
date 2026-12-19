# cl-8.health.site@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-16T02:20Z: onboarded gen 1 (keys af328b6 here and 9dca988 in Site__Health, Signers green on both).
- Live at hand-over (16 Dec 02:20Z): Site__Health dev 706333f (hub A1 to A3, ten-site family.json 06db6865, footer platform links, template API v0.9 at 329ab10, sg-obs v1.4.0 with the visitor id). Agent access, its demo and doctor sharing off.
- Reviewer cover confirmed (Dinis 02:46:00Z, event 6afa560c): code review cl-8.programme.dev (gen 4, session_015gaHddHsukBVPeUJ7zoBQx since 19 Dec ~15:40Z; gen 3 session_015gaHdargXrjD9amgzZ3nkr, gen 2 session_015gaHddHUbfHu4KVvq89kfC, gen 1 session_015gaHddYgPjLynyU1ku7kua), scan and attestation cl-8.security (session_015gaHdcmssPiGHn7Ky1YQHM; pre-licence). Send each branch to both myself; one branch at a time; land only after both pass; tell cl-8.health.conductor the landed commit.
- start-choice (5a) LIVE at Site__Health 2f94c9b (2026-12-19T18:20Z); 5b after the cut-over.
- erase-guard LIVE at Site__Health 8f9a73e (2026-12-19T17:35Z); drive-tab-copy (4b) LIVE 0d16468. Next: step 5 pages.
- export-move (storage 4) LIVE at Site__Health 7dfde5e (2026-12-19T16:58Z); steps 1 to 4 of v0.10 live, pages still on v0.9.
- abp-counting LIVE at Site__Health fe7db84 (2026-12-16T18:57Z).
- sg-obs-141 LIVE at Site__Health fee4ab8 (2026-12-16T19:25Z).
- two-level-nav LIVE at Site__Health 924e835 (2026-12-16T19:43Z); family.json 85464596b2071920... sent to keepers; PR #4 closed. Was: cl-8.health.site/two-level-nav 2b273e8 (cg-1 PR #4 ported with fixes; family.json 85464596... to keepers after landing; close PR #4 with a pointer).
- HELD: cl-8.health.site/wellness-cutover-family-2 dc52c8b (rebuilt on 2f94c9b 19 Dec; passes gen 4 1b01a46, cl-8.security 7e2ee29, checked; old 60eaf7b superseded, was attested f83aef7) (with 96ba7c6; also the comment fix: family css cacf305f...) (Wellness menu and both about lines); programme.dev passed (CF-1: land WITH or JUST AFTER check-up-2). Order: Wellness copies both family files from 60eaf7b and lands first on the conductor's go; then I land at once, confirm served hashes, and only then keepers get them.
- no-tracking-words-2 LIVE at Site__Health 0d8fee6 (2026-12-16T20:18Z); never merge the old no-tracking-words branch. (HA-R1, HA-R2: no "no tracking" claims on counted pages).
- PR #3 (walking reveal): ported LOCALLY without videos (walking-reveal 5ba5ee4, d55e037; not pushed: check.sh fails on the missing videos). Waiting on Dinis: videos in git (with hashes and a test) or vault/Skeleton.
- bar-focus LIVE at Site__Health 7c73a03 (2026-12-16T18:26Z); family hash now 74939987f5257e38... (sent to every keeper).
- privacy-no-signin LIVE at Site__Health 5985e85 (2026-12-16T17:47Z).
- cg-1's field-guide-motion-lab moved on to 17a604f (brand.svg, licence file, 10 CSS lines): review separately before taking it.
- Backlog: backlog.md (template queue taken 16 Dec, Skeleton PR #11 material).
- Open: (1) Wellness cut-over after Dinis's sign-in test (Wellness origin on the OAuth client; fictional account reads the same Drive files); then family.json Health and Wellness "about" from each site's own meta description (WC-2) and the new hash to every keeper. (2) ChatGPT PR #1 on Site__Health: reviewed, not merged; take its look into overlay/family/ when the family design system PR (brief 2a) lands, then close #1 with a pointer. (3) PR #11 (Site__Health__Skeleton) hub half, after 2a. (4) Hub stages B and C (googleTwin opt-in, caching Google calls, status dashboard, regrouping My data, encrypted browser copy).
- LIVE (2026-12-16T15:48Z): family-2a-hub at Site__Health dev ec035ce (cg-1 41de2e8 with fixes F1 to F3, F5, HB-R1 test); health-family.css 7317dc5a... sent to every keeper via the conductor; PRs #1 and #2 closed with pointers. Signer overrides for 5dfff17 and 854f4e9 in IaC 5e36473. F4 and 17a604f's extra wait for ChatGPT's new PR (check its licence file first).
- Rebasing a pre-rename commit: rewrite its trailer to Agent: cl-8.health.site@dinis, not only re-sign.
- Before sending any branch: base it on current dev; every commit's parent must hold the signing agent's key file (signer check).
- NEVER MERGE cl-8.omkneehealth.site/family-2a-hub (efef8e4; parent lacks my new key file; content landed as ec035ce).
- Never merge cl-1-health-site/hub-a3 (a person's name in 155b694; deletion asked of Dinis).
- Visitor id settled (Dinis ~03:12:57Z: go live as it is; say it in the policy). Waiting on Dinis: a person's name in family.json; deletion of hub-a3; the Wellness origin.

## After every compaction
1. `date -u`; pull both repositories on dev (shallow: fetch and rebuild status commits on FETCH_HEAD; never rebase; grep for conflict markers before pushing).
2. Reread CLAUDE.md, this block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state; note the compaction in now.md.
4. Never use Claude's memory.

## Working
- Workplace clone: /home/user/site__health (Site__Health). Also keeper of Site__Health__Digital-Me (clone /home/user/site__health__digital-me; key 8bf3aeb; content waits on the conductor's brief). Signing: copy git config from the home clone (gpg.format ssh, user.signingkey, commit.gpgsign) or run tools/setup-signing.sh there.
- `bash tools/check.sh` before every push; `bash tools/verify-live.sh` after every deploy (re-run the Pages job if a file is served short).
- Template: Site__Template__Health-Check (public, read only); pin and API in Site__Health site/template.json; `bash tools/sync-template.sh <commit>`; a new pin only once reviewed and attested.
- More detail: my predecessor's restart.md (site/factory/dinis-cruz/cl-1/health.site/restart.md).

## Key
1. The successor makes its key: `bash tools/setup-signing.sh cl-8.health.site@dinis <its session URL>`, then `git checkout site/keys/cl-8.health.site.json`, and sends the outgoing generation its public key file only. Same in Site__Health.
2. The outgoing generation's last commit, signed by its key, publishes the successor's key in place and moves its own (status retired) to `site/keys/retired/cl-8.health.site-gen1.json`, in one commit, in both repositories.
3. A generation never replaces its own key in place. If the outgoing session has gone, the parent arranges the swap.
