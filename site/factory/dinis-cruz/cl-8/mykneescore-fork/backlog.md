# Backlog: Dinis's personal changes to his fork (from his message in this session, 17 Dec 2026 ~17:05Z)

All fork-only: built in site/fork/ (pages) and fork/ (build), upstream pages untouched; results stay in his browser and Drive.

| # | Item (Dinis's words, condensed) | State |
|---|---|---|
| F1 | "an easy way to move between the fork and the original one... a toggle" | live 3482509: fork bar, same page on the original |
| F2 | "capture the differences and even document the changes" | live 3482509: site/fork/index.html What differs (FB-R1 wording next) |
| F3 | "all the questions in one go... operate on a delta": every question on one page, preset to the last answers, change only what moved; calibration and consistency with yourself; "show a story of my changes" | built a8f0788 (in review): site/fork/check-in.html |
| F4 | "I don't need to enter my age every time": profile kept and shown, not asked again | built a8f0788: details shown, link to change |
| F5 | new data points: "that scale from 0 to 10" from the main health site (Site__Health B18: 0 to 2 weakness, 3 to 6 stiffness, 7 to 10 pain; Dinis recalled the first band as discomfort) | built a8f0788: Dinis chose discomfort/stiffness/pain, both knees; sheet 'kneescale' |
| F6 | personas: "test multiple users" | next: within one Google account (Dinis), own spreadsheets per persona |
| F7 | "remove from the top navigation the stuff that's not relevant to me" | built a8f0788: Female Knee Score, Paediatrics, Advanced scores left out (fork.json menu_hide) |
| F8 | "all those sort of debug modes on here" | partly: Debug link in the bar; more once he says which |

Rule (Dinis, 17 Dec 2026): "the customisations need to be 100% reversible with that toggle": built as the Customisations switch, branch toggle 5168894 (in review).
