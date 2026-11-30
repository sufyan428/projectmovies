import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowLeft, Calendar, Clock, Play, Star } from 'lucide-react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import VideoModal from '../../components/ui/VideoModal'
import SEOHead from '../../components/ui/SEOHead'
import TiltCinemaCard from '../../components/cinema/TiltCinemaCard'
import LiveTimecode from '../../components/cinema/LiveTimecode'
import { supabase, type UnderratedMovie } from '../../lib/supabase'
import { SEED_UNDERRATED_MOVIES } from '../../lib/seedData'

export default function UnderratedMovieDetailPage() {
  const router = useRouter()
  const { id } = router.query
  const [movie, setMovie] = useState<UnderratedMovie | null>(null)
  const [related, setRelated] = useState<UnderratedMovie[]>([])
  const [trailerOpen, setTrailerOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id || typeof id !== 'string') return
    let active = true
    setLoading(true)

    async function load() {
      const { data } = await supabase
        .from('underrated_movies')
        .select('*')
        .eq('id', id)
        .maybeSingle()
      const found =
        data || SEED_UNDERRATED_MOVIES.find((m) => m.id === id) || SEED_UNDERRATED_MOVIES[0]

      const { data: more } = await supabase
        .from('underrated_movies')
        .select('*')
        .eq('is_published', true)
        .neq('id', found.id)
        .limit(4)

      if (!active) return
      setMovie(found)
      setRelated(
        more?.length ? more : SEED_UNDERRATED_MOVIES.filter((m) => m.id !== found.id).slice(0, 4)
      )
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
        <div className="relative overflow-hidden border-b border-[#22242d]">
          <div className="absolute inset-0">
            <ImageWithFallback
              src={movie.backdrop_url || movie.image_url}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover grayscale contrast-125 brightness-[0.35] blur-[12px] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/80 via-[#060608]/65 to-[#060608]" />
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <Link
                href="/underrated-movies"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#989aa3] hover:text-[#f4f2ec] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Underground Vault</span>
              </Link>
              <LiveTimecode prefix="VAULT PRINT" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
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

              <div className="lg:col-span-8">
                <span className="hz-eyebrow block mb-3">
                  UNDERGROUND VAULT / {movie.genre || 'CINEMA'}
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#f4f2ec] leading-[1.02] tracking-tight">
                  {movie.title}
                </h1>
                {movie.director && (
                  <p className="mt-3 font-serif italic text-2xl text-[#d6d3cb]">
                    Directed by {movie.director}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-6 py-4 border-y border-white/10 font-mono text-xs text-[#f4f2ec]">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-[#e6323a] text-[#e6323a]" />
                    {Number(movie.rating || 8.5).toFixed(1)} / 10
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#989aa3]">
                    <Calendar className="w-3.5 h-3.5" />
                    {movie.release_year || 2024}
                  </span>
                  {movie.runtime && (
                    <span className="inline-flex items-center gap-1.5 text-[#989aa3]">
                      <Clock className="w-3.5 h-3.5" />
                      {movie.runtime}
                    </span>
                  )}
                </div>

                <p className="mt-7 text-base sm:text-lg text-[#d6d3cb] leading-relaxed max-w-2xl">
                  {movie.description}
                </p>

                {movie.why_underrated && (
                  <div className="mt-8 p-6 bg-[#0d0e12]/90 border-l-2 border-[#e6323a] border-y border-r border-[#22242d] max-w-2xl">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e6323a] block mb-2">
                      CURATOR ARCHIVE NOTE / WHY IT DESERVES A REWATCH
                    </span>
                    <p className="text-sm sm:text-base text-[#f4f2ec] leading-relaxed">
                      {movie.why_underrated}
                    </p>
                  </div>
                )}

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
                  <Link href="/submit" className="hz-btn-ghost">
                    Recommend Another Gem
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-16">
            <span className="hz-eyebrow block mb-2">MORE FROM THE VAULT</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#f4f2ec] mb-8">
              Continue Exploring
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map((item) => (
                <Link key={item.id} href={`/underrated-movies/${item.id}`} className="group block">
                  <div className="bg-[#0d0e12] border border-[#22242d] group-hover:border-[#f4f2ec]/45 p-2 transition-colors">
                    <div className="relative aspect-[2/3] w-full overflow-hidden bg-black">
                      <ImageWithFallback
                        src={item.image_url}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover hz-blur-pull group-hover:scale-105"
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
