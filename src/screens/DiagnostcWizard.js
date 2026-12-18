import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { DIAGNOSTIC_TREES } from '../data/gsmDatabase';

export default function DiagnosticWizard() {
  const [selectedFault, setSelectedFault] = useState(null);

  if (selectedFault) {
    const faultData = DIAGNOSTIC_TREES[selectedFault];
    return (
      <ScrollView style={styles.container}>
        <TouchableOpacity style={styles.backBtn} onPress={() => setSelectedFault(null)}>
          <Text style={styles.backText}>➡️ الرجوع لقائمة الأعطال</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>{faultData.title}</Text>

        {faultData.steps.map((s) => (
          <View key={s.step} style={styles.stepCard}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>الخطوة {s.step}</Text>
            </View>
            <Text style={styles.stepTitle}>{s.title}</Text>
            <Text style={styles.actionText}>🔧 الإجراء: {s.action}</Text>

            {s.readings.map((r, idx) => (
              <View key={idx} style={styles.readingBox}>
                <Text style={styles.readingVal}>📊 القراءة: {r.val}</Text>
                <Text style={styles.readingDesc}>💡 التشخيص والحل: {r.desc}</Text>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>مشخص الأعطال الذكي</Text>
      <Text style={styles.subTitle}>اختر العطل لبدء تتبع المسارات والقياسات خطوة بخطوة:</Text>

      {Object.keys(DIAGNOSTIC_TREES).map((key) => {
        const item = DIAGNOSTIC_TREES[key];
        return (
          <TouchableOpacity
            key={key}
            style={styles.menuCard}
            onPress={() => setSelectedFault(key)}
          >
            <Text style={styles.menuIcon}>⚡</Text>
            <Text style={styles.menuCardText}>{item.title}</Text>
            <Text style={styles.arrowText}>◀</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'right', marginBottom: 8 },
  subTitle: { fontSize: 14, color: '#AAAAAA', textAlign: 'right', marginBottom: 20 },
  menuCard: {
    flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#1E1E1E', padding: 18, borderRadius: 12, marginBottom: 12,
    borderWidth: 1, borderColor: '#2C2C2C'
  },
  menuIcon: { fontSize: 22 },
  menuCardText: { flex: 1, color: '#FFF', fontSize: 16, fontWeight: '600', textAlign: 'right', marginRight: 12 },
  arrowText: { color: '#00E676', fontSize: 16 },
  backBtn: { flexDirection: 'row-reverse', alignItems: 'center', marginBottom: 16 },
  backText: { color: '#00E676', fontSize: 16, fontWeight: 'bold' },
  stepCard: { backgroundColor: '#1E1E1E', padding: 16, borderRadius: 12, marginBottom: 16, borderRightWidth: 4, borderRightColor: '#00E676' },
  stepBadge: { alignSelf: 'flex-end', backgroundColor: '#00E67622', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginBottom: 8 },
  stepBadgeText: { color: '#00E676', fontWeight: 'bold', fontSize: 12 },
  stepTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold', textAlign: 'right', marginBottom: 6 },
  actionText: { color: '#FFD54F', fontSize: 14, textAlign: 'right', marginBottom: 12 },
  readingBox: { backgroundColor: '#262626', padding: 12, borderRadius: 8, marginBottom: 8 },
  readingVal: { color: '#4FC3F7', fontWeight: 'bold', fontSize: 14, textAlign: 'right', marginBottom: 4 },
  readingDesc: { color: '#E0E0E0', fontSize: 13, textAlign: 'right', lineHeight: 20 }
});
          
