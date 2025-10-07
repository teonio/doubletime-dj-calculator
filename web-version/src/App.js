import React, { useState } from 'react';
import './App.css';
import TapTempo from './components/TapTempo';
import BPMCalculator from './components/BPMCalculator';

function App() {
  const [currentBPM, setCurrentBPM] = useState(null);

  const handleTapBPM = (bpm) => {
    setCurrentBPM(bpm);
  };

  return (
    <div className="app-container">
      <div className="app-content">
        <header className="app-header">
          <h1 className="app-title">⏱️ DoubleTime</h1>
          <p className="app-subtitle">DJ BPM Calculator</p>
        </header>

        <BPMCalculator tapTempoBPM={currentBPM} />

        <TapTempo onBPMCalculated={handleTapBPM} currentBPM={currentBPM} />
      </div>
    </div>
  );
}

export default App;
