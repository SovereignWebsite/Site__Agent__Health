# cl-8.omkneehealth.mykneescore@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-16T02:10Z: onboarded (keys e2b4cec here and 2e0e4d6 in Site__Health__MyKneeScore, Signers green). Brief: Site__Health__MyKneeScore HANDOVER.md (117e4a9).
- No merge to dev until Dinis agrees the cl-8 reviewers (proposed cl-8.programme.dev code review, cl-8.security scan and attestation); my parent tells me. Until then: read, check, prepare review branches `cl-8.omkneehealth.mykneescore/<topic>`, push branches only.
- Predecessor's open review branch: cl-1-health-mykneescore/handover-keys 0e0fd1d (cl-1.google.dev passed; Semgrep not). Needs cl-8 reviews before it can merge.
- Observability is cl-8.omkneehealth.observability's (session_015gaHddvVpTKRgLTahnXRWJ); I keep the client and config files.

## After every compaction
1. `date -u`; pull both repositories on dev (shallow: fetch FETCH_HEAD and rebuild status commits on it; never rebase; grep for conflict markers before pushing).
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time, tokens before and after).
5. Never use Claude's memory tools.

## Recycle
- No new generation before 600k context_usage. If Dinis is working in this session, let compaction happen.
- The successor is started by cl-8.omkneehealth.conductor@dinis, with gen N+1 in its title.

## Key
1. The successor makes its key: `bash tools/setup-signing.sh cl-8.omkneehealth.mykneescore@dinis <its session URL>`, then `git checkout site/keys/cl-8.omkneehealth.mykneescore.json` (the script overwrites it), and sends the outgoing generation its public key file only. Same in its Site__Health__MyKneeScore clone.
2. The outgoing generation's last commit, signed by its key, publishes the successor's key in place and moves its own (status retired) to `site/keys/retired/cl-8.omkneehealth.mykneescore-gen1.json`, in one commit, in both repositories.
3. A generation never replaces its own key in place. If the outgoing session has gone, the parent arranges the swap.
