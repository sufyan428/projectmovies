import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Flame, Star } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroCarousel from '../components/HeroCarousel'
import FilmSprocketStrip, { type FilmstripFrame } from '../components/cinema/FilmSprocketStrip'
import TopMoviesBanner from '../components/TopMoviesBanner'
import VideoEditsBanner from '../components/VideoEditsBanner'
import NewsletterSection from '../components/NewsletterSection'
import ImageWithFallback from '../components/ui/ImageWithFallback'
import SEOHead from '../components/ui/SEOHead'
import TiltCinemaCard from '../components/cinema/TiltCinemaCard'
import KineticTitle from '../components/cinema/KineticTitle'
import {
  supabase,
  type Blog,
  type Carousel,
  type Debate,
  type Edit,
  type Journey,
  type TopMovie,
  type UnderratedMovie,
} from '../lib/supabase'
import {
  SEED_BLOGS,
  SEED_CAROUSEL,
  SEED_DEBATES,
  SEED_EDITS,
  SEED_JOURNEYS,
  SEED_TOP_MOVIES,
  SEED_UNDERRATED_MOVIES,
} from '../lib/seedData'

export default function HomePage() {
  const [slides, setSlides] = useState<Carousel[]>(SEED_CAROUSEL)
  const [topMovies, setTopMovies] = useState<TopMovie[]>(SEED_TOP_MOVIES)
  const [underrated, setUnderrated] = useState<UnderratedMovie[]>(SEED_UNDERRATED_MOVIES)
  const [edits, setEdits] = useState<Edit[]>(SEED_EDITS)
  const [featuredDebate, setFeaturedDebate] = useState<Debate>(SEED_DEBATES[0])
  const [blogs, setBlogs] = useState<Blog[]>(SEED_BLOGS)
  const [journeys, setJourneys] = useState<Journey[]>(SEED_JOURNEYS)
  const [hoveredSide, setHoveredSide] = useState<'none' | 'left' | 'right'>('none')

  useEffect(() => {
    let active = true
    async function load() {
      const [cRes, tRes, uRes, eRes, dRes, bRes, jRes] = await Promise.all([
        supabase
          .from('carousel')
          .select('*')
          .eq('is_active', true)
          .order('order_index', { ascending: true }),
        supabase
          .from('top_movies')
          .select('*')
          .eq('is_published', true)
          .order('rating', { ascending: false })
          .limit(8),
        supabase
          .from('underrated_movies')
          .select('*')
          .eq('is_published', true)
          .order('rating', { ascending: false })
          .limit(4),
        supabase
          .from('edits')
          .select('*')
          .eq('is_published', true)
          .order('created_at', { ascending: false })
          .limit(6),
        supabase
          .from('debates')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false })
          .limit(1),
        supabase
          .from('blogs')
          .select('*')
          .eq('is_published', true)
          .order('created_at', { ascending: false })
          .limit(3),
        supabase
          .from('journeys')
          .select('*')
          .order('order_index', { ascending: true })
          .limit(4),
      ])

      if (!active) return
      if (cRes.data?.length) setSlides(cRes.data)
      if (tRes.data?.length) setTopMovies(tRes.data)
      if (uRes.data?.length) setUnderrated(uRes.data)
      if (eRes.data?.length) setEdits(eRes.data)
      if (dRes.data?.length) setFeaturedDebate(dRes.data[0])
      if (bRes.data?.length) setBlogs(bRes.data)
      if (jRes.data?.length) setJourneys(jRes.data)
    }
    load()
    return () => {
      active = false
    }
  }, [])

  const totalVotes = (featuredDebate.movie1_votes || 0) + (featuredDebate.movie2_votes || 0)
  const leftPct = totalVotes
    ? Math.round(((featuredDebate.movie1_votes || 0) / totalVotes) * 100)
    : 50
  const rightPct = 100 - leftPct

  const stripFrames: FilmstripFrame[] = [
    ...topMovies.slice(0, 6).map((m) => ({
      id: `t-${m.id}`,
      title: m.title,
      image: m.backdrop_url || m.image_url,
      meta: `${m.release_year || 2024}`,
      href: `/top-movies/${m.id}`,
    })),
    ...underrated.slice(0, 4).map((m) => ({
      id: `u-${m.id}`,
      title: m.title,
      image: m.backdrop_url || m.image_url,
      meta: 'VAULT',
      href: `/underrated-movies/${m.id}`,
    })),
  ]

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead
        title="Cinema Archive"
        description="HighZone is a futuristic 35mm cinema archive featuring curated films, hidden gems, widescreen edits, live debates, critic tickets, and print essays."
      />
      <Header />

      <main>
        {/* ACT I: 35mm Projection Room Hero */}
        <HeroCarousel slides={slides} />

        {/* ACT II: Continuous Perforated 35mm Filmstrip Marquee */}
        <FilmSprocketStrip frames={stripFrames} />

        {/* ACT III: Interactive Screening Room & 3D Tilt Posters */}
        <TopMoviesBanner movies={topMovies} />

        {/* ACT IV: Split-Screen Cinema Versus Arena Preview */}
        <section className="relative py-24 sm:py-28 border-b border-[#22242d] bg-[#060608]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
              <div>
                <span className="hz-eyebrow inline-flex items-center gap-2 mb-3">
                  <Flame className="w-3.5 h-3.5" />
                  ACT III / SPLIT-SCREEN VERSUS ARENA
                </span>
                <KineticTitle
                  as="h2"
                  className="font-display text-3xl sm:text-5xl font-extrabold text-[#f4f2ec] tracking-tight max-w-3xl"
                >
                  {featuredDebate.debate_topic}
                </KineticTitle>
              </div>
              <Link href="/debates" className="hz-btn-scarlet shrink-0">
                <span>Enter Debate Arena</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Interactive Split-Frame Widescreen Clash */}
            <div
              className="relative grid grid-cols-1 md:grid-cols-2 border border-[#22242d] bg-[#0d0e12] overflow-hidden"
              onMouseLeave={() => setHoveredSide('none')}
            >
              {/* Left Frame */}
              <Link
                href="/debates"
                onMouseEnter={() => setHoveredSide('left')}
                className="group relative aspect-[16/11] md:aspect-[4/3] overflow-hidden bg-black border-b md:border-b-0 md:border-r border-[#22242d]"
              >
                <ImageWithFallback
                  src={featuredDebate.movie1_image}
                  alt={featuredDebate.movie1_title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`object-cover transition-all duration-700 ${
                    hoveredSide === 'right'
                      ? 'grayscale contrast-125 brightness-75 blur-[2px] scale-100'
                      : 'grayscale-0 brightness-100 blur-0 group-hover:scale-105'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/95 via-[#060608]/25 to-transparent" />
                <div className="absolute top-4 left-4 px-2.5 py-1 bg-[#e6323a] font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                  CONTENDER 01 / {leftPct}%
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#f4f2ec]">
                    {featuredDebate.movie1_title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#989aa3]">
                    {(featuredDebate.movie1_votes || 0).toLocaleString()} ballots cast
                  </p>
                </div>
              </Link>

              {/* Right Frame */}
              <Link
                href="/debates"
                onMouseEnter={() => setHoveredSide('right')}
                className="group relative aspect-[16/11] md:aspect-[4/3] overflow-hidden bg-black"
              >
                <ImageWithFallback
                  src={featuredDebate.movie2_image}
                  alt={featuredDebate.movie2_title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`object-cover transition-all duration-700 ${
                    hoveredSide === 'left'
                      ? 'grayscale contrast-125 brightness-75 blur-[2px] scale-100'
                      : 'grayscale-0 brightness-100 blur-0 group-hover:scale-105'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/95 via-[#060608]/25 to-transparent" />
                <div className="absolute top-4 right-4 px-2.5 py-1 bg-[#f4f2ec] font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#060608]">
                  CONTENDER 02 / {rightPct}%
                </div>
                <div className="absolute bottom-6 left-6 right-6 md:text-right">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#f4f2ec]">
                    {featuredDebate.movie2_title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#989aa3]">
                    {(featuredDebate.movie2_votes || 0).toLocaleString()} ballots cast
                  </p>
                </div>
              </Link>

              {/* Center VS Aperture Medallion */}
              <div className="pointer-events-none hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#060608] border border-white/25 items-center justify-center font-display text-sm font-extrabold tracking-widest text-[#f4f2ec] shadow-[0_0_40px_rgba(0,0,0,0.9)]">
                VS
              </div>
            </div>

            {/* Split Tension Bar */}
            <div className="mt-4">
              <div className="h-2 w-full bg-[#14161c] overflow-hidden flex">
                <div
                  className="bg-[#e6323a] transition-all duration-700"
                  style={{ width: `${leftPct}%` }}
                />
                <div
                  className="bg-[#f4f2ec] transition-all duration-700"
                  style={{ width: `${rightPct}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#989aa3]">
                <span>{featuredDebate.movie1_title}</span>
                <span>{totalVotes.toLocaleString()} TOTAL VOTES</span>
                <span>{featuredDebate.movie2_title}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ACT V: The Cutting Room (Widescreen Video Edits) */}
        <VideoEditsBanner edits={edits} />

        {/* ACT VI: Underground Vault (Hidden Gems Contact Sheet) */}
        <section className="relative py-24 sm:py-28 border-b border-[#22242d] bg-[#060608]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
              <div>
                <span className="hz-eyebrow block mb-3">ACT V / UNDERGROUND VAULT</span>
                <KineticTitle
                  as="h2"
                  className="font-display text-3xl sm:text-5xl font-extrabold text-[#f4f2ec] tracking-tight"
                >
                  Hidden <span className="font-serif italic font-normal text-[#d6d3cb]">Gems</span>
                </KineticTitle>
              </div>
              <Link
                href="/underrated-movies"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#f4f2ec] hover:text-[#e6323a] transition-colors"
              >
                <span>Open Full Vault</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {underrated.slice(0, 4).map((movie, idx) => (
                <Link key={movie.id} href={`/underrated-movies/${movie.id}`} className="block">
                  <TiltCinemaCard maxTilt={5}>
                    <div className="bg-[#0d0e12] border border-[#22242d] group-hover:border-[#f4f2ec]/45 transition-colors p-2.5">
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
                          VAULT 0{idx + 1}
                        </span>
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-[#060608]/85 border border-white/15 inline-flex items-center gap-1 font-mono text-[10px] text-[#f4f2ec]">
                          <Star className="w-3 h-3 fill-[#e6323a] text-[#e6323a]" />
                          {Number(movie.rating || 8.5).toFixed(1)}
                        </span>
                        <span className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity px-2 py-0.5 bg-[#e6323a] font-mono text-[9px] uppercase tracking-[0.16em] text-white">
                          FOCUS LOCKED
                        </span>
                      </div>
                      <div className="pt-3.5 pb-1 px-1">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#616470]">
                          {movie.genre || 'Independent'} / {movie.release_year || 2024}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-bold text-[#f4f2ec] group-hover:text-[#e6323a] transition-colors truncate">
                          {movie.title}
                        </h3>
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
        </section>

        {/* ACT VII: ARCHIVAL SILVER-HALIDE PRINT EDITION (High-Contrast Light Broadsheet Band!) */}
        <section className="relative py-24 sm:py-28 bg-[#f2efe9] text-[#0a0a0d] border-b border-[#d5d0c5]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
            {/* Left 7 Cols: Print Cinema Journal */}
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between gap-4 pb-6 border-b border-[#0a0a0d]/20">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e6323a] block mb-2">
                    ACT VI / SILVER-HALIDE PRINT EDITION
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0a0a0d] tracking-tight">
                    Cinema <span className="font-serif italic font-normal">Journal</span>
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="font-mono text-xs uppercase tracking-[0.16em] text-[#0a0a0d] hover:text-[#e6323a] transition-colors inline-flex items-center gap-1"
                >
                  <span>All Issues</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="mt-8 divide-y divide-[#0a0a0d]/15">
                {blogs.slice(0, 3).map((post, idx) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.id}`}
                    className="group py-6 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                  >
                    <div className="sm:col-span-5 relative aspect-[16/10] overflow-hidden bg-[#0a0a0d]">
                      <ImageWithFallback
                        src={post.image_url}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 280px"
                        className="object-cover hz-silver-pull group-hover:scale-105"
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e6323a]">
                        ISSUE 0{idx + 1} / ESSAY / {post.read_time || '6 min'}
                      </span>
                      <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#0a0a0d] group-hover:text-[#e6323a] transition-colors leading-tight">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4a4c54] line-clamp-2 leading-relaxed">
                        {post.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Auteur Darkroom Portraits */}
            <div className="lg:col-span-5">
              <div className="flex items-end justify-between gap-4 pb-6 border-b border-[#0a0a0d]/20">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e6323a] block mb-2">
                    DARKROOM PORTRAITS
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0a0a0d] tracking-tight">
                    Auteur <span className="font-serif italic font-normal">Journeys</span>
                  </h2>
                </div>
                <Link
                  href="/journeys"
                  className="font-mono text-xs uppercase tracking-[0.16em] text-[#0a0a0d] hover:text-[#e6323a] transition-colors inline-flex items-center gap-1"
                >
                  <span>Explore</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {journeys.slice(0, 4).map((person) => (
                  <Link
                    key={person.id}
                    href={`/journeys/${person.id}`}
                    className="group bg-[#e8e4db] border border-[#0a0a0d]/15 hover:border-[#0a0a0d] transition-colors p-2"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0a0a0d]">
                      <ImageWithFallback
                        src={person.image_url}
                        alt={person.person_name}
                        fill
                        sizes="(max-width: 640px) 50vw, 240px"
                        className="object-cover object-top hz-silver-pull group-hover:scale-105"
                      />
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#0a0a0d]/85 font-mono text-[9px] uppercase tracking-[0.16em] text-[#f2efe9]">
                        {person.category}
                      </span>
                    </div>
                    <div className="pt-2.5 pb-1 px-1">
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#0a0a0d] group-hover:text-[#e6323a] transition-colors truncate">
                        {person.person_name}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ACT VIII: Sunday Projection Dispatch */}
        <NewsletterSection />
      </main>

      <Footer />
    </div>
  )
}
