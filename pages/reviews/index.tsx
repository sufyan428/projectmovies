import { useState, useEffect } from 'react'
import { supabase, Review, getFallbackReviews } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import { FiStar, FiThumbsUp, FiThumbsDown, FiSearch, FiUser, FiCalendar } from 'react-icons/fi'

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchReviews()
  }, [])

  const fetchReviews = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })

      if (error || !data || data.length === 0) {
        setReviews(getFallbackReviews())
      } else {
        setReviews(data)
      }
    } catch (err) {
      setReviews(getFallbackReviews())
    } finally {
      setLoading(false)
    }
  }

  const filtered = reviews.filter(r => {
    if (!searchQuery.trim()) return true
    const q = searchQuery.toLowerCase()
    return (
      r.movie_name.toLowerCase().includes(q) ||
      r.review_text.toLowerCase().includes(q) ||
      r.user_name.toLowerCase().includes(q)
    )
  })

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title="Film Reviews & Analyses - Cinephile"
        description="Read comprehensive, honest movie reviews and critique from cinema scholars and passionate moviegoers."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-4">
            <FiStar className="w-4 h-4" />
            <span>HONEST CRITIQUES</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Community <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-accent bg-clip-text text-transparent">Reviews</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            In-depth perspectives examining narrative arcs, cinematography, and screenwriting without sponsored fluff.
          </p>

          <div className="mt-8 max-w-md mx-auto relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reviews by movie name or reviewer..."
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-gray-900/90 border border-gray-700 focus:border-cyan-400 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((r) => (
            <div key={r.id} className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
              <div>
                {r.image_url && (
                  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-5">
                    <ImageWithFallback
                      src={r.image_url}
                      alt={r.movie_name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-2xl font-bold text-white">{r.movie_name}</h2>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                    r.why_good_bad === 'good'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}>
                    {r.why_good_bad === 'good' ? <FiThumbsUp className="w-3.5 h-3.5" /> : <FiThumbsDown className="w-3.5 h-3.5" />}
                    <span>{r.why_good_bad === 'good' ? 'Recommended' : 'Skip / Flawed'}</span>
                  </span>
                </div>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                  "{r.review_text}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-800 flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-1.5">
                  <FiUser className="w-3.5 h-3.5 text-accent" />
                  <span>{r.user_name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FiCalendar className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{new Date(r.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
