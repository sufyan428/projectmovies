import { useState, useEffect } from 'react'
import { supabase, UnderratedMovie, getFallbackUnderrated } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import Link from 'next/link'
import { FiSearch, FiStar, FiArrowRight, FiZap } from 'react-icons/fi'

export default function UnderratedMoviesPage() {
  const [movies, setMovies] = useState<UnderratedMovie[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchMovies()
  }, [])

  const fetchMovies = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('underrated_movies')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })

      if (error || !data || data.length === 0) {
        setMovies(getFallbackUnderrated())
      } else {
        setMovies(data)
      }
    } catch (err) {
      setMovies(getFallbackUnderrated())
    } finally {
      setLoading(false)
    }
  }

  const filtered = movies.filter(m => {
    if (!searchQuery.trim()) return true
    const q = searchQuery.toLowerCase()
    return (
      m.title.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      (m.why_underrated && m.why_underrated.toLowerCase().includes(q))
    )
  })

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title="Underrated Cinema Gems - Cinephile"
        description="Discover overlooked cinematic treasures, indie puzzle-box thrillers, and art house masterpieces."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-bold mb-4 shadow-[0_0_15px_rgba(233,69,96,0.2)]">
            <FiZap className="w-4 h-4" />
            <span>HIDDEN MASTERPIECES</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Underrated <span className="bg-gradient-to-r from-accent via-pink-400 to-purple-400 bg-clip-text text-transparent">Gems</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Films that flew beneath the mainstream radar but delivered groundbreaking writing, hypnotic soundscapes, and unforgettable performances.
          </p>

          <div className="mt-8 max-w-md mx-auto relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search underrated gems..."
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-gray-900/90 border border-gray-700 focus:border-accent text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent/30 text-sm"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="glass-card h-96 animate-pulse rounded-2xl bg-gray-900/50" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((movie) => (
              <Link
                key={movie.id}
                href={`/underrated-movies/${movie.id}`}
                className="group glass-card overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-900">
                    <ImageWithFallback
                      src={movie.backdrop_url || movie.image_url}
                      alt={movie.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent" />

                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-yellow-400 text-xs font-bold flex items-center gap-1">
                      <FiStar className="w-3 h-3 fill-current" />
                      <span>{movie.rating || '8.8'}</span>
                    </div>

                    {movie.genre && (
                      <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-gray-950/80 backdrop-blur-md text-accent text-[11px] font-semibold border border-accent/30">
                        {movie.genre}
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-accent transition-colors line-clamp-1">
                      {movie.title}
                    </h2>
                    <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed mb-4">
                      {movie.description}
                    </p>

                    {movie.why_underrated && (
                      <div className="p-3.5 rounded-xl bg-gray-950/70 border border-gray-800 text-xs text-gray-300">
                        <span className="text-accent font-bold">Why it's a hidden gem: </span>
                        <span className="line-clamp-2">{movie.why_underrated}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-gray-800/80 flex items-center justify-between text-xs text-gray-400">
                  <span>By {movie.user_name}</span>
                  <div className="flex items-center gap-1 font-bold text-accent group-hover:translate-x-1 transition-transform">
                    <span>Discover</span>
                    <FiArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
