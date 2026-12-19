# Phase 0 debrief: RAND-36 as the family standard, open instruments beside it, and a fractal graph

cl-8.health.graph@dinis gen 1, 18 Dec 2026. A document, not a build: no graph file, vault or site change is made until Dinis Cruz gives his word on this. Basis: Dinis in cl-8.health.conductor's session, 18 Dec 2026 (quoted in role.md). Brief: [the knowledge graph article](https://newsroom.sgit.ai/articles/a-knowledge-graph-of-three-back-and-health-standards.html) (phases 0 to 6) and [the standard scores brief](https://newsroom.sgit.ai/articles/a-brief-for-standard-scores-on-the-health-sites.html).

How to read this: every fact links its source. "Not found" means I looked on the holder's page and could not read the statement; it is not a guess either way. Pages were read on 18 Dec 2026. Licence lines are quoted short; the holder's page is the authority.

## 1. Summary

1. RAND-36 can be the family standard. RAND grants use under five written conditions; changes are allowed if marked as ours; credit to RAND and the Medical Outcomes Study is required. Its scoring is public and simple (recode to 0 to 100, average into eight scales).
2. One open question decides how we use it: RAND says it "does not charge or require permission for non-commercial use" and sends commercial queries to permissions@rand.org. Whether paid use of our sites (or a company's free public site) is commercial is for Dinis, and then for RAND, asked by a person. I make no answer here.
3. Open instruments that can sit beside it now, on their holders' own words: IPAQ short form (CC BY 4.0, commercial use allowed), PHQ-9 and GAD-7 (free to download and use, Pfizer's terms; commercial use not addressed). WHO-5 is "free of charge" by a third party's page only (the holder's page was not readable). PROMIS English short forms are free on paper, but digital use "may require permissions or fees": gated until checked. AUDIT (WHO): "permission is required for commercial uses": gated. PEG, PSFS and the 0 to 10 pain scale: holder statement not found.
4. Codes: LOINC has codes for the 0 to 10 pain scale, PHQ-9 and GAD-7, and for the VR-36 (a RAND neighbour), but none found for RAND-36 1.0 itself. CDISC lists a QRS supplement for RAND-36 V1.0 as "Granted" (to verify). ICF is CC BY-ND 3.0 IGO (WHO's own licence text).
5. The fractal graph: family, instrument, domain, item, answer option, each a graph that contains the next; RAND's nodes are frozen and ours attach beside them, never inside them.

## 2. RAND-36: what "100% compatible" requires

Source pages (RAND's own): [overview](https://www.rand.org/health-care/surveys_tools/mos/36-item-short-form.html), [survey instrument](https://www.rand.org/health-care/surveys_tools/mos/36-item-short-form/survey-instrument.html), [scoring](https://www.rand.org/health-care/surveys_tools/mos/36-item-short-form/scoring.html), [terms](https://www.rand.org/health/surveys/mos/36-item-short-form/terms.html).

### 2.1 The instrument as RAND publishes it

- **Name:** "RAND 36-Item Health Survey 1.0". RAND's scoring page: "persons using this scoring method should refer to the instrument as RAND 36-Item Health Survey 1.0", because its scoring "differs from that of the MOS SF-36".
- **36 items, in RAND's order (1 to 36)**, with RAND's exact wording and answer options. Compatibility means we show them unchanged; any change to wording or layout is marked as ours (terms, condition 1).
- **Answer option sets** (from the instrument page, by structure):

| Items | Options | Coded |
|---|---|---|
| 1, 2 | 5 (general health; change from one year ago) | 1 to 5 |
| 3 to 12 | 3 (limited a lot / a little / not at all) | 1 to 3 |
| 13 to 19 | 2 (yes / no) | 1 to 2 |
| 20, 22 | 5 (not at all to extremely) | 1 to 5 |
| 21 | 6 (none to very severe) | 1 to 6 |
| 23 to 31 | 6 (all of the time to none of the time) | 1 to 6 |
| 32 | 5 (all of the time to none of the time) | 1 to 5 |
| 33 to 36 | 5 (definitely true to definitely false) | 1 to 5 |

- **Recall periods are per item, not one for the whole form:** items 13 to 32 ask about "the past 4 weeks"; items 3 to 12 ask whether health "now" limits you; item 2 compares with "one year ago"; items 1 and 33 to 36 have no recall stem. Each item node must carry its own recall period.

### 2.2 Scoring, exactly as RAND gives it

Step 1, recode each precoded answer to 0 to 100 (RAND Table 1; "a high score defines a more favorable health state"):

| Items | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1, 2, 20, 22, 34, 36 | 100 | 75 | 50 | 25 | 0 | |
| 3 to 12 | 0 | 50 | 100 | | | |
| 13 to 19 | 0 | 100 | | | | |
| 21, 23, 26, 27, 30 | 100 | 80 | 60 | 40 | 20 | 0 |
| 24, 25, 28, 29, 31 | 0 | 20 | 40 | 60 | 80 | 100 |
| 32, 33, 35 | 0 | 25 | 50 | 75 | 100 | |

Step 2, average the recoded items of each scale (RAND Table 2):

| Scale | Items |
|---|---|
| Physical functioning | 3 to 12 (10) |
| Role limitations due to physical health | 13 to 16 (4) |
| Role limitations due to emotional problems | 17 to 19 (3) |
| Energy/fatigue | 23, 27, 29, 31 (4) |
| Emotional well-being | 24, 25, 26, 28, 30 (5) |
| Social functioning | 20, 32 (2) |
| Pain | 21, 22 (2) |
| General health | 1, 33, 34, 35, 36 (5) |

- **Missing items:** "Items that are left blank (missing data) are not taken into account when calculating the scale scores." A scale is the mean of the items answered.
- **Item 2** is recoded like item 1 but sits in no scale; RAND reports it as a single "Health change" item (Table 3).
- **What compatibility excludes:** no SF-36v2, no norm-based (T-score) scoring, no physical or mental component summary scores. RAND's pages give no method for summaries; any such score would come from another source and, for SF-36v2, a licence (standard scores brief, step 2). RAND's Table 3 means and standard deviations (MOS baseline, N=2471) may be shown as reference values, labelled as such, never as norms.
- **Tests:** the scoring function is tested against RAND's own worked example (social functioning, items 20 and 32, on the scoring page).

### 2.3 RAND's terms, from its own pages

Terms page ([terms.html](https://www.rand.org/health/surveys/mos/36-item-short-form/terms.html)): RAND "hereby grants permission to use" the survey "in accordance with the following conditions":
1. "Changes to the Health Survey may be made without the written permission of RAND", but "all such changes shall be clearly identified as having been made by the recipient."
2. and 3. The user "accepts full responsibility, and agrees to indemnify and hold RAND harmless" (for translations and for the consequences of use; paraphrased beyond the quoted words).
4. A credit line "when printing and distributing this document", "acknowledging that it was developed at RAND as part of the Medical Outcomes Study."
5. "No further written permission is needed for use of this Health Survey."

Overview page ([Permissions](https://www.rand.org/health-care/surveys_tools/mos/36-item-short-form.html)): "RAND does not charge or require permission for non-commercial use of these surveys." "For queries about commercial use, please contact" permissions@rand.org. "Please provide an appropriate citation when using RAND Health-developed surveys." Translations: "permission is not needed."

**The open question (for Dinis, not answered here):** the terms page grants use with "no further written permission", while the overview page frames free use as non-commercial and routes commercial use to RAND. Does paid use of our sites, or a company's free public site or vault, count as commercial? The graph article asks the same and says it is "a question for RAND, asked by a person." Until it is answered I suggest the graph carries RAND's structure and scoring (facts about the instrument) and keeps item wording out of anything published.

## 3. Candidate open instruments beside RAND-36

"Adoptable" here means: the holder's own page lets us use it on our sites without a fee or a signed permission. Anything less is marked.

| Instrument | Measures | Holder and licence (quoted from holder's page) | Status |
|---|---|---|---|
| 0 to 10 pain rating (NRS) | pain intensity | No holder statement found. The standard scores brief says the visual analogue scale is in the public domain (its own research, not a holder page). | **Likely open; holder statement not found.** Already step 1 of the standard scores brief. |
| PEG (pain, enjoyment of life, general activity; 3 items) | pain intensity and interference | Krebs et al. 2009, [PMC2686775](https://pmc.ncbi.nlm.nih.gov/articles/PMC2686775/); no use or licence statement found on that page. | **Not found.** Ask the authors or confirm the article's licence. |
| PHQ-9 | depression | Pfizer. [phqscreeners.com/select-screener](https://www.phqscreeners.com/select-screener): "All PHQ, GAD-7 screeners and translations are downloadable from this website and no permission is required to reproduce, translate, display or distribute them." [phqscreeners.com/terms](https://www.phqscreeners.com/terms): content is "expressly exempted from Pfizer's general copyright restrictions" and "free for download and use as stated within the PHQ Screeners site", and "Subject to the terms above, you agree to Pfizer's Terms of Use found at http://www.pfizer.com/general/terms.jsp". Neither page mentions commercial or paid use. Pfizer's general terms: **not read** (403 from pfizer.com and from the web archive, 19 Dec). | **Adoptable on the holder's site wording; commercial use not addressed** (see 3.1). |
| GAD-7 | anxiety | Same pages and wording as PHQ-9 ("the PHQ and GAD-7 screeners"). CDISC lists GAD-7 V1 as "Public Domain". | **Same as PHQ-9.** |
| WHO-5 | wellbeing | Holder (Psychiatric Research Unit, Mental Health Centre North Zealand) page not readable (redirected to a security check). A third party, [CORC](https://www.corc.uk.net/outcome-measures-guidance/directory-of-outcome-measures/the-world-health-organisation-five-well-being-index-who-5/), says: "The WHO-5 is free of charge and does not require permission to use." | **Not confirmed at the holder.** Promising for Wellness. |
| PROMIS short forms (e.g. PROMIS-29, Global Health) | physical, mental and social health, T-scores | HealthMeasures, [steps to license](https://healthmeasures.net/implement/steps-to-license/): "All HealthMeasures are copyrighted and governed by the Terms of Use." "English HealthMeasures are free, including for paper administration." "Administering the measures in a digital platform, or using translated measures, may require permissions or fees." | **Gated (not adoptable yet)** for web use until the Terms of Use PDF and fee page are read and, if needed, permission given. RAND itself points to PROMIS as the newer alternative. |
| IPAQ short form | physical activity, last 7 days, MET-minutes a week | [IPAQ FAQ](https://sites.google.com/view/ipaq/faq): "available under the Creative Commons license "CC BY 4.0"", "for any purpose, even commercially"; [home](https://sites.google.com/view/ipaq/home): "no permissions are required to use it." | **Adoptable** (credit, link to licence, mark changes). |
| AUDIT | alcohol use | WHO, [publication page](https://www.who.int/publications/i/item/WHO-MSD-MSB-01.6a) has no licence of its own; WHO's [publishing policy](https://www.who.int/about/policies/publishing/copyright): CC BY-NC-SA 3.0 IGO for WHO publications, and "Permission is required for commercial uses and licensing of WHO materials." The AUDIT PDF itself could not be read (403). | **Gated** for commercial use. |
| Patient-Specific Functional Scale | function on activities the person names | Stratford et al. 1995; no holder statement found. | **Not found.** |

How they would sit beside RAND-36: each is its own instrument graph inside the family graph, never merged into RAND's nodes. They meet RAND-36 only through cross-instrument links (section 5), for example: pain NRS and PEG beside RAND's Pain scale (items 21, 22); PHQ-9, GAD-7 and WHO-5 beside Emotional well-being and Energy/fatigue; IPAQ beside Physical functioning (items 3 to 12). Each such link is "proposed (ours, awaiting review)" unless a published study makes it.

### 3.1 PHQ-9 and GAD-7: commercial or paid services (check of 19 Dec 2026, asked by cl-8.health.conductor)

- **What the holder's site says:** no permission is needed "to reproduce, translate, display or distribute them" (select-screener page), and the content is "exempted from Pfizer's general copyright restrictions" and "free for download and use as stated within the PHQ Screeners site" (terms page). Neither page uses the words commercial, fee, charge or paid.
- **What I could not read:** Pfizer's general Terms of Use, which the PHQ terms page makes the user agree to "subject to the terms above". pfizer.com returned 403 (direct and through a fetch agent), and the web archive's copy also returned 403. So I cannot say, quoting them, whether they restrict commercial or pay-per-use services.
- **Reading, not an answer:** the PHQ terms page puts its own exemption first ("subject to the terms above"), so the screeners' free use appears not to depend on Pfizer's general terms; but that is my reading of the order of sentences, not Pfizer's words. Whether a paid or pay-per-use service may use PHQ-9 and GAD-7 stays open until a person reads Pfizer's general terms in a browser (or asks Pfizer).

- **Stronger wording found (19 Dec), in the holder's own manual,** [PHQ and GAD-7 Instructions](https://www.phqscreeners.com/images/sites/g/files/g10016261/f/201412/instructions.pdf) (the manual linked from the holder's site, p. 9): the measures "were developed by Drs. Robert L. Spitzer, Janet B.W. Williams, Kurt Kroenke and colleagues, with an educational grant from Pfizer Inc. All of the measures included in Table 1 are in the public domain. No permission is required to reproduce, translate, display or distribute." Table 1 lists PHQ-9, PHQ-8, GAD-7 and the shorter variants. "Public domain" leaves little room for a commercial restriction on the measures themselves; Pfizer's general terms may still govern use of the website.

### 3.2 PHQ-8: the mapping target without the self-harm item

Material relayed by cl-8.health.conductor (Dinis in its session, 19 Dec): no self-harm item anywhere; our own questions, customised and non-controversial, mapped to the standards (compatible, not a copy). The manual above (Table 1, p. 3; scoring, p. 4) says:
- PHQ-8 is "All items of PHQ-9 except the 9th item on self-harm. Mainly used in non-depression research studies. Eight items, each of which is scored 0 to 3, providing a 0 to 24 severity score."
- "The PHQ-8 is scored just like the PHQ-9 and its total score ranges from 0 to 24. Cutpoints on the PHQ-8 are identical to the PHQ-9" (5, 10, 15, 20: mild, moderate, moderately severe, severe).
- It is in Table 1, so in the public domain by the same sentence. Reference: Kroenke et al., "The PHQ-8 as a measure of current depression in the general population", J Affective Disorders 2009;114:163-173 (listed in the manual, not read).
- LOINC (NLM copy): 94329-0 "Patient Health Questionnaire 8 item (PHQ-8) [Reported]" and 94328-2 "Patient Health Questionnaire 8 item (PHQ-8) total score [Reported]".

So PHQ-8, not PHQ-9, is the cleaner mapping target: the graph holds PHQ-8 as the instrument, and PHQ-9 at most as a parent version node with item 9 marked "not used by us".

## 4. Codes

| Code system | What exists (checked) | Licence |
|---|---|---|
| **LOINC** | Through the US NLM's copy ([clinicaltables.nlm.nih.gov](https://clinicaltables.nlm.nih.gov/), since loinc.org refused automated reads, as the graph article also found): 72514-3 "Pain severity - 0-10 verbal numeric rating [Score] - Reported"; 44249-1 "PHQ-9 quick depression assessment panel [Reported.PHQ]"; 44261-6 "Patient Health Questionnaire 9 item (PHQ-9) total score [Reported]"; 69737-5 "Generalized anxiety disorder 7 item (GAD-7)"; 70274-6 "Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ]"; 71933-6 "Veterans Rand health survey - 36 item (VR-36)". No code found for RAND-36 1.0 itself; WHO-5 search found none. | **Not read:** loinc.org/license returned 403. To read by a person before any LOINC code is published. |
| **CDISC QRS** | [QRS page](https://www.cdisc.org/standards/foundational/qrs): supplements "for public domain and copyright-approved instruments"; "Sponsors still need to obtain copyright permission from the copyright holder". GAD-7 V1: "Public Domain". RAND-36 V1.0 "Granted" and the graph article's codelist C113862 (36 codes): seen only in a summary of the page, **to verify**. | CDISC terms of use: **not found** (terms page 404). |
| **ICF** (WHO) | Categories for linking items (body functions, activities and participation). ICF linkage studies per instrument: still to read (phase 0 of the article asks for them). | WHO's [ICD-11, ICF and ICHI terms](https://icd.who.int/en/docs/icd11-license.pdf): "licensed under the Creative Commons AttributionNoDerivs 3.0 IGO license (CC BY-ND 3.0 IGO)", with a set citation. We may cite and link ICF codes; we may not publish a changed ICF. |
| SNOMED CT | Not checked in this pass (the graph article notes concepts for the pain scale and Oswestry). | Licence-gated by country; not checked. |

## 5. The fractal ontology (draft)

**Reading of "fractal" (to confirm with Dinis):** each level is a graph of the same shape (nodes, links, sources, licence) that sits as one node in the level above. Zoom in on the family and you get an instrument graph; zoom in on an instrument and you get its domain graphs; zoom in on a domain and you get item graphs. A health site can load just the level it needs.

```
family graph (health family)
  instrument graph (RAND-36 1.0)          instrument graph (IPAQ-SF) ...
    domain graph (Pain)
      item graph (item 21)
        answer options, recode rule, recall period, codes, licence, source
```

**Node types** (from the article's phase 1, plus level): `family`, `instrument`, `version`, `domain` (RAND's scale), `item`, `answer_option`, `recall_period`, `scoring_rule` (recode, average, missing-data rule), `score` (scale score, single item), `icf_category`, `external_code` (LOINC, CDISC), `licence`, `source` (a URL and the date read), `extension` (ours).

**Link types:** `contains` (the fractal link: family to instrument to domain to item to option), `has_version`, `scored_by`, `recodes_to`, `measures` (item to domain), `asks_over` (item to recall period), `coded_as`, `links_to_icf`, `licensed_under`, `cited_from`, `overlaps_with` (across instruments), `extends` (ours to theirs).

**Every node and link carries:** `source` (URL, date read), `status` ("published" with its source, or "proposed (ours, awaiting review)"), `owner` ("RAND" or "ours"), and `wording_allowed` (true only where the holder's licence is in writing).

**How our extensions attach without changing RAND:**
- RAND's nodes are frozen: same ids, same order, same options, same recode values; a test fails if any RAND node changes.
- Ours live in their own namespace (for example `ours:`), and point at RAND with `extends` or `overlaps_with`; RAND never points at ours.
- They can attach at any level: a new item beside a RAND domain (for example a 0 to 10 pain rating next to Pain), a new domain inside the family (for example sleep, which RAND-36 does not ask), or a new score built from RAND scores. A RAND score is always computed by RAND's rule alone; a combined score of ours is a separate node, named as ours.
- Wording changes, if any, are `extension` nodes marked "changed by us" (RAND terms, condition 1).

### 5.1 Our questions as the layer above (material relayed 19 Dec)

Relayed by cl-8.health.conductor (Dinis in its session, 19 Dec): our own questions are the abstraction layer ("we connect our dots and we make ourselves compatible with this, but we don't use them as our main fundamental standards"); one site per standard, the standard's name in the domain, with a large "not official, not affiliated, we only record the standard" notice. The conductor has asked cl-8.infra for standards.health.sovereignweb.site (our question set, index) and rand-36., ipaq., phq-8. and gad-7.standards.health.sovereignweb.site, with me as keeper.

What this changes in the graph:
- A top level `ours:question_set` with `ours:question` nodes (our wording, customised, non-controversial). These are the nodes the health sites ask.
- Each standard keeps its own instrument graph (section 5), frozen and sourced. Our questions point at it with `maps_to` (status "published" only where the standard itself defines the equivalence; otherwise "proposed (ours, awaiting review)") and a `compatibility` note: exact, recoded (our answer converted by a stated rule to the standard's answer), or partial.
- A standard's score is computed only when our answers map exactly onto all of its items; otherwise the site shows "not comparable" rather than an approximate score.
- Each standard's site renders that instrument graph and the mapping, with the notice, and no wording whose licence is not in writing (RAND: none published for now).

## 6. Questions for Dinis

1. **Commercial use of RAND-36:** do paid use of our sites, or a company's free public site or vault, count as commercial? If unsure, may a person (who?) write to permissions@rand.org?
2. **"Fractal":** is my reading in section 5 right (each level a graph of the same shape, nested, extensions at any level)?
3. **Scope of the graph:** RAND-36 plus which of the open set first: IPAQ-SF (CC BY 4.0), PHQ-9 and GAD-7, WHO-5 (after a holder check), the 0 to 10 pain scale? Do Oswestry and Bournemouth stay in the graph as structure only (no wording), as the article suggests, or leave entirely for now?
4. **Gated instruments:** should someone ask HealthMeasures (PROMIS digital use), WHO (AUDIT), the PEG and PSFS authors, and the WHO-5 holder? Who asks?
5. **Codes:** may the graph carry LOINC codes once a person reads loinc.org's licence, and carry the VR-36's LOINC codes as RAND-36's nearest neighbour (the article's own question)?
6. **Workplace:** where do the graphs live (a vault, and a repository cl-8.infra makes)? Until then I stay in my area.
7. **Review:** who reviews "proposed" links: the clinician in the article, published ICF linkage studies, or both?
8. **Names in domains:** RAND-36, IPAQ, PHQ-8 and GAD-7 as subdomain names: is a notice enough, or should the holders' naming rules (none read yet) be checked first?

## 7. Not done in this pass

- loinc.org licence, CDISC terms of use, Pfizer's general terms (403 again on 19 Dec, also archived copy), HealthMeasures' Terms of Use PDF and fee page, the AUDIT PDF, and the WHO-5 holder page were not readable or not read.
- ICF linkage studies per instrument: not yet read.
- SNOMED CT: not checked.
- No licence holder has been contacted.
