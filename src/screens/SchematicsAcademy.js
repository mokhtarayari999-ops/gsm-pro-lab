import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SCHEMATICS_GUIDE } from '../data/gsmDatabase';

export default function SchematicsAcademy() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>دليل قراءة المخططات والقطع (SMD)</Text>
      <Text style={styles.subTitle}>مرجع سريع للتعرف على رموز المخطط وطريقة فحص كل قطعة:</Text>

      {SCHEMATICS_GUIDE.map((item, idx) => (
        <View key={idx} style={styles.card}>
          <View style={styles.rowHeader}>
            <Text style={styles.symbolBadge}>{item.symbol}</Text>
            <Text style={styles.compName}>{item.name}</Text>
          </View>
          <Text style={styles.detail}>🎨 الشكل: {item.color}</Text>
          <Text style={styles.detail}>🔌 التوصيل: {item.connection}</Text>
          <View style={styles.testBox}>
            <Text style={styles.testText}>⚡ الفحص: {item.test}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFF', textAlign: 'right', marginBottom: 6 },
  subTitle: { fontSize: 13, color: '#AAA', textAlign: 'right', marginBottom: 16 },
  card: { backgroundColor: '#1E1E1E', padding: 16, borderRadius: 12, marginBottom: 12 },
  rowHeader: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  symbolBadge: { backgroundColor: '#AB47BC33', color: '#CE93D8', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, fontWeight: 'bold', fontSize: 15 },
  compName: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  detail: { color: '#CCCCCC', fontSize: 13, textAlign: 'right', marginBottom: 4 },
  testBox: { backgroundColor: '#262626', padding: 10, borderRadius: 8, marginTop: 8 },
  testText: { color: '#81C784', fontSize: 13, textAlign: 'right', lineHeight: 19 }
});
  
