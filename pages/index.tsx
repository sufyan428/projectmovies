import { useState, useEffect } from 'react'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroCarousel from '../components/HeroCarousel'
import TopMoviesBanner from '../components/TopMoviesBanner'
import VideoEditsBanner from '../components/VideoEditsBanner'
import NewsletterSection from '../components/NewsletterSection'
import SEOHead from '../components/ui/SEOHead'
import ImageWithFallback from '../components/ui/ImageWithFallback'
import {
  supabase,
  Debate,
  UnderratedMovie,
  Blog,
  Journey,
  getFallbackDebates,
  getFallbackUnderratedMovies,
  getFallbackBlogs,
  getFallbackJourneys,
} from '../lib/supabase'
import { FiArrowRight, FiStar } from 'react-icons/fi'

export default function Home() {
  const [featuredDebate, setFeaturedDebate] = useState<Debate | null>(getFallbackDebates()[0] || null)
  const [underrated, setUnderrated] = useState<UnderratedMovie[]>(getFallbackUnderratedMovies().slice(0, 4))
  const [blogs, setBlogs] = useState<Blog[]>(getFallbackBlogs().slice(0, 2))
  const [journeys, setJourneys] = useState<Journey[]>(getFallbackJourneys().slice(0, 3))

  useEffect(() => {
    const load = async () => {
      const [debRes, undRes, blogRes, jRes] = await Promise.all([
        supabase.from('debates').select('*').eq('is_active', true).order('created_at', { ascending: false }).limit(1),
        supabase.from('underrated_movies').select('*').eq('is_published', true).order('rating', { ascending: false }).limit(4),
        supabase.from('blogs').select('*').eq('is_published', true).order('created_at', { ascending: false }).limit(2),
        supabase.from('journeys').select('*').order('order_index').limit(3),
      ])
      if (debRes.data && debRes.data.length > 0) setFeaturedDebate(debRes.data[0])
      if (undRes.data && undRes.data.length > 0) setUnderrated(undRes.data)
      if (blogRes.data && blogRes.data.length > 0) setBlogs(blogRes.data)
      if (jRes.data && jRes.data.length > 0) setJourneys(jRes.data)
    }
    load().catch(() => {})
  }, [])

  const totalVotes =
    (featuredDebate?.movie1_votes || 0) + (featuredDebate?.movie2_votes || 0)
  const pct1 = totalVotes > 0 ? Math.round(((featuredDebate?.movie1_votes || 0) / totalVotes) * 100) : 50
  const pct2 = 100 - pct1

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead
        title="HighZone | Curated Cinema Archive & Film Criticism"
        description="Editorial film archive featuring weekly top selections, hidden gems, curated video montages, community debates, filmmaker journeys, and essays."
      />

      <Header />

      <main>
        {/* Full-Bleed Widescreen Cinema Hero */}
        <HeroCarousel />

        {/* 01 / Weekly Essential Selection (2:3 Posters) */}
        <TopMoviesBanner />

        {/* 02 / Featured Debate Arena Spotlight */}
        {featuredDebate && (
          <section className="py-16 sm:py-20 border-b border-[#24242b] bg-[#0c0c0f]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="hz-eyebrow">02 / Community Verdict</span>
                  <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#f5f2eb] mt-2">
                    Featured Debate
                  </h2>
                </div>
                <Link
                  href="/debates"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#d4a253] hover:text-[#e4b86b] transition-colors"
                >
                  <span>Enter Debate Arena</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="hz-card p-6 sm:p-10">
                <p className="font-serif italic text-2xl sm:text-3xl text-[#f5f2eb] text-center max-w-3xl mx-auto mb-8">
                  &ldquo;{featuredDebate.debate_topic}&rdquo;
                </p>

                <div className="grid grid-cols-1 md:grid-cols-11 gap-6 items-center">
                  <div className="md:col-span-5 flex items-center gap-5 bg-[#17171c] border border-[#24242b] p-4">
                    <div className="relative w-20 sm:w-24 aspect-[2/3] shrink-0 overflow-hidden bg-black">
                      <ImageWithFallback
                        src={featuredDebate.movie1_image}
                        alt={featuredDebate.movie1_title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a253]">
                        Contender A
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#f5f2eb] mt-1">
                        {featuredDebate.movie1_title}
                      </h3>
                      <p className="font-mono text-xs text-[#a3a099] mt-2">
                        {featuredDebate.movie1_votes || 0} votes ({pct1}%)
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-1 text-center">
                    <span className="inline-flex w-10 h-10 items-center justify-center border border-[#d4a253]/50 font-serif italic text-lg text-[#d4a253]">
                      vs
                    </span>
                  </div>

                  <div className="md:col-span-5 flex items-center gap-5 bg-[#17171c] border border-[#24242b] p-4">
                    <div className="relative w-20 sm:w-24 aspect-[2/3] shrink-0 overflow-hidden bg-black">
                      <ImageWithFallback
                        src={featuredDebate.movie2_image}
                        alt={featuredDebate.movie2_title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a3a099]">
                        Contender B
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#f5f2eb] mt-1">
                        {featuredDebate.movie2_title}
                      </h3>
                      <p className="font-mono text-xs text-[#a3a099] mt-2">
                        {featuredDebate.movie2_votes || 0} votes ({pct2}%)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Split Vote Bar */}
                <div className="mt-6">
                  <div className="h-1.5 w-full bg-[#24242b] flex overflow-hidden">
                    <div className="h-full bg-[#d4a253]" style={{ width: `${pct1}%` }} />
                    <div className="h-full bg-[#6e6b65]" style={{ width: `${pct2}%` }} />
                  </div>
                  <div className="mt-5 text-center">
                    <Link href="/debates" className="hz-btn-gold">
                      <span>Cast Your Vote &amp; Join Discussion</span>
                      <FiArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 03 / Curated Video Montages */}
        <VideoEditsBanner />

        {/* 04 / Hidden Gems (Underrated Spotlight) */}
        <section className="py-16 sm:py-20 border-b border-[#24242b] bg-[#0c0c0f]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="hz-eyebrow">04 / Off the Mainstream</span>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#f5f2eb] mt-2">
                  Hidden Gems Worth Rediscovering
                </h2>
              </div>
              <Link
                href="/underrated-movies"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#d4a253] hover:text-[#e4b86b] transition-colors"
              >
                <span>Browse All Hidden Gems</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {underrated.map((movie) => (
                <Link
                  key={movie.id}
                  href={`/underrated-movies/${movie.id}`}
                  className="group hz-card overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#111114]">
                    <ImageWithFallback
                      src={movie.image_url}
                      alt={movie.title}
                      fill
                      className="object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                    />
                    {movie.rating && (
                      <div className="absolute top-3 right-3 px-2 py-0.5 bg-[#09090b]/85 border border-[#d4a253]/40 font-mono text-[10px] text-[#d4a253] inline-flex items-center gap-1">
                        <FiStar className="w-2.5 h-2.5 fill-current" />
                        <span>{Number(movie.rating).toFixed(1)}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#d4a253]">
                        {movie.genre || 'Hidden Gem'} · {movie.release_year || '2022'}
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-[#f5f2eb] group-hover:text-[#d4a253] transition-colors mt-1">
                        {movie.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#a3a099] line-clamp-2 leading-relaxed">
                        {movie.why_underrated || movie.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#24242b] font-mono text-[11px] text-[#a3a099] flex items-center justify-between">
                      <span>{movie.director || 'Auteur'}</span>
                      <span className="text-[#f5f2eb] group-hover:text-[#d4a253]">Inspect</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / Editorial Magazine Split: Journal Essays + Auteur Journeys */}
        <section className="py-16 sm:py-20 border-b border-[#24242b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Journal Essays */}
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <span className="hz-eyebrow">05 / The Journal</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#f5f2eb] mt-2">
                    Essays on Film Craft
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="text-xs font-mono uppercase tracking-[0.12em] text-[#d4a253] hover:text-[#e4b86b] inline-flex items-center gap-1.5"
                >
                  <span>All Essays</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-6">
                {blogs.map((blog) => (
                  <Link
                    key={blog.id}
                    href={`/blog/${blog.id}`}
                    className="group hz-card overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                  >
                    <div className="relative sm:col-span-5 aspect-video sm:aspect-auto sm:min-h-[175px] bg-black overflow-hidden">
                      <ImageWithFallback
                        src={blog.image_url}
                        alt={blog.title}
                        fill
                        className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      />
                    </div>
                    <div className="sm:col-span-7 p-5 flex flex-col justify-between">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a253]">
                          {blog.read_time || '5 min read'}
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#f5f2eb] group-hover:text-[#d4a253] transition-colors mt-1 leading-snug">
                          {blog.title}
                        </h3>
                        <p className="mt-2 text-xs text-[#a3a099] line-clamp-2 leading-relaxed">
                          {blog.description}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#f5f2eb] group-hover:text-[#d4a253]">
                        <span>Read Essay</span>
                        <FiArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Auteur Journeys */}
            <div className="lg:col-span-5">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <span className="hz-eyebrow">06 / Retrospectives</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#f5f2eb] mt-2">
                    Auteur Journeys
                  </h2>
                </div>
                <Link
                  href="/journeys"
                  className="text-xs font-mono uppercase tracking-[0.12em] text-[#d4a253] hover:text-[#e4b86b] inline-flex items-center gap-1.5"
                >
                  <span>All Profiles</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-4">
                {journeys.map((journey) => (
                  <Link
                    key={journey.id}
                    href={`/journeys/${journey.id}`}
                    className="group hz-card p-4 flex items-center gap-4"
                  >
                    <div className="relative w-20 h-24 shrink-0 overflow-hidden bg-[#17171c] border border-[#24242b]">
                      <ImageWithFallback
                        src={journey.image_url}
                        alt={journey.person_name}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a253]">
                        {journey.category}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#f5f2eb] group-hover:text-[#d4a253] transition-colors mt-0.5">
                        {journey.person_name}
                      </h3>
                      <p className="text-xs text-[#a3a099] line-clamp-2 mt-1">
                        {journey.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Real Supabase Newsletter */}
        <NewsletterSection />
      </main>

      <Footer />
    </div>
  )
}
