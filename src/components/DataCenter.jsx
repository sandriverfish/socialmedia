import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const DataCenter = ({ position = [0, 0, 0], scale = 1, buildProgress = 1, active = false }) => {
  const glowRef = useRef()

  useFrame((state) => {
    if (glowRef.current && active) {
      glowRef.current.intensity = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.3
    }
  })

  const currentScale = buildProgress * scale

  return (
    <group position={position} scale={currentScale}>
      {/* Foundation */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.4, 0.04, 0.3]} />
        <meshStandardMaterial color="#555555" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Main building */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.35, 0.3, 0.25]} />
        <meshStandardMaterial
          color="#2a3f5f"
          metalness={0.6}
          roughness={0.3}
          emissive={active ? "#1a4f8f" : "#000000"}
          emissiveIntensity={active ? 0.3 : 0}
        />
      </mesh>

      {/* Windows/server racks (glowing) */}
      {active && (
        <>
          <mesh position={[0, 0.2, 0.126]}>
            <boxGeometry args={[0.3, 0.25, 0.01]} />
            <meshStandardMaterial
              color="#00aaff"
              emissive="#00aaff"
              emissiveIntensity={0.8}
              transparent
              opacity={0.6}
            />
          </mesh>
          <pointLight
            ref={glowRef}
            position={[0, 0.2, 0.2]}
            color="#00aaff"
            intensity={1}
            distance={1.5}
          />
        </>
      )}

      {/* Cooling units on roof */}
      {[-0.1, 0.1].map((x, i) => (
        <mesh key={i} position={[x, 0.37, 0]}>
          <boxGeometry args={[0.08, 0.04, 0.08]} />
          <meshStandardMaterial color="#777777" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {/* Antenna */}
      <mesh position={[0.12, 0.45, 0.08]}>
        <cylinderGeometry args={[0.01, 0.01, 0.15, 6]} />
        <meshStandardMaterial color="#cccccc" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  )
}
