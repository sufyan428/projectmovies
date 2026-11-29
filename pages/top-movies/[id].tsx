import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { supabase, TopMovie, getFallbackTopMovies } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import VideoModal from '../../components/ui/VideoModal'
import { FiArrowLeft, FiPlay, FiStar } from 'react-icons/fi'

export default function TopMovieDetailPage({ movieId }: { movieId?: string }) {
  const router = useRouter()
  const id = movieId || (router.query.id as string)
  const [movie, setMovie] = useState<TopMovie | null>(null)
  const [loading, setLoading] = useState(true)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  useEffect(() => {
    if (!id) return
    const fetchMovie = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('top_movies')
          .select('*')
          .eq('id', id)
          .single()
        if (error || !data) {
          const fallback =
            getFallbackTopMovies().find((m) => m.id === id) || getFallbackTopMovies()[0]
          setMovie(fallback)
        } else {
          setMovie(data)
        }
      } catch {
        const fallback =
          getFallbackTopMovies().find((m) => m.id === id) || getFallbackTopMovies()[0]
        setMovie(fallback)
      } finally {
        setLoading(false)
      }
    }
    fetchMovie()
  }, [id])

  if (loading || !movie) {
    return (
      <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
        <Header />
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="h-80 bg-[#111114] border border-[#24242b] animate-pulse" />
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead
        title={`${movie.title} | HighZone Film Dossier`}
        description={movie.description}
        image={movie.backdrop_url || movie.image_url}
      />
      <Header />

      {/* Widescreen Backdrop Banner */}
      <div className="relative h-[46vh] sm:h-[56vh] min-h-[340px] w-full bg-black overflow-hidden border-b border-[#24242b]">
        <ImageWithFallback
          src={movie.backdrop_url || movie.image_url}
          alt={movie.title}
          fill
          priority
          className="object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/55 to-[#09090b]/30" />
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-40 relative z-10 pb-16">
        <Link
          href="/top-movies"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#d4a253] hover:text-[#e4b86b] mb-6"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Top Films</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: True 2:3 Theatrical Poster */}
          <div className="md:col-span-4">
            <div className="relative aspect-[2/3] w-full max-w-[300px] bg-[#111114] border border-[#34343e] shadow-2xl overflow-hidden">
              <ImageWithFallback
                src={movie.image_url}
                alt={movie.title}
                fill
                className="object-cover object-top"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsVideoModalOpen(true)}
              data-testid="btn-detail-trailer"
              className="mt-4 w-full max-w-[300px] hz-btn-gold"
            >
              <FiPlay className="w-4 h-4 fill-current" />
              <span>Watch Official Trailer</span>
            </button>
          </div>

          {/* Right: Editorial Dossier */}
          <div className="md:col-span-8 pt-2 sm:pt-12 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-[#d4a253]">
                <span>{movie.genre || 'Feature Film'}</span>
                <span className="text-[#6e6b65]">/</span>
                <span className="text-[#a3a099]">{movie.release_year || 2024}</span>
                {movie.runtime && (
                  <>
                    <span className="text-[#6e6b65]">/</span>
                    <span className="text-[#a3a099]">{movie.runtime}</span>
                  </>
                )}
              </div>

              <h1
                data-testid="movie-detail-title"
                className="font-serif text-4xl sm:text-6xl font-bold text-[#f5f2eb] mt-2 leading-tight"
              >
                {movie.title}
              </h1>

              {movie.rating && (
                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-[#111114] border border-[#d4a253]/40 font-mono text-xs text-[#d4a253]">
                  <FiStar className="w-3.5 h-3.5 fill-current" />
                  <span>{Number(movie.rating).toFixed(1)} / 10 Editorial Score</span>
                </div>
              )}
            </div>

            <div className="hz-card p-6 sm:p-8 space-y-3">
              <span className="hz-eyebrow">Synopsis</span>
              <p className="text-sm sm:text-base text-[#d2cfc8] leading-relaxed">
                {movie.description}
              </p>
            </div>

            {movie.why_top && (
              <div className="border-l-2 border-[#d4a253] bg-[#111114] p-6 sm:p-8">
                <span className="hz-eyebrow">Editorial Note · Why It Made the Cut</span>
                <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#f5f2eb] leading-relaxed">
                  &ldquo;{movie.why_top}&rdquo;
                </p>
              </div>
            )}

            <div className="hz-card p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Spec label="Director" value={movie.director || 'Auteur'} />
              <Spec label="Release" value={String(movie.release_year || '2024')} />
              <Spec label="Runtime" value={movie.runtime || '2h 15m'} />
              <Spec label="Curated By" value={movie.user_name} />
            </div>
          </div>
        </div>
      </main>

      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        videoUrl={movie.trailer_url || 'https://www.youtube.com/embed/uYPbbksJxIg'}
        title={`${movie.title} Official Trailer`}
      />

      <Footer />
    </div>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6e6b65]">
        {label}
      </span>
      <span className="block text-sm font-medium text-[#f5f2eb] mt-1">{value}</span>
    </div>
  )
}
