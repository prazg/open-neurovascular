/**
 * Tab 3 Domain Engine: Moyamoya Suzuki/Berlin Grader, STA-MCA Poiseuille Cut-Flow
 * & Fish-Mouth Arteriotomy Simulator, Charbel Cut-Flow Index (CFI >= 0.50) &
 * Post-Bypass Normocapnic / MAP ICU Hyperperfusion Syndrome (CHS) Guard.
 *
 * Verified Literature:
 * - Amin-Hanjani S, Charbel FT et al. Cut Flow Index. Neurosurgery. 2005 (PMID 15799795)
 * - Suzuki J, Takaku A. Cerebrovascular moyamoya disease. Arch Neurol. 1969 (PMID 5775283)
 * - Czabanka M et al. Berlin Grading System. Cerebrovasc Dis. 2011 (PMID 21576942)
 */

export const BYPASS_PRESETS = [
  {
    id: 'moyamoya-suzuki3-berlin2',
    name: 'Moyamoya Suzuki III · Berlin II (Steal)',
    meta: 'STA 1.5 -> M4 1.0 mm · CFI 0.72',
    params: {
      suzukiStage: 'III',
      berlinDsa: 2,
      berlinMri: 0,
      berlinCvr: 2,
      staDiamMm: 1.5,
      m4DiamMm: 1.0,
      bevelAngleDeg: 45,
      deltaPMmHg: 50,
      pedicleLenCm: 7.0,
      cutFlowMlMin: 42,
      bypassFlowMlMin: 30,
      icuMapMmHg: 84,
      icuSbpMmHg: 122,
      icuPaco2MmHg: 38
    }
  },
  {
    id: 'moyamoya-suzuki5-chs-risk',
    name: 'Moyamoya Suzuki V · Berlin III (CHS Watch)',
    meta: 'Severe CVR Steal · High Reperfusion Hazard',
    params: {
      suzukiStage: 'V',
      berlinDsa: 3,
      berlinMri: 1,
      berlinCvr: 2,
      staDiamMm: 1.7,
      m4DiamMm: 1.1,
      bevelAngleDeg: 40,
      deltaPMmHg: 55,
      pedicleLenCm: 6.5,
      cutFlowMlMin: 48,
      bypassFlowMlMin: 39,
      icuMapMmHg: 102,
      icuSbpMmHg: 152,
      icuPaco2MmHg: 46
    }
  },
  {
    id: 'ica-occlusion-low-flow',
    name: 'Symptomatic ICA Occlusion + Poor CVR',
    meta: 'Standard STA-MCA · CFI 0.65',
    params: {
      suzukiStage: 'I',
      berlinDsa: 1,
      berlinMri: 1,
      berlinCvr: 2,
      staDiamMm: 1.6,
      m4DiamMm: 1.1,
      bevelAngleDeg: 45,
      deltaPMmHg: 48,
      pedicleLenCm: 7.5,
      cutFlowMlMin: 40,
      bypassFlowMlMin: 26,
      icuMapMmHg: 86,
      icuSbpMmHg: 126,
      icuPaco2MmHg: 37
    }
  },
  {
    id: 'failed-cfi-revision',
    name: 'Low Cut-Flow Index Trap (CFI < 0.50)',
    meta: 'Heel/Toe Stenosis or Pedicle Spasm Alert',
    params: {
      suzukiStage: 'III',
      berlinDsa: 2,
      berlinMri: 1,
      berlinCvr: 2,
      staDiamMm: 1.3,
      m4DiamMm: 0.9,
      bevelAngleDeg: 78,
      deltaPMmHg: 42,
      pedicleLenCm: 8.5,
      cutFlowMlMin: 44,
      bypassFlowMlMin: 16,
      icuMapMmHg: 68,
      icuSbpMmHg: 96,
      icuPaco2MmHg: 31
    }
  }
];

export const SUZUKI_STAGES = [
  { stage: 'I', title: 'Stage I — Carotid Fork Narrowing', detail: 'Isolated stenosis of the suprasellar internal carotid artery bifurcation without basal moyamoya collaterals.' },
  { stage: 'II', title: 'Stage II — Initiation of Moyamoya', detail: 'Early basal lenticulostriate moyamoya vessels appear; intracerebral main trunks slightly dilated.' },
  { stage: 'III', title: 'Stage III — Intensification of Moyamoya', detail: 'Marked basal smoke-like moyamoya network; progressive reduction/disappearance of MCA and ACA branches (classic surgical peak).' },
  { stage: 'IV', title: 'Stage IV — Minimization of Moyamoya', detail: 'Diminished basal moyamoya vessels with progressive PCA narrowing and early ECA transdural collaterals.' },
  { stage: 'V', title: 'Stage V — Reduction of Moyamoya', detail: 'Further shrinkage of basal moyamoya network; prominent ECA collaterals (ophthalmic, MMA, occipital).' },
  { stage: 'VI', title: 'Stage VI — Disappearance of Moyamoya', detail: 'Complete occlusion of ICA siphon and disappearance of basal moyamoya; cerebral perfusion entirely from ECA/VB collaterals.' }
];

export const BYPASS_ICU_CHECKLIST = [
  { id: 'icu-normocapnia', text: 'Maintain strict Normocapnia (PaCO2 35–40 mmHg): avoid hyperventilation (<34 mmHg vasoconstrictive watershed stroke) and hypercapnia (>44 mmHg luxury CHS).' },
  { id: 'icu-map-window', text: 'Keep tight hemodynamic window (SBP 110–130 mmHg / MAP 75–90 mmHg) using titratable nicardipine/clevidipine or norepinephrine; prevent >20 mmHg surges.' },
  { id: 'icu-chs-signs', text: 'Monitor every 1h for Cerebral Hyperperfusion Syndrome (CHS): ipsilateral pulsatile headache, transient aphasia, focal motor seizure, or CT sulcal hyperemia/ICH.' },
  { id: 'icu-antiplatelet', text: 'Initiate Aspirin 81–100 mg POD 0/1 once postoperative CT excludes hemorrhage; verify STA pulse/Doppler hourly without tight circumferential head wraps.' }
];

/**
 * Computes Berlin Pre-Operative Moyamoya Grade (Czabanka 2011, PMID 21576942).
 * Total Points = DSA (1–3) + MRI (0–1) + CVR (0 or 2) => 1..6 points (Grade I–III).
 */
export function computeBerlinMoyamoyaGrade({ dsaPts, mriPts, cvrPts }) {
  const dsa = Math.min(3, Math.max(1, Number(dsaPts) || 1));
  const mri = Number(mriPts) === 1 ? 1 : 0;
  const cvr = Number(cvrPts) === 2 ? 2 : 0;
  const total = dsa + mri + cvr;

  let grade = 'I';
  let label = 'Grade I (Mild Form · 1–2 pts)';
  let level = 'ok';
  let riskNote = 'Low perioperative ischemic morbidity (~5%); preserved reserve or early compensation.';

  if (total >= 5) {
    grade = 'III';
    label = 'Grade III (Severe Form · 5–6 pts)';
    level = 'danger';
    riskNote = 'High perioperative stroke & postoperative CHS vulnerability — strict normocapnia, tight BP window, and consider staged bilateral surgery.';
  } else if (total >= 3) {
    grade = 'II';
    label = 'Grade II (Moderate Form · 3–4 pts)';
    level = 'warn';
    riskNote = 'Moderate hemodynamic vulnerability (often CVR steal) — revascularization indicated with tight intraoperative & ICU MAP/PaCO2 guard.';
  }

  return {
    total,
    grade,
    label,
    level,
    riskNote,
    breakdown: `DSA ${dsa} + MRI ${mri} + CVR ${cvr}`
  };
}

/**
 * Computes Hagen-Poiseuille donor STA vs recipient M4 flow dynamics & fish-mouth arteriotomy geometry.
 * Q = (pi * deltaP * r^4) / (8 * mu * L)
 */
export function computePoiseuilleBypassFlow({ staDiamMm, m4DiamMm, bevelAngleDeg, deltaPMmHg, pedicleLenCm }) {
  const dSta = Math.max(0.5, Number(staDiamMm) || 1.5);
  const dM4 = Math.max(0.4, Number(m4DiamMm) || 1.0);
  const bevelDeg = Math.min(90, Math.max(25, Number(bevelAngleDeg) || 45));
  const deltaPMmHgSafe = Math.max(15, Number(deltaPMmHg) || 50);
  const lenCm = Math.max(2, Number(pedicleLenCm) || 7.0);

  const rStaM = (dSta / 2) / 1000;
  const rM4M = (dM4 / 2) / 1000;
  const deltaPPa = deltaPMmHgSafe * 133.322;
  const muPas = 0.0035; // blood viscosity ~3.5 cP
  const lenM = lenCm / 100;

  // Theoretical Hagen-Poiseuille capacity of donor STA pedicle in mL/min (1 m^3/s = 6e7 mL/min)
  const qStaM3s = (Math.PI * deltaPPa * Math.pow(rStaM, 4)) / (8 * muPas * lenM);
  const qStaMlMin = qStaM3s * 6e7;

  // Equivalent M4 recipient segment flow resistance sensitivity (r^4 ratio)
  const caliberRatio = dSta / dM4;
  const r4GainFactor = Math.pow(dSta / 1.0, 4);

  // Fish-mouth arteriotomy geometry: area amplification = 1 / sin(bevelAngle)
  const bevelRad = (bevelDeg * Math.PI) / 180;
  const fishMouthFactor = 1 / Math.sin(bevelRad);
  const staAreaMm2 = Math.PI * Math.pow(dSta / 2, 2);
  const m4AreaMm2 = Math.PI * Math.pow(dM4 / 2, 2);
  const orificeAreaMm2 = staAreaMm2 * fishMouthFactor;
  const orificeToM4Ratio = orificeAreaMm2 / m4AreaMm2;
  const arteriotomyLenMm = dSta / Math.sin(bevelRad);

  let geometryStatus = 'ok';
  let geometryText = `Optimal beveled fish-mouth cut (${bevelDeg} deg -> ${arteriotomyLenMm.toFixed(1)} mm arteriotomy, ${fishMouthFactor.toFixed(2)}x orifice expansion). Avoids heel/toe anastomotic stenosis.`;

  if (bevelDeg > 65 || orificeToM4Ratio < 1.2) {
    geometryStatus = 'warn';
    geometryText = `Steep cut angle (${bevelDeg} deg): small orifice expansion (${fishMouthFactor.toFixed(2)}x) risks heel/toe purse-string narrowing. Bevel STA to 40–45 deg fish-mouth.`;
  } else if (dM4 < 0.8) {
    geometryStatus = 'warn';
    geometryText = `Small recipient M4 (${dM4.toFixed(1)} mm): recipient r^4 resistance limits runoff — use delicate 10-0/11-0 interrupted corner sutures and verify Cut-Flow Index.`;
  }

  return {
    staDiamMm: dSta,
    m4DiamMm: dM4,
    bevelAngleDeg: bevelDeg,
    caliberRatio: Number(caliberRatio.toFixed(2)),
    r4GainFactor: Number(r4GainFactor.toFixed(2)),
    qStaMlMin: Number(qStaMlMin.toFixed(1)),
    fishMouthFactor: Number(fishMouthFactor.toFixed(2)),
    orificeAreaMm2: Number(orificeAreaMm2.toFixed(2)),
    orificeToM4Ratio: Number(orificeToM4Ratio.toFixed(2)),
    arteriotomyLenMm: Number(arteriotomyLenMm.toFixed(2)),
    geometryStatus,
    geometryText
  };
}

/**
 * Computes Charbel Cut-Flow Index (CFI = Bypass Flow / Cut Flow; threshold >= 0.50, PMID 15799795).
 */
export function computeCutFlowIndex(cutFlowMlMin, bypassFlowMlMin) {
  const cut = Math.max(1, Number(cutFlowMlMin) || 40);
  const bypass = Math.max(0, Number(bypassFlowMlMin) || 0);
  const cfi = bypass / cut;
  const cfiRounded = Number(cfi.toFixed(2));

  if (cfi >= 0.5) {
    return {
      cutFlowMlMin: cut,
      bypassFlowMlMin: bypass,
      cfi: cfiRounded,
      thresholdMet: true,
      level: 'ok',
      status: `PATENT / HIGH PATENCY THRESHOLD MET (CFI ${cfiRounded.toFixed(2)} >= 0.50)`,
      action: 'Amin-Hanjani / Charbel criteria met (~92% expected patency). Confirm bidirectional M4 filling on ICG videoangiography and avoid kinking pedicle during dural/bone-flap closure.'
    };
  }

  return {
    cutFlowMlMin: cut,
    bypassFlowMlMin: bypass,
    cfi: cfiRounded,
    thresholdMet: false,
    level: 'danger',
    status: `COMPROMISED FLOW ALERT (CFI ${cfiRounded.toFixed(2)} < 0.50)`,
    action: 'Subthreshold CFI (<0.50; ~50% patency risk if left unrevised): immediately inspect anastomosis with ICG/micro-Doppler for heel/toe technical narrowing, STA pedicle twist/vasospasm (apply papaverine), or early anastomotic thrombus.'
  };
}

/**
 * Evaluates post-bypass ICU Normocapnic & MAP guardrails against Cerebral Hyperperfusion Syndrome (CHS) and ischemia.
 */
export function evaluateBypassIcuGuard({ mapMmHg, sbpMmHg, paco2MmHg, berlinGrade, cfi }) {
  const map = Math.max(40, Math.min(160, Number(mapMmHg) || 85));
  const sbp = Math.max(60, Math.min(230, Number(sbpMmHg) || 125));
  const paco2 = Math.max(20, Math.min(65, Number(paco2MmHg) || 38));

  const alerts = [];
  let level = 'ok';

  // PaCO2 Normocapnia Guard (35–40 mmHg target; danger <34 or >44)
  if (paco2 < 34) {
    level = 'danger';
    alerts.push(`HYPOCAPNIA (${paco2} mmHg < 34): Cerebral vasoconstriction threatens watershed ischemia & acute graft thrombosis! Normalize PaCO2 to 35–40 mmHg.`);
  } else if (paco2 > 44) {
    level = 'danger';
    alerts.push(`HYPERCAPNIA (${paco2} mmHg > 44): Vasodilatory luxury hyperperfusion dramatically escalates CHS hemorrhage risk! Target PaCO2 35–40 mmHg.`);
  } else if (paco2 < 35 || paco2 > 41) {
    if (level === 'ok') level = 'warn';
    alerts.push(`Borderline PaCO2 (${paco2} mmHg): Keep strictly inside 35–40 mmHg normocapnic band.`);
  }

  // MAP / SBP Window Guard (MAP 75–90 mmHg, SBP 110–130 mmHg)
  if (map > 95 || sbp > 140) {
    level = 'danger';
    alerts.push(`HYPERPERFUSION HEMODYNAMIC SURGE (MAP ${map} / SBP ${sbp} mmHg): Immediate risk of Cerebral Hyperperfusion Syndrome (CHS) & reperfusion ICH in Berlin Grade ${berlinGrade} cortex! Titrate IV nicardipine to SBP 110–130 / MAP 75–90 mmHg.`);
  } else if (map < 70 || sbp < 100) {
    level = 'danger';
    alerts.push(`HYPOTENSIVE HYPOPERFUSION (MAP ${map} / SBP ${sbp} mmHg): Risk of contralateral watershed stroke and low graft driving pressure (CFI ${cfi}). Support MAP >= 75 mmHg.`);
  } else if (map > 90 || sbp > 130) {
    if (level === 'ok') level = 'warn';
    alerts.push(`Upper-bound BP (MAP ${map} / SBP ${sbp} mmHg): Tighten toward SBP 110–130 mmHg especially for first 72h post-Moyamoya bypass.`);
  }

  if (alerts.length === 0) {
    alerts.push(`ICU GUARD NOMINAL: Strict Normocapnia (PaCO2 ${paco2} mmHg) and MAP/SBP window (${map} / ${sbp} mmHg) maintained within CHS-safe & graft-patent envelope.`);
  }

  return {
    mapMmHg: map,
    sbpMmHg: sbp,
    paco2MmHg: paco2,
    level,
    headline: level === 'danger' ? 'ICU HEMODYNAMIC / CO2 VIOLATION' : level === 'warn' ? 'BORDERLINE WINDOW — TIGHTEN TARGETS' : 'NORMOCAPNIC & CHS-SAFE WINDOW',
    alerts
  };
}

/**
 * Renders the STA-MCA Hagen-Poiseuille & Fish-Mouth Arteriotomy Canvas Simulator.
 */
export function renderBypassFlowCanvas(canvas, flowData, cfiData) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#060b14';
  ctx.fillRect(0, 0, w, h);

  // Subtle millimeter background grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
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

  // Recipient M4 cortical artery horizontal channel
  const m4Y = h * 0.68;
  const m4PxR = Math.max(11, Math.min(34, flowData.m4DiamMm * 18));
  const staPxR = Math.max(12, Math.min(40, flowData.staDiamMm * 18));

  ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.4;
  ctx.fillRect(40, m4Y - m4PxR, w - 80, m4PxR * 2);
  ctx.strokeRect(40, m4Y - m4PxR, w - 80, m4PxR * 2);

  // Donor STA angled end-to-side anastomosis with fish-mouth bevel
  const anastX = w * 0.48;
  const bevelRad = (flowData.bevelAngleDeg * Math.PI) / 180;
  const topX = anastX - 150 * Math.cos(bevelRad);
  const topY = m4Y - m4PxR - Math.max(95, 160 * Math.sin(bevelRad));
  const dx = anastX - topX;
  const dy = m4Y - m4PxR - topY;
  const len = Math.hypot(dx, dy);
  const nx = (-dy / len) * staPxR;
  const ny = (dx / len) * staPxR;

  // Beveled foot along M4 superior wall
  const footSpan = Math.min(130, (staPxR * 2) / Math.sin(bevelRad));
  const heelX = anastX - footSpan * 0.5;
  const toeX = anastX + footSpan * 0.5;

  ctx.fillStyle = cfiData.thresholdMet ? 'rgba(16, 185, 129, 0.22)' : 'rgba(251, 113, 133, 0.22)';
  ctx.strokeStyle = cfiData.thresholdMet ? '#10b981' : '#fb7185';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(topX + nx, topY + ny);
  ctx.lineTo(heelX, m4Y - m4PxR);
  ctx.lineTo(toeX, m4Y - m4PxR);
  ctx.lineTo(topX - nx, topY - ny);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Suture knots along fish-mouth arteriotomy
  ctx.fillStyle = '#f59e0b';
  for (let s = 0; s <= 6; s += 1) {
    const sx = heelX + (s / 6) * (toeX - heelX);
    ctx.beginPath();
    ctx.arc(sx, m4Y - m4PxR, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Parabolic Poiseuille laminar flow arrows inside STA -> M4
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 2;
  [-0.45, 0, 0.45].forEach((frac) => {
    const profileScale = 1 - frac * frac;
    const pStartX = topX + nx * frac + dx * 0.22;
    const pStartY = topY + ny * frac + dy * 0.22;
    const pEndX = pStartX + dx * 0.48 * profileScale;
    const pEndY = pStartY + dy * 0.48 * profileScale;
    ctx.beginPath();
    ctx.moveTo(pStartX, pStartY);
    ctx.lineTo(pEndX, pEndY);
    ctx.stroke();
  });

  // Bidirectional M4 cortical runoff arrows
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(anastX - 30, m4Y);
  ctx.lineTo(80, m4Y);
  ctx.moveTo(92, m4Y - 6);
  ctx.lineTo(80, m4Y);
  ctx.lineTo(92, m4Y + 6);
  ctx.moveTo(anastX + 30, m4Y);
  ctx.lineTo(w - 80, m4Y);
  ctx.moveTo(w - 92, m4Y - 6);
  ctx.lineTo(w - 80, m4Y);
  ctx.lineTo(w - 92, m4Y + 6);
  ctx.stroke();

  // Annotations & CFI gauge box
  ctx.font = 'bold 12px ui-monospace, Menlo, monospace';
  ctx.fillStyle = '#f1f5f9';
  ctx.fillText(`Donor STA ${flowData.staDiamMm.toFixed(1)} mm -> Recipient M4 ${flowData.m4DiamMm.toFixed(1)} mm`, 24, 26);
  ctx.fillStyle = '#f59e0b';
  ctx.fillText(`Fish-Mouth Cut: ${flowData.bevelAngleDeg} deg (${flowData.arteriotomyLenMm} mm · ${flowData.fishMouthFactor}x area)`, 24, 46);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`Poiseuille Q_STA (r^4): ${flowData.qStaMlMin} mL/min`, 24, 66);

  // CFI box top right
  const boxX = w - 255;
  const boxY = 18;
  ctx.fillStyle = cfiData.thresholdMet ? 'rgba(16, 185, 129, 0.18)' : 'rgba(251, 113, 133, 0.22)';
  ctx.strokeStyle = cfiData.thresholdMet ? '#10b981' : '#fb7185';
  ctx.lineWidth = 2;
  ctx.fillRect(boxX, boxY, 235, 62);
  ctx.strokeRect(boxX, boxY, 235, 62);
  ctx.fillStyle = cfiData.thresholdMet ? '#34d399' : '#fb7185';
  ctx.fillText(`Charbel CFI: ${cfiData.cfi.toFixed(2)} (Gate >= 0.50)`, boxX + 12, boxY + 24);
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText(`Cut ${cfiData.cutFlowMlMin} -> Bypass ${cfiData.bypassFlowMlMin} mL/min`, boxX + 12, boxY + 46);

  ctx.fillStyle = '#94a3b8';
  ctx.fillText('Heel', heelX - 28, m4Y - m4PxR - 8);
  ctx.fillText('Toe', toeX + 8, m4Y - m4PxR - 8);
  ctx.fillText('M4 Proximal Bed <-', 48, m4Y + m4PxR + 18);
  ctx.fillText('-> M4 Distal Cortical Runoff', w - 250, m4Y + m4PxR + 18);
}
