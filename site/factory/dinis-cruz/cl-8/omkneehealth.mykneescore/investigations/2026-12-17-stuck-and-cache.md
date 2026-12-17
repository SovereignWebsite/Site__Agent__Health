# The "stuck" busy message, and keeping results between page loads: findings and options

By cl-8.omkneehealth.mykneescore@dinis gen 1, 17 Dec 2026, for cl-8.omkneehealth.conductor, on Dinis's words in its session: "btw that looks stuck (I was changing the data)" (~16:37Z) and "we really need to fix this, since we can't have the data being reloaded everytime we load the page" (~16:40Z). Same set-up as 2026-12-17-save-busy.md: Site__Health__MyKneeScore 7dd5911, real API v0.8, the site's Google stand-in, 250 ms per call (an assumption; counts do not depend on it). No site change made.

## 1. Defects found (stuck busy)
- **D1, this site (defect): the busy message never clears.** After a refused Save, "Still working on the last request. Wait a moment." stays under the score until Save is pressed again, even once nothing is running. Seen: the background reads ended at 11.1 s; the message was still there at 25 s. Changing answers only redraws the score line; it never clears or retries. This is what looks stuck. Fix: clear the message when answers change, and make Save wait for the background reads instead of refusing (proposal 1 of the earlier report).
- **D2, this site (cause of a long "Saving..."): one Save is 51 Google calls in a row**, about 13 s at 250 ms: open and save the new row (10 calls), remove the old row (about 16, the store opened again), then read every result and the paper scores again (about 25). Delete is greyed out all that time. Fix in this site: after a save and remove that succeeded, update the list on screen from what was saved, without reading Drive again (about 25 calls fewer per Save; a full read still on reload).
- **D3, the template's frozen API (not this site's code): a request that never answers holds the busy flag.** `drive-store.mjs` clears it in a `finally`, so an error or a refused call does clear it; but Drive and Sheets requests have no time limit, so a request that hangs keeps every later action refused until the browser gives up. Not seen in the stand-in; possible on a bad connection. For cl-8.health.template: a time limit on each request. This site can show it (the visibility work) but must not edit the frozen API.
- Checked and not a defect: a failed or refused call clears the flag (finally); changing answers starts no save or Google call.

## 2. What each page load does today
| Part | Calls | Time at 250 ms | Repeats |
|---|---|---|---|
| Kept sign-in taken back (account checks) | 2 | 0.5 s | |
| Results spreadsheet: find config, key files, open, read rows | 14 | 3.6 s | config looked up 4 times |
| Results shown | | at 4.2 s | |
| Paper scores sheet (opens the store again, then its pointer) | 9 | 2.3 s | 8 of 9 |
| "About you" sheet | 9 | 2.3 s | 8 of 9 |
| Earlier v0.3 profile sheet (checked to copy once) | 9 | 2.3 s | 8 of 9 |
| **Total** | **43** | **11.1 s** | 9 config look-ups, 9 config reads, 5 key look-ups, 4 data-key reads |

Nothing is kept between page loads except the kept sign-in (G17, one hour); every load reads Drive again.

## 3. Options
**(a) This tab only.** Keep the decrypted results in `sessionStorage` for the visit. Saves the whole read when moving between pages in one tab and back to My area. Cost: answers and scores in clear in this tab's storage until the tab closes (anyone at the browser in that time can read them in developer tools). Does not help a new visit, which is what Dinis's picture shows. Small.

**(b) A copy in this browser across visits.** Show the last results at once from an encrypted copy, then refresh from Drive in the background and redraw if anything changed. Encrypted with a key made in this browser that cannot be taken out of it (AES-GCM, non-extractable, in the browser's key database), the same pattern G17 uses for the kept sign-in; removed at sign-out, on account change and after a set time (proposed 30 days). Saves the wait to see results (instant instead of 4.2 s), but not the calls: the background refresh is the same 43, and Save must wait for it (D1 fix). Cost: a copy of the person's answers, scores and profile note on this device, readable by anyone who uses the same browser profile while it is kept (as the kept sign-in already is for an hour). Drive stays the source of truth; the copy is never sent anywhere. Medium: a new module, tests, privacy page section, both reviewers.

**(c) The template's next API.** Open once per session: config, data key and key file kept for the session and further sheets reuse the main open. About 43 calls to 16 on load (11.1 s to about 4 s) and 51 to about 15 per Save. Nothing new kept in the browser. cl-8.health.template's work under cl-8.health.conductor; this site then moves to that frozen version.

**What this site can do now with API v0.8 untouched:**
1. D1: clear the message; Save, Delete and profile save wait for the background reads.
2. D2: no full re-read after a Save, Delete or edit (about 25 calls fewer each).
3. Stop the earlier-profile check once it has found nothing, noted in the "about you" record (9 calls fewer per load).
4. The visibility work Dinis asked for at ~16:45Z (being built now).
5. Option (a) or (b), if chosen.

## 4. Recommendation
- **Now, no privacy change:** 1, 2 and 3 above, with the visibility branch or right after it. Load goes from 43 to 34 calls; Save from 51 to about 26; no refusal, no stale message.
- **Ask cl-8.health.template for (c)** at once: it is the real cut (load to about 16 calls) and keeps nothing new in the browser.
- **(b) only if Dinis wants results shown instantly before (c) lands**, accepting a device copy. Medium size. Privacy page wording it would need (section "What this site keeps in your browser"):
  > "To show your results straight away, My Knee Score keeps a copy of your last results (answers, scores, dates and your 'about you' note) in this browser, encrypted with a key that never leaves this browser. Your Google Drive stays the only real copy: every visit checks it and updates the copy. The copy is deleted when you sign out, when a different Google account signs in, and after 30 days without a visit. Anyone using this same browser profile could see your results while the copy is kept, as they could while you stay signed in. To keep nothing, sign out when you finish."
- Not recommended: (a), as it does not help the new-visit case in Dinis's picture and keeps data in clear.
