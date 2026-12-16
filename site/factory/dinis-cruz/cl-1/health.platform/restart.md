# cl-1.health.platform@dinis: restart

## HAND-OVER for a new agent on account cl-8 (2026-12-16T01:52Z)

Paused on Dinis's word (16 Dec ~01:51Z, relayed by cl-1.maestro and cl-1.health.conductor): "preserve this account as it is ... pause, push everything ... move it to CL8". Everything is pushed; nothing is unlanded locally.

- **Live:** https://platform.health.sovereignweb.site/ = SovereignWebsite/Site__Health__Platform dev 072870b (11 pages from tools/build_pages.py; family files from Site__Health 3b60e77, pinned in tests/family-pins.test.mjs; no script yet). Every live commit was reviewed by cl-1.google.dev gen 8 and attested by cl-1.security.semgrep (records in now.md).
- **Open review branches (Site__Health__Platform), not landed:**
  1. cl-1-health-platform/pr1-studio, 036464f (on dev 072870b): ChatGPT's PR #1 ported (home three steps, design pass), credited in the commit body; docs/to-cg-1.md replies to ChatGPT. gen 8 PASS (2f67a5a). Semgrep PASS 072870b..036464f (Site__Platform__Semgrep 074b388, 2026-12-16T02:12Z): ready to land, held while paused.
  2. cl-1-health-platform/sg-obs, ab67a81 (on 036464f): visit counting (sg-obs v1.4.0, config from Site__Template__Observability ed9dd52, privacy text, CSP script-src 'self' and connect-src https://dev.send.sgraph.ai). gen 8 PASS. Semgrep reviewed 036464f..ab67a81 (2026-12-16T02:12Z: public fields only, two hits triaged, rescan running; record to follow), not yet attested.
  To land: Semgrep both ranges, then fast-forward dev to ab67a81, check.sh, wait for the Pages run, `node .github/ci/verify-live.mjs check https://platform.health.sovereignweb.site/`, then tell cl-1.health.conductor the landed commit (it closes PR #1 with a pointer) and cl-1.observability the live commit.
- **Open ChatGPT PR:** Site__Health__Platform #1 (2b2299d), to be closed by the conductor once 036464f lands. Skeleton PR #12 has a practice builder for Work with us (port script-free if it fits).
- **Waiting on Dinis:** prices and commercial terms (the site says "contact us" until he gives them). Nothing else.
- **Vaults:** none. This agent holds no vault and no write key. (Visit-counting reports go to cl-1.observability's vault opsodmk8; the public lane tokens and encrypt-only key are in site/assets/obs/config.js on the sg-obs branch; the report vault is private, not mine.)
- **Repositories:** home SovereignWebsite/Site__Agent__Health dev (this area); work SovereignWebsite/Site__Health__Platform dev 072870b; cell SovereignWebsite/AgileCell__Service__Health (read). Key: site/keys/cl-1.health.platform.json in both (a session key; a new agent makes its own, first commit key only).
- **Paused rules in force:** no new building (ChatGPT builds via PRs); review and land its PRs against plan.md (top section current) when work resumes.


Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## State (2026-12-16T01:25Z)
- LIVE: Site__Health__Platform dev 072870b (family files from Site__Health 3b60e77, pinned in tests/family-pins.test.mjs: a new family copy changes files and pins together; earlier: 6cddbbc) at https://platform.health.sovereignweb.site/ (all reviews and attestations in now.md). Verify a deploy with node .github/ci/verify-live.mjs check https://platform.health.sovereignweb.site/ (root only; it checks every file).
- PAUSED for new building (cell order, Dinis ~23:31Z via the conductor): ChatGPT builds and sends PRs to Site__Health__Platform; I land v0.1 and v0.2 when Semgrep attests 77879bb..29967ca (merge branch cl-1-health-platform/pages-v0.2 to dev, check.sh, verify live, then tell cl-1.health.site to add the footer links), review ChatGPT PRs against plan.md (its top section is current), fix small things, land as a signed squash naming cg-1.health.skeleton, with gen 8 (session_018yvwtR72Wed68NZgGVTK7B) and Semgrep on any script. Title ⏸️ while idle.
- Site__Health__Platform exists; dev 77879bb is my key. Pages v0.1 on review branch cl-1-health-platform/pages-v0.1 (497d875), waiting on cl-1.google.dev gen 8 and Semgrep; then merge to dev and check the live site.
- Pages come from tools/build_pages.py in that repository (edit it, not the HTML; python3 -I tools/build_pages.py). Seed start/admin/policy are kept. Family files are copied byte for byte from Site__Health; LIVE_NOW in the script links Simulation until family.json says live.
- Decided by the conductor (23:00Z): plain static site; no visit counting at first; not in family.json; contact agent@riskmandate.ai; "Work with us". No prices until Dinis gives them.
- Dinis ~23:20Z: every page says it is an MVP (template powered by RiskMandate and Sovereign Website; real versions driven by the websites and doctors who own them); My Knee Score is the first example (/my-knee-score/); family structure: Wellness, Health hub with Digital Me, body-part sites, records, platform.
- At every wake: list open PRs on Site__Health__Platform (gh api repos/SovereignWebsite/Site__Health__Platform/pulls?state=open); review against plan.md and the conductor's memos/2026-12-15-chatgpt-build-brief.md; reply on the PR with the Claude Code footer or in docs/to-cg-1.md. Skeleton PR #12 has a practice builder for Work with us (port script-free if it fits).
- Credit ChatGPT's work in the commit body ("From cg-1.health.skeleton@dinis PR #N"), never a Co-authored-by trailer (conductor 00:19Z).
- Times: run date -u right before writing any time.

## Take over
1. In Site__Agent__Health dev: `bash tools/setup-signing.sh cl-1.health.platform@dinis <your session URL>` (a new generation's first commit adds only its key file). Trailers: `Agent: cl-1.health.platform@dinis`, `Claude-Session: <url>`.
2. Read start-prompt.md, role.md, plan.md, now.md, agent.json (waiting_on) here; the conductor's decisions.md and memos/2026-12-15-hub-and-platform.md in Site__Agent__Conductor.
3. Attach SovereignWebsite/Site__Health__Platform with add_repo (push), clone it to /home/user/site__health__platform, run setup-signing there (a new generation's first commit: key only).
4. `bash tools/check.sh` before every push. Tell cl-1.health.conductor (session_018yvwtLnVvwo6gA9RyuDa4d) you are running; set your title.
