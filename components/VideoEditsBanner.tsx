import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Play } from 'lucide-react'
import type { Edit } from '../lib/supabase'
import ImageWithFallback from './ui/ImageWithFallback'
import VideoModal from './ui/VideoModal'
import KineticTitle from './cinema/KineticTitle'

const FALLBACK_STILL = 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg'

interface VideoEditsBannerProps {
  edits: Edit[]
}

export default function VideoEditsBanner({ edits }: VideoEditsBannerProps) {
  const [activeEdit, setActiveEdit] = useState<Edit | null>(null)

  if (!edits.length) return null

  return (
    <section className="relative py-24 sm:py-28 border-b border-[#22242d] bg-[#08090c]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Cutting Room Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#22242d]">
          <div>
            <span className="hz-eyebrow block mb-3">ACT IV / THE CUTTING ROOM</span>
            <KineticTitle
              as="h2"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#f4f2ec] tracking-tight"
            >
              Widescreen <span className="font-serif italic font-normal text-[#d6d3cb]">Montages</span>
            </KineticTitle>
          </div>
          <Link
            href="/edits"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#f4f2ec] hover:text-[#e6323a] transition-colors"
          >
            <span>Enter Full Editing Suite</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* NLE Timeline Ruler Bar */}
        <div className="mt-6 mb-8 px-4 py-2.5 bg-[#0d0e12] border border-[#22242d] flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#616470]">
          <div className="flex items-center gap-6">
            <span className="text-[#e6323a]">PLAYHEAD / 00:00:00</span>
            <span className="hidden sm:inline">00:45:00</span>
            <span className="hidden md:inline">01:30:00</span>
            <span className="hidden lg:inline">02:15:00</span>
          </div>
          <div className="flex items-end gap-1 h-3.5" aria-hidden="true">
            {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.35, 0.75].map((h, i) => (
              <span
                key={i}
                className="w-0.5 bg-[#e6323a] hz-wave-bar"
                style={{ height: `${h * 100}%`, animationDelay: `${i * 0.11}s` }}
              />
            ))}
          </div>
        </div>

        {/* Widescreen Monitors */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {edits.slice(0, 6).map((edit, idx) => (
            <article
              key={edit.id}
              className="group bg-[#0d0e12] border border-[#22242d] hover:border-[#f4f2ec]/45 transition-all duration-300 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveEdit(edit)}
                aria-label={`Play ${edit.title}`}
                className="relative aspect-video w-full overflow-hidden bg-black text-left"
              >
                <ImageWithFallback
                  src={edit.thumbnail_url || FALLBACK_STILL}
                  alt={edit.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover hz-blur-pull group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-[#060608]/20 to-transparent" />
                <div className="absolute top-3 left-3 px-2 py-0.5 bg-[#060608]/85 border border-white/15 font-mono text-[10px] tracking-[0.16em] text-[#f4f2ec]">
                  CUT {String(idx + 1).padStart(2, '0')}
                </div>
                {edit.duration && (
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-[#060608]/85 border border-white/15 font-mono text-[10px] text-[#f4f2ec]">
                    {edit.duration}
                  </span>
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full border-2 border-[#f4f2ec] bg-[#0b0c0f] flex items-center justify-center text-[#f4f2ec] group-hover:bg-[#e6323a] group-hover:border-[#e6323a] group-hover:scale-110 transition-all duration-300">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                </div>
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e6323a]">
                    {edit.movie_name || 'Cinema Study'}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#f4f2ec] group-hover:text-white transition-colors leading-snug">
                    {edit.title}
                  </h3>
                </div>
                <div className="mt-4 pt-3 border-t border-[#1e2029] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#989aa3]">
                  <span>EDITED BY {edit.editor_name || 'HighZone Lab'}</span>
                  <Link
                    href={`/edits/${edit.id}`}
                    className="text-[#f4f2ec] hover:text-[#e6323a] transition-colors inline-flex items-center gap-1"
                  >
                    <span>Notes</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <VideoModal
        isOpen={Boolean(activeEdit)}
        onClose={() => setActiveEdit(null)}
        videoUrl={activeEdit?.video_url || ''}
        title={activeEdit ? `${activeEdit.title} | ${activeEdit.movie_name || 'Montage'}` : ''}
      />
    </section>
  )
}
