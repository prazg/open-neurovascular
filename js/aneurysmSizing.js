/**
 * Tab 1 Domain Engine: 3D Aneurysm Morphometry, Tapered Flow-Diverter Foreshortening,
 * WEB (+1/-1) Sizing, Sequential Coil Packing Density, PHASES, mFisher & P2Y12 PRU Guard.
 *
 * Verified Literature:
 * - Greving JP et al. PHASES score. Lancet Neurol. 2014 (PMID 24290159)
 * - Sluzewski M et al. Coil packing density >= 24%. Radiology. 2004 (PMID 15118115)
 * - Frontera JA et al. Modified Fisher Scale. Neurosurgery. 2006 (PMID 16823296)
 */

export const ANEURYSM_PHANTOMS = [
  {
    id: 'acom-wide-neck',
    name: 'Acom Wide-Neck Bifurcation',
    region: 'Anterior Communicating Artery (A1–A2)',
    summary: '5.6 x 6.2 mm wide-neck bifurcation aneurysm; ideal teaching case for WEB (+1/-1) vs stent-assisted coiling.',
    params: {
      domeHeightMm: 5.6,
      domeWidthMm: 6.2,
      domeDepthMm: 5.4,
      neckMm: 4.4,
      parentProxMm: 2.3,
      parentDistMm: 2.0,
      inflowAngleDeg: 138,
      morphology: 'ellipsoid',
      secondaryLobePct: 0,
      fdNominalDiamMm: 2.5,
      fdNominalLenMm: 14,
      fdStrands: 48,
      fdWireUm: 30,
      fdBraidAngleDeg: 68,
      phasesPopulation: 'na_eu',
      phasesHtn: true,
      phasesAge70: false,
      phasesEarlierSah: false,
      phasesSite: 'aca_pcom_post',
      mFisher: 0,
      pru: 128
    },
    seedCoils: [
      { role: 'Framing (3D)', diamIn: 0.0115, lenCm: 12 },
      { role: 'Filling', diamIn: 0.010, lenCm: 10 },
      { role: 'Finishing', diamIn: 0.010, lenCm: 6 }
    ]
  },
  {
    id: 'ica-paraophthalmic-tapered',
    name: 'ICA Paraophthalmic Large Tapered',
    region: 'Paraclinoid / Supraclinoid ICA',
    summary: '11.4 mm wide-neck sidewall aneurysm across a steep 4.5 -> 3.2 mm ICA taper; demonstrates distal flow-diverter elongation.',
    params: {
      domeHeightMm: 11.4,
      domeWidthMm: 10.6,
      domeDepthMm: 10.2,
      neckMm: 6.8,
      parentProxMm: 4.5,
      parentDistMm: 3.2,
      inflowAngleDeg: 112,
      morphology: 'ellipsoid',
      secondaryLobePct: 0,
      fdNominalDiamMm: 4.5,
      fdNominalLenMm: 20,
      fdStrands: 48,
      fdWireUm: 33,
      fdBraidAngleDeg: 68,
      phasesPopulation: 'na_eu',
      phasesHtn: true,
      phasesAge70: false,
      phasesEarlierSah: false,
      phasesSite: 'ica',
      mFisher: 0,
      pru: 115
    },
    seedCoils: [
      { role: 'Framing (3D)', diamIn: 0.014, lenCm: 30 },
      { role: 'Framing (3D)', diamIn: 0.014, lenCm: 25 },
      { role: 'Filling', diamIn: 0.012, lenCm: 20 },
      { role: 'Filling', diamIn: 0.012, lenCm: 15 }
    ]
  },
  {
    id: 'mca-bifurcation-bilobed',
    name: 'MCA Bifurcation Multi-Lobe',
    region: 'M1–M2 Middle Cerebral Bifurcation',
    summary: '7.4 x 8.2 mm bilobed MCA bifurcation aneurysm with daughter sac (+18% volume) and 148 deg direct inflow jet.',
    params: {
      domeHeightMm: 7.4,
      domeWidthMm: 8.2,
      domeDepthMm: 6.8,
      neckMm: 5.2,
      parentProxMm: 2.8,
      parentDistMm: 2.1,
      inflowAngleDeg: 148,
      morphology: 'multilobe',
      secondaryLobePct: 18,
      fdNominalDiamMm: 3.0,
      fdNominalLenMm: 16,
      fdStrands: 48,
      fdWireUm: 30,
      fdBraidAngleDeg: 68,
      phasesPopulation: 'na_eu',
      phasesHtn: false,
      phasesAge70: false,
      phasesEarlierSah: false,
      phasesSite: 'mca',
      mFisher: 1,
      pru: 218
    },
    seedCoils: [
      { role: 'Framing (3D)', diamIn: 0.012, lenCm: 20 },
      { role: 'Filling', diamIn: 0.0115, lenCm: 15 },
      { role: 'Finishing', diamIn: 0.010, lenCm: 8 }
    ]
  }
];

export const COIL_DIAMETER_OPTIONS = [
  { label: '0.010" (Soft / Finishing)', value: 0.01 },
  { label: '0.0115" (11.5-mil Standard)', value: 0.0115 },
  { label: '0.012" (12-mil Framing/Filling)', value: 0.012 },
  { label: '0.014" (14-mil Large Framing)', value: 0.014 },
  { label: '0.015" (15-mil High-Volume)', value: 0.015 }
];

export const WEB_DEVICE_CATALOG = [
  { width: 4, heights: [3], via: 'VIA 17' },
  { width: 4.5, heights: [3], via: 'VIA 17' },
  { width: 5, heights: [3, 4], via: 'VIA 17' },
  { width: 6, heights: [3, 4, 5], via: 'VIA 17 / VIA 21' },
  { width: 7, heights: [3, 4, 5, 6], via: 'VIA 21' },
  { width: 8, heights: [4, 5, 6], via: 'VIA 27' },
  { width: 9, heights: [4, 5, 6, 7], via: 'VIA 27' },
  { width: 10, heights: [5, 6, 7, 8], via: 'VIA 33' },
  { width: 11, heights: [6, 7, 8, 9], via: 'VIA 33' }
];

export const PHASES_RISK_TABLE = [
  { min: 0, max: 2, riskPct: 0.4, label: '<= 2' },
  { min: 3, max: 3, riskPct: 0.7, label: '3' },
  { min: 4, max: 4, riskPct: 0.9, label: '4' },
  { min: 5, max: 5, riskPct: 1.3, label: '5' },
  { min: 6, max: 6, riskPct: 1.7, label: '6' },
  { min: 7, max: 7, riskPct: 2.4, label: '7' },
  { min: 8, max: 8, riskPct: 3.2, label: '8' },
  { min: 9, max: 9, riskPct: 4.3, label: '9' },
  { min: 10, max: 10, riskPct: 5.3, label: '10' },
  { min: 11, max: 11, riskPct: 7.2, label: '11' },
  { min: 12, max: 99, riskPct: 17.8, label: '>= 12' }
];

export const MFISHER_GRADES = [
  { grade: 0, criteria: 'No SAH or IVH on non-contrast CT', vasospasmRisk: '0–3% (Minimal)' },
  { grade: 1, criteria: 'Focal or diffuse thin SAH (<1 mm), no IVH', vasospasmRisk: '~24% Symptomatic Vasospasm' },
  { grade: 2, criteria: 'Focal or diffuse thin SAH with bilateral IVH', vasospasmRisk: '~33% Symptomatic Vasospasm' },
  { grade: 3, criteria: 'Thick SAH (>=1 mm cisternal clot), no IVH', vasospasmRisk: '~33% Symptomatic Vasospasm' },
  { grade: 4, criteria: 'Thick SAH (>=1 mm) with bilateral IVH', vasospasmRisk: '~40% High Vasospasm Risk' }
];

export const DAPT_SAFETY_CHECKLIST = [
  { id: 'dapt-load', text: 'Verify dual antiplatelet loading (ASA 81–325 mg + Clopidogrel 75 mg / Ticagrelor 90 mg BID / Prasugrel) >= 5–7 days or verified acute IV load.' },
  { id: 'dapt-pru', text: 'Confirm VerifyNow P2Y12 Reaction Units (PRU) within target therapeutic window (60–194 PRU) prior to braided flow diverter or stent.' },
  { id: 'dapt-act', text: 'Target intraoperative ACT 250–300 s (or 2.5x baseline) before microcatheterization; have Protamine & IV Cangrelor/Tirofiban rescue ready.' },
  { id: 'dapt-branch', text: 'Inspect jailed side-branches (ophthalmic, Pcom, AChA, M2) and confirm full distal stent wall apposition on cone-beam DynaCT / VasoCT.' }
];

/**
 * Computes 3D aneurysm morphometry indices and ellipsoid / multi-lobe volume.
 */
export function computeAneurysmMorphometry(p) {
  const H = Math.max(1.0, Number(p.domeHeightMm) || 5.0);
  const W = Math.max(1.0, Number(p.domeWidthMm) || 5.0);
  const D = Math.max(1.0, Number(p.domeDepthMm) || 5.0);
  const N = Math.max(0.5, Number(p.neckMm) || 3.5);
  const Pprox = Math.max(0.8, Number(p.parentProxMm) || 3.0);
  const Pdist = Math.max(0.6, Number(p.parentDistMm) || 2.5);
  const inflowAngleDeg = Math.min(180, Math.max(30, Number(p.inflowAngleDeg) || 120));
  const morphology = p.morphology === 'multilobe' ? 'multilobe' : 'ellipsoid';
  const secondaryLobePct = morphology === 'multilobe' ? Math.max(0, Math.min(80, Number(p.secondaryLobePct) || 18)) : 0;

  const maxDomeMm = Math.max(H, W, D);
  const meanWidthMm = (W + D) / 2;
  const meanParentMm = (Pprox + Pdist) / 2;
  const domeToNeckRatio = maxDomeMm / N;
  const aspectRatio = H / N;
  const sizeRatio = H / meanParentMm;
  const taperDeltaMm = Pprox - Pdist;
  const taperRatio = Pprox / Pdist;

  // Standard ellipsoid volume = (pi / 6) * H * W * D
  const ellipsoidVolumeMm3 = (Math.PI / 6) * H * W * D;
  const totalVolumeMm3 = ellipsoidVolumeMm3 * (1 + secondaryLobePct / 100);

  const isWideNeck = domeToNeckRatio < 2.0 || N >= 4.0;
  const highRiskMorphology = aspectRatio >= 1.6 || sizeRatio >= 2.0 || inflowAngleDeg >= 135 || morphology === 'multilobe';

  return {
    domeHeightMm: H,
    domeWidthMm: W,
    domeDepthMm: D,
    neckMm: N,
    parentProxMm: Pprox,
    parentDistMm: Pdist,
    inflowAngleDeg,
    morphology,
    secondaryLobePct,
    maxDomeMm: Number(maxDomeMm.toFixed(2)),
    meanWidthMm: Number(meanWidthMm.toFixed(2)),
    meanParentMm: Number(meanParentMm.toFixed(2)),
    domeToNeckRatio: Number(domeToNeckRatio.toFixed(2)),
    aspectRatio: Number(aspectRatio.toFixed(2)),
    sizeRatio: Number(sizeRatio.toFixed(2)),
    taperDeltaMm: Number(taperDeltaMm.toFixed(2)),
    taperRatio: Number(taperRatio.toFixed(2)),
    ellipsoidVolumeMm3: Number(ellipsoidVolumeMm3.toFixed(1)),
    totalVolumeMm3: Number(totalVolumeMm3.toFixed(1)),
    isWideNeck,
    highRiskMorphology
  };
}

/**
 * Simulates braided flow-diverter helical deployment across a tapered parent vessel.
 * Tracks local braid angle, axial elongation/foreshortening, and metal coverage across the neck.
 */
export function computeFlowDiverterDeployment(cfg) {
  const Dnom = Math.max(1.5, Number(cfg.nominalDiameterMm) || 4.0);
  const Lnom = Math.max(8, Number(cfg.nominalLengthMm) || 20);
  const Nw = Math.max(24, Number(cfg.strandCount) || 48);
  const dwMm = (Number(cfg.wireDiameterUm) || 32) / 1000;
  const phiNomDeg = Math.min(78, Math.max(40, Number(cfg.nominalBraidDeg) || 68));
  const phiNomRad = (phiNomDeg * Math.PI) / 180;
  const sinPhiNom = Math.sin(phiNomRad);
  const cosPhiNom = Math.cos(phiNomRad);

  const Pprox = Math.max(1.0, Number(cfg.parentProxMm) || 4.2);
  const Pdist = Math.max(0.8, Number(cfg.parentDistMm) || 3.0);
  const neckMm = Math.max(1.0, Number(cfg.neckMm) || 5.0);

  const slices = 40;
  let sumElongFactor = 0;
  let proxCov = 0;
  let neckCov = 0;
  let distCov = 0;
  const profile = [];

  for (let i = 0; i < slices; i += 1) {
    const t = i / (slices - 1);
    const localVesselD = Pprox + (Pdist - Pprox) * t;
    const constrainedD = Math.min(localVesselD, Dnom * 1.03);
    const sinLocal = Math.min(0.965, Math.max(0.18, (constrainedD / Dnom) * sinPhiNom));
    const phiLocal = Math.asin(sinLocal);
    const cosLocal = Math.cos(phiLocal);
    const elongFactor = cosLocal / cosPhiNom;
    sumElongFactor += elongFactor;

    // Two opposing helical families (Nw / 2 wires each)
    const circumMm = Math.PI * constrainedD;
    const wireNormalSpacingMm = (circumMm / (Nw / 2)) * cosLocal;
    const singleFamilyFraction = Math.min(0.85, dwMm / Math.max(0.04, wireNormalSpacingMm));
    const metalCovPct = (1 - Math.pow(1 - singleFamilyFraction, 2)) * 100;

    if (i === 0) proxCov = metalCovPct;
    if (i === Math.floor(slices / 2)) neckCov = metalCovPct;
    if (i === slices - 1) distCov = metalCovPct;

    profile.push({
      t,
      localVesselD,
      constrainedD,
      phiDeg: (phiLocal * 180) / Math.PI,
      elongFactor,
      metalCovPct
    });
  }

  const meanElongFactor = sumElongFactor / slices;
  const deployedLengthMm = Lnom * meanElongFactor;
  const lengthDeltaMm = deployedLengthMm - Lnom;
  const lengthDeltaPct = ((deployedLengthMm - Lnom) / Lnom) * 100;

  // Inside ~0.70 mm (0.027") delivery microcatheter
  const sinCath = Math.min(0.95, (0.7 / Dnom) * sinPhiNom);
  const cosCath = Math.cos(Math.asin(sinCath));
  const constrainedLengthMm = Lnom * (cosCath / cosPhiNom);
  const foreshorteningFromCathPct = ((constrainedLengthMm - deployedLengthMm) / constrainedLengthMm) * 100;

  const malappositionProx = Pprox > Dnom + 0.15;
  const oversizedDist = Dnom - Pdist > 1.0;
  const landingMarginEachSideMm = (deployedLengthMm - neckMm) / 2;

  let statusLevel = 'ok';
  let statusText = 'Well-apposed tapered deployment with adequate proximal/distal neck landing (>= 4 mm).';

  if (malappositionProx) {
    statusLevel = 'danger';
    statusText = `PROXIMAL MALAPPOSITION RISK: Proximal vessel (${Pprox.toFixed(1)} mm) exceeds nominal stent (${Dnom.toFixed(2)} mm) — risk of Type I endoleak! Upsize nominal diameter.`;
  } else if (landingMarginEachSideMm < 3.0) {
    statusLevel = 'danger';
    statusText = `INSUFFICIENT LANDING ZONE: Only ${landingMarginEachSideMm.toFixed(1)} mm margin per side across ${neckMm.toFixed(1)} mm neck — select longer device.`;
  } else if (oversizedDist || neckCov < 22) {
    statusLevel = 'warn';
    statusText = `OVERSIZE ELONGATION / LOW COVERAGE: Distal taper (${Pprox.toFixed(1)} -> ${Pdist.toFixed(1)} mm) elongates stent by ${lengthDeltaMm >= 0 ? '+' : ''}${lengthDeltaMm.toFixed(1)} mm and drops neck metal coverage to ${neckCov.toFixed(1)}% (target 24–35%).`;
  }

  return {
    nominalDiameterMm: Dnom,
    nominalLengthMm: Lnom,
    deployedLengthMm: Number(deployedLengthMm.toFixed(1)),
    constrainedLengthMm: Number(constrainedLengthMm.toFixed(1)),
    lengthDeltaMm: Number(lengthDeltaMm.toFixed(1)),
    lengthDeltaPct: Number(lengthDeltaPct.toFixed(1)),
    foreshorteningFromCathPct: Number(foreshorteningFromCathPct.toFixed(1)),
    proxCoveragePct: Number(proxCov.toFixed(1)),
    neckCoveragePct: Number(neckCov.toFixed(1)),
    distCoveragePct: Number(distCov.toFixed(1)),
    landingMarginEachSideMm: Number(landingMarginEachSideMm.toFixed(1)),
    malappositionProx,
    oversizedDist,
    statusLevel,
    statusText,
    profile
  };
}

/**
 * Applies the intrasaccular WEB (+1 mm width / -1 mm height) clinical rule.
 */
export function computeWebSizing({ domeWidthMm, domeDepthMm, domeHeightMm, neckMm }) {
  const meanWidth = (Number(domeWidthMm) + Number(domeDepthMm)) / 2;
  const height = Number(domeHeightMm);
  const neck = Number(neckMm);

  const idealWidth = meanWidth + 1.0;
  const idealHeight = Math.max(2.5, height - 1.0);

  let best = WEB_DEVICE_CATALOG[0];
  let bestHeight = best.heights[0];
  let bestDist = 999;

  for (const entry of WEB_DEVICE_CATALOG) {
    for (const h of entry.heights) {
      const dist = Math.abs(entry.width - idealWidth) * 1.4 + Math.abs(h - idealHeight);
      if (dist < bestDist) {
        bestDist = dist;
        best = entry;
        bestHeight = h;
      }
    }
  }

  const radialCompressionPct = ((best.width - meanWidth) / best.width) * 100;
  const suitable = meanWidth >= 2.8 && meanWidth <= 10.5 && height >= 3.0;
  let note = 'Good intrasaccular fit via +1 mm width / -1 mm height rule; verify orthogonal lateral compression (10–25%).';
  let level = 'ok';

  if (!suitable) {
    level = 'warn';
    note = 'Aneurysm dimensions lie outside standard WEB SL/SLS catalog bounds — consider flow diversion or coil/stent strategy.';
  } else if (radialCompressionPct < 8) {
    level = 'warn';
    note = 'Low radial compression (<8%) risks WEB migration/compaction — consider +0.5 to +1.0 mm width upsize.';
  } else if (neck < 3.0 && height / neck >= 2.0) {
    level = 'info';
    note = 'Narrow neck + high AR: standard coiling may suffice without WEB unless bifurcation geometry favors intrasaccular flow disruption.';
  }

  return {
    meanWidthMm: Number(meanWidth.toFixed(1)),
    ruleTargetStr: `${idealWidth.toFixed(1)} x ${idealHeight.toFixed(1)} mm`,
    recommendedSku: `WEB ${best.width} x ${bestHeight} mm`,
    recommendedVia: best.via,
    radialCompressionPct: Number(radialCompressionPct.toFixed(1)),
    level,
    note
  };
}

/**
 * Computes cylinder volume of a detachable coil in mm^3.
 * V = pi * (d_mm / 2)^2 * (L_cm * 10)
 */
export function computeCoilVolumeMm3(diamInches, lenCm) {
  const diamMm = Number(diamInches) * 25.4;
  const lenMm = Number(lenCm) * 10;
  const vol = Math.PI * Math.pow(diamMm / 2, 2) * lenMm;
  return Number(vol.toFixed(2));
}

/**
 * Evaluates cumulative coil packing density (%) against the >= 24% Sluzewski threshold (PMID 15118115).
 */
export function computeCoilPackingSummary(coils, aneurysmVolMm3) {
  const safeVol = Math.max(1, Number(aneurysmVolMm3) || 1);
  let totalCoilVol = 0;
  let totalLengthCm = 0;
  const enriched = coils.map((c, idx) => {
    const vol = computeCoilVolumeMm3(c.diamIn, c.lenCm);
    totalCoilVol += vol;
    totalLengthCm += Number(c.lenCm) || 0;
    return { ...c, index: idx + 1, volumeMm3: vol };
  });

  const packingPct = (totalCoilVol / safeVol) * 100;
  let level = 'warn';
  let verdict = `Under-packed (${packingPct.toFixed(1)}% < 24%): elevated 6-month coil compaction & recanalization risk (Sluzewski PMID 15118115).`;

  if (packingPct >= 24 && packingPct <= 36) {
    level = 'ok';
    verdict = `Target Packing Achieved (${packingPct.toFixed(1)}% >= 24–30%): durable thrombosis & minimal compaction risk.`;
  } else if (packingPct > 36) {
    level = 'danger';
    verdict = `Dense / Over-Packing Alert (${packingPct.toFixed(1)}% > 36%): guard against microcatheter kick-back & intraprocedural dome rupture.`;
  }

  return {
    coils: enriched,
    totalCoilVolMm3: Number(totalCoilVol.toFixed(1)),
    totalLengthCm: Number(totalLengthCm.toFixed(1)),
    packingPct: Number(packingPct.toFixed(1)),
    level,
    verdict
  };
}

/**
 * Computes Greving 2014 PHASES 5-year rupture risk (PMID 24290159).
 */
export function computePhasesScore({ population, hypertension, age70Plus, maxDomeMm, earlierSah, site }) {
  let pts = 0;
  if (population === 'japanese') pts += 3;
  else if (population === 'finnish') pts += 5;

  if (hypertension) pts += 1;
  if (age70Plus) pts += 1;

  const size = Number(maxDomeMm) || 5.0;
  if (size >= 20.0) pts += 10;
  else if (size >= 10.0) pts += 6;
  else if (size >= 7.0) pts += 3;

  if (earlierSah) pts += 1;

  if (site === 'mca') pts += 2;
  else if (site === 'aca_pcom_post') pts += 4;

  const row = PHASES_RISK_TABLE.find((r) => pts >= r.min && pts <= r.max) || PHASES_RISK_TABLE[PHASES_RISK_TABLE.length - 1];
  let level = 'ok';
  if (pts >= 9) level = 'danger';
  else if (pts >= 5) level = 'warn';

  return {
    score: pts,
    fiveYearRiskPct: row.riskPct,
    level
  };
}

/**
 * Evaluates P2Y12 Reaction Units (PRU) pre-flow-diverter / stent DAPT window.
 */
function numOr(val, fallback) {
  if (val === '' || val === null || val === undefined) return fallback;
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

export function evaluateP2y12Pru(pruRaw) {
  const pru = Math.max(0, Math.min(450, numOr(pruRaw, 120)));
  if (pru > 208) {
    return {
      pru,
      category: 'HYPO-RESPONDER (Clopidogrel Resistance)',
      level: 'danger',
      action: 'High acute in-stent thrombosis risk (>208 PRU): switch to Ticagrelor 90 mg BID or Prasugrel, or reload prior to flow diverter.'
    };
  }
  if (pru >= 195) {
    return {
      pru,
      category: 'BORDERLINE P2Y12 INHIBITION',
      level: 'warn',
      action: 'Borderline response (195–208 PRU): verify compliance/PPI interaction and consider switching P2Y12 agent.'
    };
  }
  if (pru < 60) {
    return {
      pru,
      category: pru <= 20 ? 'EXTREME HYPER-RESPONDER (Severe Bleed Hazard)' : 'HYPER-RESPONDER (Hemorrhagic Risk)',
      level: pru <= 20 ? 'danger' : 'warn',
      action: 'Excess platelet inhibition (<60 PRU): elevated groin/ICH bleeding risk; check de-escalation protocol if clinically appropriate.'
    };
  }
  return {
    pru,
    category: 'THERAPEUTIC DAPT WINDOW (60–194 PRU)',
    level: 'ok',
    action: 'Adequate P2Y12 inhibition for braided flow diverter or stent-assisted coiling.'
  };
}

/**
 * Renders the interactive biplane angiogram / CTA canvas with optional local image + 2-point calibration.
 */
export function renderAngiogramCanvas(canvas, ctxState) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = isLight ? '#0f172a' : '#060b14';
  ctx.fillRect(0, 0, w, h);

  // Subtle angiogram grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  if (ctxState.loadedImage) {
    const img = ctxState.loadedImage;
    const scale = Math.min((w - 20) / img.width, (h - 20) / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const ox = (w - drawW) / 2;
    const oy = (h - drawH) / 2;
    ctx.drawImage(img, ox, oy, drawW, drawH);
  } else {
    // Render crisp synthetic biplane DSA vessel + aneurysm silhouette scaled to morphometry
    const m = ctxState.morph;
    const pxPerMm = ctxState.pxPerMm || 16;
    const baselineY = h * 0.72;
    const cx = w * 0.48;
    const neckPx = m.neckMm * pxPerMm;
    const domeW = m.domeWidthMm * pxPerMm;
    const domeH = m.domeHeightMm * pxPerMm;
    const proxR = (m.parentProxMm * pxPerMm) / 2;
    const distR = (m.parentDistMm * pxPerMm) / 2;

    // Parent vessel tapered lumen
    const radAngle = ((180 - m.inflowAngleDeg) * Math.PI) / 180;
    const domeCx = cx + Math.sin(radAngle) * (domeH * 0.45);
    const domeCy = baselineY - proxR - domeH * 0.52;

    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;

    ctx.beginPath();
    ctx.moveTo(40, baselineY - proxR);
    ctx.lineTo(cx - neckPx / 2, baselineY - proxR);
    // Dome curve
    ctx.bezierCurveTo(
      domeCx - domeW * 0.72,
      baselineY - proxR - domeH * 0.35,
      domeCx - domeW * 0.58,
      domeCy - domeH * 0.55,
      domeCx,
      domeCy - domeH * 0.52
    );
    ctx.bezierCurveTo(
      domeCx + domeW * 0.58,
      domeCy - domeH * 0.55,
      domeCx + domeW * 0.72,
      baselineY - distR - domeH * 0.35,
      cx + neckPx / 2,
      baselineY - distR
    );
    ctx.lineTo(w - 40, baselineY - distR);
    ctx.lineTo(w - 40, baselineY + distR);
    ctx.lineTo(cx, baselineY + (proxR + distR) / 2);
    ctx.lineTo(40, baselineY + proxR);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Multi-lobe daughter sac visualization
    if (m.morphology === 'multilobe') {
      const sacR = Math.max(12, domeW * 0.24);
      ctx.beginPath();
      ctx.arc(domeCx + domeW * 0.34, domeCy - domeH * 0.38, sacR, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(251, 113, 133, 0.24)';
      ctx.fill();
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Visual coil/WEB density lattice inside dome
    const packRatio = Math.min(1, (ctxState.packingPct || 0) / 30);
    if (packRatio > 0.03) {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.6;
      const loops = Math.max(2, Math.round(packRatio * 10));
      for (let k = 0; k < loops; k += 1) {
        const f = (k + 1) / (loops + 1);
        ctx.beginPath();
        ctx.ellipse(domeCx, domeCy, Math.max(4, (domeW * 0.44) * (1 - f * 0.35)), Math.max(4, (domeH * 0.42) * (1 - f * 0.35)), k * 0.45, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Neck plane & inflow vector
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - neckPx / 2, baselineY - proxR);
    ctx.lineTo(cx + neckPx / 2, baselineY - distR);
    ctx.stroke();

    ctx.strokeStyle = '#fb7185';
    ctx.beginPath();
    ctx.moveTo(cx - 50, baselineY);
    ctx.lineTo(cx, baselineY);
    ctx.lineTo(domeCx, domeCy);
    ctx.stroke();
    ctx.setLineDash([]);

    // Dimension labels
    ctx.font = 'bold 12px ui-monospace, Menlo, monospace';
    ctx.fillStyle = '#f1f5f9';
    ctx.fillText(`Dome H ${m.domeHeightMm.toFixed(1)} x W ${m.domeWidthMm.toFixed(1)} mm`, domeCx - 82, Math.max(24, domeCy - domeH * 0.62));
    ctx.fillStyle = '#34d399';
    ctx.fillText(`Neck ${m.neckMm.toFixed(1)} mm · D/N ${m.domeToNeckRatio.toFixed(2)} · AR ${m.aspectRatio.toFixed(2)}`, cx - 105, baselineY + proxR + 22);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`Prox ${m.parentProxMm.toFixed(1)} mm`, 48, baselineY - proxR - 10);
    ctx.fillText(`Dist ${m.parentDistMm.toFixed(1)} mm`, w - 135, baselineY - distR - 10);
    ctx.fillStyle = '#fb7185';
    ctx.fillText(`Inflow ${m.inflowAngleDeg} deg`, cx - 125, baselineY - 10);
  }

  // Calibration points & scale ruler
  if (ctxState.calPts && ctxState.calPts.length > 0) {
    ctx.strokeStyle = '#38bdf8';
    ctx.fillStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctxState.calPts.forEach((pt, i) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(i === 0 ? 'CAL A' : 'CAL B', pt.x + 8, pt.y - 6);
    });
    if (ctxState.calPts.length === 2) {
      const [a, b] = ctxState.calPts;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  }

  if (ctxState.measPts && ctxState.measPts.length > 0) {
    ctx.strokeStyle = '#f59e0b';
    ctx.fillStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctxState.measPts.forEach((pt, i) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(i === 0 ? 'M1' : 'M2', pt.x + 8, pt.y + 12);
    });
    if (ctxState.measPts.length === 2) {
      const [a, b] = ctxState.measPts;
      const distPx = Math.hypot(b.x - a.x, b.y - a.y);
      const distMm = distPx / (ctxState.pxPerMm || 16);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.fillText(`${distMm.toFixed(1)} mm`, (a.x + b.x) / 2 + 6, (a.y + b.y) / 2 - 6);
    }
  }

  // Bottom-right scale bar (10 mm)
  const pxScale = Math.min(240, 10 * (ctxState.pxPerMm || 16));
  const barX = w - pxScale - 20;
  const barY = h - 18;
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(barX, barY);
  ctx.lineTo(barX + pxScale, barY);
  ctx.moveTo(barX, barY - 5);
  ctx.lineTo(barX, barY + 5);
  ctx.moveTo(barX + pxScale, barY - 5);
  ctx.lineTo(barX + pxScale, barY + 5);
  ctx.stroke();
  ctx.font = 'bold 11px ui-monospace, Menlo, monospace';
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText(`10.0 mm (${(ctxState.pxPerMm || 16).toFixed(1)} px/mm)`, barX, barY - 8);
}

/**
 * Renders the Tapered Flow-Diverter Foreshortening & Braided Metal-Coverage Simulator Canvas.
 */
export function renderFlowDiverterCanvas(canvas, morph, fd) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#060b14';
  ctx.fillRect(0, 0, w, h);

  const midY = h * 0.56;
  const leftX = 70;
  const rightX = w - 70;
  const spanX = rightX - leftX;
  const pxPerMmY = 14;
  const proxR = (morph.parentProxMm * pxPerMmY) / 2;
  const distR = (morph.parentDistMm * pxPerMmY) / 2;

  // Parent artery walls
  ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(leftX, midY - proxR);
  ctx.lineTo(rightX, midY - distR);
  ctx.lineTo(rightX, midY + distR);
  ctx.lineTo(leftX, midY + proxR);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Neck cutout on superior wall
  const neckW = Math.min(spanX * 0.42, morph.neckMm * 14);
  const neckL = leftX + spanX * 0.5 - neckW / 2;
  const neckR = neckL + neckW;
  ctx.fillStyle = 'rgba(251, 113, 133, 0.22)';
  ctx.strokeStyle = '#fb7185';
  ctx.beginPath();
  ctx.arc(leftX + spanX * 0.5, midY - (proxR + distR) / 2, neckW * 0.48, Math.PI, 0);
  ctx.fill();
  ctx.stroke();

  // Deployed braided flow-diverter segment length proportional to deployedLengthMm vs max 40 mm
  const stentPxLen = Math.min(spanX * 0.94, Math.max(80, (fd.deployedLengthMm / 36) * spanX));
  const stentStart = leftX + (spanX - stentPxLen) / 2;
  const stentEnd = stentStart + stentPxLen;

  // Draw braided diamond mesh reflecting local braid angle along taper
  ctx.save();
  ctx.strokeStyle = fd.malappositionProx ? '#fb7185' : '#10b981';
  ctx.lineWidth = 1.4;
  const steps = 26;
  for (let i = 0; i < steps; i += 1) {
    const f0 = i / steps;
    const f1 = (i + 1) / steps;
    const x0 = stentStart + f0 * stentPxLen;
    const x1 = stentStart + f1 * stentPxLen;
    const t0 = (x0 - leftX) / spanX;
    const t1 = (x1 - leftX) / spanX;
    const r0 = (Math.min(fd.nominalDiameterMm, morph.parentProxMm + (morph.parentDistMm - morph.parentProxMm) * t0) * pxPerMmY) / 2;
    const r1 = (Math.min(fd.nominalDiameterMm, morph.parentProxMm + (morph.parentDistMm - morph.parentProxMm) * t1) * pxPerMmY) / 2;

    for (let row = -2; row <= 2; row += 1) {
      const yTop0 = midY + (row / 2.5) * r0;
      const yBot1 = midY + ((row + 1) / 2.5) * r1;
      ctx.beginPath();
      ctx.moveTo(x0, yTop0);
      ctx.lineTo(x1, yBot1);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x0, midY - (row / 2.5) * r0);
      ctx.lineTo(x1, midY - ((row + 1) / 2.5) * r1);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Nominal vs Deployed length ruler comparison
  const nomPxLen = Math.min(spanX * 0.94, (fd.nominalLengthMm / 36) * spanX);
  const nomStart = leftX + (spanX - nomPxLen) / 2;
  const yNom = h - 36;
  const yDep = h - 18;

  ctx.font = 'bold 11px ui-monospace, Menlo, monospace';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(nomStart, yNom);
  ctx.lineTo(nomStart + nomPxLen, yNom);
  ctx.stroke();
  ctx.fillStyle = '#94a3b8';
  ctx.fillText(`Nominal ${fd.nominalDiameterMm.toFixed(2)} x ${fd.nominalLengthMm} mm`, 14, yNom + 4);

  ctx.strokeStyle = '#10b981';
  ctx.beginPath();
  ctx.moveTo(stentStart, yDep);
  ctx.lineTo(stentEnd, yDep);
  ctx.stroke();
  ctx.fillStyle = '#34d399';
  ctx.fillText(`Deployed ${fd.deployedLengthMm} mm (${fd.lengthDeltaMm >= 0 ? '+' : ''}${fd.lengthDeltaMm} mm)`, 14, yDep + 4);

  // Metal coverage annotation over neck
  ctx.fillStyle = '#f1f5f9';
  ctx.fillText(`Neck Cov: ${fd.neckCoveragePct}% · Prox: ${fd.proxCoveragePct}% · Dist: ${fd.distCoveragePct}%`, leftX, 24);
  ctx.fillStyle = '#f59e0b';
  ctx.fillText(`Landing Margin: ${fd.landingMarginEachSideMm} mm/side`, rightX - 210, 24);
}
