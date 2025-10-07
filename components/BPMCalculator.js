import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity } from 'react-native';

export default function BPMCalculator({ tapTempoBPM }) {
  const [bpm, setBpm] = useState('');
  const [divideResult, setDivideResult] = useState(null);
  const [multiplyResult, setMultiplyResult] = useState(null);

  useEffect(() => {
    if (tapTempoBPM) {
      setBpm(tapTempoBPM.toFixed(2));
      calculateResults(tapTempoBPM);
    }
  }, [tapTempoBPM]);

  const calculateResults = (bpmVal) => {
    const bpmValue = parseFloat(bpmVal);

    if (bpmValue && bpmValue > 0) {
      setDivideResult((bpmValue / 2).toFixed(2));
      setMultiplyResult((bpmValue * 2).toFixed(2));
    } else {
      setDivideResult(null);
      setMultiplyResult(null);
    }
  };

  const handleBpmChange = (value) => {
    setBpm(value);
    calculateResults(value);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>BPM Calculator</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>BPM</Text>
        <TextInput
          style={styles.input}
          value={bpm}
          onChangeText={handleBpmChange}
          keyboardType="decimal-pad"
          placeholder="120"
          placeholderTextColor="#444"
        />
      </View>

      <View style={styles.operationsContainer}>
        <TouchableOpacity style={styles.operationButton} activeOpacity={0.7}>
          <Text style={styles.operationSymbol}>÷ 2</Text>
          {divideResult && (
            <Text style={styles.resultText}>{divideResult}</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.operationButton} activeOpacity={0.7}>
          <Text style={styles.operationSymbol}>× 2</Text>
          {multiplyResult && (
            <Text style={styles.resultText}>{multiplyResult}</Text>
          )}
        </TouchableOpacity>
      </View>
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 25,
  },
  inputLabel: {
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    backgroundColor: '#1a1a1a',
    borderWidth: 2,
    borderColor: '#00ff88',
    borderRadius: 10,
    padding: 18,
    fontSize: 32,
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
  },
  operationsContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  operationButton: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    borderWidth: 2,
    borderColor: '#00ff88',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
  operationSymbol: {
    fontSize: 32,
    color: '#888',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 28,
    color: '#00ff88',
    fontWeight: 'bold',
  },
});
