import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import DiagnosticWizard from './src/screens/DiagnosticWizard';
import CommonFaultsDB from './src/screens/CommonFaultsDB';
import MultimeterAnalyzer from './src/screens/MultimeterAnalyzer';
import SchematicsAcademy from './src/screens/SchematicsAcademy';

export default function App() {
  const [activeTab, setActiveTab] = useState('wizard');

  const renderScreen = () => {
    switch (activeTab) {
      case 'wizard': return <DiagnosticWizard />;
      case 'faults': return <CommonFaultsDB />;
      case 'meter': return <MultimeterAnalyzer />;
      case 'schematics': return <SchematicsAcademy />;
      default: return <DiagnosticWizard />;
    }
  };

  const tabs = [
    { id: 'wizard', label: 'المشخص', icon: 'pulse' },
    { id: 'faults', label: 'أعطال شائعة', icon: 'hardware-chip' },
    { id: 'meter', label: 'الملتيميتر', icon: 'speedometer' },
    { id: 'schematics', label: 'المخططات', icon: 'git-network' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D0D0D" />
      <View style={styles.topBar}>
        <Text style={styles.appTitle}>GSM PRO LAB ⚡</Text>
        <Text style={styles.appSub}>مساعد الصيانة والهاردوير</Text>
      </View>

      <View style={styles.content}>{renderScreen()}</View>

      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.navItem}
              onPress={() => setActiveTab(tab.id)}
            >
              <Ionicons name={tab.icon} size={24} color={isActive ? '#00E676' : '#888'} />
              <Text style={[styles.navText, isActive && styles.navTextActive]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  topBar: {
    backgroundColor: '#0D0D0D', paddingVertical: 14, paddingHorizontal: 16,
    borderBottomWidth: 1, borderBottomColor: '#222', flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center'
  },
  appTitle: { color: '#00E676', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
  appSub: { color: '#888', fontSize: 12 },
  content: { flex: 1 },
  bottomNav: {
    flexDirection: 'row-reverse', backgroundColor: '#0D0D0D', paddingVertical: 10,
    borderTopWidth: 1, borderTopColor: '#222'
  },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  navText: { color: '#888', fontSize: 11, marginTop: 4 },
  navTextActive: { color: '#00E676', fontWeight: 'bold' }
});
        
