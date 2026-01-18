# Greenland AI Infrastructure Animation

A stunning 3D animated visualization showing the exciting journey of building sustainable AI infrastructure in Greenland.

## Features

- **45-second story-driven animation** showcasing:
  - Earth zoom into Greenland
  - 3D terrain and geography
  - Renewable energy sources (geothermal, wind, hydro)
  - Natural cooling advantages
  - Infrastructure construction sequence
  - Network activation with data flow
  - Aurora Borealis closing scene

- **Built with cutting-edge tech**:
  - React + Three.js for 3D rendering
  - React Three Fiber for declarative 3D
  - Framer Motion for smooth animations
  - 60 FPS performance optimized

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The animation will open automatically in your browser at `http://localhost:3000`

### Controls

- **Restart Button**: Click to replay the animation from the beginning
- **Progress Bar**: Visual indicator of animation timeline
- **Time Display**: Shows current time and scene

## Project Structure

```
src/
├── App.jsx                          # Main timeline controller
├── main.jsx                         # Entry point
├── hooks/
│   └── useAnimationTimeline.js     # Animation timing logic
├── components/
│   ├── GreenlandTerrain.jsx        # 3D Greenland geography
│   ├── DataCenter.jsx              # Data center building
│   ├── WindTurbine.jsx             # Animated wind turbine
│   ├── GeothermalPlant.jsx         # Geothermal energy plant
│   ├── FiberCable.jsx              # Network cables
│   ├── ParticleSystem.jsx          # Energy flow particles
│   └── TextOverlay.jsx             # 2D text on 3D scene
├── scenes/
│   ├── Scene1_EarthZoom.jsx        # Opening (0-5s)
│   ├── Scene2_GreenlandReveal.jsx  # Terrain reveal (5-10s)
│   ├── Scene3_EnergyRenewables.jsx # Energy sources (10-20s)
│   ├── Scene4_CoolingAdvantage.jsx # Cooling demo (20-28s)
│   ├── Scene5_InfrastructureBuild.jsx # Building (28-38s)
│   ├── Scene6_NetworkActivation.jsx   # Activation (38-42s)
│   └── Scene7_Closing.jsx          # Aurora finale (42-45s)
└── utils/
    └── exportInstructions.md       # Video export guide
```

## Animation Timeline

| Time | Scene | Description |
|------|-------|-------------|
| 0-5s | Earth Zoom | Rotate Earth, zoom into Arctic |
| 5-10s | Greenland Reveal | 3D terrain appears with text |
| 10-20s | Energy Sources | Renewable energy facilities emerge |
| 20-28s | Cooling Advantage | Temperature comparison, cold particles |
| 28-38s | Infrastructure Build | Data centers construct, cables connect |
| 38-42s | Network Activation | Everything lights up, data flows |
| 42-45s | Closing | Aurora Borealis, fade to black |

## Exporting Video/GIF

See [src/utils/exportInstructions.md](src/utils/exportInstructions.md) for detailed export instructions.

**Quick method:**
1. Run `npm run dev`
2. Use screen recording (Cmd+Shift+5 on macOS)
3. Record the full 45-second animation
4. Convert to GIF using https://ezgif.com/video-to-gif

## Customization

### Adjust Animation Duration

Edit `src/App.jsx`:
```javascript
const TOTAL_DURATION = 45 // Change to your desired length

const SCENES = [
  { name: 'Scene1_EarthZoom', start: 0, end: 5, component: Scene1_EarthZoom },
  // Adjust scene timings as needed
]
```

### Change Colors

Each scene and component has color properties you can modify:
- Energy particles: `color="#00ff88"`
- Data centers: `emissive="#1a4f8f"`
- Text overlays: `color="#ffffff"`

### Add More Infrastructure

In `Scene5_InfrastructureBuild.jsx`, add more data centers:
```jsx
<DataCenter
  position={[x, y, z]}
  scale={0.5}
  buildProgress={progress}
  active={true}
/>
```

## Performance Tips

- **Target 60 FPS** for smooth animation
- Keep browser window size reasonable (lower resolution = better FPS)
- Close other applications while recording
- Use Chrome or Edge for best WebGL performance

## Technologies Used

- **React 18** - UI framework
- **Three.js** - 3D graphics engine
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F
- **Framer Motion** - Animation library
- **Vite** - Build tool and dev server

## Troubleshooting

### Animation is choppy
- Close other browser tabs
- Lower your screen resolution
- Check GPU acceleration is enabled in browser settings

### Scenes not appearing
- Check browser console for errors
- Ensure all dependencies are installed (`npm install`)
- Try clearing cache and restarting dev server

### Text is not visible
- Text overlays use HTML, may need to adjust positioning
- Check that the scene is visible during the correct time range

## Future Enhancements

Potential additions:
- [ ] Sound effects and background music
- [ ] More detailed 3D models (imported GLTF files)
- [ ] Interactive mode (click to explore)
- [ ] Real geographic data for terrain
- [ ] More sophisticated particle effects
- [ ] Automated video export script

## License

This project is open source and available for educational and demonstration purposes.

## Credits

Created with Claude Code - showcasing the power of AI-assisted development for creating stunning visualizations!
