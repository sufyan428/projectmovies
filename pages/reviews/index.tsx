import { useState, useEffect, useMemo } from 'react'
import { supabase, Review, getFallbackReviews } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import { FiSearch, FiStar, FiThumbsUp, FiThumbsDown } from 'react-icons/fi'

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(getFallbackReviews())
  const [searchQuery, setSearchQuery] = useState('')
  const [verdictFilter, setVerdictFilter] = useState<'all' | 'good' | 'bad'>('all')

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data, error } = await supabase
          .from('reviews')
          .select('*')
          .eq('is_published', true)
          .order('created_at', { ascending: false })
        if (!error && data && data.length > 0) {
          setReviews(data)
        }
      } catch {
        // Fallback already set
      }
    }
    fetchReviews()
  }, [])

  const filtered = useMemo(() => {
    return reviews.filter((r) => {
      const verdict = r.why_good_bad === 'bad' ? 'bad' : 'good'
      if (verdictFilter !== 'all' && verdict !== verdictFilter) return false
      if (!searchQuery.trim()) return true
      const q = searchQuery.toLowerCase()
      return (
        r.movie_name.toLowerCase().includes(q) ||
        r.review_text.toLowerCase().includes(q) ||
        r.user_name.toLowerCase().includes(q)
      )
    })
  }, [reviews, searchQuery, verdictFilter])

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead
        title="Film Reviews | HighZone Cinema Archive"
        description="Honest, concise film critiques written by readers and cinephiles."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="border-b border-[#24242b] pb-10 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="hz-eyebrow">Critical Notes</span>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#f5f2eb] mt-2">
              Community Reviews
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#a3a099] leading-relaxed">
              Direct, spoiler-conscious perspectives on screenplay craft, performances, and direction.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6e6b65] w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search movie or reviewer..."
              aria-label="Search reviews"
              data-testid="search-reviews"
              className="hz-input pl-10"
            />
          </div>
        </div>

        {/* Verdict Filter */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {([
            { id: 'all', label: 'All Reviews' },
            { id: 'good', label: 'Recommended' },
            { id: 'bad', label: 'Mixed / Flawed' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setVerdictFilter(tab.id)}
              data-testid={`review-filter-${tab.id}`}
              className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] border transition-colors ${
                verdictFilter === tab.id
                  ? 'bg-[#d4a253] text-[#09090b] border-[#d4a253] font-semibold'
                  : 'bg-[#111114] text-[#a3a099] border-[#24242b] hover:border-[#363640] hover:text-[#f5f2eb]'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <span className="ml-auto font-mono text-xs text-[#6e6b65]">
            {filtered.length} {filtered.length === 1 ? 'review' : 'reviews'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filtered.map((r) => {
            const isGood = r.why_good_bad !== 'bad'
            return (
              <article key={r.id} className="hz-card p-6 flex flex-col sm:flex-row gap-5">
                {r.image_url && (
                  <div className="relative w-24 sm:w-28 aspect-[2/3] shrink-0 overflow-hidden bg-black border border-[#24242b]">
                    <ImageWithFallback
                      src={r.image_url}
                      alt={r.movie_name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                )}

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-serif text-2xl font-bold text-[#f5f2eb] leading-tight">
                        {r.movie_name}
                      </h2>
                      <span
                        className={`shrink-0 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider border inline-flex items-center gap-1 ${
                          isGood
                            ? 'border-[#d4a253]/50 text-[#d4a253] bg-[#d4a253]/10'
                            : 'border-[#c43a47]/50 text-[#c43a47] bg-[#c43a47]/10'
                        }`}
                      >
                        {isGood ? <FiThumbsUp className="w-3 h-3" /> : <FiThumbsDown className="w-3 h-3" />}
                        <span>{isGood ? 'Recommended' : 'Flawed'}</span>
                      </span>
                    </div>

                    {r.rating && (
                      <div className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs text-[#d4a253]">
                        <FiStar className="w-3 h-3 fill-current" />
                        <span>{Number(r.rating).toFixed(1)} / 10</span>
                      </div>
                    )}

                    <p className="mt-3 text-sm text-[#d2cfc8] leading-relaxed">
                      &ldquo;{r.review_text}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#24242b] flex items-center justify-between font-mono text-[11px] text-[#6e6b65]">
                    <span className="text-[#a3a099]">{r.user_name}</span>
                    <span>{new Date(r.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </main>

      <Footer />
    </div>
  )
}
