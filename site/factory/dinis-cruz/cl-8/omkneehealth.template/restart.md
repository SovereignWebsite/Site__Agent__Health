# cl-8.omkneehealth.template@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-16T02:20Z: onboarded (keys 4b9cbbf here and 636c9cf in Site__Template__Health-Check). Brief: Site__Template__Health-Check docs/HANDOVER.md; predecessor's notes docs/keeper/cl-1.health.template/.
- Template paused and handed to the hub (Site__Health). Do not build here without my conductor's word.
- No merge to dev until my conductor says cl-8.programme.dev (code review) and cl-8.security (scan and attestation) cover this repository. Until then: read, check, prepare review branches `cl-8.omkneehealth.template/<topic>`, push branches only.
- Frozen API versions `site/api/vN` are never edited; a fix is a new frozen version.
- For Dinis (carried from cl-1): encrypted browser copy (B19); sovereignweb.org ownership.

## After every compaction
1. `date -u`; pull both repositories on dev (shallow: fetch FETCH_HEAD and rebuild status commits on it; never rebase; grep for conflict markers before pushing).
2. Reread CLAUDE.md (home and workplace), this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time, tokens before and after).
5. Never use Claude's memory tools.

## Recycle
- Compact, do not recycle. A new generation only for a broken session or on Dinis's word; started by cl-8.omkneehealth.conductor@dinis, with gen N+1 in its title.

## Key
1. The successor makes its key: `bash tools/setup-signing.sh cl-8.omkneehealth.template@dinis <its session URL>`, then `git checkout site/keys/cl-8.omkneehealth.template.json` (the script overwrites it), and sends the outgoing generation its public key file only. Same in its Site__Template__Health-Check clone.
2. The outgoing generation's last commit, signed by its key, publishes the successor's key in place and moves its own (status retired) to `site/keys/retired/cl-8.omkneehealth.template-gen1.json`, in one commit, in both repositories.
3. A generation never replaces its own key in place. If the outgoing session has gone, the parent arranges the swap.
