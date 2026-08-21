import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { supabase, TopMovie, getFallbackTopMovies } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import VideoModal from '../../components/ui/VideoModal'
import Link from 'next/link'
import { FiArrowLeft, FiStar, FiCalendar, FiUser, FiClock, FiFilm, FiPlay, FiShare2 } from 'react-icons/fi'

export default function TopMovieDetailPage({ movieId }: { movieId?: string }) {
  const router = useRouter()
  const id = movieId || (router.query.id as string)
  const [movie, setMovie] = useState<TopMovie | null>(null)
  const [loading, setLoading] = useState(true)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  useEffect(() => {
    if (!id) return
    fetchMovie(id)
  }, [id])

  const fetchMovie = async (movieId: string) => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('top_movies')
        .select('*')
        .eq('id', movieId)
        .single()

      if (error || !data) {
        const fallback = getFallbackTopMovies().find(m => m.id === movieId) || getFallbackTopMovies()[0]
        setMovie(fallback)
      } else {
        setMovie(data)
      }
    } catch (err) {
      const fallback = getFallbackTopMovies().find(m => m.id === movieId) || getFallbackTopMovies()[0]
      setMovie(fallback)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !movie) {
    return (
      <div className="min-h-screen bg-gray-950 text-white">
        <Header />
        <div className="max-w-6xl mx-auto px-4 py-20 text-center animate-pulse">
          <div className="h-10 w-48 bg-gray-800 rounded-full mx-auto mb-6" />
          <div className="h-64 bg-gray-900 rounded-3xl" />
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title={`${movie.title} - Cinephile Spotlight`}
        description={movie.description}
        image={movie.backdrop_url || movie.image_url}
      />
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          href="/top-movies"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 mb-8 group"
        >
          <FiArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Top Movies</span>
        </Link>

        {/* Hero Banner Detail */}
        <div className="relative rounded-3xl overflow-hidden glass-card mb-10">
          <div className="relative h-72 sm:h-96 w-full">
            <ImageWithFallback
              src={movie.backdrop_url || movie.image_url}
              alt={movie.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-bold">
                  {movie.genre || 'Epic Cinema'}
                </span>
                <h1 className="text-3xl sm:text-5xl font-black text-white mt-2">
                  {movie.title}
                </h1>
              </div>

              <button
                onClick={() => setIsVideoModalOpen(true)}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-accent to-pink-600 text-white font-bold text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(233,69,96,0.5)] transform hover:scale-105 transition-all self-start sm:self-auto"
              >
                <FiPlay className="w-4 h-4 fill-current" />
                <span>Watch Trailer</span>
              </button>
            </div>
          </div>
        </div>

        {/* Two Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-6 sm:p-8 rounded-3xl">
              <h2 className="text-xl font-bold text-white mb-4">Synopsis & Overview</h2>
              <p className="text-gray-300 text-base leading-relaxed">
                {movie.description}
              </p>
            </div>

            {movie.why_top && (
              <div className="glass-card p-6 sm:p-8 rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-cyan-950/20 to-gray-900/60">
                <h2 className="text-xl font-bold text-cyan-400 mb-3 flex items-center gap-2">
                  <FiStar className="w-5 h-5 text-yellow-400 fill-current" />
                  <span>Why It Ranked #1 This Week</span>
                </h2>
                <p className="text-gray-200 text-base leading-relaxed">
                  {movie.why_top}
                </p>
              </div>
            )}
          </div>

          {/* Sidebar Specs */}
          <div className="space-y-6">
            <div className="glass-card p-6 rounded-3xl space-y-4">
              <h3 className="text-lg font-bold text-white pb-3 border-b border-gray-800">Film Metadata</h3>

              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Score</span>
                <span className="text-yellow-400 font-bold">{movie.rating || '9.6'} / 10</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Release Year</span>
                <span className="text-white font-semibold">{movie.release_year || 2023}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Director</span>
                <span className="text-cyan-400 font-semibold">{movie.director || 'Christopher Nolan'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Runtime</span>
                <span className="text-white font-semibold">{movie.runtime || '2h 45m'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Recommended By</span>
                <span className="text-accent font-semibold">{movie.user_name}</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        videoUrl="https://www.youtube.com/embed/KPLWWIOCOOQ"
        title={`${movie.title} - Official Trailer`}
      />
    </div>
  )
}

TopMovieDetailPage.getInitialProps = ({ query }: { query: { id: string } }) => {
  return { movieId: query.id }
}
