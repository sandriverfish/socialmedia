import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const GreenlandTerrain = ({ opacity = 1, scale = 1 }) => {
  const meshRef = useRef()

  // Create a simplified Greenland shape with elevated terrain
  const createGreenlandGeometry = () => {
    const shape = new THREE.Shape()

    // Simplified Greenland outline (approximation)
    shape.moveTo(-0.5, 1.5)
    shape.lineTo(-0.8, 1.2)
    shape.lineTo(-1.0, 0.8)
    shape.lineTo(-1.2, 0.2)
    shape.lineTo(-1.0, -0.5)
    shape.lineTo(-0.5, -1.2)
    shape.lineTo(0.2, -1.5)
    shape.lineTo(0.8, -1.2)
    shape.lineTo(1.0, -0.5)
    shape.lineTo(0.8, 0.2)
    shape.lineTo(0.5, 0.8)
    shape.lineTo(0.2, 1.3)
    shape.lineTo(-0.2, 1.5)
    shape.lineTo(-0.5, 1.5)

    const extrudeSettings = {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.1,
      bevelSegments: 3
    }

    return new THREE.ExtrudeGeometry(shape, extrudeSettings)
  }

  const geometry = createGreenlandGeometry()

  // Add some vertex displacement for terrain detail
  const positions = geometry.attributes.position.array
  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i]
    const y = positions[i + 1]
    // Add some noise for terrain variation
    const noise = Math.sin(x * 5) * Math.cos(y * 5) * 0.05
    positions[i + 2] += noise
  }
  geometry.attributes.position.needsUpdate = true
  geometry.computeVertexNormals()

  return (
    <mesh ref={meshRef} geometry={geometry} scale={scale}>
      <meshStandardMaterial
        color="#e8f4f8"
        transparent
        opacity={opacity}
        roughness={0.7}
        metalness={0.2}
        emissive="#b8d8e8"
        emissiveIntensity={0.1}
      />
    </mesh>
  )
}
