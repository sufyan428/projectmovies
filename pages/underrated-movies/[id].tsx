import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { supabase, UnderratedMovie, getFallbackUnderrated } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import Link from 'next/link'
import { FiArrowLeft, FiStar, FiZap, FiUser } from 'react-icons/fi'

export default function UnderratedMovieDetailPage({ movieId }: { movieId?: string }) {
  const router = useRouter()
  const id = movieId || (router.query.id as string)
  const [movie, setMovie] = useState<UnderratedMovie | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    fetchMovie(id)
  }, [id])

  const fetchMovie = async (mId: string) => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('underrated_movies')
        .select('*')
        .eq('id', mId)
        .single()

      if (error || !data) {
        const fallback = getFallbackUnderrated().find(m => m.id === mId) || getFallbackUnderrated()[0]
        setMovie(fallback)
      } else {
        setMovie(data)
      }
    } catch (err) {
      const fallback = getFallbackUnderrated().find(m => m.id === mId) || getFallbackUnderrated()[0]
      setMovie(fallback)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !movie) {
    return (
      <div className="min-h-screen bg-gray-950 text-white">
        <Header />
        <div className="max-w-5xl mx-auto px-4 py-20 text-center animate-pulse">
          <div className="h-64 bg-gray-900 rounded-3xl" />
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title={`${movie.title} - Hidden Gem Spotlight`}
        description={movie.description}
        image={movie.backdrop_url || movie.image_url}
      />
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          href="/underrated-movies"
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-pink-400 mb-8 group"
        >
          <FiArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Underrated Gems</span>
        </Link>

        <div className="relative rounded-3xl overflow-hidden glass-card mb-10">
          <div className="relative h-72 sm:h-96 w-full">
            <ImageWithFallback
              src={movie.backdrop_url || movie.image_url}
              alt={movie.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6">
              <span className="px-3 py-1 rounded-full bg-accent/20 text-accent border border-accent/30 text-xs font-bold">
                {movie.genre || 'Hidden Gem'}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-white mt-2">
                {movie.title}
              </h1>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6 sm:p-8 rounded-3xl">
            <h2 className="text-xl font-bold text-white mb-4">Story & Concept</h2>
            <p className="text-gray-300 text-base leading-relaxed">
              {movie.description}
            </p>
          </div>

          {movie.why_underrated && (
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-accent/30 bg-gradient-to-br from-purple-950/20 to-gray-900/60">
              <h2 className="text-xl font-bold text-accent mb-3 flex items-center gap-2">
                <FiZap className="w-5 h-5" />
                <span>Why This Film Deserves More Recognition</span>
              </h2>
              <p className="text-gray-200 text-base leading-relaxed">
                {movie.why_underrated}
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

UnderratedMovieDetailPage.getInitialProps = ({ query }: { query: { id: string } }) => {
  return { movieId: query.id }
}
