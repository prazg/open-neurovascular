/**
 * Tab 2 Domain Engine: AVM & Dural AVF Angio-Architectural Stratifier
 * Simultaneous Spetzler-Martin (1–5), Lawton-Young Supp-SM (2–10),
 * Endovascular Buffalo Score (1–5), Pollock-Flickinger Modified RBAS,
 * Borden (I–III) & Cognard (I–V) dAVF CVD Topology SVG & Onyx/NBCA Safety Guard.
 *
 * Verified Literature:
 * - Spetzler RF, Martin NA. J Neurosurg. 1986 (PMID 3760956)
 * - Lawton MT et al. Supplementary AVM scale. Neurosurgery. 2010 (PMID 20190666)
 * - Dumont TM et al. Buffalo score. Surg Neurol Int. 2015 (PMID 25657856)
 * - Pollock BE, Flickinger JC. Modified RBAS. Neurosurgery. 2008 (PMID 18797353)
 * - Cognard C et al. dAVF classification. Radiology. 1995 (PMID 7862961)
 * - Borden JA et al. dAVF classification. J Neurosurg. 1995 (PMID 7815143)
 */

export const AVM_DAVF_PRESETS = [
  {
    id: 'sm2-frontal-compact',
    name: 'SM II Left Frontal Compact AVM',
    meta: '2.6 cm · Supp-SM 4 · Buffalo 2',
    avm: {
      sizeCm: 2.6,
      eloquent: false,
      deepDrainage: false,
      ageYears: 28,
      unruptured: false,
      diffuse: false,
      pediclesCount: 2,
      pediclesSmallLe1mm: false,
      volumeMl: 4.8,
      rbasDeepLoc: 0
    },
    davfType: 'I'
  },
  {
    id: 'sm4-thalamic-eloquent',
    name: 'SM IV Deep Thalamic AVM',
    meta: '3.8 cm · Supp-SM 8 · RBAS 2.28',
    avm: {
      sizeCm: 3.8,
      eloquent: true,
      deepDrainage: true,
      ageYears: 45,
      unruptured: true,
      diffuse: true,
      pediclesCount: 5,
      pediclesSmallLe1mm: true,
      volumeMl: 10.8,
      rbasDeepLoc: 1
    },
    davfType: 'III'
  },
  {
    id: 'davf-cognard-iv',
    name: 'Tentorial dAVF Cognard IV / Borden III',
    meta: 'Direct CVD + Venous Ectasia (>15%/yr)',
    avm: {
      sizeCm: 2.2,
      eloquent: true,
      deepDrainage: true,
      ageYears: 54,
      unruptured: false,
      diffuse: false,
      pediclesCount: 3,
      pediclesSmallLe1mm: true,
      volumeMl: 3.2,
      rbasDeepLoc: 0
    },
    davfType: 'IV'
  },
  {
    id: 'davf-cognard-iib',
    name: 'Transverse Sinus dAVF Cognard IIb / Borden II',
    meta: 'Sinus + Retrograde CVD Reflux',
    avm: {
      sizeCm: 3.1,
      eloquent: false,
      deepDrainage: false,
      ageYears: 48,
      unruptured: true,
      diffuse: false,
      pediclesCount: 4,
      pediclesSmallLe1mm: false,
      volumeMl: 5.5,
      rbasDeepLoc: 0
    },
    davfType: 'IIb'
  }
];

export const COGNARD_TYPES = [
  {
    type: 'I',
    borden: 'I',
    cvd: false,
    sinusReflux: false,
    ectasia: false,
    spinal: false,
    label: 'Cognard I (Borden I)',
    drainage: 'Anterograde drainage into dural venous sinus only; no cortical venous reflux (CVD).',
    naturalHistory: 'Benign (~0% annual ICH risk); pulse-synchronous tinnitus.',
    management: 'Conservative observation vs palliative arterial embolization if disabling bruit.',
    level: 'ok'
  },
  {
    type: 'IIa',
    borden: 'I',
    cvd: false,
    sinusReflux: true,
    ectasia: false,
    spinal: false,
    label: 'Cognard IIa (Borden I)',
    drainage: 'Retrograde reflux into dural venous sinus(es) due to downstream stenosis/occlusion; no CVD.',
    naturalHistory: 'Low hemorrhage (~0–1%/yr), but intracranial venous hypertension / papilledema risk.',
    management: 'Transvenous sinus recanalization / targeted embolization if visual or ICP symptoms.',
    level: 'warn'
  },
  {
    type: 'IIb',
    borden: 'II',
    cvd: true,
    sinusReflux: false,
    ectasia: false,
    spinal: false,
    label: 'Cognard IIb (Borden II)',
    drainage: 'Anterograde sinus drainage WITH retrograde Cortical Venous Reflux (CVD).',
    naturalHistory: 'Aggressive (~8% annual ICH / ~15% NHND event rate).',
    management: 'Curative obliteration of fistulous foot / cortical venous exit (transarterial Onyx or transvenous coil/Onyx).',
    level: 'danger'
  },
  {
    type: 'IIa+b',
    borden: 'II',
    cvd: true,
    sinusReflux: true,
    ectasia: false,
    spinal: false,
    label: 'Cognard IIa+b (Borden II)',
    drainage: 'Retrograde dural sinus reflux AND retrograde Cortical Venous Reflux (CVD).',
    naturalHistory: 'Aggressive (~8–10% annual ICH + progressive venous congestion).',
    management: 'Urgent endovascular or surgical disconnection of cortical venous reflux and sinus shunt.',
    level: 'danger'
  },
  {
    type: 'III',
    borden: 'III',
    cvd: true,
    sinusReflux: false,
    ectasia: false,
    spinal: false,
    label: 'Cognard III (Borden III)',
    drainage: 'Direct Cortical Venous Drainage (CVD) WITHOUT dural sinus drainage.',
    naturalHistory: 'High rupture hazard (~10% annual hemorrhage + ~15% NHND).',
    management: 'Prompt curative disconnection of draining vein foot (transarterial Onyx/NBCA or microsurgical clipping).',
    level: 'danger'
  },
  {
    type: 'IV',
    borden: 'III',
    cvd: true,
    sinusReflux: false,
    ectasia: true,
    spinal: false,
    label: 'Cognard IV (Borden III)',
    drainage: 'Direct CVD with focal Venous Ectasia (>5 mm or >3x parent cortical vein caliber).',
    naturalHistory: 'Highest intracranial rupture hazard (>15–20% annual hemorrhage).',
    management: 'URGENT definitive disconnection — ensure embolic agent reaches proximal venous foot without premature distal trap.',
    level: 'danger'
  },
  {
    type: 'V',
    borden: 'III',
    cvd: true,
    sinusReflux: false,
    ectasia: false,
    spinal: true,
    label: 'Cognard V (Borden III)',
    drainage: 'Direct drainage into Spinal Perimedullary Veins.',
    naturalHistory: 'Progressive ascending myelopathy (Foix-Alajouanine syndrome) & hemorrhage.',
    management: 'Urgent obliteration of craniocervical/tentorial dural shunt foot (surgery or transarterial NBCA/Onyx).',
    level: 'danger'
  }
];

export const ONYX_NBCA_CHECKLIST = [
  {
    id: 'avm-venous-outlet',
    title: 'Prevent Premature Venous-Outlet Occlusion',
    detail: 'Do NOT seal the dominant draining vein before occluding arterial inflow & nidal compartment — abrupt intranidal pressure surge causes catastrophic rupture.'
  },
  {
    id: 'avm-en-passage',
    title: 'Distinguish En-Passage vs Terminal Feeders',
    detail: 'Perform superselective microcatheter angiography (and Wada/propofol check if eloquent) to avoid Onyx/NBCA reflux into normal distal cortical branches.'
  },
  {
    id: 'avm-plug-push',
    title: 'Onyx Plug-and-Push / Detachable Tip / Balloon Guard',
    detail: 'Maintain controlled proximal plug (<=1.5–2 cm safe reflux margin) using detachable-tip catheter (Apollo/Sonic) or dual-lumen balloon (Scepter) prior to venous penetration.'
  },
  {
    id: 'avm-bp-control',
    title: 'Post-Embolization Normal Perfusion Pressure Breakthrough (NPPB) Guard',
    detail: 'Control SBP strictly (100–120 mmHg) after large AVM nidus reduction and reverse/hold anticoagulation per institutional hemostasis protocol.'
  }
];

/**
 * Simultaneously computes Spetzler-Martin (1–5), Lawton-Young Supplementary (1–5, Supp-SM 2–10),
 * Endovascular Buffalo Score (1–5), and Pollock-Flickinger Modified RBAS.
 */
export function computeAvmScores(p) {
  const sizeCm = Math.max(0.5, Number(p.sizeCm) || 2.5);
  const eloquent = Boolean(p.eloquent);
  const deepDrainage = Boolean(p.deepDrainage);
  const ageYears = Math.max(1, Math.min(100, Number(p.ageYears) || 35));
  const unruptured = Boolean(p.unruptured);
  const diffuse = Boolean(p.diffuse);
  const pediclesCount = Math.max(1, Math.round(Number(p.pediclesCount) || 2));
  const pediclesSmallLe1mm = Boolean(p.pediclesSmallLe1mm);
  const volumeMl = Math.max(0.2, Number(p.volumeMl) || 4.0);
  const rbasDeepLoc = Number(p.rbasDeepLoc) === 1 ? 1 : 0;

  // 1. Spetzler-Martin (1986, PMID 3760956)
  const smSizePts = sizeCm < 3.0 ? 1 : sizeCm <= 6.0 ? 2 : 3;
  const smEloqPts = eloquent ? 1 : 0;
  const smDeepPts = deepDrainage ? 1 : 0;
  const smGrade = smSizePts + smEloqPts + smDeepPts; // 1..5

  // 2. Lawton-Young Supplementary (2010, PMID 20190666)
  const lyAgePts = ageYears < 20 ? 1 : ageYears <= 40 ? 2 : 3;
  const lyUnrupturedPts = unruptured ? 1 : 0;
  const lyDiffusePts = diffuse ? 1 : 0;
  const lySuppScore = lyAgePts + lyUnrupturedPts + lyDiffusePts; // 1..5
  const suppSmTotal = smGrade + lySuppScore; // 2..10

  // 3. Buffalo Score (Dumont 2015, PMID 25657856)
  const bufPedPts = pediclesCount <= 2 ? 1 : pediclesCount <= 4 ? 2 : 3;
  const bufDiamPts = pediclesSmallLe1mm ? 1 : 0;
  const bufEloqPts = eloquent ? 1 : 0;
  const buffaloScore = bufPedPts + bufDiamPts + bufEloqPts; // 1..5

  // 4. Pollock-Flickinger Modified RBAS (2008, PMID 18797353)
  const rbas = 0.1 * volumeMl + 0.02 * ageYears + 0.3 * rbasDeepLoc;
  let rbasObliteration = 'High (~80–88% single-fraction obliteration without new deficit)';
  if (rbas > 2.0) rbasObliteration = 'Low (<45–50% single-fraction) — consider volume-staged SRS or multimodality';
  else if (rbas > 1.5) rbasObliteration = 'Moderate-Low (~55–65%) — consider targeted embolization/staging';
  else if (rbas > 1.0) rbasObliteration = 'Good (~70–78% single-fraction obliteration)';

  // Integrated modality comparison
  let surgicalLevel = 'ok';
  let surgicalSummary = `Supp-SM ${suppSmTotal} (<=6): Favorable microsurgical resection corridor.`;
  if (suppSmTotal >= 7) {
    surgicalLevel = 'danger';
    surgicalSummary = `Supp-SM ${suppSmTotal} (>=7): High microsurgical morbidity risk; weigh SRS or conservative management if unruptured (ARUBA considerations).`;
  } else if (suppSmTotal === 6 || smGrade === 3) {
    surgicalLevel = 'warn';
    surgicalSummary = `SM ${smGrade} / Supp-SM ${suppSmTotal}: Intermediate surgical risk — preoperative feeder embolization or multimodality review advised.`;
  }

  let endoSummary = `Buffalo ${buffaloScore}/5: Low endovascular risk — amenable to curative or pre-op targeted embolization.`;
  if (buffaloScore >= 4) {
    endoSummary = `Buffalo ${buffaloScore}/5: Elevated microcatheter perforation/ischemic risk (>=4) due to small/numerous pedicles & eloquence.`;
  } else if (buffaloScore === 3) {
    endoSummary = `Buffalo ${buffaloScore}/5: Moderate endovascular complexity — use detachable-tip/dual-lumen catheter discipline.`;
  }

  return {
    smGrade,
    smBreakdown: `Size ${smSizePts} + Eloq ${smEloqPts} + Deep ${smDeepPts}`,
    lySuppScore,
    lyBreakdown: `Age ${lyAgePts} + Unrupt ${lyUnrupturedPts} + Diffuse ${lyDiffusePts}`,
    suppSmTotal,
    buffaloScore,
    buffaloBreakdown: `Pedicles ${bufPedPts} + Diam<=1mm ${bufDiamPts} + Eloq ${bufEloqPts}`,
    rbas: Number(rbas.toFixed(2)),
    rbasObliteration,
    surgicalLevel,
    surgicalSummary,
    endoSummary
  };
}

/**
 * Evaluates dAVF Cognard (I–V) & Borden (I–III) classification.
 */
export function evaluateDavf(cognardType) {
  return COGNARD_TYPES.find((c) => c.type === cognardType) || COGNARD_TYPES[0];
}

/**
 * Renders an accessible interactive SVG topology diagram for Borden (I–III) & Cognard (I–V) dAVFs.
 */
export function renderDavfTopologySvg(cognardType) {
  const info = evaluateDavf(cognardType);
  const hasCvd = info.cvd;
  const hasSinusReflux = info.sinusReflux;
  const hasEctasia = info.ectasia;
  const hasSpinal = info.spinal;
  const isolatedDirect = info.borden === 'III';

  const sinusStroke = isolatedDirect ? '#64748b' : hasSinusReflux ? '#f59e0b' : '#38bdf8';
  const cvdStroke = hasCvd ? '#fb7185' : '#475569';
  const cvdDash = hasCvd ? '' : 'stroke-dasharray="5 4"';

  return `
    <svg viewBox="0 0 640 310" role="img" aria-label="Borden and Cognard dAVF venous drainage topology diagram">
      <defs>
        <marker id="arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
        </marker>
        <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
        </marker>
        <marker id="arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185" />
        </marker>
      </defs>

      <rect x="0" y="0" width="640" height="310" rx="10" fill="#060b14" />

      <!-- Title badge -->
      <text x="20" y="26" fill="#f1f5f9" font-size="13" font-weight="700" font-family="ui-monospace, Menlo, monospace">
        ${info.label} · CVD: ${hasCvd ? 'PRESENT (AGGRESSIVE)' : 'ABSENT (BENIGN / SINUS ONLY)'}
      </text>

      <!-- Dural Arterial Feeders (Left) -->
      <path d="M32 110 C95 110, 140 135, 220 148" fill="none" stroke="#fb7185" stroke-width="3" marker-end="url(#arrow-rose)" />
      <path d="M32 160 C100 160, 145 155, 220 154" fill="none" stroke="#fb7185" stroke-width="3" marker-end="url(#arrow-rose)" />
      <path d="M32 210 C95 210, 140 175, 220 160" fill="none" stroke="#fb7185" stroke-width="2.5" marker-end="url(#arrow-rose)" />
      <text x="24" y="94" fill="#fb7185" font-size="11" font-weight="700">Dural Feeders (MMA / Occipital)</text>

      <!-- Fistulous Shunt Zone -->
      <circle cx="236" cy="154" r="18" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" stroke-width="2.5" />
      <text x="195" y="192" fill="#f59e0b" font-size="11" font-weight="700">Fistulous Foot</text>

      <!-- Dural Venous Sinus Channel (Horizontal Band) -->
      <rect x="248" y="132" width="356" height="44" rx="14" fill="rgba(56, 189, 248, 0.1)" stroke="${sinusStroke}" stroke-width="2.5" />
      <text x="342" y="160" fill="#cbd5e1" font-size="12" font-weight="700">
        ${isolatedDirect ? 'Dural Sinus Bypassed / Isolated (Borden III)' : 'Dural Venous Sinus (Transverse / Cavernous)'}
      </text>

      ${
        !isolatedDirect
          ? `<line x1="275" y1="145" x2="575" y2="145" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arrow-cyan)" />`
          : ''
      }
      ${
        hasSinusReflux
          ? `<line x1="470" y1="166" x2="290" y2="166" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#arrow-amber)" />
             <text x="295" y="195" fill="#f59e0b" font-size="11" font-weight="700">Retrograde Sinus Reflux (IIa)</text>`
          : ''
      }

      <!-- Cortical Bridging Vein (Upward into Cortex) -->
      <path d="M360 132 C360 95, 395 75, 485 68" fill="none" stroke="${cvdStroke}" stroke-width="${hasCvd ? '4' : '2'}" ${cvdDash} />
      ${
        hasCvd
          ? `<path d="M365 122 C372 95, 405 78, 468 70" fill="none" stroke="#fb7185" stroke-width="2.6" marker-end="url(#arrow-rose)" />`
          : ''
      }
      <text x="385" y="54" fill="${hasCvd ? '#fb7185' : '#94a3b8'}" font-size="11.5" font-weight="700">
        ${hasCvd ? 'CORTICAL VENOUS REFLUX (CVD) -> Parenchymal Congestion' : 'Cortical Vein (Normal Anterograde — No Reflux)'}
      </text>

      ${
        hasEctasia
          ? `<circle cx="496" cy="67" r="19" fill="rgba(251, 113, 133, 0.32)" stroke="#fb7185" stroke-width="3" />
             <text x="522" y="71" fill="#fb7185" font-size="11" font-weight="700">Venous Ectasia (Cognard IV)</text>`
          : ''
      }

      ${
        hasSpinal
          ? `<path d="M254 170 C285 215, 330 235, 345 288" fill="none" stroke="#fb7185" stroke-width="3.6" marker-end="url(#arrow-rose)" />
             <text x="362" y="268" fill="#fb7185" font-size="11.5" font-weight="700">Spinal Perimedullary Venous Drainage (Cognard V)</text>`
          : ''
      }

      <!-- Legend -->
      <text x="20" y="294" fill="#94a3b8" font-size="10.5" font-family="ui-monospace, Menlo, monospace">
        Borden Type ${info.borden} · ${hasCvd ? 'HIGH RUPTURE / NHND RISK — CURATIVE DISCONNECTION INDICATED' : 'NO CVD — SINUS-CONFINED DRAINAGE'}
      </text>
    </svg>
  `;
}
