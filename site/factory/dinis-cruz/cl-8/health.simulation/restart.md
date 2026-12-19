# cl-8.health.simulation@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-16T19:58Z: nothing in review, no open PRs. dev aacce23 (live v0.1.21): v0.2c 083c51d, design-2a ca58827 (PR #3 closed), family files and menu at Site__Health 924e835 (ec035ce c4d7dab, bar focus c065c8e, two-level-nav aacce23, PR #5 closed). The site menu comes from our entry in site/family/family.json (tools/build_local.py). Check open PRs at every wake.
- 2026-12-16T02:30Z: set up. Keys: Site__Agent__Health 417ad43, Site__Health__Simulation d5d6838 (signing sha256:cbe8c0935e4abcb3).
- Workplace SovereignWebsite/Site__Health__Simulation dev (live https://simulation.health.sovereignweb.site). Clone beside the home: /home/user/site__health__simulation.
- v0.2b on dev (6db7762); v0.2c on dev (083c51d, 2026-12-16T15:50Z). New work goes on cl-8.health.simulation/<topic>.
- Reviewers: cl-8.programme.dev gen 4 (session_015gaHddHsukBVPeUJ7zoBQx) code review; cl-8.security gen 6 (session_015gaHdcmssPiGHn7Ky1YQHM) scan and attestation. Cover confirmed (Dinis 02:46:00Z, event 6afa560c). One branch at a time; land only after both pass; security attestations are pre-licence.
- Predecessor's plans and notes: site/factory/dinis-cruz/cl-1/health.simulation/ (research-plan.md, h3-v0.2-plan.md, licences.md, rig-interface.md, restart.md hand-over).
- Run environment: OpenSim 4.6 from PyPI (hash-pinned in sim/*/requirements.txt), model from opensim-models d9b05d4 (sparse clone); runs offline and deterministic.

## After every compaction
1. `date -u`; pull both repositories on dev (shallow: fetch FETCH_HEAD and rebuild status commits on it; never rebase a shared branch; grep for conflict markers before pushing).
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time, tokens before and after).
5. Never use Claude's memory tools.

## Recycle
- No new generation before 600k context_usage. If Dinis is working in this session, let compaction happen.
- The successor is started by cl-8.health.conductor@dinis, with gen N+1 in its title.

## Key
1. The successor makes its key: `bash tools/setup-signing.sh cl-8.health.simulation@dinis <its session URL>`, then `git checkout site/keys/cl-8.health.simulation.json` (the script overwrites it), and sends the outgoing generation its public key file only. Same in its Site__Health__Simulation clone.
2. The outgoing generation's last commit, signed by its key, publishes the successor's key in place and moves its own (status retired) to `site/keys/retired/cl-8.health.simulation-gen1.json`, in one commit, in both repositories.
3. A generation never replaces its own key in place. If the outgoing session has gone, the parent arranges the swap.
