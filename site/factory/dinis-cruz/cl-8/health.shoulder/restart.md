# cl-8.health.shoulder@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 20:36Z: Site__Health__Shoulder dev 2a38180, live v0.1.12. Landed today (each a signed --no-ff naming cl-8.programme.dev and cl-8.security, pre-licence): field-guide 6511a75 (cg-1 PR #2), counting 92d6c37 (sg-obs v1.4.1, Dinis's core-line wording), family CSS 295d4fb (hub 7c73a03), two-level nav 2a38180 (cg-1 PR #3; family.json hub 924e835, menu read from it). PRs #2 and #3 closed with pointers. No open PRs; nothing in review.
- Reviewers: code cl-8.programme.dev gen 4 (session_015gaHddHsukBVPeUJ7zoBQx); scan cl-8.security gen 6 (session_015gaHdcmssPiGHn7Ky1YQHM). Send a range to security only once code review says final; hold the head until it replies. Rebase onto dev before review; signer check locally: SIGNERS_LOCAL=1 SIGNERS_KEYS_FILE=<{"keys":[]}> SIGNERS_OVERRIDES_FILE=<same> node .github/ci/signers.mjs <base> HEAD.
- Family files: copy site/family/ byte for byte from Site__Health when the conductor says; pins in tests/family.test.mjs; the local menu comes from family.json (tools/build_local.py, --check in tests/nav.test.mjs).
- Open: ChatGPT's next PR must start with SH4-1 and SH4-2 (docs/to-cg-1.md). Clinical shoulder ranges: no source read; none on the page. Counts sit in vault ygcoo8ok; nobody on cl-8 drains it yet. Vault health-shoulder-assets (aba3brld) write key: not yet sealed to site/keys/cl-8.health.shoulder.json (cl-1 via cl-8.maestro).
- History and plan: the predecessor's area site/factory/dinis-cruz/cl-1/health.shoulder/ (plan.md, restart.md hand-over).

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
