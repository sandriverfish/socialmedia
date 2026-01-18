import React from 'react'
import { GreenlandPhysicalModel } from '../components/GreenlandPhysicalModel'
import { DataCenter } from '../components/DataCenter'
import { FiberCable } from '../components/FiberCable'
import { ParticleSystem } from '../components/ParticleSystem'
import { TextOverlay } from '../components/TextOverlay'

export const Scene5_InfrastructureBuild = ({ progress, visible }) => {
  if (!visible) return null

  // Stagger construction phases
  const dc1Progress = Math.min(progress * 1.5, 1)
  const dc2Progress = Math.max(0, Math.min((progress - 0.2) * 1.5, 1))
  const dc3Progress = Math.max(0, Math.min((progress - 0.4) * 1.5, 1))
  const cablesProgress = Math.max(0, (progress - 0.5) * 2)
  const particlesProgress = Math.max(0, (progress - 0.6) * 2)

  const dc1Pos = [-0.4, 0.1, 0.2]
  const dc2Pos = [0.3, 0.1, 0.3]
  const dc3Pos = [0, 0.1, -0.4]

  return (
    <group>
      <GreenlandPhysicalModel opacity={1} scale={0.8} />

      {/* Data centers being built */}
      {dc1Progress > 0 && (
        <DataCenter
          position={dc1Pos}
          scale={0.5}
          buildProgress={dc1Progress}
          active={dc1Progress >= 1}
        />
      )}

      {dc2Progress > 0 && (
        <DataCenter
          position={dc2Pos}
          scale={0.5}
          buildProgress={dc2Progress}
          active={dc2Progress >= 1}
        />
      )}

      {dc3Progress > 0 && (
        <DataCenter
          position={dc3Pos}
          scale={0.5}
          buildProgress={dc3Progress}
          active={dc3Progress >= 1}
        />
      )}

      {/* Fiber optic cables connecting data centers */}
      {cablesProgress > 0 && (
        <>
          <FiberCable
            start={dc1Pos}
            end={dc2Pos}
            color="#00ff88"
            opacity={Math.min(cablesProgress, 1)}
            animated={true}
          />
          <FiberCable
            start={dc2Pos}
            end={dc3Pos}
            color="#00ff88"
            opacity={Math.min(cablesProgress, 1)}
            animated={true}
          />
          <FiberCable
            start={dc3Pos}
            end={dc1Pos}
            color="#00ff88"
            opacity={Math.min(cablesProgress, 1)}
            animated={true}
          />
        </>
      )}

      {/* Undersea cables extending outward */}
      {cablesProgress > 0.5 && (
        <>
          {/* To North America */}
          <FiberCable
            start={[-0.4, 0.1, 0.2]}
            end={[-1.5, 0, 0.5]}
            color="#00aaff"
            opacity={Math.min((cablesProgress - 0.5) * 2, 1)}
            animated={true}
          />
          {/* To Europe */}
          <FiberCable
            start={[0.3, 0.1, 0.3]}
            end={[1.5, 0, 0.3]}
            color="#00aaff"
            opacity={Math.min((cablesProgress - 0.5) * 2, 1)}
            animated={true}
          />
        </>
      )}

      {/* Energy particles flowing */}
      {particlesProgress > 0 && (
        <>
          <ParticleSystem
            count={50}
            color="#00ff88"
            size={0.04}
            speed={0.3}
            start={dc1Pos}
            end={dc2Pos}
            opacity={Math.min(particlesProgress, 1)}
          />
          <ParticleSystem
            count={50}
            color="#00ff88"
            size={0.04}
            speed={0.3}
            start={dc2Pos}
            end={dc3Pos}
            opacity={Math.min(particlesProgress, 1)}
          />
        </>
      )}

      {/* Text overlay */}
      {progress > 0.6 && (
        <TextOverlay
          position={[0, 1.8, 0]}
          opacity={(progress - 0.6) * 2.5}
          fontSize="2.2rem"
          color="#00ff88"
        >
          AI Infrastructure Meets Arctic Innovation
        </TextOverlay>
      )}

      {/* Construction indicators */}
      {progress > 0.7 && (
        <>
          {dc1Progress >= 1 && (
            <TextOverlay
              position={[-0.4, 0.6, 0.2]}
              fontSize="0.8rem"
              color="#00aaff"
              opacity={Math.min((progress - 0.7) * 3, 1)}
            >
              Data Center 1
            </TextOverlay>
          )}
          {dc2Progress >= 1 && (
            <TextOverlay
              position={[0.3, 0.6, 0.3]}
              fontSize="0.8rem"
              color="#00aaff"
              opacity={Math.min((progress - 0.7) * 3, 1)}
            >
              Data Center 2
            </TextOverlay>
          )}
        </>
      )}

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[0, 2, 0]} color="#00ff88" intensity={0.5} distance={3} />
    </group>
  )
}
