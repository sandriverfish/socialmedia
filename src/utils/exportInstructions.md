# Video Export Instructions

Since browser-based video capture requires additional dependencies and can be complex, here are the recommended approaches for exporting your animation:

## Method 1: Screen Recording (Easiest)

1. Run the development server: `npm run dev`
2. Open the animation in your browser
3. Use built-in screen recording:
   - **macOS**: Press `Cmd + Shift + 5` to open Screenshot toolbar, select "Record Selected Portion"
   - **Windows**: Press `Win + G` to open Game Bar, click "Capture"
   - **Linux**: Use `SimpleScreenRecorder` or `OBS Studio`

4. Start recording, click "Restart" button in the animation
5. Let the full 45-second animation play
6. Stop recording

## Method 2: OBS Studio (Best Quality)

1. Download and install [OBS Studio](https://obsproject.com/)
2. Create a new scene with "Window Capture" or "Browser Source"
3. Set canvas resolution to 1920x1080
4. Configure video settings:
   - Output: Recording Quality = "High Quality, Medium File Size"
   - Video: FPS = 60
5. Start recording, run animation, stop when complete

## Method 3: Browser Extension

1. Install a Chrome extension like "Loom" or "Screencastify"
2. Run `npm run dev`
3. Use extension to record the browser tab
4. Download the video file

## Converting to GIF

After you have an MP4 video, convert to GIF using:

### Using FFmpeg (command line):
```bash
ffmpeg -i greenland-ai.mp4 -vf "fps=30,scale=1920:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" -loop 0 greenland-ai.gif
```

### Using Online Tools:
- https://ezgif.com/video-to-gif (free, no installation)
- https://cloudconvert.com/mp4-to-gif

## Method 4: Programmatic Export (Advanced)

If you want automated export, you can:

1. Install Puppeteer:
```bash
npm install --save-dev puppeteer
```

2. Create an export script that:
   - Launches headless Chrome
   - Navigates to your animation
   - Uses `page.screenshot()` to capture each frame
   - Compiles frames into video using FFmpeg

This is more complex but allows for fully automated exports. Let me know if you need help implementing this!

## Recommended Export Settings

- **Resolution**: 1920x1080 (Full HD)
- **Frame Rate**: 60 FPS (for smooth motion)
- **Format**: MP4 (H.264 codec) for video
- **GIF Settings**:
  - FPS: 30 (to reduce file size)
  - Colors: 256
  - Dithering: Floyd-Steinberg
  - Loop: Infinite

## Tips for Best Results

1. **Close other applications** to ensure smooth 60fps playback
2. **Use a high-performance GPU** for WebGL rendering
3. **Record in fullscreen** mode for best quality
4. **Wait for the animation to load** before starting recording
5. **Let it play through once** before recording to ensure smooth playback
