/**
 * سُهَيل — ربط المنصّة بجدول Google وتحليل الأثر (مجّانًا)
 *
 * خطوات التشغيل (مرّة واحدة):
 * 1. أنشئي جدول Google جديدًا باسم «سُهَيل — البيانات».
 * 2. الإضافات ← Apps Script، احذفي ما في الملف والصقي هذا الكود كلّه، ثمّ احفظي.
 * 3. اختاري الدالّة setup واضغطي «تشغيل» مرّة واحدة، ووافقي على الأذونات.
 * 4. نشر ← نشر جديد ← تطبيق ويب. التنفيذ باسم: أنا. من يمكنه الوصول: أي شخص. انسخي الرابط (ينتهي بـ /exec).
 * 5. ضعي الرابط في index.html في السطر: const CONFIG = { api: "" ...
 *
 * المدارس: ورقة «المدارس» هي قاعدة البحث التي يقترح منها الموقع أثناء الكتابة. الصقي فيها قائمة مدارس عُمان
 *          (المدرسة، المحافظة). كلّ مدرسة جديدة يكتبها طالب تُضاف وحدها مع «أضافها طالب» لتراجعيها.
 * الحسابات: يظهر اسم المستخدم والرقم السرّي لكل طالب في ورقة «الطلاب» لتساعديه إن نسيه.
 * المعلّمات والصفوف: أيّ معلّمة تسجّل من صفحة ‎#teacher‎ وتنشئ رمزًا لكلّ صفّ، ولا يسجّل طالب إلّا برمز صفّ.
 *          في ورقة «الصفوف» عمود «مجموعة البحث»: «سُهيل» (الافتراضي) أو «بلا سُهيل» لصفّ المقارنة الذي لا يرى أيّ مساعدة.
 * التحليل: من قائمة «سُهَيل» أعلى الجدول ← «حدّث التحليل». ويتحدّث وحده كلّ ليلة.
 * لوحة الأثر في المنصّة: أضيفي ‎#athar‎ إلى آخر الرابط، واكتبي الرمز الموجود في «الإعدادات» (B2).
 */

const COLS = [
  ['id','المعرّف'], ['name','الاسم'], ['user','اسم المستخدم'], ['pass','الرقم السرّي'], ['gender','طالب/طالبة'], ['school','المدرسة'],
  ['grade','الصف'], ['group','المجموعة'], ['gov','المحافظة'], ['country','الدولة'], ['consent','موافقة وليّ الأمر'],
  ['level','الدرجة الآن'], ['lvl0','الدرجة عند البداية'],
  ['pre','اختبار البداية٪'], ['post','اختبار النهاية٪'], ['delayed','اختبار المتابعة٪'], ['gain','الكسب المعدّل (بلاك)'],
  ['preForm','نموذج البداية'], ['postForm','نموذج النهاية'], ['delForm','نموذج المتابعة'],
  ['preDate','تاريخ البداية'], ['postDate','تاريخ النهاية'], ['delDate','تاريخ المتابعة'],
  ['pre1','بداية: أجد٪'], ['pre2','بداية: أستنتج٪'], ['pre3','بداية: أحلّل٪'], ['pre4','بداية: أقيّم٪'],
  ['post1','نهاية: أجد٪'], ['post2','نهاية: أستنتج٪'], ['post3','نهاية: أحلّل٪'], ['post4','نهاية: أقيّم٪'],
  ['preItems','إجابات البداية بندًا بندًا'], ['postItems','إجابات النهاية بندًا بندًا'], ['delItems','إجابات المتابعة بندًا بندًا'],
  ['texts','عدد النصوص'], ['days','أيّام القراءة'], ['last','آخر نص'], ['lastDate','تاريخ آخر قراءة'],
  ['p1','أجد المعلومة٪'], ['p2','أستنتج٪'], ['p3','أحلّل٪'], ['early','أوّل ٣ نصوص٪'], ['recent','آخر ٣ نصوص٪'],
  ['week','إنجاز هذا الأسبوع'], ['plan','الخطّة'], ['words','الكلمات التي جمعها'], ['cls','رمز الصف'], ['teacher','المعلّمة'], ['updated','آخر تحديث'],
  ['preQ1','بداية س١ (أجد: المعلومة الصريحة)'], ['preQ2','بداية س٢ (أجد: المعلومة الصريحة)'], ['preQ3','بداية س٣ (أحلّل: الصورة الفنية)'], ['preQ4','بداية س٤ (أستنتج: السبب والنتيجة)'], ['preQ5','بداية س٥ (أستنتج: السبب والنتيجة)'], ['preQ6','بداية س٦ (أحلّل: بناء النص)'], ['preQ7','بداية س٧ (أقيّم: الحكم بدليل)'], ['preQ8','بداية س٨ (أجد: المعلومة الصريحة)'], ['preQ9','بداية س٩ (أستنتج: ما لم يُقَل صراحة)'], ['preQ10','بداية س١٠ (أستنتج: السبب والنتيجة)'], ['preQ11','بداية س١١ (أستنتج: ما لم يُقَل صراحة)'], ['preQ12','بداية س١٢ (أحلّل: المقارنة)'], ['preQ13','بداية س١٣ (أحلّل: تتبّع الأحداث)'], ['preQ14','بداية س١٤ (أحلّل: الفكرة والربط)'], ['preQ15','بداية س١٥ (أقيّم: الحكم بدليل)'], ['preQ16','بداية س١٦ (أقيّم: غرض الكاتب)'],
  ['postQ1','نهاية س١ (أجد: المعلومة الصريحة)'], ['postQ2','نهاية س٢ (أجد: المعلومة الصريحة)'], ['postQ3','نهاية س٣ (أحلّل: الصورة الفنية)'], ['postQ4','نهاية س٤ (أستنتج: السبب والنتيجة)'], ['postQ5','نهاية س٥ (أستنتج: السبب والنتيجة)'], ['postQ6','نهاية س٦ (أحلّل: بناء النص)'], ['postQ7','نهاية س٧ (أقيّم: الحكم بدليل)'], ['postQ8','نهاية س٨ (أجد: المعلومة الصريحة)'], ['postQ9','نهاية س٩ (أستنتج: ما لم يُقَل صراحة)'], ['postQ10','نهاية س١٠ (أستنتج: السبب والنتيجة)'], ['postQ11','نهاية س١١ (أستنتج: ما لم يُقَل صراحة)'], ['postQ12','نهاية س١٢ (أحلّل: المقارنة)'], ['postQ13','نهاية س١٣ (أحلّل: تتبّع الأحداث)'], ['postQ14','نهاية س١٤ (أحلّل: الفكرة والربط)'], ['postQ15','نهاية س١٥ (أقيّم: الحكم بدليل)'], ['postQ16','نهاية س١٦ (أقيّم: غرض الكاتب)'],
  ['p4','أقيّم٪ (من تقييم المعلّمة ونصوص الاختيار)'],
  ['pre1st','اختبار البداية: المحاولة الأولى٪ (قبل الإعادة)'], ['pre1stItems','إجابات المحاولة الأولى بندًا بندًا']
];
const LCOLS = [
  ['key','المفتاح'], ['id','المعرّف'], ['name','الاسم'], ['text','النص'], ['section','القسم'], ['tl','درجة النص'], ['date','التاريخ'], ['n','ترتيبه في رحلة الطالب'],
  ['acc','الدقّة من المحاولة الأولى٪'], ['f1','أجد٪'], ['f2','أستنتج٪'], ['f3','أحلّل٪'], ['ev','إصابة الدليل٪'], ['hq','أسئلة احتاجت تلميحًا'], ['qn','عدد الأسئلة'],
  ['min','الدقائق'], ['wc','كلمات فتح معناها'], ['lvl','درجة الطالب يومها'], ['extra','قراءة زائدة على الخطّة'], ['joy','المتعة (٣ ممتع، ١ صعب)'], ['tts','استمع إلى النص (١/٠)'], ['f4','أقيّم٪']
];
const TCOLS = [
  ['key','المفتاح'], ['id','المعرّف'], ['cls','رمز الصف'], ['text','النص'], ['tl','درجة النص'], ['n','ترتيب النص'], ['qi','رقم السؤال'],
  ['p','العملية (١-٤)'], ['t','نوع السؤال'], ['try','رقم المحاولة'], ['ok','صحيحة (١/٠)'], ['hint','بعد التلميح (١/٠)'], ['sec','الثواني'], ['date','التاريخ'], ['sk','المهارة الدقيقة'], ['su','بعد حوار سُهيل (١/٠)'], ['sus','خطوات الحوار (١ = صحيحة من أوّل مرّة)']
];
const ACOLS = ['المفتاح','الاسم','الصف','النص','السؤال','الإجابة','التاريخ','تقييم المعلّمة','ملاحظة المعلّمة','رمز الصف'];
const GRADES = ['٠ لا يجيب','١ يجيب دون دليل','٢ يجيب بدليل من النص','٣ يجيب بدليل ويعلّل'];

// تعديل قائمة الطلاب: الأسماء المعدّلة والمحذوفون تحفظهم خصائص البرنامج حتّى لا تعيدهم مزامنة الطالب
const propJ_ = (k, d) => { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty(k) || '') || d; } catch (e) { return d; } };
const propSet_ = (k, v) => PropertiesService.getScriptProperties().setProperty(k, JSON.stringify(v));
function ansSheet_() { const a = sh_('إجابات مكتوبة'); if (String(a.getRange(1, 9).getValue()) !== ACOLS[8]) a.getRange(1, 9, 1, 2).setValues([[ACOLS[8], ACOLS[9]]]).setFontWeight('bold').setBackground('#f3ead9'); return a; }
const gnum_ = v => { const i = GRADES.indexOf(String(v)); if (i > -1) return i; const m = String(v).match(/^[0-9٠-٩]/); return m ? '0123456789٠١٢٣٤٥٦٧٨٩'.indexOf(m[0]) % 10 : null; };
/* أقيّم أثناء القراءة: الإجابة المكتوبة صحيحة إذا قيّمتها المعلّمة ٢ أو ٣، وتُضمّ إليها أسئلة «أقيّم» ذات الاختيار من المحاولة الأولى.
   لا تُحسب الإجابة التي لم تُقيَّم بعد. */
function p4Stats_(id, extra) {
  id = String(id); const res = { all: [0, 0], t: {} };
  const add = (tid, ok) => { res.all[0] += ok; res.all[1]++; const b = res.t[tid] = res.t[tid] || [0, 0]; b[0] += ok; b[1]++; };
  const a = sh_('إجابات مكتوبة');
  if (a && a.getLastRow() > 1) a.getDataRange().getValues().slice(1).forEach(r => { const k = String(r[0]).split('|'); if (k[0] !== id || String(r[7]) === '') return;
    const g = gnum_(r[7]); if (g === null) return; add(k[1], g >= 2 ? 1 : 0); });
  const t = sh_('المحاولات'), ix = k => TCOLS.findIndex(c => c[0] === k), seen = {};
  if (t && t.getLastRow() > 1) t.getDataRange().getValues().slice(1).forEach(r => { if (String(r[ix('id')]) !== id || Number(r[ix('p')]) !== 4 || Number(r[ix('try')]) !== 1 || r[ix('t')] === 'دليل') return;
    const k = String(r[0]); if (seen[k]) return; seen[k] = 1; add(String(r[ix('text')]), Number(r[ix('ok')]) ? 1 : 0); });
  // محاولات وصلت في هذه المزامنة ولم تُكتب بعد
  (extra || []).forEach(x => { if (String(x.id) !== id || Number(x.p) !== 4 || Number(x.try) !== 1 || x.t === 'دليل' || seen[x.key]) return; seen[x.key] = 1; add(String(x.text), Number(x.ok) ? 1 : 0); });
  return res;
}
const pct_ = b => b && b[1] ? Math.round(b[0] / b[1] * 100) : '';
// رقم الاختبار يُعرف من عدد البنود: الإصدار الثاني ١٦ بندًا، والقديم ١٢
const formOf_ = it => { const n = String(it || '').replace(/[^01]/g, '').length; return n === 16 ? 'الإصدار ٢ (١٦ بندًا)' : n ? 'القديم (' + String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) + ' بندًا)' : ''; };
const P = {1:'أجد المعلومة', 2:'أستنتج', 3:'أحلّل وأربط', 4:'أقيّم وأبدع'};
const SKN = {d:'المعلومة الصريحة', w:'معنى الكلمة من السياق', c:'السبب والنتيجة', f:'المشاعر والدوافع', i:'ما لم يُقَل صراحة',
  m:'الفكرة والربط', s:'بناء النص', a:'الصورة الفنية', k:'المقارنة', o:'تتبّع الأحداث',
  j:'الحكم بدليل', r:'الحقيقة والرأي', g:'غرض الكاتب', h:'ماذا لو؟', l:'النقل إلى الحياة', x:'الإبداع'};

// يعمل الكود سواء أُنشئ من داخل الجدول (الإضافات ← Apps Script) أو منفصلًا: إن لم يجد جدولًا مرتبطًا أنشأ «سُهَيل — البيانات» وحفظه
function ss_() {
  const a = SpreadsheetApp.getActive(); if (a) return a;
  const p = PropertiesService.getScriptProperties(); const id = p.getProperty('SSID');
  if (id) return SpreadsheetApp.openById(id);
  const n = SpreadsheetApp.create('سُهَيل — البيانات'); p.setProperty('SSID', n.getId());
  Logger.log('أُنشئ جدول البيانات: ' + n.getUrl()); return n;
}
function sh_(name) { return ss_().getSheetByName(name); }
function make_(name, head, hide) {
  const ss = ss_(); const s = sh_(name) || ss.insertSheet(name);
  s.clear(); s.setRightToLeft(true);
  if (head) { s.appendRow(head); s.setFrozenRows(1); s.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#f3ead9'); }
  if (hide) s.hideColumns(1, hide);
  return s;
}

/* شغّلي هذه الدالّة بعد كلّ تحديث لـ Code.gs: تضيف الأعمدة الجديدة ولا تمسح شيئًا */
function updateHeaders() {
  const s = sh_('الطلاب'); if (!s) return;
  const head = COLS.map(c => c[1]);
  if (s.getMaxColumns() < head.length) s.insertColumnsAfter(s.getMaxColumns(), head.length - s.getMaxColumns());
  s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#f3ead9');
  const last = s.getLastRow();
  if (last > 1) {
    const ix = k => COLS.findIndex(c => c[0] === k);
    const data = s.getRange(2, 1, last - 1, head.length).getValues();
    data.forEach(r => ['pre', 'post'].forEach(k => { const it = String(r[ix(k + 'Items')] || ''); for (let i = 0; i < 16; i++) r[ix(k + 'Q' + (i + 1))] = it[i] === undefined ? '' : Number(it[i]); }));
    s.getRange(2, 1, last - 1, head.length).setValues(data);
  }
  const l = sh_('سجلّ القراءة'); if (l) l.getRange(1, 1, 1, LCOLS.length).setValues([LCOLS.map(c => c[1])]).setFontWeight('bold').setBackground('#f3ead9');
  if (last > 1) { const ix = k => COLS.findIndex(c => c[0] === k), data = s.getRange(2, 1, last - 1, head.length).getValues();
    data.forEach(r => [['preItems','preForm'], ['postItems','postForm'], ['delItems','delForm']].forEach(([it, fm]) => { r[ix(fm)] = formOf_(r[ix(it)]); }));
    data.forEach(r => { r[ix('p4')] = pct_(p4Stats_(r[0]).all); });
    s.getRange(2, 1, last - 1, head.length).setValues(data); }
  codebook_();
  Logger.log('تمّ تحديث العناوين.');
}

/* تنبيه: setup تُنشئ الجدول من الصفر وتمسح كلّ ما فيه؛ تُشغَّل مرّة واحدة فقط في أوّل التركيب، وترفض العمل إن وُجدت بيانات */
function setup() {
  const old = sh_('الطلاب');
  if (old && old.getLastRow() > 1) throw new Error('توقّف: في الجدول بيانات طلاب، وهذه الدالّة تمسح الجدول كلّه. لم يُمسح شيء. لتحديث العناوين شغّلي updateHeaders.');
  Logger.log('جدول البيانات: ' + ss_().getUrl());
  make_('الطلاب', COLS.map(c => c[1]), 1);
  const a = make_('إجابات مكتوبة', ACOLS, 1);
  a.getRange('H2:H5000').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(GRADES, true).build());
  make_('سجلّ القراءة', LCOLS.map(c => c[1]), 2);
  make_('المحاولات', TCOLS.map(c => c[1]), 1);
  make_('قلم القارئ', ['المفتاح','الاسم','المدرسة','النص','الجملة','لماذا اختارها','ملاحظته','التاريخ'], 1);
  const c = make_('المدارس', ['المدرسة','المحافظة','المجموعة','المصدر']);
  c.getRange('C2:C5000').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['تجريبية','ضابطة'], true).build());
  const L = SCHOOLS_SEED.map(x => [x.n, x.g, 'تجريبية', 'القائمة الأولى']);
  c.getRange(2, 1, L.length, 4).setValues(L);
  make_('المعلّمات', ['المعرّف','الاسم','المدرسة','المحافظة','اسم المستخدم','الرقم السرّي','تاريخ التسجيل']);
  const k = make_('الصفوف', ['الرمز','الصف','الشعبة','معرّف المعلّمة','المعلّمة','المدرسة','المحافظة','مجموعة البحث','تاريخ الإنشاء']);
  k.getRange('H2:H5000').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['سُهيل','بلا سُهيل'], true).build());
  make_('الحسابات', ['اسم المستخدم','الرقم السرّي','المعرّف','الاسم','المدرسة','الحالة','آخر تحديث']).hideColumns(6);
  const g = make_('الإعدادات');
  g.getRange('A1:B3').setValues([['فتح اختبار النهاية', ''], ['رمز المعلّمة لفتح لوحة الأثر (غيّريه)', '1234'], ['فتح اختبار المتابعة (بعد ٤ أسابيع من النهاية)', '']]);
  g.getRange('B1').insertCheckboxes(); g.getRange('B3').insertCheckboxes();
  make_('التحليل'); make_('للبحث'); codebook_();
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('analyze').timeBased().everyDays(1).atHour(2).create();
}

function onOpen() {
  try { SpreadsheetApp.getUi().createMenu('سُهَيل').addItem('حدّث التحليل', 'analyze').addItem('أنشئ ملفّ البحث (دون أسماء)', 'exportResearch').addToUi(); } catch (e) {}
}

/* ---------------- الاستقبال من المنصّة ---------------- */
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function rows_(sheet, cols) {
  const v = sheet.getDataRange().getValues(); if (v.length < 2) return [];
  const head = v[0].map(String);
  return v.slice(1).map(r => { const o = {}; cols.forEach(c => { const i = head.indexOf(c[1]); if (i > -1) o[c[0]] = r[i] instanceof Date ? Utilities.formatDate(r[i], 'Asia/Muscat', 'yyyy-MM-dd') : r[i]; }); return o; });
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  const g = sh_('الإعدادات');
  if (p.action === 'settings') return out_({ postOpen: g.getRange('B1').getValue() === true, delayedOpen: g.getRange('B3').getValue() === true });
  if (p.action === 'schools') {
    return out_({ list: sh_('المدارس').getDataRange().getValues().slice(1).filter(r => r[0]).map(r => ({ n: String(r[0]), g: String(r[1]) })) });
  }
  if (p.action === 'shelf') {
    // رفّ الصف المشترك: كم طالبًا من المدرسة نفسها قرأ كلّ نص
    const ids = new Set(rows_(sh_('الطلاب'), COLS).filter(x => nrm_(x.school) === nrm_(p.school)).map(x => String(x.id)));
    const cnt = {}, readers = new Set();
    rows_(sh_('سجلّ القراءة'), LCOLS).forEach(x => { if (ids.has(String(x.id))) { cnt[x.text] = (cnt[x.text] || 0) + 1; readers.add(String(x.id)); } });
    const books = Object.keys(cnt).map(t => ({ t, c: cnt[t] })).sort((a, b) => b.c - a.c);
    return out_({ readers: readers.size, total: books.reduce((s, b) => s + b.c, 0), books });
  }
  if (p.action === 'skills') {
    // متوسّط الصف في كلّ عملية ومهارة، من المحاولة الأولى فقط
    const ids = new Set(rows_(sh_('الطلاب'), COLS).filter(x => nrm_(x.school) === nrm_(p.school)).map(x => String(x.id)));
    const pr = {1:[0,0], 2:[0,0], 3:[0,0], 4:[0,0]}, sk = {}, who = new Set();
    rows_(sh_('المحاولات'), TCOLS).forEach(x => {
      if (!ids.has(String(x.id)) || Number(x.try) !== 1 || x.t === 'دليل') return;
      const ok = Number(x.ok) ? 1 : 0; who.add(String(x.id));
      if (pr[x.p]) { pr[x.p][0] += ok; pr[x.p][1] += 1; }
      if (x.sk) { sk[x.sk] = sk[x.sk] || [0, 0]; sk[x.sk][0] += ok; sk[x.sk][1] += 1; }
    });
    return out_({ n: who.size, p: pr, sk });
  }
  if (p.action === 'cls') {
    const c = cls_(p.code); return out_(c ? { ok: true, cls: c } : { ok: false });
  }
  if (p.action === 'tlogin') {
    const t = teacher_(p.user, p.pass); return out_(t ? { ok: true, teacher: t } : { ok: false });
  }
  if (p.action === 'tdata') {
    const t = teacher_(p.user, p.pass); if (!t) return out_({ ok: false });
    const mine = allCls_().filter(c => c.tid === t.tid), codes = new Set(mine.map(c => c.code));
    const studs = rows_(sh_('الطلاب'), COLS).filter(x => codes.has(String(x.cls)));
    const clsOf = {}; studs.forEach(x => clsOf[String(x.id)] = String(x.cls));
    const A = {}; const box = c => A[c] = A[c] || { pr: {1:[0,0],2:[0,0],3:[0,0],4:[0,0]}, sk: {}, all: [0,0], books: 0, titles: {} };
    // المحاولة الأولى فقط: مهارات الصفّ ودقّته
    const RSP = propJ_('RESETS', {});
    const P = {}; const pbox = id => P[id] = P[id] || { pr: {1:[0,0],2:[0,0],3:[0,0],4:[0,0]}, sk: {}, all: [0,0], log: [], suq: {} };
    // حوار سُهيل: كلّ سؤال حاور فيه سُهيلُ الطالبَ، وهل وصل بعده إلى الإجابة، وخطواته الصحيحة من أوّل مرّة
    rows_(sh_('المحاولات'), TCOLS).forEach(x => { if (!codes.has(String(x.cls)) || !Number(x.su) || x.t === 'دليل') return;
      const q = pbox(String(x.id)), k = x.text + '|' + x.qi, o = q.suq[k] = q.suq[k] || { tx: String(x.text), qi: Number(x.qi), ok: 0, st: String(x.sus || '').replace(/^'/, ''), d: x.date };
      if (Number(x.ok)) o.ok = 1; if (String(x.sus || '').length > o.st.length) o.st = String(x.sus).replace(/^'/, ''); });
    rows_(sh_('المحاولات'), TCOLS).forEach(x => { const c = String(x.cls); if (!codes.has(c) || Number(x.try) !== 1 || x.t === 'دليل') return;
      const b = box(c), ok = Number(x.ok) ? 1 : 0; b.all[0] += ok; b.all[1]++;
      // الطالب وحده: لصفحته في لوحة المعلّمة (اختبارات القياس لا تدخل)
      if (!/^t[ab12]$/.test(String(x.text))) { const q = pbox(String(x.id)); q.all[0] += ok; q.all[1]++;
        if (q.pr[x.p]) { q.pr[x.p][0] += ok; q.pr[x.p][1]++; }
        if (x.sk) { q.sk[x.sk] = q.sk[x.sk] || [0,0]; q.sk[x.sk][0] += ok; q.sk[x.sk][1]++; } }
      if (b.pr[x.p]) { b.pr[x.p][0] += ok; b.pr[x.p][1]++; }
      if (x.sk) { b.sk[x.sk] = b.sk[x.sk] || [0,0]; b.sk[x.sk][0] += ok; b.sk[x.sk][1]++; } });
    // الكتب المقروءة في الصفّ
    sh_('سجلّ القراءة').getDataRange().getValues().slice(1).forEach(r => { const key = String(r[0]), id = String(r[1]), c = clsOf[id]; if (!c) return;
      const b = box(c), tid = key.split('|')[1] || ''; b.books++; b.titles[tid] = b.titles[tid] || { t: String(r[3] || ''), n: 0 }; b.titles[tid].n++;
      const dt = r[6] instanceof Date ? Utilities.formatDate(r[6], 'Asia/Muscat', 'yyyy-MM-dd') : String(r[6] || '');
      if (!/^t[ab12]$/.test(tid)) pbox(id).log.push({ tid, t: String(r[3] || ''), tl: r[5], date: dt, n: r[7], acc: r[8], hq: r[13], joy: r[19] }); });
    const ANS = {};
    ansSheet_().getDataRange().getValues().slice(1).forEach(r => { const key = String(r[0]), c = clsOf[key.split('|')[0]]; if (!c) return;
      (ANS[c] = ANS[c] || []).push({ key, name: String(r[1]), text: String(r[3]), q: String(r[4]), a: String(r[5]), date: r[6] instanceof Date ? Utilities.formatDate(r[6], 'Asia/Muscat', 'yyyy-MM-dd') : String(r[6]), g: String(r[7]) === '' ? null : gnum_(r[7]), note: String(r[8] || '') }); });
    const avg = (list, k) => { const v2 = list.filter(x => x[k] !== '' && x[k] !== undefined && x[k] !== null).map(x => Number(x[k])); return v2.length ? v2.reduce((a, b) => a + b, 0) / v2.length : null; };
    return out_({ ok: true, classes: mine.map(c => { const st = studs.filter(x => String(x.cls) === c.code), b = box(c.code);
      const top = Object.keys(b.titles).map(id => ({ id, t: b.titles[id].t, n: b.titles[id].n })).sort((x, y) => y.n - x.n).slice(0, 3);
      return { ...c, students: st.map(x => ({ id: String(x.id), name: x.name, user: x.user, pass: x.pass, texts: x.texts || 0, last: x.lastDate || '', group: x.group || '', pre: x.pre === '' ? null : x.pre, now: x.recent === '' || x.recent === undefined ? null : x.recent,
        level: x.level, lvl0: x.lvl0, p4: x.p4, pre1st: x.pre1st, retake: /إعادة/.test(String(x.preForm)), reset: RSP[String(x.id)] ? 1 : 0, days: x.days || 0, p0: { 1: x.pre1, 2: x.pre2, 3: x.pre3, 4: x.pre4 }, ...(P[String(x.id)] || { pr: {}, sk: {}, all: [0,0], log: [], suq: {} }) })).map(o => { const L = Object.values(o.suq || {}); delete o.suq;
          o.su = { n: L.length, ok: L.filter(v => v.ok).length, s1: L.reduce((a, v) => a + (v.st.match(/1/g) || []).length, 0), sn: L.reduce((a, v) => a + v.st.length, 0), last: L.slice(-6).reverse() }; return o; }),
        pr: b.pr, sk: b.sk, all: b.all, books: b.books, top, answers: ANS[c.code] || [],
        pre: { 1: avg(st, 'pre1'), 2: avg(st, 'pre2'), 3: avg(st, 'pre3'), 4: avg(st, 'pre4') }, preN: st.filter(x => x.pre !== '' && x.pre !== undefined).length }; }) });
  }
  if (p.action === 'login') {
    const row = sh_('الحسابات').getDataRange().getValues().slice(1).find(r => String(r[0]) === String(p.user).trim() && String(r[1]) === String(p.pass).trim());
    if (!row) return out_({ ok: false });
    if (propJ_('DELETED', []).indexOf(String(row[2])) > -1) return out_({ ok: false, deleted: true });
    let state = null; try { state = JSON.parse(row[5]); } catch (err) {}
    const rn = propJ_('RENAMES', {})[String(row[2])]; if (state && rn) state.name = rn;
    return out_(state ? { ok: true, state } : { ok: false });
  }
  if (p.action === 'impact') {
    if (String(p.pin || '') !== String(g.getRange('B2').getValue())) return out_({ error: 'pin' });
    return out_({ students: rows_(sh_('الطلاب'), COLS), log: rows_(sh_('سجلّ القراءة'), LCOLS) });
  }
  return out_({ ok: true });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    if (b.action === 'book') return out_(book_(b));
    if (b.action === 'register') return out_(register_(b));
    if (b.action === 'treg') return out_(treg_(b));
    if (b.action === 'tcls') return out_(tcls_(b));
    if (b.action === 'tgrade') {
      const t = teacher_(b.user, b.pass); if (!t) return out_({ ok: false });
      const codes = new Set(allCls_().filter(c => c.tid === t.tid).map(c => c.code));
      const id = String(b.key || '').split('|')[0];
      const st = rows_(sh_('الطلاب'), COLS).find(x => String(x.id) === id);
      if (!st || !codes.has(String(st.cls))) return out_({ ok: false });
      const a = ansSheet_(); const k = a.getRange(1, 1, Math.max(a.getLastRow(), 1), 1).getValues().map(r => String(r[0]));
      const i = k.indexOf(String(b.key)); if (i < 1) return out_({ ok: false });
      const g = Number(b.g); a.getRange(i + 1, 8, 1, 3).setValues([[g >= 0 && g <= 3 ? GRADES[g] : '', String(b.note || '').slice(0, 300), String(st.cls)]]);
      // تحديث «أقيّم٪» للطالب وللنصّ فورًا
      const P4 = p4Stats_(id), tid = String(b.key).split('|')[1];
      const s = sh_('الطلاب'), si = s.getRange(1, 1, s.getLastRow(), 1).getValues().map(r => String(r[0])).indexOf(id);
      if (si > 0) s.getRange(si + 1, COLS.findIndex(c => c[0] === 'p4') + 1).setValue(pct_(P4.all));
      const l = sh_('سجلّ القراءة'), li = l.getRange(1, 1, Math.max(l.getLastRow(), 1), 1).getValues().map(r => String(r[0])).indexOf(id + '|' + tid);
      if (li > 0) l.getRange(li + 1, LCOLS.length).setValue(pct_(P4.t[tid]));
      return out_({ ok: true });
    }
    if (b.action === 'tstu') return out_(tstu_(b));
    // المعلّمة تطلب إعادة اختبار البداية لطالب من صفّها
    if (b.action === 'treset') {
      const t = teacher_(b.user, b.pass); if (!t) return out_({ ok: false });
      const codes = new Set(allCls_().filter(c => c.tid === t.tid).map(c => c.code)), id = String(b.id || '');
      const st = rows_(sh_('الطلاب'), COLS).find(x => String(x.id) === id);
      if (!st || !codes.has(String(st.cls))) return out_({ ok: false });
      const R = propJ_('RESETS', {}); R[id] = String(Date.now()); propSet_('RESETS', R);
      return out_({ ok: true });
    }
    if (b.action !== 'sync' || !b.row || !b.row.id) return out_({ error: 'bad request' });
    if (propJ_('DELETED', []).indexOf(String(b.row.id)) > -1) return out_({ ok: false, deleted: true });
    const rename = propJ_('RENAMES', {})[String(b.row.id)];
    if (rename) { b.row.name = rename; (b.answers || []).forEach(x => x.name = rename); (b.log || []).forEach(x => x.name = rename); if (b.state) b.state.name = rename; }

    const s = sh_('الطلاب');
    const ids = s.getRange(1, 1, Math.max(s.getLastRow(), 1), 1).getValues().map(r => String(r[0]));
    b.row.updated = new Date();
    [['preItems','preForm'], ['postItems','postForm'], ['delItems','delForm']].forEach(([it, fm]) => { b.row[fm] = formOf_(b.row[it]); });
    if (b.row.preRetake && b.row.preForm) b.row.preForm += ' — إعادة';
    // طلب إعادة الاختبار: يُرسَل حتّى يؤكّد الجهاز أنّه نفّذه
    const RS = propJ_('RESETS', {}), rsv = RS[String(b.row.id)];
    if (rsv && String(b.row.resetAck) === rsv) { delete RS[String(b.row.id)]; propSet_('RESETS', RS); }
    const resetOut = rsv && String(b.row.resetAck) !== rsv ? rsv : '';
    ['pre', 'post'].forEach(k => { const it = String(b.row[k + 'Items'] || ''); for (let i = 0; i < 16; i++) b.row[k + 'Q' + (i + 1)] = it[i] === undefined ? '' : Number(it[i]); });
    // تُكتب الإجابات أوّلًا ثمّ يُحسب «أقيّم» من تقييمات المعلّمة
    const a = ansSheet_();
    const keys = new Set(a.getRange(1, 1, Math.max(a.getLastRow(), 1), 1).getValues().map(r => String(r[0])));
    (b.answers || []).forEach(x => { if (!keys.has(x.key)) a.appendRow([x.key, x.name, x.grade, x.text, x.q, x.a, x.date, '', '', x.cls || '']); });
    const P4 = p4Stats_(b.row.id, b.attempts); b.row.p4 = pct_(P4.all);
    (b.log || []).forEach(x => { x.f4 = pct_(P4.t[String(x.key).split('|')[1]]); });
    const vals = [COLS.map(c => { const v = b.row[c[0]] === undefined ? '' : b.row[c[0]]; return /Items$/.test(c[0]) && /^[01]+$/.test(String(v)) ? "'" + v : v; })];
    const at = ids.indexOf(String(b.row.id));
    if (at > 0) s.getRange(at + 1, 1, 1, COLS.length).setValues(vals); else s.appendRow(vals[0]);

    const myk = String(b.row.id) + '|', fb = [];
    a.getDataRange().getValues().slice(1).forEach(r => { if (String(r[0]).indexOf(myk) === 0 && String(r[7]) !== '') fb.push({ key: String(r[0]), g: gnum_(r[7]), note: String(r[8] || '') }); });

    const l = sh_('سجلّ القراءة');
    if (b.log && b.log.length) {
      const lk = l.getRange(1, 1, Math.max(l.getLastRow(), 1), 1).getValues().map(r => String(r[0]));
      b.log.forEach(x => {
        const row = LCOLS.map(c => x[c[0]] === undefined ? '' : x[c[0]]);
        const i = lk.indexOf(String(x.key));
        if (i > 0) l.getRange(i + 1, 1, 1, LCOLS.length).setValues([row]); else { l.appendRow(row); lk.push(String(x.key)); }
      });
    }
    // المحاولات: تُضاف دفعةً واحدة، وتُحذف المكرّرة عند التحليل
    if (b.attempts && b.attempts.length) {
      const t = sh_('المحاولات');
      const rows = b.attempts.map(x => TCOLS.map(c => { const v = x[c[0]] === undefined ? '' : x[c[0]]; return c[0] === 'sus' && /^[01]{2,}$/.test(String(v)) ? "'" + v : v; }));
      t.getRange(t.getLastRow() + 1, 1, rows.length, TCOLS.length).setValues(rows);
    }
    // قلم القارئ: الجمل التي ظلّلها الطلاب ولماذا
    const pq = sh_('قلم القارئ');
    if (pq && b.pens) {
      const pk = pq.getRange(1, 1, Math.max(pq.getLastRow(), 1), 1).getValues().map(r => String(r[0]));
      const seen = new Set(b.pens.map(x => x.key));
      b.pens.forEach(x => { const row = [x.key, x.name, x.school, x.text, x.sentence, x.why, x.note, x.date]; const i = pk.indexOf(x.key);
        if (i > 0) pq.getRange(i + 1, 1, 1, 8).setValues([row]); else { pq.appendRow(row); pk.push(x.key); } });
      // ما أزاله الطالب من قلمه يُحذف من الورقة
      const mine = String(b.row.id) + '|';
      for (let i = pk.length - 1; i > 0; i--) if (pk[i].indexOf(mine) === 0 && !seen.has(pk[i])) pq.deleteRow(i + 1);
    }
    // الحساب: تُحفظ حالة الطالب كاملةً ليدخل من أيّ جهاز
    if (b.state && b.row.user) {
      const ac = sh_('الحسابات'); const v = ac.getDataRange().getValues();
      const i = v.findIndex(r => String(r[0]) === String(b.row.user));
      const row = [b.row.user, b.row.pass, b.row.id, b.row.name, b.row.school, JSON.stringify(b.state), new Date()];
      if (i > 0) ac.getRange(i + 1, 1, 1, 7).setValues([row]); else ac.appendRow(row);
    }
    return out_({ ok: true, fb, name: rename || null, reset: resetOut || null });
  } catch (err) {
    return out_({ error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/* ---------------- التسجيل ---------------- */
const nrm_ = s => String(s || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/^\s*مدرسه\s*/, '').replace(/[()\-–]/g, ' ').replace(/\s+/g, ' ').trim();
function register_(b) {
  const c = cls_(b.cls); if (!c) return { ok: false, badcls: true };
  b.school = c.school; b.gov = c.gov; b.grade = c.grade;
  if (!b.name) return { ok: false };
  const ac = sh_('الحسابات'); const used = new Set(ac.getDataRange().getValues().slice(1).map(r => String(r[0])));
  let user; do { user = String(100000 + Math.floor(Math.random() * 900000)); } while (used.has(user));
  const pass = String(1000 + Math.floor(Math.random() * 9000));
  const id = Utilities.getUuid();
  // المدرسة: إن لم تكن في القائمة تُضاف ليراجعها المعلّم
  const sc = sh_('المدارس'); const list = sc.getDataRange().getValues();
  const hit = list.slice(1).find(r => nrm_(r[0]) === nrm_(b.school));
  if (!hit) sc.appendRow([b.school, b.gov, 'تجريبية', 'أضافها طالب']);
  const group = c.grp === 'بلا سُهيل' ? 'بلا سُهيل' : 'سُهيل';
  ac.appendRow([user, pass, id, b.name, b.school, '', new Date()]);
  return { ok: true, user, pass, id, group };
}

/* ---------------- المعلّمات والصفوف ---------------- */
function allCls_() {
  return sh_('الصفوف').getDataRange().getValues().slice(1).filter(r => r[0]).map(r => ({ code: String(r[0]), grade: Number(r[1]), sec: String(r[2] || ''), tid: String(r[3]), teacher: String(r[4]), school: String(r[5]), gov: String(r[6]), grp: String(r[7] || 'سُهيل') }));
}
function cls_(code) { code = String(code || '').toUpperCase().trim(); return code ? allCls_().find(c => c.code === code) || null : null; }

function tstu_(b) {
  const t = teacher_(b.user, b.pass); if (!t) return { ok: false };
  const codes = new Set(allCls_().filter(c => c.tid === t.tid).map(c => c.code));
  const s = sh_('الطلاب'); const v = s.getDataRange().getValues(); const head = v[0].map(String);
  const ci = k => head.indexOf(COLS.find(c => c[0] === k)[1]);
  const iid = ci('id'), icls = ci('cls'), iname = ci('name');
  const r = v.findIndex((row, i) => i > 0 && String(row[iid]) === String(b.id));
  if (r < 1 || !codes.has(String(v[r][icls]))) return { ok: false };
  const ac = sh_('الحسابات'); const av = ac.getDataRange().getValues();
  const ar = av.findIndex((row, i) => i > 0 && String(row[2]) === String(b.id));
  if (b.op === 'rename') {
    const name = String(b.name || '').trim().slice(0, 40); if (name.length < 2) return { ok: false };
    s.getRange(r + 1, iname + 1).setValue(name);
    if (ar > 0) { ac.getRange(ar + 1, 4).setValue(name); try { const st = JSON.parse(av[ar][5]); st.name = name; ac.getRange(ar + 1, 6).setValue(JSON.stringify(st)); } catch (e) {} }
    const R = propJ_('RENAMES', {}); R[String(b.id)] = name; propSet_('RENAMES', R);
    return { ok: true };
  }
  if (b.op === 'delete') {
    const D = propJ_('DELETED', []); if (D.indexOf(String(b.id)) < 0) D.push(String(b.id)); propSet_('DELETED', D);
    s.getRange(r + 1, icls + 1).setValue(String(v[r][icls]) + ' (محذوف)');
    return { ok: true };
  }
  return { ok: false };
}

function teacher_(user, pass) {
  const r = sh_('المعلّمات').getDataRange().getValues().slice(1).find(x => String(x[4]) === String(user || '').trim() && String(x[5]) === String(pass || '').trim());
  return r ? { tid: String(r[0]), name: String(r[1]), school: String(r[2]), gov: String(r[3]), user: String(r[4]), pass: String(r[5]) } : null;
}
function treg_(b) {
  if (!b.name || !b.school || !b.gov) return { ok: false };
  const t = sh_('المعلّمات'); const used = new Set(t.getDataRange().getValues().slice(1).map(r => String(r[4])));
  let user; do { user = String(70000 + Math.floor(Math.random() * 29999)); } while (used.has(user));
  const pass = String(1000 + Math.floor(Math.random() * 9000)), tid = Utilities.getUuid();
  t.appendRow([tid, b.name, b.school, b.gov, user, pass, new Date()]);
  const sc = sh_('المدارس'); if (!sc.getDataRange().getValues().slice(1).some(r => nrm_(r[0]) === nrm_(b.school))) sc.appendRow([b.school, b.gov, 'تجريبية', 'أضافتها معلّمة']);
  return { ok: true, tid, user, pass };
}
function tcls_(b) {
  const t = teacher_(b.user, b.pass); if (!t || !b.grade) return { ok: false };
  const A = 'ACDEFHJKMNPRTWXY34679', used = new Set(allCls_().map(c => c.code)); let code;
  do { code = ''; for (let i = 0; i < 5; i++) code += A[Math.floor(Math.random() * A.length)]; } while (used.has(code));
  sh_('الصفوف').appendRow([code, Number(b.grade), String(b.sec || ''), t.tid, t.name, t.school, t.gov, 'سُهيل', new Date()]);
  return { ok: true, code };
}

/* ---------------- الإحصاء ---------------- */
const num_ = x => (x === '' || x === null || x === undefined || isNaN(+x)) ? null : +x;
const mean_ = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : null;
const var_ = a => { if (a.length < 2) return null; const m = mean_(a); return a.reduce((s, x) => s + (x - m) * (x - m), 0) / (a.length - 1); };
const sd_ = a => { const v = var_(a); return v === null ? null : Math.sqrt(v); };
function lgamma_(x) { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  let y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); let s = 1.000000000190015; for (let j = 0; j < 6; j++) s += c[j] / ++y; return -t + Math.log(2.5066282746310005 * s / x); }
function betacf_(a, b, x) { let qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; let h = d;
  for (let m = 1; m <= 200; m++) { const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; h *= d * c;
    aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 3e-12) break; } return h; }
function ibeta_(x, a, b) { if (x <= 0) return 0; if (x >= 1) return 1; const bt = Math.exp(lgamma_(a + b) - lgamma_(a) - lgamma_(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? bt * betacf_(a, b, x) / a : 1 - bt * betacf_(b, a, 1 - x) / b; }
const pT_ = (t, df) => ibeta_(df / (df + t * t), df / 2, 0.5);           // احتمال الدلالة ثنائي الطرف
function tCrit_(df) { let lo = 0, hi = 50; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (pT_(m, df) > 0.05) lo = m; else hi = m; } return (lo + hi) / 2; }
function paired_(a, b) { const d = a.map((x, i) => b[i] - x), n = d.length; if (n < 3) return null; const md = mean_(d), s = sd_(d); if (!s) return null;
  const se = s / Math.sqrt(n), t = md / se, tc = tCrit_(n - 1); const dz = md / s;
  return { n, m1: mean_(a), m2: mean_(b), sd1: sd_(a), sd2: sd_(b), md, t, df: n - 1, p: pT_(t, n - 1), dz, ciLo: md - tc * se, ciHi: md + tc * se,
    dLo: dz - tc / Math.sqrt(n), dHi: dz + tc / Math.sqrt(n) }; }
function welch_(a, b) { if (a.length < 3 || b.length < 3) return null; const va = var_(a), vb = var_(b), na = a.length, nb = b.length;
  const se = Math.sqrt(va / na + vb / nb); if (!se) return null; const t = (mean_(a) - mean_(b)) / se;
  const df = Math.pow(va / na + vb / nb, 2) / (Math.pow(va / na, 2) / (na - 1) + Math.pow(vb / nb, 2) / (nb - 1));
  const sp = Math.sqrt(((na - 1) * va + (nb - 1) * vb) / (na + nb - 2)), g = (mean_(a) - mean_(b)) / sp * (1 - 3 / (4 * (na + nb) - 9));
  return { na, nb, ma: mean_(a), mb: mean_(b), t, df, p: pT_(t, df), g }; }
function pearson_(x, y) { const n = x.length; if (n < 5) return null; const mx = mean_(x), my = mean_(y); let a = 0, b = 0, c = 0;
  for (let i = 0; i < n; i++) { a += (x[i] - mx) * (y[i] - my); b += (x[i] - mx) * (x[i] - mx); c += (y[i] - my) * (y[i] - my); }
  if (!b || !c) return null; const r = a / Math.sqrt(b * c), t = r * Math.sqrt((n - 2) / Math.max(1e-12, 1 - r * r)); return { n, r, p: pT_(t, n - 2) }; }
function kr20_(mat) { const k = mat[0].length, n = mat.length; if (n < 5 || k < 2) return null; const tot = mat.map(r => r.reduce((s, x) => s + x, 0)); const vt = var_(tot); if (!vt) return null;
  let pq = 0; for (let j = 0; j < k; j++) { const p = mean_(mat.map(r => r[j])); pq += p * (1 - p); } return k / (k - 1) * (1 - pq / vt); }
const f2_ = x => x === null || x === undefined || isNaN(x) ? '—' : Math.round(x * 100) / 100;
const fp_ = p => p === null || p === undefined ? '—' : p < 0.001 ? '< ٠٫٠٠١' : Math.round(p * 1000) / 1000;
const sig_ = p => p === null || p === undefined ? '' : p < 0.05 ? 'دالّ إحصائيًّا (د < ٠٫٠٥)' : 'غير دالّ إحصائيًّا';
const dWord_ = d => d === null ? '' : Math.abs(d) >= 0.8 ? 'أثر كبير' : Math.abs(d) >= 0.5 ? 'أثر متوسّط' : Math.abs(d) >= 0.2 ? 'أثر صغير' : 'أثر ضئيل';

/* ---------------- التحليل ---------------- */
function analyze() {
  const S = rows_(sh_('الطلاب'), COLS).filter(x => x.id && x.consent === 'نعم');
  const isC = x => x.group === 'بلا سُهيل' || x.group === 'ضابطة'; const exp = S.filter(x => !isC(x)), ctl = S.filter(isC);
  const out = []; const H = t => out.push(['§' + t]); const R = (...a) => out.push(a); const gap = () => out.push(['']);

  H('١. وصف العيّنة (من وافق أولياء أمورهم فقط)');
  R('البند', 'العدد'); R('كلّ الطلاب', S.length); R('صفوف سُهيل (التجريبية)', exp.length); R('صفوف بلا سُهيل (الضابطة)', ctl.length);
  R('أكملوا البداية والنهاية', S.filter(x => num_(x.pre) !== null && num_(x.post) !== null).length);
  R('طالبات', S.filter(x => x.gender === 'طالبة').length); R('طلاب', S.filter(x => x.gender === 'طالب').length);
  R('عدد المدارس', new Set(S.map(x => x.school).filter(String)).size); R('عدد المحافظات', new Set(S.map(x => x.gov).filter(String)).size); gap();

  const pp = (list, a, b) => { const v = list.filter(x => num_(x[a]) !== null && num_(x[b]) !== null); return paired_(v.map(x => +x[a]), v.map(x => +x[b])); };
  const pairRow = (lab, r) => r ? R(lab, r.n, f2_(r.m1), f2_(r.m2), f2_(r.md), `${f2_(r.ciLo)} إلى ${f2_(r.ciHi)}`, f2_(r.t), r.df, fp_(r.p), f2_(r.dz), `${f2_(r.dLo)} إلى ${f2_(r.dHi)}`, dWord_(r.dz) + '، ' + sig_(r.p)) : R(lab, 'بيانات غير كافية');
  const pairHead = () => R('', 'ن', 'المتوسّط قبل', 'المتوسّط بعد', 'الفرق', 'فترة الثقة ٩٥٪ للفرق', 'ت', 'د.ح', 'الدلالة', 'حجم الأثر dz', 'فترة الثقة لحجم الأثر', 'التفسير');

  H('٢. أثر المنصّة: البداية والنهاية للمجموعة التجريبية (اختبار «ت» للعيّنات المرتبطة)');
  pairHead(); pairRow('الدرجة الكلّية', pp(exp, 'pre', 'post'));
  [1, 2, 3, 4].forEach(k => pairRow(P[k], pp(exp, 'pre' + k, 'post' + k)));
  const hk = exp.filter(x => num_(x.pre) !== null && num_(x.post) !== null && +x.pre < 100).map(x => (x.post - x.pre) / (100 - x.pre));
  R('الكسب المعدّل لهيك (متوسّط)', f2_(mean_(hk)), '', '', '', '', '', '', '', '', '', 'أقلّ من ٠٫٣ منخفض، ٠٫٣–٠٫٧ متوسّط، فوق ٠٫٧ مرتفع'); gap();

  H('٣. مقارنة المجموعتين: هل التحسّن من المنصّة؟ (اختبار «ت» لويلش على الكسب)');
  const gainOf = l => l.filter(x => num_(x.pre) !== null && num_(x.post) !== null).map(x => x.post - x.pre);
  const w = welch_(gainOf(exp), gainOf(ctl));
  R('', 'ن تجريبية', 'ن ضابطة', 'كسب التجريبية', 'كسب الضابطة', 'ت', 'د.ح', 'الدلالة', 'حجم الأثر g لهيدجز', 'التفسير');
  if (w) R('الكسب (النهاية − البداية)', w.na, w.nb, f2_(w.ma), f2_(w.mb), f2_(w.t), f2_(w.df), fp_(w.p), f2_(w.g), dWord_(w.g) + '، ' + sig_(w.p));
  else R('يظهر بعد أن يُكمل ثلاثة طلاب على الأقلّ من كلّ مجموعة الاختبارين.');
  const wb = welch_(exp.map(x => num_(x.pre)).filter(v => v !== null), ctl.map(x => num_(x.pre)).filter(v => v !== null));
  if (wb) R('تكافؤ المجموعتين في البداية', wb.na, wb.nb, f2_(wb.ma), f2_(wb.mb), f2_(wb.t), f2_(wb.df), fp_(wb.p), f2_(wb.g), wb.p >= 0.05 ? 'متكافئتان قبل التطبيق' : 'غير متكافئتين: يُنصح بتحليل التغاير');
  gap();

  H('٤. بقاء الأثر: النهاية والمتابعة');
  pairHead(); pairRow('النهاية ← المتابعة', pp(exp, 'post', 'delayed')); pairRow('البداية ← المتابعة', pp(exp, 'pre', 'delayed')); gap();

  H('٥. أداة القياس: ثبات الاختبار وتحليل بنوده');
  // يُحلَّل الاختبار الحاليّ (١٦ بندًا) فقط؛ نتائج الاختبار القديم لا تُخلط به
  const V2 = 'الإصدار ٢ (١٦ بندًا)', items = { [V2]: [] };
  S.forEach(x => ['preItems', 'postItems', 'delItems'].forEach(it => {
    const s = String(x[it] || '').replace(/[^01]/g, ''); if (s.length === 16) items[V2].push(s.split('').map(Number)); }));
  R('النموذج', 'عدد التطبيقات', 'عدد البنود', 'معامل الثبات KR-20', 'التفسير');
  [V2].forEach(f => { const m = items[f]; const k = kr20_(m);
    R(f, m.length, m[0] ? m[0].length : '', f2_(k), k === null ? '' : k >= 0.7 ? 'ثبات مقبول' : 'ثبات منخفض: راجعي البنود الضعيفة أدناه'); });
  gap();
  H('تحليل البنود: الصعوبة والتمييز');
  R('النموذج', 'البند', 'المهارة', 'معامل الصعوبة (نسبة الإجابة الصحيحة)', 'معامل التمييز', 'الحكم');
  [V2].forEach(f => { const m = items[f]; if (m.length < 5) return;
    const procs = [1, 1, 3, 2, 2, 3, 4, 1, 2, 2, 2, 3, 3, 3, 4, 4];
    for (let j = 0; j < m[0].length; j++) { const it = m.map(r => r[j]), rest = m.map(r => r.reduce((s, x) => s + x, 0) - r[j]); const p = mean_(it), d = pearson_(it, rest);
      const flag = p > 0.9 ? 'سهل جدًّا' : p < 0.2 ? 'صعب جدًّا' : d && d.r < 0.2 ? 'تمييز ضعيف: يُراجَع' : 'جيّد';
      R(f, j + 1, P[procs[j]] || '', f2_(p), d ? f2_(d.r) : '—', flag); } });
  gap();

  H('٦. الجرعة: هل يتحسّن من يقرأ أكثر؟');
  const de = exp.filter(x => num_(x.pre) !== null && num_(x.post) !== null);
  const pr = pearson_(de.map(x => +x.texts || 0), de.map(x => x.post - x.pre));
  R('', 'ن', 'معامل الارتباط ر', 'الدلالة', 'التفسير');
  R('عدد النصوص المقروءة × مقدار التحسّن', pr ? pr.n : '', pr ? f2_(pr.r) : '—', pr ? fp_(pr.p) : '—', pr && pr.r > 0 && pr.p < 0.05 ? 'كلّما زادت القراءة زاد التحسّن: يقوّي نسبة الأثر إلى المنصّة' : '');
  R('', 'ن', 'متوسّط الكسب');
  [[0, 5, '٥ نصوص فأقلّ'], [6, 10, '٦ إلى ١٠'], [11, 20, '١١ إلى ٢٠'], [21, 1e9, '٢١ فأكثر']].forEach(([a, b, l]) => { const g = de.filter(x => (+x.texts || 0) >= a && (+x.texts || 0) <= b); if (g.length) R(l, g.length, f2_(mean_(g.map(x => x.post - x.pre)))); });
  gap();

  H('٧. منحنى التعلّم أثناء القراءة (من قراءة الطلاب نفسها)');
  const L = rows_(sh_('سجلّ القراءة'), LCOLS).filter(x => num_(x.n) !== null);
  R('ترتيب النص', 'عدد القراءات', 'متوسّط درجة النص', 'الدقّة من المحاولة الأولى٪', 'أسئلة احتاجت تلميحًا٪', 'إصابة الدليل٪', 'وجدوه ممتعًا٪', 'قراءة زائدة على الخطّة٪');
  [[1, 3], [4, 6], [7, 9], [10, 12], [13, 15], [16, 1e9]].forEach(([a, b]) => { const g = L.filter(x => +x.n >= a && +x.n <= b); if (!g.length) return;
    const qn = g.reduce((s, x) => s + (+x.qn || 0), 0), hq = g.reduce((s, x) => s + (+x.hq || 0), 0), joy = g.filter(x => num_(x.joy) !== null);
    R(b > 1e8 ? `${a} فأكثر` : `${a} إلى ${b}`, g.length, f2_(mean_(g.map(x => +x.tl).filter(v => !isNaN(v)))), f2_(mean_(g.map(x => num_(x.acc)).filter(v => v !== null))),
      qn ? f2_(hq / qn * 100) : '—', f2_(mean_(g.map(x => num_(x.ev)).filter(v => v !== null))), joy.length ? f2_(joy.filter(x => +x.joy === 3).length / joy.length * 100) : '—',
      f2_(g.filter(x => +x.extra === 1).length / g.length * 100)); });
  const lv = exp.filter(x => num_(x.lvl0) !== null && num_(x.level) !== null);
  pairHead(); pairRow('الدرجة التكيّفية: البداية ← الآن', paired_(lv.map(x => +x.lvl0), lv.map(x => +x.level))); gap();

  H('٨. حسب المحافظة والمدرسة (المجموعة التجريبية)');
  R('المحافظة', 'المدرسة', 'ن', 'البداية', 'النهاية', 'حجم الأثر dz', 'الدلالة');
  const grp = {}; exp.forEach(x => { const k = (x.gov || '—') + '|' + (x.school || '—'); (grp[k] = grp[k] || []).push(x); });
  Object.keys(grp).sort().forEach(k => { const r = pp(grp[k], 'pre', 'post'); const [g, s] = k.split('|'); R(g, s, grp[k].length, r ? f2_(r.m1) : '—', r ? f2_(r.m2) : '—', r ? f2_(r.dz) : '—', r ? fp_(r.p) : '—'); });
  gap();

  H('٩. أسئلة المنصّة: صعوبة كلّ سؤال من المحاولة الأولى');
  const T = rows_(sh_('المحاولات'), TCOLS); const seen = {}; T.forEach(x => { seen[x.key] = x; });
  const q = {}; Object.keys(seen).map(k => seen[k]).filter(x => +x['try'] === 1 && x.t !== 'دليل').forEach(x => { const k = x.text + '|' + x.qi; (q[k] = q[k] || { text: x.text, qi: +x.qi + 1, p: x.p, t: x.t, v: [], s: [] }); q[k].v.push(+x.ok); q[k].s.push(+x.sec || 0); });
  R('النص', 'السؤال', 'المهارة', 'النوع', 'عدد المحاولات الأولى', 'نسبة الصواب', 'متوسّط الثواني', 'الحكم');
  Object.keys(q).map(k => q[k]).filter(x => x.v.length >= 5).sort((a, b) => mean_(a.v) - mean_(b.v)).forEach(x => { const p = mean_(x.v);
    R(x.text, x.qi, P[x.p] || x.p, x.t, x.v.length, f2_(p), f2_(mean_(x.s)), p > 0.9 ? 'سهل جدًّا' : p < 0.2 ? 'صعب جدًّا: يُراجَع' : 'مناسب'); });

  const a = sh_('التحليل') || ss_().insertSheet('التحليل'); a.clear(); a.setRightToLeft(true);
  const width = Math.max.apply(null, out.map(r => r.length));
  a.getRange(1, 1, 1, 1).setValue('تحليل أثر سُهَيل — آخر تحديث: ' + Utilities.formatDate(new Date(), 'Asia/Muscat', 'yyyy-MM-dd HH:mm')).setFontWeight('bold').setFontSize(14);
  const data = out.map(r => { const x = r.slice(); while (x.length < width) x.push(''); return x.map(v => typeof v === 'string' && v.charAt(0) === '§' ? v.slice(1) : v); });
  a.getRange(3, 1, data.length, width).setValues(data);
  out.forEach((r, i) => { if (typeof r[0] === 'string' && r[0].charAt(0) === '§') a.getRange(i + 3, 1, 1, width).setFontWeight('bold').setBackground('#26384a').setFontColor('#ffffff');
    else if (out[i - 1] && typeof out[i - 1][0] === 'string' && out[i - 1][0].charAt(0) === '§') a.getRange(i + 3, 1, 1, width).setFontWeight('bold').setBackground('#f3ead9'); });
  a.setColumnWidth(1, 230);
  exportResearch();
}

/* ---------------- ملفّ البحث دون أسماء ---------------- */
function exportResearch() {
  const keep = ['grade', 'gender', 'group', 'gov', 'country', 'lvl0', 'level', 'pre', 'post', 'delayed', 'preForm', 'postForm', 'delForm', 'preDate', 'postDate', 'delDate',
    'pre1', 'pre2', 'pre3', 'pre4', 'post1', 'post2', 'post3', 'post4', 'preItems', 'postItems', 'delItems', 'texts', 'days', 'p1', 'p2', 'p3', 'p4'];
  // تُستبعد الحسابات المحذوفة وحسابات التجربة
  const S = rows_(sh_('الطلاب'), COLS).filter(x => x.id && x.consent === 'نعم' && !/محذوف/.test(String(x.cls)) && !/تجربة/.test(String(x.name)));
  const sch = {}; let si = 0; const LOG = {};
  rows_(sh_('سجلّ القراءة'), LCOLS).forEach(r => { (LOG[r.id] = LOG[r.id] || []).push(r); });
  const rows = S.map((x, i) => { if (x.school && !sch[x.school]) sch[x.school] = 'M' + String(++si).padStart(3, '0');
    const L = LOG[x.id] || [];
    return ['R' + String(i + 1).padStart(4, '0'), sch[x.school] || ''].concat(keep.map(k => x[k] === undefined ? '' : x[k]))
      .concat([f2_(mean_(L.map(r => num_(r.acc)).filter(v => v !== null))), L.reduce((s, r) => s + (+r.hq || 0), 0), f2_(mean_(L.map(r => num_(r.joy)).filter(v => v !== null)))]); });
  const head = ['رمز الطالب', 'رمز المدرسة'].concat(keep.map(k => COLS.find(c => c[0] === k)[1])).concat(['متوسّط الدقّة في القراءة٪', 'مجموع التلميحات', 'متوسّط المتعة']);
  const s = make_('للبحث', head);
  if (rows.length) s.getRange(2, 1, rows.length, head.length).setValues(rows);
}

function codebook_() {
  const c = make_('دليل الأعمدة', ['العمود', 'المعنى', 'القيم']);
  [['رمز الطالب', 'رمز لا يدلّ على الاسم (في ورقة «للبحث»)', 'R0001…'], ['رمز المدرسة', 'رمز لا يدلّ على اسم المدرسة', 'M001…'],
   ['المجموعة', 'مجموعة البحث من ورقة «الصفوف»: سُهيل يحاور الطالب عند الخطأ، وبلا سُهيل لا مساعدة', 'سُهيل / بلا سُهيل'],
   ['اختبار البداية/النهاية/المتابعة٪', 'نسبة الإجابات الصحيحة في الاختبار: نصّان (السلحفاة والبطّتان، والتاجر والحديد) و١٦ بندًا اختياريًّا', '٠–١٠٠'],
   ['نموذج البداية/النهاية/المتابعة', 'رقم الاختبار، ويُعرف من عدد البنود. «القديم (١٢ بندًا)» نتيجة قبل تغيير الاختبار، ولا تُخلط بالإصدار الثاني', 'الإصدار ٢ (١٦ بندًا) / القديم (١٢ بندًا)'],
   ['إجابات … بندًا بندًا', 'سلسلة من ١٦ رقمًا، ١ صحيحة و٠ خاطئة، بترتيب البنود. وكلّ بند له عمود مستقلّ (بداية س١ … س١٦) فيه عمليته ومهارته', '١١٠١…'],
   ['بداية/نهاية: أجد، أستنتج، أحلّل، أقيّم٪', 'الدرجة في كلّ عملية من عمليات الفهم الأربع في الاختبار', '٠–١٠٠'],
   ['أجد المعلومة٪ / أستنتج٪ / أحلّل٪', 'دقّة الطالب من المحاولة الأولى في أسئلة النصوص التي قرأها، لكلّ عملية', '٠–١٠٠'],
   ['أقيّم٪ (من تقييم المعلّمة ونصوص الاختيار)', 'الإجابة المكتوبة صحيحة إذا قيّمتها المعلّمة ٢ (بدليل من النص) أو ٣ (بدليل ويعلّل)، وتُضمّ إليها أسئلة «أقيّم» ذات الاختيار. لا تُحسب الإجابة قبل تقييمها', '٠–١٠٠'],
   ['الدرجة عند البداية / الآن', 'مستوى النصوص (١–٦) يحدّده اختبار البداية، ثمّ يتحرّك وحده بحسب دقّة الطالب', '١–٦'],
   ['عدد النصوص / أيّام القراءة', 'جرعة الاستخدام', 'عدد'],
   ['سجلّ القراءة', 'سطر لكلّ نصّ قرأه الطالب: الدقّة، وأجد وأستنتج وأحلّل وأقيّم، وإصابة الدليل، والتلميحات، والدقائق، والكلمات التي فتح معناها، والمتعة', ''],
   ['المحاولات', 'سطر لكلّ محاولة إجابة: رقمها، وصحّتها، وهل جاءت بعد تلميح أو حوار سُهيل، وثوانيها، والمهارة الدقيقة. أسطر «دليل» لإصابة الدليل ولا مهارة لها', ''],
   ['متوسّط المتعة', 'تقدير الطالب للنصّ بعد قراءته', '١ صعب، ٢ عاديّ، ٣ ممتع']].forEach(r => c.appendRow(r));
}

// القائمة الأولى للمدارس (جُمعت من دليل omanschoolfinder.com)، وتُكمَّل في ورقة «المدارس»
const SCHOOLS_SEED = [{"n":"مدرسة الصلاح للصفوف (١-٤)","g":""},{"n":"مدرسة الشيخ ابوقحطان الهجارى للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الشيخ خلف بن سنان الغافري للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة الشيخ سعيد بن محرز النزوى للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الشرس للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة الشعيبه للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الشعاع للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة السعد العالمية صلالة","g":"ظفار"},{"n":"مدرسة الصفوة الخاصة","g":"مسقط"},{"n":"مدرسة الطباقة والخضراء للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة الثناء للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الثقافه للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الطفيل بن عمرو للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة عويفيه للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة عهد النهضة للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة أعلام بدية الخاصة","g":"شمال الشرقية"},{"n":"مدرسة أبا عمان الدولية","g":"مسقط"},{"n":"مدرسة عباد بن بشر للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة عباقرة العلم الخاصة","g":"جنوب الباطنة"},{"n":"مدرسة عباقرة المستقبل الخاصة","g":"مسقط"},{"n":"مدرسة عباقرة التعليم الخاصة (مركز الرواد للتعليم)","g":"مسقط"},{"n":"مدرسة عباقرة فجر المستقبل الخاصة","g":"شمال الباطنة"},{"n":"مدرسة عبدالله بن وهب للبنين","g":"جنوب الباطنة"},{"n":"مدرسة عبد بن الجلندى للتعليم الاساسي","g":"جنوب الباطنة"},{"n":"مدرسة عبدالرحمن بن عوف للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة عبدالله بن اباض التميمى للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة عبدالله بن ابى بكر للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة عبدالله بن العباس الخاصة","g":"جنوب الشرقية"},{"n":"مدرسة عبدالله بن الحارث للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة عبدالله بن الزبير للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة عبدالله بن الارقم للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة عبدالله بن العباس للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة عبدالله بن عمرو بن العاص للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة عبدالله بن انيس للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة عبدالله بن بشير الحضرمى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة عبدالله بن جعفر للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة عبدالله بن جبير للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة عبدالله بن مسعود للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة عبدالله بن عمر للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة عبدالله بن رواحه للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة عبدالله بن سلام","g":"مسقط"},{"n":"مدرسة عبدالله بن وهب للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة عبدالله بن زيد للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة عبدالرحمن بن عوف الخاصة","g":"جنوب الشرقية"},{"n":"مدرسة عبدالرحمن بن أبي بكر للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة ابى سعيد الكدمى","g":"الداخلية"},{"n":"مدرسة أبجد الخاصة","g":"مسقط"},{"n":"مدرسة أبناء عمان الخاصة","g":""},{"n":"مدرسة ابو عبالى الساحل للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة ابوالحسن البسيوى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة أبو عبيدة","g":""},{"n":"مدرسة ابوفراس الحمداني للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة أبو قتادة الانصاري","g":""},{"n":"مدرسة ابو زيد الريامى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الامتياز الخاصة","g":"مسقط"},{"n":"مدرسة عزان بن قيس العالمية","g":"مسقط"},{"n":"مدرسة السيب العالمية","g":"مسقط"},{"n":"مدرسة صحار العالمية","g":"شمال الباطنة"},{"n":"مدرسة ابو الدرداء للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة ابو المؤثر للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة ابوالعاص بن الربيع للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة ابو المنذر الرحيلى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة ابوعبيده للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة ابو ايوب الحضرمى","g":"مسقط"},{"n":"مدرسة ابوايوب الانصارى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة ابوبكر الصديق","g":"مسندم"},{"n":"مدرسة أبو بكر الرازي للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة ابوبلال التميمي للتعليم الاساسي","g":"شمال الشرقية"},{"n":"مدرسة أبو حمزة الشاري للتعليم العام للبنين","g":"شمال الباطنة"},{"n":"مدرسة أبو مضابي للتعليم الأساسي","g":"الوسطى"},{"n":"مدرسة ابو مالك الصلانى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة ابومالك للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة ابو محمد الأزدي للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة ابو موسى الاشعرى للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة ابو مسلم الرواحي(البهلاني) للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة ابو عبيده بن الجراح","g":"ظفار"},{"n":"مدرسة أبو القاسم الزهراوي للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة ابوقتاده الانصارى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة ابو سعيد الخدرى للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة ابو طلحه الانصارى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة ابو تمام للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة ابو ذر الغفارى للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة ابوامامه الباهلى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة ابو الاسود الدؤلى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة ادم للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة اضبيدوت للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة عدونب للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة آفاق مسقط الخاصة","g":"مسقط"},{"n":"مدرسة آفاق الغد الخاصة","g":""},{"n":"مدرسة عفيفة اليعربية","g":"مسقط"},{"n":"مدرسة أفلاك الخضراء الخاصة","g":"شمال الباطنة"},{"n":"مدرسة عفراء بنت عبيد الانصاريه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة أجيال الهدى الخاصة","g":"مسقط"},{"n":"مدرسة عهد الخير الخاصة","g":"ظفار"},{"n":"مدرسة أحلام الطفولة الخاصة","g":"ظفار"},{"n":"مدرسة أحمد بن ماجد الدولية الخاصة","g":"مسقط"},{"n":"مدرسة الشيخ احمد بن عبدالله الكندى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة احمد بن النظر للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة احمد بن النعمان الكعبى للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة احمد بن ماجد","g":"جنوب الشرقية"},{"n":"مدرسة أحمد بن سعيد بن خلفان الخليلي للتعليم الأساسي للبنبن","g":"مسقط"},{"n":"مدرسة الحسين بن على للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة عيبوت للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة عين جالوت للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة عيون للتعليم الأساسي","g":"ظفار"},{"n":"مدرسة عائشه بنت ابى بكر للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة اجدروت للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة أجياد الخاصة (ثنائية اللغة)","g":"مسقط"},{"n":"مدرسة أجيال الباطنة الخاصة","g":""},{"n":"مدرسة أجيال الظاهرة الخاصة","g":"الظاهرة"},{"n":"مدرسة الفردوس لتحفيظ القرآن الكريم الخاصة","g":"مسقط"},{"n":"مدرسة أجيال الخابورة الخاصة","g":"شمال الباطنة"},{"n":"مدرسة أجيال الإبداع الخاصة","g":"جنوب الشرقية"},{"n":"مدرسة أجيال الحكمة الخاصة","g":"جنوب الباطنة"},{"n":"مدرسة أجيال الثقافة الخاصة","g":""},{"n":"مدرسة أجيال ظفار الخاصة","g":"ظفار"},{"n":"مدرسة أجيال غلا الخاصة","g":"مسقط"},{"n":"مدرسة اجيال مسقط للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة اجيال عمان للتعليم الاساسى","g":"البريمي"},{"n":"مدرسة الأبجدية الخاصة","g":"مسقط"},{"n":"مدرسة الأبرار للتعليم الأساسي","g":"الداخلية"},{"n":"مدرسة الابيض للتعليم الاساسي","g":"جنوب الباطنة"},{"n":"مدرسة العهد السعيد الخاصة","g":"شمال الباطنة"},{"n":"مدرسة العهد للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الأجيال الخاصة","g":"الداخلية"},{"n":"مدرسة الاجيال السعيده للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة العلاء بن الحضرمى للتعليم الأساسي","g":"الظاهرة"},{"n":"مدرسة العلاء بن وهب","g":"جنوب الباطنة"},{"n":"مدرسة الامل للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة العامرات للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الأمجاد للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة الأنوار الحديثة الخاصة","g":"ظفار"},{"n":"مدرسة الأنوار الخاصة","g":"ظفار"},{"n":"مدرسة الانوار للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الأقصى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الأرض الطيبة الخاصة للتعليم المبكر","g":"جنوب الباطنة"},{"n":"مدرسة العارض للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الاريج الخاصة","g":"مسقط"},{"n":"مدرسة الاصاله للتعليم الاساسي","g":"جنوب الشرقية"},{"n":"مدرسة الاشخرة للتعليم الاساسي","g":"جنوب الشرقية"},{"n":"مدرسة العصر الجديد الخاصة","g":"شمال الباطنة"},{"n":"مدرسة العصر الزاهر الخاصة","g":"مسقط"},{"n":"مدرسة العصماء بنت الحارث للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة العوابى للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الأوائل فرع الحيل","g":"مسقط"},{"n":"مدرسة الازهر بن محمد الازكوى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة البليد للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة البراء بن عازب للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة البراعم الخاصة - صور","g":"جنوب الشرقية"},{"n":"مدرسة البشائر للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة البشير بن المنذر للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الباسط للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة الباطنة العالمية","g":""},{"n":"مدرسة البوارق للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة البداية الخاصة","g":""},{"n":"مدرسة البلة للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة البيروني للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة البراعم للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة البريمى للتعليم الاساسى","g":"البريمي"},{"n":"مدرسة البرج الخاصة","g":"مسقط"},{"n":"مدرسة الظاهر للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الظهره للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة ضياء الخاصة","g":"ظفار"},{"n":"مدرسة الضوء المنير الخاصة","g":"مسقط"},{"n":"مدرسة الدوحة الخاصة","g":"جنوب الشرقية"},{"n":"مدرسة الدريز للتعليم الأساسي","g":"الظاهرة"},{"n":"مدرسة الايثار للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الامام الشافعى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الامام محمد بن عبدالله الخليلى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الامام محمد بن اسماعيل الحاضرى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الامام راشد بن سعيد اليحمدى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الانصاف","g":"شمال الباطنة"},{"n":"مدرسة الاثراء للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة العزه للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الفضل بن الحوارى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الفضل بن العباس للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة الفجر الباسم الخاصة","g":"شمال الباطنة"},{"n":"مدرسة الفلاح الخاصة","g":"الظاهرة"},{"n":"مدرسة الفلق الخاصة","g":"جنوب الباطنة"},{"n":"مدرسة الفنار الخاصة","g":"مسقط"},{"n":"مدرسة الفارابي الخاصة","g":"مسقط"},{"n":"مدرسة الفراهيدي الخاصة","g":"جنوب الباطنة"},{"n":"مدرسة الفتح المبين للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الفيحاء للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الفكر المنير الخاصة","g":"مسقط"},{"n":"مدرسة الفردوس الخاصة ثنائية اللغة - فرع الحيل","g":"مسقط"},{"n":"مدرسة الفردوس الخاصة - فرع المعبيلة","g":"مسقط"},{"n":"مدرسة الغيظرانه للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الغليل للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الغد الخاصة","g":"شمال الباطنة"},{"n":"مدرسة الغافات الخاصة","g":"الداخلية"},{"n":"مدرسة الغيث للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الغاليه بنت ناصر للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الغصون الخضراء الخاصة","g":"الداخلية"},{"n":"مدرسة الغبرة الخاصة","g":"مسقط"},{"n":"مدرسة الغبيراء للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الحبى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الهجر للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الحمراء للتعليم الأساسي","g":"الداخلية"},{"n":"مدرسة الحوراء للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الحارث بن مالك للتعليم الأساسي","g":"الداخلية"},{"n":"مدرسة الحصاد الخاصة","g":"مسقط"},{"n":"مدرسة الحسن بن الهيثم للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الهيال للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الحيال للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الحكمة الخاصة","g":"مسقط"},{"n":"مدرسة الحكمه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الحوقين للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة الحومانية الخاصة (أحادية اللغه)","g":"الظاهرة"},{"n":"مدرسة الحويه للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الهدی الخاصة","g":"مسقط"},{"n":"مدرسة الهدى للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الإبداع الطفولي الخاصة","g":"مسقط"},{"n":"مدرسة الإبداع الوطنية الخاصة","g":"شمال الباطنة"},{"n":"مدرسة الإبداع الدولية الخاصة - فرع الغبرة","g":"مسقط"},{"n":"مدرسة الافتخار الخاصة","g":"شمال الباطنة"},{"n":"مدرسة العماد الخاصة","g":"مسقط"},{"n":"مدرسة الامام الحسن بن سعيد السحتنى للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الامام بركات بن محمد للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الامام خنبش بن محمد للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الامام ناصر بن مرشد للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الامام سعيد بن عبدالله للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الإنجاز الدولية الخاصة","g":"مسقط"},{"n":"مدرسة الاستقامة الخاصة","g":"مسقط"},{"n":"مدرسة الاتحاد الخاصة","g":"مسقط"},{"n":"مدرسة الجبل الاخضر للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الجوهرة الخاصة","g":"ظفار"},{"n":"مدرسة الجيل الجديد الخاصة","g":"مسقط"},{"n":"مدرسة الجيل المبدع الخاصة","g":"مسقط"},{"n":"مدرسة الجنينه للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الخليل بن عبدالله للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الخابورة للتعليم الأساسي","g":"شمال الباطنة"},{"n":"مدرسة الخابورة الخاصة","g":"شمال الباطنة"},{"n":"مدرسة الخليل بن احمد الفراهيدي للتعليم الاساسي","g":"جنوب الباطنة"},{"n":"مدرسة الخليل بن شاذان للتعليم الاساسي","g":"جنوب الباطنة"},{"n":"مدرسة الكون الخاصة","g":"جنوب الباطنة"},{"n":"مدرسة اللاجال للتعليم الاساسي","g":"جنوب الباطنة"},{"n":"مدرسة المناره للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة المعالم للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة المعاني الخاصة","g":"مسقط"},{"n":"مدرسة المآثر للتعليم الاساسي","g":"جنوب الباطنة"},{"n":"مدرسة المعمور للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة المعموره للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة المعارف للتعليم الاساسى","g":"الوسطى"},{"n":"مدرسة واحة الابتكار الخاصة","g":"مسقط"},{"n":"مدرسة المعبيلة الجنوبية","g":"مسقط"},{"n":"مدرسة المدارج الخاصة - فرع الخوض","g":"مسقط"},{"n":"مدرسة المورد للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة المها الخاصة","g":"مسقط"},{"n":"مدرسة المحامد للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة المحيول للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة المجد الشامخ الخاصة","g":"مسقط"},{"n":"مدرسة الملده للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة المنارة العالية الخاصة","g":"مسقط"},{"n":"مدرسة امنه بنت الارقم المخزوميه للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة المناهل الخاصة","g":"ظفار"},{"n":"مدرسة المنهل الخاصة","g":"مسقط"},{"n":"مدرسة المسعى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة المسرات للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة المواهب للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة المواهب الخاصة","g":"مسقط"},{"n":"مدرسة المواكب الخاصة","g":"شمال الباطنة"},{"n":"مدرسة الموالح الخاصة","g":"مسقط"},{"n":"مدرسة الموهبة الخاصة","g":"مسقط"},{"n":"مدرسة الموسوعة العلمية الخاصة","g":""},{"n":"مدرسة المياسين الخاصة","g":"جنوب الباطنة"},{"n":"مدرسة المنادر للتعليم الأساسي","g":"ظفار"},{"n":"مدرسة المحمدية للتعليم الأساسي","g":"مسندم"},{"n":"مدرسة المهجة الخاصة","g":"جنوب الشرقية"},{"n":"مدرسة المنجزات للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة المنتدى الخاصة","g":"جنوب الباطنة"},{"n":"مدرسة المرشد الخاصة","g":"شمال الباطنة"},{"n":"مدرسة المزن للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة النفائس الخاصة","g":"مسقط"},{"n":"مدرسة النجباء للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة النهضة الحديثة الخاصة","g":"مسقط"},{"n":"مدرسة النهروان الخاصة","g":"مسقط"},{"n":"مدرسة النماء الخاصة","g":"شمال الباطنة"},{"n":"مدرسة النعمان للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة النقاء","g":"شمال الباطنة"},{"n":"مدرسة النصر للتعليم الاساسى","g":"مسندم"},{"n":"مدرسة النجوم المشرقة","g":"شمال الباطنة"},{"n":"مدرسة العلوم الخاصة للتعليم المبكر","g":"جنوب الباطنة"},{"n":"مدرسة العقده للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة القلعه للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة القلم الحديثة الخاصة","g":"ظفار"},{"n":"مدرسة القريتين للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الربيع النجارية","g":"جنوب الباطنة"},{"n":"مدرسة الرائد الخاصة","g":"ظفار"},{"n":"مدرسة الرفد الخاصة","g":"شمال الباطنة"},{"n":"مدرسة الرجاء الخاصة","g":"مسقط"},{"n":"مدرسة مدارس الرجاء الخاصة","g":"جنوب الباطنة"},{"n":"مدرسة الرجاء للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الرنيم الدولية الخاصة","g":"مسقط"},{"n":"مدرسة الرشاد للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الرحاب للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الرميله للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الرحبه للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الرستاق الثانوية","g":"جنوب الباطنة"},{"n":"مدرسة الرؤية الحديثة الخاصة","g":"شمال الباطنة"},{"n":"مدرسة الصفاء للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الصحوة","g":""},{"n":"أكاديمية السجى الدولية","g":"جنوب الشرقية"},{"n":"مدرسة الصوادر للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة السليف للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الشهامه للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الشهباء الخاصة","g":"الداخلية"},{"n":"مدرسة الشيخ ابن بركه السليمى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الشيخه نضيره الرياميه للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الشيماء للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الشمائل للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الشموس بنت النعمان الانصاريه للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الشيخ ابراهيم بن سعيد العبرى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الشيخ ناصر بن راشد الخروصى للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الشيخ محمد بن عمر المدادى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الشيخ ماجد بن خميس للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الشيخ محمدبن مسعودالبوسعيدى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الشموع الخاصة","g":"البريمي"},{"n":"مدرسة الشموخ الدولية الخاصة","g":"مسقط"},{"n":"مدرسة الصلت بن مالك الخاصة","g":"مسقط"},{"n":"مدرسة السمو الخاصة","g":"الظاهرة"},{"n":"مدرسة الصروح الخاصة","g":"الداخلية"},{"n":"مدرسة السوادي للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة التالف للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة التألق الخاصة","g":"مسقط"},{"n":"مدرسة التهاني الحديثة الخاصة","g":"مسقط"},{"n":"مدرسة الطلائع الواعدة الخاصة","g":"مسقط"},{"n":"مدرسة الطالب الذكي الخاصة - المعبيلة الجنوبية، الفرع الأول","g":"مسقط"},{"n":"مدرسة الطالب الذكي الخاصة - المعبيلة الجنوبية، الفرع الثاني","g":"مسقط"},{"n":"مدرسة التنوير الخاصة","g":"ظفار"},{"n":"مدرسة الطفل الخاصة","g":"شمال الباطنة"},{"n":"مدرسة الطموح للتعليم الأساسي","g":"الداخلية"},{"n":"مدرسة العقول المبتكرة الخاصة","g":"مسقط"},{"n":"مدرسة الوعد الخاصة","g":"الظاهرة"},{"n":"مدرسة الوضاح بن عقبة للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة الوادى الاعلى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الوادى الابيض للتعليم الأساسى","g":"الداخلية"},{"n":"مدرسة الوهج الخاصة","g":"مسقط"},{"n":"مدرسة الولاء الخاصة","g":"مسقط"},{"n":"مدرسة الوصل الخاصة","g":"مسقط"},{"n":"مدرسة الوقبه للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة الوشيل للتعليم الاساسى للصفوف1-4","g":"جنوب الباطنة"},{"n":"مدرسة اليقظة الخاصة","g":"مسقط"},{"n":"مدرسة اليقين للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة اليسر العالمية","g":""},{"n":"مدرسة الزاهيه للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة زوايا المعرفة الخاصة","g":"الداخلية"},{"n":"مدرسة الزاوية الخاصة","g":"ظفار"},{"n":"مدرسة الزهور الحمراء الخاصة","g":"شمال الباطنة"},{"n":"مدرسة الزهور الندية الخاصة","g":"شمال الشرقية"},{"n":"مدرسة المزيونه للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة التبيان للتعليم الاساسى صباحى","g":"مسقط"},{"n":"مدرسة الافلاج للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الأهلية الخاصة","g":"شمال الباطنة"},{"n":"مدرسة الاحقاف للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الاجيال للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة العلا للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الألباب للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة الامانه للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الامال للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الأشبال الخاصة","g":"شمال الباطنة"},{"n":"مدرسة العوقدين للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الازهر بن علي للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة البدائع للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة البلد الأمين للتعليم الأساسي","g":"شمال الباطنة"},{"n":"مدرسة البلجاء الخزامية للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة البراء بن مالك للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة البراعه للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة البصائر للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الباطنة للتعليم الأساسي","g":"شمال الباطنة"},{"n":"مدرسة البوادر الخاصة","g":"مسقط"},{"n":"مدرسة البيان للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة البستان للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الظفرات للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الدهاريز للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الإدراك للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة العلياء للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة الامام المهنا بن سلطان للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الاراده للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الإرشاد للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة الفضائل للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الفضيله للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الفتح للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الفكر السامى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الفكر للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة بوابه الفكر للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الفراسة للتعليم الاساسى مسائى","g":"مسقط"},{"n":"مدرسة الفلك للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الجفنين للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الغدير للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الغبره للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الجزع للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الغفران للتعليم الأساسي","g":"شمال الباطنة"},{"n":"مدرسة الحضارة المشرقة للتعليم الأساسي","g":"شمال الباطنة"},{"n":"مدرسة الحضاره للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الحاجر للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الحلانيات للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الحارث بن خالد للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة الحشمان للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الحسن بن هاشم للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الحواري بن محمد الأزدي للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة الحزم للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة الحباب بن المنذر للتعليم الأساسي للبنين مسائي","g":"مسقط"},{"n":"مدرسة الحديبية للتعليم الأساسي","g":"شمال الباطنة"},{"n":"مدرسة الابهار الخاصة بالموالح الجنوبية","g":"مسقط"},{"n":"مدرسة الامام سالم بن راشد للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الانشراح للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة العرفان الخاصة","g":"مسقط"},{"n":"مدرسة الازدهار للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الجرداء للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الجلندى للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الكنوز للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الخريف للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الكوثر للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الكواكب للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الخضراء للتعليم الاساسى","g":"الوسطى"},{"n":"مدرسة الخضراء للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة الخيران للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الخيرات للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الخشبه للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الخوض للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة الخوير للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الخوارزمى للتعليم الاساسى","g":"البريمي"},{"n":"مدرسة المعبيلة الشمالية للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة المنهل للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة المعراج الخاصة","g":"شمال الباطنة"},{"n":"مدرسة المرامي الخاصة","g":"مسقط"},{"n":"مدرسة المعرفه للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة المروج للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة المسرات الخاصة","g":"مسقط"},{"n":"مدرسة المشاش للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة المشارق للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة المعتزه للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة المطهفه للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة المضيبى للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة المهنا بن جيفر للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة المخترع للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة المثنى بن حارثه للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة النبا للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة النبع للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة النعيم للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة النهضه للتعليم الاساسى للبنين مسائى","g":"مسقط"},{"n":"مدرسة النهضه للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة النهضه","g":"ظفار"},{"n":"مدرسة النجد للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة النمارق للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة النسائم للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة النبراس للتعليم الاساسى مسائى","g":"مسقط"},{"n":"مدرسة النبراس للتعليم الاساسى صباحي","g":"مسقط"},{"n":"مدرسة النعمان بن عدى للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة النور المبين للتعليم الأساسي","g":"شمال الباطنة"},{"n":"مدرسة النور للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة النور للتعليم الاساسى","g":"الوسطى"},{"n":"مدرسة النبوغ للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة النبهاء للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة العروة الوثقى للتعليم الأساسي","g":"شمال الباطنة"},{"n":"مدرسة القبس الخاصة","g":"البريمي"},{"n":"مدرسة القبس للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة القابل للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة القادسيه للتعليم الاساسي","g":"ظفار"},{"n":"مدرسة القرض للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة القيم للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة القوف للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة القنطره للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة القرم للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الروائع للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الرايه للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الرضوان للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الروضة للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة الركن اليماني للتعليم الأساسي","g":"شمال الباطنة"},{"n":"مدرسة الرؤيا للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة قطوف العلم","g":"شمال الشرقية"},{"n":"مدرسة السعاده للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة السعيديه للتعليم الاساسى","g":"مسقط"},{"n":"المدرسة السعيدية بمسقط","g":"مسقط"},{"n":"مدرسة الصهباء بنت ربيعة للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة الصلاح للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة السلام للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة السليل للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة السراج للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الصاروج للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة السيده ميزون بنت احمد للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة السيد سلطان بن احمد","g":"مسقط"},{"n":"مدرسة السيفه للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الصراط للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الشعثاء بنت جابر للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الشارق للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الشصر للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الشوامخ للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الشويميه للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الشيخ حمد بن عبدالله السالمى للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الشيخ حمد بن عبيد السليمي للتعليم الاساسي","g":"شمال الشرقية"},{"n":"مدرسة الشيخ هلال بن سعيد بنى عرابه للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة الشيخ محمد بن شامس البطاشى للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الشيخ سعيد بن احمد الكندى للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الشيخ سعيد بن خلفان الخليلى للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الشيخ سيف بن حمد الاغبرى للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الشيخ صالح بن علي الحارثي للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة الشيخ سالم بن سعيد الصائغي للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة الشفاء بنت عوف للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الشيخ بشير بن مسعود الحضرمى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الشعاع الساطع لتحفيظ القرآن الكريم الخاصة","g":"مسقط"},{"n":"مدرسة الشعله للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة السبل للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة السلطان تيمور بن فيصل للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة السلطنه","g":"البريمي"},{"n":"مدرسة السنينه للتعليم الاساسى","g":"البريمي"},{"n":"مدرسة التفانى للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة التوفيق للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة التوحيد للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة التبيان للتعليم الأساسي مسائي","g":"مسقط"},{"n":"مدرسة التفوق للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الثابتي للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة الترمذى للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة العذيبة للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة العروه للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الوادى الكبير للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الوادى للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الواحه للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الوليد بن عبدالملك للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة الولجه للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الواصل للتعليم الاساسي","g":"شمال الشرقية"},{"n":"مدرسة الوطيه للتعليم الاساسي","g":"مسقط"},{"n":"مدرسة الزهراء السقطريه للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الزهراء للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الزاهرة للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة الرويس للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة السلطان سعيد بن تيمور للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة السويح للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة الطحايم للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة العباس بن عبدالمطلب للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة العفيه للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة العهد الزاهر للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الاحنف بن قيس للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة العيجة للتعليم الاساسي","g":"جنوب الشرقية"},{"n":"مدرسة العين للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الأجيال الواعدة","g":"جنوب الشرقية"},{"n":"مدرسة اللكبى للتعليم الاساسى","g":"الوسطى"},{"n":"مدرسة الأندلس الخاصة","g":"مسقط"},{"n":"مدرسة الارقم بن ابى الارقم للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الاستقامه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة العطاء للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة البهجه للتعليم الاساسي","g":"جنوب الشرقية"},{"n":"مدرسة البندر الجديد للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة البر للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة البراءه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة البركة للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة البيادر الخاصة","g":"ظفار"},{"n":"مدرسة البيان الخاصة","g":"مسقط"},{"n":"مدرسة البلاغه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة البريك للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الدعائم للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الدسر للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الدقم للتعليم الاساسى","g":"الوسطى"},{"n":"مدرسة الضياء للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الاعتصام للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الابداع للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الابتكار للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الايضاح للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الإيثار الخاصة","g":"مسقط"},{"n":"مدرسة الاخلاص للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الامام عبدالله بن يحيى الكندى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الامام احمد بن سعيد للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الامام الربيع بن حبيب للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الإمام الصلت بن القاسم الخروصي للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة الإمام جابر بن زيد","g":"مسقط"},{"n":"مدرسة الاشراق للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الاسراء للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة العُلو الخاصة","g":"جنوب الباطنة"},{"n":"مدرسة الفجر الجديد للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الفخر للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة الفاروق للتعليم الاساسى","g":"البريمي"},{"n":"مدرسة الفاروق للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الفتح للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الفتح للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الفردوس للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الفليج للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة الفرقان للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الغيزين للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الغمصه للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الغبره الجنوبيه للتعليم الاساسى","g":"الوسطى"},{"n":"مدرسة الحارث بن عمير الازدى للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الحسن البصري","g":""},{"n":"مدرسة الحسن بن على للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الحوارى بن مالك للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الهدايه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الحده للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة الرسوخ للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الهمم للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الهمبار للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الحسنى للتعليم الأساسي","g":"شمال الباطنة"},{"n":"مدرسة على بن ابى طالب للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الإدريسي للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة الإمام الصلت بن مالك","g":"جنوب الباطنة"},{"n":"مدرسة الإمام عبدالملك بن حميد","g":"جنوب الشرقية"},{"n":"مدرسة الاتقان للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة الجنائن للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة الجوابى للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة الجواهر للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الجيل الصاعد للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة الجيله للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الجنان للتعليم الاساسي","g":"جنوب الشرقية"},{"n":"مدرسة الجوبه للتعليم الاساسى","g":"الوسطى"},{"n":"مدرسة الكامل للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة الخطوه للتعليم الاساسى","g":"البريمي"},{"n":"مدرسة الكوكبه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الكفاءه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الخنساء","g":"جنوب الشرقية"},{"n":"مدرسة الكحل للتعليم الاساسى","g":"الوسطى"},{"n":"مدرسة الخويمه للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة الخمائل للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الكرامه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة المعانى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة المعالى للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة المعارج للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة المباديء الخاصة","g":"مسقط"},{"n":"مدرسة المجد للتعليم الاساسى","g":"البريمي"},{"n":"مدرسة أرض المكارم الخاصة","g":"شمال الباطنة"},{"n":"مدرسة المكارم للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة المنارة العلمية الخاصة","g":"جنوب الباطنة"},{"n":"مدرسة المعرفه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة المعارف الخاصة","g":"ظفار"},{"n":"مدرسة المروة للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة الموده للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة الموارد للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة المنهاج للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة المقداد بن عمرو للتعليم الاساسى","g":"البريمي"},{"n":"مدرسة المصباح للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة المؤمنه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة المبرد للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة المستقبل للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة المهلب بن ابى صفره للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة المرى للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة المرجان للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة المرتفع للتعليم الأساسي","g":"الظاهرة"},{"n":"مدرسة المتنبي للتعليم الاساسي","g":"شمال الشرقية"},{"n":"مدرسة المعترض للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة المثابره للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة النبلاء الخاصة","g":"ظفار"},{"n":"مدرسة النهضة للتعليم الاساسي","g":"شمال الباطنة"},{"n":"مدرسة النسمات للتعليم الاساسى مسائى","g":"جنوب الشرقية"},{"n":"مدرسة النظائر للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة النوار بنت مالك","g":"جنوب الباطنة"},{"n":"مدرسة النخبه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الافق للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة العوتبى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة العيون للتعليم الاساسى","g":"شمال الشرقية"},{"n":"مدرسة القعقاع بن عمرو التميمي","g":"جنوب الشرقية"},{"n":"مدرسة الرفعة للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة الريان للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الرخاء للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الرساله للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الريادة الخاصة","g":"مسقط"},{"n":"مدرسة الصفا للتعليم الاساسى","g":"شمال الباطنة"},{"n":"المدرسه السعيديه بصلاله","g":"ظفار"},{"n":"مدرسة السان للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة الصرح للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الصديقه بنت الصديق للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الشيم للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة الشفاء بنت عبدالله للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الشيخ عبدلله بن القاسم للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة الشيخ ابو نبهان الخروصى للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الشيخ بلعرب بن مانع للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة الشيخ حمدان بن خميس اليوسفي للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة الشيخ حمد بن سيف البوسعيدى للتعليم الاساسي","g":"جنوب الشرقية"},{"n":"مدرسة الشيخ سعيد بن حمد الحارثى للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة الشيخ سالم بن حمود السيابي للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة الشراع للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة السراج المنير للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة الصبيخى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة السلطان قابوس بالبريمى للبنيين","g":"البريمي"},{"n":"مدرسة السلطان قابوس","g":"جنوب الشرقية"},{"n":"مدرسة السلطان تركي بن سعيد","g":"جنوب الشرقية"},{"n":"مدرسة الصمود للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة السويق للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الصويحره للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الطلائع للتعليم الاساسى","g":"البريمي"},{"n":"مدرسة التقوى الخاصة","g":"ظفار"},{"n":"مدرسة التسنيم للتعليم الأساسي","g":"جنوب الشرقية"},{"n":"مدرسة التقانه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الثرمد للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الثريا للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة الطريف للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة التقى للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة الفى للتعليم الاساسى","g":"البريمي"},{"n":"مدرسة الوفاء للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الوافي للتعليم الاساسي","g":"جنوب الشرقية"},{"n":"مدرسة ألوان التميز الخاصة","g":""},{"n":"مدرسة الوارث بن كعب للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الوسطى للتعليم الاساسى","g":"الوسطى"},{"n":"مدرسة اليحمدي للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة اليقظان الخاصة","g":"جنوب الباطنة"},{"n":"مدرسة اليرموك للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الزهور للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة الزلفى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة اميمه بنت خلف للتعليم الاساسى للبنات مسائى","g":"مسقط"},{"n":"مدرسة عمار بن ياسر للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة أمريكان ليسيوم الخاصة","g":"مسقط"},{"n":"مدرسة امجاد عمان للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة عملا والعبله للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة امنه بنت الامام جابر بن زيد","g":"البريمي"},{"n":"مدرسة امنه بنت وهب للتعليم الاساسى","g":"مسندم"},{"n":"مدرسة عمرو بن العاص للتعليم الاساسى","g":"مسندم"},{"n":"مدرسة عمرو بن الجموح للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة أنس بن مالك الخاصة","g":"مسقط"},{"n":"مدرسة انس بن مالك للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة اندات للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة أنيسة بنت الحارث للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة أنس بن النضر للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة أنيسه بنت خبيب للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة النوابغ للتعليم الأساسي","g":"شمال الشرقية"},{"n":"مدرسة أنوار المعبيلة الخاصة","g":"مسقط"},{"n":"مدرسة انوار المعرفه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة عمر بن الخطاب للتعليم الاساسى","g":"الداخلية"},{"n":"مدرسة اوس بن ثابت للتعليم الاساسي","g":"الداخلية"},{"n":"مدرسة التفاح الأخضر الخاصة","g":"مسقط"},{"n":"مدرسة عقيل بن ابى طالب للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة ارديت للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة ارض الجو للتعليم الاساسى","g":"البريمي"},{"n":"مدرسة أريج الطفولة الخاصة","g":"الداخلية"},{"n":"مدرسة أريج نزوى الخاصة","g":"الداخلية"},{"n":"مدرسة فن الحياة الخاصة","g":"مسقط"},{"n":"مدرسة الرميس للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة أروى بنت عبدالمطلب للتعليم الأساسي","g":"مسقط"},{"n":"مدرسة أروى بنت الحارث للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة اروى للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة أسعد بن زراره للتعليم الأساسي","g":"جنوب الباطنة"},{"n":"مدرسة أساس الخاصة","g":"مسقط"},{"n":"مدرسة السيب للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة اصيله بنت قيس البوسعيديه للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة اصيله للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة عاصم بن عمر بن الخطاب للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة أشبال الغد الخاصة","g":"شمال الباطنة"},{"n":"مدرسة اشنهيب للتعليم الاساسى","g":"ظفار"},{"n":"مدرسة اسيه بنت الحارث السعديه للتعليم الاساسي","g":"جنوب الباطنة"},{"n":"مدرسة اسيه بنت مزاحم للتعليم الاساسى","g":"جنوب الباطنة"},{"n":"مدرسة عاصم بن عدى للتعليم الاساسى","g":"جنوب الشرقية"},{"n":"مدرسة اسماء بنت ابى بكر للتعليم الاساسى","g":"مسقط"},{"n":"مدرسة اسماء بنت الصلت للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة اسماء بنت عمرو الانصاريه للتعليم الاساسى","g":"شمال الباطنة"},{"n":"مدرسة اسماء بنت عميس للتعليم الاساسى","g":"الظاهرة"},{"n":"مدرسة أسماء بنت سلمه للتعليم الأساسي للبنات مسائي","g":"جنوب الشرقية"},{"n":"مدرسة اسماء بنت يزيد للتعليم الاساسي","g":"جنوب الباطنة"},{"n":"مدرسة اسماء بنت النعمان للتعليم الاساسي","g":"جنوب الباطنة"},{"n":"مدرسة اسماء بنت ابى بكر للتعليم الأساسي","g":"شمال الباطنة"},{"n":"مدرسة الصفوة الدولية الخاصة الخوض","g":"مسقط"}];


/** شغّليها مرّة واحدة بعد لصق هذا الإصدار: تحدّث عناوين ورقة «الطلاب» وتضيف أعمدة الأسئلة دون أن تمسّ البيانات. */


/* ================= رموز الكتيّب المطبوع =================
   ورقة «أكواد الكتاب»: الرمز | الأجهزة | أوّل تفعيل | آخر دخول | معطّل | ملاحظات
   تُلصق الرموز في عمود «الرمز» من الملفّ الذي يُسلَّم للمعلّمة (لا تُرفع الرموز إلى GitHub أبدًا).
   لإيقاف رمز: اكتبي «نعم» في عمود «معطّل». ولإعادة تصفير أجهزته: امسحي خانة «الأجهزة». */
const BOOK_MAX_DEV = 2;
function bookSheet_() {
  let s = sh_('أكواد الكتاب');
  if (!s) s = make_('أكواد الكتاب', ['الرمز', 'الأجهزة', 'أوّل تفعيل', 'آخر دخول', 'معطّل', 'ملاحظات']);
  return s;
}
function book_(b) {
  const code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const dev = String(b.dev || '').slice(0, 40);
  if (code.length !== 8 || !dev) return { ok: false, msg: 'الرمز غير صحيح.' };
  const s = bookSheet_(); const n = s.getLastRow();
  if (n < 2) return { ok: false, msg: 'الرمز غير صحيح. تأكّد من كتابته كما في الملصق.' };
  const v = s.getRange(2, 1, n - 1, 5).getValues();
  for (let i = 0; i < v.length; i++) {
    if (String(v[i][0]).toUpperCase().replace(/[^A-Z0-9]/g, '') !== code) continue;
    const row = i + 2;
    if (String(v[i][4]).trim() === 'نعم') return { ok: false, revoked: true, msg: 'هذا الرمز موقوف. تواصل مع المعلّمة.' };
    const devs = String(v[i][1] || '').split(',').map(x => x.trim()).filter(Boolean);
    const now = new Date();
    if (devs.indexOf(dev) < 0) {
      if (devs.length >= BOOK_MAX_DEV) return { ok: false, msg: 'استُعمل هذا الرمز على جهازين. تواصل مع المعلّمة إن غيّرت جهازك.' };
      devs.push(dev); s.getRange(row, 2).setValue(devs.join(','));
      if (!v[i][2]) s.getRange(row, 3).setValue(now);
    }
    s.getRange(row, 4).setValue(now);
    return { ok: true };
  }
  return { ok: false, msg: 'الرمز غير صحيح. تأكّد من كتابته كما في الملصق.' };
}
