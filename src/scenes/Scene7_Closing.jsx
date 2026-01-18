import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { GreenlandPhysicalModel } from '../components/GreenlandPhysicalModel'
import { DataCenter } from '../components/DataCenter'
import { TextOverlay } from '../components/TextOverlay'
import * as THREE from 'three'

export const Scene7_Closing = ({ progress, visible }) => {
  const auroraRef = useRef()
  const aurora2Ref = useRef()

  useFrame((state) => {
    if (auroraRef.current) {
      auroraRef.current.material.opacity =
        0.4 + Math.sin(state.clock.elapsedTime * 1.5) * 0.2
      auroraRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
    }
    if (aurora2Ref.current) {
      aurora2Ref.current.material.opacity =
        0.3 + Math.cos(state.clock.elapsedTime * 1.2) * 0.2
      aurora2Ref.current.position.x = Math.cos(state.clock.elapsedTime * 0.5) * 0.3
    }
  })

  if (!visible) return null

  const zoomOutProgress = progress
  const cameraScale = 1 + zoomOutProgress * 2
  const fadeOut = progress > 0.8 ? 1 - (progress - 0.8) * 5 : 1

  return (
    <group scale={1 / cameraScale}>
      <GreenlandPhysicalModel opacity={fadeOut} scale={0.8} />

      {/* Data centers still visible */}
      <DataCenter
        position={[-0.4, 0.1, 0.2]}
        scale={0.5}
        buildProgress={1}
        active={true}
      />
      <DataCenter
        position={[0.3, 0.1, 0.3]}
        scale={0.5}
        buildProgress={1}
        active={true}
      />
      <DataCenter
        position={[0, 0.1, -0.4]}
        scale={0.5}
        buildProgress={1}
        active={true}
      />

      {/* Aurora Borealis effect */}
      <mesh
        ref={auroraRef}
        position={[0, 1.2, 0]}
        rotation={[Math.PI / 3, 0, 0.2]}
      >
        <planeGeometry args={[3, 0.8]} />
        <meshBasicMaterial
          color="#00ffaa"
          transparent
          opacity={0.4 * fadeOut}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh
        ref={aurora2Ref}
        position={[0, 1.3, 0.2]}
        rotation={[Math.PI / 3, 0, -0.3]}
      >
        <planeGeometry args={[2.5, 0.6]} />
        <meshBasicMaterial
          color="#aa00ff"
          transparent
          opacity={0.3 * fadeOut}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Stars appearing */}
      {progress > 0.3 && (
        <>
          {[...Array(50)].map((_, i) => {
            const x = (Math.random() - 0.5) * 10
            const y = Math.random() * 5 + 2
            const z = (Math.random() - 0.5) * 10
            return (
              <mesh key={i} position={[x, y, z]}>
                <sphereGeometry args={[0.02, 4, 4]} />
                <meshBasicMaterial
                  color="#ffffff"
                  transparent
                  opacity={Math.min((progress - 0.3) * 1.5, 1) * fadeOut}
                />
              </mesh>
            )
          })}
        </>
      )}

      {/* Main title */}
      {progress < 0.7 && (
        <TextOverlay
          position={[0, 2.5, 0]}
          opacity={Math.min(progress * 2, 1) * fadeOut}
          fontSize="2.5rem"
          color="#00ffdd"
        >
          Greenland AI
        </TextOverlay>
      )}

      {/* Tagline */}
      {progress > 0.2 && progress < 0.7 && (
        <TextOverlay
          position={[0, 2, 0]}
          opacity={Math.min((progress - 0.2) * 2.5, 1) * fadeOut}
          fontSize="1.5rem"
          color="#aaddff"
        >
          Where Technology Meets Nature
        </TextOverlay>
      )}

      {/* Fade to black overlay */}
      {progress > 0.7 && (
        <mesh position={[0, 0, -3]}>
          <planeGeometry args={[20, 20]} />
          <meshBasicMaterial
            color="#000000"
            transparent
            opacity={(progress - 0.7) * 3.33}
          />
        </mesh>
      )}

      {/* Lighting with aurora colors */}
      <ambientLight intensity={0.5} color="#d8e8ff" />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
      <pointLight
        position={[0, 2, 0]}
        color="#00ffaa"
        intensity={1.5}
        distance={5}
      />
    </group>
  )
}
