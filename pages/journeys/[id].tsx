import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { supabase, Journey, getFallbackJourneys } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import { FiArrowLeft } from 'react-icons/fi'

export default function JourneyDetailPage() {
  const router = useRouter()
  const id = router.query.id as string
  const [journey, setJourney] = useState<Journey | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    const load = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('journeys')
          .select('*')
          .eq('id', id)
          .single()
        if (error || !data) {
          setJourney(
            getFallbackJourneys().find((j) => j.id === id) || getFallbackJourneys()[0]
          )
        } else {
          setJourney(data)
        }
      } catch {
        setJourney(
          getFallbackJourneys().find((j) => j.id === id) || getFallbackJourneys()[0]
        )
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  if (loading || !journey) {
    return (
      <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
        <Header />
        <div className="max-w-5xl mx-auto px-4 py-20">
          <div className="h-72 bg-[#111114] border border-[#24242b] animate-pulse" />
        </div>
        <Footer />
      </div>
    )
  }

  const timeline = Array.isArray(journey.timeline_data) ? journey.timeline_data : []

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead
        title={`${journey.person_name} | HighZone Auteur Journey`}
        description={journey.description || journey.title}
        image={journey.image_url}
      />
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <Link
          href="/journeys"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#d4a253] hover:text-[#e4b86b] mb-8"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to All Journeys</span>
        </Link>

        <div className="hz-card p-6 sm:p-10 grid grid-cols-1 sm:grid-cols-12 gap-8 items-center mb-12">
          <div className="sm:col-span-4">
            <div className="relative aspect-[4/5] w-full max-w-[260px] mx-auto overflow-hidden bg-[#17171c] border border-[#24242b]">
              <ImageWithFallback
                src={journey.image_url}
                alt={journey.person_name}
                fill
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="sm:col-span-8">
            <span className="hz-eyebrow">{journey.category} Retrospective</span>
            <h1
              data-testid="journey-detail-name"
              className="font-serif text-4xl sm:text-6xl font-bold text-[#f5f2eb] mt-2"
            >
              {journey.person_name}
            </h1>
            <p className="font-serif italic text-xl text-[#d4a253] mt-2">{journey.title}</p>
            {journey.description && (
              <p className="mt-4 text-sm sm:text-base text-[#a3a099] leading-relaxed">
                {journey.description}
              </p>
            )}
          </div>
        </div>

        {/* Chronological Career Timeline */}
        <div className="space-y-6">
          <span className="hz-eyebrow block">Career Milestones</span>
          <div className="border-l border-[#24242b] pl-6 sm:pl-8 space-y-8">
            {timeline.map((item, idx) => (
              <div key={`${item.year}-${idx}`} className="relative">
                <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3 h-3 bg-[#d4a253] border-2 border-[#09090b]" />
                <div className="hz-card p-6">
                  <span className="font-mono text-xs text-[#d4a253] font-semibold">
                    {item.year}
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#f5f2eb] mt-1">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#a3a099] leading-relaxed">
                    {item.description}
                  </p>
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
