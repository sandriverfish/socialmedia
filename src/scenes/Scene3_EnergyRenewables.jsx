import React from 'react'
import { GreenlandPhysicalModel } from '../components/GreenlandPhysicalModel'
import { WindTurbine } from '../components/WindTurbine'
import { GeothermalPlant } from '../components/GeothermalPlant'
import { TextOverlay } from '../components/TextOverlay'

export const Scene3_EnergyRenewables = ({ progress, visible }) => {
  if (!visible) return null

  // Stagger the appearance of different energy sources
  const geothermalProgress = Math.max(0, (progress - 0.1) * 2)
  const windProgress = Math.max(0, (progress - 0.3) * 2)
  const hydroProgress = Math.max(0, (progress - 0.5) * 2)

  return (
    <group>
      <GreenlandPhysicalModel opacity={1} scale={0.8} />

      {/* Geothermal plants */}
      {geothermalProgress > 0 && (
        <>
          <GeothermalPlant
            position={[-0.4, 0.1, 0.3]}
            scale={Math.min(geothermalProgress, 1) * 0.15}
          />
          <GeothermalPlant
            position={[0.3, 0.1, -0.2]}
            scale={Math.min(geothermalProgress, 1) * 0.15}
          />
        </>
      )}

      {/* Wind turbines */}
      {windProgress > 0 && (
        <>
          <WindTurbine
            position={[-0.6, 0.1, -0.4]}
            scale={Math.min(windProgress, 1) * 0.2}
            rotationSpeed={2}
          />
          <WindTurbine
            position={[-0.5, 0.1, 0.6]}
            scale={Math.min(windProgress, 1) * 0.2}
            rotationSpeed={2.2}
          />
          <WindTurbine
            position={[0.6, 0.1, 0.4]}
            scale={Math.min(windProgress, 1) * 0.2}
            rotationSpeed={1.8}
          />
        </>
      )}

      {/* Hydroelectric (represented by glowing areas) */}
      {hydroProgress > 0 && (
        <>
          <mesh position={[0.5, 0.15, -0.5]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial
              color="#0088ff"
              emissive="#0088ff"
              emissiveIntensity={Math.min(hydroProgress, 1) * 0.8}
              transparent
              opacity={Math.min(hydroProgress, 1) * 0.6}
            />
          </mesh>
          <pointLight
            position={[0.5, 0.15, -0.5]}
            color="#0088ff"
            intensity={Math.min(hydroProgress, 1) * 2}
            distance={1}
          />
        </>
      )}

      {/* Text overlay */}
      {progress > 0.6 && (
        <TextOverlay
          position={[0, 2, 0]}
          opacity={(progress - 0.6) * 2.5}
          fontSize="2.2rem"
          color="#00ff88"
        >
          100% Renewable Energy - Powered by Nature
        </TextOverlay>
      )}

      {/* Energy indicators */}
      {progress > 0.7 && (
        <>
          <TextOverlay
            position={[-0.4, 0.5, 0.3]}
            opacity={(progress - 0.7) * 3}
            fontSize="1rem"
            color="#ffaa00"
          >
            Geothermal
          </TextOverlay>
          <TextOverlay
            position={[-0.6, 0.5, -0.4]}
            opacity={(progress - 0.7) * 3}
            fontSize="1rem"
            color="#00ddff"
          >
            Wind
          </TextOverlay>
        </>
      )}

      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
    </group>
  )
}
