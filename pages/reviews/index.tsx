import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Search, Star } from 'lucide-react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import SEOHead from '../../components/ui/SEOHead'
import KineticTitle from '../../components/cinema/KineticTitle'
import LiveTimecode from '../../components/cinema/LiveTimecode'
import { supabase, type Review } from '../../lib/supabase'
import { SEED_REVIEWS } from '../../lib/seedData'

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(SEED_REVIEWS)
  const [filter, setFilter] = useState<'all' | 'good' | 'bad'>('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    let active = true
    supabase
      .from('reviews')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (active && data?.length) setReviews(data)
      })
    return () => {
      active = false
    }
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return reviews.filter((r) => {
      const verdictMatch = filter === 'all' || r.why_good_bad === filter
      const queryMatch =
        !q ||
        r.movie_name.toLowerCase().includes(q) ||
        r.review_text.toLowerCase().includes(q) ||
        (r.user_name || '').toLowerCase().includes(q)
      return verdictMatch && queryMatch
    })
  }, [reviews, filter, search])

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead
        title="Film Reviews"
        description="Honest cinema critic tickets and screening verdicts written by the HighZone community."
      />
      <Header />

      <main className="pt-24 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Masthead */}
          <div className="pt-6 pb-10 border-b border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <span className="hz-eyebrow">BOX OFFICE VERDICTS / SCREENING TICKETS</span>
              <LiveTimecode prefix="CRITICS" />
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <KineticTitle
                  as="h1"
                  className="font-display text-4xl sm:text-6xl font-extrabold text-[#f4f2ec] tracking-tight"
                >
                  Critic{' '}
                  <span className="font-serif italic font-normal text-[#d6d3cb]">Reviews</span>
                </KineticTitle>
                <p className="mt-3 text-sm sm:text-base text-[#989aa3] max-w-xl">
                  Perforated screening stubs from the community: unfiltered craft notes stamped
                  Recommended or Flawed.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
                <div className="relative flex-1 sm:w-72">
                  <Search className="w-4 h-4 text-[#616470] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search film or critic..."
                    aria-label="Search reviews"
                    className="hz-input pl-10"
                  />
                </div>
                <Link href="/submit" className="hz-btn-scarlet shrink-0">
                  <span>Write a Review</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Verdict Filter Pills */}
          <div className="py-6 flex items-center gap-2">
            {(
              [
                { id: 'all', label: 'All Verdicts' },
                { id: 'good', label: 'Recommended' },
                { id: 'bad', label: 'Flawed' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] border transition-colors ${
                    active
                      ? 'border-[#e6323a] text-white'
                      : 'border-[#22242d] bg-[#0d0e12] text-[#989aa3] hover:text-[#f4f2ec]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="reviewVerdictPill"
                      className="absolute inset-0 bg-[#e6323a]"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
            <span className="ml-auto font-mono text-[11px] text-[#616470]">
              {filtered.length} {filtered.length === 1 ? 'STUB' : 'STUBS'}
            </span>
          </div>

          {/* Perforated Cinema Ticket Stub Grid */}
          {filtered.length === 0 ? (
            <div className="mt-8 p-14 bg-[#0d0e12] border border-[#22242d] text-center">
              <p className="font-display text-2xl font-bold text-[#f4f2ec]">
                No screening tickets match this filter.
              </p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((review, idx) => {
                const isGood = review.why_good_bad !== 'bad'
                return (
                  <article
                    key={review.id}
                    className="group hz-ticket flex flex-col overflow-visible transition-colors hover:border-[#f4f2ec]/45"
                  >
                    {/* Top Widescreen B&W -> Color Film Header */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                      <ImageWithFallback
                        src={
                          review.image_url ||
                          'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg'
                        }
                        alt={review.movie_name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover hz-silver-pull group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e12] via-[#060608]/20 to-transparent" />
                      <span
                        className={`absolute top-3 left-3 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${
                          isGood ? 'bg-[#f4f2ec] text-[#060608]' : 'bg-[#e6323a] text-white'
                        }`}
                      >
                        {isGood ? 'RECOMMENDED' : 'FLAWED'}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#060608]/85 border border-white/15 inline-flex items-center gap-1 font-mono text-[11px] text-[#f4f2ec]">
                        <Star className="w-3 h-3 fill-[#e6323a] text-[#e6323a]" />
                        {Number(review.rating || 8.0).toFixed(1)}
                      </span>
                    </div>

                    {/* Perforated Tear Line */}
                    <div className="border-t border-dashed border-[#2c2f3c] mx-4" />

                    {/* Ticket Stub Copy */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#616470]">
                          ADMIT ONE / STUB #{String(idx + 1).padStart(3, '0')}
                        </span>
                        <h2 className="mt-1.5 font-display text-2xl font-bold text-[#f4f2ec] leading-tight">
                          {review.movie_name}
                        </h2>
                        <p className="mt-3 text-sm text-[#c8c5bd] leading-relaxed">
                          {review.review_text}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#1e2029] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#989aa3]">
                        <span>CRITIC: {review.user_name || 'Guest Critic'}</span>
                        <span>
                          {review.created_at
                            ? new Date(review.created_at).toLocaleDateString('en-US', {
                                month: 'short',
                                year: 'numeric',
                              })
                            : 'ARCHIVED'}
                        </span>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
