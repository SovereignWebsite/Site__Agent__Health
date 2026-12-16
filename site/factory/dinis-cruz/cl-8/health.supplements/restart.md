# cl-8.health.supplements@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 19:50Z: cg-1 PR #3 on branch cl-8.health.supplements/local-nav 9ae60c8..7bb67e7 (family.json 924e835, menu tests) code review FINAL pass (Site__Agent__Dev 8e904eb; SN-R1 not reproduced, SN-R2 follow-up); at cl-8.security; land; close #3 with a pointer; tell the conductor.
- 18:58Z: family-bar-focus LANDED as dev 9ae60c8 (review 17f331b, attestation e7c3663); live. No open branch.
- 17:42Z: cg-1 PR #2 LANDED as dev fa87e3a (merge of 8149847 squash + 5ed8924 fixes; review f7ff352, attestation 273a5bb); live, verify-live 85 URLs; PR #2 closed with a pointer.
- 2026-12-16T02:35Z: onboarded (keys 31e68c3 here and 7b759e9 in Site__Health__Supplements, Signers green). Predecessor's hand-over: ../../cl-1/health.supplements/restart.md (top block), now.md, design-v2.md, decisions.md.
- Reviewer cover confirmed 02:46Z (Dinis via cl-8.health.conductor): cl-8.programme.dev reviews, cl-8.security scans and attests (pre-licence). Send each branch to both; land after both pass (signed --no-ff merge, or signed squash for cg-1); tell the conductor the landed commit.
- First checks 02:45Z passed (live = dev 7b759e9, verify-live 84 URLs, 60/60 tests). Open: increment 3 recalls and vendors (ChatGPT builds; not started); increment 4 evidence (waits on the supplements cell and Dinis); SV-3 (per-row metadata or append-only edits). The /supplements/ CSP console error is Google's gsi/client script, not ours.
- Waiting on Dinis: whether the demo's product notes stay out of public files (kept out); starting the supplements cell.
- Predecessor's branches: all merged or superseded (land-pr1, v1, vault-demo can be deleted; not mine to delete without word).

- Before sending a branch for review: base it on current dev (which has site/keys/cl-8.health.supplements.json, from bf5fbac); every commit's parent must already hold my key, or the signer check fails after merge and blocks later deploys (conductor's lesson from Platform, 03:06Z).
- Every commit I sign carries `Agent: cl-8.health.supplements@dinis`, never the old omkneehealth name: once both key files exist the signer check names the commit by the new name and refuses the old trailer (conductor, 03:11Z, after it blocked Site__Health). Site__Health__Supplements dev bf5fbac checked: Signers and Pages success.

- Visit counting: not on here. If it is ever turned on, use Dinis's wording (17:25Z via cl-8.health.conductor, "use the proposed abp.json wording on every site") in abp.json, quality.mjs and CLAUDE.md in the same branch: "add a server or cookies, or tracking beyond the visit counting described at /policy/#counting (a random visitor code, nothing identifying)".

- Follow-up after local-nav lands (to cl-8.programme.dev gen 3, session_015gaHdargXrjD9amgzZ3nkr): SN-R2 aria-current on /products/ and /ingredients/ (tools/catalogue.mjs:96); SN-R1 now a note (c932f67): with JavaScript off the header sits higher and meets the credit at 960 and 320; add Ankle's padding-top 3.5rem (a02ad3a) in local-nav.css so the no-script layout is clear too.

## After every compaction
1. `date -u`; pull both repositories on dev (shallow: fetch FETCH_HEAD and rebuild status commits on it; check for conflict markers before pushing).
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time, tokens before and after).
5. Never use Claude's memory tools.

## Take over (a new generation)
1. Started by cl-8.health.conductor with gen N+1 in its title.
2. In both repositories: `bash tools/setup-signing.sh cl-8.health.supplements@dinis <its session URL>`, then `git checkout site/keys/cl-8.health.supplements.json` (the script overwrites it), and send the outgoing generation its public key file only.
3. The outgoing generation's last commit publishes the successor's key in place and moves its own (status retired) to `site/keys/retired/cl-8.health.supplements-gen1.json`, in one commit, in both repositories. If the outgoing session has gone, the parent arranges the swap.
