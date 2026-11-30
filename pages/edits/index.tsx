import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Play } from 'lucide-react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import VideoModal from '../../components/ui/VideoModal'
import SEOHead from '../../components/ui/SEOHead'
import KineticTitle from '../../components/cinema/KineticTitle'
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
        description="Widescreen cinema montages, visual essays, and sound studies curated by HighZone."
      />
      <Header />

      <main className="pt-24 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="pt-6 pb-8 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="hz-eyebrow block mb-2">Cutting Room</span>
              <KineticTitle
                as="h1"
                className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#f4f2ec]"
              >
                Widescreen <span className="font-serif italic font-normal normal-case text-[#d6d3cb]">Edits</span>
              </KineticTitle>
              <p className="mt-2.5 text-sm text-[#989aa3] max-w-lg">
                Curated film tributes, rhythm studies, and sound-design montages.
              </p>
            </div>
            <Link href="/submit" className="hz-btn-scarlet shrink-0">
              Submit an Edit
            </Link>
          </div>

          {featured && (
            <section className="mt-8 bg-[#0d0e12] border border-[#22242d] p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <button
                type="button"
                onClick={() => setActiveEdit(featured)}
                aria-label={`Play ${featured.title}`}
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
                {featured.duration && (
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-[#0b0c0f] font-mono text-[11px] text-[#f4f2ec]">
                    {featured.duration}
                  </span>
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-15 h-15 p-4 rounded-full border-2 border-[#f4f2ec] bg-[#0b0c0f] flex items-center justify-center text-[#f4f2ec] group-hover:bg-[#e6323a] group-hover:border-[#e6323a] group-hover:scale-110 transition-all duration-300">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </div>
              </button>

              <div className="lg:col-span-5">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e6323a]">
                  Featured · {featured.movie_name || 'Cinema Study'}
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase text-[#f4f2ec] leading-tight">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm text-[#989aa3] leading-relaxed">
                  {featured.description}
                </p>
                <p className="mt-4 text-xs text-[#616470]">
                  Edited by {featured.editor_name || 'HighZone Lab'}
                </p>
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
                    Edit Notes
                  </Link>
                </div>
              </div>
            </section>
          )}

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {edits.map((edit) => (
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/80 via-transparent to-transparent" />
                  {edit.duration && (
                    <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-[#0b0c0f] font-mono text-[11px] text-[#f4f2ec]">
                      {edit.duration}
                    </span>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full border-2 border-[#f4f2ec] bg-[#0b0c0f] flex items-center justify-center text-[#f4f2ec] group-hover:bg-[#e6323a] group-hover:border-[#e6323a] group-hover:scale-110 transition-all">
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
                    {edit.description && (
                      <p className="mt-2 text-xs text-[#989aa3] line-clamp-2 leading-relaxed">
                        {edit.description}
                      </p>
                    )}
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#1e2029] flex items-center justify-between text-xs text-[#989aa3]">
                    <span>{edit.editor_name || 'HighZone Lab'}</span>
                    <Link
                      href={`/edits/${edit.id}`}
                      className="text-[#f4f2ec] hover:text-[#e6323a] font-medium"
                    >
                      Details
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
        title={activeEdit?.title || ''}
      />
    </div>
  )
}
