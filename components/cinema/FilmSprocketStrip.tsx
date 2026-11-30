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
}

export default function FilmSprocketStrip({ frames }: FilmSprocketStripProps) {
  if (!frames.length) return null
  const loopFrames = [...frames, ...frames]

  return (
    <section className="relative border-y border-[#22242d] bg-[#08090c] overflow-hidden select-none">
      <div className="h-5 border-b border-[#1c1e26] bg-[#060608] flex items-center px-6">
        <div className="w-full h-2 hz-sprocket-rail opacity-70" />
      </div>

      <div className="py-5 overflow-hidden">
        <div className="hz-filmstrip-track gap-4 px-4">
          {loopFrames.map((frame, index) => (
            <Link
              key={`${frame.id}-${index}`}
              href={frame.href}
              className="group relative flex-shrink-0 w-[240px] sm:w-[280px] bg-[#0d0e12] border border-[#22242d] hover:border-[#f4f2ec]/50 transition-colors p-2"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060608]">
                <ImageWithFallback
                  src={frame.image}
                  alt={frame.title}
                  fill
                  loading="eager"
                  sizes="280px"
                  className="object-cover hz-blur-pull group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-transparent to-transparent" />
                <div className="absolute bottom-2 inset-x-2.5 flex items-end justify-between gap-2">
                  <span className="font-display text-sm font-semibold uppercase text-[#f4f2ec] truncate">
                    {frame.title}
                  </span>
                  <span className="font-mono text-[10px] text-[#989aa3] shrink-0">
                    {frame.meta}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="h-5 border-t border-[#1c1e26] bg-[#060608] flex items-center px-6">
        <div className="w-full h-2 hz-sprocket-rail opacity-70" />
      </div>
    </section>
  )
}
