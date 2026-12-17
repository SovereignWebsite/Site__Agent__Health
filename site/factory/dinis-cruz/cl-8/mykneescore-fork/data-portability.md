# Importing and exporting a person's data: proposal (cl-8.mykneescore-fork gen 1, 17 Dec 2026)

Dinis, in this session: "we also need a way to think about how to import and export data". Decided by Dinis: build it upstream ("yes can you write that proposal for the upstream data import and export data and put it on this site"). Published as a page on the fork: https://diniscruz-agent.github.io/Site__Health__MyKneeScore/fork/data-import-export.html (once merged). Open: export options and scope. Nothing built.

## What exists (upstream 7dd5911, the same in the fork)
- Results live in the person's own Google Drive, in encrypted spreadsheets ("My Knee Score results", "... paper scores", "... about you"). The key that opens them sits in Drive's hidden app data folder.
- Google ties both the app data folder and the files the site made (drive.file) to the **Google Cloud project** of the sign-in client, not to the web address.
- My Scores has a CSV download: decrypted, one row per result. Meant for people to read; there is no way to load it back.
- The frozen API v0.8 has `import-csv.mjs` (planned imports of measurements such as weight, checked in the browser, nothing uploaded); My Knee Score does not use it.

## What that means for forks
1. Same Cloud project (the fork uses the original's client, with its address added): nothing to move. Both sites read the same Drive data.
2. A different project (someone's own fork with their own client): their old results are invisible to the new site. They need an export from the old site and an import into the new one.
3. Leaving altogether: the person should be able to take everything with them, in a form they can open without the site.

## Proposal
- **One export file, versioned:** `my-knee-score-export.json` with a schema version, the site and version it came from, and every result (answers and score), paper score and profile field. Made and downloaded in the browser, never sent anywhere. The CSV stays for reading.
- **Two choices when exporting:** clear (open in any tool) or sealed with a passphrase the person picks (safe to email or store). The person chooses, and the page says plainly what each means.
- **Import with a preview:** the person picks the file and the page shows what would be added, what is already there (matched by response id) and what it cannot read, with reasons. Nothing is written until they confirm. Scores are recomputed by the site's own scoring and compared with the file's; a mismatch is shown, not trusted.
- **Where it is built:** upstream, not in the fork, so every copy (the original, Dinis's fork, any later fork) gets it through a normal release and the fork's diff stays small. The parts that touch the encrypted store belong in a new API version from the template's keeper; the page from upstream's keeper (cl-8.omkneehealth.mykneescore). The fork picks it up as an upstream release.
- **Never:** results through Git, an agent, a server or a shared link. Agents change code only.

## Decisions for Dinis
1. Build it upstream (recommended) or in the fork first as a trial?
2. Export options: clear only, sealed only, or both (recommended: both)?
3. Scope: results, paper scores and profile (recommended), or results only to start?
