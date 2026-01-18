import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const FiberCable = ({
  start = [0, 0, 0],
  end = [0, 0, 0],
  color = '#00ff88',
  opacity = 1,
  animated = false
}) => {
  const lineRef = useRef()
  const materialRef = useRef()

  const curve = useMemo(() => {
    const startVec = new THREE.Vector3(...start)
    const endVec = new THREE.Vector3(...end)

    // Create a slight arc for the cable
    const midpoint = new THREE.Vector3().lerpVectors(startVec, endVec, 0.5)
    const distance = startVec.distanceTo(endVec)
    midpoint.y += distance * 0.1 // Arc height

    return new THREE.QuadraticBezierCurve3(startVec, midpoint, endVec)
  }, [start, end])

  const points = curve.getPoints(50)
  const geometry = new THREE.BufferGeometry().setFromPoints(points)

  useFrame((state) => {
    if (animated && materialRef.current) {
      materialRef.current.opacity = opacity * (0.5 + Math.sin(state.clock.elapsedTime * 3) * 0.5)
    }
  })

  return (
    <line ref={lineRef} geometry={geometry}>
      <lineBasicMaterial
        ref={materialRef}
        color={color}
        transparent
        opacity={opacity}
        linewidth={2}
      />
    </line>
  )
}
