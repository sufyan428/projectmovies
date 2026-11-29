import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase, Journey, getFallbackJourneys } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import { FiArrowRight } from 'react-icons/fi'

export default function JourneysPage() {
  const [journeys, setJourneys] = useState<Journey[]>(getFallbackJourneys())
  const [activeTab, setActiveTab] = useState<'all' | 'director' | 'actor' | 'actress'>('all')

  useEffect(() => {
    const fetchJourneys = async () => {
      try {
        const { data, error } = await supabase
          .from('journeys')
          .select('*')
          .order('order_index')
        if (!error && data && data.length > 0) {
          setJourneys(data)
        }
      } catch {
        // Fallback already set
      }
    }
    fetchJourneys()
  }, [])

  const filtered = journeys.filter((j) => activeTab === 'all' || j.category === activeTab)

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead
        title="Auteur Journeys | HighZone Cinema Archive"
        description="Chronological career retrospectives of influential directors, actors, and actresses."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="border-b border-[#24242b] pb-10 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="hz-eyebrow">Retrospectives</span>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#f5f2eb] mt-2">
              Auteur Journeys
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#a3a099] leading-relaxed">
              Follow breakthrough debuts, turning points, and defining milestones across landmark cinema careers.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['all', 'director', 'actor', 'actress'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                data-testid={`journey-filter-${tab}`}
                className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] border transition-colors ${
                  activeTab === tab
                    ? 'bg-[#d4a253] text-[#09090b] border-[#d4a253] font-semibold'
                    : 'bg-[#111114] text-[#a3a099] border-[#24242b] hover:border-[#363640] hover:text-[#f5f2eb]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((j, idx) => (
            <Link
              key={j.id}
              href={`/journeys/${j.id}`}
              data-testid={`journey-card-${idx}`}
              className="group hz-card overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#111114]">
                <ImageWithFallback
                  src={j.image_url}
                  alt={j.person_name}
                  fill
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#09090b]/85 border border-[#d4a253]/40 font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a253]">
                  {j.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#f5f2eb] group-hover:text-[#d4a253] transition-colors">
                    {j.person_name}
                  </h2>
                  <p className="font-mono text-[11px] text-[#a3a099] mt-1">{j.title}</p>
                  <p className="mt-3 text-xs sm:text-sm text-[#a3a099] leading-relaxed line-clamp-2">
                    {j.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#24242b] flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#6e6b65]">
                    {Array.isArray(j.timeline_data) ? j.timeline_data.length : 0} milestones
                  </span>
                  <span className="text-[#d4a253] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>Explore Timeline</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </span>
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
