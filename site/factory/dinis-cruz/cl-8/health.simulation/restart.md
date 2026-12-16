# cl-8.health.simulation@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-16T15:46Z: design-2a (cg-1 PR #3) 8dc4716..4a04783 with cl-8.programme.dev; then cl-8.security (final only); land after v0.2c; close PR #3 with a pointer (comment ends with the Claude Code footer). Check open PRs at every wake.
- 2026-12-16T02:51Z: v0.2c 8dc4716..11f2612 with both reviewers (the v0.2b request was withdrawn: already on dev as 6db7762). Land only with cl-8.security's SIGNED attestation (cl-8.maestro ruled 02:52Z: it signs health ranges pre-licence) and cl-8.programme.dev's pass.
- 2026-12-16T02:30Z: set up. Keys: Site__Agent__Health 417ad43, Site__Health__Simulation d5d6838 (signing sha256:cbe8c0935e4abcb3).
- Workplace SovereignWebsite/Site__Health__Simulation dev (live https://simulation.health.sovereignweb.site). Clone beside the home: /home/user/site__health__simulation.
- v0.2b is on dev (6db7762, landed by cl-1). v0.2c in review as cl-8.health.simulation/h3-v0.2c a60c94f (range 8dc4716..a60c94f; code review PASS on the full range 02:54Z; waiting on cl-8.security signed attestation; queued there, do not move the head). New work goes on cl-8.health.simulation/<topic>.
- Reviewers: cl-8.programme.dev (session_015gaHddYgPjLynyU1ku7kua) code review; cl-8.security gen 6 (session_015gaHdcmssPiGHn7Ky1YQHM) scan and attestation. Cover confirmed (Dinis 02:46:00Z, event 6afa560c). One branch at a time; land only after both pass; security attestations are pre-licence.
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
