const W = [
  {t:"الهاتف ميت تماماً (Dead)", s:[
    {n:1, h:"السحب قبل الضغط على الباور", a:"اربط الباور سبلاي على 4.2V:", r:[
      ["0.000A","خط VBAT سليم. انتقل للخطوة 2."],
      ["سحب عالي (+0.5A) وسخونة","شورت صريح على VBAT. استعمل الرجينة لكشف المكثف المحروق."],
      ["سحب خفيف (0.010-0.080A)","تسريب في خط ثانوي أو تلف آيسي الشحن/الباور."]
    ]},
    {n:2, h:"السحب عند الضغط على الباور", a:"اضغط زر الباور 3 ثوانٍ:", r:[
      ["يبقى 0.000A","تأكد من فولتية زر الباور (1.8V-4V)، وإلا فالمشكل في PMIC."],
      ["يثبت على 0.050-0.120A","خلل تواصل بين المعالج CPU والذاكرة UFS أو تلف بوت."],
      ["يرتفع فوق 0.400A ويهبط للصفر","شورت في خطوط ما بعد الباور (إضاءة أو واي فاي)."]
    ]}
  ]},
  {t:"مشاكل الشحن (No / Fake Charging)", s:[
    {n:1, h:"فحص USB Tester", a:"اربط الشاحن عبر USB Tester:", r:[
      ["5V / 0.00A","افحص كونيكتور الشحن، الفلاتة، وخط VBUS_IN."],
      ["5V / 0.45A (شحن وهمي)","خلل في خطوط البيانات D+/D- أو CC1/CC2."],
      ["5V / 1.5A والنسبة ثابتة","خلل في مسار BAT_ID / BAT_THERM أو آيسي الشحن."]
    ]}
  ]},
  {t:"شاشة سوداء / غياب الإضاءة", s:[
    {n:1, h:"التمييز بين البيانات والإضاءة", a:"سلط ضوء قوي بزاوية على الشاشة:", r:[
      ["صورة بدون إضاءة","افحص دايود الإضاءة، ملف الرفع Boost Coil، وفولتية LED_A (15V-28V)."],
      ["لا صورة ولا إضاءة","افحص خطوط MIPI وفولتيات الشاشة VSN (-5V) و VSP (+5V)."]
    ]}
  ]},
  {t:"لا توجد خدمة / ضياع البيسباند", s:[
    {n:1, h:"فحص الشبكة والـ IMEI", a:"اطلب *#06# للتحقق من IMEI:", r:[
      ["IMEI مختفي / Unknown","خلل في تغذية مودم الشبكة أو فصل لحام المعالج/البيسباند."],
      ["IMEI سليم ولا توجد خدمة","افحص سلك الهوائي ثم مضخم الإشارة PA وخط RFFE."]
    ]}
  ]}
];

const F = [
  ["iPhone 11 / 12 / 13","لا يشحن / استنزاف بطارية","Hydra IC (U3300)","فحص ممانعة خطوط Hydra وتغيير الآيسي."],
  ["iPhone X / XS / 11 Pro","ميت فجأة (شورت VDD_MAIN)","مكثفات الطبقات Interposer","فصل البوردتين وحقن 1.5V/2A لكشف المكثف المحروق."],
  ["Samsung A51 / A71 / M31","توقف على الشعار أو ميت","Exynos 9611 CPU + RAM","رفع المعالج والرام وإعادة الشبلنة (Reballing)."],
  ["Samsung A12 / A32 / A52","غياب الإضاءة بعد الماء","Backlight IC + LED_A","تعويض مسار الأنود المتآكل في الكونيكتور وتغيير الدايود."],
  ["Xiaomi Poco X3 Pro","ميت أو شاشة رمادية","Snapdragon CPU + RAM","إعادة شبلنة المعالج والرام (CPU Reballing)."],
  ["Oppo / Realme A53 / A74","تحذير حرارة البطارية","مقاومة BAT_THERM (NTC)","تغيير المقاومة الحرارية (10K أو 47K) بجانب البطارية."]
];

const S = [
  ["C - المكثف","يركب على التوازي. بوضع الجرس يعطي صوت من جهة واحدة فقط. إذا أعطى جرس من الجهتين فهو تالف (Short)."],
  ["R - المقاومة","تركب على التوالي. تقاس بالأوم وتُقارن بالمخطط. إذا أعطت OL يجب تعويضها بنفس القيمة."],
  ["L - الملف (Coil)","يركب على التوالي. يعطي جرس من الطرفين. إذا انقطع يجب تغييره (لا تعمل Jumper لملف الرفع)."],
  ["D - الدايود","يمرر التيار في اتجاه واحد (الخط الأبيض = الكاثود). يعطي 0.150-0.600 في اتجاه و OL في المعاكس."],
  ["FL / FB - الفلتر","يركب على التوالي لحماية مسارات الشاشة والكاميرا. يعطي جرس من الطرفين ويمكن عمل Jumper مكانه."]
];

let lt = 'data';
const M = document.getElementById('main');

function tab(t, el) {
  document.querySelectorAll('.ni').forEach(x => x.classList.remove('on'));
  if(el) el.classList.add('on');
  if(t === 'w') {
    M.innerHTML = '<div class="ttl">مشخص الأعطال الذكي</div><div class="sub">اختر العطل:</div>' +
      W.map((x,i) => '<div class="crd m-crd" onclick="openW('+i+')"><span>⚡ '+x.t+'</span><span style="color:#00E676">◀</span></div>').join('');
  } else if(t === 'f') {
    M.innerHTML = '<div class="ttl">أعطال الهاردوير الشائعة</div><input id="q" placeholder="ابحث بالموديل..." onkeyup="drawF()"><div id="fl"></div>';
    drawF();
  } else if(t === 'm') {
    M.innerHTML = '<div class="ttl">محلل الملتيميتر (دايود)</div><div class="sub">الأحمر على الأرضي والأسود على النقطة:</div>' +
      '<div class="row"><button class="t-btn on" id="td" onclick="sl(\'data\',this)">بيانات/شاشة</button><button class="t-btn" id="tp" onclick="sl(\'power\',this)">VBAT</button><button class="t-btn" id="tc" onclick="sl(\'cpu\',this)">معالج Buck</button></div>' +
      '<input type="number" step="0.001" id="mv" placeholder="أدخل القراءة (مثال: 0.420)">' +
      '<button class="btn" onclick="cm()">تحليل القراءة</button><button class="btn btn2" onclick="col()">ظهرت OL</button><div id="mr"></div>';
  } else if(t === 's') {
    M.innerHTML = '<div class="ttl">دليل المخططات (SMD)</div>' + S.map(x => '<div class="crd"><b>'+x[0]+'</b><div class="rd">'+x[1]+'</div></div>').join('');
  }
}

function openW(i) {
  let x = W[i];
  M.innerHTML = '<div style="color:#00E676;font-weight:bold;margin-bottom:12px" onclick="tab(\'w\')">➡️ رجوع</div><div class="ttl">'+x.t+'</div>' +
    x.s.map(st => '<div class="crd s-crd"><div class="bdg">الخطوة '+st.n+'</div><div><b>'+st.h+'</b></div><div class="act">🔧 '+st.a+'</div>' +
    st.r.map(r => '<div class="rd"><span class="rv">📊 '+r[0]+'</span>'+r[1]+'</div>').join('') + '</div>').join('');
}

function drawF() {
  let q = (document.getElementById('q')?.value || '').toLowerCase();
  document.getElementById('fl').innerHTML = F.filter(x => x.join(' ').toLowerCase().includes(q)).map(x =>
    '<div class="crd" style="border-right:4px solid #29B6F6"><b>'+x[0]+'</b><div style="color:#FF8A65">⚠️ '+x[1]+'</div><div style="color:#FFD54F">🔍 '+x[2]+'</div><div>✅ '+x[3]+'</div></div>'
  ).join('');
}

function sl(t, el) {
  lt = t; document.querySelectorAll('.t-btn').forEach(b => b.classList.remove('on')); el.classList.add('on');
}

function cm() {
  let v = parseFloat(document.getElementById('mv').value); if(isNaN(v)) return;
  let s='مسار سليم', c='#00E676', m='القراءة مثالية والاتصال سليم.';
  if(v <= 0.015) { s='شورت صريح (Short)'; c='#FF5252'; m='المسار متصل بالأرضي! يوجد مكثف تالف أو آيسي محروق.'; }
  else if(v < 0.150 && lt !== 'cpu') { s='تسريب (Leakage)'; c='#FFB74D'; m='ممانعة منخفضة بشكل غير طبيعي. يوجد تسريب.'; }
  else if(v < 0.150 && lt === 'cpu') { s='طبيعي لخطوط المعالج'; m='خطوط Buck ممانعتها منخفضة (0.020-0.120). سليم.'; }
  else if(v > 0.850) { s='ممانعة مرتفعة'; c='#FFB74D'; m='تآكل في المسار أو لحام ضعيف تحت الآيسي.'; }
  document.getElementById('mr').innerHTML = '<div class="crd" style="border:2px solid '+c+'"><b style="color:'+c+'">'+s+'</b><div style="margin-top:6px">'+m+'</div></div>';
}

function col() {
  document.getElementById('mr').innerHTML = '<div class="crd" style="border:2px solid #FF5252"><b style="color:#FF5252">مسار مفتوح (OL)</b><div style="margin-top:6px">لا يوجد اتصال! ملف أو فلتر مقطوع أو فصل تحت الآيسي.</div></div>';
}

tab('w');
   
