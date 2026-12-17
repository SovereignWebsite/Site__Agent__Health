# cl-8.mykneescore-fork@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session.

## Open now (keep this block current)
- 2026-12-17T16:54Z: fork dev cd51b3e, live, all reviewed, no open findings. Standing: merge upstream dev as it moves (role.md); fork changes only in fork/ and site/fork/.
- 2026-12-17T16:24Z: LIVE v0.1.0, fork dev 59066a7 (re-signed history; the e31d199 line below is superseded). Reviews pending via cl-8.maestro; Google client id pending from Dinis.
- 2026-12-17T16:19Z: fork dev e31d199 refused by signers (wrong signer, my wiring). Re-signed d0ee433/f53633f/59066a7 in the local clone; force push with lease awaits Dinis. In any new clone set gpg.ssh.program=ssh-keygen and verify-commit before pushing.
- 2026-12-17T16:11Z: identity branch cl-8.mykneescore-fork/identity 379ea36 in the fork, checks pass, not merged (Dinis to choose: merge now or after reviews). Address https://diniscruz-agent.github.io/Site__Health__MyKneeScore/ (name stays). Visit counting into the same stats (fork host added). Design in the fork's FORK.md.
- 2026-12-17T15:53Z: fork attached with push: diniscruz-agent/Site__Health__MyKneeScore (clone /home/user/site__health__mykneescore, remotes origin and upstream). Key commit 9ae5527 there. Waiting on Dinis: Actions on, Pages source GitHub Actions, address; then the identity branch.
- 2026-12-17T14:10Z: fork instructions given (fork-instructions.md). Waiting on Dinis: fork into his personal account, Actions on, Pages source GitHub Actions, address, Claude app on the fork, then "attach the fork". Google client and visit counting decisions can follow.
- Upstream read at 7dd5911 (v0.1.41).

## After every compaction
1. `date -u`; pull this repository on dev (and the fork once attached).
2. Reread CLAUDE.md, this block, now.md (top), setup.json, role.md, fork-instructions.md.
3. Re-run `bash tools/setup-signing.sh cl-8.mykneescore-fork@dinis https://claude.ai/code/session_015gaHddaubLDd1vDyWB6d96` if git signing is not set (a new session makes a new key: publish it first).
