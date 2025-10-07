import React, { useState, useEffect } from 'react';
import './BPMCalculator.css';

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

  const handleBpmChange = (e) => {
    const value = e.target.value;
    setBpm(value);
    calculateResults(value);
  };

  return (
    <div className="calculator-container">
      <h2 className="calculator-title">BPM Calculator</h2>

      <div className="input-group">
        <label className="input-label">BPM</label>
        <input
          type="number"
          className="bpm-input"
          value={bpm}
          onChange={handleBpmChange}
          placeholder="120"
        />
      </div>

      <div className="operations-container">
        <div className="operation-button">
          <span className="operation-symbol">÷ 2</span>
          {divideResult && (
            <span className="result-text">{divideResult}</span>
          )}
        </div>

        <div className="operation-button">
          <span className="operation-symbol">× 2</span>
          {multiplyResult && (
            <span className="result-text">{multiplyResult}</span>
          )}
        </div>
      </div>
    </div>
  );
}
