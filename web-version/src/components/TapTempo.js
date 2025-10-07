import React, { useState, useRef } from 'react';
import './TapTempo.css';

export default function TapTempo({ onBPMCalculated, currentBPM }) {
  const [bpm, setBpm] = useState(null);
  const [tapCount, setTapCount] = useState(0);
  const tapTimesRef = useRef([]);
  const resetTimerRef = useRef(null);

  const handleTap = () => {
    const now = Date.now();
    tapTimesRef.current.push(now);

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
    <div className="tap-tempo-container">
      <h2 className="tap-tempo-title">Tap Tempo</h2>

      <button
        className="tap-button"
        onClick={handleTap}
      >
        <span className="tap-button-text">TAP</span>
        {tapCount > 0 && (
          <span className="tap-count">{tapCount} taps</span>
        )}
      </button>

      {bpm && (
        <div className="bpm-display">
          <p className="bpm-label">Current BPM</p>
          <p className="bpm-value">{bpm.toFixed(2)}</p>
        </div>
      )}

      <button className="reset-button" onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}
