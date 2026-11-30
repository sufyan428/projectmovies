import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import SEOHead from '../../components/ui/SEOHead'
import TiltCinemaCard from '../../components/cinema/TiltCinemaCard'
import KineticTitle from '../../components/cinema/KineticTitle'
import { supabase, type Journey } from '../../lib/supabase'
import { SEED_JOURNEYS } from '../../lib/seedData'

const CATEGORIES = [
  { id: 'all', label: 'All Profiles' },
  { id: 'director', label: 'Directors' },
  { id: 'actor', label: 'Actors' },
  { id: 'actress', label: 'Actresses' },
] as const

export default function JourneysPage() {
  const [journeys, setJourneys] = useState<Journey[]>(SEED_JOURNEYS)
  const [category, setCategory] = useState<'all' | 'director' | 'actor' | 'actress'>('all')

  useEffect(() => {
    let active = true
    supabase
      .from('journeys')
      .select('*')
      .order('order_index', { ascending: true })
      .then(({ data }) => {
        if (active && data?.length) setJourneys(data)
      })
    return () => {
      active = false
    }
  }, [])

  const filtered = useMemo(() => {
    if (category === 'all') return journeys
    return journeys.filter((j) => j.category === category)
  }, [journeys, category])

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead
        title="Auteur Journeys"
        description="Career portraits and milestone timelines of directors, actors, and actresses."
      />
      <Header />

      <main className="pt-24 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="pt-6 pb-8 border-b border-white/10">
            <span className="hz-eyebrow block mb-2">Filmmakers &amp; Performers</span>
            <KineticTitle
              as="h1"
              className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#f4f2ec]"
            >
              Auteur <span className="font-serif italic font-normal normal-case text-[#d6d3cb]">Journeys</span>
            </KineticTitle>
            <p className="mt-2.5 text-sm text-[#989aa3] max-w-lg">
              Portraits and career milestones of modern cinema&apos;s defining voices.
            </p>
          </div>

          <div className="py-5 flex items-center gap-2 overflow-x-auto scrollbar-none">
            {CATEGORIES.map((tab) => {
              const active = category === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`relative px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] border transition-colors shrink-0 ${
                    active
                      ? 'border-[#e6323a] text-white'
                      : 'border-[#22242d] bg-[#0d0e12] text-[#989aa3] hover:text-[#f4f2ec]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="journeyCatPill"
                      className="absolute inset-0 bg-[#e6323a]"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
            <span className="ml-auto font-mono text-xs text-[#616470] shrink-0 pl-4">
              {filtered.length} {filtered.length === 1 ? 'profile' : 'profiles'}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((person) => (
              <Link key={person.id} href={`/journeys/${person.id}`} className="block">
                <TiltCinemaCard maxTilt={5}>
                  <div className="bg-[#0d0e12] border border-[#22242d] group-hover:border-[#f4f2ec]/50 transition-colors p-3 h-full flex flex-col">
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
                      <ImageWithFallback
                        src={person.image_url}
                        alt={person.person_name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top hz-silver-pull group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/90 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#0b0c0f] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f4f2ec]">
                        {person.category}
                      </span>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h2 className="font-display text-2xl font-bold uppercase text-[#f4f2ec] group-hover:text-[#e6323a] transition-colors">
                          {person.person_name}
                        </h2>
                      </div>
                    </div>

                    <div className="pt-4 pb-1 px-1 flex-1 flex flex-col justify-between">
                      <p className="text-sm text-[#989aa3] line-clamp-2 leading-relaxed">
                        {person.description}
                      </p>
                      <div className="mt-4 pt-3 border-t border-[#1e2029] flex items-center justify-between text-xs text-[#616470]">
                        <span>
                          {Array.isArray(person.timeline_data) ? person.timeline_data.length : 0}{' '}
                          milestones
                        </span>
                        <span className="text-[#f4f2ec] font-medium">Read Timeline</span>
                      </div>
                    </div>
                  </div>
                </TiltCinemaCard>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
