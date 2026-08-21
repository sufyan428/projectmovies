import { useState, useEffect } from 'react'
import { supabase, Journey, getFallbackJourneys } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import Link from 'next/link'
import { FiUser, FiFilm, FiArrowRight, FiAward } from 'react-icons/fi'

export default function JourneysPage() {
  const [journeys, setJourneys] = useState<Journey[]>([])
  const [activeTab, setActiveTab] = useState<'all' | 'director' | 'actor' | 'actress'>('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchJourneys()
  }, [])

  const fetchJourneys = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('journeys')
        .select('*')
        .order('order_index')

      if (error || !data || data.length === 0) {
        setJourneys(getFallbackJourneys())
      } else {
        setJourneys(data)
      }
    } catch (err) {
      setJourneys(getFallbackJourneys())
    } finally {
      setLoading(false)
    }
  }

  const filtered = journeys.filter(j => activeTab === 'all' || j.category === activeTab)

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title="Cinematic Career Journeys - Cinephile"
        description="Explore interactive career retrospectives and pivotal film milestones of legendary directors, actors, and actresses."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-4">
            <FiAward className="w-4 h-4" />
            <span>AUTEUR RETROSPECTIVES</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Cinematic <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Journeys</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Follow the career evolution, pivotal Oscar milestones, and directorial philosophies of iconic film icons.
          </p>

          {/* Category Pills */}
          <div className="flex justify-center gap-2 mt-8">
            {(['all', 'director', 'actor', 'actress'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab
                    ? 'bg-cyan-500 text-gray-950 shadow-[0_0_15px_rgba(56,189,248,0.5)]'
                    : 'bg-gray-900 text-gray-400 hover:text-white border border-gray-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {filtered.map((j) => (
            <Link
              key={j.id}
              href={`/journeys/${j.id}`}
              className="group glass-card p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row gap-6 items-center justify-between"
            >
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg border border-gray-800">
                <ImageWithFallback
                  src={j.image_url}
                  alt={j.person_name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-[11px] font-bold uppercase tracking-wide">
                  {j.category}
                </span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-2 group-hover:text-cyan-400 transition-colors">
                  {j.person_name}
                </h2>
                <p className="text-gray-400 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4">
                  {j.description}
                </p>
                <div className="inline-flex items-center gap-1.5 font-bold text-xs text-accent group-hover:translate-x-1 transition-transform">
                  <span>Explore Timeline</span>
                  <FiArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
