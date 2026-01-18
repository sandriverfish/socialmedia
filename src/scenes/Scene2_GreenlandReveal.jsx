import React from 'react'
import { GreenlandPhysicalModel } from '../components/GreenlandPhysicalModel'
import { TextOverlay } from '../components/TextOverlay'

export const Scene2_GreenlandReveal = ({ progress, visible }) => {
  if (!visible) return null

  const opacity = Math.min(progress * 2, 1)
  const terrainScale = progress * 0.8

  return (
    <group>
      <GreenlandPhysicalModel opacity={opacity} scale={terrainScale * 0.6} showAs3D={true} />

      {/* Text appears in second half */}
      {progress > 0.5 && (
        <TextOverlay
          position={[0, 2, 0]}
          opacity={(progress - 0.5) * 2}
          fontSize="2.5rem"
        >
          Greenland: The Future of Sustainable AI
        </TextOverlay>
      )}

      {/* Lighting for terrain */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <directionalLight position={[-5, 3, -5]} intensity={0.5} color="#b8d8ff" />
      <hemisphereLight intensity={0.3} groundColor="#e8f4f8" />
    </group>
  )
}
