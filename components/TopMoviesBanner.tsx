import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Star } from 'lucide-react'
import type { TopMovie } from '../lib/supabase'
import ImageWithFallback from './ui/ImageWithFallback'
import TiltCinemaCard from './cinema/TiltCinemaCard'
import KineticTitle from './cinema/KineticTitle'

interface TopMoviesBannerProps {
  movies: TopMovie[]
}

export default function TopMoviesBanner({ movies }: TopMoviesBannerProps) {
  const [spotlightIdx, setSpotlightIdx] = useState(0)

  if (!movies.length) return null

  const spotlightList = movies.slice(0, 6)
  const activeMovie = spotlightList[spotlightIdx] || spotlightList[0]
  const galleryMovies = movies.slice(0, 4)

  return (
    <section className="relative overflow-hidden py-24 border-b border-[#22242d] bg-[#060608]">
      {/* Dynamic Blurred B&W Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-30">
        <AnimatePresence mode="wait">
          <motion.div
            key={`top-bg-${activeMovie.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            <ImageWithFallback
              src={activeMovie.backdrop_url || activeMovie.image_url}
              alt=""
              fill
              sizes="100vw"
              className="object-cover grayscale contrast-125 brightness-[0.4] blur-[18px] scale-110"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#060608] via-[#060608]/55 to-[#060608]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <span className="hz-eyebrow block mb-2">Top Films</span>
            <KineticTitle
              as="h2"
              className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#f4f2ec]"
            >
              Essential <span className="font-serif italic font-normal normal-case text-[#d6d3cb]">Cinema</span>
            </KineticTitle>
          </div>
          <Link
            href="/top-movies"
            className="text-xs font-semibold uppercase tracking-[0.12em] text-[#f4f2ec] hover:text-[#e6323a] transition-colors"
          >
            View All Top Films
          </Link>
        </div>

        {/* Interactive Screening Index + Live Preview */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {spotlightList.map((movie, idx) => {
              const active = idx === spotlightIdx
              return (
                <Link
                  key={movie.id}
                  href={`/top-movies/${movie.id}`}
                  onMouseEnter={() => setSpotlightIdx(idx)}
                  onFocus={() => setSpotlightIdx(idx)}
                  className={`group relative flex items-center justify-between gap-4 py-4 px-3 sm:px-4 transition-colors ${
                    active ? 'bg-[#121318]' : 'hover:bg-[#0e0f14]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="screeningIndexRail"
                      className="absolute left-0 inset-y-0 w-[3px] bg-[#e6323a]"
                    />
                  )}
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs w-6 shrink-0 ${
                        active ? 'text-[#e6323a]' : 'text-[#616470]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`font-display text-lg sm:text-xl font-semibold uppercase truncate transition-colors ${
                          active ? 'text-[#f4f2ec]' : 'text-[#989aa3] group-hover:text-[#f4f2ec]'
                        }`}
                      >
                        {movie.title}
                      </h3>
                      <p className="text-xs text-[#616470] truncate mt-0.5">
                        {movie.director ? `${movie.director} · ` : ''}
                        {movie.release_year || 2024}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[#f4f2ec] shrink-0">
                    <Star className="w-3.5 h-3.5 fill-[#e6323a] text-[#e6323a]" />
                    {Number(movie.rating || 9.0).toFixed(1)}
                  </span>
                </Link>
              )
            })}
          </div>

          <div className="lg:col-span-5">
            <Link
              href={`/top-movies/${activeMovie.id}`}
              className="block h-full bg-[#0d0e12] border border-[#22242d] hover:border-[#f4f2ec]/40 transition-colors p-4"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`monitor-${activeMovie.id}`}
                    initial={{ opacity: 0, scale: 1.05, filter: 'grayscale(100%) blur(4px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'grayscale(0%) blur(0px)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <ImageWithFallback
                      src={activeMovie.backdrop_url || activeMovie.image_url}
                      alt={activeMovie.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <span className="font-serif italic text-xl text-[#f4f2ec]">
                    {activeMovie.title}
                  </span>
                  <span className="px-2 py-0.5 bg-[#0b0c0f] text-[11px] font-mono text-[#f4f2ec]">
                    {activeMovie.runtime || '2h 20m'}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#989aa3] line-clamp-2 leading-relaxed">
                {activeMovie.description}
              </p>
            </Link>
          </div>
        </div>

        {/* 3D Tilt Poster Row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
          {galleryMovies.map((movie, idx) => (
            <Link key={movie.id} href={`/top-movies/${movie.id}`} className="block">
              <TiltCinemaCard maxTilt={6}>
                <div className="bg-[#0d0e12] border border-[#22242d] group-hover:border-[#f4f2ec]/45 transition-colors p-2">
                  <div className="relative aspect-[2/3] w-full overflow-hidden bg-black">
                    <ImageWithFallback
                      src={movie.image_url}
                      alt={movie.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className={`object-cover group-hover:scale-105 ${
                        idx % 2 === 1 ? 'hz-silver-pull' : 'transition-transform duration-700'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/75 via-transparent to-transparent opacity-70 group-hover:opacity-35 transition-opacity" />
                    <div className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-[#0b0c0f] inline-flex items-center gap-1 font-mono text-[11px] text-[#f4f2ec]">
                      <Star className="w-3 h-3 fill-[#e6323a] text-[#e6323a]" />
                      {Number(movie.rating || 9.0).toFixed(1)}
                    </div>
                  </div>
                  <div className="pt-3 pb-1 px-1">
                    <p className="text-[11px] text-[#616470] truncate">
                      {movie.release_year || 2024} · {movie.genre || 'Cinema'}
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold uppercase text-[#f4f2ec] group-hover:text-[#e6323a] transition-colors truncate">
                      {movie.title}
                    </h3>
                  </div>
                </div>
              </TiltCinemaCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
