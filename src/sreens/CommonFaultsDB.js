import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet } from 'react-native';
import { COMMON_FAULTS } from '../data/gsmDatabase';

export default function CommonFaultsDB() {
  const [search, setSearch] = useState('');

  const filtered = COMMON_FAULTS.filter(
    (item) =>
      item.model.toLowerCase().includes(search.toLowerCase()) ||
      item.brand.toLowerCase().includes(search.toLowerCase()) ||
      item.fault.includes(search)
  );

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>قاعدة الأعطال الشائعة (Hardware Solutions)</Text>
      <TextInput
        style={styles.searchInput}
        placeholder="ابحث بالموديل (مثال: iPhone 11, A51, Poco)..."
        placeholderTextColor="#777"
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView>
        {filtered.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.brandBadge}>{item.brand}</Text>
              <Text style={styles.modelTitle}>{item.model}</Text>
            </View>
            <Text style={styles.faultText}>⚠️ العطل: {item.fault}</Text>
            <Text style={styles.icText}>🔍 القطعة المسؤولة: {item.ic}</Text>
            <Text style={styles.solText}>✅ الحل الهندسي: {item.solution}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFF', textAlign: 'right', marginBottom: 12 },
  searchInput: {
    backgroundColor: '#1E1E1E', color: '#FFF', padding: 12, borderRadius: 10,
    borderWidth: 1, borderColor: '#333', textAlign: 'right', marginBottom: 16
  },
  card: { backgroundColor: '#1E1E1E', padding: 16, borderRadius: 12, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#29B6F6' },
  cardHeader: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  brandBadge: { backgroundColor: '#29B6F633', color: '#29B6F6', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, fontWeight: 'bold' },
  modelTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  faultText: { color: '#FF8A65', fontSize: 14, fontWeight: '600', textAlign: 'right', marginBottom: 4 },
  icText: { color: '#FFD54F', fontSize: 14, textAlign: 'right', marginBottom: 6 },
  solText: { color: '#E0E0E0', fontSize: 13, textAlign: 'right', lineHeight: 20 }
});
    
