import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase, TopMovie, getFallbackTopMovies } from '../lib/supabase'
import ImageWithFallback from './ui/ImageWithFallback'
import { FiArrowRight, FiStar } from 'react-icons/fi'

export default function TopMoviesBanner() {
  const [movies, setMovies] = useState<TopMovie[]>(getFallbackTopMovies().slice(0, 6))

  useEffect(() => {
    const load = async () => {
      try {
        const { data, error } = await supabase
          .from('top_movies')
          .select('*')
          .eq('is_published', true)
          .order('rating', { ascending: false })
          .limit(6)
        if (!error && data && data.length > 0) {
          setMovies(data)
        }
      } catch {
        // Fallback already populated
      }
    }
    load()
  }, [])

  return (
    <section className="py-16 sm:py-20 border-b border-[#24242b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="hz-eyebrow">01 / Weekly Curated List</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#f5f2eb] mt-2">
              The Essential Selection
            </h2>
          </div>
          <Link
            href="/top-movies"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#d4a253] hover:text-[#e4b86b] transition-colors"
          >
            <span>View Full Archive</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* True 2:3 Theatrical Poster Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {movies.map((movie, idx) => (
            <Link
              key={movie.id}
              href={`/top-movies/${movie.id}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#111114] border border-[#24242b] group-hover:border-[#d4a253]/70 transition-colors">
                <ImageWithFallback
                  src={movie.image_url}
                  alt={movie.title}
                  fill
                  className="object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute top-2.5 left-2.5 px-1.5 py-0.5 bg-[#09090b]/85 border border-[#24242b] font-mono text-[10px] text-[#f5f2eb]">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                {movie.rating && (
                  <div className="absolute top-2.5 right-2.5 px-1.5 py-0.5 bg-[#09090b]/85 border border-[#d4a253]/40 font-mono text-[10px] text-[#d4a253] inline-flex items-center gap-1">
                    <FiStar className="w-2.5 h-2.5 fill-current" />
                    <span>{Number(movie.rating).toFixed(1)}</span>
                  </div>
                )}
              </div>

              <div className="mt-3">
                <h3 className="font-serif text-lg font-semibold text-[#f5f2eb] group-hover:text-[#d4a253] transition-colors leading-snug line-clamp-1">
                  {movie.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#a3a099] truncate">
                  {movie.director || 'Cinema'} · {movie.release_year || '2024'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
