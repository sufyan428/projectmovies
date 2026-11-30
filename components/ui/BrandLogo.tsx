import React from 'react'

interface BrandLogoProps {
  compact?: boolean
  inverted?: boolean
  size?: string
  className?: string
}

export default function BrandLogo({
  compact = false,
  inverted = false,
  className = '',
}: BrandLogoProps) {
  const primary = inverted ? '#0a0a0d' : '#f4f2ec'
  const muted = inverted ? '#5a5c66' : '#616470'
  const border = inverted ? 'border-[#0a0a0d]/25 bg-[#0a0a0d]/5' : 'border-[#f4f2ec]/25 bg-[#0d0e12]'

  return (
    <div className={`inline-flex items-center gap-3 select-none group ${className}`}>
      <div
        className={`relative w-9 h-9 rounded-[2px] border flex items-center justify-center transition-colors duration-300 group-hover:border-[#e6323a] ${border}`}
      >
        <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none" aria-hidden="true">
          <rect
            x="2.5"
            y="5.5"
            width="23"
            height="17"
            rx="1"
            stroke={primary}
            strokeWidth="1.4"
          />
          <circle cx="6.5" cy="9.5" r="1.4" fill="#e6323a" />
          <polygon points="12.5,10.5 18.5,14 12.5,17.5" fill={primary} />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className="font-display text-base sm:text-[17px] font-extrabold tracking-[0.14em] uppercase"
            style={{ color: primary }}
          >
            HIGHZONE
          </span>
          <span
            className="font-mono text-[9px] tracking-[0.26em] uppercase mt-1"
            style={{ color: muted }}
          >
            35MM ARCHIVE
          </span>
        </div>
      )}
    </div>
  )
}
