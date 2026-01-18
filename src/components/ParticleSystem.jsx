import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const ParticleSystem = ({
  count = 100,
  color = '#00ff88',
  size = 0.05,
  speed = 0.5,
  start = [0, 0, 0],
  end = [0, 0, 0],
  opacity = 1
}) => {
  const pointsRef = useRef()

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const progress = new Float32Array(count)

    const startVec = new THREE.Vector3(...start)
    const endVec = new THREE.Vector3(...end)
    const colorObj = new THREE.Color(color)

    for (let i = 0; i < count; i++) {
      progress[i] = Math.random()

      const t = progress[i]
      const pos = new THREE.Vector3().lerpVectors(startVec, endVec, t)

      positions[i * 3] = pos.x
      positions[i * 3 + 1] = pos.y
      positions[i * 3 + 2] = pos.z

      colors[i * 3] = colorObj.r
      colors[i * 3 + 1] = colorObj.g
      colors[i * 3 + 2] = colorObj.b

      sizes[i] = size * (0.5 + Math.random() * 0.5)
    }

    return { positions, colors, sizes, progress }
  }, [count, color, size, start, end])

  useFrame((state, delta) => {
    if (!pointsRef.current) return

    const positions = pointsRef.current.geometry.attributes.position.array
    const startVec = new THREE.Vector3(...start)
    const endVec = new THREE.Vector3(...end)

    for (let i = 0; i < count; i++) {
      particles.progress[i] += delta * speed

      if (particles.progress[i] > 1) {
        particles.progress[i] = 0
      }

      const t = particles.progress[i]
      const pos = new THREE.Vector3().lerpVectors(startVec, endVec, t)

      positions[i * 3] = pos.x
      positions[i * 3 + 1] = pos.y
      positions[i * 3 + 2] = pos.z
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particles.colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={particles.sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        vertexColors
        transparent
        opacity={opacity}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
