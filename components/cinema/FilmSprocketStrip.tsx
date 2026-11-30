import React from 'react'
import Link from 'next/link'
import ImageWithFallback from '../ui/ImageWithFallback'

export interface FilmstripFrame {
  id: string
  title: string
  image: string
  meta: string
  href: string
}

interface FilmSprocketStripProps {
  frames: FilmstripFrame[]
  label?: string
}

export default function FilmSprocketStrip({
  frames,
  label = '35MM CONTINUOUS ARCHIVE REEL',
}: FilmSprocketStripProps) {
  if (!frames.length) return null
  const loopFrames = [...frames, ...frames]

  return (
    <section className="relative border-y border-[#22242d] bg-[#08090c] overflow-hidden select-none">
      {/* Top Sprocket Perforation Rail */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-2 border-b border-[#1c1e26] bg-[#060608]">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#616470]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e6323a]" />
          <span>{label}</span>
        </div>
        <div className="hidden sm:block flex-1 mx-6 h-2.5 hz-sprocket-rail opacity-80" />
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#616470]">
          HOVER FRAME TO PULL FOCUS
        </span>
      </div>

      {/* Scrolling 35mm Celluloid Frames */}
      <div className="py-5 overflow-hidden">
        <div className="hz-filmstrip-track gap-4 px-4">
          {loopFrames.map((frame, index) => {
            const reelNum = String((index % frames.length) + 1).padStart(2, '0')
            return (
              <Link
                key={`${frame.id}-${index}`}
                href={frame.href}
                className="group relative flex-shrink-0 w-[240px] sm:w-[290px] bg-[#0d0e12] border border-[#22242d] hover:border-[#f4f2ec]/50 transition-colors p-2"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060608]">
                  <ImageWithFallback
                    src={frame.image}
                    alt={frame.title}
                    fill
                    loading="eager"
                    sizes="290px"
                    className="object-cover hz-blur-pull group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-transparent to-transparent" />
                  <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-[#060608]/80 border border-white/15 font-mono text-[9px] tracking-[0.16em] text-[#f4f2ec]">
                    FR {reelNum}A
                  </div>
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity px-1.5 py-0.5 bg-[#e6323a] font-mono text-[9px] tracking-[0.16em] text-white">
                    COLOR
                  </div>
                  <div className="absolute bottom-2 inset-x-2.5 flex items-end justify-between gap-2">
                    <span className="font-display text-xs font-bold text-[#f4f2ec] truncate">
                      {frame.title}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#989aa3] shrink-0">
                      {frame.meta}
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Bottom Sprocket Perforation Rail */}
      <div className="h-5 border-t border-[#1c1e26] bg-[#060608] flex items-center px-6">
        <div className="w-full h-2.5 hz-sprocket-rail opacity-70" />
      </div>
    </section>
  )
}
