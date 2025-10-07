import React, { useState, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Animated } from 'react-native';

export default function TapTempo({ onBPMCalculated, currentBPM }) {
  const [bpm, setBpm] = useState(null);
  const [tapCount, setTapCount] = useState(0);
  const tapTimesRef = useRef([]);
  const resetTimerRef = useRef(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleTap = () => {
    const now = Date.now();
    tapTimesRef.current.push(now);

    // Animate button press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Keep only last 8 taps
    if (tapTimesRef.current.length > 8) {
      tapTimesRef.current.shift();
    }

    setTapCount(tapTimesRef.current.length);

    // Need at least 2 taps to calculate BPM
    if (tapTimesRef.current.length >= 2) {
      const intervals = [];
      for (let i = 1; i < tapTimesRef.current.length; i++) {
        intervals.push(tapTimesRef.current[i] - tapTimesRef.current[i - 1]);
      }

      const averageInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const calculatedBPM = 60000 / averageInterval; // Convert ms to BPM

      setBpm(calculatedBPM);
      onBPMCalculated(calculatedBPM);
    }

    // Reset after 2 seconds of no tapping
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      handleReset();
    }, 2000);
  };

  const handleReset = () => {
    tapTimesRef.current = [];
    setTapCount(0);
    setBpm(null);
    onBPMCalculated(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Tap Tempo</Text>

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          style={styles.tapButton}
          onPress={handleTap}
          activeOpacity={0.8}
        >
          <Text style={styles.tapButtonText}>TAP</Text>
          {tapCount > 0 && (
            <Text style={styles.tapCount}>{tapCount} taps</Text>
          )}
        </TouchableOpacity>
      </Animated.View>

      {bpm && (
        <View style={styles.bpmDisplay}>
          <Text style={styles.bpmLabel}>Current BPM</Text>
          <Text style={styles.bpmValue}>{bpm.toFixed(2)}</Text>
        </View>
      )}

      <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
        <Text style={styles.resetButtonText}>Reset</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#888',
    marginBottom: 12,
    textAlign: 'center',
  },
  tapButton: {
    backgroundColor: '#1a1a1a',
    height: 120,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#00ff88',
  },
  tapButtonText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00ff88',
    letterSpacing: 3,
  },
  tapCount: {
    fontSize: 12,
    color: '#888',
    marginTop: 5,
  },
  bpmDisplay: {
    alignItems: 'center',
    marginVertical: 12,
  },
  bpmLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 5,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  bpmValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00ff88',
  },
  resetButton: {
    backgroundColor: '#0a0a0a',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  resetButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
});
