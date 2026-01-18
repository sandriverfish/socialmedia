import React, { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import { useAnimationTimeline } from './hooks/useAnimationTimeline'

// Import all scenes
import { Scene1_EarthZoom } from './scenes/Scene1_EarthZoom'
import { Scene2_GreenlandReveal } from './scenes/Scene2_GreenlandReveal'
import { Scene3_EnergyRenewables } from './scenes/Scene3_EnergyRenewables'
import { Scene4_CoolingAdvantage } from './scenes/Scene4_CoolingAdvantage'
import { Scene5_InfrastructureBuild } from './scenes/Scene5_InfrastructureBuild'
import { Scene6_NetworkActivation } from './scenes/Scene6_NetworkActivation'
import { Scene7_Closing } from './scenes/Scene7_Closing'

// Scene timing configuration (in seconds)
const SCENES = [
  { name: 'Scene1_EarthZoom', start: 0, end: 5, component: Scene1_EarthZoom },
  { name: 'Scene2_GreenlandReveal', start: 5, end: 10, component: Scene2_GreenlandReveal },
  { name: 'Scene3_EnergyRenewables', start: 10, end: 20, component: Scene3_EnergyRenewables },
  { name: 'Scene4_CoolingAdvantage', start: 20, end: 28, component: Scene4_CoolingAdvantage },
  { name: 'Scene5_InfrastructureBuild', start: 28, end: 38, component: Scene5_InfrastructureBuild },
  { name: 'Scene6_NetworkActivation', start: 38, end: 42, component: Scene6_NetworkActivation },
  { name: 'Scene7_Closing', start: 42, end: 45, component: Scene7_Closing }
]

const TOTAL_DURATION = 45

function AnimationController() {
  const { time, reset, getProgress, inRange } = useAnimationTimeline(TOTAL_DURATION)

  return (
    <>
      {/* Controls overlay */}
      <div
        style={{
          position: 'absolute',
          top: 20,
          left: 20,
          zIndex: 1000,
          color: 'white',
          fontFamily: 'monospace',
          background: 'rgba(0, 0, 0, 0.6)',
          padding: '10px 15px',
          borderRadius: '8px',
          fontSize: '14px'
        }}
      >
        <div>Time: {time.toFixed(1)}s / {TOTAL_DURATION}s</div>
        <div style={{ marginTop: '5px' }}>
          Current Scene:{' '}
          {SCENES.find((s) => inRange(s.start, s.end))?.name || 'Complete'}
        </div>
        <button
          onClick={reset}
          style={{
            marginTop: '10px',
            padding: '5px 15px',
            background: '#00aaff',
            border: 'none',
            borderRadius: '4px',
            color: 'white',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Restart
        </button>
      </div>

      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 20,
          left: '10%',
          right: '10%',
          height: '4px',
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: '2px',
          zIndex: 1000
        }}
      >
        <div
          style={{
            width: `${(time / TOTAL_DURATION) * 100}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #00aaff, #00ffaa)',
            borderRadius: '2px',
            transition: 'width 0.1s linear'
          }}
        />
      </div>

      {/* 3D Canvas */}
      <Canvas
        style={{ background: '#000' }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={60} />

        {/* Render scenes based on timeline */}
        {SCENES.map((scene) => {
          const SceneComponent = scene.component
          const visible = inRange(scene.start, scene.end)
          const progress = getProgress(scene.start, scene.end)

          return (
            <SceneComponent
              key={scene.name}
              progress={progress}
              visible={visible}
              time={time}
            />
          )
        })}

        {/* Global ambient effects */}
        <fog attach="fog" args={['#000', 5, 20]} />
      </Canvas>
    </>
  )
}

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <AnimationController />
    </div>
  )
}
