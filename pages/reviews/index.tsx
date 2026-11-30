import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, Star } from 'lucide-react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import SEOHead from '../../components/ui/SEOHead'
import KineticTitle from '../../components/cinema/KineticTitle'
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
        description="Honest film verdicts and critic notes from the HighZone community."
      />
      <Header />

      <main className="pt-24 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="pt-6 pb-8 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="hz-eyebrow block mb-2">Community Criticism</span>
              <KineticTitle
                as="h1"
                className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#f4f2ec]"
              >
                Critic <span className="font-serif italic font-normal normal-case text-[#d6d3cb]">Reviews</span>
              </KineticTitle>
              <p className="mt-2.5 text-sm text-[#989aa3] max-w-lg">
                Unfiltered verdicts stamped Recommended or Flawed.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-72">
                <Search className="w-4 h-4 text-[#616470] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search reviews..."
                  aria-label="Search reviews"
                  className="hz-input pl-10"
                />
              </div>
              <Link href="/submit" className="hz-btn-scarlet shrink-0">
                Write a Review
              </Link>
            </div>
          </div>

          <div className="py-5 flex items-center gap-2">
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
                  className={`relative px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] border transition-colors ${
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
            <span className="ml-auto font-mono text-xs text-[#616470]">
              {filtered.length} {filtered.length === 1 ? 'review' : 'reviews'}
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 p-14 bg-[#0d0e12] border border-[#22242d] text-center">
              <p className="font-display text-2xl font-semibold uppercase text-[#f4f2ec]">
                No reviews found
              </p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((review) => {
                const isGood = review.why_good_bad !== 'bad'
                return (
                  <article
                    key={review.id}
                    className="group hz-ticket flex flex-col overflow-visible transition-colors hover:border-[#f4f2ec]/45"
                  >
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
                        className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                          isGood ? 'bg-[#f4f2ec] text-[#060608]' : 'bg-[#e6323a] text-white'
                        }`}
                      >
                        {isGood ? 'Recommended' : 'Flawed'}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#0b0c0f] inline-flex items-center gap-1 font-mono text-[11px] text-[#f4f2ec]">
                        <Star className="w-3 h-3 fill-[#e6323a] text-[#e6323a]" />
                        {Number(review.rating || 8.0).toFixed(1)}
                      </span>
                    </div>

                    <div className="border-t border-dashed border-[#2c2f3c] mx-4" />

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h2 className="font-display text-2xl font-bold uppercase text-[#f4f2ec] leading-tight">
                          {review.movie_name}
                        </h2>
                        <p className="mt-3 text-sm text-[#c8c5bd] leading-relaxed">
                          {review.review_text}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#1e2029] flex items-center justify-between text-xs text-[#989aa3]">
                        <span>{review.user_name || 'Guest Critic'}</span>
                        <span>
                          {review.created_at
                            ? new Date(review.created_at).toLocaleDateString('en-US', {
                                month: 'short',
                                year: 'numeric',
                              })
                            : ''}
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
