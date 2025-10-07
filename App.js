import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, Text, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import TapTempo from './components/TapTempo';
import BPMCalculator from './components/BPMCalculator';

export default function App() {
  const [currentBPM, setCurrentBPM] = useState(null);

  const handleTapBPM = (bpm) => {
    setCurrentBPM(bpm);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>⏱️ DoubleTime</Text>
          <Text style={styles.subtitle}>DJ BPM Calculator</Text>
        </View>

        <BPMCalculator tapTempoBPM={currentBPM} />

        <TapTempo onBPMCalculated={handleTapBPM} currentBPM={currentBPM} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#00ff88',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
});
