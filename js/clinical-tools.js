const NIHSS_ITEMS = [
  { id: 'n1a', title: '1a. ระดับความรู้สึกตัว (LOC)', hint: 'ประเมินการตื่นและการตอบสนอง', opts: [
    { v: 0, t: '0 = รู้สึกตัวปกติ ตอบสนองได้ดี' },
    { v: 1, t: '1 = ปลุกตื่นด้วยการกระตุ้นเบาๆ ตอบคำถามได้' },
    { v: 2, t: '2 = ปลุกตื่นแต่ต้องกระตุ้นแรงๆ หรือซ้ำๆ' },
    { v: 3, t: '3 = ไม่ตอบสนอง หรือตอบสนองโดย reflex' }
  ]},
  { id: 'n1b', title: '1b. ถาม "เดือน" และ "อายุ" (LOC Questions)', hint: 'ใช้คำตอบแรกที่ผู้ป่วยตอบ', opts: [
    { v: 0, t: '0 = ตอบได้ถูกทั้งสองคำถาม' },
    { v: 1, t: '1 = ตอบถูกหนึ่งคำถาม' },
    { v: 2, t: '2 = ตอบไม่ถูกเลย' }
  ]},
  { id: 'n1c', title: '1c. ทำตามคำสั่ง (หลับตา-ลืมตา, กำมือ-แบมือ)', hint: 'ให้ทำ 2 คำสั่ง ใช้ข้างที่ดีได้', opts: [
    { v: 0, t: '0 = ทำถูกทั้งหมด (2 อย่าง)' },
    { v: 1, t: '1 = ทำถูกหนึ่งอย่าง' },
    { v: 2, t: '2 = ทำไม่ถูกเลย' }
  ]},
  { id: 'n2', title: '2. การกลอกตา (Best Gaze)', hint: 'ประเมินการมองซ้าย-ขวา ขึ้น-ลง', opts: [
    { v: 0, t: '0 = กลอกตาได้ทุกทิศทาง' },
    { v: 1, t: '1 = เหลือบมองด้านข้างได้แต่ไม่สุด' },
    { v: 2, t: '2 = เหลือบมองด้านข้างไม่ได้เลย / ตาเบนไปด้านใดด้านหนึ่งสุด' }
  ]},
  { id: 'n3', title: '3. ลานสายตา (Visual Fields)', hint: 'ทดสอบโดยให้ผู้ป่วยมองนิ้วผู้ตรวจซ้าย-ขวา', opts: [
    { v: 0, t: '0 = มองเห็นปกติ' },
    { v: 1, t: '1 = มองไม่เห็นเป็นบางส่วนทั้ง 2 ตา' },
    { v: 2, t: '2 = มองไม่เห็นครึ่งซีกทั้ง 2 ตา' },
    { v: 3, t: '3 = มองไม่เห็นเลยทั้ง 2 ตา' }
  ]},
  { id: 'n4', title: '4. การเคลื่อนไหวของกล้ามเนื้อใบหน้า (Facial Palsy) ★เชื่อม CDSS แผนไทย', keyTTM: true, hint: 'ให้ผู้ป่วยยิงฟัน/ยิ้มและหลับตา สังเกตความสมมาตรของมุมปากและร่องแก้ม', opts: [
    { v: 0, t: '0 = ปกติ เคลื่อนไหวใบหน้าได้สมมาตร' },
    { v: 1, t: '1 = อ่อนแรงเล็กน้อย พอสังเกตเห็นมุมปากตกเมื่อยิ้ม' },
    { v: 2, t: '2 = อ่อนแรงมาก แต่ยังพอเคลื่อนไหวได้บ้าง' },
    { v: 3, t: '3 = ไม่สามารถเคลื่อนไหวกล้ามเนื้อใบหน้าได้เลย' }
  ]},
  { id: 'n5a', title: '5a. กำลังกล้ามเนื้อแขนซ้าย (Motor Arm - Lt)', hint: 'เหยียดแขนคว่ำมือค้างไว้ 10 วินาที (นั่ง 90° / นอน 45°)', opts: [
    { v: 0, t: '0 = ค้างไว้ได้ตลอด 10 วินาที' },
    { v: 1, t: '1 = ตกลงบ้างไม่ถึง 10 วินาที แต่ไม่ตกถึงเตียง' },
    { v: 2, t: '2 = ยกได้แต่คงไว้ไม่ได้ ตกลงบนเตียง' },
    { v: 3, t: '3 = ยกไม่ได้ ขยับได้เฉพาะแนวราบ/กระดิก' },
    { v: 4, t: '4 = ไม่มีการเคลื่อนไหวเลย' },
    { v: 'UN', t: 'UN = แขนพิการ/ถูกตัด/ข้อยึด (ไม่นับคะแนน)' }
  ]},
  { id: 'n5b', title: '5b. กำลังกล้ามเนื้อแขนขวา (Motor Arm - Rt)', hint: 'เหยียดแขนคว่ำมือค้างไว้ 10 วินาที (นั่ง 90° / นอน 45°)', opts: [
    { v: 0, t: '0 = ค้างไว้ได้ตลอด 10 วินาที' },
    { v: 1, t: '1 = ตกลงบ้างไม่ถึง 10 วินาที แต่ไม่ตกถึงเตียง' },
    { v: 2, t: '2 = ยกได้แต่คงไว้ไม่ได้ ตกลงบนเตียง' },
    { v: 3, t: '3 = ยกไม่ได้ ขยับได้เฉพาะแนวราบ/กระดิก' },
    { v: 4, t: '4 = ไม่มีการเคลื่อนไหวเลย' },
    { v: 'UN', t: 'UN = แขนพิการ/ถูกตัด/ข้อยึด (ไม่นับคะแนน)' }
  ]},
  { id: 'n6a', title: '6a. กำลังกล้ามเนื้อขาซ้าย (Motor Leg - Lt)', hint: 'ตรวจในท่านอน ยกขาเหยียดทำมุม 30° ค้างไว้ 5 วินาที', opts: [
    { v: 0, t: '0 = ยกค้างไว้ได้ตลอด 5 วินาที' },
    { v: 1, t: '1 = ตกลงบ้างไม่ถึง 5 วินาที แต่ไม่ตกถึงเตียง' },
    { v: 2, t: '2 = ยกได้แต่ตกลงบนเตียงภายใน 5 วินาที' },
    { v: 3, t: '3 = ยกไม่ได้ ขยับได้ในแนวราบ/กระดิก' },
    { v: 4, t: '4 = ไม่มีการเคลื่อนไหวเลย' },
    { v: 'UN', t: 'UN = ขาพิการ/ถูกตัด/ข้อยึด (ไม่นับคะแนน)' }
  ]},
  { id: 'n6b', title: '6b. กำลังกล้ามเนื้อขาขวา (Motor Leg - Rt)', hint: 'ตรวจในท่านอน ยกขาเหยียดทำมุม 30° ค้างไว้ 5 วินาที', opts: [
    { v: 0, t: '0 = ยกค้างไว้ได้ตลอด 5 วินาที' },
    { v: 1, t: '1 = ตกลงบ้างไม่ถึง 5 วินาที แต่ไม่ตกถึงเตียง' },
    { v: 2, t: '2 = ยกได้แต่ตกลงบนเตียงภายใน 5 วินาที' },
    { v: 3, t: '3 = ยกไม่ได้ ขยับได้ในแนวราบ/กระดิก' },
    { v: 4, t: '4 = ไม่มีการเคลื่อนไหวเลย' },
    { v: 'UN', t: 'UN = ขาพิการ/ถูกตัด/ข้อยึด (ไม่นับคะแนน)' }
  ]},
  { id: 'n7', title: '7. อาการเสียการประสานงานของกล้ามเนื้อ (Limb Ataxia)', hint: 'Finger-to-nose และ Knee-to-heel (ไม่นับหากอ่อนแรงจนขยับไม่ได้)', opts: [
    { v: 0, t: '0 = ไม่มีภาวะ Ataxia' },
    { v: 1, t: '1 = ผิดปกติที่แขนหรือขา 1 ข้าง' },
    { v: 2, t: '2 = ผิดปกติทั้งแขนและขา (2 ข้าง)' },
    { v: 'UN', t: 'UN = ประเมินไม่ได้ (พิการ/ข้อยึด)' }
  ]},
  { id: 'n8', title: '8. การรับความรู้สึก (Sensory)', hint: 'ทดสอบการรับความรู้สึกสัมผัส/ของแหลมเปรียบเทียบซ้าย-ขวา', opts: [
    { v: 0, t: '0 = ปกติ ไม่มีอาการชา' },
    { v: 1, t: '1 = ชาเล็กน้อยถึงปานกลาง รู้สึกน้อยกว่าปกติ' },
    { v: 2, t: '2 = ชามาก หรือไม่รู้สึกเลย' }
  ]},
  { id: 'n9', title: '9. การใช้ภาษา/การพูด (Best Language / Aphasia)', hint: 'ประเมินการสื่อสาร การเข้าใจภาษา การอ่านประโยค และการเรียกชื่อสิ่งของ', opts: [
    { v: 0, t: '0 = ปกติ' },
    { v: 1, t: '1 = ผิดปกติเล็กน้อย พูดตะกุกตะกักบ้าง' },
    { v: 2, t: '2 = ผิดปกติรุนแรง ต้องเดาความหมาย/ไม่เข้าใจภาษาพูด' },
    { v: 3, t: '3 = ไม่พูดเลยและไม่เข้าใจภาษา (Global aphasia)' }
  ]},
  { id: 'n10', title: '10. การออกเสียง (Dysarthria) ★เชื่อม CDSS แผนไทย', keyTTM: true, hint: 'ให้อ่าน/พูดตามคำทดสอบโดยไม่แจ้งว่ากำลังตรวจความชัดเจนของการออกเสียง', prompt: 'คำทดสอบ: "ยายพาหลานไปซื้อขนมที่ตลาด" หรือคำเดี่ยว: แมงมุม / ทับทิม / ฟื้นฟู / ขอบคุณ / รื่นเริง / ใบบัวบก', opts: [
    { v: 0, t: '0 = เปล่งเสียงได้ชัดเจนเป็นปกติ' },
    { v: 1, t: '1 = พูดไม่ชัดเล็กน้อย-ปานกลาง (พอเข้าใจได้)' },
    { v: 2, t: '2 = พูดไม่ชัดมากหรือไม่พูดเลย (ฟังไม่เข้าใจ)' },
    { v: 'UN', t: 'UN = ใส่ท่อช่วยหายใจ / ปัญหาทางกาย (ไม่นับคะแนน)' }
  ]},
  { id: 'n11', title: '11. ภาวะไม่สนใจร่างกายซีกใดซีกหนึ่ง (Neglect / Inattention)', hint: 'ประเมินการละเลยลานสายตาหรือการสัมผัสซีกใดซีกหนึ่ง', opts: [
    { v: 0, t: '0 = ไม่มีความผิดปกติเลย' },
    { v: 1, t: '1 = ไม่สนใจซีกใดซีกหนึ่งเล็กน้อย (1 ด้าน)' },
    { v: 2, t: '2 = ไม่สนใจซีกใดซีกหนึ่งอย่างรุนแรง' }
  ]}
];

function initNihssUI() {
  const wrap = document.getElementById('nihssContainer');
  if (!wrap) return;
  wrap.innerHTML = NIHSS_ITEMS.map(item => `
    <div class="nihss-item${item.keyTTM ? ' key-ttm' : ''}">
      <label for="${item.id}">${item.title}</label>
      <div class="nihss-hint">${item.hint}</div>
      ${item.prompt ? `<div class="speech-prompt">🗣️ ${item.prompt}</div>` : ''}
      <select id="${item.id}" class="nihss-sel" onchange="calcNihss()">
        ${item.opts.map(o => `<option value="${o.v}">${o.t}</option>`).join('')}
      </select>
    </div>
  `).join('');
  calcNihss();
}

function calcNihss() {
  let total = 0;
  const vals = {};
  NIHSS_ITEMS.forEach(item => {
    const el = document.getElementById(item.id);
    if (!el) return;
    vals[item.id] = el.value;
    const num = parseInt(el.value, 10);
    if (!isNaN(num)) total += num;
  });

  let level = 'Minor stroke (0–4)';
  let badgeCls = 'badge-green';
  if (total >= 21) { level = 'Severe stroke (21–42)'; badgeCls = 'badge-red'; }
  else if (total >= 16) { level = 'Moderate to severe (16–20)'; badgeCls = 'badge-red'; }
  else if (total >= 5) { level = 'Moderate stroke (5–15)'; badgeCls = 'badge-amber'; }

  const badge = document.getElementById('nihssBadge');
  if (badge) {
    badge.className = 'badge ' + badgeCls;
    badge.textContent = `NIHSS-T: ${total}/42 (${level})`;
  }

  // Auto-sync Item 4 (Facial) and Item 10 (Dysarthria) to quick-assess dropdowns
  const fEl = document.getElementById('asFacial');
  const dEl = document.getElementById('asDysarthria');
  if (fEl && vals.n4 !== undefined) fEl.value = vals.n4;
  if (dEl && vals.n10 !== undefined && vals.n10 !== 'UN') dEl.value = vals.n10;

  return { total, level, vals };
}

function loadNihssFromPatient(p) {
  NIHSS_ITEMS.forEach(item => {
    const el = document.getElementById(item.id);
    if (!el) return;
    if (p.nihssItems && p.nihssItems[item.id] !== undefined) {
      el.value = p.nihssItems[item.id];
    } else if (item.id === 'n4') {
      el.value = p.facial ?? 0;
    } else if (item.id === 'n10') {
      el.value = p.dysarthria ?? 0;
    } else {
      el.value = 0;
    }
  });
  calcNihss();
}

// ==========================================
// MODIFIED WATER SWALLOW TEST WIZARD (รพ.พุนพิน)
// ==========================================
let swallowState = {
  step: 1,
  result: null, // 'fail' | 'soft' | 'pass'
  summary: '',
  plan: []
};

function resetSwallowWizard() {
  swallowState = { step: 1, result: null, summary: '', plan: [] };
  renderSwallowWizard();
}

function renderSwallowWizard() {
  const wrap = document.getElementById('swallowWizardBox');
  if (!wrap) return;

  const stepsMeta = [
    { n: 1, label: '1. ความพร้อม' },
    { n: 2, label: '2. กลืนน้ำลาย' },
    { n: 3, label: '3. น้ำ 5 ml ×3' },
    { n: 4, label: '4. น้ำ 90 ml' },
    { n: 5, label: '5. อาหารมื้อแรก' }
  ];

  const pillsHtml = `<div class="wizard-steps">${stepsMeta.map(s => {
    let cls = 'wiz-pill';
    if (swallowState.result && s.n === swallowState.step) cls += (swallowState.result === 'pass' ? ' done' : ' fail');
    else if (s.n < swallowState.step) cls += ' done';
    else if (s.n === swallowState.step) cls += ' active';
    return `<span class="${cls}">${s.label}</span>`;
  }).join('')}</div>`;

  let bodyHtml = '';

  if (swallowState.result) {
    const isPass = swallowState.result === 'pass';
    const isFail = swallowState.result === 'fail';
    const alertCls = isPass ? 'alert-success' : (isFail ? 'alert-danger' : 'alert-warning');
    bodyHtml = `
      <div class="alert ${alertCls}">
        <strong>ผลการประเมินการกลืน: ${swallowState.summary}</strong>
        <ul style="margin:6px 0 0 18px;font-size:0.83rem;">
          ${swallowState.plan.map(x => `<li>${x}</li>`).join('')}
        </ul>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
        <button class="btn btn-primary btn-sm" onclick="applySwallowResult()">ยืนยันและส่งผลไปแผนรักษา CDSS</button>
        <button class="btn btn-outline btn-sm" onclick="resetSwallowWizard()">เริ่มประเมินใหม่</button>
      </div>
    `;
  } else if (swallowState.step === 1) {
    bodyHtml = `
      <h3>ขั้นที่ 1: ประเมินความพร้อมก่อนทดสอบการกลืน</h3>
      <p class="nihss-hint">ผู้ป่วยต้องผ่านเกณฑ์ความพร้อมครบทุกข้อ (GCS ≥ 11 คะแนน)</p>
      <div class="check-group" style="flex-direction:column;align-items:stretch;">
        <label class="check-chip"><input type="checkbox" id="swR1" /> 1. ผู้ป่วยมีระดับความรู้สึกตัวดี (GCS ≥ 11)</label>
        <label class="check-chip"><input type="checkbox" id="swR2" /> 2. นั่งทรงตัว (นั่งพิง/ใช้หมอนรอง) ได้อย่างน้อย 15 นาที</label>
        <label class="check-chip"><input type="checkbox" id="swR3" /> 3. ทำตามคำสั่งได้อย่างน้อย 1 ขั้นตอน</label>
      </div>
      <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" onclick="evalSwallowStep1()">ตรวจสอบความพร้อม →</button>
      </div>
    `;
  } else if (swallowState.step === 2) {
    bodyHtml = `
      <h3>ขั้นที่ 2: ทดสอบการกลืนน้ำลาย (Dry Swallow)</h3>
      <p class="nihss-hint">สังเกตว่าผู้ป่วยสามารถกลืนน้ำลายเองได้หรือไม่ มีน้ำลายไหลย้อยหรือสำลักหรือไม่</p>
      <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" onclick="nextSwallowStep(3)">✅ กลืนน้ำลายได้ ไม่พบปัญหา → ขั้นที่ 3</button>
        <button class="btn btn-danger btn-sm" onclick="finishSwallow('fail', 'ไม่ผ่านขั้นที่ 2: กลืนน้ำลายไม่ได้ / พบปัญหา', ['งดอาหารและน้ำทางปาก (NPO) พิจารณา Feeding tube', 'Oro motor stimulation & Oral exercise', 'Oral care & Family education', 'Consult แพทย์แผนไทย (นวดกระตุ้นการกลืน 200-78-00)'])">⛔ พบปัญหา / กลืนน้ำลายไม่ได้</button>
      </div>
    `;
  } else if (swallowState.step === 3) {
    bodyHtml = `
      <h3>ขั้นที่ 3: ให้จิบน้ำเปล่า 5 ml (ทดสอบ 3 ครั้ง)</h3>
      <p class="nihss-hint">หากพบอาการผิดปกติข้อใดข้อหนึ่งให้หยุดทดสอบทันทีและติ๊กอาการที่พบ:</p>
      <div class="check-group" id="sw5mlIssues">
        <label class="check-chip"><input type="checkbox" value="ไม่กล้ากลืนน้ำ" /> ไม่กล้ากลืนน้ำ</label>
        <label class="check-chip"><input type="checkbox" value="น้ำลายไหลออกจากปาก" /> น้ำลายไหลออกจากปาก</label>
        <label class="check-chip"><input type="checkbox" value="ไอ" /> ผู้ป่วยไอ</label>
        <label class="check-chip"><input type="checkbox" value="สำลัก" /> สำลัก</label>
        <label class="check-chip"><input type="checkbox" value="เหนื่อย/หายใจเร็ว" /> เหนื่อย / หายใจเร็ว</label>
        <label class="check-chip"><input type="checkbox" value="มีเสียงในลำคอหลังจิบน้ำ" /> มีเสียงในลำคอ (Wet voice)</label>
      </div>
      <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" onclick="evalSwallowStep3(true)">✅ ผ่านครบ 5 ml ทั้ง 3 ครั้ง → ขั้นที่ 4</button>
        <button class="btn btn-danger btn-sm" onclick="evalSwallowStep3(false)">⛔ พบปัญหาในการจิบน้ำ 5 ml</button>
      </div>
    `;
  } else if (swallowState.step === 4) {
    bodyHtml = `
      <h3>ขั้นที่ 4: ให้จิบน้ำเปล่าจากแก้ว 90 ml</h3>
      <p class="nihss-hint">สังเกตอาการไอ สำลัก เหนื่อย หายใจเร็ว หรือมีเสียงในลำคอหลังจิบน้ำ</p>
      <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" onclick="nextSwallowStep(5)">✅ ดื่มน้ำ 90 ml ได้ ไม่พบปัญหา → ขั้นที่ 5</button>
        <button class="btn btn-gold btn-sm" onclick="finishSwallow('soft', 'ไม่ผ่านขั้นที่ 4 (น้ำ 90 ml): แนะนำ Diet Modification', ['ปรับอาหาร (Diet Modification): เริ่มจากโจ๊กข้น / ข้าวต้มบดละเอียด', 'ใช้ Compensatory technique และประเมินซ้ำเป็นระยะ', 'Oral care / Oro motor stimulation / Oral exercise', 'Family Education และพิจารณา Consult แพทย์แผนไทย'])">⚠️ พบปัญหาเมื่อดื่มน้ำ 90 ml</button>
      </div>
    `;
  } else if (swallowState.step === 5) {
    bodyHtml = `
      <h3>ขั้นที่ 5: สังเกตและประเมินการกลืนขณะรับประทานอาหารมื้อแรก</h3>
      <p class="nihss-hint">สังเกตอาการไอ สำลัก เหนื่อย/หายใจเร็ว หรือเสียงเปลี่ยนหลังรับประทานอาหาร</p>
      <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" onclick="finishSwallow('pass', 'ผ่านเกณฑ์การกลืนครบทุกขั้นตอน (Regular Diet)', ['รับประทานอาหารและน้ำทางปากได้ตามปกติ (Regular Diet)', 'สามารถพิจารณา Off NG Tube ตามดุลยพินิจแพทย์', 'เฝ้าระวังท่าทางการรับประทานอาหารที่ปลอดภัย'])">✅ ไม่พบปัญหา (Regular Diet)</button>
        <button class="btn btn-gold btn-sm" onclick="finishSwallow('soft', 'ไม่ผ่านขั้นที่ 5 (อาหารมื้อแรก): ปรับอาหาร Diet Modification', ['ปรับอาหารเริ่มจากโจ๊กข้น / ข้าวต้มบดละเอียด', 'ใช้ Compensatory technique และประเมินซ้ำเป็นระยะ'])">⚠️ พบปัญหาขณะทานอาหารมื้อแรก</button>
      </div>
    `;
  }

  wrap.innerHTML = pillsHtml + `<div class="wiz-box">${bodyHtml}</div>`;
}

function evalSwallowStep1() {
  const r1 = document.getElementById('swR1').checked;
  const r2 = document.getElementById('swR2').checked;
  const r3 = document.getElementById('swR3').checked;
  if (r1 && r2 && r3) {
    nextSwallowStep(2);
  } else {
    finishSwallow('fail', 'ไม่ผ่านขั้นที่ 1: ผู้ป่วยยังไม่พร้อมทดสอบการกลืน', [
      'งดอาหารและน้ำทางปาก (NPO) พิจารณา Feeding tube',
      'Oro motor stimulation & Positioning',
      'Oral care & Family education',
      'Consult แพทย์แผนไทยเพื่อเตรียมความพร้อมและนวดกระตุ้นการกลืน'
    ]);
  }
}

function evalSwallowStep3(passed) {
  if (passed) {
    nextSwallowStep(4);
  } else {
    const issues = Array.from(document.querySelectorAll('#sw5mlIssues input:checked')).map(c => c.value);
    const detail = issues.length ? ` (${issues.join(', ')})` : '';
    finishSwallow('fail', `ไม่ผ่านขั้นที่ 3 (น้ำ 5 ml)${detail} — ต้อง Consult แพทย์แผนไทย`, [
      '1. งดให้อาหารและน้ำทางปาก (NPO)',
      '2. Oral care & Family education',
      '3. Oro motor stimulation & Oral exercise',
      '4. กระตุ้น Oral reflex (เช่น Gag, Cough)',
      '5. จัดท่าที่เหมาะสม (Correct position)',
      '6. Consult แพทย์แผนไทย: นวดกระตุ้นการกลืน 19 จุด + ดึงลิ้น (รหัส 200-78-00)'
    ]);
  }
}

function nextSwallowStep(n) {
  swallowState.step = n;
  renderSwallowWizard();
}

function finishSwallow(result, summary, plan) {
  swallowState.result = result;
  swallowState.summary = summary;
  swallowState.plan = plan;
  renderSwallowWizard();
}

function applySwallowResult() {
  const swEl = document.getElementById('asSwallow');
  if (swEl && swallowState.result) swEl.value = swallowState.result;
  const p = (typeof patients !== 'undefined' && typeof activePatientId !== 'undefined')
    ? patients.find(x => x.id === activePatientId) : null;
  if (p && swallowState.result) {
    p.swallow = swallowState.result;
    p.swallowSummary = swallowState.summary;
    if (typeof saveState === 'function') saveState();
  }
  if (typeof updateCdssRecommendations === 'function') updateCdssRecommendations();
  if (typeof showToast === 'function') showToast('อัปเดตผลประเมินการกลืนเข้าสู่แผนรักษา CDSS แล้ว');
}

function switchAssessSubTab(subKey) {
  document.querySelectorAll('.sub-tab').forEach(b => b.classList.toggle('active', b.dataset.sub === subKey));
  document.querySelectorAll('.sub-panel').forEach(p => p.classList.toggle('active', p.id === 'sub-' + subKey));
}
