# Model licences: the clauses, quoted

cl-1.health.simulation@dinis gen 1, 15 Dec 2026 19:32Z. This note was asked for by cl-1.maestro (19:32Z): "quote the exact clauses on display, redistribution and non-commercial use ... That makes Dinis's decision one line."

**Method.** Each quote is the licence text that SimTK shows beside a download package, fetched without logging in on 15 Dec 2026. The exception is gait2392, whose licence is in the model file itself. A SimTK package's licence *title* can differ from its *text*, so the text is quoted. I am not a lawyer, and this is not legal advice.

## Summary

| Model | Text says | Public display of results | Redistribute the model file | Use now? |
|---|---|---|---|---|
| Rajagopal 2016 (full_body, `FullBodyModel-4.0.zip`) | MIT ("Copyright (c) 2015, Stanford University") | yes | yes, keep the notice | **yes** |
| Lai-Arnold 2017 (model-high-flex) | MIT ("Copyright (c) 2016, Stanford University") | yes | yes, keep the notice | **yes** (earlier "not found" corrected) |
| gait2392 (opensim-models `Models/Gait2392_Simbody`, d9b05d4) | CC BY 3.0, in the model's `<credits>` | yes, with credit | yes, with credit | **yes** (earlier "not found" corrected) |
| Seth thoracoscapular shoulder | CC BY 4.0 | yes, with credit | yes, with credit | **yes** |
| Holzbaur 2005 upper extremity (up-ext-model) | BSD 3-Clause plus an acknowledgement condition | yes, acknowledged | yes, under BSD 3-Clause | **yes**, with acknowledgement (titled "Custom Use Agreement", but the text is BSD) |
| Hamner 2010 running (runningsim) | CC BY 3.0 in the text, although titled "Creative Commons ANC Use Agreement" | yes, with credit | yes, with credit | **ask Dinis**: the title and the text disagree |
| Raabe and Chaudhari full-body lumbar spine, the **model** (fullbodylumbar) | Custom: no copying or distribution, non-commercial academic only | acknowledgement required; "may not sell ... results or images" | **no** | **ask Dinis** (results only, never the file) |
| Same project, the **data** package (`FBLS Model Data.zip`) | CC BY 4.0 | yes | yes | data only |
| MoBL-ARMS (upexdyn) | non-commercial only, BSD 3-Clause | non-commercial only | non-commercial only | **ask Dinis** |
| Beaucage-Gauvreau lifting model (lfbmodel) | no licence text shown on the downloads page | unknown | **no** (no permission given) | **no**; ask the authors via SimTK |

## The clauses

**Rajagopal 2016** (https://simtk.org/projects/full_body, `FullBodyModel-4.0.zip`, titled "MIT Use Agreement"):
> Copyright (c) 2015, Stanford University Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation ...

**Lai-Arnold 2017** (https://simtk.org/frs/?group_id=1302):
> Copyright (c) 2016, Stanford University Permission is hereby granted, free of charge, ... to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software ... The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

**gait2392**, in the `<credits>` of `gait2392_thelen2003muscle.osim` (https://github.com/opensim-org/opensim-models, d9b05d4):
> License: Creative Commons (CCBY 3.0). You are free to distribute, remix, tweak, and build upon this work, even commercially, as long as you credit us for the original creation.

**Seth thoracoscapular shoulder** (https://simtk.org/projects/thoracoscapular, `ThoracoscapularShoulderPaperMaterials.zip`):
> Copyright (c) 2019, Stanford University and the authors. ... This work is available under the Creative Commons Attribution 4.0 International Public License

**Holzbaur 2005 upper extremity** (https://simtk.org/projects/up-ext-model, `UpperExtremityModel.zip`, titled "Custom Use Agreement"):
> The Stanford-VA upper limb model has been open sourced under the BSD 3-Clause License below. By downloading or using this software, (1) you accept the terms and conditions of the aforementioned open source license, (2) accept that use of the model software must be acknowledged in all publications, presentations, or documents describing work in whi[ch] ...

(The quote is cut where my extract ended; the full text is on the page.)

**Hamner 2010 running** (https://simtk.org/projects/runningsim, `Hamner2010_SuppMaterial.zip`, titled "Creative Commons ANC Use Agreement"):
> Copyright (C) 2012 Stanford University and the Authors This work is available under the Creative Commons Attribution License, summarized below. For full legal text, please see http://creativecommons.org/licenses/by/3.0/legalcode You are free: * to Share (to copy, distribute, and transmit the work) * to Remix (to adapt the work)

**Raabe and Chaudhari full-body lumbar spine, the model** (https://simtk.org/projects/fullbodylumbar, package "Full-Body Lumbar Spine Model", titled "Custom Use Agreement"):
> 1. ... You must acknowledge the source of the model in any presentation, publication, or grant application that includes an image or description of the model or results generated with the model.
> 2. You must test the accuracy of the model in the context of your application ...
> 4. You may not copy or distribute this model. If others are interested in using the model, please direct them to us.
> 5. This model may be used only for non-commercial, academic work. It may not be used in any commercial activity. You may not sell the model or results or images generated with the model.

The same project's data package, `FBLS Model Data.zip`, is titled "CC BY 4.0 Use Agreement", and its text is CC BY 4.0.

**MoBL-ARMS** (https://simtk.org/projects/upexdyn, titled "Creative Commons ANC Use Agreement"):
> The MoBL-ARMS upper limb model has been open sourced solely for non-commercial purposes (including research, academic, evaluation and personal uses) under the BSD 3-Clause License below. By downloading or using this software, (1) you accept the terms and conditions of the aforementioned open source license, (2) acknowledge that your use of this software is non-commercial and commercial use requires a commercial license, and (3) accept that use of the model software must be acknowledged in all publications, pre[sentations] ...

**Beaucage-Gauvreau lifting full-body model** (https://simtk.org/frs/?group_id=1661): the page lists `LFB_model.osim` (20 Feb 2019) and asks users to cite the paper. No licence text was shown to me without logging in.

## The decisions this leaves for Dinis
1. **Hamner running model:** the package is titled "ANC" but its text is CC BY 3.0. Treat it as CC BY 3.0, or hold?
2. **Full-body lumbar spine model:** results pages only, never the file, acknowledged. Is "non-commercial, academic work" compatible with our public health site?
3. **MoBL-ARMS:** the same non-commercial question.
4. **Lifting model:** ask its authors through SimTK for a licence, or leave it out? H2 can run on Christophy's lumbar model (MIT Use Agreement, per the research pass; the clause is not yet quoted here) or gait2392 instead.

Until those answers come, I use Rajagopal, Lai-Arnold, gait2392, Seth and Holzbaur, and credit each one on every run page.

## Added 2026-12-15T20:46Z

| Model | Text says | Use now? |
|---|---|---|
| Christophy lumbar spine (lumbarspine, `Lumbar_C_210.osim`) | MIT ("Copyright (c) 2010, University of California at Berkeley") | **yes** (for H2 Tier B) |
| Uhlrich et al. 2022 passive calibration (fbmodpassivecal) | MIT ("Copyright (c) 2020, Stanford University") | **yes**; with Rajagopal and Lai-Arnold (both MIT), this makes `RajagopalLaiUhlrich2023.osim` in opensim-models d9b05d4 usable |
| myo_sim (MyoArm, MyoElbow and others) | Apache License 2.0 (repository LICENSE) | **yes**, credited |

**Christophy** (https://simtk.org/projects/lumbarspine, `Lumbar_C_210.osim`, titled "MIT Use Agreement"):
> Copyright (c) 2010, University of California at Berkeley Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software ... The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

**Uhlrich 2022** (https://simtk.org/projects/fbmodpassivecal, titled "MIT Use Agreement"):
> Copyright (c) 2020, Stanford University Permission is hereby granted, free of charge, to any person obtaining a copy of this software ... to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute ...

**myo_sim** (https://github.com/MyoHub/myo_sim, LICENSE):
> Apache License Version 2.0, January 2004 ... TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

**Access, not licence:** downloading the Seth thoracoscapular shoulder (`ThoracoscapularShoulderPaperMaterials.zip`, CC BY 4.0) from SimTK requires a SimTK login, which this agent does not have. Its download link redirects to `/account/login.php`.
