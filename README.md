# DoubleTime - DJ BPM Calculator

A mobile DJ BPM calculator built with React Native and Expo.

## Features

- **Tap Tempo**: Tap along with any beat to calculate BPM in real-time
- **BPM Sync Calculator**: Compare two tracks and get compatibility analysis
- **BPM Memory**: Store and reuse recent BPM calculations (AsyncStorage)
- **Dark Mode UI**: Optimized for club/low-light environments
- **Offline Capable**: No backend required, works completely offline

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the app:
```bash
npm start
```

3. Run on your device:
- Scan the QR code with Expo Go (iOS/Android)
- Or press `i` for iOS simulator
- Or press `a` for Android emulator

## Usage

### Tap Tempo
- Tap the large green "TAP" button along with the beat
- BPM will calculate after 2+ taps
- Resets automatically after 2 seconds of inactivity

### BPM Calculator
- Enter BPM values for two tracks (or use tap tempo result)
- Press "Calculate Sync" to see:
  - BPM ratio
  - Pitch shift percentage
  - Compatibility rating (Perfect Match, Double-time Compatible, Close Match, Not Recommended)

### BPM Memory
- All calculated BPMs are automatically saved
- Tap any saved BPM to reuse it
- "Clear All" button to wipe history

## Tech Stack

- React Native
- Expo SDK 51
- AsyncStorage for local persistence
- React Hooks for state management

## Project Structure

```
/doubletime
  /components
    - TapTempo.js       # Tap tempo functionality
    - BPMCalculator.js  # BPM sync calculator
    - BPMMemory.js      # History list
  - App.js              # Main app entry
  - app.json            # Expo config
  - package.json        # Dependencies
```

## License

MIT
