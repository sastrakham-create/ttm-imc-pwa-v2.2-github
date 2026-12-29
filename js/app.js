const STORAGE_KEY = 'ttm_imc_patients_v2';
let patients = [];
let activePatientId = null;
let currentProto = 'rehab19';
let timerInterval = null;

function initDemoData() {
  const today = new Date();
  const daysAgo = n => new Date(today.getTime() - n * 86400000).toISOString().split('T')[0];
  return [
    {
      id: 'pt-demo-1', hn: '6900101', name: 'นายสมชาย ตัวอย่างดี', group: 'Stroke',
      icd10: 'I63', icdTTM: 'U61.10', onset: daysAgo(12), serviceMode: 'IPD',
      right: 'UCS', pcu: 'รพ.สต.แร่', sbp: 132, dbp: 78, pr: 74, rr: 18, temp: 36.6, spo2: 98, dtx: 112,
      inr: null, plt: 220000, abdBlock: false, warfarin: false, hemorrhagic: false, mdr: false, preg: false, redSym: false,
      impairments: ['กลืนลำบาก', 'การเคลื่อนไหว', 'ADL'],
      biScore: 8, mp: { rArm: 5, lArm: 2, rLeg: 5, lLeg: 3 }, facial: 1, dysarthria: 1, swallow: 'fail', spasticity: 'no', constip: 'no', pain: 2,
      ttmType: 'ชนิดอ่อน (ข้างที่เป็นยาว)', pulseSync: 'ไม่สัมพันธ์กัน (เฝ้าระวังลมชิวหาสดมภ์)', tridosha: 'วาตะ (งูเลื้อย)', shoulder: 1,
      procsDone: ['900-78-11', '900-78-20', '200-78-00', '200-78-01'],
      bpPre: '132/78', bpPost: '124/74', note: 'นวดกระตุ้นการกลืน 19 จุด + ดึงลิ้น + ประคบสมุนไพร',
      txDate: daysAgo(1), kpiPass: true
    }
  ];
}

function loadState() {
  let raw = null;
  try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) { raw = null; }
  if (raw) {
    try { patients = JSON.parse(raw); } catch (e) { patients = initDemoData(); }
  } else {
    patients = initDemoData();
    saveState();
  }
  if (patients.length > 0 && !activePatientId) activePatientId = patients[0].id;
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(patients)); } catch (e) {}
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 2400);
}

function setAppMode(mode) {
  document.getElementById('staffView').style.display = mode === 'staff' ? 'block' : 'none';
  document.getElementById('publicView').style.display = mode === 'public' ? 'block' : 'none';
  document.getElementById('bottomNav').style.display = mode === 'staff' ? 'flex' : 'none';
  document.getElementById('btnModeStaff').classList.toggle('active', mode === 'staff');
  document.getElementById('btnModePublic').classList.toggle('active', mode === 'public');
  if (mode === 'public') {
    renderSvgMapPanel('foot', 'publicFootMapArea', 'publicSvgPointInfo');
  }
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const targetPanel = document.getElementById('tab-' + tabId);
  const targetBtn = document.querySelector(`.nav-btn[data-tab="${tabId}"]`);
  if (targetPanel) targetPanel.classList.add('active');
  if (targetBtn) targetBtn.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (tabId === 'dashboard') renderDashboard();
  if (tabId === 'assess') { refreshPatientSelects(); loadAssessmentToUI(); }
  if (tabId === 'treat') { updateCdssRecommendations(); renderProtocol(currentProto); }
  if (tabId === 'bridge') { refreshPatientSelects(); renderBridgeText(); }
}

function populateSelects() {
  document.getElementById('ptIcd10').innerHTML = CPG_DATA.icd10Stroke.map(x => `<option value="${x.code}">${x.label}</option>`).join('');
  document.getElementById('ptIcdTTM').innerHTML = CPG_DATA.icd10TTM.map(x => `<option value="${x.code}">${x.label}</option>`).join('');
  document.getElementById('ptOnset').value = new Date().toISOString().split('T')[0];

  document.getElementById('barthelContainer').innerHTML = CPG_DATA.barthelItems.map(item => `
    <div>
      <label>${item.title}</label>
      <select class="bi-item" data-id="${item.id}" onchange="calcBarthel()">
        ${item.opts.map((opt, idx) => `<option value="${idx}">${opt}</option>`).join('')}
      </select>
    </div>
  `).join('');
}

function refreshPatientSelects() {
  const opts = patients.map(p => `<option value="${p.id}" ${p.id === activePatientId ? 'selected' : ''}>${p.hn} - ${p.name}</option>`).join('');
  ['assessPatientSelect', 'bridgePatientSelect'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = opts || '<option value="">ยังไม่มีข้อมูลผู้ป่วย</option>';
  });
}

function calcGoldenDaysLeft(onsetStr) {
  if (!onsetStr) return 180;
  const onset = new Date(onsetStr);
  const end = new Date(onset.getTime() + 180 * 86400000);
  return Math.ceil((end - new Date()) / 86400000);
}

function renderDashboard() {
  const total = patients.length;
  const passA = patients.filter(p => p.kpiPass && calcGoldenDaysLeft(p.onset) >= 0).length;
  const pct = total ? Math.round((passA / total) * 100) : 0;
  document.getElementById('kpiTotalB').textContent = total;
  document.getElementById('kpiPassA').textContent = passA;
  document.getElementById('kpiPct').textContent = pct + '%';
  document.getElementById('kpiPctBar').style.width = Math.min(100, (pct / 25) * 100) + '%';
  document.getElementById('kpiGift').textContent = `${Math.min(passA, 99)} / 3`;
  document.getElementById('kpiGiftBar').style.width = Math.min(100, (passA / 3) * 100) + '%';
  renderPatientTable();
}

function renderPatientTable() {
  const q = (document.getElementById('searchPatient').value || '').toLowerCase();
  const mode = document.getElementById('filterMode').value;
  const tbody = document.getElementById('patientTableBody');
  const filtered = patients.filter(p => (p.hn.toLowerCase().includes(q) || p.name.toLowerCase().includes(q)) && (!mode || p.serviceMode === mode));
  if (!filtered.length) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#64748b;">ไม่พบข้อมูลผู้ป่วย</td></tr>';
    return;
  }
  tbody.innerHTML = filtered.map(p => {
    const daysLeft = calcGoldenDaysLeft(p.onset);
    const dayBadge = daysLeft < 0 ? `<span class="badge badge-red">เกิน 6 เดือน</span>` :
      daysLeft <= 30 ? `<span class="badge badge-amber">เหลือ ${daysLeft} วัน</span>` :
      `<span class="badge badge-teal">เหลือ ${daysLeft} วัน</span>`;
    const kpiBadge = p.kpiPass ? `<span class="badge badge-green">ผ่าน 43 แฟ้ม</span>` : `<span class="badge badge-amber">รอหัตถการ</span>`;
    return `<tr>
      <td><strong>${p.hn}</strong><br>${p.name}</td>
      <td>${p.group}<br><small>${p.icd10} + ${p.icdTTM}</small></td>
      <td>${dayBadge}</td>
      <td><strong>${p.biScore ?? 0}/20</strong></td>
      <td>${kpiBadge}</td>
      <td><button class="btn btn-outline btn-sm" onclick="selectPatient('${p.id}')">เปิดดูแล</button></td>
    </tr>`;
  }).join('');
}

function selectPatient(id) {
  activePatientId = id;
  refreshPatientSelects();
  switchTab('assess');
}

function checkSafetyGate() {
  const mode = document.getElementById('ptServiceMode').value;
  const sbp = parseFloat(document.getElementById('vsSbp').value);
  const dbp = parseFloat(document.getElementById('vsDbp').value);
  const pr = parseFloat(document.getElementById('vsPr').value);
  const rr = parseFloat(document.getElementById('vsRr').value);
  const temp = parseFloat(document.getElementById('vsTemp').value);
  const spo2 = parseFloat(document.getElementById('vsSpo2').value);
  const inr = parseFloat(document.getElementById('vsInr').value);
  const plt = parseFloat(document.getElementById('vsPlt').value);
  const hem = document.getElementById('chkHemorrhagic').checked;
  const abd = document.getElementById('chkAbdBlock').checked;
  const wf = document.getElementById('chkWarfarin').checked;
  const mdr = document.getElementById('chkMdr').checked;
  const preg = document.getElementById('chkPreg').checked;
  const redSym = document.getElementById('chkRedSym').checked;

  const blocks = [];
  const warns = [];
  const maxSbp = hem ? 140 : (mode === 'IPD' ? 180 : 160);
  const maxDbp = hem ? 90 : (mode === 'IPD' ? 110 : 100);

  if (!isNaN(sbp) && (sbp > maxSbp || sbp <= 90)) blocks.push(`ความดัน SBP (${sbp}) อยู่นอกเกณฑ์ปลอดภัย (90–${maxSbp})`);
  if (!isNaN(dbp) && (dbp > maxDbp || dbp <= 60)) blocks.push(`ความดัน DBP (${dbp}) อยู่นอกเกณฑ์ปลอดภัย (60–${maxDbp})`);
  if (!isNaN(pr) && (pr > 100 || pr < 60)) blocks.push(`ชีพจร PR (${pr}) ผิดปกติ (เกณฑ์ 60–100)`);
  if (!isNaN(rr) && rr > 22) blocks.push(`อัตราหายใจ RR (${rr}) > 22 ครั้ง/นาที`);
  if (!isNaN(temp) && temp > 38) blocks.push(`ไข้สูง T (${temp}°C) > 38°C งดทำหัตถการ`);
  if (!isNaN(spo2) && spo2 < 96) blocks.push(`SpO₂ (${spo2}%) ต่ำกว่าเกณฑ์ (≥96%)`);
  if (!isNaN(inr) && (inr < 2 || inr > 3)) blocks.push(`ค่า INR (${inr}) อยู่นอกช่วงปลอดภัย 2.0–3.0 งดนวด`);
  if (!isNaN(plt) && plt < 100000) blocks.push(`เกล็ดเลือดต่ำ (${plt}) < 100,000 งดทำหัตถการ`);
  if (mdr) blocks.push('ติดเชื้อ MDR / โรคติดต่อควบคุมไม่ได้: งดนวดสัมผัส');
  if (redSym) blocks.push('พบอาการเตือนฉุกเฉิน / BE FAST+: แจ้งแพทย์ทันที');

  if (abd || preg) warns.push('ห้ามกดหรือนวดท้องเด็ดขาด (ระบบจะล็อกจุดท้องบนแผนผัง SVG และในทุกคู่มืออัตโนมัติ)');
  if (wf) warns.push('ทาน Warfarin / Aspirin: เริ่มด้วยการนวดสัมผัส เน้นประคบสมุนไพร (กดจุดสะท้อนเท้าใช้เกณฑ์ INR < 2)');

  const box = document.getElementById('safetyAlertBox');
  let html = '';
  if (blocks.length) html += `<div class="alert alert-danger"><strong>⛔ งดทำหัตถการ / แจ้งแพทย์ทันที:</strong><br>• ${blocks.join('<br>• ')}</div>`;
  if (warns.length) html += `<div class="alert alert-warning"><strong>⚠️ ข้อควรระวังเฉพาะจุด:</strong><br>• ${warns.join('<br>• ')}</div>`;
  if (!blocks.length && !warns.length) html = `<div class="alert alert-success">✅ พร้อมเข้ารับการประเมินและฟื้นฟูด้วยศาสตร์การแพทย์แผนไทย</div>`;
  box.innerHTML = html;
}

function savePatient() {
  const hn = document.getElementById('ptHn').value.trim() || 'HN-' + Math.floor(Math.random()*9000+1000);
  const name = document.getElementById('ptName').value.trim() || 'ผู้ป่วยไม่ระบุชื่อ';
  const imps = Array.from(document.querySelectorAll('#impairmentGroup input:checked')).map(c => c.value);
  const p = {
    id: 'pt-' + Date.now(), hn, name,
    group: document.getElementById('ptGroup').value,
    icd10: document.getElementById('ptIcd10').value,
    icdTTM: document.getElementById('ptIcdTTM').value,
    onset: document.getElementById('ptOnset').value,
    serviceMode: document.getElementById('ptServiceMode').value,
    right: document.getElementById('ptRight').value,
    pcu: document.getElementById('ptPcu').value || '-',
    sbp: document.getElementById('vsSbp').value || '',
    dbp: document.getElementById('vsDbp').value || '',
    abdBlock: document.getElementById('chkAbdBlock').checked || document.getElementById('chkPreg').checked,
    warfarin: document.getElementById('chkWarfarin').checked,
    impairments: imps,
    biScore: 0, mp: { rArm: 5, lArm: 5, rLeg: 5, lLeg: 5 },
    facial: 0, dysarthria: 0, swallow: 'pass', spasticity: 'no', constip: 'no', pain: 0,
    procsDone: [], kpiPass: false
  };
  patients.unshift(p);
  activePatientId = p.id;
  saveState();
  refreshPatientSelects();
  showToast('บันทึกทะเบียนผู้ป่วยเรียบร้อย');
  switchTab('assess');
}

function clearForm() {
  ['ptHn', 'ptName', 'ptPcu', 'vsSbp', 'vsDbp', 'vsPr', 'vsRr', 'vsTemp', 'vsSpo2', 'vsDtx', 'vsInr', 'vsPlt'].forEach(id => document.getElementById(id).value = '');
  document.querySelectorAll('#tab-safety input[type=checkbox]').forEach(c => c.checked = false);
  checkSafetyGate();
}

function calcBarthel() {
  let total = 0;
  document.querySelectorAll('.bi-item').forEach(s => total += parseInt(s.value || '0', 10));
  let level = 'ไม่เป็นการพึ่งพา';
  if (total <= 4) level = 'พึ่งพาโดยสมบูรณ์';
  else if (total <= 8) level = 'พึ่งพารุนแรง';
  else if (total <= 11) level = 'พึ่งพาปานกลาง';
  document.getElementById('biBadge').textContent = `BI: ${total}/20 (${level})`;
  return total;
}

function loadAssessmentToUI() {
  const id = document.getElementById('assessPatientSelect').value || activePatientId;
  const p = patients.find(x => x.id === id);
  if (!p) return;
  activePatientId = p.id;
  document.getElementById('mpRArm').value = p.mp?.rArm ?? 5;
  document.getElementById('mpLArm').value = p.mp?.lArm ?? 5;
  document.getElementById('mpRLeg').value = p.mp?.rLeg ?? 5;
  document.getElementById('mpLLeg').value = p.mp?.lLeg ?? 5;
  document.getElementById('asFacial').value = p.facial ?? 0;
  document.getElementById('asDysarthria').value = p.dysarthria ?? 0;
  document.getElementById('asSwallow').value = p.swallow ?? 'pass';
  document.getElementById('asSpasticity').value = p.spasticity ?? 'no';
  document.getElementById('asConstip').value = p.constip ?? 'no';
  document.getElementById('asPain').value = p.pain ?? 0;
  if (typeof loadNihssFromPatient === 'function') loadNihssFromPatient(p);
  if (typeof resetSwallowWizard === 'function') resetSwallowWizard();
}

function saveAssessment() {
  const p = patients.find(x => x.id === activePatientId);
  if (!p) { showToast('กรุณาเพิ่มผู้ป่วยก่อน'); return; }
  p.biScore = calcBarthel();
  p.mp = {
    rArm: parseInt(document.getElementById('mpRArm').value, 10),
    lArm: parseInt(document.getElementById('mpLArm').value, 10),
    rLeg: parseInt(document.getElementById('mpRLeg').value, 10),
    lLeg: parseInt(document.getElementById('mpLLeg').value, 10)
  };
  p.facial = parseInt(document.getElementById('asFacial').value, 10);
  p.dysarthria = parseInt(document.getElementById('asDysarthria').value, 10);
  p.swallow = document.getElementById('asSwallow').value;
  p.spasticity = document.getElementById('asSpasticity').value;
  p.constip = document.getElementById('asConstip').value;
  p.pain = parseInt(document.getElementById('asPain').value, 10);
  p.ttmType = document.getElementById('ttmType').value;
  p.pulseSync = document.getElementById('ttmPulseSync').value;
  p.tridosha = document.getElementById('ttmTridosha').value;
  p.shoulder = document.getElementById('ttmShoulder').value;
  if (typeof calcNihss === 'function') {
    const nRes = calcNihss();
    p.nihssTotal = nRes.total;
    p.nihssLevel = nRes.level;
    p.nihssItems = nRes.vals;
  }

  if (p.swallow === 'fail') currentProto = 'dysphagia';
  else if (p.dysarthria >= 1) currentProto = 'dysarthria';
  else if (p.facial >= 1) currentProto = 'facial';
  else if (p.spasticity === 'yes' || p.constip === 'yes') currentProto = 'ahingkhawat';
  else currentProto = 'rehab19';

  saveState();
  showToast('บันทึกผลประเมินและเปิดแผนผังจุดกดที่เหมาะสมแล้ว');
  switchTab('treat');
}

function updateCdssRecommendations() {
  const p = patients.find(x => x.id === activePatientId) || {};
  const minMp = Math.min(p.mp?.rArm ?? 5, p.mp?.lArm ?? 5, p.mp?.rLeg ?? 5, p.mp?.lLeg ?? 5);
  const warns = [];
  if (p.abdBlock) warns.push('⛔ ห้ามกด/นวดท้องเด็ดขาด (AAA/UGI Bleeding/โรคหัวใจ/โรคในช่องท้อง/ตั้งครรภ์) — ล็อกจุดท้องบนแผนผัง SVG แล้ว');
  if (p.warfarin) warns.push('ทาน Warfarin: แนะนำนวดสัมผัสและประคบสมุนไพรเบาๆ');
  if (p.swallow === 'fail') warns.push('พบกลืนลำบาก: แนะนำรหัส 200-78-00 และเปิดแผนผังใบหน้า-คอ + จุดท้อง 1–8');
  if ((p.dysarthria ?? 0) >= 1) warns.push('พบพูดไม่ชัด: แนะนำรหัส 200-78-01 และเปิดคู่มือพูดไม่ชัด 11 จุด + ดึงลิ้น');
  if ((p.facial ?? 0) >= 1) warns.push('พบใบหน้าเบี้ยว: แนะนำเปิดแผนผังใบหน้า 11 ขั้นตอน');
  if (p.spasticity === 'yes') warns.push('พบมือหงิก-เท้าหุ้ม: แนะนำเปิดแผนผังท้อง ลมอหิงคาวาต (อันตพฤก)');

  document.getElementById('cdssBanner').innerHTML = warns.length
    ? `<div class="alert alert-warning"><strong>คำแนะนำ CDSS เฉพาะราย:</strong><br>• ${warns.join('<br>• ')}</div>`
    : `<div class="alert alert-success">ระยะกำลังกล้ามเนื้อต่ำสุด: Motor Power Grade ${minMp}</div>`;

  const autoProcs = ['900-78-11', '900-78-20'];
  if (p.swallow === 'fail') autoProcs.push('200-78-00');
  if ((p.dysarthria ?? 0) >= 1) autoProcs.push('200-78-01');

  document.getElementById('procChecklist').innerHTML = CPG_DATA.procedures.map(pr => {
    const checked = (p.procsDone?.length ? p.procsDone.includes(pr.code) : autoProcs.includes(pr.code)) ? 'checked' : '';
    return `<label class="check-chip"><input type="checkbox" class="proc-chk" value="${pr.code}" data-fee="${pr.fee}" data-point="${pr.point}" ${checked} onchange="calcReimb()" /> <strong>${pr.code}</strong>: ${pr.name}</label>`;
  }).join('');

  let phaseFilter = 'ช่วงปลาย';
  if (minMp <= 2) phaseFilter = 'ช่วงต้น';
  else if (minMp <= 3) phaseFilter = 'ช่วงกลาง';
  const recHerbs = CPG_DATA.herbs.filter(h => h.phase.includes(phaseFilter) || h.phase.includes('อาการร่วม'));
  document.getElementById('herbRecommendations').innerHTML = recHerbs.map(h => `
    <div style="border:1px solid #cbd5e1;border-radius:8px;padding:8px;margin-bottom:6px;font-size:0.82rem;">
      <div class="badge badge-teal">${h.phase}</div>
      <div><strong>${h.name}</strong></div>
      <div>ขนาดใช้: ${h.dose}</div>
      <div style="color:#b45309;font-size:0.76rem;">⚠️ ${h.warn}</div>
    </div>
  `).join('');
  calcReimb();
}

function renderProtocol(protoKey) {
  currentProto = protoKey;
  document.querySelectorAll('#protoTabs .proto-tab').forEach(b => b.classList.toggle('active', b.dataset.proto === protoKey));

  // Auto-sync matching SVG map!
  if (protoKey === 'facial' || protoKey === 'dysphagia' || protoKey === 'dysarthria') renderSvgMapPanel('face');
  else if (protoKey === 'ahingkhawat') renderSvgMapPanel('abdomen');
  else if (protoKey === 'reflexology') renderSvgMapPanel('foot');
  else renderSvgMapPanel(activeSvgType || 'face');

  const p = patients.find(x => x.id === activePatientId) || {};
  const abdBlocked = Boolean(p.abdBlock);
  const box = document.getElementById('protocolContent');

  if (protoKey === 'reflexology') {
    box.innerHTML = `
      <div class="alert alert-warning">
        <strong>เกณฑ์ปลอดภัยกดจุดสะท้อนเท้า:</strong> BP 90/60–160/90 mmHg, PR 60–100, INR &lt; 2, เว้นหลังอาหาร ≥1 ชม., ทำวันละ 10–15 นาที (แตะปุ่ม "ไฮไลต์บนแผนผัง" เพื่อดูจุดบนฝ่าเท้าทันที)
      </div>
      ${CPG_DATA.footReflexology.map(r => `
        <div class="point-card">
          <div class="point-header">
            <strong>${r.symptom}</strong>
            <button class="btn btn-outline btn-sm" onclick="setFootSymptomFilter('${r.id}','svgMapArea','svgPointInfo')">🦶 ไฮไลต์บนแผนผัง</button>
          </div>
          <div>ลำดับจุดสะท้อน: ${r.seq} <span class="badge badge-teal">${r.reps}</span></div>
        </div>
      `).join('')}
    `;
    return;
  }

  const map = {
    rehab19: CPG_DATA.massage19,
    dysphagia: CPG_DATA.dysphagiaProtocol,
    dysarthria: CPG_DATA.dysarthriaProtocol,
    facial: CPG_DATA.facialPalsyProtocol,
    ahingkhawat: CPG_DATA.ahingkhawatProtocol
  };
  const items = map[protoKey] || [];
  box.innerHTML = items.map(item => {
    const isBlocked = item.abdominal && abdBlocked;
    const cls = isBlocked ? 'point-card blocked' : (item.gentle ? 'point-card gentle' : 'point-card');
    const tag = isBlocked
      ? `<span class="badge badge-red">⛔ งดจุดท้อง</span>`
      : `<button class="btn btn-outline btn-sm" onclick="startTimer(${item.sec})">⏱️ ${item.sec} วิ</button>`;
    return `
      <div class="${cls}">
        <div class="point-header">
          <label style="margin:0;display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" ${isBlocked ? 'disabled' : ''} /> <span>${item.name}</span>
          </label>
          ${tag}
        </div>
        <div style="color:#475569;padding-left:20px;">${item.detail}</div>
      </div>
    `;
  }).join('');
}

function startTimer(seconds) {
  stopTimer();
  let rem = seconds;
  const disp = document.getElementById('timerDisplay');
  disp.textContent = rem + 's';
  timerInterval = setInterval(() => {
    rem--;
    disp.textContent = rem + 's';
    if (rem <= 0) {
      stopTimer();
      disp.textContent = 'ครบ!';
      showToast('ครบเวลากดจุดแล้ว');
    }
  }, 1000);
}
function stopTimer() {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
}

function calcReimb() {
  const chks = Array.from(document.querySelectorAll('.proc-chk:checked')).map(c => c.value);
  let fee = 0, pt = 0;
  if (chks.includes('900-78-11') && chks.includes('900-78-20')) { fee = 250; pt = 250; }
  else {
    document.querySelectorAll('.proc-chk:checked').forEach(c => {
      fee += parseInt(c.dataset.fee || '0', 10);
      pt += parseInt(c.dataset.point || '0', 10);
    });
  }
  document.getElementById('reimbSummary').textContent = `ประมาณการเบิกจ่ายครั้งนี้: ${fee} บาท (เบิกจ่ายตรง) / ${pt} Point (บัตรทอง)`;
}

function saveTreatment() {
  const p = patients.find(x => x.id === activePatientId);
  if (!p) { showToast('กรุณาเลือกผู้ป่วย'); return; }
  p.procsDone = Array.from(document.querySelectorAll('.proc-chk:checked')).map(c => c.value);
  p.bpPre = document.getElementById('txBpPre').value;
  p.bpPost = document.getElementById('txBpPost').value;
  p.note = document.getElementById('txNote').value;
  p.practitioner = document.getElementById('txPractitioner').value;
  p.txDate = new Date().toISOString().split('T')[0];
  p.kpiPass = Boolean(p.icd10 && p.icdTTM && p.procsDone.length > 0);
  saveState();
  showToast('บันทึกหัตถการและอัปเดต KPI เรียบร้อย');
  renderDashboard();
}

function renderBridgeText() {
  const id = document.getElementById('bridgePatientSelect').value || activePatientId;
  const p = patients.find(x => x.id === id);
  if (!p) return;
  const procStr = (p.procsDone || []).join(', ');
  const noDotTTM = (p.icdTTM || '').replace('.', '');
  document.getElementById('boxHosxpV4').textContent =
    `F/U ${p.group} (${p.name} HN:${p.hn}) ADL=${p.biScore}/20 NIHSS=${p.nihssTotal ?? 0}/42 MP(R:${p.mp?.rArm}/${p.mp?.rLeg}, L:${p.mp?.lArm}/${p.mp?.lLeg}) Swallow:${p.swallow} Facial:${p.facial} Dysarthria:${p.dysarthria} Rx. ${procStr || 'นวด+ประคบสมุนไพร'} BP ก่อน ${p.bpPre || '-'} / หลัง ${p.bpPost || '-'} mmHg`;
  document.getElementById('boxHosxpV3').textContent =
    `Principal DX: ${p.icd10}
TTM DX: ${noDotTTM}
Procedure: ${procStr || '900-78-11, 900-78-20'}
Note: ${p.note || '-'}`;
  document.getElementById('boxJhcis').textContent =
    `อาการสำคัญ: ผู้ป่วย ${p.group} ต่อเนื่องจากการฟื้นฟู IMC
ผลตรวจร่างกาย: ADL ${p.biScore}/20, MP R:${p.mp?.rArm}/${p.mp?.rLeg} L:${p.mp?.lArm}/${p.mp?.lLeg}
ICD-10: ${p.icd10} (01) | ${p.icdTTM} (04)
สุขศึกษา: งดอาหารแสลง หมั่นทำฤๅษีดัดตน นวดใบหน้าเช้า-เย็น และกดจุดสะท้อนเท้าวันละ 10-15 นาที`;
  document.getElementById('boxCoc').textContent =
    `[ส่งต่อ IMC-TTM / Smart COC]
ผู้ป่วย: ${p.name} (HN: ${p.hn})
รพ.สต.รับผิดชอบ: ${p.pcu}
กลุ่มโรค: ${p.group} (${p.icd10}/${p.icdTTM})
ADL ล่าสุด: ${p.biScore}/20 | NIHSS-T: ${p.nihssTotal ?? 0}/42 | การกลืน: ${p.swallowSummary || p.swallow}
หัตถการที่ให้แล้ว: ${procStr || '-'}
ติดตามเยี่ยมบ้าน 2 ครั้ง/เดือน`;
}

function copyText(id) {
  const txt = document.getElementById(id).textContent;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(() => showToast('คัดลอกข้อความเรียบร้อยแล้ว')).catch(() => fallbackCopy(txt));
  } else {
    fallbackCopy(txt);
  }
}
function fallbackCopy(txt) {
  const ta = document.createElement('textarea');
  ta.value = txt;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast('คัดลอกข้อความเรียบร้อยแล้ว'); } catch (e) { showToast('กรุณาคัดลอกข้อความด้วยตนเอง'); }
  document.body.removeChild(ta);
}

function exportCSV() {
  const headers = ['HN', 'Name', 'Group', 'ICD10', 'ICD10_TTM', 'OnsetDate', 'ServiceMode', 'PCU', 'BI_Score', 'NIHSS_Total', 'Facial', 'Dysarthria', 'Swallow', 'Spasticity', 'Procedures', 'KPI_Pass'];
  const rows = patients.map(p => [
    p.hn, `"${p.name}"`, p.group, p.icd10, p.icdTTM, p.onset, p.serviceMode, `"${p.pcu}"`,
    p.biScore ?? 0, p.nihssTotal ?? 0, p.facial ?? 0, p.dysarthria ?? 0, p.swallow ?? '', p.spasticity ?? 'no', `"${(p.procsDone || []).join('|')}"`, p.kpiPass ? 'PASS' : 'PENDING'
  ].join(','));
  const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `ttm-imc-kpi-v23-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  showToast('ส่งออกไฟล์ CSV เรียบร้อย');
}

function exportJSON() {
  const blob = new Blob([JSON.stringify(patients, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `ttm-imc-backup-v23-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  showToast('สำรองข้อมูล JSON เรียบร้อย');
}

function resetDemoData() {
  if (confirm('ต้องการรีเซ็ตข้อมูลกลับเป็นข้อมูลตัวอย่างเริ่มต้นหรือไม่?')) {
    patients = initDemoData();
    activePatientId = patients[0].id;
    saveState();
    renderDashboard();
    refreshPatientSelects();
    showToast('รีเซ็ตข้อมูลเรียบร้อย');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  populateSelects();
  refreshPatientSelects();
  renderDashboard();
  checkSafetyGate();
  renderProtocol('rehab19');
  if (typeof initNihssUI === 'function') initNihssUI();
  if (typeof renderSwallowWizard === 'function') renderSwallowWizard();
});
