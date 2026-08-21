import { useState, useEffect } from 'react'
import { supabase, TopMovie, getFallbackTopMovies } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import Link from 'next/link'
import { FiTrendingUp, FiSearch, FiStar, FiCalendar, FiUser, FiArrowRight, FiAward } from 'react-icons/fi'

export default function TopMoviesPage() {
  const [movies, setMovies] = useState<TopMovie[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchMovies()
  }, [])

  const fetchMovies = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('top_movies')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })

      if (error || !data || data.length === 0) {
        setMovies(getFallbackTopMovies())
      } else {
        setMovies(data)
      }
    } catch (err) {
      setMovies(getFallbackTopMovies())
    } finally {
      setLoading(false)
    }
  }

  const filteredMovies = movies.filter(m => {
    if (!searchQuery.trim()) return true
    const q = searchQuery.toLowerCase()
    return (
      m.title.toLowerCase().includes(q) ||
      (m.genre && m.genre.toLowerCase().includes(q)) ||
      (m.director && m.director.toLowerCase().includes(q)) ||
      m.description.toLowerCase().includes(q)
    )
  })

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title="Top Movies of the Week - Cinephile"
        description="Explore the highest-rated cinematic masterpieces and editorial picks of the week with detailed reviews."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-4 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
            <FiAward className="w-4 h-4" />
            <span>WEEKLY CRITIC HONORS</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Top Movies <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">This Week</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Meticulously selected cinema titles combining technical excellence, standout performances, and cultural resonance.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-md mx-auto relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search top movies by title, director, or genre..."
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-gray-900/90 border border-gray-700 focus:border-cyan-400 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 text-sm shadow-inner"
            />
          </div>
        </div>

        {/* Movies Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="glass-card h-96 animate-pulse rounded-2xl bg-gray-900/50" />
            ))}
          </div>
        ) : filteredMovies.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">No movies found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMovies.map((movie, index) => (
              <Link
                key={movie.id}
                href={`/top-movies/${movie.id}`}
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

                    <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-gradient-to-tr from-accent to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                      #{index + 1}
                    </div>

                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-yellow-400 text-xs font-bold flex items-center gap-1">
                      <FiStar className="w-3 h-3 fill-current" />
                      <span>{movie.rating || '9.5'}</span>
                    </div>

                    {movie.genre && (
                      <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-gray-950/80 backdrop-blur-md text-cyan-400 text-[11px] font-semibold border border-cyan-500/30">
                        {movie.genre}
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors line-clamp-1">
                      {movie.title}
                    </h2>
                    <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed mb-4">
                      {movie.description}
                    </p>

                    {movie.why_top && (
                      <div className="p-3.5 rounded-xl bg-gray-950/70 border border-gray-800 text-xs text-gray-300">
                        <span className="text-cyan-400 font-bold">Why it's top: </span>
                        <span className="line-clamp-2">{movie.why_top}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-gray-800/80 flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <FiUser className="w-3.5 h-3.5 text-accent" />
                    <span>{movie.user_name}</span>
                  </div>
                  <div className="flex items-center gap-1 font-bold text-cyan-400 group-hover:translate-x-1 transition-transform">
                    <span>Full Analysis</span>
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
