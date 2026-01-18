import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { GreenlandPhysicalModel } from '../components/GreenlandPhysicalModel'
import { DataCenter } from '../components/DataCenter'
import { TextOverlay } from '../components/TextOverlay'
import * as THREE from 'three'

export const Scene4_CoolingAdvantage = ({ progress, visible }) => {
  const coldParticlesRef = useRef()
  const heatParticlesRef = useRef()

  useFrame((state, delta) => {
    // Animate cold air particles
    if (coldParticlesRef.current) {
      const positions = coldParticlesRef.current.geometry.attributes.position.array
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] -= delta * 0.2
        if (positions[i + 1] < -0.5) {
          positions[i + 1] = 0.5
        }
      }
      coldParticlesRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  if (!visible) return null

  const dataCenterProgress = Math.min(progress * 2, 1)
  const particlesProgress = Math.max(0, (progress - 0.4) * 2)

  // Create cold particle system
  const createParticles = (count, color) => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const colorObj = new THREE.Color(color)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 0.8
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.6

      colors[i * 3] = colorObj.r
      colors[i * 3 + 1] = colorObj.g
      colors[i * 3 + 2] = colorObj.b
    }

    return { positions, colors }
  }

  const coldParticles = createParticles(200, '#aaddff')

  return (
    <group>
      <GreenlandPhysicalModel opacity={1} scale={0.8} />

      {/* Data center emerging */}
      {dataCenterProgress > 0 && (
        <DataCenter
          position={[0, 0.1, 0]}
          scale={0.5}
          buildProgress={dataCenterProgress}
          active={false}
        />
      )}

      {/* Cold air particles */}
      {particlesProgress > 0 && (
        <points ref={coldParticlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={200}
              array={coldParticles.positions}
              itemSize={3}
            />
            <bufferAttribute
              attach="attributes-color"
              count={200}
              array={coldParticles.colors}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.03}
            vertexColors
            transparent
            opacity={particlesProgress * 0.6}
            sizeAttenuation
            blending={THREE.AdditiveBlending}
          />
        </points>
      )}

      {/* Temperature comparison visualization */}
      {progress > 0.3 && (
        <>
          {/* Greenland thermometer (cold) */}
          <group position={[-1.2, 0.5, 0]}>
            <mesh position={[0, 0, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 0.6, 16]} />
              <meshStandardMaterial color="#4488ff" />
            </mesh>
            <mesh position={[0, -0.35, 0]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial
                color="#0044ff"
                emissive="#0044ff"
                emissiveIntensity={0.5}
              />
            </mesh>
            <TextOverlay
              position={[0, -0.6, 0]}
              fontSize="1.2rem"
              color="#4488ff"
              opacity={Math.min((progress - 0.3) * 2, 1)}
            >
              -10°C
            </TextOverlay>
          </group>

          {/* Traditional location thermometer (hot) */}
          <group position={[1.2, 0.5, 0]}>
            <mesh position={[0, 0.2, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 0.6, 16]} />
              <meshStandardMaterial color="#ff4444" />
            </mesh>
            <mesh position={[0, -0.15, 0]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial
                color="#ff0000"
                emissive="#ff0000"
                emissiveIntensity={0.8}
              />
            </mesh>
            <TextOverlay
              position={[0, -0.6, 0]}
              fontSize="1.2rem"
              color="#ff4444"
              opacity={Math.min((progress - 0.3) * 2, 1)}
            >
              +30°C
            </TextOverlay>
          </group>
        </>
      )}

      {/* Main text */}
      {progress > 0.5 && (
        <TextOverlay
          position={[0, 1.8, 0]}
          opacity={(progress - 0.5) * 2}
          fontSize="2.2rem"
          color="#4488ff"
        >
          Natural Cooling = 90% Energy Savings
        </TextOverlay>
      )}

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
    </group>
  )
}
