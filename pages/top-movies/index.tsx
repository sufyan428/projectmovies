import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, LayoutGrid, List, Search, Star } from 'lucide-react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import SEOHead from '../../components/ui/SEOHead'
import TiltCinemaCard from '../../components/cinema/TiltCinemaCard'
import KineticTitle from '../../components/cinema/KineticTitle'
import LiveTimecode from '../../components/cinema/LiveTimecode'
import { supabase, type TopMovie } from '../../lib/supabase'
import { SEED_TOP_MOVIES } from '../../lib/seedData'

export default function TopMoviesPage() {
  const [movies, setMovies] = useState<TopMovie[]>(SEED_TOP_MOVIES)
  const [search, setSearch] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery')
  const [hoveredMovie, setHoveredMovie] = useState<TopMovie>(SEED_TOP_MOVIES[0])

  useEffect(() => {
    let active = true
    supabase
      .from('top_movies')
      .select('*')
      .eq('is_published', true)
      .order('rating', { ascending: false })
      .then(({ data }) => {
        if (active && data?.length) {
          setMovies(data)
          setHoveredMovie(data[0])
        }
      })
    return () => {
      active = false
    }
  }, [])

  const genres = useMemo(() => {
    const set = new Set<string>()
    movies.forEach((m) => {
      ;(m.genre || '')
        .split('/')
        .map((g) => g.trim())
        .filter(Boolean)
        .forEach((g) => set.add(g))
    })
    return ['All', ...Array.from(set).slice(0, 9)]
  }, [movies])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return movies.filter((m) => {
      const matchesGenre =
        selectedGenre === 'All' || (m.genre || '').toLowerCase().includes(selectedGenre.toLowerCase())
      const matchesQuery =
        !q ||
        m.title.toLowerCase().includes(q) ||
        (m.director || '').toLowerCase().includes(q) ||
        (m.genre || '').toLowerCase().includes(q)
      return matchesGenre && matchesQuery
    })
  }, [movies, search, selectedGenre])

  const activeAmbient = hoveredMovie || filtered[0] || movies[0]

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead
        title="Top Films"
        description="Curated weekly archive of essential cinema ranked by visual craft, direction, and cultural permanence."
      />
      <Header />

      <main className="relative pt-24 pb-24 overflow-hidden">
        {/* Atmospheric Blurred B&W Cinema Backdrop synced to hovered film */}
        {activeAmbient && (
          <div className="pointer-events-none absolute top-0 inset-x-0 h-[560px] overflow-hidden opacity-35">
            <AnimatePresence mode="wait">
              <motion.div
                key={`top-ambient-${activeAmbient.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0"
              >
                <ImageWithFallback
                  src={activeAmbient.backdrop_url || activeAmbient.image_url}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover grayscale contrast-125 brightness-[0.42] blur-[14px] scale-105"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/80 via-[#060608]/60 to-[#060608]" />
          </div>
        )}

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Masthead */}
          <div className="pt-6 pb-10 border-b border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <span className="hz-eyebrow">CURATED ARCHIVE / REEL 01</span>
              <LiveTimecode prefix="CATALOG" />
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <KineticTitle
                  as="h1"
                  className="font-display text-4xl sm:text-6xl font-extrabold text-[#f4f2ec] tracking-tight"
                >
                  Top <span className="font-serif italic font-normal text-[#d6d3cb]">Films</span>
                </KineticTitle>
                <p className="mt-3 text-sm sm:text-base text-[#989aa3] max-w-xl">
                  Essential cinema selected for directing authority, visual permanence, and sound
                  architecture. Switch between 3D Gallery Wall and Projection Index.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
                <div className="relative flex-1 sm:w-72">
                  <Search className="w-4 h-4 text-[#616470] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search title, director, or genre..."
                    aria-label="Search top films"
                    className="hz-input pl-10"
                  />
                </div>

                {/* Dual View Toggle */}
                <div className="inline-flex border border-[#22242d] bg-[#0d0e12] p-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewMode('gallery')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      viewMode === 'gallery'
                        ? 'bg-[#e6323a] text-white'
                        : 'text-[#989aa3] hover:text-[#f4f2ec]'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Gallery</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('index')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      viewMode === 'index'
                        ? 'bg-[#e6323a] text-white'
                        : 'text-[#989aa3] hover:text-[#f4f2ec]'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    <span>Index</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Genre Filter Strip */}
          <div className="py-6 flex items-center gap-2 overflow-x-auto scrollbar-none">
            {genres.map((genre) => {
              const active = selectedGenre === genre
              return (
                <button
                  key={genre}
                  type="button"
                  onClick={() => setSelectedGenre(genre)}
                  className={`relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] border transition-colors shrink-0 ${
                    active
                      ? 'border-[#e6323a] text-white'
                      : 'border-[#22242d] bg-[#0d0e12] text-[#989aa3] hover:text-[#f4f2ec] hover:border-[#343746]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="topGenrePill"
                      className="absolute inset-0 bg-[#e6323a]"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{genre}</span>
                </button>
              )
            })}
            <span className="ml-auto font-mono text-[11px] text-[#616470] shrink-0 pl-4">
              {filtered.length} {filtered.length === 1 ? 'PRINT' : 'PRINTS'}
            </span>
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="mt-8 p-14 border border-[#22242d] bg-[#0d0e12] text-center">
              <p className="font-display text-2xl font-bold text-[#f4f2ec]">
                No films match this filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setSelectedGenre('All')
                }}
                className="hz-btn-ghost mt-5"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'gallery' ? (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filtered.map((movie, idx) => (
                <Link
                  key={movie.id}
                  href={`/top-movies/${movie.id}`}
                  onMouseEnter={() => setHoveredMovie(movie)}
                  className="block"
                >
                  <TiltCinemaCard maxTilt={6}>
                    <div className="bg-[#0d0e12] border border-[#22242d] group-hover:border-[#f4f2ec]/50 transition-colors p-2.5">
                      <div className="relative aspect-[2/3] w-full overflow-hidden bg-black">
                        <ImageWithFallback
                          src={movie.image_url}
                          alt={movie.title}
                          fill
                          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                          className={`object-cover group-hover:scale-105 ${
                            idx % 2 === 1 ? 'hz-silver-pull' : 'transition-transform duration-700'
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-transparent to-transparent opacity-70 group-hover:opacity-35 transition-opacity" />
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#060608]/85 border border-white/15 font-mono text-[10px] tracking-[0.14em] text-[#f4f2ec]">
                          #{String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-[#060608]/85 border border-white/15 inline-flex items-center gap-1 font-mono text-[10px] text-[#f4f2ec]">
                          <Star className="w-3 h-3 fill-[#e6323a] text-[#e6323a]" />
                          {Number(movie.rating || 9.0).toFixed(1)}
                        </span>
                      </div>

                      <div className="pt-3.5 pb-1 px-1">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#616470] truncate">
                          {movie.genre || 'Cinema'} / {movie.release_year || 2024}
                        </p>
                        <h2 className="mt-1 font-display text-lg font-bold text-[#f4f2ec] group-hover:text-[#e6323a] transition-colors truncate">
                          {movie.title}
                        </h2>
                        {movie.director && (
                          <p className="mt-0.5 text-xs text-[#989aa3] truncate">
                            Dir. {movie.director}
                          </p>
                        )}
                      </div>
                    </div>
                  </TiltCinemaCard>
                </Link>
              ))}
            </div>
          ) : (
            /* Awwwards Interactive Projection Index View */
            <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 divide-y divide-[#22242d] border-y border-[#22242d]">
                {filtered.map((movie, idx) => {
                  const active = activeAmbient?.id === movie.id
                  return (
                    <Link
                      key={movie.id}
                      href={`/top-movies/${movie.id}`}
                      onMouseEnter={() => setHoveredMovie(movie)}
                      onFocus={() => setHoveredMovie(movie)}
                      className={`group flex items-center justify-between gap-4 py-4 px-4 transition-colors ${
                        active ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span
                          className={`font-mono text-xs w-8 shrink-0 ${
                            active ? 'text-[#e6323a]' : 'text-[#616470]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <h2 className="font-display text-xl font-bold text-[#f4f2ec] group-hover:text-[#e6323a] transition-colors truncate">
                            {movie.title}
                          </h2>
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#616470] truncate mt-0.5">
                            {movie.director ? `${movie.director} / ` : ''}
                            {movie.genre || 'Cinema'} / {movie.release_year || 2024}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[#f4f2ec]">
                          <Star className="w-3.5 h-3.5 fill-[#e6323a] text-[#e6323a]" />
                          {Number(movie.rating || 9.0).toFixed(1)}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#989aa3] group-hover:text-[#f4f2ec]" />
                      </div>
                    </Link>
                  )
                })}
              </div>

              {activeAmbient && (
                <div className="hidden lg:block lg:col-span-5 sticky top-24">
                  <Link
                    href={`/top-movies/${activeAmbient.id}`}
                    className="block bg-[#0d0e12] border border-[#22242d] p-4"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                      <ImageWithFallback
                        src={activeAmbient.backdrop_url || activeAmbient.image_url}
                        alt={activeAmbient.title}
                        fill
                        sizes="40vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="mt-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e6323a]">
                        ARCHIVE PRINT / {activeAmbient.release_year || 2024}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#f4f2ec]">
                        {activeAmbient.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#989aa3] leading-relaxed">
                        {activeAmbient.description}
                      </p>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
