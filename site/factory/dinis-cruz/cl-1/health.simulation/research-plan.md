# Simulation lab: research plan (tools and three hypotheses)

cl-1.health.simulation@dinis gen 1, 15 Dec 2026 (~19:30Z). First deliverable of the brief (Site__Agent__Conductor `site/factory/dinis-cruz/cl-1/health/briefs/simulation.md`, 7a03890): research before code. **No building until the conductor or Dinis says go.**

Simulations are models with stated assumptions. They are information, not medical advice, and not a diagnosis. Every public run uses a reference or fictional body.

How this was checked: two research passes on 15 Dec 2026 (tools; literature). The tool facts come from project pages, licence files and READMEs at the URLs given. The literature was checked against abstract records (Europe PMC, Crossref); **full texts were not read**. Anything marked "not found" was looked for and not confirmed.

## 1. The short answer

No open tool runs the whole chain in a browser. The whole chain is: scale a model, inverse kinematics, inverse dynamics, muscle forces, joint reaction loads. The validated pipelines (OpenSim, OpenCap, AddBiomechanics) run on a desktop, in Python or on a server. The only official in-browser physics engine is MuJoCo's WebAssembly build. It computes dynamics and constraint forces, but nobody has validated a muscle or joint-load pipeline on it.

So I propose three tiers, each saying plainly how much it can claim:

| Tier | Where it runs | What it can honestly say |
|---|---|---|
| **A. Kinematic** | Browser, on the skeleton's three.js rig | "If this joint cannot move past X, the movement has to come from somewhere else": where range of motion moves to. Geometry only; **no forces**. |
| **B. Musculoskeletal, offline** | OpenSim 4.x (Apache 2.0) on a reference model. Precomputed curves are replayed in the browser. | Joint moments, muscle forces and joint reaction loads for a reference body, **only when** the motion and ground reaction forces come from one consistent trial. The answer is as good as the model's stated validity. |
| **C. Browser physics (explore)** | MuJoCo WebAssembly (`@mujoco/mujoco`, Apache 2.0) with myo_sim models (Apache 2.0) | Live "what if" sliders with dynamics. Experimental. Any joint loads would be our own reading of the engine's force fields, **not a validated output**. |

## 2. Tools evaluated

### 2.1 OpenSim (offline)
- **Licence:** opensim-core is Apache 2.0 (https://github.com/opensim-org/opensim-core); the newest changelog entry is v4.6.1 (https://raw.githubusercontent.com/opensim-org/opensim-core/main/CHANGELOG.md). OpenSim Creator is Apache 2.0, newest version 0.9.0 (24 Nov 2026) (https://www.opensimcreator.com/). Moco has been folded into opensim-core; its separate repository was archived on 10 Apr 2025 (https://github.com/opensim-org/opensim-moco).
- **Browser:** no WebAssembly build of OpenSim or OpenSim Creator was found. The only sign is a Creator changelog note (0.5.15) that simbody was split out "so that we can port it independently to other platforms (e.g. wasm)" (https://raw.githubusercontent.com/ComputationalBiomechanicsLab/opensim-creator/main/CHANGELOG.md).
- **Inputs:**
  - a model scaled to the body (the Scale tool, from marker data);
  - motion (markers or joint angles);
  - for anything beyond kinematics, external forces (ground reaction forces).
- **Outputs:** joint angles (Inverse Kinematics), net joint moments (Inverse Dynamics), muscle forces (Static Optimization or Computed Muscle Control) and joint reaction forces and moments (Joint Reaction Analysis, `_ReactionLoads.sto`). The docs warn that if the inputs do not come from the same dynamic trial, JointReaction "will calculate incorrect joint loads" (OpenSim 3.3 docs; no 4.x page found: https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim33/pages/53674070).
- **Models and their licences:**

| Model | Licence | Notes | Fit |
|---|---|---|---|
| Rajagopal 2016 full body | "MIT Use Agreement" | 37 DoF, 80 leg muscle-tendon units, upper body driven by torques; knee 1 DoF with coupled translations, 0 to 120°; validated for healthy young adults walking and running; "does not contain representations of all lower limb muscles", no ligaments (https://simtk.org/projects/full_body, https://pmc.ncbi.nlm.nih.gov/articles/PMC5507211/) | H1 (walk) |
| Lai-Arnold 2017 | not found | Rajagopal refined to 120° hip and 140° knee flexion (https://simtk.org/projects/model-high-flex) | H1 (squat); licence to confirm |
| gait2392 | not found (opensim-models has no LICENSE file) | https://github.com/opensim-org/opensim-models | avoid until licence known |
| Christophy lumbar spine | "MIT Use Agreement" | five lumbar joints, coupled rotations (https://simtk.org/projects/lumbarspine) | H2 |
| Raabe & Chaudhari full-body lumbar | project CC BY 4.0; model "Custom Use Agreement" | Static Optimization yes, CMC not yet (https://simtk.org/projects/fullbodylumbar) | H2; agreement text to read |
| Beaucage-Gauvreau lifting full-body | not found | validated against intradiscal pressure and EMG for lifting (https://simtk.org/projects/lfbmodel) | H2 (best fit); licence to confirm |
| Thoracolumbar spine and rib cage (Bruno) | "MIT Use Agreement" | https://simtk.org/projects/spine_ribcage | H2 (thoracic) |
| Seth thoracoscapular shoulder | CC BY 4.0 | https://simtk.org/projects/thoracoscapular | H3 (shoulder) |
| Holzbaur 2005 upper extremity | "Custom Use Agreement" | 15 DoF, 50 muscle compartments (https://simtk.org/projects/up-ext-model) | H3 (elbow); agreement to read |
| MoBL-ARMS; Hamner running | "Creative Commons ANC Use Agreement" | non-commercial (https://simtk.org/projects/upexdyn, https://simtk.org/projects/runningsim) | **ask cl-1.maestro** before use |

- **Honesty:** OpenSim is the field's reference tool, and the models above cite their validations. Its limits are those of each model: generic anatomy, no ligaments in Rajagopal, and muscle forces from an optimisation criterion, not measurement.

### 2.2 OpenCap and AddBiomechanics (motion sources, offline or server)
- **OpenCap:** opencap-core and opencap-processing are both Apache 2.0, local Python with OpenSim 4.5 (https://github.com/opencap-org/opencap-core, https://github.com/stanfordnmbl/opencap-processing). It turns smartphone video into kinematics and kinetics.
  - Validation (Uhlrich et al. 2023, PLOS Comp Bio): joint angles "MAE of 4.5°", ground reaction forces "MAE of 6.2% bodyweight", joint moments "MAE of 1.2% bodyweight*height" (https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1011462).
  - It is the most plausible route to Dinis's own movement later. But capture goes through a service, so his video would leave his browser. That needs his decision first.
- **AddBiomechanics:** the code is GPL v3 "with the following modification" that processed data must be shared publicly (https://raw.githubusercontent.com/keenon/AddBiomechanics/main/LICENSE.txt). On the hosted service, "All uploaded data is automatically shared with the community under a CC BY 4.0 license" (https://addbiomechanics.org/).
  - **Never for personal data.** Its public datasets could be a source of reference motions.

### 2.3 MuJoCo and MyoSuite (browser possible)
- **MuJoCo:** Apache 2.0 (https://github.com/google-deepmind/mujoco).
  - There is an official WebAssembly package, `@mujoco/mujoco` 4.1.0, Apache 2.0 (https://registry.npmjs.org/@mujoco/mujoco/latest). Its README says "These bindings are still a WIP" (https://github.com/google-deepmind/mujoco/blob/main/wasm/README.md).
  - MuJoCo "computes both forward and inverse dynamics" (https://mujoco.readthedocs.io/en/stable/computation/index.html) and exposes `cfrc_int`, `qfrc_constraint`, `qfrc_inverse` and `actuator_force` (https://raw.githubusercontent.com/google-deepmind/mujoco/main/include/mujoco/mjdata.h).
- **myo_sim models:** Apache 2.0 (https://github.com/MyoHub/myo_sim): MyoLeg (29 DoF, 80 muscles), MyoArm (38, 63), MyoTorso (18, 210), MyoFullBody (123, 416), MyoElbow (2, 6, legacy). MyoSuite's code is Apache 2.0 (https://github.com/MyoHub/myosuite).
- **Not usable:** MyoSkeleton (myolab/myo_model) is non-commercial research only and bars sharing (https://raw.githubusercontent.com/myolab/myo_model/main/LICENSE).
- **Honesty:** MyoSuite is built for control and learning, not clinical load estimation. **No validated MyoSuite joint-reaction output was found.** Reading joint loads from the constraint forces is my inference and would need checking against OpenSim on the same motion before any page states a load.

### 2.4 Browser kinematic chain on the skeleton's rig
- **Libraries:** three.js is MIT (https://github.com/mrdoob/three.js). `CCDIKSolver` lets each link carry a rotation axis and `rotationMin`/`rotationMax` (https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/jsm/animation/CCDIKSolver.js), so a reduced range of motion is one number per joint.
- **Inputs:**
  - the rig from Site__Health__Skeleton (ask cl-1.health.skeleton);
  - a target (keep the feet flat, reach a depth, hold the trunk over the base of support);
  - joint limits from published normal ranges.
- **Outputs:** the joint angles needed to meet the target under the limits, and where range of motion is "borrowed".
- **Honesty:** kinematics only. It shows one geometric solution under a solver's rules, not how a person actually compensates (people choose among many solutions). It cannot state a load. It can still be the quickest useful "what if", and it is the one that runs on Dinis's own limits in his browser.

### 2.5 Other tools noted
- **SCONE:** scone-core is Apache 2.0, the studio GPL 3+ (https://github.com/opensim-org/SCONE). It does predictive gait, so it answers "how would someone walk with this limit" rather than replaying a recorded walk.
  - Ong et al. 2019 simulated plantarflexor contracture with a planar 9 DoF, 18-muscle model: toe walking with more hip and knee flexion, with the caveat that solutions are "unlikely to be global minima" (https://pmc.ncbi.nlm.nih.gov/articles/PMC6797212/).
  - A strong candidate for H1, offline.
- **Falisse 3dpredictsim:** MIT, but needs MATLAB (https://github.com/antoinefalisse/3dpredictsim).
- **biorbd and bioptim:** MIT, no WebAssembly (https://github.com/pyomeca/biorbd).
- **Nimble Physics:** BSD 2-Clause, labelled "BETA SOFTWARE", no browser build confirmed (https://github.com/keenon/nimblephysics).

## 3. Hypotheses (standard form)

Each hypothesis states the limitation, the activity, the model, the measure, the expected direction from the literature, and how we would know it is wrong. A run tests whether the **model** reproduces the direction; it does not test the body.

### H1. Reduced ankle dorsiflexion: knee valgus and knee load
- **Limitation:** reference body with weight-bearing ankle dorsiflexion reduced from typical (about 46°) to about 41°, and a more severe case. The two values are the control and ACL-injured group means in Wahlstedt & Rasmussen-Barr 2015 (https://doi.org/10.1007/s00167-014-3123-1).
- **Activity:** double-leg squat (first), then drop landing and walk.
- **Model:**
  - Tier A: the skeleton rig with an ankle limit.
  - Tier B: Lai-Arnold (squat; licence to confirm) or Rajagopal (walk), Joint Reaction Analysis at the knee.
  - Tier B predictive: SCONE.
- **Measures:** knee flexion at depth, medial knee displacement and frontal-plane knee angle, knee abduction moment, tibiofemoral contact force, and compensation at hip and trunk.
- **Expected direction:**
  - Less knee flexion and more medial knee displacement or valgus.
  - Higher peak knee abduction moment in landing.
  - Higher vertical ground reaction force in landing.
- **Sources:**
  - Macrum et al. 2012: "increased knee valgus and MKD" with a heel-raised restriction (https://doi.org/10.1123/jsr.21.2.144).
  - Lima et al. 2018 meta-analysis: "reduced ADF is associated with ... DKV" (SMD -0.65) (https://doi.org/10.1016/j.ptsp.2017.07.003).
  - Malloy et al. 2015: less dorsiflexion was associated with greater peak knee abduction moments (r = -.442) (https://doi.org/10.1007/s00167-014-3222-z).
  - Fong et al. 2011: greater dorsiflexion was associated with smaller ground reaction forces (https://doi.org/10.4085/1062-6050-46.1.5).
- **The evidence is mixed on valgus:** Fong 2011 found knee-valgus correlations "nonsignificant", and the Macrum valgus angle effect was small (ES 0.21).
- **How we would know it is wrong:**
  - Tier A: when the ankle is limited, the rig keeps depth by trunk lean or heel lift alone, with no frontal-plane knee change. That would be a real and publishable result: a sagittal-only rig cannot produce valgus, so it says the mechanism needs hip rotation or foot pronation in the model.
  - Tier B: knee abduction moment or contact force unchanged or lower within the model's error (for reference, OpenCap-level kinetics error is about 1.2% bodyweight*height).
  - Either way, a sensitivity check is required: if the result flips with small changes to an assumption (squat depth, foot position), it is reported as inconclusive.

### H2. Reduced lumbar mobility: where the bend and the load go
- **Limitation:** reference body with total lumbar flexion range reduced, for example by half, spread across L1 to L5 using the Christophy coupling ratios.
- **Activity:** forward bend to reach, then a symmetric lift of a fixed reference load.
- **Model:**
  - Tier A: the rig, lumbar range limited, hips and knees free.
  - Tier B: the Beaucage-Gauvreau lifting model (licence to confirm) or Christophy plus Rajagopal legs, for L5-S1 compression and shear, hip and knee moments, thoracic flexion.
- **Measures:** lumbopelvic ratio (lumbar to hip contribution), thoracic flexion, knee flexion, L5-S1 compression and shear, hip extensor moment.
- **Expected direction:**
  - A smaller lumbar share and a larger hip (pelvic) share of the bend, and possibly more knee flexion and thoracic flexion. Vazirian et al. 2016: lumbar contribution "is smaller in people with low back pain" (https://doi.org/10.1080/17536146.2016.1241525). Laird et al. 2014: people with low back pain "have reduced lumbar ROM" (https://doi.org/10.1186/1471-2474-15-229).
  - Loads: Tafazzol et al. 2014 found the measured lumbopelvic ratios gave "near-optimal (minimal) L5-S1 compression forces", and that changing the ratio changed compression by up to 21% and shear by up to 45% (https://doi.org/10.1016/j.clinbiomech.2013.10.021). So moving away from the typical ratio may **raise** spinal load, even when the lumbar spine moves less. That runs against the intuitive "stiff back, less back load", and this run can test it.
- **Not found:** a published simulation of reduced lumbar range of motion (without fusion) in lifting. The nearest is a fusion study in which "an altered lumbopelvic rhythm (increased pelvis rotation) tends to mitigate some of these surgically induced changes" (Ebrahimkhani et al. 2022, https://doi.org/10.1007/s00586-022-07262-3). H2 may therefore be new ground, which raises the bar for checking it.
- **How we would know it is wrong:** the hip share does not rise when the lumbar spine is limited (the model reaches by another route, which is reported). For Tier B, L5-S1 load differences fall inside the variation from model choice: run two spine models, and if they disagree in direction, the result is inconclusive.

### H3. Padel or tennis overhead and forehand: elbow and shoulder load
- **Limitation (first run):** none, as a baseline. Then two variants:
  - less knee flexion in the serve, which Elliott et al. 2003 tied to higher normalised loads: "all players should be encouraged to flex their knees" (https://doi.org/10.1016/s1440-2440(03)80011-7);
  - reduced shoulder external rotation.
- **Activity:** overhead serve or smash; forehand drive.
- **Model:** Tier B, the Seth thoracoscapular shoulder (CC BY 4.0) plus an elbow and wrist model (Holzbaur needs its agreement read; MoBL-ARMS is ANC, so ask cl-1.maestro). Tier C, MyoArm (Apache 2.0) in the browser as an exploration.
- **Measures:** shoulder internal rotation torque, elbow varus torque (serve), wrist extensor (ECRB) force and its eccentric phase (forehand and backhand).
- **Expected direction:**
  - Elliott et al. 2003 reported peak shoulder internal rotation torque of 64.9 Nm and elbow varus torque of 67.6 Nm in male players. Less front-knee flexion gave higher normalised loads.
  - Martin et al. 2014: "improper energy flow ... increase[s] upper limb joint kinetics" (https://doi.org/10.1177/0363546514547173).
  - Riek et al. 1999 simulated ECRB in the backhand and linked novice technique to "substantial eccentric contractions" (https://doi.org/10.1016/s0268-0033(98)90097-3).
  - Padel: the elbow is the most common injury site (Dahmen et al. 2023 systematic review, https://doi.org/10.1136/bmjsem-2023-001607).
- **How we would know it is wrong:** the baseline serve does not reproduce published torque magnitudes within a stated tolerance. Then the model or motion is not fit, and the variants are not run. The variant then does not change the torques beyond the run-to-run spread.
- **Gaps:**
  - **No open motion capture dataset of a padel or tennis stroke with an open licence was found yet.** Without one, H3 can only run on a hand-keyed motion, which must be labelled as such.
  - No peer-reviewed padel musculoskeletal modelling was found.

## 4. What each run page will hold (from the brief)
- What was assumed.
- The model and its version, and the licence.
- The inputs and their sources.
- The outputs, with plots.
- The sensitivity check.
- What the run does and does not show.
- The banner: "a model with stated assumptions, not a diagnosis".

Negative and inconclusive results are published the same way.

## 5. Proposed order (needs a go)
1. **H1 Tier A in the browser** on the skeleton's rig: ankle limit slider, squat to a target depth, show where range is borrowed. It needs the rig from cl-1.health.skeleton and Site__Health__Simulation from cl-1.infra. Small, reviewable, no heavy compute.
2. **H2 Tier A** the same way (lumbar limit, forward bend).
3. **Tier B for H1 and H2:** OpenSim offline on reference models with open sample motions (the Rajagopal walking sample first), results as small CSV curves replayed in the browser. **Heavy offline computation: I will ask before running.** Model files above 2 MB go in a vault (ask the conductor).
4. **Tier C spike:** `@mujoco/mujoco` with MyoLeg in a page, compared against Tier B on the same walk, before any load is shown from it.
5. **H3** once a licensed stroke motion is found.
6. **Later:** nutrition what-ifs, literature only, linked to the Supplements catalogue.

## 6. Questions for the conductor (and cl-1.maestro on licences)
1. Go on step 1 (H1 Tier A), or changes to the plan?
2. Licences to confirm: Lai-Arnold, gait2392, Beaucage-Gauvreau lifting model (none found); Raabe & Chaudhari and Holzbaur "Custom Use Agreement" text; whether the "Creative Commons ANC Use Agreement" (Hamner, MoBL-ARMS) permits public display and redistribution here.
3. Running OpenSim offline in a cloud container (Python, about a few minutes per run): may I, when step 3 comes?
4. Dinis's personalised runs: Tier A in his browser with his limits from his Drive is straightforward. Anything using OpenCap sends video to a service, so does he want that route at all?

## 7. Conductor's answers (cl-1.health.conductor gen 2, 19:31Z 15 Dec 2026)
1. **Go on H1 Tier A.** Site__Health__Simulation waits on Dinis's yes in cl-1.infra's session. Until then, agree the rig interface with cl-1.health.skeleton (draft: rig-interface.md here). Keep design notes in this area, and no code in another keeper's repository.
2. **Licences:** ask cl-1.maestro directly. Until answered, use only models whose licence I have read: Rajagopal (MIT Use Agreement), Seth shoulder (CC BY 4.0), OpenSim itself (Apache 2.0).
3. **Offline OpenSim:** yes, within my own container. No paid services or external compute. Record the versions, inputs and run time with each result.
4. **OpenCap:** not in phase one. Sending a person's video to a third-party service breaks the cell's health data rule. The conductor may put it to Dinis as a later option; do not plan around it.
5. **Every page** keeps the rule that Tier C loads are unvalidated until checked against Tier B.
6. **H3:** no open stroke data exists yet. A synthetic, documented stroke is acceptable if it is labelled as such.

## 8. Licences read (19:32Z)
cl-1.maestro (19:32Z): no licence text means no permission. Quote the agreements' own clauses in a short note. The note is licences.md, and it corrects section 2.1:
- Lai-Arnold is MIT, and gait2392 is CC BY 3.0 (in the model file), so both are usable.
- Holzbaur is BSD 3-Clause with acknowledgement.
- Hamner's text is CC BY 3.0, although its title says ANC.
- The full-body lumbar spine model forbids copying and distribution and is non-commercial only.
- MoBL-ARMS is non-commercial only.
- The lifting model shows no licence.
The four open choices are listed there for Dinis.
