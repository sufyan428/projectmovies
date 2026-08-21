import { useState, useEffect } from 'react'
import { supabase, TopMovie, getFallbackTopMovies } from '../lib/supabase'
import ImageWithFallback from './ui/ImageWithFallback'
import Link from 'next/link'
import { FiArrowRight, FiTrendingUp, FiStar, FiAward, FiCalendar, FiUser } from 'react-icons/fi'

export default function TopMoviesBanner() {
  const [movies, setMovies] = useState<TopMovie[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTopMovies()
  }, [])

  const fetchTopMovies = async () => {
    try {
      const { data, error } = await supabase
        .from('top_movies')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })
        .limit(6)

      if (error || !data || data.length === 0) {
        setMovies(getFallbackTopMovies())
      } else {
        setMovies(data)
      }
    } catch (error) {
      setMovies(getFallbackTopMovies())
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-16 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-3">
              <FiTrendingUp className="w-3.5 h-3.5" />
              <span>CURATED SELECTION</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Top Movies <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">This Week</span>
            </h2>
          </div>
          <Link
            href="/top-movies"
            className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 group"
          >
            <span>Explore All Top Movies</span>
            <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {movies.map((movie, index) => (
            <Link
              href={`/top-movies/${movie.id}`}
              key={movie.id}
              className="group glass-card overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Poster */}
                <div className="relative aspect-[16/10] sm:aspect-[16/10] overflow-hidden bg-gray-900">
                  <ImageWithFallback
                    src={movie.backdrop_url || movie.image_url}
                    alt={movie.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent" />

                  {/* Rank Badge */}
                  <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-gradient-to-tr from-accent to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                    #{index + 1}
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-yellow-400 text-xs font-bold flex items-center gap-1">
                    <FiStar className="w-3 h-3 fill-current" />
                    <span>{movie.rating || (9.6 - index * 0.1).toFixed(1)}</span>
                  </div>

                  {/* Genre Tag */}
                  {movie.genre && (
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-gray-950/80 backdrop-blur-md text-cyan-400 text-[11px] font-semibold border border-cyan-500/30">
                      {movie.genre}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors line-clamp-1">
                    {movie.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4">
                    {movie.description}
                  </p>

                  {movie.why_top && (
                    <div className="p-3 rounded-xl bg-gray-950/60 border border-gray-800 text-xs text-gray-300">
                      <span className="text-cyan-400 font-bold">Why it's top: </span>
                      <span className="line-clamp-2">{movie.why_top}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 pb-5 pt-3 border-t border-gray-800/80 flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-1.5">
                  <FiUser className="w-3.5 h-3.5 text-accent" />
                  <span className="truncate max-w-[120px]">{movie.user_name}</span>
                </div>
                <div className="flex items-center gap-1 font-semibold text-cyan-400 group-hover:translate-x-1 transition-transform">
                  <span>View Details</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}
