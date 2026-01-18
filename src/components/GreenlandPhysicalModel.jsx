import React, { useRef, useMemo } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'
import * as THREE from 'three'
import greenlandImage from '../assets/greenland-reference.png'

/**
 * Enhanced Greenland Physical Model
 * Uses the actual Gemini image with better 3D presentation
 * Optimized for showing the physical model in a cinematic way
 */
export const GreenlandPhysicalModel = ({
  opacity = 1,
  scale = 1,
  showAs3D = true // Show with perspective tilt vs flat
}) => {
  const groupRef = useRef()
  const imageRef = useRef()

  // Load the texture
  const texture = useLoader(TextureLoader, greenlandImage)

  // Optimize texture settings
  useMemo(() => {
    if (texture) {
      texture.minFilter = THREE.LinearFilter
      texture.magFilter = THREE.LinearFilter
      texture.anisotropy = 16 // Better quality at angles
      texture.encoding = THREE.sRGBEncoding
    }
  }, [texture])

  useFrame((state) => {
    if (groupRef.current && showAs3D) {
      // Gentle rotation to show it's a 3D object
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
    }

    if (imageRef.current) {
      // Very subtle breathing effect
      const breathe = Math.sin(state.clock.elapsedTime * 0.8) * 0.01
      imageRef.current.scale.set(1 + breathe, 1 + breathe, 1)
    }
  })

  // Calculate proper aspect ratio
  const aspectRatio = texture.image ? texture.image.width / texture.image.height : 1.5
  const width = 4 * aspectRatio
  const height = 4

  return (
    <group ref={groupRef} scale={scale} rotation={showAs3D ? [-0.3, 0, 0] : [0, 0, 0]}>
      {/* Shadow/base plate for 3D effect */}
      {showAs3D && (
        <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[width * 1.1, height * 0.8]} />
          <meshBasicMaterial
            color="#000000"
            transparent
            opacity={opacity * 0.3}
            blending={THREE.MultiplyBlending}
          />
        </mesh>
      )}

      {/* Main Greenland physical model image */}
      <mesh ref={imageRef} position={[0, 0, 0]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={texture}
          transparent
          opacity={opacity}
          side={THREE.DoubleSide}
          toneMapped={false}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Atmospheric glow around the model */}
      <mesh position={[0, 0, -0.05]} scale={1.08}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial
          color="#d0e8ff"
          transparent
          opacity={opacity * 0.15}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Edge highlights to emphasize the physical model's edges */}
      {showAs3D && (
        <>
          <mesh position={[width / 2, 0, 0.02]}>
            <planeGeometry args={[0.05, height]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={opacity * 0.4}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh position={[-width / 2, 0, 0.02]}>
            <planeGeometry args={[0.05, height]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={opacity * 0.4}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </>
      )}

      {/* Ambient lighting to make the model pop */}
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[3, 4, 3]}
        intensity={0.8}
        color="#ffffff"
      />
      <directionalLight
        position={[-3, 2, 3]}
        intensity={0.4}
        color="#b8d8ff"
      />

      {/* Rim light for depth */}
      <pointLight
        position={[0, 0, 3]}
        color="#aaddff"
        intensity={0.5}
        distance={8}
      />
    </group>
  )
}
