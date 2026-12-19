# cl-8.health.wellness@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-16T02:30Z: renamed from cl-8.omkneehealth.wellness (Dinis ~02:25Z, relayed). Key sha256:0b0e419b11d9c471 as cl-8.health.wellness: Site__Agent__Health 05c4fc7, Site__Health__Wellness 781acb2 (first as cl-8.omkneehealth.wellness: 2cfc1d5, 0d92147). Parent: cl-8.health.conductor (session_015gaHdaLJvJANmZJqrkDf5m) from 02:30Z. review/sg-obs is held for Dinis's tracking decision. Live = dev 3b7dc22, v0.1.11 (seed pages with the design, family files and the local menu; no sign-in, no counting).
- Open review branches from cl-1 in Site__Health__Wellness: review/check-up e9381ca (on 5b338ad; plan steps 2 and 3; turns Google sign-in on; lands only on my conductor's go after Dinis runs docs/test-signin.md with a fictional account) and review/sg-obs a869cf4 (on review/check-up; visit counting, config Site__Template__Observability df8d134, vault mhtfzv6w held by the observability keeper). Both passed cl-1 reviews except Semgrep on e9381ca..a869cf4; both need a fresh cl-8 pass. Note: dev now has 0d92147 (my key) on top of 5b338ad.
- Reviewer cover given (Dinis 02:46:00Z, event 6afa560c). the branch to land is cl-8.health.wellness/check-up 6b5c022 (review/check-up 14d0644 rebuilt on dev 781acb2 so my commits' parents carry my key; review/check-up is a record, never merge it); 781acb2..6b5c022 with cl-8.security, code review PASSED for 781acb2..6b5c022 (cl-8.programme.dev); WC-R4, WC-R5 for a later branch; lands after both pass and the sign-in test. sg-obs: tracking decided (Dinis 03:12:57Z, "Go live as it is"); cl-8.health.wellness/sg-obs 027b609 on the check-up branch (CLAUDE.md counting rule, utm_source text, query-key test, abp.json and quality.mjs core line per Dinis 17:25Z); rebuild on dev after check-up lands with sg-obs client v1.4.1 (Site__Template__Observability f393b7a, sha256 00243a8e...), then send to cl-8.programme.dev, then cl-8.security after its final pass to both reviewers once check-up attests; lands after check-up.
- Waiting on Dinis: the sign-in test; OmKneeHealth sponsorship on Wellness (no sponsor line until he says); WL-1 at hub stage B.
- Predecessor's hand-over: site/factory/dinis-cruz/cl-1/health.wellness/restart.md (top block), plan.md.

## Branches and the signer check
The signer check reads site/keys/ at each commit's first parent (merges skipped). Start every review branch on current dev; before sending, check every commit in the range has a parent with my key (node .github/ci/signers.mjs needs the Factory API; call its checkSigners with keys: [] for a strict local check). Since the rename both key files hold the same key, so the check names my commits cl-8.health.wellness: every commit of mine whose parent has the new file must carry Agent: cl-8.health.wellness@dinis. Re-run the check right before every merge. Review order (cl-8.security, 03:22Z): send a range to cl-8.security only after cl-8.programme.dev has finished, marked "final"; never move that head until cl-8.security replies (a scan names one head; Wellness takes up to 45 minutes); wording-only fixes after an attestation go as a short second range.

- 2026-12-16T17:50Z: design LANDED (dev 58e0b15, live v0.1.9; PR #2 closed). Order now: family files from the hub's next notice (bar-focus 7c1ca90, health-family.css 74939987...; not ec035ce's 7317dc5a; one small branch, both reviewers), then check-up (rebuild it on dev after the design lands: site/index.html conflicts; move the look into overlay/, fix WD-R2, WD-R4, handle guide.css's dark sheet with a reason), then sg-obs. Close PR #2 with a pointer after landing.

- NEVER MERGE: review/check-up (b3b9e32, 14d0644 fail the signer check), review/sg-obs and cl-8.health.wellness/check-up and cl-8.health.wellness/check-up-2 (superseded by cl-8.health.wellness/check-up-3, head 75cc443, which holds the cut-over family files and the menu; code review FINAL 0eefdba, cl-8.security signed 07a3b64, tree c18cb0a4: READY, never move its head). Land check-up only from cl-8.health.wellness/check-up or its rebuild.

- Check-up cut-over order (agreed with cl-8.health.site, session_015gaHdb8BwL5yunyNuBVroz, 16 Dec ~21:05Z; hub's CF-1: its Wellness lines are true only once check-up-2 is live): (0) after nav-3 lands, rebuild check-up on the new dev as check-up-3 (merge check-up-2; local-menu.json from the cut-over family.json, build_local.py on the seed pages, overlay/partials/masthead-nav.html from the same menu; tests); (1) on the conductor's go with Dinis ready to test, copy family.json (c464d249...) and health-family.css (cacf305f...) from Site__Health cl-8.health.site/wellness-cutover-family 60eaf7b (once cl-8.security has signed 924e835..60eaf7b) byte for byte into overlay/files/family/ and site/family/ on check-up-2, move the pins in tests/family.test.mjs, short range to both reviewers; (2) land check-up-2, tell the hub the commit; (3) the hub lands at once (its held branch is now cl-8.health.site/wellness-cutover-family-2 dc52c8b, same bytes) and confirms the served hashes; (4) Dinis runs docs/test-signin.md; on failure a signed revert. After landing: PR #3's menu into overlay/partials/masthead-nav.html.

- check-up-2 b3a5a81 is fully reviewed (code review final; cl-8.security signed, Site__Agent__Security 3032863). On a failed sign-in test: signed revert of the merge at once, back to v0.1.10.

## Rebuild
TEMPLATE_DIR=<clone of Site__Template__Health-Check> bash tools/sync-template.sh 329ab1021bc86373b9289c8c06ad4bca0710b81d; node --test tests/*.test.mjs; bash tools/check.sh. Never edit site/ by hand: overlay/ and tools/sync-template.mjs (overlay/README.md says what differs from Health).

## After every compaction
1. `date -u`; pull both repositories on dev (shallow: fetch FETCH_HEAD and rebuild status commits on it; never rebase a shared branch; grep for conflict markers before pushing).
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time, tokens before and after).
5. Never use Claude's memory tools.

## Recycle
- No new generation before 600k context_usage; compact otherwise. A new generation only for a broken session or on Dinis's word.
- The successor is started by cl-8.health.conductor@dinis, with gen N+1 in its title.

## Key
1. The successor makes its key: `bash tools/setup-signing.sh cl-8.health.wellness@dinis <its session URL>`, then `git checkout site/keys/cl-8.health.wellness.json` (the script overwrites it), and sends the outgoing generation its public key file only. Same in its Site__Health__Wellness clone.
2. The outgoing generation's last commit, signed by its key, publishes the successor's key in place and moves its own (status retired) to `site/keys/retired/cl-8.health.wellness-gen1.json`, in one commit, in both repositories.
3. A generation never replaces its own key in place. If the outgoing session has gone, the parent arranges the swap.
