/**
 * Main Application Controller for OpenNeuroVascular
 * Wires Tab 1 (Aneurysm Sizing, Flow Diverter, WEB & Coils),
 * Tab 2 (AVM & dAVF Angio-Architectonics), Tab 3 (Moyamoya, STA-MCA Bypass & CHS Guard),
 * Theme Toggle, Offline PWA Service Worker & Printable Neurovascular / Angio Card.
 */

import {
  ANEURYSM_PHANTOMS,
  COIL_DIAMETER_OPTIONS,
  DAPT_SAFETY_CHECKLIST,
  MFISHER_GRADES,
  computeAneurysmMorphometry,
  computeCoilPackingSummary,
  computeFlowDiverterDeployment,
  computePhasesScore,
  computeWebSizing,
  evaluateP2y12Pru,
  renderAngiogramCanvas,
  renderFlowDiverterCanvas
} from './aneurysmSizing.js';
import {
  AVM_DAVF_PRESETS,
  ONYX_NBCA_CHECKLIST,
  computeAvmScores,
  evaluateDavf,
  renderDavfTopologySvg
} from './avmDavf.js';
import {
  BYPASS_ICU_CHECKLIST,
  BYPASS_PRESETS,
  SUZUKI_STAGES,
  computeBerlinMoyamoyaGrade,
  computeCutFlowIndex,
  computePoiseuilleBypassFlow,
  evaluateBypassIcuGuard,
  renderBypassFlowCanvas
} from './bypassFlow.js';

const THEME_KEY = 'open-neurovascular.v1.theme';

const VERIFIED_REFERENCES = [
  {
    pmid: '24290159',
    citation: 'Greving JP et al. Development of the PHASES score for prediction of risk of rupture of intracranial aneurysms. Lancet Neurol. 2014;13(1):59-66.'
  },
  {
    pmid: '15118115',
    citation: 'Sluzewski M et al. Relation between aneurysm volume, packing (>=24%), and compaction in 145 cerebral aneurysms treated with coils. Radiology. 2004;231(3):653-658.'
  },
  {
    pmid: '16823296',
    citation: 'Frontera JA et al. Prediction of symptomatic vasospasm after subarachnoid hemorrhage: the modified Fisher scale. Neurosurgery. 2006;59(1):21-27.'
  },
  {
    pmid: '3760956',
    citation: 'Spetzler RF, Martin NA. A proposed grading system for arteriovenous malformations. J Neurosurg. 1986;65(4):476-483.'
  },
  {
    pmid: '20190666',
    citation: 'Lawton MT et al. A supplementary grading scale for selecting patients with brain arteriovenous malformations for surgery. Neurosurgery. 2010;66(4):702-713.'
  },
  {
    pmid: '25657856',
    citation: 'Dumont TM et al. A proposed grading system for endovascular treatment of cerebral arteriovenous malformations: Buffalo score. Surg Neurol Int. 2015;6:3.'
  },
  {
    pmid: '18797353',
    citation: 'Pollock BE, Flickinger JC. Modification of the radiosurgery-based arteriovenous malformation grading system (RBAS). Neurosurgery. 2008;63(2):239-243.'
  },
  {
    pmid: '7862961',
    citation: 'Cognard C et al. Cerebral dural arteriovenous fistulas: clinical and angiographic correlation with a revised classification of venous drainage. Radiology. 1995;194(3):671-680.'
  },
  {
    pmid: '7815143',
    citation: 'Borden JA, Wu JK, Shucart WA. A proposed classification for spinal and cranial dural arteriovenous fistulous malformations. J Neurosurg. 1995;82(2):166-179.'
  },
  {
    pmid: '15799795',
    citation: 'Amin-Hanjani S, Du X, Mlinarevich N, Meglio G, Zhao M, Charbel FT. The cut flow index: an intraoperative predictor of EC-IC bypass success. Neurosurgery. 2005;56(1 Suppl):75-85.'
  },
  {
    pmid: '5775283',
    citation: 'Suzuki J, Takaku A. Cerebrovascular "moyamoya" disease. Disease showing abnormal net-like vessels in base of brain. Arch Neurol. 1969;20(3):288-299.'
  },
  {
    pmid: '21576942',
    citation: 'Czabanka M et al. Proposal for a new grading of Moyamoya disease in adult patients (Berlin Grading System). Cerebrovasc Dis. 2011;32(1):41-50.'
  }
];

const state = {
  theme: 'dark',
  activeTab: '1',
  selectedPhantomId: ANEURYSM_PHANTOMS[0].id,
  selectedAvmPresetId: AVM_DAVF_PRESETS[0].id,
  selectedBypassPresetId: BYPASS_PRESETS[0].id,
  coils: [...ANEURYSM_PHANTOMS[0].seedCoils],
  loadedImage: null,
  pxPerMm: 16.0,
  calPts: [],
  measPts: [],
  latestSummary: {}
};

function esc(v) {
  return String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ==========================================================================
   Theme Management
   ========================================================================== */
function applyTheme(theme) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-toggle-label');
  const icon = document.getElementById('theme-toggle-icon');
  if (btn) {
    const isLight = state.theme === 'light';
    btn.setAttribute('aria-pressed', String(isLight));
    btn.setAttribute('aria-label', isLight ? 'Switch to dark obsidian theme' : 'Switch to light ivory-slate theme');
    if (label) label.textContent = isLight ? 'Dark Theme' : 'Light Theme';
    if (icon) {
      icon.innerHTML = isLight
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>';
    }
  }
  try {
    window.localStorage.setItem(THEME_KEY, state.theme);
  } catch {
    // Ignore storage errors
  }
  recomputeTab1();
  recomputeTab3();
}

/* ==========================================================================
   Tab Navigation
   ========================================================================== */
function switchTab(tabNum) {
  state.activeTab = String(tabNum);
  for (let i = 1; i <= 3; i += 1) {
    const btn = document.getElementById(`tab-btn-${i}`);
    const panel = document.getElementById(`tab-panel-${i}`);
    const active = String(i) === state.activeTab;
    if (btn) btn.setAttribute('aria-selected', String(active));
    if (panel) panel.hidden = !active;
  }
  if (state.activeTab === '1') recomputeTab1();
  if (state.activeTab === '2') recomputeTab2();
  if (state.activeTab === '3') recomputeTab3();
}

/* ==========================================================================
   Tab 1: Aneurysm Morphometry, Flow Diverter, WEB, Coils, PHASES, mFisher, PRU
   ========================================================================== */
function renderAneurysmPhantoms() {
  const grid = document.getElementById('aneurysm-phantom-grid');
  if (!grid) return;
  grid.innerHTML = ANEURYSM_PHANTOMS.map(
    (ph) => `
      <button type="button" class="preset-chip" data-phantom-id="${esc(ph.id)}" aria-pressed="${String(ph.id === state.selectedPhantomId)}">
        <span class="preset-chip-title">${esc(ph.name)}</span>
        <span class="preset-chip-meta">${esc(ph.region)}</span>
      </button>
    `
  ).join('');
  const active = ANEURYSM_PHANTOMS.find((p) => p.id === state.selectedPhantomId) || ANEURYSM_PHANTOMS[0];
  document.getElementById('phantom-summary-banner').innerHTML = `<strong>${esc(active.name)}:</strong> ${esc(active.summary)}`;
}

function loadAneurysmPhantom(phantomId) {
  const ph = ANEURYSM_PHANTOMS.find((p) => p.id === phantomId);
  if (!ph) return;
  state.selectedPhantomId = ph.id;
  const p = ph.params;

  document.getElementById('an-height-input').value = p.domeHeightMm;
  document.getElementById('an-width-input').value = p.domeWidthMm;
  document.getElementById('an-depth-input').value = p.domeDepthMm;
  document.getElementById('an-neck-input').value = p.neckMm;
  document.getElementById('an-prox-input').value = p.parentProxMm;
  document.getElementById('an-dist-input').value = p.parentDistMm;
  document.getElementById('an-inflow-input').value = p.inflowAngleDeg;
  document.getElementById('an-morph-select').value = p.morphology;
  document.getElementById('an-lobe-pct-input').value = p.secondaryLobePct;

  document.getElementById('fd-diam-input').value = p.fdNominalDiamMm;
  document.getElementById('fd-len-input').value = p.fdNominalLenMm;
  document.getElementById('fd-strands-select').value = String(p.fdStrands);
  document.getElementById('fd-wire-input').value = p.fdWireUm;
  document.getElementById('fd-braid-input').value = p.fdBraidAngleDeg;

  document.getElementById('phases-pop-select').value = p.phasesPopulation;
  document.getElementById('phases-site-select').value = p.phasesSite;
  document.getElementById('phases-htn-chk').checked = Boolean(p.phasesHtn);
  document.getElementById('phases-age70-chk').checked = Boolean(p.phasesAge70);
  document.getElementById('phases-sah-chk').checked = Boolean(p.phasesEarlierSah);
  document.getElementById('mfisher-select').value = String(p.mFisher);
  document.getElementById('pru-input').value = p.pru;

  state.coils = ph.seedCoils.map((c) => ({ ...c }));
  renderAneurysmPhantoms();
  recomputeTab1();
}

function recomputeTab1() {
  const morphInputs = {
    domeHeightMm: document.getElementById('an-height-input').value,
    domeWidthMm: document.getElementById('an-width-input').value,
    domeDepthMm: document.getElementById('an-depth-input').value,
    neckMm: document.getElementById('an-neck-input').value,
    parentProxMm: document.getElementById('an-prox-input').value,
    parentDistMm: document.getElementById('an-dist-input').value,
    inflowAngleDeg: document.getElementById('an-inflow-input').value,
    morphology: document.getElementById('an-morph-select').value,
    secondaryLobePct: document.getElementById('an-lobe-pct-input').value
  };
  const morph = computeAneurysmMorphometry(morphInputs);

  document.getElementById('an-kpi-dn').textContent = String(morph.domeToNeckRatio);
  document.getElementById('an-kpi-ar').textContent = String(morph.aspectRatio);
  document.getElementById('an-kpi-sr').textContent = String(morph.sizeRatio);
  document.getElementById('an-kpi-vol').textContent = `${morph.totalVolumeMm3} mm³`;

  const morphAlert = document.getElementById('an-morph-alert');
  morphAlert.className = `alert-box ${morph.isWideNeck || morph.highRiskMorphology ? 'alert-box--warn' : 'alert-box--ok'}`;
  const neckClass = morph.isWideNeck ? 'Wide-Neck (D/N < 2.0 or Neck >= 4.0 mm — requires WEB, Flow Diverter, or Stent/Balloon assist)' : 'Favorable Narrow Neck (primary coiling feasible)';
  const lobeNote = morph.morphology === 'multilobe' ? ` · Multi-lobe volume (+${morph.secondaryLobePct}% over ${morph.ellipsoidVolumeMm3} mm³ ellipsoid)` : '';
  morphAlert.textContent = `${neckClass} · Taper Delta: ${morph.taperDeltaMm} mm (${morph.parentProxMm} -> ${morph.parentDistMm} mm)${lobeNote}.`;

  // Flow diverter deployment
  const fd = computeFlowDiverterDeployment({
    nominalDiameterMm: document.getElementById('fd-diam-input').value,
    nominalLengthMm: document.getElementById('fd-len-input').value,
    strandCount: document.getElementById('fd-strands-select').value,
    wireDiameterUm: document.getElementById('fd-wire-input').value,
    nominalBraidDeg: document.getElementById('fd-braid-input').value,
    parentProxMm: morph.parentProxMm,
    parentDistMm: morph.parentDistMm,
    neckMm: morph.neckMm
  });

  document.getElementById('fd-kpi-deployed').textContent = `${fd.deployedLengthMm} mm`;
  document.getElementById('fd-kpi-delta').textContent = `${fd.lengthDeltaMm >= 0 ? '+' : ''}${fd.lengthDeltaMm} mm`;
  document.getElementById('fd-kpi-neck-cov').textContent = `${fd.neckCoveragePct}%`;
  document.getElementById('fd-kpi-margin').textContent = `${fd.landingMarginEachSideMm} mm`;

  const fdBox = document.getElementById('fd-status-box');
  fdBox.className = `alert-box alert-box--${fd.statusLevel}`;
  fdBox.textContent = `${fd.statusText} (Cath-to-vessel foreshortening: ${fd.foreshorteningFromCathPct}% from ${fd.constrainedLengthMm} mm constrained length).`;

  renderFlowDiverterCanvas(document.getElementById('fd-sim-canvas'), morph, fd);

  // WEB (+1 / -1)
  const web = computeWebSizing({
    domeWidthMm: morph.domeWidthMm,
    domeDepthMm: morph.domeDepthMm,
    domeHeightMm: morph.domeHeightMm,
    neckMm: morph.neckMm
  });
  document.getElementById('web-rule-target').textContent = web.ruleTargetStr;
  document.getElementById('web-sku-rec').textContent = web.recommendedSku;
  document.getElementById('web-via-rec').textContent = web.recommendedVia;
  document.getElementById('web-comp-pct').textContent = `${web.radialCompressionPct}%`;
  const webBox = document.getElementById('web-status-box');
  webBox.className = `alert-box alert-box--${web.level}`;
  webBox.textContent = web.note;

  // Coils
  const pack = computeCoilPackingSummary(state.coils, morph.totalVolumeMm3);
  document.getElementById('coil-pack-pct-val').textContent = `${pack.packingPct}%`;
  document.getElementById('coil-vol-summary-val').textContent = `${pack.totalCoilVolMm3} / ${morph.totalVolumeMm3} mm³`;

  const bar = document.getElementById('coil-pack-bar');
  bar.style.width = `${Math.min(100, (pack.packingPct / 40) * 100)}%`;
  bar.className = `progress-fill progress-fill--${pack.level}`;

  const coilVerdict = document.getElementById('coil-verdict-box');
  coilVerdict.className = `alert-box alert-box--${pack.level}`;
  coilVerdict.textContent = pack.verdict;

  const tbody = document.getElementById('coil-table-body');
  if (pack.coils.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4">No coils deployed yet — add Framing, Filling, or Finishing coils above.</td></tr>';
  } else {
    tbody.innerHTML = pack.coils
      .map(
        (c) => `
        <tr>
          <td>#${c.index}</td>
          <td>${esc(c.role)}</td>
          <td>${esc(c.diamIn)}" × ${esc(c.lenCm)} cm</td>
          <td>${esc(c.volumeMm3)}</td>
        </tr>
      `
      )
      .join('');
  }

  // PHASES
  const phases = computePhasesScore({
    population: document.getElementById('phases-pop-select').value,
    hypertension: document.getElementById('phases-htn-chk').checked,
    age70Plus: document.getElementById('phases-age70-chk').checked,
    maxDomeMm: morph.maxDomeMm,
    earlierSah: document.getElementById('phases-sah-chk').checked,
    site: document.getElementById('phases-site-select').value
  });
  document.getElementById('phases-score-val').textContent = String(phases.score);
  document.getElementById('phases-risk-val').textContent = `${phases.fiveYearRiskPct}%`;
  const phasesBox = document.getElementById('phases-status-box');
  phasesBox.className = `alert-box alert-box--${phases.level}`;
  phasesBox.textContent = `PHASES ${phases.score} pts (Greving 2014 PMID 24290159): Estimated 5-year unruptured rupture risk = ${phases.fiveYearRiskPct}%. Max sac diameter auto-linked (${morph.maxDomeMm} mm).`;

  // mFisher
  const mfVal = parseInt(document.getElementById('mfisher-select').value, 10) || 0;
  const mf = MFISHER_GRADES.find((g) => g.grade === mfVal) || MFISHER_GRADES[0];
  const mfBox = document.getElementById('mfisher-risk-box');
  mfBox.className = `alert-box ${mf.grade >= 3 ? 'alert-box--danger' : mf.grade >= 1 ? 'alert-box--warn' : 'alert-box--ok'}`;
  mfBox.textContent = `mFisher ${mf.grade}: ${mf.criteria} · ${mf.vasospasmRisk}.`;

  // P2Y12 PRU
  const pruRes = evaluateP2y12Pru(document.getElementById('pru-input').value);
  const pruBox = document.getElementById('pru-status-box');
  pruBox.className = `alert-box alert-box--${pruRes.level}`;
  pruBox.innerHTML = `<strong>${esc(pruRes.category)} (${esc(pruRes.pru)} PRU):</strong> ${esc(pruRes.action)}`;

  // Angiogram canvas
  document.getElementById('angio-px-per-mm-badge').textContent = `Scale: ${state.pxPerMm.toFixed(1)} px/mm`;
  renderAngiogramCanvas(document.getElementById('angio-canvas'), {
    morph,
    packingPct: pack.packingPct,
    loadedImage: state.loadedImage,
    pxPerMm: state.pxPerMm,
    calPts: state.calPts,
    measPts: state.measPts
  });

  state.latestSummary.tab1 = { morph, fd, web, pack, phases, mf, pruRes };
}

function handleAngioCanvasClick(ev) {
  const canvas = document.getElementById('angio-canvas');
  const mode = document.getElementById('angio-mode-select').value;
  if (!canvas || mode === 'inspect') return;

  const rect = canvas.getBoundingClientRect();
  const x = ((ev.clientX - rect.left) / rect.width) * canvas.width;
  const y = ((ev.clientY - rect.top) / rect.height) * canvas.height;

  if (mode === 'calibrate') {
    if (state.calPts.length >= 2) state.calPts = [];
    state.calPts.push({ x, y });
    if (state.calPts.length === 2) {
      const distPx = Math.hypot(state.calPts[1].x - state.calPts[0].x, state.calPts[1].y - state.calPts[0].y);
      const refMm = Math.max(0.5, parseFloat(document.getElementById('angio-ref-mm-input').value) || 10.0);
      if (distPx > 4) {
        state.pxPerMm = distPx / refMm;
      }
    }
  } else if (mode === 'measure') {
    if (state.measPts.length >= 2) state.measPts = [];
    state.measPts.push({ x, y });
    if (state.measPts.length === 2) {
      const distPx = Math.hypot(state.measPts[1].x - state.measPts[0].x, state.measPts[1].y - state.measPts[0].y);
      const distMm = Number((distPx / state.pxPerMm).toFixed(1));
      const targetField = document.getElementById('angio-apply-measure-select').value;
      const fieldMap = {
        domeHeightMm: 'an-height-input',
        domeWidthMm: 'an-width-input',
        neckMm: 'an-neck-input',
        parentProxMm: 'an-prox-input'
      };
      if (fieldMap[targetField]) {
        document.getElementById(fieldMap[targetField]).value = distMm;
      }
    }
  }
  recomputeTab1();
}

/* ==========================================================================
   Tab 2: AVM & Dural AVF Angio-Architectural Stratifier
   ========================================================================== */
function renderAvmPresets() {
  const grid = document.getElementById('avm-preset-grid');
  if (!grid) return;
  grid.innerHTML = AVM_DAVF_PRESETS.map(
    (p) => `
      <button type="button" class="preset-chip" data-avm-preset-id="${esc(p.id)}" aria-pressed="${String(p.id === state.selectedAvmPresetId)}">
        <span class="preset-chip-title">${esc(p.name)}</span>
        <span class="preset-chip-meta">${esc(p.meta)}</span>
      </button>
    `
  ).join('');
}

function loadAvmPreset(presetId) {
  const p = AVM_DAVF_PRESETS.find((x) => x.id === presetId);
  if (!p) return;
  state.selectedAvmPresetId = p.id;
  const a = p.avm;
  document.getElementById('avm-size-input').value = a.sizeCm;
  document.getElementById('avm-vol-input').value = a.volumeMl;
  document.getElementById('avm-age-input').value = a.ageYears;
  document.getElementById('avm-pedicles-input').value = a.pediclesCount;
  document.getElementById('avm-rbas-loc-select').value = String(a.rbasDeepLoc);
  document.getElementById('avm-eloquent-chk').checked = Boolean(a.eloquent);
  document.getElementById('avm-deep-drain-chk').checked = Boolean(a.deepDrainage);
  document.getElementById('avm-unruptured-chk').checked = Boolean(a.unruptured);
  document.getElementById('avm-diffuse-chk').checked = Boolean(a.diffuse);
  document.getElementById('avm-small-pedicles-chk').checked = Boolean(a.pediclesSmallLe1mm);
  document.getElementById('davf-cognard-select').value = p.davfType;

  renderAvmPresets();
  recomputeTab2();
}

function recomputeTab2() {
  const scores = computeAvmScores({
    sizeCm: document.getElementById('avm-size-input').value,
    volumeMl: document.getElementById('avm-vol-input').value,
    ageYears: document.getElementById('avm-age-input').value,
    pediclesCount: document.getElementById('avm-pedicles-input').value,
    rbasDeepLoc: document.getElementById('avm-rbas-loc-select').value,
    eloquent: document.getElementById('avm-eloquent-chk').checked,
    deepDrainage: document.getElementById('avm-deep-drain-chk').checked,
    unruptured: document.getElementById('avm-unruptured-chk').checked,
    diffuse: document.getElementById('avm-diffuse-chk').checked,
    pediclesSmallLe1mm: document.getElementById('avm-small-pedicles-chk').checked
  });

  document.getElementById('avm-kpi-sm').textContent = `Grade ${scores.smGrade}`;
  document.getElementById('avm-kpi-sm-sub').textContent = scores.smBreakdown;
  document.getElementById('avm-kpi-suppsm').textContent = `${scores.suppSmTotal} / 10`;
  document.getElementById('avm-kpi-suppsm-sub').textContent = `SM ${scores.smGrade} + LY ${scores.lySuppScore}`;
  document.getElementById('avm-kpi-buffalo').textContent = `${scores.buffaloScore} / 5`;
  document.getElementById('avm-kpi-buffalo-sub').textContent = scores.buffaloBreakdown;
  document.getElementById('avm-kpi-rbas').textContent = String(scores.rbas);
  document.getElementById('avm-kpi-rbas-sub').textContent = scores.rbasObliteration;

  const surgBox = document.getElementById('avm-surgical-summary');
  surgBox.className = `alert-box alert-box--${scores.surgicalLevel}`;
  surgBox.innerHTML = `<strong>Surgical &amp; SRS Consensus:</strong> ${esc(scores.surgicalSummary)} · <strong>RBAS (${esc(scores.rbas)}):</strong> ${esc(scores.rbasObliteration)}.`;
  document.getElementById('avm-endo-summary').innerHTML = `<strong>Endovascular Strategy:</strong> ${esc(scores.endoSummary)}`;

  const cognardType = document.getElementById('davf-cognard-select').value;
  const davf = evaluateDavf(cognardType);
  document.getElementById('davf-borden-badge').textContent = `Borden ${davf.borden}`;
  const cvdBadge = document.getElementById('davf-cvd-badge');
  cvdBadge.textContent = davf.cvd ? 'CVD PRESENT' : 'No CVD';
  cvdBadge.className = `badge ${davf.cvd ? 'badge--rose' : 'badge--emerald'}`;

  document.getElementById('davf-topology-svg').innerHTML = renderDavfTopologySvg(cognardType);
  const davfBox = document.getElementById('davf-clinical-box');
  davfBox.className = `alert-box alert-box--${davf.level}`;
  davfBox.innerHTML = `
    <strong>${esc(davf.label)}:</strong> ${esc(davf.drainage)}
    <div style="margin-top:0.25rem;"><strong>Natural History:</strong> ${esc(davf.naturalHistory)}</div>
    <div style="margin-top:0.25rem;"><strong>Action:</strong> ${esc(davf.management)}</div>
  `;

  state.latestSummary.tab2 = { scores, davf };
}

/* ==========================================================================
   Tab 3: Moyamoya Suzuki/Berlin, STA-MCA Poiseuille, Charbel CFI & CHS Guard
   ========================================================================== */
function renderBypassPresets() {
  const grid = document.getElementById('bypass-preset-grid');
  if (!grid) return;
  grid.innerHTML = BYPASS_PRESETS.map(
    (p) => `
      <button type="button" class="preset-chip" data-bypass-preset-id="${esc(p.id)}" aria-pressed="${String(p.id === state.selectedBypassPresetId)}">
        <span class="preset-chip-title">${esc(p.name)}</span>
        <span class="preset-chip-meta">${esc(p.meta)}</span>
      </button>
    `
  ).join('');
}

function loadBypassPreset(presetId) {
  const p = BYPASS_PRESETS.find((x) => x.id === presetId);
  if (!p) return;
  state.selectedBypassPresetId = p.id;
  const x = p.params;
  document.getElementById('suzuki-stage-select').value = x.suzukiStage;
  document.getElementById('berlin-dsa-select').value = String(x.berlinDsa);
  document.getElementById('berlin-mri-select').value = String(x.berlinMri);
  document.getElementById('berlin-cvr-select').value = String(x.berlinCvr);
  document.getElementById('bp-sta-diam-input').value = x.staDiamMm;
  document.getElementById('bp-m4-diam-input').value = x.m4DiamMm;
  document.getElementById('bp-bevel-input').value = x.bevelAngleDeg;
  document.getElementById('bp-deltap-input').value = x.deltaPMmHg;
  document.getElementById('bp-pedicle-len-input').value = x.pedicleLenCm;
  document.getElementById('bp-cutflow-input').value = x.cutFlowMlMin;
  document.getElementById('bp-bypassflow-input').value = x.bypassFlowMlMin;
  document.getElementById('icu-map-range').value = x.icuMapMmHg;
  document.getElementById('icu-sbp-range').value = x.icuSbpMmHg;
  document.getElementById('icu-paco2-range').value = x.icuPaco2MmHg;

  renderBypassPresets();
  recomputeTab3();
}

function recomputeTab3() {
  const suzukiKey = document.getElementById('suzuki-stage-select').value;
  const suzuki = SUZUKI_STAGES.find((s) => s.stage === suzukiKey) || SUZUKI_STAGES[2];
  document.getElementById('suzuki-detail-box').innerHTML = `<strong>${esc(suzuki.title)}:</strong> ${esc(suzuki.detail)}`;

  const berlin = computeBerlinMoyamoyaGrade({
    dsaPts: document.getElementById('berlin-dsa-select').value,
    mriPts: document.getElementById('berlin-mri-select').value,
    cvrPts: document.getElementById('berlin-cvr-select').value
  });
  document.getElementById('berlin-score-val').textContent = `${berlin.total} / 6 (${berlin.breakdown})`;
  const berlinBox = document.getElementById('berlin-grade-box');
  berlinBox.className = `alert-box alert-box--${berlin.level}`;
  berlinBox.innerHTML = `<strong>Berlin ${esc(berlin.label)}:</strong> ${esc(berlin.riskNote)}`;

  const flowData = computePoiseuilleBypassFlow({
    staDiamMm: document.getElementById('bp-sta-diam-input').value,
    m4DiamMm: document.getElementById('bp-m4-diam-input').value,
    bevelAngleDeg: document.getElementById('bp-bevel-input').value,
    deltaPMmHg: document.getElementById('bp-deltap-input').value,
    pedicleLenCm: document.getElementById('bp-pedicle-len-input').value
  });

  const cfiData = computeCutFlowIndex(
    document.getElementById('bp-cutflow-input').value,
    document.getElementById('bp-bypassflow-input').value
  );

  document.getElementById('bp-kpi-cfi').textContent = cfiData.cfi.toFixed(2);
  document.getElementById('bp-kpi-qsta').textContent = `${flowData.qStaMlMin} mL/m`;
  document.getElementById('bp-kpi-orifice').textContent = `${flowData.orificeAreaMm2} mm²`;
  document.getElementById('bp-kpi-ratio').textContent = `${flowData.caliberRatio}x`;

  const cfiBox = document.getElementById('bp-cfi-box');
  cfiBox.className = `alert-box alert-box--${cfiData.level}`;
  cfiBox.innerHTML = `<strong>${esc(cfiData.status)}:</strong> ${esc(cfiData.action)}`;

  const geomBox = document.getElementById('bp-geometry-box');
  geomBox.className = `alert-box alert-box--${flowData.geometryStatus}`;
  geomBox.textContent = `${flowData.geometryText} Orifice-to-M4 Area Ratio: ${flowData.orificeToM4Ratio}x; r^4 relative gain vs 1.0 mm vessel: ${flowData.r4GainFactor}x.`;

  renderBypassFlowCanvas(document.getElementById('bypass-flow-canvas'), flowData, cfiData);

  const mapVal = document.getElementById('icu-map-range').value;
  const sbpVal = document.getElementById('icu-sbp-range').value;
  const paco2Val = document.getElementById('icu-paco2-range').value;
  document.getElementById('icu-map-val').textContent = `${mapVal} mmHg`;
  document.getElementById('icu-sbp-val').textContent = `${sbpVal} mmHg`;
  document.getElementById('icu-paco2-val').textContent = `${paco2Val} mmHg`;

  const icu = evaluateBypassIcuGuard({
    mapMmHg: mapVal,
    sbpMmHg: sbpVal,
    paco2MmHg: paco2Val,
    berlinGrade: berlin.grade,
    cfi: cfiData.cfi.toFixed(2)
  });

  const icuBox = document.getElementById('icu-guard-box');
  icuBox.className = `alert-box alert-box--${icu.level}`;
  icuBox.innerHTML = `<strong>${esc(icu.headline)}:</strong> ${icu.alerts.map((a) => `<div>• ${esc(a)}</div>`).join('')}`;

  state.latestSummary.tab3 = { suzuki, berlin, flowData, cfiData, icu };
}

/* ==========================================================================
   Printable Neurovascular / Angiography Card (#printable-report)
   ========================================================================== */
function buildPrintableReport() {
  const caseId = document.getElementById('case-id-input').value.trim() || 'NVASC-CASE';
  const t1 = state.latestSummary.tab1;
  const t2 = state.latestSummary.tab2;
  const t3 = state.latestSummary.tab3;

  const html = `
    <h1>OpenNeuroVascular — Neurovascular &amp; Angiography Summary Card</h1>
    <p><strong>De-Identified Case ID:</strong> ${esc(caseId)} &nbsp;|&nbsp; <strong>Generated:</strong> ${esc(new Date().toISOString())} &nbsp;|&nbsp; <strong>Non-SaMD · Zero-PHI</strong></p>

    <h2>1. Aneurysm Morphometry, Tapered Flow Diverter, WEB &amp; Coiling</h2>
    <table>
      <tr><th>Metric</th><th>Value</th><th>Clinical Interpretation</th></tr>
      <tr><td>3D Dimensions (H × W × D / Neck)</td><td>${esc(t1?.morph.domeHeightMm)} × ${esc(t1?.morph.domeWidthMm)} × ${esc(t1?.morph.domeDepthMm)} mm / Neck ${esc(t1?.morph.neckMm)} mm</td><td>D/N ${esc(t1?.morph.domeToNeckRatio)} · AR ${esc(t1?.morph.aspectRatio)} · SR ${esc(t1?.morph.sizeRatio)} · Vol ${esc(t1?.morph.totalVolumeMm3)} mm³</td></tr>
      <tr><td>Flow Diverter (${esc(t1?.fd.nominalDiameterMm)} × ${esc(t1?.fd.nominalLengthMm)} mm)</td><td>Deployed ${esc(t1?.fd.deployedLengthMm)} mm (${t1?.fd.lengthDeltaMm >= 0 ? '+' : ''}${esc(t1?.fd.lengthDeltaMm)} mm)</td><td>Neck Coverage ${esc(t1?.fd.neckCoveragePct)}% · Landing ${esc(t1?.fd.landingMarginEachSideMm)} mm/side</td></tr>
      <tr><td>WEB (+1 / -1 Rule) &amp; Coil Packing</td><td>${esc(t1?.web.recommendedSku)} (${esc(t1?.web.recommendedVia)}) · Packing ${esc(t1?.pack.packingPct)}%</td><td>${esc(t1?.pack.totalCoilVolMm3)} mm³ coils · Sluzewski &gt;= 24% target</td></tr>
      <tr><td>PHASES · mFisher · P2Y12 PRU</td><td>PHASES ${esc(t1?.phases.score)} (${esc(t1?.phases.fiveYearRiskPct)}% 5-yr) · mFisher ${esc(t1?.mf.grade)} · ${esc(t1?.pruRes.pru)} PRU</td><td>${esc(t1?.pruRes.category)}</td></tr>
    </table>

    <h2>2. AVM &amp; Dural AVF Angio-Architectural Stratification</h2>
    <table>
      <tr><th>Scale</th><th>Score</th><th>Summary</th></tr>
      <tr><td>Spetzler-Martin / Supp-SM (Lawton-Young)</td><td>SM ${esc(t2?.scores.smGrade)} · Supp-SM ${esc(t2?.scores.suppSmTotal)}/10</td><td>${esc(t2?.scores.surgicalSummary)}</td></tr>
      <tr><td>Buffalo Endovascular / Modified RBAS</td><td>Buffalo ${esc(t2?.scores.buffaloScore)}/5 · RBAS ${esc(t2?.scores.rbas)}</td><td>${esc(t2?.scores.endoSummary)} · ${esc(t2?.scores.rbasObliteration)}</td></tr>
      <tr><td>dAVF Classification</td><td>${esc(t2?.davf.label)} (CVD: ${t2?.davf.cvd ? 'PRESENT' : 'ABSENT'})</td><td>${esc(t2?.davf.management)}</td></tr>
    </table>

    <h2>3. Moyamoya Grading, STA-MCA Poiseuille &amp; CHS ICU Guardrails</h2>
    <table>
      <tr><th>Parameter</th><th>Value</th><th>Threshold / Guardrail</th></tr>
      <tr><td>Suzuki / Berlin Pre-Op Grade</td><td>Suzuki ${esc(t3?.suzuki.stage)} · Berlin Grade ${esc(t3?.berlin.grade)} (${esc(t3?.berlin.total)}/6)</td><td>${esc(t3?.berlin.riskNote)}</td></tr>
      <tr><td>STA-MCA Poiseuille &amp; Charbel CFI</td><td>STA ${esc(t3?.flowData.staDiamMm)} mm -> M4 ${esc(t3?.flowData.m4DiamMm)} mm (${esc(t3?.flowData.bevelAngleDeg)}° cut) · CFI ${esc(t3?.cfiData.cfi)}</td><td>${esc(t3?.cfiData.status)} (Cut ${esc(t3?.cfiData.cutFlowMlMin)} -> Bypass ${esc(t3?.cfiData.bypassFlowMlMin)} mL/min)</td></tr>
      <tr><td>ICU Hyperperfusion Guard</td><td>MAP ${esc(t3?.icu.mapMmHg)} / SBP ${esc(t3?.icu.sbpMmHg)} mmHg · PaCO2 ${esc(t3?.icu.paco2MmHg)} mmHg</td><td>${esc(t3?.icu.headline)} (Target PaCO2 35–40, MAP 75–90, SBP 110–130)</td></tr>
    </table>

    <p style="font-size:8.5pt; margin-top:10pt;">
      Verified References: Greving 2014 PHASES (PMID 24290159) · Sluzewski 2004 (PMID 15118115) · Spetzler-Martin 1986 (PMID 3760956) · Lawton-Young 2010 (PMID 20190666) · Cognard 1995 (PMID 7862961) · Amin-Hanjani / Charbel CFI 2005 (PMID 15799795).
    </p>
  `;
  document.getElementById('printable-report').innerHTML = html;
}

/* ==========================================================================
   Checklist & Reference Renderers + Event Wiring
   ========================================================================== */
function populateChecklistsAndRefs() {
  document.getElementById('coil-diam-select').innerHTML = COIL_DIAMETER_OPTIONS.map(
    (o) => `<option value="${esc(o.value)}">${esc(o.label)}</option>`
  ).join('');

  document.getElementById('dapt-checklist-list').innerHTML = DAPT_SAFETY_CHECKLIST.map(
    (item) => `<li><label class="check-item"><input type="checkbox" id="${esc(item.id)}" /><span>${esc(item.text)}</span></label></li>`
  ).join('');

  document.getElementById('onyx-checklist-list').innerHTML = ONYX_NBCA_CHECKLIST.map(
    (item) => `<li><label class="check-item"><input type="checkbox" id="${esc(item.id)}" /><span><strong>${esc(item.title)}:</strong> ${esc(item.detail)}</span></label></li>`
  ).join('');

  document.getElementById('bypass-icu-checklist').innerHTML = BYPASS_ICU_CHECKLIST.map(
    (item) => `<li><label class="check-item"><input type="checkbox" id="${esc(item.id)}" /><span>${esc(item.text)}</span></label></li>`
  ).join('');

  document.getElementById('references-grid').innerHTML = VERIFIED_REFERENCES.map(
    (ref) => `
      <article class="ref-card">
        <div><strong>PMID ${esc(ref.pmid)}</strong></div>
        <p style="margin:0.3rem 0;">${esc(ref.citation)}</p>
        <a href="https://pubmed.ncbi.nlm.nih.gov/${esc(ref.pmid)}/" target="_blank" rel="noopener noreferrer">PubMed Record ↗</a>
      </article>
    `
  ).join('');
}

function init() {
  let savedTheme = 'dark';
  try {
    savedTheme = window.localStorage.getItem(THEME_KEY) || 'dark';
  } catch {
    savedTheme = 'dark';
  }
  applyTheme(savedTheme);
  populateChecklistsAndRefs();

  // Initialize all 3 tabs
  loadAneurysmPhantom(ANEURYSM_PHANTOMS[0].id);
  loadAvmPreset(AVM_DAVF_PRESETS[0].id);
  loadBypassPreset(BYPASS_PRESETS[0].id);

  // Theme & Print
  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });
  document.getElementById('print-report-btn').addEventListener('click', () => {
    buildPrintableReport();
    window.print();
  });

  // Tabs & Keyboard Shortcuts (1-3)
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(ev.target.tagName)) return;
    if (['1', '2', '3'].includes(ev.key)) switchTab(ev.key);
  });

  // Tab 1 Listeners
  document.getElementById('aneurysm-phantom-grid').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-phantom-id]');
    if (btn) loadAneurysmPhantom(btn.getAttribute('data-phantom-id'));
  });

  [
    'an-height-input',
    'an-width-input',
    'an-depth-input',
    'an-neck-input',
    'an-prox-input',
    'an-dist-input',
    'an-inflow-input',
    'an-morph-select',
    'an-lobe-pct-input',
    'fd-diam-input',
    'fd-len-input',
    'fd-strands-select',
    'fd-wire-input',
    'fd-braid-input',
    'phases-pop-select',
    'phases-site-select',
    'phases-htn-chk',
    'phases-age70-chk',
    'phases-sah-chk',
    'mfisher-select',
    'pru-input'
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', recomputeTab1);
      el.addEventListener('change', recomputeTab1);
    }
  });

  // Coils
  document.getElementById('add-coil-btn').addEventListener('click', () => {
    const role = document.getElementById('coil-role-select').value;
    const diamIn = parseFloat(document.getElementById('coil-diam-select').value) || 0.01;
    const lenCm = Math.max(1, parseFloat(document.getElementById('coil-len-input').value) || 8);
    state.coils.push({ role, diamIn, lenCm });
    recomputeTab1();
  });
  document.getElementById('pop-coil-btn').addEventListener('click', () => {
    state.coils.pop();
    recomputeTab1();
  });
  document.getElementById('reset-coils-btn').addEventListener('click', () => {
    state.coils = [];
    recomputeTab1();
  });
  document.getElementById('seed-coils-btn').addEventListener('click', () => {
    const ph = ANEURYSM_PHANTOMS.find((p) => p.id === state.selectedPhantomId) || ANEURYSM_PHANTOMS[0];
    state.coils = ph.seedCoils.map((c) => ({ ...c }));
    recomputeTab1();
  });

  // Angiogram image calibration & canvas clicks
  document.getElementById('angio-canvas').addEventListener('click', handleAngioCanvasClick);
  document.getElementById('angio-reset-cal-btn').addEventListener('click', () => {
    state.calPts = [];
    state.measPts = [];
    state.pxPerMm = 16.0;
    recomputeTab1();
  });
  document.getElementById('angio-clear-image-btn').addEventListener('click', () => {
    state.loadedImage = null;
    document.getElementById('angio-image-input').value = '';
    recomputeTab1();
  });
  document.getElementById('angio-image-input').addEventListener('change', (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        state.loadedImage = img;
        state.calPts = [];
        state.measPts = [];
        recomputeTab1();
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });

  // Tab 2 Listeners
  document.getElementById('avm-preset-grid').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-avm-preset-id]');
    if (btn) loadAvmPreset(btn.getAttribute('data-avm-preset-id'));
  });
  [
    'avm-size-input',
    'avm-vol-input',
    'avm-age-input',
    'avm-pedicles-input',
    'avm-rbas-loc-select',
    'avm-eloquent-chk',
    'avm-deep-drain-chk',
    'avm-unruptured-chk',
    'avm-diffuse-chk',
    'avm-small-pedicles-chk',
    'davf-cognard-select'
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', recomputeTab2);
      el.addEventListener('change', recomputeTab2);
    }
  });

  // Tab 3 Listeners
  document.getElementById('bypass-preset-grid').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-bypass-preset-id]');
    if (btn) loadBypassPreset(btn.getAttribute('data-bypass-preset-id'));
  });
  [
    'suzuki-stage-select',
    'berlin-dsa-select',
    'berlin-mri-select',
    'berlin-cvr-select',
    'bp-sta-diam-input',
    'bp-m4-diam-input',
    'bp-bevel-input',
    'bp-deltap-input',
    'bp-pedicle-len-input',
    'bp-cutflow-input',
    'bp-bypassflow-input',
    'icu-map-range',
    'icu-sbp-range',
    'icu-paco2-range'
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', recomputeTab3);
      el.addEventListener('change', recomputeTab3);
    }
  });

  // Register Offline Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then(attachSwUpdateToast).catch(() => {
        // Ignore registration errors in restricted environments
      });
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function attachSwUpdateToast(reg) {
  if (!reg) return;
  const showBanner = (worker) => {
    if (document.querySelector('[data-sw-update-toast]')) return;
    const bar = document.createElement('div');
    bar.setAttribute('data-sw-update-toast', '1');
    bar.setAttribute('role', 'status');
    bar.setAttribute('aria-live', 'polite');
    bar.style.cssText = 'position:fixed;right:1rem;bottom:1rem;z-index:9999;display:flex;align-items:center;gap:0.6rem;padding:0.65rem 0.9rem;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid #38bdf8;box-shadow:0 8px 24px rgba(0,0,0,0.4);font-size:0.84rem;';
    const msg = document.createElement('span');
    msg.textContent = 'New offline update ready.';
    const reloadBtn = document.createElement('button');
    reloadBtn.type = 'button';
    reloadBtn.textContent = 'Reload';
    reloadBtn.style.cssText = 'padding:0.3rem 0.65rem;border-radius:6px;border:0;background:#38bdf8;color:#061320;font-weight:700;cursor:pointer;';
    reloadBtn.addEventListener('click', () => {
      if (worker) worker.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    });
    const dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.textContent = 'Later';
    dismissBtn.style.cssText = 'padding:0.3rem 0.5rem;border-radius:6px;border:1px solid #475569;background:transparent;color:#cbd5e1;cursor:pointer;';
    dismissBtn.addEventListener('click', () => bar.remove());
    bar.append(msg, reloadBtn, dismissBtn);
    document.body.appendChild(bar);
  };
  if (reg.waiting && navigator.serviceWorker.controller) showBanner(reg.waiting);
  reg.addEventListener('updatefound', () => {
    const nw = reg.installing;
    if (!nw) return;
    nw.addEventListener('statechange', () => {
      if (nw.state === 'installed' && navigator.serviceWorker.controller) {
        showBanner(nw);
      }
    });
  });
}
