import React from 'react'
import { GreenlandPhysicalModel } from '../components/GreenlandPhysicalModel'
import { DataCenter } from '../components/DataCenter'
import { FiberCable } from '../components/FiberCable'
import { ParticleSystem } from '../components/ParticleSystem'
import { TextOverlay } from '../components/TextOverlay'

export const Scene6_NetworkActivation = ({ progress, visible }) => {
  if (!visible) return null

  const activationWave = progress
  const pulsateIntensity = 0.5 + Math.sin(progress * Math.PI * 4) * 0.5

  const dc1Pos = [-0.4, 0.1, 0.2]
  const dc2Pos = [0.3, 0.1, 0.3]
  const dc3Pos = [0, 0.1, -0.4]

  return (
    <group>
      <GreenlandPhysicalModel opacity={1} scale={0.8} />

      {/* All data centers fully active with pulsing */}
      <DataCenter position={dc1Pos} scale={0.5} buildProgress={1} active={true} />
      <DataCenter position={dc2Pos} scale={0.5} buildProgress={1} active={true} />
      <DataCenter position={dc3Pos} scale={0.5} buildProgress={1} active={true} />

      {/* Local network cables */}
      <FiberCable
        start={dc1Pos}
        end={dc2Pos}
        color="#00ff88"
        opacity={1}
        animated={true}
      />
      <FiberCable
        start={dc2Pos}
        end={dc3Pos}
        color="#00ff88"
        opacity={1}
        animated={true}
      />
      <FiberCable
        start={dc3Pos}
        end={dc1Pos}
        color="#00ff88"
        opacity={1}
        animated={true}
      />

      {/* Undersea cables */}
      <FiberCable
        start={dc1Pos}
        end={[-1.5, 0, 0.5]}
        color="#00aaff"
        opacity={1}
        animated={true}
      />
      <FiberCable
        start={dc2Pos}
        end={[1.5, 0, 0.3]}
        color="#00aaff"
        opacity={1}
        animated={true}
      />

      {/* Intense data flow particles */}
      <ParticleSystem
        count={100}
        color="#00ffff"
        size={0.05}
        speed={0.8}
        start={dc1Pos}
        end={dc2Pos}
        opacity={1}
      />
      <ParticleSystem
        count={100}
        color="#00ffff"
        size={0.05}
        speed={0.8}
        start={dc2Pos}
        end={dc3Pos}
        opacity={1}
      />
      <ParticleSystem
        count={100}
        color="#00ffff"
        size={0.05}
        speed={0.8}
        start={dc3Pos}
        end={dc1Pos}
        opacity={1}
      />

      {/* Satellite beams */}
      {progress > 0.3 && (
        <>
          <mesh position={[...dc1Pos, dc1Pos[1] + 0.3, dc1Pos[2]]} rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.15, 1.5, 8, 1, true]} />
            <meshBasicMaterial
              color="#00ddff"
              transparent
              opacity={Math.min((progress - 0.3) * 2, 0.3)}
              side={2}
              blending={2}
            />
          </mesh>
          <mesh position={[...dc2Pos, dc2Pos[1] + 0.3, dc2Pos[2]]} rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.15, 1.5, 8, 1, true]} />
            <meshBasicMaterial
              color="#00ddff"
              transparent
              opacity={Math.min((progress - 0.3) * 2, 0.3)}
              side={2}
              blending={2}
            />
          </mesh>
        </>
      )}

      {/* Global connection lines appearing */}
      {progress > 0.5 && (
        <>
          {/* Connection to major cities (represented as glowing endpoints) */}
          {[
            [-1.5, 0, 0.5],
            [1.5, 0, 0.3],
            [-1.2, 0, -0.8],
            [1.3, 0, -0.6]
          ].map((pos, i) => (
            <group key={i}>
              <mesh position={pos}>
                <sphereGeometry args={[0.08, 16, 16]} />
                <meshStandardMaterial
                  color="#ffaa00"
                  emissive="#ffaa00"
                  emissiveIntensity={pulsateIntensity * 2}
                />
              </mesh>
              <pointLight
                position={pos}
                color="#ffaa00"
                intensity={pulsateIntensity * 2}
                distance={1}
              />
            </group>
          ))}
        </>
      )}

      {/* Main text */}
      {progress > 0.4 && (
        <TextOverlay
          position={[0, 1.8, 0]}
          opacity={Math.min((progress - 0.4) * 2, 1)}
          fontSize="2.2rem"
          color="#00ffff"
        >
          Powering AI. Protecting the Planet.
        </TextOverlay>
      )}

      {/* Network status indicators */}
      {progress > 0.6 && (
        <>
          <TextOverlay
            position={[-1.2, 0.3, 0]}
            fontSize="0.9rem"
            color="#00ff88"
            opacity={Math.min((progress - 0.6) * 2.5, 1)}
          >
            Network: Active
          </TextOverlay>
          <TextOverlay
            position={[1.2, 0.3, 0]}
            fontSize="0.9rem"
            color="#00ff88"
            opacity={Math.min((progress - 0.6) * 2.5, 1)}
          >
            AI Online
          </TextOverlay>
        </>
      )}

      {/* Enhanced lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <pointLight
        position={[0, 2, 0]}
        color="#00ffff"
        intensity={pulsateIntensity * 2}
        distance={4}
      />
    </group>
  )
}
