# DoubleTime - DJ BPM Calculator (Web Version)

A web-based DJ BPM calculator converted from React Native to React for the browser.

## Features

- **BPM Calculator**: Input BPM and see ÷2 and ×2 results instantly
- **Tap Tempo**: Tap along with the beat to calculate BPM
- **Dark Mode UI**: Neon green accents (#00ff88) optimized for club environments
- **Responsive Design**: Works on desktop and mobile browsers

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open in browser:**
   - App will open at [http://localhost:3000](http://localhost:3000)

4. **Build for production:**
   ```bash
   npm run build
   ```

## Project Structure

```
/web-version
  /public
    - index.html
  /src
    /components
      - BPMCalculator.js
      - BPMCalculator.css
      - TapTempo.js
      - TapTempo.css
    - App.js
    - App.css
    - index.js
    - index.css
  - package.json
  - README.md
```

## Technologies Used

- React 18.2.0
- React DOM 18.2.0
- Create React App
- CSS3 (no external styling libraries)

## Differences from React Native Version

- All React Native components replaced with web equivalents (div, button, input)
- AsyncStorage removed (not needed in current version)
- Animations simplified for web
- Styling converted from StyleSheet to CSS files
- Added hover states for better UX

## Usage

1. **Manual Input**: Type a BPM value into the input field
2. **Tap Tempo**: Click the "TAP" button in rhythm with your music
3. **View Results**: See divide-by-2 and multiply-by-2 calculations instantly

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers supported
- No IE11 support
