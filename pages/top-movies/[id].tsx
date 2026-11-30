import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowLeft, Calendar, Clock, Film, Play, Star } from 'lucide-react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import VideoModal from '../../components/ui/VideoModal'
import SEOHead from '../../components/ui/SEOHead'
import TiltCinemaCard from '../../components/cinema/TiltCinemaCard'
import LiveTimecode from '../../components/cinema/LiveTimecode'
import { supabase, type TopMovie } from '../../lib/supabase'
import { SEED_TOP_MOVIES } from '../../lib/seedData'

export default function TopMovieDetailPage() {
  const router = useRouter()
  const { id } = router.query
  const [movie, setMovie] = useState<TopMovie | null>(null)
  const [related, setRelated] = useState<TopMovie[]>([])
  const [trailerOpen, setTrailerOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id || typeof id !== 'string') return
    let active = true
    setLoading(true)

    async function load() {
      const { data } = await supabase.from('top_movies').select('*').eq('id', id).maybeSingle()
      const found = data || SEED_TOP_MOVIES.find((m) => m.id === id) || SEED_TOP_MOVIES[0]

      const { data: more } = await supabase
        .from('top_movies')
        .select('*')
        .eq('is_published', true)
        .neq('id', found.id)
        .order('rating', { ascending: false })
        .limit(4)

      if (!active) return
      setMovie(found)
      setRelated(more?.length ? more : SEED_TOP_MOVIES.filter((m) => m.id !== found.id).slice(0, 4))
      setLoading(false)
    }

    load()
    return () => {
      active = false
    }
  }, [id])

  if (loading || !movie) {
    return (
      <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
        <Header />
        <main className="pt-28 pb-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="h-96 bg-[#0d0e12] border border-[#22242d] animate-pulse" />
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead title={movie.title} description={movie.description} />
      <Header />

      <main className="pt-20 pb-24">
        {/* Full-Bleed Blurred B&W Cinema Atmosphere Backdrop */}
        <div className="relative overflow-hidden border-b border-[#22242d]">
          <div className="absolute inset-0">
            <ImageWithFallback
              src={movie.backdrop_url || movie.image_url}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover grayscale contrast-125 brightness-[0.38] blur-[10px] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/80 via-[#060608]/65 to-[#060608]" />
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <Link
                href="/top-movies"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#989aa3] hover:text-[#f4f2ec] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Top Films</span>
              </Link>
              <LiveTimecode prefix="DOSSIER" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Floating Vivid Technicolor 3D Poster */}
              <div className="lg:col-span-4">
                <TiltCinemaCard maxTilt={5}>
                  <div className="bg-[#0d0e12] border border-white/15 p-2.5 shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
                    <div className="relative aspect-[2/3] w-full overflow-hidden bg-black">
                      <ImageWithFallback
                        src={movie.image_url}
                        alt={movie.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 35vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </TiltCinemaCard>
              </div>

              {/* Editorial Dossier Details */}
              <div className="lg:col-span-8">
                <span className="hz-eyebrow block mb-3">
                  CURATED ARCHIVE / {movie.genre || 'CINEMA'}
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#f4f2ec] leading-[1.02] tracking-tight">
                  {movie.title}
                </h1>

                {movie.director && (
                  <p className="mt-3 font-serif italic text-2xl text-[#d6d3cb]">
                    Directed by {movie.director}
                  </p>
                )}

                {/* Technical Film Spec Strip */}
                <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 border-y border-white/10 py-5 font-mono text-xs">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-[#616470]">
                      RATING
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-[#f4f2ec]">
                      <Star className="w-3.5 h-3.5 fill-[#e6323a] text-[#e6323a]" />
                      {Number(movie.rating || 9.0).toFixed(1)} / 10
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-[#616470]">
                      RELEASE
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-[#f4f2ec]">
                      <Calendar className="w-3.5 h-3.5 text-[#989aa3]" />
                      {movie.release_year || 2024}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-[#616470]">
                      RUNTIME
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-[#f4f2ec]">
                      <Clock className="w-3.5 h-3.5 text-[#989aa3]" />
                      {movie.runtime || '2h 20m'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-[#616470]">
                      PRINT
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-[#f4f2ec]">
                      <Film className="w-3.5 h-3.5 text-[#989aa3]" />
                      35MM / 2.39:1
                    </span>
                  </div>
                </div>

                <p className="mt-7 text-base sm:text-lg text-[#d6d3cb] leading-relaxed max-w-2xl">
                  {movie.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  {movie.trailer_url && (
                    <button
                      type="button"
                      onClick={() => setTrailerOpen(true)}
                      className="hz-btn-scarlet"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Watch Official Trailer</span>
                    </button>
                  )}
                  <Link href="/debates" className="hz-btn-ghost">
                    Debate This Film
                  </Link>
                </div>

                {/* Widescreen Still Preview Frame */}
                {movie.backdrop_url && (
                  <div className="mt-10 bg-[#0d0e12] border border-[#22242d] p-2.5 max-w-2xl">
                    <div className="relative aspect-[21/9] w-full overflow-hidden bg-black">
                      <ImageWithFallback
                        src={movie.backdrop_url}
                        alt={`${movie.title} widescreen still`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 680px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Reels */}
        {related.length > 0 && (
          <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-16">
            <span className="hz-eyebrow block mb-2">NEXT IN THE ARCHIVE</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#f4f2ec] mb-8">
              Also In The Screening Room
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map((item) => (
                <Link key={item.id} href={`/top-movies/${item.id}`} className="group block">
                  <div className="bg-[#0d0e12] border border-[#22242d] group-hover:border-[#f4f2ec]/45 p-2 transition-colors">
                    <div className="relative aspect-[2/3] w-full overflow-hidden bg-black">
                      <ImageWithFallback
                        src={item.image_url}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover hz-silver-pull group-hover:scale-105"
                      />
                    </div>
                    <h3 className="mt-3 px-1 font-display text-base font-bold text-[#f4f2ec] group-hover:text-[#e6323a] transition-colors truncate">
                      {item.title}
                    </h3>
                    <p className="px-1 font-mono text-[10px] text-[#616470]">
                      {item.release_year || 2024}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />

      <VideoModal
        isOpen={trailerOpen}
        onClose={() => setTrailerOpen(false)}
        videoUrl={movie.trailer_url || ''}
        title={`${movie.title} | Official Trailer`}
      />
    </div>
  )
}
