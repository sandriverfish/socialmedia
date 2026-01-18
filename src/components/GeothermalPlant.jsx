import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const GeothermalPlant = ({ position = [0, 0, 0], scale = 1 }) => {
  const steamRef = useRef()

  useFrame((state) => {
    if (steamRef.current) {
      steamRef.current.position.y = 0.4 + Math.sin(state.clock.elapsedTime * 2) * 0.05
      steamRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3) * 0.1)
    }
  })

  return (
    <group position={position} scale={scale}>
      {/* Base platform */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
        <meshStandardMaterial color="#666666" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Main structure */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#888888" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Pipes */}
      {[-0.08, 0.08].map((x, i) => (
        <mesh key={i} position={[x, 0.15, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
          <meshStandardMaterial color="#999999" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}

      {/* Steam effect */}
      <mesh ref={steamRef} position={[0, 0.4, 0]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.3}
          emissive="#ffffff"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Glow effect */}
      <pointLight position={[0, 0.2, 0]} color="#ff6600" intensity={0.5} distance={1} />
    </group>
  )
}
