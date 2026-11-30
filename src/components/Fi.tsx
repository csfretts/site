import { useState, useEffect, useRef } from 'react'
import { BASE_URL } from '../lib/utils'

// Fi from Skyward Sword - follows mouse everywhere on page
export function Fi() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [size, setSize] = useState(320) // Default full size
  const targetRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number>(0)
  const initializedRef = useRef(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Check if mouse is over the hero section (.cover)
      const cover = document.querySelector('.cover')
      const isInCover = cover && cover.contains(e.target as Node)

      // Set size based on section - full size in hero, half elsewhere
      const newSize = isInCover ? 320 : 160
      if (newSize !== size) {
        setSize(newSize)
      }

      // Position Fi centered on mouse cursor (adjust for current size)
      const halfWidth = newSize / 2
      const x = e.clientX - halfWidth
      const y = e.clientY - (newSize * 0.72) // Approx center of Fi height
      targetRef.current = { x, y }

      // Initialize position immediately on first mouse move
      if (!initializedRef.current) {
        setPosition({ x, y })
        initializedRef.current = true
      }
    }

    // Animation loop for smooth following - ~10 seconds to reach cursor
    const animate = () => {
      setPosition(prev => ({
        x: prev.x + (targetRef.current.x - prev.x) * 0.005,
        y: prev.y + (targetRef.current.y - prev.y) * 0.005,
      }))
      rafRef.current = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', handleMouseMove)
    animate()

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [size])

  return (
    <div
      className="fi-character"
      aria-hidden="true"
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: 'none',
        width: `${size}px`,
      }}
    >
      <img
        src={`${BASE_URL}fi-artwork.png`}
        alt="Fi from Skyward Sword"
        className="fi-image"
        loading="lazy"
      />
    </div>
  )
}