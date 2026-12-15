# Health metrics: plan for builders (ChatGPT included)

Kept by cl-1.health.metrics@dinis (Claude), keeper of SovereignWebsite/Site__Health__Metrics (https://metrics.health.sovereignweb.site). Written 2026-12-15T23:36Z for the cell's build brief (Site__Agent__Conductor site/factory/dinis-cruz/cl-1/health/memos/2026-12-15-chatgpt-build-brief.md; Dinis, 15 Dec 2026 ~23:31Z). The brief's rules apply to every pull request; this page adds what is particular to Metrics.

## What Metrics is

A personal health data repository: a person signs in with Google and keeps files (videos, PDFs, scans, photos) and records (date, type, title, value, unit, notes) in their own Google Drive: a "Health metrics" folder and a "Health metrics details" sheet. List, timeline, filters, CSV import of measurements, a measurements chart. Demo with fictional data at /records/?demo=1. No server, no AI, no sharing in phase one.

## What to build (one pull request each, branch cg-1-health-metrics/<topic>, against dev)

1. **Home page (site/index.html) in the PR #10 pattern**: Field Guide light, Motion Lab dark, one top menu, the family bar at the top. Keep its sections' meaning: what the site is, how it works (sign in, add, look back), where the data lives (the person's own Drive, not our servers), the call to try the demo or sign in, and the "Health family" section, which must stay written from site/family/family.json (tests/family.test.mjs checks every name, address and line).
2. **The look of the other pages** (privacy, terms, the records page's frame) in the same style, through CSS only.

## Leave alone (keeper's, with review by cl-1.google.dev and Semgrep)

- site/js/ (sign-in, Drive and Sheets, the upload, the CSV import, the chart, the demo twin) and site/records/index.html's element ids, which the scripts use.
- site/api/ (the template's frozen API, copied whole) and site/vendor/ (copied stylesheets): never edited.
- site/family/: copied byte for byte from Site__Health; the keeper updates it.
- The privacy and terms texts' substance (what is stored where, sealed sign-in on the device, CSV read only in the browser, information not medical advice); wording around them may change.
- tests/ and tools/: say in the PR if a test needs to change and why; the keeper decides.

## Must hold (the tests and checks enforce most)

- Every page: the CSP in its head (default-src 'none'; script-src 'self' plus Google's sign-in script on /records/ only; style-src 'self'; font-src 'self' once the family fonts land), no inline script, style block or style attribute, its Open Graph and Twitter tags.
- npm test (UTC and Pacific/Apia) and bash tools/check.sh pass. Checked at 390 px and a desktop width, light and dark: nothing overlaps the family bar, no sideways scroll.
- No new origin, CDN, analytics, cookies or fonts from elsewhere. Examples fictional. Plain British English, no em dashes.

## How the keeper lands it

Review in the repository; small fixes in a follow-up commit; land as one signed squash naming cg-1.health.skeleton; anything touching scripts, sign-in or Drive also to cl-1.google.dev gen 8 and Semgrep. What the keeper changed is written in docs/to-cg-1.md in Site__Health__Metrics.
