import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

export default function MultimeterAnalyzer() {
  const [lineType, setLineType] = useState('data');
  const [reading, setReading] = useState('');
  const [result, setResult] = useState(null);

  const analyzeReading = () => {
    const val = parseFloat(reading);
    if (isNaN(val)) {
      setResult({ status: 'خطأ', color: '#FF5252', msg: 'الرجاء إدخال رقم صحيح (مثال: 0.450 أو 0.002).' });
      return;
    }

    if (val <= 0.015) {
      setResult({
        status: 'شورت صريح (Short to Ground)',
        color: '#FF5252',
        msg: 'المسار متصل مباشرة بالأرضي! غالباً يوجد مكثف (Capacitor) تالف على التوازي أو آيسي محروق. استعمل الحقن الحراري لكشف القطعة.'
      });
    } else if (val > 0.015 && val < 0.150) {
      if (lineType === 'cpu') {
        setResult({
          status: 'قراءة طبيعية لخطوط المعالج (Low Impedance)',
          color: '#00E676',
          msg: 'خطوط تغذية المعالج والرام (Buck Lines) تتميز بممانعة منخفضة جداً (بين 0.020 و 0.120). المسار سليم.'
        });
      } else {
        setResult({
          status: 'تسريب / شبه شورت (Leakage)',
          color: '#FFB74D',
          msg: 'الممانعة منخفضة بشكل غير طبيعي لهذا المسار. يوجد تسريب في أحد المكثفات أو الآيسي المتصل بالخط.'
        });
      }
    } else if (val >= 0.250 && val <= 0.850) {
      setResult({
        status: 'مسار سليم (Healthy Line)',
        color: '#00E676',
        msg: 'القراءة مثالية! الاتصال سليم بين الكونيكتور والآيسي ولا يوجد قطع أو شورت.'
      });
    } else {
      setResult({
        status: 'ممانعة مرتفعة جداً (High Resistance)',
        color: '#FFB74D',
        msg: 'قد يكون هناك تآكل في المسار أو لحام ضعيف (Cold Joint) تحت الآيسي.'
      });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>محلل قراءات الملتيميتر (وضع الدايود)</Text>
      <Text style={styles.subTitle}>ضع المجس الأحمر على الأرضي (GND) والأسود على النقطة المراد فحصها، ثم أدخل القراءة:</Text>

      <Text style={styles.label}>1. اختر نوع المسار:</Text>
      <View style={styles.btnRow}>
        {[
          { id: 'data', label: 'بيانات / شاشة / كاميرا' },
          { id: 'power', label: 'تغذية رئيسية (VBAT)' },
          { id: 'cpu', label: 'تغذية معالج (Buck)' }
        ].map((t) => (
          <TouchableOpacity
            key={t.id}
            style={[styles.typeBtn, lineType === t.id && styles.typeBtnActive]}
            onPress={() => setLineType(t.id)}
          >
            <Text style={[styles.typeBtnText, lineType === t.id && { color: '#000' }]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>2. أدخل القراءة الظاهرة على الملتيميتر (بالفولت):</Text>
      <TextInput
        style={styles.input}
        placeholder="مثال: 0.420 أو 0.003"
        placeholderTextColor="#777"
        keyboardType="numeric"
        value={reading}
        onChangeText={setReading}
      />

      <TouchableOpacity style={styles.analyzeBtn} onPress={analyzeReading}>
        <Text style={styles.analyzeBtnText}>تحليل القراءة الآن</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.olBtn}
        onPress={() =>
          setResult({
            status: 'مسار مفتوح (Open Line - OL)',
            color: '#FF5252',
            msg: 'لا يوجد اتصال إطلاقاً! السبب: ملف أو فلتر (FL) مقطوع على التوالي، مسار مقطوع داخل البوردة، أو فصل في أرجل الآيسي.'
          })
        }
      >
        <Text style={styles.olBtnText}>القراءة ظهرت OL (ما لا نهاية)</Text>
      </TouchableOpacity>

      {result && (
        <View style={[styles.resultBox, { borderColor: result.color }]}>
          <Text style={[styles.resultStatus, { color: result.color }]}>{result.status}</Text>
          <Text style={styles.resultMsg}>{result.msg}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFF', textAlign: 'right', marginBottom: 6 },
  subTitle: { fontSize: 13, color: '#AAA', textAlign: 'right', marginBottom: 16 },
  label: { color: '#FFF', fontSize: 15, fontWeight: 'bold', textAlign: 'right', marginBottom: 8 },
  btnRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', marginBottom: 16 },
  typeBtn: { flex: 1, backgroundColor: '#1E1E1E', padding: 10, borderRadius: 8, marginHorizontal: 3, alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  typeBtnActive: { backgroundColor: '#00E676', borderColor: '#00E676' },
  typeBtnText: { color: '#FFF', fontSize: 12, fontWeight: 'bold', textAlign: 'center' },
  input: { backgroundColor: '#1E1E1E', color: '#FFF', padding: 14, borderRadius: 10, fontSize: 18, textAlign: 'center', borderWidth: 1, borderColor: '#333', marginBottom: 12 },
  analyzeBtn: { backgroundColor: '#00E676', padding: 14, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  analyzeBtnText: { color: '#000', fontSize: 16, fontWeight: 'bold' },
  olBtn: { backgroundColor: '#2C2C2C', padding: 12, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  olBtnText: { color: '#FF8A65', fontSize: 14, fontWeight: 'bold' },
  resultBox: { backgroundColor: '#1E1E1E', padding: 16, borderRadius: 12, borderWidth: 2 },
  resultStatus: { fontSize: 18, fontWeight: 'bold', textAlign: 'right', marginBottom: 8 },
  resultMsg: { color: '#E0E0E0', fontSize: 14, textAlign: 'right', lineHeight: 22 }
});
    
