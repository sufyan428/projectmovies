import { useState, useEffect } from 'react'
import { supabase, Carousel, getFallbackCarousel } from '../lib/supabase'
import ImageWithFallback from './ui/ImageWithFallback'
import VideoModal from './ui/VideoModal'
import { FiChevronLeft, FiChevronRight, FiPlay, FiInfo } from 'react-icons/fi'
import Link from 'next/link'

export default function HeroCarousel() {
  const [items, setItems] = useState<Carousel[]>([])
  const [index, setIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const { data, error } = await supabase
          .from('carousel')
          .select('*')
          .eq('is_active', true)
          .order('order_index')

        if (error || !data || data.length === 0) {
          setItems(getFallbackCarousel())
        } else {
          setItems(data)
        }
      } catch (err) {
        setItems(getFallbackCarousel())
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  useEffect(() => {
    if (!items.length) return
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, 7000)
    return () => clearInterval(t)
  }, [items.length])

  if (loading || items.length === 0) {
    return (
      <div className="h-[70vh] sm:h-[82vh] bg-gray-950 flex items-center justify-center">
        <div className="flex items-center gap-3 text-cyan-400 tracking-widest text-sm font-semibold animate-pulse">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
          <span>LOADING CINEMA PREVIEW</span>
        </div>
      </div>
    )
  }

  const current = items[index]

  return (
    <section className="relative h-[72vh] sm:h-[85vh] w-full bg-gray-950 overflow-hidden select-none">
      {/* 4K Backdrop Image - 100% Crystal Clear Clarity without heavy overlays */}
      {items.map((item, i) => {
        const isActive = i === index
        return (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <ImageWithFallback
              src={item.image_url}
              alt={item.title}
              fill
              priority={i === 0}
              unoptimized={true}
              className={`object-cover object-center transition-transform duration-[8000ms] ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
            />
            {/* Extremely light bottom gradient only at the very bottom edge for text readability */}
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
          </div>
        )
      })}

      {/* Minimalist Floating Bottom Bar — Leaves 90% of image completely open */}
      <div className="relative z-30 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8 sm:pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          
          {/* Title & Compact Play Button */}
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
              {current.title}
            </h1>
            <p className="text-gray-200 text-xs sm:text-sm max-w-xl line-clamp-1 drop-shadow-md">
              {current.description}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setIsVideoModalOpen(true)}
                className="px-5 py-2 rounded-full bg-accent hover:bg-accent-hover text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(233,69,96,0.6)] transition-all transform hover:scale-105 active:scale-95"
              >
                <FiPlay className="w-3.5 h-3.5 fill-current" />
                <span>Watch Trailer</span>
              </button>

              <Link
                href="/top-movies"
                className="px-4 py-2 rounded-full bg-black/50 hover:bg-black/70 border border-white/20 text-white font-medium text-xs sm:text-sm backdrop-blur-md transition-all flex items-center gap-1.5"
              >
                <FiInfo className="w-3.5 h-3.5" />
                <span>Details</span>
              </Link>
            </div>
          </div>

          {/* Minimal Controls */}
          <div className="flex items-center gap-3 self-end sm:self-auto bg-black/60 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10">
            <div className="flex items-center gap-1.5 mr-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? 'w-6 bg-cyan-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]' : 'w-1.5 bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              className="p-1 rounded-full text-gray-300 hover:text-white transition-colors"
              aria-label="Previous slide"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              className="p-1 rounded-full text-gray-300 hover:text-white transition-colors"
              aria-label="Next slide"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Universal Trailer Modal */}
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        videoUrl="https://www.youtube.com/embed/KPLWWIOCOOQ"
        title={`${current.title} — Official Trailer`}
      />
    </section>
  )
}
