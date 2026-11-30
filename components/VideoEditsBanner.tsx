import React, { useState } from 'react'
import Link from 'next/link'
import { Play } from 'lucide-react'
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
    <section className="relative py-24 border-b border-[#22242d] bg-[#08090c]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#22242d]">
          <div>
            <span className="hz-eyebrow block mb-2">Video Edits</span>
            <KineticTitle
              as="h2"
              className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#f4f2ec]"
            >
              Widescreen <span className="font-serif italic font-normal normal-case text-[#d6d3cb]">Montages</span>
            </KineticTitle>
          </div>
          <Link
            href="/edits"
            className="text-xs font-semibold uppercase tracking-[0.12em] text-[#f4f2ec] hover:text-[#e6323a] transition-colors"
          >
            View All Edits
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {edits.slice(0, 6).map((edit) => (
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/80 via-transparent to-transparent" />
                {edit.duration && (
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-[#0b0c0f] font-mono text-[11px] text-[#f4f2ec]">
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
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#e6323a]">
                    {edit.movie_name || 'Cinema Study'}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold uppercase text-[#f4f2ec] leading-snug">
                    {edit.title}
                  </h3>
                </div>
                <div className="mt-4 pt-3 border-t border-[#1e2029] flex items-center justify-between text-xs text-[#989aa3]">
                  <span>{edit.editor_name || 'HighZone Lab'}</span>
                  <Link
                    href={`/edits/${edit.id}`}
                    className="text-[#f4f2ec] hover:text-[#e6323a] font-medium transition-colors"
                  >
                    Details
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
        title={activeEdit?.title || ''}
      />
    </section>
  )
}
