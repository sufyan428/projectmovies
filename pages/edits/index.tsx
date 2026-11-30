import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Play } from 'lucide-react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import VideoModal from '../../components/ui/VideoModal'
import SEOHead from '../../components/ui/SEOHead'
import KineticTitle from '../../components/cinema/KineticTitle'
import LiveTimecode from '../../components/cinema/LiveTimecode'
import { supabase, type Edit } from '../../lib/supabase'
import { SEED_EDITS } from '../../lib/seedData'

const FALLBACK_STILL = 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg'

export default function EditsPage() {
  const [edits, setEdits] = useState<Edit[]>(SEED_EDITS)
  const [activeEdit, setActiveEdit] = useState<Edit | null>(null)

  useEffect(() => {
    let active = true
    supabase
      .from('edits')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (active && data?.length) setEdits(data)
      })
    return () => {
      active = false
    }
  }, [])

  const featured = edits[0]

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead
        title="Video Edits"
        description="The Cutting Room: widescreen cinema montages, rhythm studies, and sound-design tributes curated by HighZone."
      />
      <Header />

      <main className="pt-24 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Cutting Room Masthead */}
          <div className="pt-6 pb-8 border-b border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <span className="hz-eyebrow">THE CUTTING ROOM / NLE SCREENING SUITE</span>
              <LiveTimecode prefix="TIMELINE" />
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <KineticTitle
                  as="h1"
                  className="font-display text-4xl sm:text-6xl font-extrabold text-[#f4f2ec] tracking-tight"
                >
                  Widescreen{' '}
                  <span className="font-serif italic font-normal text-[#d6d3cb]">Edits</span>
                </KineticTitle>
                <p className="mt-3 text-sm sm:text-base text-[#989aa3] max-w-xl">
                  Precision-cut cinema tributes, visual essays, and sound studies engineered for the
                  2.39:1 screening frame.
                </p>
              </div>
              <Link href="/submit" className="hz-btn-scarlet shrink-0">
                <span>Submit Your Cut</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* NLE Timeline Ruler */}
          <div className="mt-6 px-4 py-3 bg-[#0d0e12] border border-[#22242d] flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#616470]">
            <div className="flex items-center gap-6">
              <span className="text-[#e6323a]">SEQ 01 / 24.00 FPS</span>
              <span className="hidden sm:inline">00:00:00</span>
              <span className="hidden md:inline">00:45:12</span>
              <span className="hidden lg:inline">01:30:00</span>
              <span className="hidden xl:inline">02:15:18</span>
            </div>
            <div className="flex items-end gap-1 h-4" aria-hidden="true">
              {[0.35, 0.9, 0.55, 1, 0.45, 0.85, 0.65, 0.95, 0.4, 0.8].map((h, i) => (
                <span
                  key={i}
                  className="w-0.5 bg-[#e6323a] hz-wave-bar"
                  style={{ height: `${h * 100}%`, animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          </div>

          {/* Featured Master Monitor */}
          {featured && (
            <section className="mt-8 bg-[#0d0e12] border border-[#22242d] p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <button
                type="button"
                onClick={() => setActiveEdit(featured)}
                aria-label={`Play featured montage ${featured.title}`}
                className="lg:col-span-7 group relative aspect-video w-full overflow-hidden bg-black text-left border border-white/10"
              >
                <ImageWithFallback
                  src={featured.thumbnail_url || FALLBACK_STILL}
                  alt={featured.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#e6323a] font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  MASTER MONITOR / FEATURED
                </span>
                {featured.duration && (
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-[#060608]/85 border border-white/15 font-mono text-[10px] text-[#f4f2ec]">
                    {featured.duration}
                  </span>
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full border border-white/60 bg-[#060608]/75 backdrop-blur-md flex items-center justify-center text-[#f4f2ec] group-hover:bg-[#e6323a] group-hover:border-[#e6323a] group-hover:scale-110 transition-all duration-300">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                </div>
              </button>

              <div className="lg:col-span-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e6323a]">
                  {featured.movie_name || 'Cinema Study'} / CUT 01
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#f4f2ec] leading-tight">
                  {featured.title}
                </h2>
                <p className="mt-4 text-sm text-[#989aa3] leading-relaxed">
                  {featured.description}
                </p>
                <div className="mt-6 pt-4 border-t border-[#22242d] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#616470]">
                  <span>EDITOR: {featured.editor_name || 'HighZone Lab'}</span>
                  <span>2.39:1 SCOPE</span>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveEdit(featured)}
                    className="hz-btn-scarlet"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Screen Now</span>
                  </button>
                  <Link href={`/edits/${featured.id}`} className="hz-btn-ghost">
                    <span>Edit Notes</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>
          )}

          {/* Full Reel Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {edits.map((edit, idx) => (
              <article
                key={edit.id}
                className="group bg-[#0d0e12] border border-[#22242d] hover:border-[#f4f2ec]/45 transition-colors flex flex-col"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#060608]/85 border border-white/15 font-mono text-[10px] tracking-[0.16em] text-[#f4f2ec]">
                    CUT {String(idx + 1).padStart(2, '0')}
                  </span>
                  {edit.duration && (
                    <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-[#060608]/85 border border-white/15 font-mono text-[10px] text-[#f4f2ec]">
                      {edit.duration}
                    </span>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full border border-white/50 bg-[#060608]/75 flex items-center justify-center text-[#f4f2ec] group-hover:bg-[#e6323a] group-hover:border-[#e6323a] group-hover:scale-110 transition-all">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e6323a]">
                      {edit.movie_name || 'Cinema Study'}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#f4f2ec] leading-snug">
                      {edit.title}
                    </h3>
                    {edit.description && (
                      <p className="mt-2 text-xs text-[#989aa3] line-clamp-2 leading-relaxed">
                        {edit.description}
                      </p>
                    )}
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#1e2029] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#989aa3]">
                    <span>BY {edit.editor_name || 'HighZone Lab'}</span>
                    <Link
                      href={`/edits/${edit.id}`}
                      className="text-[#f4f2ec] hover:text-[#e6323a] inline-flex items-center gap-1"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />

      <VideoModal
        isOpen={Boolean(activeEdit)}
        onClose={() => setActiveEdit(null)}
        videoUrl={activeEdit?.video_url || ''}
        title={activeEdit ? `${activeEdit.title} | ${activeEdit.movie_name || 'Montage'}` : ''}
      />
    </div>
  )
}
