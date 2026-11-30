import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, Star } from 'lucide-react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import SEOHead from '../../components/ui/SEOHead'
import TiltCinemaCard from '../../components/cinema/TiltCinemaCard'
import KineticTitle from '../../components/cinema/KineticTitle'
import LiveTimecode from '../../components/cinema/LiveTimecode'
import { supabase, type UnderratedMovie } from '../../lib/supabase'
import { SEED_UNDERRATED_MOVIES } from '../../lib/seedData'

export default function UnderratedMoviesPage() {
  const [movies, setMovies] = useState<UnderratedMovie[]>(SEED_UNDERRATED_MOVIES)
  const [search, setSearch] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')

  useEffect(() => {
    let active = true
    supabase
      .from('underrated_movies')
      .select('*')
      .eq('is_published', true)
      .order('rating', { ascending: false })
      .then(({ data }) => {
        if (active && data?.length) setMovies(data)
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
    return ['All', ...Array.from(set).slice(0, 8)]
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

  const vaultBg = filtered[0]?.backdrop_url || movies[0]?.backdrop_url || ''

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead
        title="Hidden Gems"
        description="The Underground Vault: overlooked films, cult thrillers, and midnight classics brought into sharp focus."
      />
      <Header />

      <main className="relative pt-24 pb-24 overflow-hidden">
        {/* Mysterious Blurred B&W Darkroom Fog */}
        {vaultBg && (
          <div className="pointer-events-none absolute top-0 inset-x-0 h-[500px] overflow-hidden opacity-30">
            <ImageWithFallback
              src={vaultBg}
              alt=""
              fill
              sizes="100vw"
              className="object-cover grayscale contrast-150 brightness-[0.3] blur-[16px] scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/80 via-[#060608]/60 to-[#060608]" />
          </div>
        )}

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="pt-6 pb-10 border-b border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <span className="hz-eyebrow">UNDERGROUND VAULT / 35MM CONTACT SHEET</span>
              <LiveTimecode prefix="VAULT" />
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <KineticTitle
                  as="h1"
                  className="font-display text-4xl sm:text-6xl font-extrabold text-[#f4f2ec] tracking-tight"
                >
                  Hidden <span className="font-serif italic font-normal text-[#d6d3cb]">Gems</span>
                </KineticTitle>
                <p className="mt-3 text-sm sm:text-base text-[#989aa3] max-w-xl">
                  Overlooked masterworks pulled from the darkroom archive. Glide across any negative
                  frame to snap it from silver-gelatin blur into crisp Technicolor focus.
                </p>
              </div>

              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-[#616470] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search hidden gems..."
                  aria-label="Search hidden gems"
                  className="hz-input pl-10"
                />
              </div>
            </div>
          </div>

          {/* Genre Filter Strip */}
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
                      : 'border-[#22242d] bg-[#0d0e12] text-[#989aa3] hover:text-[#f4f2ec]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="vaultGenrePill"
                      className="absolute inset-0 bg-[#e6323a]"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{genre}</span>
                </button>
              )
            })}
            <span className="ml-auto font-mono text-[11px] text-[#616470] shrink-0 pl-4">
              {filtered.length} REELS
            </span>
          </div>

          {/* 35mm Contact Sheet Focus-Pull Grid */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((movie, idx) => (
              <Link key={movie.id} href={`/underrated-movies/${movie.id}`} className="block">
                <TiltCinemaCard maxTilt={5}>
                  <div className="bg-[#0d0e12] border border-[#22242d] group-hover:border-[#f4f2ec]/50 transition-colors p-2.5 h-full flex flex-col">
                    <div className="relative aspect-[2/3] w-full overflow-hidden bg-black">
                      <ImageWithFallback
                        src={movie.image_url}
                        alt={movie.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover hz-blur-pull group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-transparent to-transparent" />
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#060608]/85 border border-white/15 font-mono text-[9px] uppercase tracking-[0.16em] text-[#f4f2ec]">
                        NEG {String(idx + 1).padStart(2, '0')}A
                      </span>
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-[#060608]/85 border border-white/15 inline-flex items-center gap-1 font-mono text-[10px] text-[#f4f2ec]">
                        <Star className="w-3 h-3 fill-[#e6323a] text-[#e6323a]" />
                        {Number(movie.rating || 8.5).toFixed(1)}
                      </span>
                      <span className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity px-2 py-0.5 bg-[#e6323a] font-mono text-[9px] uppercase tracking-[0.16em] text-white">
                        FOCUS LOCKED
                      </span>
                    </div>

                    <div className="pt-3.5 pb-1 px-1 flex-1 flex flex-col">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#616470] truncate">
                        {movie.genre || 'Independent'} / {movie.release_year || 2024}
                      </p>
                      <h2 className="mt-1 font-display text-lg font-bold text-[#f4f2ec] group-hover:text-[#e6323a] transition-colors truncate">
                        {movie.title}
                      </h2>
                      <p className="mt-1.5 text-xs text-[#989aa3] line-clamp-2 leading-relaxed">
                        {movie.description}
                      </p>
                    </div>
                  </div>
                </TiltCinemaCard>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
