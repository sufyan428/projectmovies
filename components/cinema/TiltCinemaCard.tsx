import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface TiltCinemaCardProps {
  children: React.ReactNode
  className?: string
  maxTilt?: number
  showReticle?: boolean
}

export default function TiltCinemaCard({
  children,
  className = '',
  maxTilt = 6,
  showReticle = true,
}: TiltCinemaCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rotateX: (0.5 - py) * maxTilt * 2,
      rotateY: (px - 0.5) * maxTilt * 2,
      glareX: px * 100,
      glareY: py * 100,
      hovered: true,
    })
  }

  const handleLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false })
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.5 }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className={`relative group ${className}`}
    >
      {children}

      {/* Specular Anamorphic Glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(244,242,236,0.16) 0%, rgba(156,194,255,0.06) 28%, transparent 62%)`,
        }}
      />

      {/* Viewfinder Optical Corner Reticles */}
      {showReticle && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#f4f2ec]/80" />
          <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#f4f2ec]/80" />
          <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#f4f2ec]/80" />
          <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#f4f2ec]/80" />
        </div>
      )}
    </motion.div>
  )
}
