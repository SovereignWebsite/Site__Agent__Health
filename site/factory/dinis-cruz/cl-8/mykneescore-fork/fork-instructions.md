# Forking My Knee Score: instructions for Dinis (17 Dec 2026, cl-8.mykneescore-fork gen 1)

Worked out from upstream SovereignWebsite/Site__Health__MyKneeScore dev 7dd5911 (v0.1.41).

## What to fork: one repository
Only https://github.com/SovereignWebsite/Site__Health__MyKneeScore. It is self-contained:
- the health check template's API is a frozen copy inside it (`site/api/v0/v0.8/`, checked against its manifest by `tests/api-pin.test.mjs`);
- the observability client is a frozen copy inside it (`site/js/sg-obs/v1.4.1/`);
- its CI (`.github/ci/`) is inside it; the signer check reads SovereignWebsite__IaC `team/keys.json` over its public address, so no fork of the IaC is needed;
- at run time the pages call only Google (sign-in, Drive, Sheets) and dev.send.sgraph.ai (visit counting, which sends nothing off the upstream host). Links to health-check.template, agents and vault sites are plain links.

## Steps for Dinis (things only you can do)
1. Fork: https://github.com/SovereignWebsite/Site__Health__MyKneeScore/fork. Owner: your personal GitHub account (not SovereignWebsite). Name: keep `Site__Health__MyKneeScore`. Keep "Copy the dev branch only" ticked (dev is upstream's default; the 40 review branches and main are not needed).
2. Actions: on the fork's Actions tab, press "I understand my workflows, go ahead and enable them" (GitHub turns workflows off on new forks).
3. Pages: fork Settings, Pages, Source: "GitHub Actions".
4. Address: the site uses root paths (`/js/...`, 371 of them), so it must be served at the root of a host, not at `<you>.github.io/Site__Health__MyKneeScore/`. Choose a host name you control (for example a subdomain of one of your domains), add a DNS CNAME record pointing it at `<your-username>.github.io`, then put it in Settings, Pages, Custom domain, and tick Enforce HTTPS. Tell me the address. (Fallback: rename the fork to `<your-username>.github.io`, only if that account has no user site yet.)
5. Let me in: install the Claude GitHub app on your personal account, "Only select repositories", the fork: https://github.com/apps/claude/installations/select_target (if Claude is not yet connected to that GitHub account: https://claude.ai/connect-github?org=6b8c0a31-693e-4da7-86fe-207516a497e3). Then say in this session "attach the fork" with its owner/name. I attach nothing before that.
6. Google sign-in (can wait): the upstream OAuth client is bound to https://mykneescore.health.sovereignweb.site, so the fork needs its own. Until it has one, the Drive panel stays hidden and the fork works like the original page (score shown, not saved). To make one: Google Cloud console, APIs and Services, Credentials, Create credentials, OAuth client ID, "Web application"; Authorised JavaScript origins: `https://<the fork's address>`; no redirect URIs (the site uses the token popup). Consent screen scopes: drive.file, drive.appdata, userinfo.email, userinfo.profile; enable the Drive and Sheets APIs. Give me the client ID (public by design; never send the client secret, it is not needed). Note: with drive.file and drive.appdata, results saved through the upstream site are not visible to a new client; moving them is a separate job (the article's own open question).
7. Visit counting: decide on or off. Its config lists only the upstream host, so on the fork it already sends nothing. My proposal: turn it off explicitly in the fork (`enabled: false`) and say so on the privacy page.

## What I do once the fork is attached
- First commit in the fork: only `site/keys/cl-8.mykneescore-fork.json` (the fork's signer check verifies that commit against that key alone).
- The fork's identity: `site/CNAME` and `config.js` origin to the new address, its own client id, canonical and Open Graph addresses, a "changed by" notice on each changed file (Apache 2.0) and credit (CC BY 4.0), a `FORK.md` saying where it came from and how it is kept current; upstream kept as a git remote.
- `bash tools/check.sh` before every push; reviews by cl-8.programme.dev (code) and cl-8.security (Semgrep), as upstream.
- Keeping current (the open source tax): one upstream release (tag) at a time, merged into the fork on a branch, conflicts resolved in favour of upstream except the fork's identity files, checks, review, then merge to dev.
- Personal health data never goes into Git or any file I write.
