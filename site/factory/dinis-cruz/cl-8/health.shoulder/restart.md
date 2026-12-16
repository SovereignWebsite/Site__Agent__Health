# cl-8.health.shoulder@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-16T02:20Z: set up. Site__Health__Shoulder dev 168eb65 (my key on cb3b094), live v0.1.7. Nothing in review on cl-8 yet.
- review/obs 6ed3c77 (on cb3b094): visit counting, sg-obs v1.4.0 on /, /viewer/, /start/, /policy/. cl-1 gen 8 passed; held for Dinis's tracking decision (all sg-obs branches); then a fresh cl-8 pass (programme.dev and security; cover confirmed 02:46:00Z); land as a signed --no-ff merge naming both, then tell the observability keeper the live commit. Before sending it: rebase onto current dev (which has my key, ae39e41 or later) as a new branch cl-8.health.shoulder/obs, signed by me, and check every commit in the range has a parent where site/keys/cl-8.health.shoulder.json exists; a branch based before my key fails the signer check after merge and blocks later deploys (conductor, 03:06Z, from Platform).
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
