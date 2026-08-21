import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { supabase, Journey, getFallbackJourneys } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import Link from 'next/link'
import { FiArrowLeft, FiCalendar, FiFilm } from 'react-icons/fi'

export default function JourneyDetailPage({ journeyId }: { journeyId?: string }) {
  const router = useRouter()
  const id = journeyId || (router.query.id as string)
  const [journey, setJourney] = useState<Journey | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    fetchJourney(id)
  }, [id])

  const fetchJourney = async (jId: string) => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('journeys')
        .select('*')
        .eq('id', jId)
        .single()

      if (error || !data) {
        const fallback = getFallbackJourneys().find(j => j.id === jId) || getFallbackJourneys()[0]
        setJourney(fallback)
      } else {
        setJourney(data)
      }
    } catch (err) {
      const fallback = getFallbackJourneys().find(j => j.id === jId) || getFallbackJourneys()[0]
      setJourney(fallback)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !journey) {
    return (
      <div className="min-h-screen bg-gray-950 text-white">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center animate-pulse">
          <div className="h-64 bg-gray-900 rounded-3xl" />
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title={`${journey.person_name} - Cinematic Journey`}
        description={journey.description || 'Career retrospective on Cinephile.'}
        image={journey.image_url}
      />
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          href="/journeys"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 mb-8 group"
        >
          <FiArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Journeys</span>
        </Link>

        {/* Profile Card */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-center gap-6 mb-12">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg border border-gray-800">
            <ImageWithFallback
              src={journey.image_url}
              alt={journey.person_name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold uppercase">
              {journey.category}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white mt-2 mb-3">
              {journey.person_name}
            </h1>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              {journey.description}
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white mb-6">Career Timeline & Milestones</h2>
          <div className="relative border-l-2 border-cyan-500/40 pl-6 sm:pl-8 ml-4 sm:ml-6 space-y-8">
            {journey.timeline_data?.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-cyan-400 border-4 border-gray-950 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />

                <div className="glass-card p-5 rounded-2xl hover:border-cyan-400/40 transition-colors">
                  <span className="text-cyan-400 font-bold text-sm flex items-center gap-1.5 mb-1">
                    <FiCalendar className="w-3.5 h-3.5" />
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-1.5">{item.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

JourneyDetailPage.getInitialProps = ({ query }: { query: { id: string } }) => {
  return { journeyId: query.id }
}
