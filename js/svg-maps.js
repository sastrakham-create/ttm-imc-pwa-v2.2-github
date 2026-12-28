const SVG_MAPS = {
  face: {
    title: 'แผนผังจุดกดใบหน้าและคอด้านหน้า (อัมพาตใบหน้า / กลืนลำบาก / พูดไม่ชัด)',
    points: [
      { id: 'fc1', label: 'ส.1', x: 112, y: 88, title: 'สัญญาณ 1 ศีรษะด้านหน้า (หัวคิ้วขวา)', loc: 'หัวคิ้วข้างขวา ลากออกทางขมับ', tech: 'กดหงายมือ นุ่มนวล ลากออกขมับ', sec: 30, level: 'normal' },
      { id: 'fc2', label: 'ส.2', x: 148, y: 88, title: 'สัญญาณ 2 ศีรษะด้านหน้า (หัวคิ้วซ้าย)', loc: 'หัวคิ้วข้างซ้าย ลากออกทางขมับ', tech: 'กดหงายมือ นุ่มนวล ลากออกขมับ', sec: 30, level: 'normal' },
      { id: 'fc_eye', label: 'ตา', x: 130, y: 103, title: 'จุดหัวตา (2 ข้าง)', loc: 'ข้างหัวตาทั้ง 2 ข้าง', tech: 'ใช้ปลายนิ้วโป้งคว่ำมือกดทิศแรงดันเข้า', sec: 15, level: 'normal' },
      { id: 'fc3', label: 'ส.3', x: 74, y: 142, title: 'สัญญาณ 3 หน้า (ข้อต่อขากรรไกรขวา)', loc: 'จุดจบแนวรีดใบหน้า 3 แนว (เหนือ/ผ่าน/ใต้โหนกแก้มขวา)', tech: 'รีดจากสันจมูก 3 แนวมาจบที่ ส.3', sec: 15, level: 'normal' },
      { id: 'fc4', label: 'ส.4', x: 186, y: 142, title: 'สัญญาณ 4 หน้า (ข้อต่อขากรรไกรซ้าย)', loc: 'จุดจบแนวรีดใบหน้า 3 แนว (เหนือ/ผ่าน/ใต้โหนกแก้มซ้าย)', tech: 'รีดจากสันจมูก 3 แนวมาจบที่ ส.4', sec: 15, level: 'normal' },
      { id: 'fc_phil', label: '8', x: 130, y: 154, title: 'จุดร่องจมูกเหนือริมฝีปาก', loc: 'กึ่งกลางร่องเหนือริมฝีปากบน', tech: 'วางนิ้วหัวแม่มือคว่ำมือกดนุ่มนวล', sec: 15, level: 'normal' },
      { id: 'fc10r', label: '10', x: 104, y: 168, title: 'จุดที่ 10 มุมปากขวา (แก้ปากมิออก/ปากเบี้ยว)', loc: 'มุมปากด้านขวา', tech: 'ใช้นิ้วกลาง/ชี้ กดขนานแนวฟัน *ห้ามกดโดนฟัน', sec: 15, level: 'normal' },
      { id: 'fc10l', label: '10', x: 156, y: 168, title: 'จุดที่ 10 มุมปากซ้าย (แก้ปากมิออก/ปากเบี้ยว)', loc: 'มุมปากด้านซ้าย', tech: 'ใช้นิ้วกลาง/ชี้ กดขนานแนวฟัน *ห้ามกดโดนฟัน', sec: 15, level: 'normal' },
      { id: 'fc9r', label: '9', x: 113, y: 187, title: 'จุดที่ 9 แก้กินข้าวมิได้นอนมิหลับ', loc: 'กึ่งกลางระหว่างมุมปากและปลายคาง (2 ข้าง)', tech: 'ใช้นิ้วโป้งกดทั้ง 2 ข้างพร้อมกัน', sec: 30, level: 'normal' },
      { id: 'fc11', label: '11', x: 130, y: 198, title: 'จุดที่ 11 ปลายคาง / ส.5 หน้า', loc: 'กึ่งกลางปลายคาง (แก้ลมชิวหาสดมภ์ ต้นลิ้นเจรจามิได้)', tech: 'ใช้นิ้วโป้งกดตรงปลายคาง', sec: 30, level: 'normal' },
      { id: 'fc12', label: '12', x: 130, y: 215, title: 'จุดที่ 12 ร่องใต้ปลายคาง', loc: 'ร่องใต้กระดูกปลายคาง', tech: 'ใช้ปลายนิ้วชี้กดทิศแรงดันเข้าปลายคาง', sec: 30, level: 'normal' },
      { id: 'fc13', label: '13', x: 130, y: 233, title: 'จุดที่ 13 จุดชิวหาสดมภ์ (จุดหลักกลืน/พูด)', loc: 'ถัดจากร่องใต้ปลายคางลงมา 1 นิ้วมือ', tech: 'ใช้นิ้วโป้งกดลึกทิศแรงดันเข้าโคนลิ้น', sec: 30, level: 'normal' },
      { id: 'fc19r', label: '19', x: 99, y: 224, title: 'จุดที่ 19 แก้ลมชิวหะสดมภ์ (Mylohyoid)', loc: 'กึ่งกลางใต้กระดูกขากรรไกรล่างทั้ง 2 ข้าง (ต่อจากแนว 18)', tech: 'ใช้นิ้วโป้งกดใต้ขากรรไกร ทิศแรงเข้าโคนลิ้น', sec: 30, level: 'normal' },
      { id: 'fc19l', label: '19', x: 161, y: 224, title: 'จุดที่ 19 แก้ลมชิวหะสดมภ์ (Mylohyoid)', loc: 'กึ่งกลางใต้กระดูกขากรรไกรล่างทั้ง 2 ข้าง', tech: 'ใช้นิ้วโป้งกดใต้ขากรรไกร ทิศแรงเข้าโคนลิ้น', sec: 30, level: 'normal' },
      { id: 'fc14', label: '14', x: 130, y: 256, title: 'จุดที่ 14 เหนือลูกกระเดือก (กดเบาๆ)', loc: 'บริเวณเหนือลูกกระเดือก', tech: '⚠️ แตะเบาๆ เท่านั้น ไม่กดลึก ระวังหลอดลม', sec: 30, level: 'gentle' },
      { id: 'fc15', label: '15', x: 130, y: 282, title: 'จุดที่ 15 ใต้ลูกกระเดือก (แก้เสมหะไม่รู้รส)', loc: 'บริเวณใต้ลูกกระเดือก', tech: '⚠️ แตะเบาๆ เท่านั้น ไม่กดลึก', sec: 30, level: 'gentle' },
      { id: 'fc16', label: '16', x: 109, y: 270, title: 'จุดที่ 16 แนวคอด้านหน้า (ระวัง Carotid Artery)', loc: 'แนวร่องคอเหนือไหปลาร้าขึ้นถึงคาง ทั้ง 2 ข้าง', tech: '⚠️ กดเข้าแล้วคลายออกเบาๆ ใกล้หลอดเลือดแดง Carotid', sec: 15, level: 'gentle' },
      { id: 'fc17', label: '17', x: 168, y: 266, title: 'จุดที่ 17 แก้ลิ้นหดปากมิออก (SCM)', loc: 'จุดตัดปลายคางกับติ่งหู กึ่งกลางกล้ามเนื้อ SCM', tech: 'ใช้นิ้วโป้งกดไปด้านหน้าผู้ถูกนวด', sec: 15, level: 'normal' }
    ]
  },
  abdomen: {
    title: 'แผนผังจุดกดหน้าท้อง (กลืนลำบาก 1–8 / พูดไม่ชัด 1–4 / ลมอหิงคาวาต / ท้องผูก)',
    points: [
      { id: 'ab_t3u', label: 'บน', x: 130, y: 78, title: 'จุดตรีสูนบน (ลมอหิงคาวาต)', loc: 'ใต้ลิ้นปี่ แนวกึ่งกลางลำตัว', tech: 'หันหน้าไปศีรษะ ใช้ฝ่ามือซ้อนกดลึก 3 องคุลี', sec: 60, level: 'abdominal' },
      { id: 'ab1', label: '1', x: 130, y: 142, title: 'จุดที่ 1 เส้นสุมนา (จุดตั้งต้นหลัก)', loc: 'เหนือสะดือ 2 นิ้วมือ แนวกึ่งกลางลำตัว', tech: 'นิ้วโป้งวางซ้อนกดลึก 2 องคุลี (ลมอหิงคาวาตกด 3 องคุลี)', sec: 30, level: 'abdominal' },
      { id: 'ab_kal', label: 'ก', x: 130, y: 164, title: 'เส้นกาลทารี (ลมอหิงคาวาต)', loc: 'เหนือสะดือ 1 องคุลี แล่นไปนิ้วมือ-เท้าทั้ง 10', tech: 'กดลึก 2 องคุลี ช่วยคลายมือหงิกเท้าหุ้ม', sec: 30, level: 'abdominal' },
      { id: 'ab3', label: '3', x: 92, y: 142, title: 'จุดที่ 3 เส้นอัมพาต (ขวา)', loc: 'เหนือสะดือ 2 นิ้ว ออกจากกลางลำตัวขวา 2 นิ้ว', tech: 'นิ้วโป้งซ้อนกดลึก 2 องคุลี', sec: 30, level: 'abdominal' },
      { id: 'ab2', label: '2', x: 168, y: 142, title: 'จุดที่ 2 เส้นอัมพฤกษ์ (ซ้าย)', loc: 'เหนือสะดือ 2 นิ้ว ออกจากกลางลำตัวซ้าย 2 นิ้ว', tech: 'นิ้วโป้งซ้อนกดลึก 2 องคุลี', sec: 30, level: 'abdominal' },
      { id: 'ab4', label: '4', x: 109, y: 164, title: 'จุดที่ 4 แก้อัมพาตกินข้าวมิได้', loc: 'เหนือสะดือ 1 นิ้ว ออกขวา 1 นิ้ว', tech: 'นิ้วโป้งซ้อนกดลึก 1 องคุลี', sec: 30, level: 'abdominal' },
      { id: 'ab6', label: '6', x: 166, y: 104, title: 'จุดที่ 6 แก้ลิ้นกระด้างคางแข็ง', loc: 'ใต้ชายโครงซ้ายต่ำกว่าลิ้นปี่ 2 นิ้วมือ', tech: '⚠️ ห้ามกดบนกระดูกซี่โครง เฉียงนิ้วโป้งขวาเข้าเส้นสายสูน', sec: 30, level: 'abdominal' },
      { id: 'ab7', label: '7', x: 189, y: 125, title: 'จุดที่ 7 แก้ลิ้นใหญ่คับปาก', loc: 'ใต้ชายโครงซ้าย (วัดโดยใช้ฝ่ามือขวาโอบชายโครงซ้าย)', tech: '⚠️ ห้ามกดบนกระดูกซี่โครง เฉียงนิ้วขึ้นด้านบน', sec: 30, level: 'abdominal' },
      { id: 'ab8', label: '8', x: 204, y: 152, title: 'จุดที่ 8 แก้ลิ้นหดยืดมิออก', loc: 'ขอบล่างส่วนปลายชายโครงซ้าย', tech: '⚠️ ห้ามกดบนกระดูกซี่โครง ทิศแรงเข้าเส้นสายสูน', sec: 30, level: 'abdominal' },
      { id: 'ab_ko', label: 'โก', x: 130, y: 198, title: 'จุดกำเนิดลมโกฏฐาสยาวาต (แก้ท้องผูก 1)', loc: 'ชิดขอบสะดือล่าง', tech: 'นิ้วหัวแม่มือซ้อนกดตรงๆ ขับลมในกระเพาะ-ลำไส้', sec: 30, level: 'abdominal' },
      { id: 'ab_su', label: 'สุ', x: 152, y: 226, title: 'เส้นสุขุมัง (แก้ท้องผูก 2)', loc: 'ใต้สะดือ 2 องคุลี ออกซ้าย 1 องคุลี', tech: 'หันหน้าไปปลายเท้า กดลึก ≥ 2 องคุลี แก้ท้องผูกพรรดึก', sec: 30, level: 'abdominal' },
      { id: 'ab5', label: '5', x: 170, y: 230, title: 'จุดที่ 5 แก้กินข้าวมิได้ให้รากแล', loc: 'ล่างสะดือ 2 นิ้ว ออกซ้าย 2 นิ้ว', tech: 'นิ้วโป้งซ้อนกดลึก 1 องคุลี', sec: 30, level: 'abdominal' },
      { id: 'ab_t3d', label: 'ล่าง', x: 130, y: 254, title: 'จุดตรีสูนล่าง / อุตุงจานา-อุกุนะ (พูดไม่ชัด จุด 2)', loc: 'ล่างสะดือ 3 นิ้วมือผู้ป่วย (เหนือหัวหน่าว)', tech: 'หันหน้าไปปลายเท้า กดลึก 3 องคุลี (60 วิ สำหรับพูดไม่ชัด/มือหงิก)', sec: 60, level: 'abdominal' }
    ]
  },
  foot: {
    title: 'แผนผังจุดสะท้อนฝ่าเท้า (Foot Reflexology — เลือกอาการเพื่อไฮไลต์จุด)',
    points: [
      { id: 'f2', label: '2', x: 105, y: 40, title: 'จุด 2 หน้าผาก (ปลายนิ้วเท้าทั้ง 5)', loc: 'ปลายนิ้วหัวแม่เท้าและปลายนิ้วเท้าทั้ง 5 นิ้ว', tech: 'กดลากตามลูกศร 10 ครั้ง แก้ปวดศีรษะ/ไมเกรน', sec: 15 },
      { id: 'f4', label: '4', x: 105, y: 56, title: 'จุด 4 ต่อมใต้สมอง', loc: 'กึ่งกลางนิ้วหัวแม่เท้า', tech: 'กดจุดละ 10 ครั้ง ปรับสมดุลสมองและการนอนหลับ', sec: 15 },
      { id: 'f1', label: '1', x: 105, y: 72, title: 'จุด 1 สมองใหญ่', loc: 'เนินนิ้วหัวแม่เท้าด้านล่างต่อมใต้สมอง', tech: 'กดลาก 10 ครั้ง กระตุ้นระบบประสาทสมอง', sec: 15 },
      { id: 'f5', label: '5', x: 90, y: 62, title: 'จุด 5 ขมับ', loc: 'ด้านข้างนิ้วหัวแม่เท้าติดนิ้วชี้', tech: 'กดลากลง 10 ครั้ง คลายอาการปวดศีรษะ/มึนงง', sec: 15 },
      { id: 'f3', label: '3', x: 92, y: 77, title: 'จุด 3 สมองน้อย', loc: 'โคนนิ้วหัวแม่เท้าด้านนอก', tech: 'กดลากลง 10 ครั้ง ช่วยการทรงตัวและการนอน', sec: 15 },
      { id: 'f7', label: '7', x: 103, y: 92, title: 'จุด 7 คอ', loc: 'รอยพับโคนนิ้วหัวแม่เท้า', tech: 'กดลากขวาง 10–20 ครั้ง คลายกล้ามเนื้อต้นคอ', sec: 15 },
      { id: 'f11', label: '11', x: 70, y: 112, title: 'จุด 11 กล้ามเนื้อบ่า', loc: 'ใต้โคนนิ้วชี้ถึงนิ้วก้อย', tech: 'กดลากขวาง 20 ครั้ง คลายบ่าไหล่ตึง', sec: 20 },
      { id: 'f10', label: '10', x: 42, y: 120, title: 'จุด 10 หัวไหล่', loc: 'ขอบฝ่าเท้าด้านนอกใต้นิ้วก้อย', tech: 'กด 20 ครั้ง แก้ปวดไหล่/ไหล่ติด', sec: 20 },
      { id: 'f14', label: '14', x: 70, y: 132, title: 'จุด 14 ปอด / ทรวงอก', loc: 'เนินฝ่าเท้าใต้แนวกล้ามเนื้อบ่า', tech: 'กดลาก 10 ครั้ง ร่วมกับหลังเท้า 41,48,43,44 แก้ภูมิแพ้/หวัด', sec: 15 },
      { id: 'f15', label: '15', x: 104, y: 162, title: 'จุด 15 กระเพาะอาหาร', loc: 'ใต้โคนกระดูกนิ้วหัวแม่เท้าฝั่งด้านใน', tech: 'กดลากลง 10 ครั้ง แก้ท้องอืด อาหารไม่ย่อย', sec: 15 },
      { id: 'f16', label: '16', x: 104, y: 180, title: 'จุด 16 ลำไส้เล็กตอนบน', loc: 'ถัดจากจุดกระเพาะอาหารลงมา', tech: 'กดลากลง 10 ครั้ง', sec: 15 },
      { id: 'f17', label: '17', x: 104, y: 196, title: 'จุด 17 ตับอ่อน', loc: 'ถัดจากจุด 16 ลงมา', tech: 'กดลากลง 10 ครั้ง', sec: 15 },
      { id: 'f29', label: '29', x: 78, y: 205, title: 'จุด 29 ลำไส้ใหญ่ส่วนขวาง', loc: 'แนวขวางกึ่งกลางฝ่าเท้า (ทั้ง 2 ข้าง)', tech: 'ลากจากขวาไปซ้ายตามทิศลำไส้ 10 ครั้ง แก้ท้องผูก', sec: 15 },
      { id: 'f28', label: '28', x: 52, y: 226, title: 'จุด 26–28 ลำไส้ใหญ่ขาขึ้น (เท้าขวา)', loc: 'ขอบนอกกลางฝ่าเท้าขวา ลากขึ้นไปจุด 29', tech: 'ลากขึ้น 10 ครั้ง กระตุ้นการขับถ่าย', sec: 15 },
      { id: 'f25', label: '25', x: 80, y: 230, title: 'จุด 25 ลำไส้เล็ก', loc: 'แอ่งกลางฝ่าเท้าทั้ง 2 ข้าง', tech: 'กดลากลง 10 ครั้ง ปรับสมดุลย่อยอาหารและขับถ่าย', sec: 15 },
      { id: 'f30', label: '30', x: 208, y: 226, title: 'จุด 30 ลำไส้ใหญ่ขาลง (เท้าซ้าย)', loc: 'ขอบนอกกลางฝ่าเท้าซ้าย ลากลงไปจุด 31', tech: 'ลากลง 10 ครั้ง แก้ท้องผูก', sec: 15 },
      { id: 'f31', label: '31', x: 182, y: 250, title: 'จุด 31 ลำไส้ใหญ่ส่วนตรง (เท้าซ้าย)', loc: 'แนวขวางล่างฝ่าเท้าซ้าย ลากเข้าด้านในไปจุด 32', tech: 'ลากเข้าด้านใน 10 ครั้ง', sec: 15 },
      { id: 'f32', label: '32', x: 156, y: 254, title: 'จุด 32 ทวารหนัก (เท้าซ้าย)', loc: 'ด้านในเหนือส้นเท้าซ้าย (คู่จุด 52 ข้างตาตุ่มใน)', tech: 'กดลง 10 ครั้ง ปิดท้ายชุดท้องผูก', sec: 15 },
      { id: 'f53', label: '53', x: 148, y: 92, title: 'จุด 53 กระดูกสันหลังช่วงคอ (ขอบเท้าด้านใน)', loc: 'สันขอบเท้าด้านในระดับโคนนิ้วโป้ง', tech: 'กดลาก 20 ครั้ง คู่จุด 7 แก้ปวดต้นคอ', sec: 20 },
      { id: 'f54', label: '54', x: 148, y: 152, title: 'จุด 54 กระดูกสันหลังช่วงอก (ขอบเท้าด้านใน)', loc: 'แนวโค้งอุ้งเท้าด้านในช่วงบน', tech: 'กดลาก 10 ครั้ง แก้ปวดหลังส่วนบน', sec: 15 },
      { id: 'f55', label: '55', x: 148, y: 196, title: 'จุด 55 กระดูกสันหลังช่วงเอว (ขอบเท้าด้านใน)', loc: 'แนวโค้งอุ้งเท้าด้านในช่วงล่าง', tech: 'กดลาก 10 ครั้ง แก้ปวดเอว', sec: 15 },
      { id: 'f56', label: '56', x: 152, y: 236, title: 'จุด 56 กระเบนเหน็บ/ก้นกบ (ขอบเท้าด้านใน)', loc: 'ด้านในขอบส้นเท้า', tech: 'กดลาก 10 ครั้ง แก้ปวดก้นกบ', sec: 15 },
      { id: 'f35', label: '35', x: 212, y: 262, title: 'จุด 35 หัวเข่า (ขอบเท้าด้านนอก)', loc: 'ขอบนอกด้านล่างใต้ตาตุ่มนอก', tech: 'กดลาก 20 ครั้ง แก้ปวดเข่า', sec: 20 },
      { id: 'f38', label: '38', x: 212, y: 282, title: 'จุด 38 สะโพก/สลักเพชร (รอบตาตุ่ม)', loc: 'ใต้ตาตุ่มด้านในและด้านนอก', tech: 'กดลาก 20 ครั้ง คู่จุด 35 แก้ปวดสะโพกและเข่า', sec: 20 }
    ]
  }
};

let activeSvgType = 'face';
let activeFootSymptom = '';

function getSvgMarkup(type, abdBlocked, highlightIds = []) {
  const map = SVG_MAPS[type];
  let baseArt = '';
  let viewBox = '0 0 260 320';

  if (type === 'face') {
    baseArt = `
      <!-- Head & Neck Outline -->
      <path d="M85,220 L85,288 Q65,295 40,305 L220,305 Q195,295 175,288 L175,220" fill="#fef3c7" stroke="#64748b" stroke-width="2"/>
      <ellipse cx="130" cy="128" rx="64" ry="86" fill="#fffbeb" stroke="#475569" stroke-width="2.2"/>
      <!-- Ears -->
      <path d="M66,118 Q55,132 67,150" fill="#fffbeb" stroke="#64748b" stroke-width="2"/>
      <path d="M194,118 Q205,132 193,150" fill="#fffbeb" stroke="#64748b" stroke-width="2"/>
      <!-- Eyebrows & Eyes -->
      <path d="M86,88 Q100,80 116,87" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M144,87 Q160,80 174,88" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="101" cy="104" rx="13" ry="6" fill="#fff" stroke="#334155" stroke-width="1.6"/>
      <circle cx="101" cy="104" r="3.5" fill="#1e293b"/>
      <ellipse cx="159" cy="104" rx="13" ry="6" fill="#fff" stroke="#334155" stroke-width="1.6"/>
      <circle cx="159" cy="104" r="3.5" fill="#1e293b"/>
      <!-- Nose & Lips -->
      <path d="M130,104 L125,138 Q130,143 135,138" fill="none" stroke="#64748b" stroke-width="1.8"/>
      <path d="M107,168 Q130,160 153,168 Q130,178 107,168 Z" fill="#fda4af" stroke="#be123c" stroke-width="1.3"/>
      <!-- Adam's apple & Clavicles -->
      <ellipse cx="130" cy="269" rx="12" ry="9" fill="#cbd5e1" opacity="0.7"/>
      <text x="130" y="272" font-size="7" text-anchor="middle" fill="#475569">ลูกกระเดือก</text>
      <path d="M52,300 Q92,290 122,298" fill="none" stroke="#94a3b8" stroke-width="2"/>
      <path d="M208,300 Q168,290 138,298" fill="none" stroke="#94a3b8" stroke-width="2"/>
      <!-- Face 3 sweep lines (right/left cheek) -->
      <path d="M114,118 Q95,126 78,136" fill="none" stroke="#0f766e" stroke-width="1.2" stroke-dasharray="3,2"/>
      <path d="M114,132 Q95,140 78,144" fill="none" stroke="#0f766e" stroke-width="1.2" stroke-dasharray="3,2"/>
      <path d="M146,118 Q165,126 182,136" fill="none" stroke="#0f766e" stroke-width="1.2" stroke-dasharray="3,2"/>
      <path d="M146,132 Q165,140 182,144" fill="none" stroke="#0f766e" stroke-width="1.2" stroke-dasharray="3,2"/>
      <!-- Jawline 18 guide -->
      <path d="M88,210 Q130,234 172,210" fill="none" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,3"/>
    `;
  } else if (type === 'abdomen') {
    baseArt = `
      <!-- Torso Outline -->
      <path d="M56,28 Q48,140 54,285 Q130,304 206,285 Q212,140 204,28 Z" fill="#fffbeb" stroke="#475569" stroke-width="2.2"/>
      <!-- Ribcage Arch -->
      <path d="M56,122 Q92,98 130,68 Q168,98 204,122" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="4,3"/>
      <text x="130" y="56" font-size="9" text-anchor="middle" fill="#64748b">ลิ้นปี่ / ชายโครง (ห้ามกดซี่โครง)</text>
      <!-- Midline & Umbilicus -->
      <line x1="130" y1="68" x2="130" y2="280" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>
      <line x1="65" y1="186" x2="195" y2="186" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>
      <ellipse cx="130" cy="186" rx="6" ry="9" fill="#94a3b8"/>
      <text x="148" y="190" font-size="8.5" fill="#475569">สะดือ (0")</text>
      <text x="72" y="42" font-size="9" font-weight="bold" fill="#0f766e">ขวา (ผป.)</text>
      <text x="166" y="42" font-size="9" font-weight="bold" fill="#0f766e">ซ้าย (ผป.)</text>
      ${abdBlocked ? `<rect x="20" y="10" width="220" height="22" rx="6" fill="#dc2626"/><text x="130" y="25" font-size="10" font-weight="bold" fill="#fff" text-anchor="middle">⛔ ผู้ป่วยมีข้อห้าม: งดกดจุดท้องทั้งหมด</text>` : ''}
    `;
  } else if (type === 'foot') {
    baseArt = `
      <!-- Transverse Zone Lines -->
      <line x1="15" y1="96" x2="245" y2="96" stroke="#cbd5e1" stroke-dasharray="4,3"/>
      <line x1="15" y1="146" x2="245" y2="146" stroke="#cbd5e1" stroke-dasharray="4,3"/>
      <line x1="15" y1="242" x2="245" y2="242" stroke="#cbd5e1" stroke-dasharray="4,3"/>
      <text x="130" y="22" font-size="9" text-anchor="middle" fill="#64748b">ฝ่าเท้าขวา (ซ้ายจอ)  |  ฝ่าเท้าซ้าย (ขวาจอ)</text>
      <!-- Right Foot Sole (left side of screen) -->
      <path d="M114,45 C124,65 118,135 112,185 C106,230 112,285 84,296 C58,302 44,270 46,232 C48,185 32,140 36,105 C40,72 62,48 92,42 Z" fill="#fffbeb" stroke="#475569" stroke-width="2"/>
      <!-- Left Foot Sole (right side of screen) -->
      <path d="M146,45 C136,65 142,135 148,185 C154,230 148,285 176,296 C202,302 216,270 214,232 C212,185 228,140 224,105 C220,72 198,48 168,42 Z" fill="#fffbeb" stroke="#475569" stroke-width="2"/>
      <!-- Zone Labels -->
      <text x="130" y="88" font-size="7.5" text-anchor="middle" fill="#0f766e">โซน 1 ศีรษะ</text>
      <text x="130" y="138" font-size="7.5" text-anchor="middle" fill="#0f766e">โซน 2 ทรวงอก</text>
      <text x="130" y="218" font-size="7.5" text-anchor="middle" fill="#0f766e">โซน 3 ช่องท้อง</text>
      <text x="130" y="274" font-size="7.5" text-anchor="middle" fill="#0f766e">โซน 4 เชิงกราน</text>
    `;
  }

  const ptsMarkup = map.points.map(pt => {
    const isBlocked = pt.level === 'abdominal' && abdBlocked;
    const isGentle = pt.level === 'gentle';
    const isHighlight = highlightIds.includes(pt.id);
    const fill = isBlocked ? '#dc2626' : (isGentle ? '#d97706' : '#0f766e');
    const cls = `svg-pt${isBlocked ? ' blocked' : ''}${isHighlight ? ' highlight' : ''}`;
    return `
      <g class="${cls}" data-pt="${pt.id}" onclick="selectSvgPoint('${type}','${pt.id}')">
        <circle cx="${pt.x}" cy="${pt.y}" r="10.5" fill="${fill}" stroke="#ffffff" stroke-width="2"/>
        <text x="${pt.x}" y="${pt.y + 3.2}" font-size="8.2" font-weight="bold" fill="#ffffff" text-anchor="middle">${pt.label}</text>
      </g>
    `;
  }).join('');

  return `<svg viewBox="${viewBox}" role="img" aria-label="${map.title}">${baseArt}${ptsMarkup}</svg>`;
}

function renderSvgMapPanel(type, containerId = 'svgMapArea', infoId = 'svgPointInfo') {
  activeSvgType = type;
  const p = (typeof patients !== 'undefined' && typeof activePatientId !== 'undefined')
    ? (patients.find(x => x.id === activePatientId) || {}) : {};
  const abdBlocked = Boolean(p.abdBlock);

  document.querySelectorAll('.map-switch-btn').forEach(b => b.classList.toggle('active', b.dataset.map === type));

  let highlightIds = [];
  if (type === 'foot' && activeFootSymptom) {
    const sym = CPG_DATA.footReflexology.find(r => r.id === activeFootSymptom);
    if (sym) highlightIds = sym.pts || [];
  }

  const footFilterBar = type === 'foot' ? `
    <div style="margin-bottom:8px;">
      <label style="font-size:0.78rem;">เลือกอาการเพื่อไฮไลต์ลำดับจุดสะท้อนเท้า:</label>
      <select onchange="setFootSymptomFilter(this.value, '${containerId}', '${infoId}')" style="font-size:0.82rem;padding:6px;">
        <option value="">-- แสดงทุกจุดบนฝ่าเท้า (แตะที่จุดเพื่อดูรายละเอียด) --</option>
        ${CPG_DATA.footReflexology.map(r => `<option value="${r.id}" ${activeFootSymptom === r.id ? 'selected' : ''}>${r.symptom} (${r.reps})</option>`).join('')}
      </select>
    </div>
  ` : '';

  const area = document.getElementById(containerId);
  if (!area) return;
  area.innerHTML = `
    ${footFilterBar}
    <div class="svg-map-shell">
      <div class="svg-canvas-box">
        ${getSvgMarkup(type, abdBlocked, highlightIds)}
        <div class="svg-legend">
          <span><i class="dot-leg" style="background:#0f766e"></i>จุดกดมาตรฐาน</span>
          <span><i class="dot-leg" style="background:#d97706"></i>กดเบาๆ / ไฮไลต์อาการ</span>
          <span><i class="dot-leg" style="background:#dc2626"></i>งดกด (ข้อห้าม)</span>
        </div>
      </div>
      <div id="${infoId}" class="svg-info-card">
        <strong>👆 แตะที่จุดตัวเลขบนภาพแผนผัง</strong>
        <p style="margin-top:6px;color:#475569;">เพื่อดูตำแหน่งกายวิภาค วิธีวางนิ้ว ข้อควรระวัง และกดเริ่มจับเวลาทันที</p>
      </div>
    </div>
  `;

  if (type === 'foot' && activeFootSymptom) {
    const sym = CPG_DATA.footReflexology.find(r => r.id === activeFootSymptom);
    if (sym) {
      const infoEl = document.getElementById(infoId);
      if (infoEl) {
        infoEl.className = 'svg-info-card warn';
        infoEl.innerHTML = `
          <div class="badge badge-amber">ชุดจุดสะท้อนเท้า</div>
          <h3 style="margin:6px 0 4px;">${sym.symptom}</h3>
          <div><strong>ลำดับการกด:</strong> ${sym.seq}</div>
          <div><strong>จำนวนครั้ง:</strong> ${sym.reps}</div>
          <p style="margin-top:6px;font-size:0.78rem;color:#64748b;">จุดสีส้มที่กระพริบบนภาพคือตำแหน่งที่ต้องกด สามารถแตะแต่ละจุดเพื่อดูรายละเอียดเพิ่มได้</p>
        `;
      }
    }
  }
}

function setFootSymptomFilter(symId, containerId, infoId) {
  activeFootSymptom = symId;
  renderSvgMapPanel('foot', containerId, infoId);
}

function selectSvgPoint(type, ptId) {
  const map = SVG_MAPS[type];
  if (!map) return;
  const pt = map.points.find(x => x.id === ptId);
  if (!pt) return;

  document.querySelectorAll('.svg-pt').forEach(g => g.classList.remove('selected'));
  document.querySelectorAll(`.svg-pt[data-pt="${ptId}"]`).forEach(g => g.classList.add('selected'));

  const p = (typeof patients !== 'undefined' && typeof activePatientId !== 'undefined')
    ? (patients.find(x => x.id === activePatientId) || {}) : {};
  const isBlocked = pt.level === 'abdominal' && Boolean(p.abdBlock);

  const targets = ['svgPointInfo', 'publicSvgPointInfo'];
  targets.forEach(tid => {
    const el = document.getElementById(tid);
    if (!el) return;
    if (tid === 'publicSvgPointInfo' && type !== 'foot') return;
    el.className = 'svg-info-card' + (isBlocked ? ' danger' : (pt.level === 'gentle' ? ' warn' : ''));
    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
        <strong style="color:#0f766e;">${pt.title}</strong>
        ${isBlocked ? '<span class="badge badge-red">⛔ งดกดจุดท้อง</span>' : `<span class="badge badge-teal">แนะนำ ${pt.sec} วินาที</span>`}
      </div>
      <div style="margin-top:6px;"><strong>ตำแหน่ง:</strong> ${pt.loc}</div>
      <div style="margin-top:4px;"><strong>เทคนิค/ข้อควรระวัง:</strong> ${pt.tech}</div>
      ${isBlocked
        ? '<div class="alert alert-danger" style="margin-top:8px;">ผู้ป่วยรายนี้มีข้อห้ามการนวดท้อง (AAA / UGI Bleeding / โรคหัวใจ-AF / โรคในช่องท้อง / ตั้งครรภ์) ให้งดจุดนี้เด็ดขาด</div>'
        : (typeof startTimer === 'function' ? `<div style="margin-top:10px;"><button class="btn btn-gold btn-sm" onclick="startTimer(${pt.sec})">⏱️ เริ่มจับเวลากดจุดนี้ (${pt.sec} วินาที)</button></div>` : '')}
    `;
  });
}
