import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { supabase, TopMovie, getFallbackTopMovies } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import { FiSearch, FiStar } from 'react-icons/fi'

export default function TopMoviesPage() {
  const [movies, setMovies] = useState<TopMovie[]>(getFallbackTopMovies())
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const { data, error } = await supabase
          .from('top_movies')
          .select('*')
          .eq('is_published', true)
          .order('rating', { ascending: false })
        if (!error && data && data.length > 0) {
          setMovies(data)
        }
      } catch {
        // Keep fallback
      } finally {
        setLoading(false)
      }
    }
    fetchMovies()
  }, [])

  const genres = useMemo(() => {
    const set = new Set<string>(['All'])
    movies.forEach((m) => {
      if (m.genre) {
        const primary = m.genre.split('/')[0].trim()
        if (primary) set.add(primary)
      }
    })
    return Array.from(set)
  }, [movies])

  const filteredMovies = useMemo(() => {
    return movies.filter((m) => {
      const matchesGenre =
        selectedGenre === 'All' ||
        (m.genre && m.genre.toLowerCase().includes(selectedGenre.toLowerCase()))
      if (!matchesGenre) return false
      if (!searchQuery.trim()) return true
      const q = searchQuery.toLowerCase()
      return (
        m.title.toLowerCase().includes(q) ||
        (m.genre && m.genre.toLowerCase().includes(q)) ||
        (m.director && m.director.toLowerCase().includes(q)) ||
        m.description.toLowerCase().includes(q)
      )
    })
  }, [movies, searchQuery, selectedGenre])

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead
        title="Top Films | HighZone Cinema Archive"
        description="Curated weekly selection of acclaimed films with editorial notes, director specs, and trailers."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Editorial Page Header */}
        <div className="border-b border-[#24242b] pb-10 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="hz-eyebrow">Weekly Curated Archive</span>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#f5f2eb] mt-2">
              Top Films
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#a3a099] leading-relaxed">
              Essential cinema chosen for directing craft, visual authority, and lasting cultural impact.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6e6b65] w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, director, or genre..."
              aria-label="Search top films"
              data-testid="search-top-movies"
              className="hz-input pl-10"
            />
          </div>
        </div>

        {/* Genre Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => setSelectedGenre(genre)}
              data-testid={`filter-genre-${genre.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] border transition-colors ${
                selectedGenre === genre
                  ? 'bg-[#d4a253] text-[#09090b] border-[#d4a253] font-semibold'
                  : 'bg-[#111114] text-[#a3a099] border-[#24242b] hover:border-[#363640] hover:text-[#f5f2eb]'
              }`}
            >
              {genre}
            </button>
          ))}
          <span className="ml-auto font-mono text-xs text-[#6e6b65]">
            {filteredMovies.length} {filteredMovies.length === 1 ? 'film' : 'films'}
          </span>
        </div>

        {loading && movies.length === 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-[2/3] bg-[#111114] border border-[#24242b] animate-pulse" />
            ))}
          </div>
        ) : filteredMovies.length === 0 ? (
          <div className="hz-card p-14 text-center">
            <p className="font-serif text-2xl text-[#f5f2eb]">No films matched your filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setSelectedGenre('All')
              }}
              className="mt-5 hz-btn-ghost"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            data-testid="top-movies-grid"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            {filteredMovies.map((movie, index) => (
              <Link
                key={movie.id}
                href={`/top-movies/${movie.id}`}
                data-testid={`top-movie-card-${index}`}
                className="group flex flex-col"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#111114] border border-[#24242b] group-hover:border-[#d4a253]/70 transition-colors">
                  <ImageWithFallback
                    src={movie.image_url}
                    alt={movie.title}
                    fill
                    className="object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2 py-0.5 bg-[#09090b]/85 border border-[#24242b] font-mono text-[10px] text-[#f5f2eb]">
                    #{String(index + 1).padStart(2, '0')}
                  </div>
                  {movie.rating && (
                    <div className="absolute top-3 right-3 px-2 py-0.5 bg-[#09090b]/85 border border-[#d4a253]/40 font-mono text-[10px] text-[#d4a253] inline-flex items-center gap-1">
                      <FiStar className="w-2.5 h-2.5 fill-current" />
                      <span>{Number(movie.rating).toFixed(1)}</span>
                    </div>
                  )}
                </div>

                <div className="mt-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#d4a253]">
                    {movie.genre || 'Feature Film'} · {movie.release_year || '2024'}
                  </p>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#f5f2eb] group-hover:text-[#d4a253] transition-colors mt-1 leading-snug line-clamp-1">
                    {movie.title}
                  </h2>
                  <p className="text-xs text-[#a3a099] mt-1.5 line-clamp-2 leading-relaxed">
                    {movie.description}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-[#6e6b65]">
                    Dir. {movie.director || movie.user_name}
                  </p>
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
