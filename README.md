# OpenNeuroVascular — Endovascular Sizing, AVM/dAVF & Bypass Hemodynamics

[![Verify & Deploy OpenNeuroVascular to GitHub Pages](https://github.com/prazg/open-neurovascular/actions/workflows/pages.yml/badge.svg)](https://github.com/prazg/open-neurovascular/actions/workflows/pages.yml)

**Live PWA:** [https://prazg.github.io/open-neurovascular/](https://prazg.github.io/open-neurovascular/)  
Part of the [**prazg.github.io**](https://prazg.github.io/) Open-Science & Clinical AI Observatory suite (`MIT License © 2026 Dr Prajwal Ghimire`).

OpenNeuroVascular is a **zero-build, zero-PHI, offline-first Progressive Web App (PWA)** designed for neurointerventional angiography suites, cerebrovascular microsurgery, and neurovascular education. It executes **100% locally in browser memory** with zero external CDNs, zero telemetry, and zero patient-identifiable data retention.

---

## Core Clinical Workbenches (3 Workspace Tabs)

1. **Tab 1 · 3D Aneurysm Morphometry, Tapered Flow Diverter, WEB & Coil Packing (`js/aneurysmSizing.js`):**
   - **Biplane Angiogram / CTA Canvas & Local Image Calibrator:** Includes 3 built-in teaching phantoms (*Acom Wide-Neck Bifurcation*, *ICA Paraophthalmic Large Tapered*, *MCA Bifurcation Multi-Lobe*) plus local image loading with 2-point pixel-to-millimeter scale calibration (`px/mm`) and caliper measurement directly into morphometry fields.
   - **Morphometry & Volumetry:** Computes Dome/Neck (`D/N`), Aspect Ratio (`AR`), Size Ratio (`SR`), Inflow Angle, vessel taper delta, and ellipsoid (`pi/6 * H * W * D`) or multi-lobe daughter-sac volume (`mm^3`).
   - **Braided Flow-Diverter Foreshortening & Taper Simulator:** Integrates helical braid angle across a tapered proximal-to-distal parent vessel to compute deployed length elongation/foreshortening, microcatheter-to-vessel foreshortening, proximal malapposition guard, landing zone margins, and local neck metal coverage (`%`).
   - **WEB (`+1 / -1`) & Sequential Coil Packing Density:** Applies the `+1 mm` width / `-1 mm` height intrasaccular sizing rule to match WEB SL/SLS devices & VIA microcatheters, and accumulates Framing/Filling/Finishing coils against the **Sluzewski >= 24% packing density** compaction-resistance threshold (`PMID 15118115`).
   - **PHASES, Modified Fisher & P2Y12 PRU Guard:** Computes Greving 2014 PHASES 5-year unruptured rupture risk (`PMID 24290159`), Frontera 2006 Modified Fisher vasospasm grade (`PMID 16823296`), and VerifyNow `PRU` therapeutic window (`60–194 PRU`) with DAPT checklist.

2. **Tab 2 · AVM & Dural AVF Angio-Architectural Stratifier (`js/avmDavf.js`):**
   - **Simultaneous 4-Score AVM Grader:** Computes **Spetzler-Martin (1–5)** (`PMID 3760956`), **Lawton-Young Supplementary & Combined Supp-SM (2–10)** (`PMID 20190666`), **Endovascular Buffalo Score (1–5)** (`PMID 25657856`), and **Pollock-Flickinger Modified RBAS** (`0.1*V + 0.02*Age + 0.3*Loc`, `PMID 18797353`) side by side.
   - **Borden (I–III) & Cognard (I–V) dAVF Stratifier & SVG Topology:** Interactive venous drainage diagram illustrating anterograde sinus drainage, retrograde sinus reflux (`IIa`), **Cortical Venous Drainage / Reflux (`CVD`)** (`IIb`, `IIa+b`, `III`), venous ectasia (`IV`), and spinal perimedullary drainage (`V`) (`PMID 7862961`, `PMID 7815143`), paired with an Onyx / n-BCA premature venous-outlet occlusion guard checklist.

3. **Tab 3 · Moyamoya Suzuki/Berlin Grader, STA-MCA Poiseuille & Hyperperfusion ICU Guard (`js/bypassFlow.js`):**
   - **Moyamoya Grading:** Interactive **Suzuki Stage (I–VI)** (`PMID 5775283`) and **Berlin Pre-Op Grader (1–6 pts, Grades I–III)** combining DSA collaterals, MRI structural ischemia, and CVR steal (`PMID 21576942`).
   - **STA-MCA Hagen-Poiseuille & Fish-Mouth Arteriotomy Canvas:** Models donor STA vs recipient M4 caliber (`r^4` flow sensitivity), beveled fish-mouth arteriotomy expansion (`1 / sin(bevel)`), and **Amin-Hanjani / Charbel Cut-Flow Index (`CFI = Bypass Flow / Cut Flow >= 0.50` patency threshold)** (`PMID 15799795`).
   - **Cerebral Hyperperfusion Syndrome (CHS) ICU Guard:** Evaluates strict post-bypass **Normocapnia (`PaCO2 35–40 mmHg`)** and **hemodynamic MAP/SBP ceiling (`MAP 75–90 / SBP 110–130 mmHg`)** alongside a printable B&W Neurovascular / Angiography Card (`#printable-report`).

---

## Verified Peer-Reviewed Literature (12 PMIDs)

1. **PMID 24290159:** Greving JP et al. Development of the PHASES score for prediction of risk of rupture of intracranial aneurysms. *Lancet Neurol.* 2014;13(1):59-66.
2. **PMID 15118115:** Sluzewski M et al. Relation between aneurysm volume, packing, and compaction in 145 cerebral aneurysms treated with coils. *Radiology.* 2004;231(3):653-658.
3. **PMID 16823296:** Frontera JA et al. Prediction of symptomatic vasospasm after subarachnoid hemorrhage: the modified Fisher scale. *Neurosurgery.* 2006;59(1):21-27.
4. **PMID 3760956:** Spetzler RF, Martin NA. A proposed grading system for arteriovenous malformations. *J Neurosurg.* 1986;65(4):476-483.
5. **PMID 20190666:** Lawton MT et al. A supplementary grading scale for selecting patients with brain arteriovenous malformations for surgery. *Neurosurgery.* 2010;66(4):702-713.
6. **PMID 25657856:** Dumont TM et al. A proposed grading system for endovascular treatment of cerebral arteriovenous malformations: Buffalo score. *Surg Neurol Int.* 2015;6:3.
7. **PMID 18797353:** Pollock BE, Flickinger JC. Modification of the radiosurgery-based arteriovenous malformation grading system. *Neurosurgery.* 2008;63(2):239-243.
8. **PMID 7862961:** Cognard C et al. Cerebral dural arteriovenous fistulas: clinical and angiographic correlation with a revised classification of venous drainage. *Radiology.* 1995;194(3):671-680.
9. **PMID 7815143:** Borden JA, Wu JK, Shucart WA. A proposed classification for spinal and cranial dural arteriovenous fistulous malformations and implications for treatment. *J Neurosurg.* 1995;82(2):166-179.
10. **PMID 15799795:** Amin-Hanjani S, Du X, Mlinarevich N, Meglio G, Zhao M, Charbel FT. The cut flow index: an intraoperative predictor of EC-IC bypass success. *Neurosurgery.* 2005;56(1 Suppl):75-85.
11. **PMID 5775283:** Suzuki J, Takaku A. Cerebrovascular "moyamoya" disease. *Arch Neurol.* 1969;20(3):288-299.
12. **PMID 21576942:** Czabanka M et al. Proposal for a new grading of Moyamoya disease in adult patients (Berlin Grading System). *Cerebrovasc Dis.* 2011;32(1):41-50.

---

## Verification Gate & Local Preview

Run the zero-dependency Python 3.12 verification suite locally:

```bash
python tests/verify_open_neurovascular.py
python -m http.server 8080
```

## Non-SaMD & Zero-PHI Notice

OpenNeuroVascular is provided strictly for **medical education, simulation, algorithmic reference, and open scientific research (Non-SaMD)**. It is **not** an FDA/CE-cleared medical device and must not replace manufacturer sizing charts or clinical judgment. All image calibration and scoring run locally in browser memory with zero PHI upload or retention.
