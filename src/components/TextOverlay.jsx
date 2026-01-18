import React from 'react'
import { Html } from '@react-three/drei'

export const TextOverlay = ({
  children,
  position = [0, 0, 0],
  center = true,
  opacity = 1,
  fontSize = '3rem',
  color = '#ffffff'
}) => {
  return (
    <Html
      position={position}
      center={center}
      style={{
        opacity,
        transition: 'opacity 0.5s ease',
        pointerEvents: 'none',
        userSelect: 'none'
      }}
    >
      <div
        style={{
          fontSize,
          fontWeight: 'bold',
          color,
          textShadow: '0 0 20px rgba(0,0,0,0.8), 0 0 40px rgba(0,0,0,0.5)',
          whiteSpace: 'nowrap',
          textAlign: 'center',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif'
        }}
      >
        {children}
      </div>
    </Html>
  )
}
