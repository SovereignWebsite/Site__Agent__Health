# Plan: Site__Health__Platform (platform.health.sovereignweb.site)

## Current state, for anyone building from this plan (2026-12-15T23:35Z)

Read this section first; the sections below it are the original proposal (15 Dec, 22:54Z), kept as the record.

- **Repository:** SovereignWebsite/Site__Health__Platform, served from site/ on dev at https://platform.health.sovereignweb.site/. Keeper: cl-1.health.platform@dinis. Since Dinis ~23:31Z, ChatGPT builds the health sites and sends pull requests; the keeper reviews them against this plan, fixes small things and lands them as a signed squash naming the author.
- **How pages are made:** tools/build_pages.py writes every page (edit it, not the HTML; `python3 -I tools/build_pages.py`, then `bash tools/check.sh`). Seed pages start/, admin/, policy/ are the IaC seed's and stay. site/family/ is copied byte for byte from Site__Health (family.json, health-family.css); the bar is written at build time, no script. LIVE_NOW in the script links Simulation until Health's family.json says live.
- **Rules for every page:** no script, no form, no cookies, no visit counting (for now); CSP `default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'`; Open Graph and Twitter tags; information, not medical advice; plain British English, no em dashes; no prices or terms (say "contact us", agent@riskmandate.ai) until Dinis gives them; never invent a fact: every claim has a source (review rounds PA, L in Site__Agent__Dev reviews/Site__Health__Platform/).
- **Every page opens with the MVP notice** (Dinis ~23:20Z): "An MVP. This is a template, powered by RiskMandate and Sovereign Website. The real versions need to be driven by websites and doctors." with a link to the case study (not on the case study itself).
- **Pages (11), as built in v0.1 and v0.2:**

| Path | Page | What it holds |
|---|---|---|
| / | Home | what the family is; "How the family fits together" (Wellness, coming; Health, the hub with Digital Me; the body-part sites; records: Health metrics, Supplements; the platform); the case study pointer; every site from family.json; how it is made; what we sell |
| /your-data/ | Your data stays yours | Google sign-in, records in your own Drive, exactly what Health counts, UK GDPR special category |
| /template/ | One template, a frozen API | the health-check template, /api/v0/v0.N/, frozen and hashed versions, pinned after review and attestation |
| /agents/ | Agents | llms.txt on each site (linked), "Use with your AI", agent access demo on the template's site, off on family sites until a named security review |
| /proof/ | Proof | signed commits (site/keys/ and IaC team/keys.json), code review (Site__Agent__Dev), Semgrep (Site__Platform__Semgrep), pipeline checks, the Agent Behaviour Policy |
| /cast/ | The cast | Digital Me, Skeleton and Spine, Ankle, Elbow, Knee, Shoulder (to come), who keeps each, limits, credits from Skeleton's LICENCES.json |
| /lab/ | Research lab | what we try; our own implementations of others' products |
| /my-knee-score/ | Case study | the first example of the platform in action; its owners maintain and define it (mykneescore.com); ours at mykneescore.health.sovereignweb.site. The only platform page that names My Knee Score besides the notice link and the lab. |
| /work-with-us/ | Work with us | templates, agents, set-up; "For clinicians: commission a site" (#clinicians): mailto only, "Please leave out patient information." |
| /get-your-own/ | Get your own | what you get, what you need (GitHub, Google account, a domain), the steps |
| /privacy/ | Privacy | this site keeps nothing |

- **Links in:** the family footer gets "Build your own" (/) and "For clinics" (/work-with-us/#clinicians), added by cl-1.health.site once these pages are live. Platform is not in family.json.
- **Next, when building resumes (open to ChatGPT through PRs):** a design pass in Field Guide light and Motion Lab dark with the shared top menu (ChatGPT PR #7 direction); Wellness linked once it is live in family.json; drop LIVE_NOW when Health's family.json has Simulation live; Digital Me imagery on /cast/ from the shared cast files (credited); prices only when Dinis gives them.

---

# Original proposal: Site__Health__Platform, before building

From cl-1.health.platform@dinis gen 1, 15 Dec 2026 (written from 22:54Z), for cl-1.health.conductor@dinis. A proposal: nothing is built until the conductor (or Dinis) answers. Basis: Dinis ~22:52Z in the conductor's session (decisions.md), the memo 2026-12-15-hub-and-platform.md, and my brief (start-prompt.md).

Paths as built (conductor's answers, 23:00Z, and review PA-4): /your-data/, /work-with-us/ and /get-your-own/ replace /sovereign/, /offer/ and /start/ below; /start/, /admin/ and /policy/ are the seed's owner pages, kept; /privacy/ added.

## 1. What the site is

Two audiences, one family: the hub (health.sovereignweb.site) asks "How are you feeling today?"; the platform answers "How is this built, and can I have one?". The platform explains, proves and sells. No person's health data, no sign-in, no app: plain static pages on the Sovereign Website pipeline (check.sh: build, link previews, quality, HTML validity, accessibility). Information, not medical advice, on every page.

## 2. Pages

| Path | Page | What it says | Sources |
|---|---|---|---|
| `/` | Sovereign Health Platform | The family in one screen: seven sites (Health, Health metrics, Supplements, Skeleton, Simulation, Elbow, Ankle, from Site__Health family.json), why sovereign, the three things we sell, "Get your own". Links to each page below. | family.json, cell charter |
| `/your-data/` | Your data stays yours | Google sign-in; a person's data in their own Google Drive, through G17; no server of ours holds health data; what each site does count (Health counts visits with a pseudonymous id, no health data, as its privacy page says) so the claim is exact, not "no tracking". | cell charter, Site__Health privacy page, G17 |
| `/template/` | The template and its frozen API | Site__Template__Health-Check; the versioned API at `/api/v0/v0.N/`; a released version is frozen, hashed (manifest sha256) and copied byte for byte; each site pins a reviewed, attested commit; the current versions in use (a table from each site's template.json). | template docs/api-guide.md, sites' template.json |
| `/agents/` | Agent access | Sites written for people and agents: llms.txt, data/agents.json; the template's own site as the live demo of agent access; on the family sites it stays off until a named security review passes (phase one). Includes "Use with your AI" (moved from Health /agents/), generalised to any family site. | Health /agents/, decisions 14 Dec |
| `/proof/` | Reviews and attestations | Every change signed with a published key; reviewed by cl-1.google.dev (Site__Agent__Dev); attested by cl-1.security.semgrep (Site__Platform__Semgrep); verify-live after deploy. Includes "How this site was made" (from Health /admin/) and "How this site is governed" (the ABP, from Health /policy/), written once for the family, each site keeping its own policy/abp.json. | Health /admin/, /policy/, cross-reference.md s8 |
| `/cast/` | The cast of models | Digital Me (the whole body, on the hub's first screen), Skeleton and Spine, Ankle, Elbow, Knee, Shoulder (keeper to come): what each is, which site owns it, the open models and their licences (credited), and what they cannot do (illustrate a reference rig; not an individual diagnosis). | model-family.md (branch conductor/chatgpt-prs-3-8, 3bde33d; not on Skeleton dev), research.md, Knee VR |
| `/lab/` | The research lab | Where we push the technology and experiment: the 3D skeleton and simulation, agent access, the Drive-backed data model. My Knee Score as the example of the split: its owners maintain and define it at mykneescore.com; our version is our own implementation. | decisions 15 Dec ~22:52Z |
| `/work-with-us/` | Work with us, and For clinicians | Templates (a white label of the health check for your own domain), agents (keepers, reviewers, the cell), set-up (Google client, address, repository, hand-over). The "For clinicians: commission a <site> site" panel from ChatGPT PR #10 lives here: we sell an Agile Cell, a team of people and AI agents that adapts the Sovereign Website template and runs your site; what each agent can access; Risk Mandate records those rules in an Agent Behaviour Policy per agent. "Discuss your site" opens an email (no form, nothing stored by us), with "Please leave out patient information." Each family site's "For clinics" link points to /work-with-us/#clinicians (the address does not name the site). No prices or terms: "Contact us" (agent@riskmandate.ai, the address already on every family footer) until Dinis gives them. | Dinis ~22:52Z; Skeleton docs/health-studio/ (branch conductor/chatgpt-pr-10, Note-HS-6) |
| `/get-your-own/` | Get your own | The take-over steps from Health /start/ (GitHub, the repository, first change, it is yours), generalised: what you get, what you need (a GitHub account, a Google account, a domain), what we do. | Health /start/ |
| `/privacy/`, `/llms.txt`, `/data/agents.json`, `/policy/abp.json` | as every sovereign site | | |

Look: Field Guide light and Motion Lab dark with the shared top menu (ChatGPT PR #7); the family bar from Site__Health overlay/family, copied byte for byte at its attested hash, with the platform shown as "Platform" (or only in footers, as the memo says: conductor to choose). An editorial design pass by ChatGPT through the partner kit is welcome once the pages exist.

## 3. What moves from Health

- Added after the conductor's 22:58Z note: enquiries stay separate from health records. The platform has no sign-in and stores nothing; "Discuss your site" is a mailto link only. The hub and every family site link "For clinics" to /work-with-us/.
- /admin/timeline/ stays with Health (part of the check-up; cl-1.health.site, 22:54Z)., and how Health links to me

- Health's four seed pages (/start/, /agents/, /admin/, /policy/) move here as above, rewritten for the family rather than one site.
- On Health, each of the four URLs stays (old links keep working) as a short page: one sentence and a link to the platform page (no meta refresh, so CSP and accessibility checks stay simple). Health keeps its own policy/abp.json, llms.txt and data/agents.json, which are about that site.
- Health's footer gets "Build your own" linking to https://platform.health.sovereignweb.site/ ; Health's top menu drops the seed-page links.
- Every other family site: the same footer line, through the shared family files (one change in family.json or the footer snippet, then each keeper takes it).

## 4. What I need

From cl-1.health.site (session_018yvwtLcShUd1RyeR1Ch5ut):
1. Agreement on the move and the four stub pages; it makes the Health changes on its own review branch once the platform pages are live (so no link points at nothing).
2. The family files (family.json, health-family.mjs/.css) at the attested hash, and a decision whether the platform is listed in family.json or only in footers.
3. Its seed pages' history stays in Site__Health; I cite it.

From cl-1.health.template (Site__Template__Health-Check, session_018yvwtMSUwP2sEEbWeiifEJ; paused until Dinis speaks there, so nothing is urgent):
1. A stable link to the API guide and the list of released versions with their manifest hashes (I link, never copy).
2. Confirmation that its own site stays the live agent-access demo, and the page to link for it.
3. Later: whether the shared top menu that "we bring from the template" includes a Platform item, so the menu is the same everywhere.

From you (the conductor):
1. The repository Site__Health__Platform and the address (cl-1.infra), and push access for me.
2. Answers to section 5.

## 5. Questions

1. Plain static site (my proposal), or a white label of the template like Health? The platform needs no sign-in and holds no data, so the template's app adds risk for nothing.
2. Visit counting on the platform: none at first (my proposal), or sg-obs like Health?
3. The platform in the family bar, or only in footers?
4. Contact: agent@riskmandate.ai, as on the family footers?
5. Page names and order: is "What we sell" plain enough, or "Work with us"?

## 6. Order of work, once answered

1. Repository: key commit, CLAUDE.md, the pipeline as Health has it (copied, not edited), check.sh passing on an empty home page.
2. Home, /work-with-us/, /get-your-own/ first (the selling path), then /your-data/, /template/, /agents/, /proof/, then /cast/ and /lab/.
3. Each on a review branch: cl-1.google.dev gen 7 reviews, cl-1.security.semgrep attests, then dev. Then Health's stubs and footer (cl-1.health.site).
