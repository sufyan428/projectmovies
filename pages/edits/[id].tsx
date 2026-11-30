import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import { extractYouTubeId } from '../../components/ui/VideoModal'
import LiveTimecode from '../../components/cinema/LiveTimecode'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import { supabase, type Edit } from '../../lib/supabase'
import { SEED_EDITS } from '../../lib/seedData'

const FALLBACK_STILL = 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg'

export default function EditDetailPage() {
  const router = useRouter()
  const { id } = router.query
  const [edit, setEdit] = useState<Edit | null>(null)

  useEffect(() => {
    if (!id || typeof id !== 'string') return
    let active = true
    supabase
      .from('edits')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return
        setEdit(data || SEED_EDITS.find((e) => e.id === id) || SEED_EDITS[0])
      })
    return () => {
      active = false
    }
  }, [id])

  if (!edit) {
    return (
      <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
        <Header />
        <main className="pt-28 pb-24 max-w-5xl mx-auto px-4">
          <div className="h-96 bg-[#0d0e12] border border-[#22242d] animate-pulse" />
        </main>
        <Footer />
      </div>
    )
  }

  const ytId = extractYouTubeId(edit.video_url)
  const embedSrc = ytId
    ? `https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1`
    : edit.video_url

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead title={edit.title} description={edit.description || 'Cinema montage on HighZone'} />
      <Header />

      <main className="relative pt-24 pb-24 overflow-hidden">
        <div className="pointer-events-none absolute top-0 inset-x-0 h-[420px] opacity-25 overflow-hidden">
          <ImageWithFallback
            src={edit.thumbnail_url || FALLBACK_STILL}
            alt=""
            fill
            sizes="100vw"
            className="object-cover grayscale blur-[16px] brightness-[0.35] scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/80 to-[#060608]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Link
              href="/edits"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#989aa3] hover:text-[#f4f2ec]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Cutting Room</span>
            </Link>
            <LiveTimecode prefix="MASTER REEL" />
          </div>

          <div className="bg-[#0d0e12] border border-[#22242d] overflow-hidden">
            <div className="h-[2px] w-full hz-anamorphic-streak" />
            <div className="aspect-video w-full bg-black">
              {embedSrc ? (
                <iframe
                  src={embedSrc}
                  title={edit.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="h-full flex items-center justify-center font-mono text-xs text-[#989aa3]">
                  Video link unavailable.
                </div>
              )}
            </div>
            <div className="h-4 bg-[#060608] border-t border-[#1e2029] flex items-center px-4">
              <div className="w-full h-1.5 hz-sprocket-rail opacity-60" />
            </div>
          </div>

          <div className="mt-8 bg-[#0d0e12] border border-[#22242d] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="hz-eyebrow">
                {edit.movie_name || 'Cinema Study'} / {edit.duration || 'Montage'}
              </span>
              {edit.video_url && (
                <a
                  href={edit.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#989aa3] hover:text-[#f4f2ec]"
                >
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#f4f2ec]">
              {edit.title}
            </h1>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#616470]">
              Edited by {edit.editor_name || 'HighZone Lab'}
            </p>
            {edit.description && (
              <p className="mt-6 text-base text-[#d6d3cb] leading-relaxed">{edit.description}</p>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
