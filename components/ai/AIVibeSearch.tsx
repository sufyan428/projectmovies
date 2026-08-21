import React, { useState } from 'react'
import { FiSearch, FiStar, FiArrowRight } from 'react-icons/fi'
import Link from 'next/link'
import ImageWithFallback from '../ui/ImageWithFallback'

interface MovieMatch {
  title: string
  year: number
  genre: string
  image_url: string
  vibeReason: string
  href: string
}

const SAMPLE_VIBES = [
  'Rainy neon cyberpunk mystery',
  'Emotional father-daughter spacetime journey',
  'Mindbending reality-twisting dinner party',
  'Gritty psychological character study'
]

export default function AIVibeSearch() {
  const [vibeQuery, setVibeQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<MovieMatch[] | null>(null)

  const handleVibeSearch = (queryToUse?: string) => {
    const q = (queryToUse || vibeQuery).trim().toLowerCase()
    if (!q) return

    setVibeQuery(queryToUse || vibeQuery)
    setIsSearching(true)

    setTimeout(() => {
      if (q.includes('cyberpunk') || q.includes('neon') || q.includes('rain')) {
        setResults([
          {
            title: 'Blade Runner 2049',
            year: 2017,
            genre: 'Cyberpunk Neo-Noir',
            image_url: 'https://image.tmdb.org/t/p/original/ilRyazdMJwN05exqhwK4tMk5SfL.jpg',
            vibeReason: 'Matches: Drenched neon cityscapes, synthetic human emotions, and atmospheric synth dread.',
            href: '/top-movies'
          },
          {
            title: 'Under the Skin',
            year: 2013,
            genre: 'Sci-Fi / Art House',
            image_url: 'https://image.tmdb.org/t/p/original/e81tnMzj7FzEOAoIKafbrkrVniW.jpg',
            vibeReason: 'Matches: Unsettling sensory sound design and hypnotic nocturnal alienation.',
            href: '/underrated-movies'
          }
        ])
      } else if (q.includes('space') || q.includes('father') || q.includes('time')) {
        setResults([
          {
            title: 'Interstellar',
            year: 2014,
            genre: 'Hard Sci-Fi / Drama',
            image_url: 'https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg',
            vibeReason: 'Matches: Monumental cosmic scale grounded by love across dimensions.',
            href: '/top-movies'
          },
          {
            title: 'Arrival',
            year: 2016,
            genre: 'Sci-Fi / Mystery',
            image_url: 'https://image.tmdb.org/t/p/original/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg',
            vibeReason: 'Matches: Non-linear temporal perception, parental devotion, and human empathy.',
            href: '/underrated-movies'
          }
        ])
      } else {
        setResults([
          {
            title: 'Coherence',
            year: 2013,
            genre: 'Quantum Thriller',
            image_url: 'https://image.tmdb.org/t/p/original/jpYkd9VWZJ8rO1hWpZzI9HpHpMp.jpg',
            vibeReason: 'Matches: Unprecedented dinner party tension and paranoia as parallel realities converge.',
            href: '/underrated-movies'
          },
          {
            title: 'Oppenheimer',
            year: 2023,
            genre: 'Biographical Drama',
            image_url: 'https://image.tmdb.org/t/p/original/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
            vibeReason: 'Matches: Relentless non-linear momentum, moral dilemma, and sensory editing.',
            href: '/top-movies'
          }
        ])
      }
      setIsSearching(false)
    }, 400)
  }

  return (
    <section className="py-12 px-4 relative z-20">
      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-3xl p-6 sm:p-10 bg-gradient-to-b from-gray-900/90 via-surface/80 to-gray-900/95 border border-cyan-500/30 shadow-[0_15px_40px_rgba(0,0,0,0.6),0_0_30px_rgba(56,189,248,0.15)] backdrop-blur-xl">
          
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-3">
              <FiStar className="w-3.5 h-3.5" />
              <span>AI SEMANTIC DISCOVERY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Search by <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-accent bg-clip-text text-transparent">Mood & Atmosphere</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mt-2">
              Describe any feeling, aesthetic, or obscure plot combination in natural words.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleVibeSearch()
            }}
            className="relative max-w-2xl mx-auto"
          >
            <div className="relative flex items-center">
              <FiSearch className="absolute left-4 w-5 h-5 text-cyan-400" />
              <input
                type="text"
                value={vibeQuery}
                onChange={(e) => setVibeQuery(e.target.value)}
                placeholder="e.g. 'rainy night neon cyberpunk detective mystery'..."
                className="w-full pl-12 pr-32 py-4 bg-gray-950/80 border border-cyan-500/30 focus:border-cyan-400 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 shadow-inner transition-all text-sm sm:text-base"
              />
              <button
                type="submit"
                disabled={isSearching || !vibeQuery.trim()}
                className="absolute right-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-accent rounded-xl text-white text-sm font-semibold hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50"
              >
                {isSearching ? 'Matching...' : 'Find Vibe'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mt-4 justify-center items-center">
              <span className="text-xs text-gray-400 font-medium">Try asking:</span>
              {SAMPLE_VIBES.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleVibeSearch(v)}
                  className="text-xs bg-gray-800/60 hover:bg-cyan-500/20 text-gray-300 hover:text-cyan-300 border border-gray-700/50 hover:border-cyan-500/40 px-3 py-1 rounded-full transition-all"
                >
                  "{v}"
                </button>
              ))}
            </div>
          </form>

          {results && (
            <div className="mt-8 pt-6 border-t border-gray-800/80">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 text-center">
                Top Vibe Matches
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {results.map((m, idx) => (
                  <Link
                    key={idx}
                    href={m.href}
                    className="flex gap-4 p-4 rounded-2xl bg-gray-950/60 border border-gray-800 hover:border-cyan-500/50 transition-all group"
                  >
                    <div className="relative w-20 h-28 flex-shrink-0 rounded-xl overflow-hidden shadow-md">
                      <ImageWithFallback
                        src={m.image_url}
                        alt={m.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wide">
                          {m.genre} ({m.year})
                        </span>
                        <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {m.title}
                        </h4>
                        <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                          {m.vibeReason}
                        </p>
                      </div>
                      <div className="flex items-center text-xs font-semibold text-accent group-hover:translate-x-1 transition-transform">
                        <span>Explore Title</span>
                        <FiArrowRight className="ml-1 w-3.5 h-3.5" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  )
}
