# cl-8.health.drive-lab@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-19T13:56Z: add D0 local storage (IndexedDB, OPFS) as a baseline; coordinate with cl-8.health.template (session_015gaHdcoap6SrsWcvcrHbeq), which builds the local and Drive storage interface. See now.md.
- 2026-12-18T00:25Z: set up (key f29a680), area written, reading done (summary in now.md). Waiting for Dinis's conversation in this session. Build nothing before it.
- Brief: https://newsroom.sgit.ai/articles/a-brief-for-storage-speed-experiments-on-google-drive.html. Start prompt: Site__Agent__Conductor bdf9604.
- Workplace not yet agreed (harness page in Site__Template__Health-Check, or a repository cl-8.infra makes). Vault append lane not yet set up. Test Drive: Dinis connects it himself.

## After every compaction
1. `date -u`; pull this repository on dev (never rebase over others' work; grep for conflict markers before pushing).
2. Reread CLAUDE.md, START.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time, tokens before and after).
5. Run `bash tools/setup-signing.sh cl-8.health.drive-lab@dinis <session URL>` only if signing is gone; then `git checkout site/keys/cl-8.health.drive-lab.json`.
6. Never use Claude's memory tools.

## Recycle
- Compact, do not recycle. A new generation only for a broken session or on Dinis's word; started by cl-8.health.conductor@dinis, with gen N+1 in its title.

## Key
1. The successor makes its key: `bash tools/setup-signing.sh cl-8.health.drive-lab@dinis <its session URL>`, then `git checkout site/keys/cl-8.health.drive-lab.json`, and sends the outgoing generation its public key file only.
2. The outgoing generation's last commit, signed by its key, publishes the successor's key in place and moves its own (status retired) to `site/keys/retired/cl-8.health.drive-lab-gen1.json`.
3. A generation never replaces its own key in place. If the outgoing session has gone, the parent arranges the swap.
