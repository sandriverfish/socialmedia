import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Stars } from '@react-three/drei'
import * as THREE from 'three'

export const Scene1_EarthZoom = ({ progress, visible }) => {
  const earthRef = useRef()
  const auroraRef = useRef()

  useFrame((state) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.001
    }
    if (auroraRef.current && visible) {
      auroraRef.current.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.2
    }
  })

  if (!visible) return null

  // Camera position based on progress (zooming in)
  const cameraZ = THREE.MathUtils.lerp(8, 3, progress)
  const earthScale = THREE.MathUtils.lerp(1, 1.5, progress)

  return (
    <group position={[0, 0, -cameraZ]}>
      {/* Stars background */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      {/* Earth */}
      <Sphere ref={earthRef} args={[1, 64, 64]} scale={earthScale}>
        <meshStandardMaterial
          color="#1a4d8f"
          emissive="#0a2d5f"
          emissiveIntensity={0.2}
          roughness={0.8}
          metalness={0.1}
        />
      </Sphere>

      {/* Continents (simplified bright areas) */}
      <Sphere args={[1.01, 32, 32]} scale={earthScale}>
        <meshStandardMaterial
          color="#2a7f2f"
          transparent
          opacity={0.6}
          roughness={0.9}
        />
      </Sphere>

      {/* Ice caps */}
      <Sphere args={[1.02, 16, 16]} scale={[earthScale, earthScale * 0.3, earthScale]} position={[0, 0.85, 0]}>
        <meshStandardMaterial color="#ffffff" transparent opacity={0.8} />
      </Sphere>
      <Sphere args={[1.02, 16, 16]} scale={[earthScale, earthScale * 0.3, earthScale]} position={[0, -0.85, 0]}>
        <meshStandardMaterial color="#ffffff" transparent opacity={0.8} />
      </Sphere>

      {/* Aurora effect near north pole */}
      <mesh
        ref={auroraRef}
        position={[0, 1.2 * earthScale, 0.5]}
        rotation={[0.5, 0, 0]}
      >
        <planeGeometry args={[2, 0.5]} />
        <meshBasicMaterial
          color="#00ffaa"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Atmosphere glow */}
      <Sphere args={[1.15, 32, 32]} scale={earthScale}>
        <meshBasicMaterial
          color="#4a9eff"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 3, 5]} intensity={1.5} color="#ffffff" />
    </group>
  )
}
