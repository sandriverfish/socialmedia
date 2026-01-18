import { useState, useEffect, useRef } from 'react'

export const useAnimationTimeline = (duration = 45) => {
  const [time, setTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const startTimeRef = useRef(null)
  const animationFrameRef = useRef(null)

  useEffect(() => {
    if (!isPlaying) return

    const animate = (currentTime) => {
      if (!startTimeRef.current) {
        startTimeRef.current = currentTime
      }

      const elapsed = (currentTime - startTimeRef.current) / 1000

      if (elapsed < duration) {
        setTime(elapsed)
        animationFrameRef.current = requestAnimationFrame(animate)
      } else {
        setTime(duration)
        setIsPlaying(false)
      }
    }

    animationFrameRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [isPlaying, duration])

  const reset = () => {
    startTimeRef.current = null
    setTime(0)
    setIsPlaying(true)
  }

  const pause = () => setIsPlaying(false)
  const play = () => setIsPlaying(true)

  // Helper function to check if we're in a time range
  const inRange = (start, end) => time >= start && time < end

  // Helper to get progress within a time range (0-1)
  const getProgress = (start, end) => {
    if (time < start) return 0
    if (time >= end) return 1
    return (time - start) / (end - start)
  }

  return {
    time,
    isPlaying,
    reset,
    pause,
    play,
    inRange,
    getProgress
  }
}
