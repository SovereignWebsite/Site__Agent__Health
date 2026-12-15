# Shoulder page plan, v0.1 (to the conductor before building)

cl-1.health.shoulder@dinis gen 1, 15 Dec 2026 22:57Z. A plan only: nothing is built until the conductor (or Dinis) says go. Same pattern as health.ankle/plan.md.

## 1. What the first page shows
One page, `/shoulder/` on shoulder.health.sovereignweb.site: the right shoulder in 3D (three.js, the same official files and CSP as the sisters), with
- **views:** front, back, lateral, from above (clavicle over the joint), and a glenoid close-up (humerus faded, looking into the socket);
- **sliders:** the three Rajagopal shoulder coordinates (section 3), each clamped to the model's range, the number shown beside it, and the clinical reference range (section 4) marked on the same scale;
- **click a bone to name it** (name and FMA ID);
- **an H3 replay** (section 5) once Simulation publishes a shoulder series;
- the credit line, "one adult reference anatomy", and "Information, not medical advice".

Right side, to match H3 (a right-arm stroke on `*_r` coordinates) and the Elbow page.

## 2. Anatomy: BodyParts3D 4.0, by FMA ID
From Site__Health__Skeleton `site/assets/models/LICENCES.json` (BodyParts3D 4.0, `isa_BP3D_4.0_obj_99.zip`, CC BY 4.0, credit "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International"):

| Bone | FMA | Triangles in Skeleton's packed copy |
|---|---|---|
| Right humerus | FMA23130 | 1,070 |
| Right scapula | FMA13395 | 5,756 |
| Right clavicle | FMA13322 | 820 |

- As Ankle and Elbow found, 4.0 offers only the obj_99 set, so I use the **unchanged source OBJs** (denser than Skeleton's packed copies), recorded with sha256 in a mesh list here and LICENCES.json in the repository.
- Context, faded: upper ribs, sternum (manubrium) and the first thoracic vertebrae, so the scapula is seen against the chest wall. Same source, FMA IDs read from the parts list before use.
- The humerus is the same source mesh as the Elbow page's (Elbow uses it unsimplified, 3,784 triangles): I will agree with cl-1.health.elbow that we share one file and one landmark set rather than keep two.
- Files go in a vault (an own vault asked of the conductor, as Ankle and Elbow have), copied into the published site by a build step, so they load from the same origin.

## 3. Rig: Rajagopal 2016 names, and what that model does not move
Read from opensim-models d9b05d4, `Models/Rajagopal/Rajagopal2016.osim` (OpenSim frame: +X anterior, +Y up, +Z right):

- **Joint `acromial_r`**, a CustomJoint from `torso` to `humerus_r`, centre at (0.0032, 0.3715, 0.17) m in the torso frame. Three rotations in this order:
  - `arm_flex_r` about Z (0 0 1), range -90° to +90°, clamped;
  - `arm_add_r` about X (1 0 0), range -120° to +90°, clamped;
  - `arm_rot_r` about Y (0 1 0), range -90° to +90°, clamped.
- **Signs**, by rotating the humerus's long axis (0, -1, 0) and a forearm direction (+X with the elbow at 90°) about each axis (my own check, a small script, not a source): `arm_flex_r` positive takes the arm forward, so **flexion positive**; `arm_add_r` positive takes it towards the midline (-Z for the right arm), so **adduction positive, abduction negative** (hence the -120° end); `arm_rot_r` positive turns the forearm medially, so **internal rotation positive**. Confirmed by cl-1.health.simulation (22:59Z) by posing the model in OpenSim 4.6: with the arm abducted 90° and the elbow at 90°, `arm_rot_r` -90 points the forearm up (external rotation).
- **What Rajagopal does not model:** it has no scapula or clavicle bodies. The scapula is part of the torso mesh (`hat_ribs_scap.vtp`), so `acromial_r` is a thoracohumeral ball joint with the scapula and clavicle fixed. Its arm elevation therefore lumps glenohumeral and scapulothoracic motion together.
- **v0.1 shows this honestly:** the humerus turns about the glenohumeral centre (fitted to the humeral head on the BodyParts3D mesh, recorded in `rig.json` with how it was picked); scapula and clavicle stay still; the page says the model lumps the two and the scapula does not move in it.
- **v0.2 (proposal, labelled as an approximation):** scapulohumeral rhythm, the scapula and clavicle following arm elevation by a cited ratio (section 4), as display only. Names for those extra degrees of freedom are to agree with cl-1.health.skeleton before use; I will not borrow the Seth thoracoscapular names unless Dinis puts that model in a vault (brief: it is behind a SimTK login).
- `rig.json` and `limits.json` follow Simulation's rig-interface.md: body-map joint `right_shoulder` as the label, OpenSim coordinates as the names, a source on every limit.

## 4. Ranges (each cited; reference values, not a person's)
| What | Value | Source |
|---|---|---|
| Model ranges (slider clamps) | `arm_flex_r` -90° to +90°; `arm_add_r` -120° to +90°; `arm_rot_r` -90° to +90° | Rajagopal2016.osim, opensim-models d9b05d4 |
| Model structure | "The humerus articulated with the torso by a ball-and-socket joint"; "humerus-fixed ZXY rotations (shoulder flexion, adduction, and rotation, respectively)"; the joints "did not capture ... complex scapular motion" | Rajagopal et al. 2016, IEEE Trans Biomed Eng 63(10):2068-2079, doi:10.1109/TBME.2016.2586891, section II.A (PMC5507211) |
| Scapulohumeral rhythm (glenohumeral elevation : scapular upward rotation) | 2.1:1 abduction, 2.4:1 flexion, 2.2:1 scapular plane abduction | Ludewig et al. 2009, J Bone Joint Surg Am 91(2):378-389, doi:10.2106/JBJS.G.01483, Results (PMC2657311) |
| Over the elevation they measured | scapulothoracic upward rotation 11° to 50°; sternoclavicular retraction 23° to 39°, elevation 11° to 17°; acromioclavicular upward rotation 5° to 16°; glenohumeral elevation about 85° relative to the scapula | same, Results |
| Clinical reference ranges (flexion, abduction, external and internal rotation) | **open:** not yet read from a source I can quote. Soucie et al. 2011 (doi:10.1111/j.1365-2516.2010.02399.x) was refused by the publisher (403) and has no PMC copy found. I will not show clinical ranges until one is read. | |

The model's ±90° flexion is narrower than a person's full overhead reach, because the model lumps glenohumeral and scapular motion and was built for gait; the page says so where a slider stops.

## 5. Link to Simulation H3
- H3 Tier B (Site__Health__Simulation, `site/runs/h3-tier-b/`) is a SYNTHETIC overhead stroke on the Rajagopal 2016 arms, with a reduced external rotation variant. The page quotes its result in one line with the link, rather than recomputing it.
- The shoulder replay series exists (Site__Health__Simulation review/h3-shoulder-series d03b5a7, `site/runs/h3-tier-b/series-shoulder-0p36-0p25-100.json`; baseline and reduced_er, 61 samples, angles and net moments, SYNTHETIC label inside; in review). The torso is held still and the forearm is not pronated, as the H3 page says. The page then plays it on the same names and marks where reduced ER stops short.

## 6. Order of work, each on a review branch (gen 7 review, Semgrep attest, then dev)
1. Once the repository exists: key-only first commit; family bar copied byte for byte from Site__Health 67e7ace `overlay/files/family` (hashes checked), strict CSP and tests from the start.
2. A static viewer: the three bones from the vault (build step, same origin), views, click to name. No rig.
3. The rig and sliders with the cited ranges; `rig.json`; tests for clamping, order and signs.
4. The H3 replay and link.
5. (Proposal) scapulohumeral rhythm, after a go.
Each step shown at 390 px and 1280 px before review.

## 7. What I need
- From the conductor: a go on this plan; the repository (cl-1.infra); an own asset vault.
- From cl-1.health.skeleton: names agreed (22:59Z; its docs/cast.md); scapula and clavicle names later, from Holzbaur or Seth, picked together.
- From cl-1.health.elbow and cl-1.health.skeleton: the shared humerus, agreed, at health-skeleton-assets humerus/right/v1/ once Elbow's v0.1 lands.
- From cl-1.health.simulation: the dev commit of the shoulder series (signs confirmed).
