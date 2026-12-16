# cl-1.health.wellness@dinis: restart

## HAND-OVER for the move to cl-8 (2026-12-16T01:52Z; paused by cell order, Dinis ~01:51Z via cl-1.maestro and cl-1.health.conductor)
A new agent on cl-8 takes over from here. Only Dinis instructs, in that agent's own session.

**Live**: https://wellness.health.sovereignweb.site/ = Site__Health__Wellness dev 5b338ad (step 1: the seed pages with the health family bar, DM Sans, the family CSP with connect-src 'self'; home points to the check-up on Health). No sign-in, no counting live yet.

**Open review branches in Site__Health__Wellness** (none to land without what is named):
- review/check-up e9381ca (on dev 5b338ad): plan steps 2 and 3, the check-up moved from Site__Health at its cut-over commit 4430a7c by the same sync (template 329ab10, API v0.9). Passed cl-1.google.dev gen 8 (Site__Agent__Dev cb27676, WC-1 fix e9381ca passed) and Semgrep (5b338ad..e9381ca attested). **Landing it turns Google sign-in on at Wellness**: land only on cl-1.health.conductor's go, with Dinis ready to run docs/test-signin.md (on this branch) with a fictional test account. Then step 4 is cl-1.health.site's (Health points here), only after the test passes and Dinis has seen his own check-ups on Wellness.
- review/sg-obs a869cf4 (on review/check-up): visit counting, sg-obs v1.4.0 with this site's config (Site__Template__Observability df8d134, vault mhtfzv6w), privacy text and tests in one commit. Passed gen 8 (0314de4). Waiting on Semgrep (e9381ca..a869cf4). Lands after review/check-up; then tell cl-1.observability the live commit.
- review/family 5b338ad = dev (landed); review/pr12-port f36341d (landed earlier as docs). Branch cg-1-health-wellness/health-studio is ChatGPT's PR #1, landed as 4fbd2d5 and closed.

**Rebuild**: TEMPLATE_DIR=<clone of Site__Template__Health-Check> bash tools/sync-template.sh 329ab1021bc86373b9289c8c06ad4bca0710b81d; node --test tests/*.test.mjs; bash tools/check.sh. Never edit site/ by hand: overlay/ and tools/sync-template.mjs (overlay/README.md says what differs from Health).

**Data continuity (critical)**: people's check-ups are in their own Drive, made by Health's Google app (drive.file, drive.appdata). Wellness must keep Health's client health-hub (374618197906-vkv41iaj8igqjvj87q4mrg7dbdf7bqfo; Dinis added the wellness origin ~23:30Z 15 Dec, cl-1.gcp), storePrefix "health", "Health responses", "Health pains", API v0.9. tests/template-sync.test.mjs fails if any changes. Nothing is deleted from Health until Wellness reads the same files.

**Waiting on Dinis**: running docs/test-signin.md (the go comes through the conductor); whether "Sponsored by OmKneeHealth" covers Wellness (left out until he says); WL-1 at hub stage B (keep or remove Health's origin on health-hub).
**Waiting on others**: Semgrep on e9381ca..a869cf4. cl-1.health.site at step 4: family.json descriptions (WC-2), new hash to re-pin; its footer change 8a1ef2e (optional, after the check-up lands).
**Vaults**: none. **Keys**: session key only (sha256:6662a8c2917bb080, in each repository's site/keys/); a new agent publishes its own key first.
**ChatGPT PRs open on Site__Health__Wellness**: none (2026-12-16T01:52Z). Notes to ChatGPT: docs/to-cg-1.md.

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## State (2026-12-16T00:53Z)
- Gen 1. Key sha256:6662a8c2917bb080: Site__Agent__Health f7b4385, AgileCell__Service__Health db04f66, Site__Health__Wellness 008ffa7.
- Step 1 LANDED and live: Wellness dev 5b338ad. steps 2 and 3 on review/check-up e9381ca (passed by gen 8 at 1341931; e9381ca a privacy-text fix) (cut-over Site__Health 4430a7c, template 329ab10, API v0.9), both with gen 8 and Semgrep. Land review/family when it passes; land review/check-up only on the conductor's go with a fictional tester ready (it turns sign-in on). Then review/sg-obs a869cf4 (counting, config df8d134) lands after it; tell cl-1.observability the live commit. Rebuild with: TEMPLATE_DIR=<template clone> bash tools/sync-template.sh 329ab1021bc86373b9289c8c06ad4bca0710b81d. Step 4 (the hub points here) is cl-1.health.site's, after the test and Dinis seeing his own data.
- PAUSED by cell order (Dinis ~23:31Z): ChatGPT builds the sites and sends PRs; I review and merge them in Site__Health__Wellness against the conductor's memo (Site__Agent__Conductor memos/2026-12-15-chatgpt-build-brief.md), with gen 8 and Semgrep for scripts, sign-in or Drive, landing each as one signed squash naming the author. Title ⏸️ while idle, ▶️ when working.
- Still mine: the check-up move (plan.md steps 1 to 4). Start step 1 when cl-1.health.site sends the cut-over commit (Site__Health dev with hub A1, A2, A3 landed; A3 now hub-a3b 528cee6). Overlay plus sync approach; family.json 06db6865...d8a4 (hub-a3b 3b60e77, with Wellness); take tools/sync-template.mjs from the cut-over commit. digital-me/ stays on the hub (Wellness keeps a copy until hub stage B).
- Dinis added the wellness origin to health-hub (~23:30Z, cl-1.gcp). First sign-in at plan step 3 with a fictional test account; send cl-1.gcp the result and any Google error text. Nothing leaves Health before that proof.
- Site__Health__Wellness dev 5207172 (PR #1 wellness.css staged, unwired; wire it via the overlay after the move, settle its fonts against DM Sans first). Earlier, f36341d: IaC seed, my key, docs/to-cg-1.md (notes to ChatGPT), docs/proposals/ (Skeleton PR #12 port: pt-PT drafts, what was and was not taken).

## Take over
1. Attach (push) AgileCell__Service__Health and, once it exists, Site__Health__Wellness; clone Site__Health read-only (dev, and cl-1-health-site/hub-a2, hub-a3).
2. In each clone: bash tools/setup-signing.sh cl-1.health.wellness@dinis <session URL>; a new generation's first commit adds only its key file.
3. Read role.md, now.md, plan.md, agent.json (waiting_on); the brief (Site__Agent__Conductor briefs/wellness.md); Site__Health overlay/README.md and api/v0/v0.9 (drive-store.mjs, store.mjs, device-key.mjs).
4. People: parent cl-1.health.conductor gen 2 (session_018yvwtLnVvwo6gA9RyuDa4d); hub cl-1.health.site (session_018yvwtLcShUd1RyeR1Ch5ut); reviewer cl-1.google.dev gen 8 (session_018yvwtR72Wed68NZgGVTK7B; gen 7 inactive); Semgrep cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X).
