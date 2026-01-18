import React, { useRef, useMemo } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'
import * as THREE from 'three'
import greenlandImage from '../assets/greenland-reference.png'

/**
 * Greenland Model using the actual Gemini-generated image
 * Displays the physical 3D model image directly in the scene
 */
export const GreenlandImageModel = ({
  opacity = 1,
  scale = 1,
  rotation = [0, 0, 0],
  tilt = -0.3 // Tilt to show 3D perspective
}) => {
  const meshRef = useRef()

  // Load the texture
  const texture = useLoader(TextureLoader, greenlandImage)

  // Set texture properties for better quality
  useMemo(() => {
    texture.minFilter = THREE.LinearFilter
    texture.magFilter = THREE.LinearFilter
    texture.generateMipmaps = true
  }, [texture])

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02
    }
  })

  // Calculate aspect ratio from image
  const aspectRatio = texture.image ? texture.image.width / texture.image.height : 1.5

  return (
    <group scale={scale}>
      {/* Main image plane showing the physical model */}
      <mesh
        ref={meshRef}
        rotation={[tilt, ...rotation.slice(1)]}
        position={[0, 0, 0]}
      >
        <planeGeometry args={[aspectRatio * 3, 3]} />
        <meshBasicMaterial
          map={texture}
          transparent
          opacity={opacity}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>

      {/* Add subtle glow effect behind the model */}
      <mesh
        rotation={[tilt, ...rotation.slice(1)]}
        position={[0, 0, -0.1]}
        scale={1.05}
      >
        <planeGeometry args={[aspectRatio * 3, 3]} />
        <meshBasicMaterial
          color="#88ccff"
          transparent
          opacity={opacity * 0.2}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Rim lighting effect */}
      <pointLight
        position={[2, 1, 2]}
        color="#ffffff"
        intensity={0.5}
        distance={5}
      />
      <pointLight
        position={[-2, 1, 2]}
        color="#aaddff"
        intensity={0.3}
        distance={5}
      />
    </group>
  )
}
