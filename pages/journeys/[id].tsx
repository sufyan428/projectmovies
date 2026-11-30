import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import SEOHead from '../../components/ui/SEOHead'
import TiltCinemaCard from '../../components/cinema/TiltCinemaCard'
import { supabase, type Journey } from '../../lib/supabase'
import { SEED_JOURNEYS } from '../../lib/seedData'

export default function JourneyDetailPage() {
  const router = useRouter()
  const { id } = router.query
  const [journey, setJourney] = useState<Journey | null>(null)

  useEffect(() => {
    if (!id || typeof id !== 'string') return
    let active = true
    supabase
      .from('journeys')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return
        setJourney(data || SEED_JOURNEYS.find((j) => j.id === id) || SEED_JOURNEYS[0])
      })
    return () => {
      active = false
    }
  }, [id])

  if (!journey) {
    return (
      <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
        <Header />
        <main className="pt-28 pb-24 max-w-5xl mx-auto px-4">
          <div className="h-96 bg-[#0d0e12] border border-[#22242d] animate-pulse" />
        </main>
        <Footer />
      </div>
    )
  }

  const milestones = Array.isArray(journey.timeline_data) ? journey.timeline_data : []

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead title={journey.person_name} description={journey.description || journey.title} />
      <Header />

      <main className="pt-24 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10">
            <Link
              href="/journeys"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#989aa3] hover:text-[#f4f2ec]"
            >
              Back to Journeys
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-14 border-b border-[#22242d]">
            <div className="md:col-span-5">
              <TiltCinemaCard maxTilt={5}>
                <div className="bg-[#0d0e12] border border-white/15 p-2.5">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
                    <ImageWithFallback
                      src={journey.image_url}
                      alt={journey.person_name}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </TiltCinemaCard>
            </div>

            <div className="md:col-span-7">
              <span className="hz-eyebrow block mb-3 uppercase">{journey.category}</span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#f4f2ec] leading-tight">
                {journey.person_name}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#d6d3cb] leading-relaxed">
                {journey.description}
              </p>
            </div>
          </div>

          <section className="pt-14">
            <h2 className="font-display text-3xl font-bold uppercase text-[#f4f2ec] mb-10">
              Career Milestones
            </h2>

            <div className="relative pl-8 sm:pl-12 border-l-2 border-[#22242d] space-y-8">
              {milestones.map((m, idx) => (
                <motion.article
                  key={`${m.year}-${idx}`}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="relative bg-[#0d0e12] border border-[#22242d] p-6"
                >
                  <span className="absolute -left-[41px] sm:-left-[57px] top-7 w-3.5 h-3.5 rounded-full bg-[#060608] border-2 border-[#e6323a]" />
                  <span className="font-mono text-xs font-semibold text-[#e6323a]">{m.year}</span>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold uppercase text-[#f4f2ec]">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#989aa3] leading-relaxed">
                    {m.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
