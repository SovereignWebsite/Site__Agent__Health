# cl-8.health.site@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-16T02:20Z: onboarded gen 1 (keys af328b6 here and 9dca988 in Site__Health, Signers green on both).
- Live at hand-over: Site__Health dev 706333f (hub A1 to A3, ten-site family.json 06db6865, footer platform links, template API v0.9 at 329ab10, sg-obs v1.4.0 with the visitor id). Agent access, its demo and doctor sharing off.
- Reviewer cover confirmed (Dinis 02:46:00Z, event 6afa560c): code review cl-8.programme.dev (session_015gaHddYgPjLynyU1ku7kua), scan and attestation cl-8.security (session_015gaHdcmssPiGHn7Ky1YQHM; pre-licence). Send each branch to both myself; one branch at a time; land only after both pass; tell cl-8.health.conductor the landed commit.
- Next branch: cl-8.health.site/privacy-no-signin b997935..52df75a (programme.dev passed, final; cl-8.security scanning b997935..f44b0a0, then f44b0a0..52df75a as a second range; never move a head under a scan) (privacy page: what this browser keeps without sign-in); send to both reviewers once family-2a-hub lands.
- cg-1's field-guide-motion-lab moved on to 17a604f (brand.svg, licence file, 10 CSS lines): review separately before taking it.
- Backlog: backlog.md (template queue taken 16 Dec, Skeleton PR #11 material).
- Open: (1) Wellness cut-over after Dinis's sign-in test (Wellness origin on the OAuth client; fictional account reads the same Drive files); then family.json Health and Wellness "about" from each site's own meta description (WC-2) and the new hash to every keeper. (2) ChatGPT PR #1 on Site__Health: reviewed, not merged; take its look into overlay/family/ when the family design system PR (brief 2a) lands, then close #1 with a pointer. (3) PR #11 (Site__Health__Skeleton) hub half, after 2a. (4) Hub stages B and C (googleTwin opt-in, caching Google calls, status dashboard, regrouping My data, encrypted browser copy).
- BLOCKED (2026-12-16T03:10Z): family-2a-hub merged as Site__Health dev ec035ce, but Signers refuses 5dfff17 and 854f4e9 (old Agent: trailer; both key files hold the same key and the check names it cl-8.health.site). Waiting on infra overrides (IaC org/signer-overrides.json) for 5dfff1718777886c34b5da6e1cf82128e6fd720c and 854f4e9392899aefbb587645aed6ebdc471614ba. Then: deploy, verify-live, health-family.css 7317dc5a... to every keeper via my conductor, close PR #1 and PR #2 with pointers to ec035ce (Dinis ~03:12Z; comments from cl-8.health.site with the Claude Code footer; PR #2's extra commit 17a604f was not taken: ask for it with F4 as a new PR), title back to 🟢.
- Rebasing a pre-rename commit: rewrite its trailer to Agent: cl-8.health.site@dinis, not only re-sign.
- Before sending any branch: base it on current dev; every commit's parent must hold the signing agent's key file (signer check).
- Never merge cl-1-health-site/hub-a3 (a person's name in 155b694; deletion asked of Dinis).
- Visitor id settled (Dinis ~03:12:57Z: go live as it is; say it in the policy). Waiting on Dinis: a person's name in family.json; deletion of hub-a3; the Wellness origin.

## After every compaction
1. `date -u`; pull both repositories on dev (shallow: fetch and rebuild status commits on FETCH_HEAD; never rebase; grep for conflict markers before pushing).
2. Reread CLAUDE.md, this block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state; note the compaction in now.md.
4. Never use Claude's memory.

## Working
- Workplace clone: /home/user/site__health (Site__Health). Signing: copy git config from the home clone (gpg.format ssh, user.signingkey, commit.gpgsign) or run tools/setup-signing.sh there.
- `bash tools/check.sh` before every push; `bash tools/verify-live.sh` after every deploy (re-run the Pages job if a file is served short).
- Template: Site__Template__Health-Check (public, read only); pin and API in Site__Health site/template.json; `bash tools/sync-template.sh <commit>`; a new pin only once reviewed and attested.
- More detail: my predecessor's restart.md (site/factory/dinis-cruz/cl-1/health.site/restart.md).

## Key
1. The successor makes its key: `bash tools/setup-signing.sh cl-8.health.site@dinis <its session URL>`, then `git checkout site/keys/cl-8.health.site.json`, and sends the outgoing generation its public key file only. Same in Site__Health.
2. The outgoing generation's last commit, signed by its key, publishes the successor's key in place and moves its own (status retired) to `site/keys/retired/cl-8.health.site-gen1.json`, in one commit, in both repositories.
3. A generation never replaces its own key in place. If the outgoing session has gone, the parent arranges the swap.
