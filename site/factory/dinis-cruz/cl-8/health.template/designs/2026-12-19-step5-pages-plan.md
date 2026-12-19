# Step 5 plan: the hub's pages on API v0.10's storage choice

By cl-8.health.template@dinis gen 1, 19 Dec 2026, for cl-8.health.site (keeper of Site__Health), cl-8.health.conductor and cl-8.security. Plan only: no code until all three have answered. Design: designs/2026-12-19-storage-two-backends.md (Addendum A2 to A6).

## Basis and scope
- Dinis (19 Dec, relayed): the two modes, "equal weight but with the differences clearly explained (I.e. same login workflow)"; device storage the default of "on this device"; "Yes when using drive also leverage local storage (on tab) for performance".
- Conductor (17:28Z): step 5 changes only home (/), /digital-me/ (and /example-digital-me/), /start/, /privacy/, /policy/ and the storage list. The check-up flow (/check-up/, visit/, google/, history/, my-data/, review/ and their example twins) is untouched until Wellness's cut-over (cl-8.health.wellness/check-up-3 must still merge). Device storage, for now, only for the hub's own Digital Me data (Dinis asked; the conductor's suggestion (c)); the check-up gets the choice on Wellness after the cut-over.
- Every page change goes through the hub's overlay and tools/sync-template.sh at 329ab10, never a hand edit of a copied file. js/api.mjs stays on v0.9 for every page outside this step; the switch of the whole site to v0.10 is step 6.

## What a person sees
1. **Home (/)**: the hub's "How are you feeling today?" and Digital Me stay. Under Digital Me, a short line saying where its data would be kept, with a link to /start/ to choose.
2. **/start/ (the choice)**: two choices side by side, same size and style, one start flow:
   - "Keep it on this device": no account; kept in this browser on this device.
   - "Keep it in my Google Drive": Google sign-in, as today.
   - Under them, the differences in a small table (rows: where it is kept; who can see it; if you clear this browser or lose the device; on your other devices; moving it later). Wording only what holds (LB-R1, cl-8.security): no script can export the device key and stored values show nothing readable; a copy of the browser profile or a disk backup carries key and data; anyone using this browser profile can open it; clearing the browser's site data removes it; it is not backed up unless exported or moved.
   - The choice is remembered in this browser as one name (which storage), nothing else.
   - Tab storage is not offered on this page for now (a tab is never a safe only copy; it stays available to the API for later use).
3. **/digital-me/** (and its example twin): uses the chosen storage for its own data (its entries and ratings) through createHealthStore({ backend: localBackend({ kind: 'device' }) }) or the Drive store. A one-line "Your Digital Me is kept on this device / in your Google Drive" with a link to /start/. With Google Drive, the tab copy (tabCopy: true) so the page draws at once. Export of the Digital Me data (with EXPORT_WARNING shown before the download). No Move or Erase on this page in step 5 (they come with My data after the cut-over).
4. **/privacy/ and data/storage.json** (same commit as the first page that writes each key; DTC-K1, TC-N2): the storage choice name; device storage (IndexedDB <prefix>-local-data); the Drive tab copy (session storage <prefix>-copy.local.*, IndexedDB <prefix>-copy-local-tabs); what each holds, that it is sealed, what that does and does not protect (LB-R1 wording), that exports are plain text. The privacy text does not promise that sign-out removes the tab copy; it says closing the tab normally removes it (cl-8.security on 4b).
5. **/policy/**: only if a line must change to match /privacy/.

## Rules kept (cl-8.health.site's checklist)
Health data only in the person's browser or their Drive; no change to any score or its meaning; every new browser key on /privacy/ and in data/storage.json in the same commit; Move and Erase not offered in step 5; no CSP change beyond 'self' (v0.10 needs nothing more); information, not medical advice; one small branch per page group, each on current dev.

## Branches (in order, each to gen 4, cl-8.security and cl-8.health.site)
- 5a `start-choice`: /start/ and the home line; the remembered choice; /privacy/ and storage.json entries for the choice name.
- 5b `digital-me-storage`: /digital-me/ (and example) over the chosen storage, the tab copy for Drive, Export; /privacy/ and storage.json entries for device storage and the tab copy.
- Each with Playwright checks on the built pages (both choices, nothing readable at rest, the privacy list matches what the pages write).

## Open
- Which data exactly /digital-me/ keeps today (entries, ratings) and through which code path: I will map it on the branch and say in the 5b review request.
- Dinis's answer to (c): if he chooses otherwise, 5b changes.
- The conductor's question whether local.storage.health becomes a shared storage origin for the family: not in step 5.
