import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase, Carousel, getFallbackCarousel } from '../lib/supabase'
import ImageWithFallback from './ui/ImageWithFallback'
import VideoModal from './ui/VideoModal'
import { FiChevronLeft, FiChevronRight, FiPlay, FiArrowUpRight } from 'react-icons/fi'

export default function HeroCarousel() {
  const [items, setItems] = useState<Carousel[]>(getFallbackCarousel())
  const [index, setIndex] = useState(0)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const { data, error } = await supabase
          .from('carousel')
          .select('*')
          .eq('is_active', true)
          .order('order_index')
        if (!error && data && data.length > 0) {
          setItems(data)
        }
      } catch {
        // Keep verified fallback items
      }
    }
    load()
  }, [])

  useEffect(() => {
    if (!items.length || isVideoModalOpen) return
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, 8000)
    return () => clearInterval(t)
  }, [items.length, isVideoModalOpen])

  const current = items[index] || items[0]
  if (!current) return null

  const trailerUrl = current.trailer_url || 'https://www.youtube.com/embed/uYPbbksJxIg'
  const detailHref = current.target_href || '/top-movies'

  return (
    <section
      data-testid="hero-carousel"
      className="relative h-[74vh] sm:h-[84vh] min-h-[540px] w-full bg-[#09090b] overflow-hidden border-b border-[#24242b]"
    >
      {/* Widescreen 16:9 Cinema Frame */}
      {items.map((item, i) => {
        const isActive = i === index
        return (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <ImageWithFallback
              src={item.image_url}
              alt={item.title}
              fill
              priority={i === 0}
              className={`object-cover object-center transition-transform duration-[9000ms] ease-out ${
                isActive ? 'scale-[1.04]' : 'scale-100'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/45 to-[#09090b]/25" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/85 via-[#09090b]/35 to-transparent" />
          </div>
        )
      })}

      {/* Editorial Overlay Content */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-10 sm:pb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="hz-eyebrow">Featured Selection</span>
              <span className="w-8 h-[1px] bg-[#d4a253]/60" />
              <span
                data-testid="hero-slide-counter"
                className="font-mono text-[11px] tracking-[0.14em] text-[#a3a099]"
              >
                {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            </div>

            <h1
              data-testid="hero-title"
              className="font-serif text-5xl sm:text-7xl font-bold text-[#f5f2eb] tracking-tight leading-[0.98]"
            >
              {current.title}
            </h1>

            {current.description && (
              <p className="mt-4 text-sm sm:text-base text-[#d2cfc8] leading-relaxed max-w-xl">
                {current.description}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                data-testid="btn-hero-trailer"
                className="hz-btn-gold"
              >
                <FiPlay className="w-4 h-4 fill-current" />
                <span>Watch Trailer</span>
              </button>

              <Link
                href={detailHref}
                data-testid="btn-hero-details"
                className="hz-btn-ghost bg-[#09090b]/50 backdrop-blur-sm"
              >
                <span>Read Dossier</span>
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Numbered Filmstrip Controls */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <div className="flex items-center border border-[#2c2c35] bg-[#09090b]/80 backdrop-blur-sm">
              {items.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  data-testid={`hero-dot-${i}`}
                  aria-label={`Show slide ${i + 1}: ${slide.title}`}
                  className={`px-3 py-2 font-mono text-[11px] transition-colors border-r border-[#24242b] last:border-r-0 ${
                    i === index
                      ? 'bg-[#d4a253] text-[#09090b] font-semibold'
                      : 'text-[#a3a099] hover:text-[#f5f2eb] hover:bg-[#17171c]'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
                data-testid="btn-hero-prev"
                aria-label="Previous slide"
                className="p-2.5 border border-[#2c2c35] bg-[#09090b]/80 text-[#f5f2eb] hover:border-[#d4a253] hover:text-[#d4a253] transition-colors"
              >
                <FiChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % items.length)}
                data-testid="btn-hero-next"
                aria-label="Next slide"
                className="p-2.5 border border-[#2c2c35] bg-[#09090b]/80 text-[#f5f2eb] hover:border-[#d4a253] hover:text-[#d4a253] transition-colors"
              >
                <FiChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        videoUrl={trailerUrl}
        title={`${current.title} Official Trailer`}
      />
    </section>
  )
}
