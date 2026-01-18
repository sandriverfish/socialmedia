import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Realistic Greenland Terrain Model
 * Based on physical model reference image showing:
 * - Accurate Greenland shape with coastal indentations
 * - Central ice sheet (white/light blue)
 * - Coastal ice-free areas (darker)
 * - Layered terrain showing elevation
 */
export const GreenlandTerrainRealistic = ({ opacity = 1, scale = 1 }) => {
  const meshRef = useRef()
  const iceSheetRef = useRef()

  // Create more accurate Greenland outline based on the physical model
  const createRealisticGreenlandShape = () => {
    const shape = new THREE.Shape()

    // Starting from north, going clockwise around Greenland
    // North point
    shape.moveTo(0, 1.8)

    // Northeast coast (Peary Land area)
    shape.lineTo(0.3, 1.7)
    shape.lineTo(0.5, 1.5)

    // East coast (deep fjords)
    shape.lineTo(0.6, 1.2)
    shape.quadraticCurveTo(0.7, 1.0, 0.65, 0.7)
    shape.lineTo(0.7, 0.4)
    shape.quadraticCurveTo(0.75, 0.1, 0.7, -0.2)
    shape.lineTo(0.65, -0.5)

    // Southeast (Ammassalik area with fjords)
    shape.quadraticCurveTo(0.6, -0.8, 0.5, -1.0)
    shape.lineTo(0.4, -1.2)

    // South tip (Cape Farewell)
    shape.quadraticCurveTo(0.2, -1.4, 0, -1.45)
    shape.quadraticCurveTo(-0.2, -1.4, -0.3, -1.3)

    // Southwest coast
    shape.lineTo(-0.5, -1.1)
    shape.quadraticCurveTo(-0.65, -0.9, -0.7, -0.6)

    // West coast (smoother than east)
    shape.lineTo(-0.75, -0.3)
    shape.lineTo(-0.8, 0)
    shape.quadraticCurveTo(-0.85, 0.3, -0.8, 0.6)

    // Northwest (Melville Bay area)
    shape.lineTo(-0.75, 0.9)
    shape.quadraticCurveTo(-0.7, 1.2, -0.6, 1.4)

    // North Greenland (Thule area)
    shape.lineTo(-0.4, 1.6)
    shape.quadraticCurveTo(-0.2, 1.75, 0, 1.8)

    return shape
  }

  // Create base terrain with layered effect (like the physical model)
  const createLayeredTerrain = () => {
    const shape = createRealisticGreenlandShape()

    const extrudeSettings = {
      depth: 0.4,
      bevelEnabled: true,
      bevelThickness: 0.15,
      bevelSize: 0.1,
      bevelSegments: 5,
      steps: 3
    }

    return new THREE.ExtrudeGeometry(shape, extrudeSettings)
  }

  // Create ice sheet (central plateau)
  const createIceSheet = () => {
    const iceShape = new THREE.Shape()

    // Ice sheet is smaller than landmass, centered
    iceShape.moveTo(0, 1.3)
    iceShape.quadraticCurveTo(0.4, 1.2, 0.5, 0.8)
    iceShape.quadraticCurveTo(0.55, 0.3, 0.5, -0.2)
    iceShape.quadraticCurveTo(0.4, -0.7, 0.2, -1.0)
    iceShape.quadraticCurveTo(0, -1.1, -0.2, -1.0)
    iceShape.quadraticCurveTo(-0.4, -0.7, -0.5, -0.2)
    iceShape.quadraticCurveTo(-0.55, 0.3, -0.5, 0.8)
    iceShape.quadraticCurveTo(-0.4, 1.2, 0, 1.3)

    const extrudeSettings = {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.08,
      bevelSegments: 3
    }

    return new THREE.ExtrudeGeometry(iceShape, extrudeSettings)
  }

  const terrainGeometry = useMemo(() => {
    const geom = createLayeredTerrain()

    // Add subtle noise for terrain variation
    const positions = geom.attributes.position.array
    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i]
      const y = positions[i + 1]
      const z = positions[i + 2]

      // Add more variation to simulate fjords and valleys
      const noise = Math.sin(x * 8) * Math.cos(y * 8) * 0.03
      const radialNoise = Math.sin(Math.sqrt(x * x + y * y) * 10) * 0.02

      positions[i + 2] = z + noise + radialNoise
    }

    geom.attributes.position.needsUpdate = true
    geom.computeVertexNormals()

    return geom
  }, [])

  const iceSheetGeometry = useMemo(() => createIceSheet(), [])

  useFrame((state) => {
    // Subtle rotation or animation if needed
    if (meshRef.current) {
      // Optional: very subtle breathing effect
      const breathe = Math.sin(state.clock.elapsedTime * 0.5) * 0.01
      meshRef.current.scale.y = 1 + breathe
    }
  })

  return (
    <group scale={scale}>
      {/* Base terrain (coastal areas - darker brown/rock) */}
      <mesh
        ref={meshRef}
        geometry={terrainGeometry}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          color="#4a3f35"
          transparent
          opacity={opacity}
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {/* Ice sheet (central white/light blue area) */}
      <mesh
        ref={iceSheetRef}
        geometry={iceSheetGeometry}
        position={[0, 0, 0.4]}
      >
        <meshStandardMaterial
          color="#f0f8ff"
          transparent
          opacity={opacity}
          roughness={0.4}
          metalness={0.3}
          emissive="#e8f4f8"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Ice cap highlights (glaciers) */}
      <mesh
        geometry={iceSheetGeometry}
        position={[0, 0, 0.5]}
        scale={0.9}
      >
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={opacity * 0.7}
          roughness={0.3}
          metalness={0.4}
          emissive="#ffffff"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Coastal ice (turquoise areas like in the model) */}
      {[
        { pos: [0.5, 0.8, 0.35], scale: 0.15 },
        { pos: [-0.5, 0.6, 0.35], scale: 0.12 },
        { pos: [0.4, -0.5, 0.35], scale: 0.1 },
        { pos: [-0.4, -0.4, 0.35], scale: 0.11 }
      ].map((ice, i) => (
        <mesh key={i} position={ice.pos}>
          <sphereGeometry args={[ice.scale, 16, 16]} />
          <meshStandardMaterial
            color="#5dd9c1"
            transparent
            opacity={opacity * 0.6}
            roughness={0.5}
            metalness={0.2}
          />
        </mesh>
      ))}
    </group>
  )
}
