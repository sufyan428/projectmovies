import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import type { Carousel } from '../lib/supabase'
import ImageWithFallback from './ui/ImageWithFallback'
import VideoModal from './ui/VideoModal'
import TiltCinemaCard from './cinema/TiltCinemaCard'
import LiveTimecode from './cinema/LiveTimecode'

interface HeroCarouselProps {
  slides: Carousel[]
}

export default function HeroCarousel({ slides }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [trailerOpen, setTrailerOpen] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (slides.length <= 1 || paused || trailerOpen) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 7500)
    return () => clearInterval(timer)
  }, [slides.length, paused, trailerOpen])

  if (!slides.length) return null

  const current = slides[activeIndex] || slides[0]
  const total = slides.length
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total)

  return (
    <section
      className="relative min-h-[90vh] lg:min-h-[94vh] w-full overflow-hidden bg-[#060608] flex flex-col justify-between pt-24 pb-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Layer 1: Vintage Blurred Silver-Gelatin B&W Projection Room Atmosphere */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={`bg-${current.id}`}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.04 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <ImageWithFallback
              src={current.image_url}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover grayscale contrast-125 brightness-[0.34] blur-[9px] scale-105 hz-ken-burns"
            />
          </motion.div>
        </AnimatePresence>

        {/* Atmospheric Cinema Darkroom Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/88 via-[#060608]/55 to-[#060608]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/95 via-[#060608]/60 to-[#060608]/75" />
        <div className="absolute inset-0 hz-scanlines opacity-35 pointer-events-none" />
      </div>

      {/* Layer 2: Horizontal Panavision Anamorphic Lens Flare on Reel Switch */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`flare-${current.id}`}
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={{ opacity: [0, 0.7, 0.15], scaleX: 1 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute top-[22%] inset-x-0 h-[1px] hz-anamorphic-streak z-10"
        />
      </AnimatePresence>

      {/* Main Split Stage */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 my-auto py-8">
        {/* Top Projection Telemetry Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#14151a] border border-[#2e313d] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f4f2ec]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e6323a] animate-pulse" />
              NOW PROJECTING / REEL {String(activeIndex + 1).padStart(2, '0')} OF{' '}
              {String(total).padStart(2, '0')}
            </span>
            <span className="hidden sm:inline text-[11px] font-medium uppercase tracking-[0.12em] text-[#989aa3]">
              35MM ANAMORPHIC 2.39:1
            </span>
          </div>
          <LiveTimecode prefix="PROJECTION" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 6 Cols: Monumental Title Credits & Actions */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${current.id}`}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#989aa3] mb-3">
                  FEATURED ARCHIVE SELECTION / NO. {String(activeIndex + 1).padStart(2, '0')}
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#f4f2ec] leading-[1.02] tracking-[0.01em]">
                  {current.title}
                </h1>

                {current.description && (
                  <p className="mt-5 font-serif italic text-xl sm:text-2xl text-[#d6d3cb] leading-snug max-w-xl">
                    {current.description}
                  </p>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  {current.trailer_url && (
                    <button
                      type="button"
                      onClick={() => setTrailerOpen(true)}
                      className="hz-btn-scarlet"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Watch Trailer</span>
                    </button>
                  )}

                  <Link href={current.target_href || '/top-movies'} className="hz-btn-silver">
                    <span>Read Dossier</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Spec Strip */}
                <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-md font-mono text-[10px] uppercase tracking-[0.16em]">
                  <div>
                    <span className="block text-[#616470]">FORMAT</span>
                    <span className="text-[#f4f2ec] mt-1 block">35MM PRINT</span>
                  </div>
                  <div>
                    <span className="block text-[#616470]">COLOR GRADE</span>
                    <span className="text-[#f4f2ec] mt-1 block">TECHNICOLOR</span>
                  </div>
                  <div>
                    <span className="block text-[#616470]">ARCHIVE GATE</span>
                    <span className="text-[#f4f2ec] mt-1 block">OPEN ACCESS</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 6 Cols: Razor-Sharp Full-Color Projected Cinema Screen */}
          <div className="lg:col-span-6">
            <TiltCinemaCard maxTilt={5} className="w-full">
              <div className="relative bg-[#0a0b0e] border border-white/15 p-2.5 sm:p-3 shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
                {/* Top Letterbox Frame Metadata */}
                <div className="flex items-center justify-between px-1 pb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#989aa3]">
                  <span>GATE A / FOCUS LOCKED</span>
                  <span className="text-[#e6323a]">FULL COLOR SCREEN</span>
                </div>

                {/* Vivid Technicolor Widescreen Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`screen-${current.id}`}
                      initial={{ opacity: 0, scale: 1.07, filter: 'grayscale(100%) blur(6px)' }}
                      animate={{ opacity: 1, scale: 1, filter: 'grayscale(0%) blur(0px)' }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0"
                    >
                      <ImageWithFallback
                        src={current.image_url}
                        alt={current.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Center Trailer Quick-Play Trigger (Solid Matte, Zero Glassmorphism) */}
                  {current.trailer_url && (
                    <button
                      type="button"
                      onClick={() => setTrailerOpen(true)}
                      aria-label={`Play ${current.title} trailer`}
                      className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/35 transition-colors group/play"
                    >
                      <span className="w-16 h-16 rounded-full border-2 border-[#f4f2ec] bg-[#0b0c0f] flex items-center justify-center text-[#f4f2ec] group-hover/play:scale-110 group-hover/play:bg-[#e6323a] group-hover/play:border-[#e6323a] transition-all duration-300">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </button>
                  )}
                </div>

                {/* Bottom Sprocket Frame Strip */}
                <div className="flex items-center justify-between px-1 pt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#616470]">
                  <span>KODAK VISION3 500T</span>
                  <span>2.39:1 SCOPE</span>
                </div>
              </div>
            </TiltCinemaCard>
          </div>
        </div>
      </div>

      {/* Bottom Interactive 35mm Reel Strip Selector */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 pt-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-5 border-t border-white/10">
          {/* Thumbnail Reel Switcher */}
          <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-none py-1">
            {slides.map((slide, idx) => {
              const active = idx === activeIndex
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                  className={`group relative flex items-center gap-3 pr-3.5 pl-1.5 py-1.5 border transition-all duration-300 shrink-0 ${
                    active
                      ? 'border-[#f4f2ec] bg-[#161820]'
                      : 'border-[#22242d] bg-[#0e0f14] hover:border-[#343746]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeHeroReelBar"
                      className="absolute top-0 inset-x-0 h-[2px] bg-[#e6323a]"
                    />
                  )}
                  <div className="relative w-14 h-9 overflow-hidden bg-black shrink-0">
                    <ImageWithFallback
                      src={slide.image_url}
                      alt={slide.title}
                      fill
                      sizes="56px"
                      className={`object-cover transition-all duration-500 ${
                        active
                          ? 'grayscale-0 blur-0 scale-105'
                          : 'grayscale blur-[1px] opacity-65 group-hover:grayscale-0 group-hover:blur-0 group-hover:opacity-100'
                      }`}
                    />
                  </div>
                  <div className="text-left">
                    <span
                      className={`block font-mono text-[10px] tracking-[0.16em] ${
                        active ? 'text-[#e6323a]' : 'text-[#616470]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`block text-xs font-medium max-w-[115px] truncate ${
                        active ? 'text-[#f4f2ec]' : 'text-[#989aa3]'
                      }`}
                    >
                      {slide.title}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Tactile Solid Shutter Prev / Next Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous featured film"
              className="w-10 h-10 flex items-center justify-center border border-[#2c2f3a] bg-[#14151a] text-[#f4f2ec] hover:border-[#e6323a] hover:bg-[#e6323a] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next featured film"
              className="w-10 h-10 flex items-center justify-center border border-[#2c2f3a] bg-[#14151a] text-[#f4f2ec] hover:border-[#e6323a] hover:bg-[#e6323a] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <VideoModal
        isOpen={trailerOpen}
        onClose={() => setTrailerOpen(false)}
        videoUrl={current.trailer_url || ''}
        title={`${current.title} | Official Trailer`}
      />
    </section>
  )
}
