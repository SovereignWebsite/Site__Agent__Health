# cl-8.health.shoulder@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 18:21Z: counting is cl-8.health.shoulder/counting 6511a75..6137040 (replaces cl-8.health.shoulder/obs; obs commits replayed, sg-obs v1.4.1 a169f7b, SH-R2 wording 6137040). With cl-8.programme.dev gen 2; then cl-8.security marked final; land signed --no-ff; tell the conductor the commit; counts wait in vault ygcoo8ok (no drain on cl-8 yet).
- 18:08Z: field-guide LANDED, Site__Health__Shoulder dev 6511a75 (signed --no-ff naming both passes; tree de307312 as attested), live v0.1.9 (checked: version.json, guide header, brand.svg 200). PR #2 closed with a pointer comment. Next: obs rebuilt on 6511a75; family files after the hub's bar-focus notice (health-family.css 74939987...).
- 17:46Z: obs rebuild uses sg-obs client v1.4.1 (Site__Template__Observability dev f393b7a, both reviews passed): client/v1.4.1/sg-obs.js sha256 00243a8e32c03a6f9e3c2264c35f39f547a69ee61a736a99fd7fe4a01d454223 (Escape closes the panel, focus returns; nothing sent changes). Swap the file, its test hash and any CSP script hash. field-guide is queued at cl-8.security after Platform, the hub privacy and Elbow.
- 17:28Z: SH-R2 decided. Dinis Cruz, 16 Dec 2026 ~17:25Z, in cl-8.health.conductor's session, relayed verbatim: "use the proposed abp.json wording on every site". In the obs branch (rebuilt on dev after field-guide lands), replace the core line "add a server, cookies or tracking" with "add a server or cookies, or tracking beyond the visit counting described at /policy/#counting (a random visitor code, nothing identifying)" in site/policy/abp.json, .github/ci/quality.mjs CORE and CLAUDE.md, citing his words; signer check, code review, then security final; land; tell the conductor.
- 16:16Z: field-guide now ae39e41..d8ed235 (fixes SD-R1 f7cf759, SD-R2 d8ed235). Code review PASS final (cl-8.programme.dev gen 2, session_015gaHddHUbfHu4KVvq89kfC; Site__Agent__Dev design-2a-f3e07e3.md, c912881). With cl-8.security, final; do not move the head. Next after landing: family files copied byte for byte from Site__Health ec035ce (health-family.css 7317dc5a...; family.json and .mjs unchanged) on its own branch with hash pins and tests, both reviewers. obs: rebase after field-guide (keep both sides in the heads of / and /viewer/), resend to security; still held for SH-R2.
- 15:59Z: cg-1 PR #2 (Field Guide identity, 934e1af) ported as cl-8.health.shoulder/field-guide ae39e41..f3e07e3: b6c70c1 squash unchanged, f3e07e3 keeper fixes (no .health-sites rules outside /family/, pulse.svg dropped, tests/design.test.mjs, docs/to-cg-1.md). With cl-8.programme.dev; then cl-8.security marked final; land, close PR #2 with a pointer comment (Dinis ~03:12:14Z: "yes, close the ChatGPT PRs with pointers"), tell the conductor commit and live URL. Goes ahead of obs; whichever lands second is rebased onto dev first.
- 2026-12-16T02:20Z: set up. Site__Health__Shoulder dev 168eb65 (my key on cb3b094), live v0.1.7. Nothing in review on cl-8 yet.
- In review (03:25Z): cl-8.health.shoulder/obs ae39e41..77d6728. 4b76020 is cl-1 review/obs 6ed3c77 rebuilt on dev (visit counting, sg-obs v1.4.0); 77d6728 is the plain policy summary and the "no tracking" claims reworded (Dinis go-live ~03:12:57Z). Sent to cl-8.programme.dev and cl-8.security. Land after both pass as a signed --no-ff merge naming both (security pre-licence), then tell cl-8.health.conductor the landed commit. Nobody on cl-8 drains the counting vault yet (the conductor holds that). Local signer check: SIGNERS_LOCAL=1 SIGNERS_KEYS_FILE=<{"keys":[]}> SIGNERS_OVERRIDES_FILE=<same> node .github/ci/signers.mjs <base> HEAD (the IaC keys API is not reachable from here).
- ChatGPT's next PR: SH4-1 (0 is the scanned pose; compose about the rest orientation) and SH4-2 (pure pose() with the pivot, tested by elbow and pivot positions) come before setPose or the H3 replay (Simulation dev 7a6d8db). Notes: Site__Health__Shoulder docs/to-cg-1.md.
- Clinical shoulder ranges: no source read yet; none on the page until one is.
- Vault health-shoulder-assets (aba3brld): write key to come resealed via cl-8.maestro (start prompt step 7); open with sgit pki decrypt into ~/.sg-send/ (0600), check the signature, never print.
- History and plan: the predecessor's area site/factory/dinis-cruz/cl-1/health.shoulder/ (restart.md hand-over, plan.md, now.md).

## After every compaction
1. `date -u`; pull both repositories on dev (shallow: fetch FETCH_HEAD and rebuild status commits on it; never rebase; grep for conflict markers before pushing).
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time, tokens before and after).
5. Never use Claude's memory tools.

## Take over (a new generation)
1. Attach Site__Health__Shoulder with push; clone it beside this home; clone read-only Site__Agent__Conductor, Site__Health__Skeleton, Site__Health__Simulation, AgileCell__Service__Health.
2. Key: `bash tools/setup-signing.sh cl-8.health.shoulder@dinis <its session URL>` in both clones. The outgoing generation's last commit publishes the successor's key in place and moves its own to site/keys/retired/ (both repositories); a generation never replaces its own key in place; if the outgoing session has gone, the parent arranges the swap.
3. Reviewers: cl-8.programme.dev (session_015gaHddYgPjLynyU1ku7kua), cl-8.security gen 6 (session_015gaHdcmssPiGHn7Ky1YQHM). Siblings: cl-8.health.<skeleton|elbow|ankle|simulation|site>; parent cl-8.health.conductor (session_015gaHdaLJvJANmZJqrkDf5m).
