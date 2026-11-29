import React from 'react'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
}

export default function BrandLogo({ size = 'md', showText = true }: BrandLogoProps) {
  const box = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8'
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${box} border border-[#d4a253]/60 bg-[#141418] flex items-center justify-center shrink-0`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" stroke="#d4a253" strokeWidth="1.8" />
          <line x1="7" y1="4" x2="7" y2="20" stroke="#d4a253" strokeWidth="1.4" />
          <line x1="17" y1="4" x2="17" y2="20" stroke="#d4a253" strokeWidth="1.4" />
          <polygon points="10.5,9 15,12 10.5,15" fill="#f5f2eb" />
        </svg>
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span className={`${titleSize} font-serif font-bold tracking-[0.14em] text-[#f5f2eb] uppercase`}>
            HighZone
          </span>
          <span className="text-[9px] font-mono tracking-[0.22em] text-[#a3a099] uppercase mt-0.5">
            Cinema Archive
          </span>
        </span>
      )}
    </span>
  )
}
