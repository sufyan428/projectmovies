import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Star } from 'lucide-react'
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
      meta: `${m.release_year || 2024}`,
      href: `/underrated-movies/${m.id}`,
    })),
  ]

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead
        title="Cinema Archive"
        description="HighZone is a cinema archive for curated films, hidden gems, widescreen edits, debates, reviews, and essays."
      />
      <Header />

      <main>
        <HeroCarousel slides={slides} />
        <FilmSprocketStrip frames={stripFrames} />
        <TopMoviesBanner movies={topMovies} />

        {/* Split-Screen Debate Preview */}
        <section className="relative py-24 border-b border-[#22242d] bg-[#060608]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
              <div>
                <span className="hz-eyebrow block mb-2">Debate Arena</span>
                <KineticTitle
                  as="h2"
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#f4f2ec] max-w-3xl"
                >
                  {featuredDebate.debate_topic}
                </KineticTitle>
              </div>
              <Link href="/debates" className="hz-btn-scarlet shrink-0">
                Enter Arena
              </Link>
            </div>

            <div
              className="relative grid grid-cols-1 md:grid-cols-2 border border-[#22242d] bg-[#0d0e12] overflow-hidden"
              onMouseLeave={() => setHoveredSide('none')}
            >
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
                      ? 'grayscale contrast-125 brightness-75 blur-[2px]'
                      : 'grayscale-0 brightness-100 blur-0 group-hover:scale-105'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/95 via-[#060608]/25 to-transparent" />
                <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#e6323a] font-mono text-xs font-semibold text-white">
                  {leftPct}%
                </span>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#f4f2ec]">
                    {featuredDebate.movie1_title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#989aa3]">
                    {(featuredDebate.movie1_votes || 0).toLocaleString()} votes
                  </p>
                </div>
              </Link>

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
                      ? 'grayscale contrast-125 brightness-75 blur-[2px]'
                      : 'grayscale-0 brightness-100 blur-0 group-hover:scale-105'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/95 via-[#060608]/25 to-transparent" />
                <span className="absolute top-4 right-4 px-2.5 py-1 bg-[#f4f2ec] font-mono text-xs font-semibold text-[#060608]">
                  {rightPct}%
                </span>
                <div className="absolute bottom-6 left-6 right-6 md:text-right">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#f4f2ec]">
                    {featuredDebate.movie2_title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#989aa3]">
                    {(featuredDebate.movie2_votes || 0).toLocaleString()} votes
                  </p>
                </div>
              </Link>

              <div className="pointer-events-none hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#060608] border border-white/25 items-center justify-center font-display text-sm font-bold tracking-widest text-[#f4f2ec]">
                VS
              </div>
            </div>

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
              <div className="mt-2 flex items-center justify-between text-xs text-[#989aa3]">
                <span>{featuredDebate.movie1_title}</span>
                <span className="font-mono">{totalVotes.toLocaleString()} votes</span>
                <span>{featuredDebate.movie2_title}</span>
              </div>
            </div>
          </div>
        </section>

        <VideoEditsBanner edits={edits} />

        {/* Hidden Gems */}
        <section className="relative py-24 border-b border-[#22242d] bg-[#060608]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
              <div>
                <span className="hz-eyebrow block mb-2">Underground Vault</span>
                <KineticTitle
                  as="h2"
                  className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#f4f2ec]"
                >
                  Hidden <span className="font-serif italic font-normal normal-case text-[#d6d3cb]">Gems</span>
                </KineticTitle>
              </div>
              <Link
                href="/underrated-movies"
                className="text-xs font-semibold uppercase tracking-[0.12em] text-[#f4f2ec] hover:text-[#e6323a] transition-colors"
              >
                View All Gems
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {underrated.slice(0, 4).map((movie) => (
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
                        <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/80 via-transparent to-transparent" />
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-[#0b0c0f] inline-flex items-center gap-1 font-mono text-[11px] text-[#f4f2ec]">
                          <Star className="w-3 h-3 fill-[#e6323a] text-[#e6323a]" />
                          {Number(movie.rating || 8.5).toFixed(1)}
                        </span>
                      </div>
                      <div className="pt-3.5 pb-1 px-1">
                        <p className="text-[11px] text-[#616470]">
                          {movie.release_year || 2024} · {movie.genre || 'Independent'}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-semibold uppercase text-[#f4f2ec] group-hover:text-[#e6323a] transition-colors truncate">
                          {movie.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#989aa3] line-clamp-2 leading-relaxed">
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

        {/* Silver-Halide Print Edition Contrast Band */}
        <section className="relative py-24 bg-[#f2efe9] text-[#0a0a0d] border-b border-[#d5d0c5]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between gap-4 pb-6 border-b border-[#0a0a0d]/20">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e6323a] block mb-2">
                    Print Edition
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#0a0a0d]">
                    Cinema <span className="font-serif italic font-normal normal-case">Journal</span>
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0a0a0d] hover:text-[#e6323a] transition-colors"
                >
                  All Essays
                </Link>
              </div>

              <div className="mt-8 divide-y divide-[#0a0a0d]/15">
                {blogs.slice(0, 3).map((post) => (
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
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#e6323a]">
                        {post.read_time || '5 min read'}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#0a0a0d] group-hover:text-[#e6323a] transition-colors leading-snug">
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

            <div className="lg:col-span-5">
              <div className="flex items-end justify-between gap-4 pb-6 border-b border-[#0a0a0d]/20">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e6323a] block mb-2">
                    Portraits
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#0a0a0d]">
                    Auteur <span className="font-serif italic font-normal normal-case">Journeys</span>
                  </h2>
                </div>
                <Link
                  href="/journeys"
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0a0a0d] hover:text-[#e6323a] transition-colors"
                >
                  View All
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
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#0a0a0d] text-[10px] font-semibold uppercase tracking-[0.1em] text-[#f2efe9]">
                        {person.category}
                      </span>
                    </div>
                    <div className="pt-2.5 pb-1 px-1">
                      <h3 className="font-display text-base font-semibold uppercase text-[#0a0a0d] group-hover:text-[#e6323a] transition-colors truncate">
                        {person.person_name}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <NewsletterSection />
      </main>

      <Footer />
    </div>
  )
}
