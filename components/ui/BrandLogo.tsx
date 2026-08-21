import React from 'react'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  className?: string
}

export default function BrandLogo({ size = 'md', showText = true, className = '' }: BrandLogoProps) {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10'
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl'

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* SVG Icon */}
      <div className={`relative ${iconSize} flex-shrink-0 group-hover:scale-105 transition-transform duration-300`}>
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full drop-shadow-[0_0_12px_rgba(0,173,181,0.5)]">
          <defs>
            <linearGradient id="brandGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#E94560" />
              <stop offset="50%" stop-color="#8B5CF6" />
              <stop offset="100%" stop-color="#00ADB5" />
            </linearGradient>
            <linearGradient id="brandFilmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#00ADB5" />
              <stop offset="100%" stop-color="#38BDF8" />
            </linearGradient>
            <filter id="brandNeon" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Dark Rounded Square */}
          <rect x="2" y="2" width="60" height="60" rx="16" fill="#0B0F19" stroke="url(#brandGlowGrad)" stroke-width="2.5" />
          
          {/* Film Strip Frame */}
          <rect x="14" y="15" width="36" height="34" rx="6" fill="#111827" stroke="url(#brandFilmGrad)" stroke-width="2" />
          
          {/* Clapperboard Slats */}
          <path d="M14 23 L50 23" stroke="url(#brandFilmGrad)" stroke-width="2" />
          <path d="M22 15 L18 23" stroke="#E94560" stroke-width="2" stroke-linecap="round" />
          <path d="M32 15 L28 23" stroke="#00ADB5" stroke-width="2" stroke-linecap="round" />
          <path d="M42 15 L38 23" stroke="#E94560" stroke-width="2" stroke-linecap="round" />

          {/* Center Play Glyph */}
          <polygon points="28,29 40,36 28,43" fill="url(#brandGlowGrad)" filter="url(#brandNeon)" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className={`${titleSize} font-black tracking-widest bg-gradient-to-r from-white via-cyan-300 to-accent bg-clip-text text-transparent leading-none`}>
            CINEPHILE
          </span>
          <span className="text-[9px] uppercase tracking-[0.25em] text-cyan-400 font-bold mt-1">
            Cinema Universe
          </span>
        </div>
      )}
    </div>
  )
}
