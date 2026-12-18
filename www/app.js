let lt = 'data';
const M = document.getElementById('main');

function tab(t, el) {
  document.querySelectorAll('.ni').forEach(x => x.classList.remove('on'));
  if(el) el.classList.add('on');
  if(t === 'w') {
    M.innerHTML = '<div class="ttl">مشخص الأعطال الهندسي</div><div class="sub">اختر العطل لتتبع تسلسل الفحص والقياسات:</div>' +
      W.map((x,i) => '<div class="crd m-crd" onclick="openW('+i+')"><span>⚡ '+x.t+'</span><span style="color:#00E676">◀</span></div>').join('');
  } else if(t === 'f') {
    M.innerHTML = '<div class="ttl">موسوعة الأعطال الشائعة</div><input id="q" placeholder="ابحث بالموديل أو الآيسي (iPhone, A51, Poco, Hydra)..." onkeyup="drawF()"><div id="fl"></div>';
    drawF();
  } else if(t === 'm') {
    M.innerHTML = '<div class="ttl">مختبر القياس والحسابات</div>' +
      '<div class="crd"><div class="bdg">1. محلل الملتيميتر (وضع الدايود)</div><div class="sub">الأحمر على GND والأسود على النقطة:</div>' +
      '<div class="row"><button class="t-btn on" onclick="sl(\'data\',this)">بيانات/شاشة</button><button class="t-btn" onclick="sl(\'power\',this)">VBAT</button><button class="t-btn" onclick="sl(\'cpu\',this)">معالج Buck</button></div>' +
      '<input type="number" step="0.001" id="mv" placeholder="أدخل القراءة (مثال: 0.420)">' +
      '<button class="btn" onclick="cm()">تحليل قراءة الدايود</button><button class="btn btn2" onclick="col()">ظهرت OL (مفتوح)</button><div id="mr"></div></div>' +
      '<div class="crd"><div class="bdg">2. حاسبة كود المقاومات SMD</div><div class="sub">أدخل الكود المكتوب على المقاومة (مثال: 103 أو 472 أو 220):</div>' +
      '<input id="rv" placeholder="أدخل الكود (3 أرقام أو R)..." oninput="calcR()"><div id="rr" style="color:#00E676;font-weight:bold;font-size:16px"></div></div>';
  } else if(t === 's') {
    M.innerHTML = '<div class="ttl">أكاديمية المخططات والكودات</div>' +
      '<div class="bdg">كودات الفحص السرية للمصانع</div>' +
      CODES.map(c => '<div class="code-box"><span style="color:#fff;font-family:system-ui;font-size:13px">'+c[0]+'</span><b>'+c[1]+'</b></div>').join('') +
      '<div class="bdg" style="margin-top:16px">دليل القطع وخطوط الطاقة</div>' +
      S.map(x => '<div class="crd"><b>'+x[0]+'</b><div class="rd">'+x[1]+'</div></div>').join('');
  }
}

function openW(i) {
  let x = W[i];
  M.innerHTML = '<div style="color:#00E676;font-weight:bold;margin-bottom:12px;cursor:pointer" onclick="tab(\'w\')">➡️ رجوع لقائمة الأعطال</div><div class="ttl">'+x.t+'</div>' +
    x.s.map(st => '<div class="crd s-crd"><div class="bdg">الخطوة '+st.n+'</div><div><b>'+st.h+'</b></div><div class="act">🔧 '+st.a+'</div>' +
    st.r.map(r => '<div class="rd"><span class="rv">📊 '+r[0]+'</span>'+r[1]+'</div>').join('') + '</div>').join('');
}

function drawF() {
  let q = (document.getElementById('q')?.value || '').toLowerCase();
  document.getElementById('fl').innerHTML = F.filter(x => x.join(' ').toLowerCase().includes(q)).map(x =>
    '<div class="crd" style="border-right:4px solid #29B6F6"><b>'+x[0]+'</b><div style="color:#FF8A65;margin-top:4px">⚠️ '+x[1]+'</div><div style="color:#FFD54F;margin-top:2px">🔍 '+x[2]+'</div><div style="margin-top:4px;font-size:13px;color:#E0E0E0">✅ '+x[3]+'</div></div>'
  ).join('');
}

function sl(t, el) {
  lt = t; document.querySelectorAll('.t-btn').forEach(b => b.classList.remove('on')); el.classList.add('on');
}

function cm() {
  let v = parseFloat(document.getElementById('mv').value); if(isNaN(v)) return;
  let s='مسار سليم (Healthy)', c='#00E676', m='القراءة مثالية والاتصال سليم بين الكونيكتور والآيسي.';
  if(v <= 0.015) { s='شورت صريح (Short to Ground)'; c='#FF5252'; m='المسار متصل بالأرضي! يوجد مكثف تالف على التوازي أو آيسي محروق. استعمل الحقن الحراري.'; }
  else if(v < 0.150 && lt !== 'cpu') { s='تسريب / شبه شورت (Leakage)'; c='#FFB74D'; m='ممانعة منخفضة بشكل غير طبيعي لهذا المسار. يوجد تسريب في مكثف أو آيسي.'; }
  else if(v < 0.150 && lt === 'cpu') { s='طبيعي لخطوط المعالج (Buck)'; m='خطوط تغذية المعالج تتميز بممانعة منخفضة (0.020 - 0.120). المسار سليم.'; }
  else if(v > 0.850) { s='ممانعة مرتفعة جداً'; c='#FFB74D'; m='قد يكون هناك تآكل في المسار أو لحام ضعيف (Cold Joint) تحت الآيسي.'; }
  document.getElementById('mr').innerHTML = '<div class="rd" style="border:1px solid '+c+';margin-top:10px"><b style="color:'+c+'">'+s+'</b><div style="margin-top:4px">'+m+'</div></div>';
}

function col() {
  document.getElementById('mr').innerHTML = '<div class="rd" style="border:1px solid #FF5252;margin-top:10px"><b style="color:#FF5252">مسار مفتوح (Open Line - OL)</b><div style="margin-top:4px">لا يوجد اتصال إطلاقاً! ملف أو فلتر مقطوع على التوالي، مسار مقطوع، أو فصل في أرجل الآيسي.</div></div>';
}

function calcR() {
  let c = document.getElementById('rv').value.trim().toUpperCase();
  let out = document.getElementById('rr');
  if(!c) { out.innerText = ''; return; }
  if(c.includes('R')) { out.innerText = 'القيمة: ' + c.replace('R', '.') + ' أوم (Ohm)'; return; }
  if(/^\d{3}$/.test(c)) {
    let val = parseInt(c.slice(0,2)) * Math.pow(10, parseInt(c[2]));
    if(val >= 1000000) out.innerText = 'القيمة: ' + (val/1000000) + ' ميجا أوم (MΩ)';
    else if(val >= 1000) out.innerText = 'القيمة: ' + (val/1000) + ' كيلو أوم (KΩ)';
    else out.innerText = 'القيمة: ' + val + ' أوم (Ω)';
  } else { out.innerText = 'أدخل 3 أرقام (مثال: 103) أو كود بحرف R (مثال: 4R7)'; }
}

tab('w');
