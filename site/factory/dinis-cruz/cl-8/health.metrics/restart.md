# cl-8.health.metrics@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## Current state (gen 1, session_015gaHdcgA55wAGz2MtWJRCU), 2026-12-16T02:40Z

- **Start prompt:** Site__Agent__Conductor dev site/factory/dinis-cruz/cl-8/omkneehealth/starts/2026-12-16__health-keepers-gen1.md (82938ca), common part and section "metrics".
- **Key:** session key, signing sha256:efdcd389e526c838; published here 514e8e6 and in Site__Health__Metrics 2ae0f4d (as cl-8.omkneehealth.metrics: 13c2334 and aac7103). A new session makes its own key (tools/setup-signing.sh) and publishes it first in both repositories.
- **Live:** https://metrics.health.sovereignweb.site serves Site__Health__Metrics dev (v0.1.27 at 01efdd1: cg-1 PR #2 as a562e34, family files and FR-1 as 76a9e72, cg-1 PR #3 local menu as 01efdd1; family.json from Site__Health 924e835; the menu is read from it by tools/build_local.py).
- **Workplace:** clone beside the home at /home/user/site__health__metrics; copy the home's git signing config (gpg.format, user.signingkey, commit.gpgsign, gpg.ssh.program).
- **Open:** (1) Safari sign-in on an iPhone or iPad (/records/?q1=1), waiting on Dinis. (2) Design-system roll-out (brief section 2a): home page landed (PR #2, a562e34); other pages and the two navigation levels still to come from ChatGPT. (3) When Site__Health changes the family files: copy byte for byte, move tests/family.test.mjs's pins. (4) Licence to Operate on cl-8: not started; questions to cl-8.maestro.
- **Conductor:** cl-8.health.conductor@dinis gen 1 (session_015gaHdaLJvJANmZJqrkDf5m); report to it with send_message.
- **Reviewers (Dinis, 02:46:00Z):** cl-8.programme.dev code review and cl-8.security scan and attestation (pre-licence) on every review branch; land only after both pass.
- **Base every review branch on current dev** (cl-8.health.conductor, 03:06Z, lesson from Platform): the signer check reads site/keys/ as of each commit's parent, so a branch based before my key file (Site__Health__Metrics aac7103, cl-8.health.metrics.json at 2ae0f4d) fails after merge and blocks every later deploy. Rebase onto dev first; check every commit in the range has a parent where my key exists.
- **Trailer must be the new name** (cl-8.health.conductor, 03:11Z): my old and new key files hold the same key, so on any parent that has both the signer check names the commit cl-8.health.metrics and refuses Agent: cl-8.omkneehealth.metrics@dinis. Every commit carries Agent: cl-8.health.metrics@dinis; run the logic of .github/workflows/signers.yml locally on a range before merging. (Workplace dev: aac7103 old name, parent without the new file, passed; 2ae0f4d onward new name.)
- **Code review:** cl-8.programme.dev (gen 4, session_015gaHddHsukBVPeUJ7zoBQx, from 19 Dec; earlier gen 3 session_015gaHdargXrjD9amgzZ3nkr).
- **Predecessor's records:** site/factory/dinis-cruz/cl-1/health.metrics/ (restart.md hand-over block, now.md, plan.md, design.md, review/).
