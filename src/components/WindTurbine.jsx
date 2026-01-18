import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const WindTurbine = ({ position = [0, 0, 0], scale = 1, rotationSpeed = 2 }) => {
  const bladesRef = useRef()

  useFrame((state, delta) => {
    if (bladesRef.current) {
      bladesRef.current.rotation.z += delta * rotationSpeed
    }
  })

  return (
    <group position={position} scale={scale}>
      {/* Tower */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.03, 0.05, 0.6, 8]} />
        <meshStandardMaterial color="#cccccc" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Nacelle (housing) */}
      <mesh position={[0, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.05, 0.15, 4, 8]} />
        <meshStandardMaterial color="#e0e0e0" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Blades */}
      <group ref={bladesRef} position={[0, 0.6, 0.08]}>
        {[0, 1, 2].map((i) => (
          <mesh
            key={i}
            rotation={[0, 0, (i * Math.PI * 2) / 3]}
            position={[0, 0, 0]}
          >
            <boxGeometry args={[0.01, 0.25, 0.05]} />
            <meshStandardMaterial color="#f0f0f0" metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
        {/* Hub */}
        <mesh>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#d0d0d0" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  )
}
